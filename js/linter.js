/**
 * rAthena Script Linter
 * Validates scripts and reports errors/warnings
 */

// Severity levels
const Severity = {
    ERROR: 'error',
    WARNING: 'warning',
    INFO: 'info'
};

/**
 * Linter diagnostic
 */
class Diagnostic {
    constructor(severity, message, line, column, endLine = null, endColumn = null) {
        this.severity = severity;
        this.message = message;
        this.line = line;
        this.column = column;
        this.endLine = endLine || line;
        this.endColumn = endColumn || column;
    }
}

/**
 * Scope for tracking variables
 */
class Scope {
    constructor(parent = null, type = 'block') {
        this.parent = parent;
        this.type = type; // 'global', 'npc', 'function', 'block'
        this.variables = new Map();
        this.labels = new Map();
        this.usedLabels = new Set();
    }
    
    define(name, info) {
        this.variables.set(name, info);
    }
    
    lookup(name) {
        if (this.variables.has(name)) {
            return this.variables.get(name);
        }
        if (this.parent) {
            return this.parent.lookup(name);
        }
        return null;
    }
    
    defineLabel(name, line) {
        this.labels.set(name, { line, used: false });
    }
    
    useLabel(name) {
        this.usedLabels.add(name);
    }
    
    hasLabel(name) {
        if (this.labels.has(name)) {
            return true;
        }
        if (this.parent && this.type !== 'npc') {
            return this.parent.hasLabel(name);
        }
        return false;
    }
}

/**
 * Linter class
 */
class Linter {
    constructor() {
        this.diagnostics = [];
        this.globalScope = new Scope(null, 'global');
        this.currentScope = this.globalScope;
        this.definedFunctions = new Set();
        this.usedFunctions = new Set();
        this.inLoop = 0;
        this.inSwitch = 0;
    }
    
    /**
     * Add a diagnostic
     */
    addDiagnostic(severity, message, node) {
        this.diagnostics.push(new Diagnostic(
            severity,
            message,
            node.line || 1,
            node.column || 1,
            node.endLine,
            node.endColumn
        ));
    }
    
    /**
     * Add error
     */
    error(message, node) {
        this.addDiagnostic(Severity.ERROR, message, node);
    }
    
    /**
     * Add warning
     */
    warning(message, node) {
        this.addDiagnostic(Severity.WARNING, message, node);
    }
    
    /**
     * Add info
     */
    info(message, node) {
        this.addDiagnostic(Severity.INFO, message, node);
    }
    
    /**
     * Enter a new scope
     */
    enterScope(type = 'block') {
        this.currentScope = new Scope(this.currentScope, type);
    }
    
    /**
     * Exit current scope
     */
    exitScope() {
        // Check for unused labels
        for (const [name, info] of this.currentScope.labels) {
            if (!this.currentScope.usedLabels.has(name) && !name.startsWith('On')) {
                this.warning(`Label '${name}' is defined but never used`, { line: info.line, column: 1 });
            }
        }
        
        // Check for used but undefined labels
        for (const name of this.currentScope.usedLabels) {
            if (!this.currentScope.hasLabel(name)) {
                // This error is usually caught during parsing
            }
        }
        
        if (this.currentScope.parent) {
            this.currentScope = this.currentScope.parent;
        }
    }
    
    /**
     * Lint from tokens and source (simple interface for main.js)
     */
    lint(tokens, source) {
        this.diagnostics = [];
        
        // Check for unclosed strings
        this.checkUnclosedStrings(source);
        
        // Check for missing semicolons
        this.checkMissingSemicolons(source);
        
        // Check for unused variables (advanced linting)
        const unusedVarsEnabled = localStorage.getItem('linter-unused-variables') !== 'false';
        if (unusedVarsEnabled) {
            this.checkUnusedVariables(source);
        }
        
        // Check for undefined variables
        const undefinedVarsEnabled = localStorage.getItem('linter-undefined-variables') !== 'false';
        if (undefinedVarsEnabled) {
            this.checkUndefinedVariables(source);
        }
        
        // rAthena scripts have a lot of special syntax at top-level
        // We should be very lenient with parsing errors
        // The parser/lexer will handle most issues
        
        return this.diagnostics.map(d => ({
            line: d.line,
            message: d.message,
            type: d.severity === 'error' ? 'error' : 'warning'
        }));
    }
    
    /**
     * Check for unclosed strings
     */
    checkUnclosedStrings(source) {
        const lines = source.split('\n');
        
        for (let i = 0; i < lines.length; i++) {
            const line = lines[i].trim();
            let inString = false;
            let stringChar = null;
            let escaped = false;
            
            // Skip lines that are NPC definitions (they can have apostrophes in names)
            // Format: map,x,y,facing<TAB>script<TAB>Name#ID<TAB>sprite,{
            if (/^\S+,\d+,\d+,\d+\s+(script|shop|cashshop|itemshop|pointshop|trader|monster|warp|duplicate)\s+/.test(line)) {
                continue;
            }
            
            for (let j = 0; j < line.length; j++) {
                const char = line[j];
                
                // Skip comments
                if (!inString && char === '/' && line[j + 1] === '/') {
                    break;
                }
                
                if (escaped) {
                    escaped = false;
                    continue;
                }
                
                if (char === '\\') {
                    escaped = true;
                    continue;
                }
                
                if ((char === '"' || char === "'") && !inString) {
                    inString = true;
                    stringChar = char;
                } else if (char === stringChar && inString) {
                    inString = false;
                    stringChar = null;
                }
            }
            
            // If we're still in a string at the end of the line, it's unclosed
            if (inString) {
                this.diagnostics.push(new Diagnostic(
                    Severity.ERROR,
                    `String não fechada (faltando ${stringChar})`,
                    i + 1,
                    1
                ));
            }
        }
    }
    
    /**
     * Check for missing semicolons between commands
     */
    checkMissingSemicolons(source) {
        const lines = source.split('\n');
        // Commands that need semicolons (excluding if, else, for, while, switch which are control structures)
        const commandPattern = /^\s*(mes|message|next|close|menu|select|input|break|continue|return|set|setarray|getitem|delitem|announce|mapannounce|areaannounce|callsub|callfunc|goto|end)\s+/i;
        
        for (let i = 0; i < lines.length; i++) {
            const line = lines[i].trim();
            
            // Skip empty lines, comments, labels, braces, case/default statements, and control structures
            if (!line || line.startsWith('//') || line.startsWith('/*') || 
                line.endsWith(':') || line === '{' || line === '}' ||
                line.startsWith('-\t') || line.startsWith('function') ||
                line.startsWith('script') || line.startsWith('case ') ||
                line.startsWith('default:') || /^case\s+.+:/.test(line) ||
                line.startsWith('if ') || line.startsWith('if(') ||
                line.startsWith('else') || line.startsWith('for ') ||
                line.startsWith('for(') || line.startsWith('while ') ||
                line.startsWith('while(') || line.startsWith('switch ') ||
                line.startsWith('switch(')) {
                continue;
            }
            
            // Remove inline comments to check the actual code ending
            let codeOnly = line;
            const commentIndex = line.indexOf('//');
            if (commentIndex !== -1) {
                // Check if // is inside a string
                let inString = false;
                let stringChar = null;
                let escaped = false;
                let realCommentIndex = -1;
                
                for (let j = 0; j < line.length; j++) {
                    const char = line[j];
                    
                    if (escaped) {
                        escaped = false;
                        continue;
                    }
                    
                    if (char === '\\') {
                        escaped = true;
                        continue;
                    }
                    
                    if ((char === '"' || char === "'") && !inString) {
                        inString = true;
                        stringChar = char;
                    } else if (char === stringChar && inString) {
                        inString = false;
                        stringChar = null;
                    }
                    
                    if (!inString && char === '/' && line[j + 1] === '/') {
                        realCommentIndex = j;
                        break;
                    }
                }
                
                if (realCommentIndex !== -1) {
                    codeOnly = line.substring(0, realCommentIndex).trim();
                }
            }
            
            // Check if line starts with a command and doesn't end with semicolon, comma, or brace
            if (commandPattern.test(codeOnly) && 
                !codeOnly.endsWith(';') && 
                !codeOnly.endsWith(',') && 
                !codeOnly.endsWith('{') &&
                !codeOnly.endsWith('}') &&
                !codeOnly.endsWith(':') &&
                !codeOnly.endsWith(')')) {
                
                // Check if next line also starts with a command (potential missing semicolon)
                if (i + 1 < lines.length) {
                    const nextLine = lines[i + 1].trim();
                    // Don't flag error if next line is a case/default or closing brace
                    if (commandPattern.test(nextLine) && 
                        !nextLine.startsWith('case ') && 
                        !nextLine.startsWith('default:') &&
                        !nextLine.startsWith('}')) {
                        this.diagnostics.push(new Diagnostic(
                            Severity.ERROR,
                            'Faltando ponto e vírgula no final do comando',
                            i + 1,
                            codeOnly.length
                        ));
                    }
                }
            }
        }
    }
    
    /**
     * Lint the entire AST
     */
    lintAST(ast) {
        this.diagnostics = [];
        this.globalScope = new Scope(null, 'global');
        this.currentScope = this.globalScope;
        
        // First pass: collect function definitions
        if (ast && ast.body) {
            for (const node of ast.body) {
                if (node.type === NodeType.FUNCTION_DEF) {
                    this.definedFunctions.add(node.name);
                }
            }
        }
        
        // Second pass: lint everything
        this.visitNode(ast);
        
        return this.diagnostics;
    }
    
    /**
     * Lint from source code
     */
    lintSource(source) {
        // Tokenize
        const lexer = new Lexer(source);
        const tokens = lexer.tokenize();
        
        // Add lexer errors
        for (const err of lexer.errors) {
            this.diagnostics.push(new Diagnostic(
                Severity.ERROR,
                err.message,
                err.line,
                err.column
            ));
        }
        
        // Parse
        const parser = new Parser(tokens);
        const ast = parser.parse();
        
        // Add parser errors
        for (const err of parser.errors) {
            this.diagnostics.push(new Diagnostic(
                err.severity || Severity.ERROR,
                err.message,
                err.line,
                err.column
            ));
        }
        
        // Add parser warnings
        for (const warn of parser.warnings) {
            this.diagnostics.push(new Diagnostic(
                Severity.WARNING,
                warn.message,
                warn.line,
                warn.column
            ));
        }
        
        // Lint AST
        this.lint(ast);
        
        return {
            ast,
            diagnostics: this.diagnostics,
            tokens
        };
    }
    
    /**
     * Visit AST node
     */
    visitNode(node) {
        if (!node) return;
        
        switch (node.type) {
            case NodeType.PROGRAM:
                this.visitProgram(node);
                break;
            case NodeType.FUNCTION_DEF:
                this.visitFunctionDef(node);
                break;
            case NodeType.NPC:
                this.visitNPC(node);
                break;
            case NodeType.SHOP:
                this.visitShop(node);
                break;
            case NodeType.WARP:
                this.visitWarp(node);
                break;
            case NodeType.MAPFLAG:
                this.visitMapflag(node);
                break;
            case NodeType.MONSTER_SPAWN:
                this.visitMonsterSpawn(node);
                break;
            case NodeType.BLOCK:
                this.visitBlock(node);
                break;
            case NodeType.IF_STMT:
                this.visitIfStatement(node);
                break;
            case NodeType.FOR_STMT:
                this.visitForStatement(node);
                break;
            case NodeType.WHILE_STMT:
                this.visitWhileStatement(node);
                break;
            case NodeType.DO_WHILE_STMT:
                this.visitDoWhileStatement(node);
                break;
            case NodeType.SWITCH_STMT:
                this.visitSwitchStatement(node);
                break;
            case NodeType.CASE_CLAUSE:
            case NodeType.DEFAULT_CLAUSE:
                this.visitCaseClause(node);
                break;
            case NodeType.BREAK_STMT:
                this.visitBreakStatement(node);
                break;
            case NodeType.CONTINUE_STMT:
                this.visitContinueStatement(node);
                break;
            case NodeType.RETURN_STMT:
                this.visitReturnStatement(node);
                break;
            case NodeType.GOTO_STMT:
                this.visitGotoStatement(node);
                break;
            case NodeType.LABEL:
                this.visitLabel(node);
                break;
            case NodeType.FUNCTION_LOCAL:
                this.visitLocalFunction(node);
                break;
            case NodeType.EXPRESSION_STMT:
                this.visitExpressionStatement(node);
                break;
            case NodeType.ASSIGNMENT:
                this.visitAssignment(node);
                break;
            case NodeType.CALL_EXPR:
                this.visitCallExpression(node);
                break;
            case NodeType.BINARY_EXPR:
                this.visitBinaryExpression(node);
                break;
            case NodeType.UNARY_EXPR:
                this.visitUnaryExpression(node);
                break;
            case NodeType.TERNARY_EXPR:
                this.visitTernaryExpression(node);
                break;
            case NodeType.IDENTIFIER:
                this.visitIdentifier(node);
                break;
            case NodeType.ARRAY_ACCESS:
                this.visitArrayAccess(node);
                break;
            case NodeType.LITERAL:
                // Nothing to lint for literals
                break;
            case NodeType.ERROR:
                // Already an error node
                break;
        }
    }
    
    /**
     * Visit program
     */
    visitProgram(node) {
        for (const child of node.body) {
            this.visitNode(child);
        }
    }
    
    /**
     * Visit function definition
     */
    visitFunctionDef(node) {
        this.enterScope('function');
        
        if (node.body) {
            this.visitNode(node.body);
        }
        
        this.exitScope();
    }
    
    /**
     * Visit NPC
     */
    visitNPC(node) {
        this.enterScope('npc');
        
        // Check NPC name length
        if (node.name && node.name.length > 24) {
            this.warning(`NPC name '${node.name}' exceeds 24 character limit`, node);
        }
        
        // Check sprite ID
        if (typeof node.spriteId === 'number' && node.spriteId < -1) {
            this.warning(`Invalid sprite ID: ${node.spriteId}`, node);
        }
        
        if (node.body) {
            this.visitNode(node.body);
        }
        
        this.exitScope();
    }
    
    /**
     * Visit shop
     */
    visitShop(node) {
        // Check for duplicate items
        const seenItems = new Set();
        for (const item of node.items || []) {
            if (seenItems.has(item.itemId)) {
                this.warning(`Duplicate item ID ${item.itemId} in shop`, node);
            }
            seenItems.add(item.itemId);
        }
    }
    
    /**
     * Visit warp
     */
    visitWarp(node) {
        // Check destination
        if (node.destination) {
            if (!node.destination.map) {
                this.error('Warp destination map is empty', node);
            }
        }
    }
    
    /**
     * Visit mapflag
     */
    visitMapflag(node) {
        // Mapflags are generally fine, could add validation here
    }
    
    /**
     * Visit monster spawn
     */
    visitMonsterSpawn(node) {
        if (node.mobId === 0) {
            this.error('Monster ID cannot be 0', node);
        }
        if (node.amount <= 0) {
            this.warning('Monster spawn amount should be positive', node);
        }
    }
    
    /**
     * Visit block
     */
    visitBlock(node) {
        for (const stmt of node.statements || []) {
            this.visitNode(stmt);
        }
    }
    
    /**
     * Visit if statement
     */
    visitIfStatement(node) {
        this.visitNode(node.condition);
        
        if (node.consequent) {
            if (node.consequent.type === NodeType.BLOCK) {
                this.visitNode(node.consequent);
            } else {
                this.enterScope('block');
                this.visitNode(node.consequent);
                this.exitScope();
            }
        }
        
        if (node.alternate) {
            if (node.alternate.type === NodeType.BLOCK || node.alternate.type === NodeType.IF_STMT) {
                this.visitNode(node.alternate);
            } else {
                this.enterScope('block');
                this.visitNode(node.alternate);
                this.exitScope();
            }
        }
    }
    
    /**
     * Visit for statement
     */
    visitForStatement(node) {
        this.enterScope('block');
        this.inLoop++;
        
        if (node.init) this.visitNode(node.init);
        if (node.condition) this.visitNode(node.condition);
        if (node.update) this.visitNode(node.update);
        if (node.body) this.visitNode(node.body);
        
        this.inLoop--;
        this.exitScope();
    }
    
    /**
     * Visit while statement
     */
    visitWhileStatement(node) {
        this.enterScope('block');
        this.inLoop++;
        
        this.visitNode(node.condition);
        if (node.body) this.visitNode(node.body);
        
        this.inLoop--;
        this.exitScope();
    }
    
    /**
     * Visit do-while statement
     */
    visitDoWhileStatement(node) {
        this.enterScope('block');
        this.inLoop++;
        
        if (node.body) this.visitNode(node.body);
        this.visitNode(node.condition);
        
        this.inLoop--;
        this.exitScope();
    }
    
    /**
     * Visit switch statement
     */
    visitSwitchStatement(node) {
        this.visitNode(node.discriminant);
        
        this.enterScope('block');
        this.inSwitch++;
        
        let hasDefault = false;
        const caseValues = new Set();
        
        for (const clause of node.cases || []) {
            if (clause.type === NodeType.DEFAULT_CLAUSE) {
                if (hasDefault) {
                    this.error('Switch statement has multiple default clauses', clause);
                }
                hasDefault = true;
            } else if (clause.type === NodeType.CASE_CLAUSE) {
                // Check for duplicate case values
                if (clause.test && clause.test.type === NodeType.LITERAL) {
                    const value = clause.test.value;
                    if (caseValues.has(value)) {
                        this.warning(`Duplicate case value: ${value}`, clause);
                    }
                    caseValues.add(value);
                }
            }
            
            this.visitNode(clause);
        }
        
        this.inSwitch--;
        this.exitScope();
    }
    
    /**
     * Visit case clause
     */
    visitCaseClause(node) {
        if (node.test) {
            this.visitNode(node.test);
        }
        
        for (const stmt of node.consequent || []) {
            this.visitNode(stmt);
        }
    }
    
    /**
     * Visit break statement
     */
    visitBreakStatement(node) {
        if (this.inLoop === 0 && this.inSwitch === 0) {
            this.error("'break' statement outside of loop or switch", node);
        }
    }
    
    /**
     * Visit continue statement
     */
    visitContinueStatement(node) {
        if (this.inLoop === 0) {
            this.error("'continue' statement outside of loop", node);
        }
    }
    
    /**
     * Visit return statement
     */
    visitReturnStatement(node) {
        if (node.value) {
            this.visitNode(node.value);
        }
    }
    
    /**
     * Visit goto statement
     */
    visitGotoStatement(node) {
        if (node.label) {
            this.currentScope.useLabel(node.label);
        } else {
            this.error('goto statement requires a label', node);
        }
    }
    
    /**
     * Visit label
     */
    visitLabel(node) {
        if (this.currentScope.labels.has(node.name)) {
            this.error(`Duplicate label '${node.name}'`, node);
        } else {
            this.currentScope.defineLabel(node.name, node.line);
        }
    }
    
    /**
     * Visit local function
     */
    visitLocalFunction(node) {
        if (!node.isDeclaration && node.body) {
            this.enterScope('function');
            this.visitNode(node.body);
            this.exitScope();
        }
    }
    
    /**
     * Visit expression statement
     */
    visitExpressionStatement(node) {
        if (node.expression) {
            this.visitNode(node.expression);
        }
    }
    
    /**
     * Visit assignment
     */
    visitAssignment(node) {
        // Visit value first
        if (node.value) {
            this.visitNode(node.value);
        }
        
        // Register variable
        if (node.target && node.target.type === NodeType.IDENTIFIER) {
            const varName = node.target.name;
            this.defineVariable(varName, node);
        } else if (node.target && node.target.type === NodeType.ARRAY_ACCESS) {
            this.visitNode(node.target);
            // Also define the array variable
            if (node.target.array && node.target.array.type === NodeType.IDENTIFIER) {
                this.defineVariable(node.target.array.name, node);
            }
        }
    }
    
    /**
     * Define a variable in the current scope
     */
    defineVariable(name, node) {
        const scopeType = this.getVariableScope(name);
        
        // Define in appropriate scope based on prefix
        const info = {
            line: node.line,
            column: node.column,
            type: name.endsWith('$') ? 'string' : 'number'
        };
        
        if (scopeType === 'scope' || scopeType === 'temp') {
            // Local variables
            this.currentScope.define(name, info);
        } else {
            // Global or NPC variables - define in appropriate parent scope
            let scope = this.currentScope;
            while (scope) {
                if (scope.type === 'npc' && (scopeType === 'npc' || scopeType === 'perm')) {
                    scope.define(name, info);
                    break;
                }
                if (scope.type === 'global' && scopeType === 'global') {
                    scope.define(name, info);
                    break;
                }
                scope = scope.parent;
            }
        }
    }
    
    /**
     * Get variable scope type from name prefix
     */
    getVariableScope(name) {
        if (name.startsWith('.@')) return 'scope';
        if (name.startsWith('$@')) return 'global_temp';
        if (name.startsWith('.')) return 'npc';
        if (name.startsWith('@')) return 'temp';
        if (name.startsWith('$')) return 'global';
        if (name.startsWith('##')) return 'account_global';
        if (name.startsWith('#')) return 'account';
        if (name.startsWith("'")) return 'instance';
        return 'perm'; // Permanent character variable
    }
    
    /**
     * Visit call expression
     */
    visitCallExpression(node) {
        const funcName = typeof node.callee === 'string' ? node.callee : 
                        (node.callee && node.callee.name ? node.callee.name : 'unknown');
        
        // Check if it's a known command
        const cmdInfo = getCommandInfo(funcName);
        
        if (cmdInfo) {
            // Validate argument count
            const minArgs = cmdInfo.params.filter(p => !p.optional && !p.variadic).length;
            const maxArgs = cmdInfo.params.some(p => p.variadic) ? Infinity : cmdInfo.params.length;
            const argCount = (node.arguments || []).length;
            
            if (argCount < minArgs) {
                this.error(`'${funcName}' expects at least ${minArgs} argument(s), got ${argCount}`, node);
            } else if (argCount > maxArgs) {
                this.warning(`'${funcName}' expects at most ${maxArgs} argument(s), got ${argCount}`, node);
            }
        } else if (!KEYWORDS.has(funcName) && !this.definedFunctions.has(funcName)) {
            // Unknown function - could be user-defined
            this.usedFunctions.add(funcName);
        }
        
        // Visit arguments
        for (const arg of node.arguments || []) {
            this.visitNode(arg);
        }
        
        // Special handling for certain commands
        this.checkSpecialCommand(funcName, node);
    }
    
    /**
     * Check special command semantics
     */
    checkSpecialCommand(funcName, node) {
        switch (funcName) {
            case 'goto':
                // Label should be checked
                if (node.arguments && node.arguments[0]) {
                    const label = node.arguments[0];
                    if (label.type === NodeType.IDENTIFIER) {
                        this.currentScope.useLabel(label.name);
                    }
                }
                break;
            
            case 'callsub':
                // Label should exist
                if (node.arguments && node.arguments[0]) {
                    const label = node.arguments[0];
                    if (label.type === NodeType.IDENTIFIER) {
                        this.currentScope.useLabel(label.name);
                    }
                }
                break;
            
            case 'menu':
                // Check menu format (string, label pairs)
                const args = node.arguments || [];
                if (args.length % 2 !== 0) {
                    this.warning("'menu' should have pairs of (option, label)", node);
                }
                // Mark labels as used
                for (let i = 1; i < args.length; i += 2) {
                    if (args[i].type === NodeType.IDENTIFIER) {
                        this.currentScope.useLabel(args[i].name);
                    }
                }
                break;
            
            case 'callfunc':
                // Mark function as used
                if (node.arguments && node.arguments[0]) {
                    const funcArg = node.arguments[0];
                    if (funcArg.type === NodeType.STRING || funcArg.type === NodeType.LITERAL) {
                        this.usedFunctions.add(funcArg.value);
                    }
                }
                break;
            
            case 'set':
                // Variable should be first argument
                if (node.arguments && node.arguments.length >= 2) {
                    const varArg = node.arguments[0];
                    if (varArg.type === NodeType.IDENTIFIER) {
                        this.defineVariable(varArg.name, node);
                    }
                }
                break;
            
            case 'setarray':
                // Array variable should be first argument
                if (node.arguments && node.arguments[0]) {
                    const arrArg = node.arguments[0];
                    if (arrArg.type === NodeType.IDENTIFIER) {
                        this.defineVariable(arrArg.name, node);
                    } else if (arrArg.type === NodeType.ARRAY_ACCESS && arrArg.array) {
                        if (arrArg.array.type === NodeType.IDENTIFIER) {
                            this.defineVariable(arrArg.array.name, node);
                        }
                    }
                }
                break;
            
            case 'input':
                // Variable should be first argument
                if (node.arguments && node.arguments[0]) {
                    const varArg = node.arguments[0];
                    if (varArg.type === NodeType.IDENTIFIER) {
                        this.defineVariable(varArg.name, node);
                    } else if (varArg.type === NodeType.ARRAY_ACCESS && varArg.array) {
                        if (varArg.array.type === NodeType.IDENTIFIER) {
                            this.defineVariable(varArg.array.name, node);
                        }
                    }
                }
                break;
        }
    }
    
    /**
     * Visit binary expression
     */
    visitBinaryExpression(node) {
        this.visitNode(node.left);
        this.visitNode(node.right);
        
        // Type checking
        if (node.operator === '+' && node.left && node.right) {
            // String concatenation is fine, but warn about potential issues
        }
    }
    
    /**
     * Visit unary expression
     */
    visitUnaryExpression(node) {
        this.visitNode(node.operand);
    }
    
    /**
     * Visit ternary expression
     */
    visitTernaryExpression(node) {
        this.visitNode(node.condition);
        this.visitNode(node.consequent);
        this.visitNode(node.alternate);
    }
    
    /**
     * Visit identifier
     */
    visitIdentifier(node) {
        // Check if it's a constant
        if (CONSTANTS.has(node.name)) {
            return; // Constants are always valid
        }
        
        // Check if it's a variable that should be defined
        const prefix = node.name.charAt(0);
        
        // Only warn for local scope variables (.@) that might not be defined
        // Other variable types could be defined elsewhere
        if (node.name.startsWith('.@')) {
            const found = this.currentScope.lookup(node.name);
            if (!found) {
                // This is a potential issue, but could be intentional (reading undefined = 0/"")
                // So we make it an info rather than warning
                // this.info(`Variable '${node.name}' used before being defined`, node);
            }
        }
    }
    
    /**
     * Visit array access
     */
    visitArrayAccess(node) {
        this.visitNode(node.array);
        this.visitNode(node.index);
    }
    
    /**
     * Check for unused variables (advanced linting)
     */
    checkUnusedVariables(source) {
        const lines = source.split('\n');
        const variables = new Map(); // varName -> { defined: [lines], used: [lines] }
        
        // Regex patterns for variable types
        const varPatterns = [
            /\.@([A-Za-z_][A-Za-z0-9_]*)/g,  // .@local
            /@([A-Za-z_][A-Za-z0-9_]*)/g,     // @temp
            /\.([A-Za-z_][A-Za-z0-9_]*)/g,    // .npc
            /\$@([A-Za-z_][A-Za-z0-9_]*)/g,   // $@global_temp
            /\$([A-Za-z_][A-Za-z0-9_]*)/g,    // $global
            /#([A-Za-z_][A-Za-z0-9_]*)/g,     // #account
            /##([A-Za-z_][A-Za-z0-9_]*)/g,    // ##account_global
            /'([A-Za-z_][A-Za-z0-9_]*)/g      // 'instance
        ];
        
        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            const lineNum = i + 1;
            
            // Skip comments and empty lines
            if (line.trim().startsWith('//') || line.trim().startsWith('/*') || !line.trim()) {
                continue;
            }
            
            // Find all variables in this line
            for (const pattern of varPatterns) {
                let match;
                pattern.lastIndex = 0; // Reset regex
                
                while ((match = pattern.exec(line)) !== null) {
                    const fullVar = match[0];
                    
                    // Skip built-in variables
                    if (typeof BUILTIN_VARIABLES !== 'undefined' && 
                        BUILTIN_VARIABLES.some(v => v.name === fullVar)) {
                        continue;
                    }
                    
                    if (!variables.has(fullVar)) {
                        variables.set(fullVar, { defined: [], used: [] });
                    }
                    
                    const varInfo = variables.get(fullVar);
                    
                    // Check if it's a definition (assignment)
                    const beforeVar = line.substring(0, match.index);
                    const afterVar = line.substring(match.index + fullVar.length);
                    
                    // It's a definition if there's an = after it (not ==, !=, <=, >=)
                    if (/^\s*(\[.*?\])?\s*=(?!=)/.test(afterVar)) {
                        varInfo.defined.push(lineNum);
                    } else {
                        // It's a usage
                        varInfo.used.push(lineNum);
                    }
                }
            }
        }
        
        // Check for unused variables
        for (const [varName, info] of variables.entries()) {
            // Only warn about local variables (.@) and temp variables (@)
            if (!varName.startsWith('.@') && !varName.startsWith('@')) {
                continue;
            }
            
            if (info.defined.length > 0 && info.used.length === 0) {
                this.diagnostics.push(new Diagnostic(
                    Severity.WARNING,
                    `Variável '${varName}' definida mas nunca usada`,
                    info.defined[0],
                    1
                ));
            }
        }
    }
    
    /**
     * Check for undefined variables (variables used before definition)
     * NOTE: In rAthena, variables don't need to be declared before use.
     * They are automatically created on first assignment or use.
     * This method is kept for potential future use but does nothing.
     */
    checkUndefinedVariables(source) {
        // No-op: rAthena variables are implicitly declared
        // Variables like @temp, .@local, $global, etc. are created automatically
    }
}

// Export for use in other modules
if (typeof window !== 'undefined') {
    window.Severity = Severity;
    window.Diagnostic = Diagnostic;
    window.Linter = Linter;
}

