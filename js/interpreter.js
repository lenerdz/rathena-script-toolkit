/**
 * rAthena Script Interpreter
 * Visual step-by-step interpreter for rAthena scripts
 */

/**
 * Execution state
 */
const ExecutionState = {
    IDLE: 'idle',
    RUNNING: 'running',
    PAUSED: 'paused',
    WAITING_INPUT: 'waiting_input',
    WAITING_MENU: 'waiting_menu',
    WAITING_NEXT: 'waiting_next',
    FINISHED: 'finished',
    ERROR: 'error'
};

/**
 * Interpreter class
 */
class Interpreter {
    constructor() {
        this.callbacks = {
            onMessage: () => {},
            onNext: () => {},
            onClose: () => {},
            onMenu: () => {},
            onInput: () => {},
            onVariableChange: () => {},
            onLineExecute: () => {},
            onLog: () => {},
            onEnd: () => {},
            onError: () => {}
        };
        
        this.reset();
    }
    
    /**
     * Set callbacks
     */
    setCallbacks(callbacks) {
        this.callbacks = { ...this.callbacks, ...callbacks };
    }
    
    /**
     * Reset interpreter state
     */
    reset() {
        this.state = ExecutionState.IDLE;
        this.ast = null;
        this.currentNPC = null;
        this.currentNode = null;
        this.executionStack = [];
        this.variables = {};
        this.labels = {};
        this.localFunctions = {};
        this.callStack = [];
        this.currentLine = 0;
        this.stepDelay = 500;
        this.stepTimer = null;
        this.pendingInput = null;
        this.menuResult = null;
        this.stepMode = false;
        this.pendingSwitch = null;
        
        // Simulated player data
        this.playerData = {
            name: 'Player',
            charId: 150000,
            accountId: 2000000,
            baseLevel: 99,
            jobLevel: 50,
            zeny: 100000,
            hp: 5000,
            maxHp: 5000,
            sp: 500,
            maxSp: 500,
            sex: 1,
            class: 0,
            weight: 1000,
            maxWeight: 20000
        };
        
        // Built-in constants
        this.constants = {
            'Zeny': () => this.playerData.zeny,
            'Hp': () => this.playerData.hp,
            'MaxHp': () => this.playerData.maxHp,
            'Sp': () => this.playerData.sp,
            'MaxSp': () => this.playerData.maxSp,
            'BaseLevel': () => this.playerData.baseLevel,
            'JobLevel': () => this.playerData.jobLevel,
            'Sex': () => this.playerData.sex,
            'Class': () => this.playerData.class,
            'Weight': () => this.playerData.weight,
            'MaxWeight': () => this.playerData.maxWeight,
            'true': () => 1,
            'false': () => 0
        };
    }
    
    /**
     * Set execution speed (1-10)
     */
    setSpeed(speed) {
        this.stepDelay = Math.max(50, 1100 - (speed * 100));
    }
    
    /**
     * Get all variables
     */
    getVariables() {
        return { ...this.variables };
    }
    
    /**
     * Execute AST
     * @param {Object} ast - The parsed AST
     * @param {boolean} stepMode - Whether to run in step-by-step mode
     * @param {Object} targetNPC - Specific NPC definition to execute (optional)
     */
    execute(ast, stepMode = false, targetNPC = null) {
        this.reset();
        this.ast = ast;
        this.stepMode = stepMode;
        
        // Collect all functions first
        if (ast && ast.definitions) {
            for (const node of ast.definitions) {
                if (node.type === 'FUNCTION_DEF') {
                    this.localFunctions[node.name] = node.body;
                }
            }
        }
        
        // Also check old structure
        if (ast && ast.body) {
            for (const node of ast.body) {
                if (node.type === NodeType.FUNCTION_DEF) {
                    this.localFunctions[node.name] = node.body;
                }
            }
        }
        
        // If a specific NPC was provided, use it
        if (targetNPC) {
            this.currentNPC = targetNPC;
            if (targetNPC.body) {
                this.collectLabels(targetNPC.body);
                this.collectLocalFunctions(targetNPC.body);
            }
        } else {
            // Find first executable NPC from definitions
            if (ast && ast.definitions) {
                for (const node of ast.definitions) {
                    if ((node.type === 'NPC_DEF' || node.type === NodeType.NPC) && node.body) {
                        this.currentNPC = node;
                        this.collectLabels(node.body);
                        this.collectLocalFunctions(node.body);
                        break;
                    }
                }
            }
            
            // Fallback to old structure
            if (!this.currentNPC && ast && ast.body) {
                for (const node of ast.body) {
                    if (node.type === NodeType.NPC && node.body) {
                        this.currentNPC = node;
                        this.collectLabels(node.body);
                        this.collectLocalFunctions(node.body);
                        break;
                    }
                }
            }
        }
        
        if (!this.currentNPC || !this.currentNPC.body) {
            this.log('error', 'Nenhum NPC encontrado para executar');
            this.callbacks.onError({ message: 'Nenhum NPC encontrado no script', line: 1 });
            return;
        }
        
        this.log('info', `Iniciando execução: ${this.currentNPC.name || 'NPC'}`);
        
        // Initialize execution stack
        this.executionStack = [{
            block: this.currentNPC.body,
            index: 0,
            type: 'block'
        }];
        
        if (stepMode) {
            this.state = ExecutionState.PAUSED;
        } else {
            this.state = ExecutionState.RUNNING;
            this.runStep();
        }
    }
    
    /**
     * Pause execution
     */
    pause() {
        if (this.state === ExecutionState.RUNNING) {
            this.state = ExecutionState.PAUSED;
            if (this.stepTimer) {
                clearTimeout(this.stepTimer);
                this.stepTimer = null;
            }
            this.log('info', 'Execução pausada');
        }
    }
    
    /**
     * Resume execution
     */
    resume() {
        if (this.state === ExecutionState.PAUSED) {
            this.state = ExecutionState.RUNNING;
            this.stepMode = false;
            this.log('info', 'Execução retomada');
            this.runStep();
        }
    }
    
    /**
     * Execute single step
     */
    step() {
        if (this.state === ExecutionState.PAUSED || this.state === ExecutionState.IDLE) {
            this.stepMode = true;
            this.executeNextStatement();
        }
    }
    
    /**
     * Continue execution after next button
     */
    continueExecution() {
        if (this.state === ExecutionState.WAITING_NEXT) {
            this.state = this.stepMode ? ExecutionState.PAUSED : ExecutionState.RUNNING;
            if (!this.stepMode) {
                this.runStep();
            }
        }
    }
    
    /**
     * Select menu option
     */
    selectMenuOption(index) {
        if (this.state === ExecutionState.WAITING_MENU) {
            this.menuResult = index;
            this.setVariable('@menu', index);
            
            // Se há um switch pendente, re-executá-lo com o valor correto
            if (this.pendingSwitch) {
                const stmt = this.pendingSwitch;
                this.pendingSwitch = null;
                this.state = this.stepMode ? ExecutionState.PAUSED : ExecutionState.RUNNING;
                this.executeSwitchStatement(stmt);
                if (!this.stepMode && this.state === ExecutionState.RUNNING) {
                    this.runStep();
                }
            } else {
                this.state = this.stepMode ? ExecutionState.PAUSED : ExecutionState.RUNNING;
                if (!this.stepMode) {
                    this.runStep();
                }
            }
        }
    }
    
    /**
     * Submit input value
     */
    submitInput(value) {
        if (this.state === ExecutionState.WAITING_INPUT && this.pendingInput) {
            const { varName, isString } = this.pendingInput;
            const finalValue = isString ? String(value) : parseInt(value) || 0;
            this.setVariable(varName, finalValue);
            this.pendingInput = null;
            this.state = this.stepMode ? ExecutionState.PAUSED : ExecutionState.RUNNING;
            if (!this.stepMode) {
                this.runStep();
            }
        }
    }
    
    /**
     * Collect labels from a block
     */
    collectLabels(block) {
        if (!block || !block.statements) return;
        
        for (const stmt of block.statements) {
            if (stmt.type === NodeType.LABEL) {
                this.labels[stmt.name] = stmt;
            }
        }
    }
    
    /**
     * Collect local functions from a block
     */
    collectLocalFunctions(block) {
        if (!block || !block.statements) return;
        
        for (const stmt of block.statements) {
            if (stmt.type === NodeType.FUNCTION_LOCAL && !stmt.isDeclaration && stmt.body) {
                this.localFunctions[stmt.name] = stmt.body;
            }
        }
    }
    
    /**
     * Log a message
     */
    log(type, message, command = '') {
        this.callbacks.onLog({
            type,
            message,
            command,
            line: this.currentLine
        });
    }
    
    /**
     * Run next step with delay
     */
    runStep() {
        if (this.state !== ExecutionState.RUNNING) return;
        
        this.executeNextStatement();
        
        if (this.state === ExecutionState.RUNNING) {
            this.stepTimer = setTimeout(() => this.runStep(), this.stepDelay);
        }
    }
    
    /**
     * Execute next statement
     */
    executeNextStatement() {
        if (this.executionStack.length === 0) {
            this.finish();
            return;
        }
        
        const frame = this.executionStack[this.executionStack.length - 1];
        
        if (!frame.block || !frame.block.statements) {
            this.executionStack.pop();
            
            // Check for loop continuation
            if (frame.type === 'for' && frame.condition) {
                if (frame.update) this.executeExpression(frame.update);
                if (this.executeExpression(frame.condition)) {
                    this.executionStack.push({
                        block: frame.originalBody,
                        index: 0,
                        type: 'for',
                        condition: frame.condition,
                        update: frame.update,
                        originalBody: frame.originalBody
                    });
                }
            } else if (frame.type === 'while' && frame.condition) {
                if (this.executeExpression(frame.condition)) {
                    this.executionStack.push({
                        block: frame.originalBody,
                        index: 0,
                        type: 'while',
                        condition: frame.condition,
                        originalBody: frame.originalBody
                    });
                }
            } else if (frame.type === 'do_while' && frame.condition) {
                if (this.executeExpression(frame.condition)) {
                    this.executionStack.push({
                        block: frame.originalBody,
                        index: 0,
                        type: 'do_while',
                        condition: frame.condition,
                        originalBody: frame.originalBody
                    });
                }
            }
            return;
        }
        
        if (frame.index >= frame.block.statements.length) {
            this.executionStack.pop();
            
            // Check for loop continuation
            if (frame.type === 'for' && frame.condition) {
                if (frame.update) this.executeExpression(frame.update);
                if (this.executeExpression(frame.condition)) {
                    this.executionStack.push({
                        block: frame.originalBody,
                        index: 0,
                        type: 'for',
                        condition: frame.condition,
                        update: frame.update,
                        originalBody: frame.originalBody
                    });
                }
            } else if (frame.type === 'while' && frame.condition) {
                if (this.executeExpression(frame.condition)) {
                    this.executionStack.push({
                        block: frame.originalBody,
                        index: 0,
                        type: 'while',
                        condition: frame.condition,
                        originalBody: frame.originalBody
                    });
                }
            } else if (frame.type === 'do_while' && frame.condition) {
                if (this.executeExpression(frame.condition)) {
                    this.executionStack.push({
                        block: frame.originalBody,
                        index: 0,
                        type: 'do_while',
                        condition: frame.condition,
                        originalBody: frame.originalBody
                    });
                }
            }
            return;
        }
        
        const stmt = frame.block.statements[frame.index];
        frame.index++;
        
        this.currentNode = stmt;
        this.currentLine = stmt.line || 0;
        
        this.callbacks.onLineExecute(this.currentLine);
        
        try {
            this.executeStatement(stmt);
        } catch (e) {
            this.error(e.message);
        }
    }
    
    /**
     * Execute a statement
     */
    executeStatement(stmt) {
        if (!stmt) return;
        
        switch (stmt.type) {
            case NodeType.EXPRESSION_STMT:
                this.executeExpression(stmt.expression);
                break;
            
            case NodeType.IF_STMT:
                this.executeIfStatement(stmt);
                break;
            
            case NodeType.FOR_STMT:
                this.executeForStatement(stmt);
                break;
            
            case NodeType.WHILE_STMT:
                this.executeWhileStatement(stmt);
                break;
            
            case NodeType.DO_WHILE_STMT:
                this.executeDoWhileStatement(stmt);
                break;
            
            case NodeType.SWITCH_STMT:
                this.executeSwitchStatement(stmt);
                break;
            
            case NodeType.BREAK_STMT:
                this.executeBreak();
                break;
            
            case NodeType.CONTINUE_STMT:
                this.executeContinue();
                break;
            
            case NodeType.RETURN_STMT:
                this.executeReturn(stmt);
                break;
            
            case NodeType.GOTO_STMT:
                this.executeGoto(stmt);
                break;
            
            case NodeType.LABEL:
                this.log('info', `Label: ${stmt.name}`, 'LABEL');
                break;
            
            case NodeType.FUNCTION_LOCAL:
                // Function definitions are collected at load time
                break;
            
            case NodeType.BLOCK:
                this.executionStack.push({
                    block: stmt,
                    index: 0,
                    type: 'block'
                });
                break;
            
            case NodeType.EMPTY_STMT:
                break;
            
            default:
                this.log('warning', `Tipo de statement desconhecido: ${stmt.type}`);
        }
    }
    
    /**
     * Execute an expression and return its value
     */
    executeExpression(expr) {
        if (!expr) return 0;
        
        switch (expr.type) {
            case NodeType.LITERAL:
                return expr.value;
            
            case NodeType.IDENTIFIER:
                return this.getVariable(expr.name);
            
            case NodeType.ARRAY_ACCESS:
                return this.getArrayElement(expr);
            
            case NodeType.ASSIGNMENT:
                return this.executeAssignment(expr);
            
            case NodeType.BINARY_EXPR:
                return this.executeBinaryExpression(expr);
            
            case NodeType.UNARY_EXPR:
                return this.executeUnaryExpression(expr);
            
            case NodeType.TERNARY_EXPR:
                return this.executeTernaryExpression(expr);
            
            case NodeType.CALL_EXPR:
                return this.executeCallExpression(expr);
            
            default:
                return 0;
        }
    }
    
    /**
     * Get variable value
     */
    getVariable(name) {
        if (this.constants[name]) {
            return this.constants[name]();
        }
        
        if (name in this.variables) {
            return this.variables[name];
        }
        
        return name.endsWith('$') ? '' : 0;
    }
    
    /**
     * Set variable value
     */
    setVariable(name, value) {
        if (name === 'Zeny') {
            this.playerData.zeny = Math.max(0, value);
        }
        
        const oldValue = this.variables[name];
        this.variables[name] = value;
        
        if (oldValue !== value) {
            this.callbacks.onVariableChange(name, value);
        }
        
        return value;
    }
    
    /**
     * Get array element
     */
    getArrayElement(expr) {
        const index = this.executeExpression(expr.index);
        const arrayName = expr.array.name + '[' + index + ']';
        return this.getVariable(arrayName);
    }
    
    /**
     * Set array element
     */
    setArrayElement(expr, value) {
        const index = this.executeExpression(expr.index);
        const arrayName = expr.array.name + '[' + index + ']';
        return this.setVariable(arrayName, value);
    }
    
    /**
     * Execute assignment
     */
    executeAssignment(expr) {
        const value = this.executeExpression(expr.value);
        let result;
        
        if (expr.target.type === NodeType.ARRAY_ACCESS) {
            const currentValue = this.getArrayElement(expr.target);
            result = this.applyAssignmentOp(expr.operator, currentValue, value);
            this.setArrayElement(expr.target, result);
        } else {
            const name = expr.target.name;
            const currentValue = this.getVariable(name);
            result = this.applyAssignmentOp(expr.operator, currentValue, value);
            this.setVariable(name, result);
        }
        
        return result;
    }
    
    /**
     * Apply assignment operator
     */
    applyAssignmentOp(op, current, value) {
        switch (op) {
            case '=': return value;
            case '+=': return typeof current === 'string' ? current + value : current + value;
            case '-=': return current - value;
            case '*=': return current * value;
            case '/=': return value !== 0 ? Math.floor(current / value) : 0;
            case '%=': return value !== 0 ? current % value : 0;
            case '&=': return current & value;
            case '|=': return current | value;
            case '^=': return current ^ value;
            case '<<=': return current << value;
            case '>>=': return current >> value;
            default: return value;
        }
    }
    
    /**
     * Execute binary expression
     */
    executeBinaryExpression(expr) {
        const left = this.executeExpression(expr.left);
        const right = this.executeExpression(expr.right);
        
        switch (expr.operator) {
            case '+': 
                if (typeof left === 'string' || typeof right === 'string') {
                    return String(left) + String(right);
                }
                return left + right;
            case '-': return left - right;
            case '*': return left * right;
            case '/': return right !== 0 ? Math.floor(left / right) : 0;
            case '%': return right !== 0 ? left % right : 0;
            
            case '==': return left == right ? 1 : 0;
            case '!=': return left != right ? 1 : 0;
            case '<': return left < right ? 1 : 0;
            case '>': return left > right ? 1 : 0;
            case '<=': return left <= right ? 1 : 0;
            case '>=': return left >= right ? 1 : 0;
            
            case '&&': return (left && right) ? 1 : 0;
            case '||': return (left || right) ? 1 : 0;
            
            case '&': return left & right;
            case '|': return left | right;
            case '^': return left ^ right;
            case '<<': return left << right;
            case '>>': return left >> right;
            
            default: return 0;
        }
    }
    
    /**
     * Execute unary expression
     */
    executeUnaryExpression(expr) {
        if (expr.prefix) {
            switch (expr.operator) {
                case '-': return -this.executeExpression(expr.operand);
                case '!': return this.executeExpression(expr.operand) ? 0 : 1;
                case '~': return ~this.executeExpression(expr.operand);
                case '++':
                    if (expr.operand.type === NodeType.IDENTIFIER) {
                        const val = this.getVariable(expr.operand.name) + 1;
                        this.setVariable(expr.operand.name, val);
                        return val;
                    }
                    break;
                case '--':
                    if (expr.operand.type === NodeType.IDENTIFIER) {
                        const val = this.getVariable(expr.operand.name) - 1;
                        this.setVariable(expr.operand.name, val);
                        return val;
                    }
                    break;
            }
        } else {
            const val = this.executeExpression(expr.operand);
            if (expr.operand.type === NodeType.IDENTIFIER) {
                if (expr.operator === '++') {
                    this.setVariable(expr.operand.name, val + 1);
                } else if (expr.operator === '--') {
                    this.setVariable(expr.operand.name, val - 1);
                }
            }
            return val;
        }
        
        return 0;
    }
    
    /**
     * Execute ternary expression
     */
    executeTernaryExpression(expr) {
        const condition = this.executeExpression(expr.condition);
        return condition ? this.executeExpression(expr.consequent) : this.executeExpression(expr.alternate);
    }
    
    /**
     * Execute call expression
     */
    executeCallExpression(expr) {
        const funcName = typeof expr.callee === 'string' ? expr.callee : 
                        (expr.callee && expr.callee.name ? expr.callee.name : 'unknown');
        
        const args = (expr.arguments || []).map(arg => this.executeExpression(arg));
        
        this.log('info', `${funcName}(${args.map(a => typeof a === 'string' ? '"' + a + '"' : a).join(', ')})`, funcName);
        
        return this.executeBuiltinCommand(funcName, args, expr);
    }
    
    /**
     * Execute built-in command
     */
    executeBuiltinCommand(name, args, expr) {
        switch (name) {
            // Dialog commands
            case 'mes':
                for (const text of args) {
                    this.callbacks.onMessage(String(text));
                }
                return 0;
            
            case 'next':
                this.state = ExecutionState.WAITING_NEXT;
                this.callbacks.onNext();
                return 0;
            
            case 'close':
                this.callbacks.onClose();
                this.finish();
                return 0;
            
            case 'close2':
            case 'close3':
                this.callbacks.onClose();
                return 0;
            
            case 'clear':
                return 0;
            
            // Menu commands
            case 'select':
            case 'prompt':
                // Se já temos um resultado do menu, retorná-lo
                if (this.menuResult !== null) {
                    const result = this.menuResult;
                    this.menuResult = null; // Resetar para próxima vez
                    return result;
                }
                
                // Caso contrário, mostrar o menu e aguardar
                const options = [];
                for (const arg of args) {
                    const parts = String(arg).split(':');
                    options.push(...parts.filter(o => o.trim()));
                }
                this.state = ExecutionState.WAITING_MENU;
                this.callbacks.onMenu(options);
                return null; // Retornar null para indicar que está aguardando
            
            case 'menu':
                const menuOpts = [];
                for (let i = 0; i < args.length; i += 2) {
                    if (args[i]) menuOpts.push(String(args[i]));
                }
                this.state = ExecutionState.WAITING_MENU;
                this.callbacks.onMenu(menuOpts);
                return 0;
            
            // Input
            case 'input':
                if (expr.arguments && expr.arguments[0]) {
                    const targetExpr = expr.arguments[0];
                    let varName = '';
                    if (targetExpr.type === NodeType.IDENTIFIER) {
                        varName = targetExpr.name;
                    } else if (targetExpr.type === NodeType.ARRAY_ACCESS) {
                        const idx = this.executeExpression(targetExpr.index);
                        varName = targetExpr.array.name + '[' + idx + ']';
                    }
                    const isString = varName.endsWith('$') || varName.includes('$[');
                    this.pendingInput = { varName, isString };
                    this.state = ExecutionState.WAITING_INPUT;
                    this.callbacks.onInput(varName, isString ? 'string' : 'number');
                }
                return 0;
            
            // Variables
            case 'set':
                if (expr.arguments && expr.arguments.length >= 2) {
                    const target = expr.arguments[0];
                    const value = args[1];
                    if (target.type === NodeType.IDENTIFIER) {
                        this.setVariable(target.name, value);
                    } else if (target.type === NodeType.ARRAY_ACCESS) {
                        this.setArrayElement(target, value);
                    }
                    return value;
                }
                return 0;
            
            case 'setarray':
                if (expr.arguments && expr.arguments.length >= 2) {
                    const target = expr.arguments[0];
                    let baseName = '';
                    let startIndex = 0;
                    
                    if (target.type === NodeType.IDENTIFIER) {
                        baseName = target.name;
                    } else if (target.type === NodeType.ARRAY_ACCESS) {
                        baseName = target.array.name;
                        startIndex = this.executeExpression(target.index);
                    }
                    
                    for (let i = 1; i < args.length; i++) {
                        this.setVariable(`${baseName}[${startIndex + (i - 1)}]`, args[i]);
                    }
                }
                return 0;
            
            case 'getarraysize':
                const arrayName = String(args[0] || '').replace(/\[\d+\]$/, '');
                let maxIndex = -1;
                const pattern = new RegExp(`^${arrayName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\[(\\d+)\\]$`);
                for (const key of Object.keys(this.variables)) {
                    const match = key.match(pattern);
                    if (match) {
                        const idx = parseInt(match[1]);
                        if (idx > maxIndex) maxIndex = idx;
                    }
                }
                return maxIndex + 1;
            
            // Flow control
            case 'end':
                this.finish();
                return 0;
            
            case 'callfunc':
                const funcName = String(args[0] || '');
                if (this.localFunctions[funcName]) {
                    return this.executeUserFunction(funcName, args.slice(1));
                }
                this.log('warning', `Função '${funcName}' não encontrada`);
                return 0;
            
            case 'callsub':
                const labelName = typeof args[0] === 'string' ? args[0] : 
                                 (expr.arguments[0]?.name || '');
                if (this.labels[labelName]) {
                    this.callStack.push({ args: args.slice(1) });
                    this.jumpToLabel(labelName);
                } else {
                    this.log('warning', `Label '${labelName}' não encontrado`);
                }
                return 0;
            
            case 'getarg':
                const index = args[0] || 0;
                const defaultVal = args.length > 1 ? args[1] : 0;
                if (this.callStack.length > 0) {
                    const frame = this.callStack[this.callStack.length - 1];
                    if (frame.args && index < frame.args.length) {
                        return frame.args[index];
                    }
                }
                return defaultVal;
            
            case 'getargcount':
                if (this.callStack.length > 0) {
                    return (this.callStack[this.callStack.length - 1].args || []).length;
                }
                return 0;
            
            // Info commands
            case 'strcharinfo':
                switch (args[0] || 0) {
                    case 0: return this.playerData.name;
                    case 1: return 'Party';
                    case 2: return 'Guild';
                    case 3: return 'prontera';
                    default: return '';
                }
            
            case 'getcharid':
                switch (args[0] || 0) {
                    case 0: return this.playerData.charId;
                    case 1: return 0;
                    case 2: return 0;
                    case 3: return this.playerData.accountId;
                    default: return 0;
                }
            
            case 'getskilllv':
                return 0;
            
            // Item commands
            case 'getitem':
                this.log('info', `Recebeu ${args[1] || 1}x Item #${args[0]}`, 'getitem');
                return 0;
            
            case 'delitem':
                this.log('info', `Perdeu ${args[1] || 1}x Item #${args[0]}`, 'delitem');
                return 0;
            
            case 'countitem':
                return 0;
            
            case 'getitemname':
                return `Item_${args[0] || 0}`;
            
            // Misc
            case 'rand':
                if (args.length === 1) {
                    return Math.floor(Math.random() * args[0]);
                } else if (args.length >= 2) {
                    return Math.floor(Math.random() * (args[1] - args[0] + 1)) + args[0];
                }
                return 0;
            
            case 'announce':
            case 'mapannounce':
                this.log('info', `[Announce] ${args[0]}`, 'announce');
                return 0;
            
            case 'npctalk':
            case 'debugmes':
            case 'dispbottom':
                this.log('info', args[0] || '', name);
                return 0;
            
            // String functions
            case 'getstrlen': return String(args[0] || '').length;
            case 'charat': return String(args[0] || '').charAt(args[1] || 0);
            case 'substr': return String(args[0] || '').substring(args[1] || 0, (args[2] || 0) + 1);
            case 'strtoupper': return String(args[0] || '').toUpperCase();
            case 'strtolower': return String(args[0] || '').toLowerCase();
            case 'replacestr': return String(args[0] || '').replace(new RegExp(args[1] || '', 'g'), args[2] || '');
            case 'countstr': return (String(args[0] || '').match(new RegExp(args[1] || '', 'g')) || []).length;
            case 'compare': return String(args[0] || '').includes(args[1] || '') ? 1 : 0;
            
            // Math functions
            case 'pow': return Math.pow(args[0] || 0, args[1] || 0);
            case 'sqrt': return Math.floor(Math.sqrt(args[0] || 0));
            case 'min': return Math.min(...args);
            case 'max': return Math.max(...args);
            case 'abs': return Math.abs(args[0] || 0);
            
            // Player commands
            case 'warp':
                this.log('info', `Warp para ${args[0]} (${args[1]}, ${args[2]})`, 'warp');
                return 0;
            
            case 'heal':
                this.playerData.hp = Math.min(this.playerData.maxHp, Math.max(0, this.playerData.hp + (args[0] || 0)));
                this.playerData.sp = Math.min(this.playerData.maxSp, Math.max(0, this.playerData.sp + (args[1] || 0)));
                return 0;
            
            case 'jobchange':
                this.playerData.class = args[0] || 0;
                return 0;
            
            // Checks
            case 'checkriding':
            case 'checkfalcon':
            case 'checkcart':
            case 'checkwug':
            case 'ismounting':
                return 0;
            
            // NPC control
            case 'enablenpc':
            case 'disablenpc':
            case 'hideonnpc':
            case 'hideoffnpc':
                this.log('info', `${name}: ${args[0]}`, name);
                return 0;
            
            // Timer
            case 'gettimetick':
                switch (args[0] || 0) {
                    case 0: return Date.now() % 86400000;
                    case 1: return Math.floor(Date.now() / 1000) % 86400;
                    case 2: return Math.floor(Date.now() / 1000);
                    default: return 0;
                }
            
            case 'gettime':
                const now = new Date();
                switch (args[0] || 0) {
                    case 1: return now.getSeconds();
                    case 2: return now.getMinutes();
                    case 3: return now.getHours();
                    case 4: return now.getDay();
                    case 5: return now.getDate();
                    case 6: return now.getMonth() + 1;
                    case 7: return now.getFullYear();
                    default: return 0;
                }
            
            case 'sleep':
            case 'sleep2':
                this.log('info', `Sleep ${args[0]}ms`, 'sleep');
                return 0;
            
            case 'is_function':
                return this.localFunctions[args[0]] ? 1 : 0;
            
            case 'playerattached':
            case 'getattachedrid':
                return this.playerData.charId;
            
            default:
                if (this.localFunctions[name]) {
                    return this.executeUserFunction(name, args);
                }
                this.log('warning', `Comando desconhecido: ${name}`);
                return 0;
        }
    }
    
    /**
     * Execute user function
     */
    executeUserFunction(name, args) {
        const funcBody = this.localFunctions[name];
        if (!funcBody) return 0;
        
        this.callStack.push({ args });
        this.executionStack.push({
            block: funcBody,
            index: 0,
            type: 'function'
        });
        
        return 0;
    }
    
    // Control flow
    executeIfStatement(stmt) {
        const condition = this.executeExpression(stmt.condition);
        
        if (condition) {
            if (stmt.consequent) {
                if (stmt.consequent.type === NodeType.BLOCK) {
                    this.executionStack.push({
                        block: stmt.consequent,
                        index: 0,
                        type: 'block'
                    });
                } else {
                    this.executeStatement(stmt.consequent);
                }
            }
        } else if (stmt.alternate) {
            if (stmt.alternate.type === NodeType.BLOCK) {
                this.executionStack.push({
                    block: stmt.alternate,
                    index: 0,
                    type: 'block'
                });
            } else {
                this.executeStatement(stmt.alternate);
            }
        }
    }
    
    executeForStatement(stmt) {
        if (stmt.init) this.executeExpression(stmt.init);
        
        if (!stmt.condition || this.executeExpression(stmt.condition)) {
            this.executionStack.push({
                block: stmt.body,
                index: 0,
                type: 'for',
                condition: stmt.condition,
                update: stmt.update,
                originalBody: stmt.body
            });
        }
    }
    
    executeWhileStatement(stmt) {
        if (this.executeExpression(stmt.condition)) {
            this.executionStack.push({
                block: stmt.body,
                index: 0,
                type: 'while',
                condition: stmt.condition,
                originalBody: stmt.body
            });
        }
    }
    
    executeDoWhileStatement(stmt) {
        this.executionStack.push({
            block: stmt.body,
            index: 0,
            type: 'do_while',
            condition: stmt.condition,
            originalBody: stmt.body
        });
    }
    
    executeSwitchStatement(stmt) {
        const value = this.executeExpression(stmt.discriminant);
        
        // Se estamos aguardando menu, salvar o switch para re-executar depois
        if (this.state === ExecutionState.WAITING_MENU && this.menuResult === null) {
            this.pendingSwitch = stmt;
            return;
        }
        
        this.setVariable('@menu', value);
        
        let matchedIndex = -1;
        let defaultIndex = -1;
        
        for (let i = 0; i < (stmt.cases || []).length; i++) {
            const clause = stmt.cases[i];
            if (clause.type === NodeType.DEFAULT_CLAUSE) {
                defaultIndex = i;
            } else if (clause.test) {
                const testVal = this.executeExpression(clause.test);
                if (testVal === value) {
                    matchedIndex = i;
                    break;
                }
            }
        }
        
        const startIndex = matchedIndex >= 0 ? matchedIndex : defaultIndex;
        
        if (startIndex >= 0) {
            const stmts = [];
            for (let i = startIndex; i < stmt.cases.length; i++) {
                stmts.push(...(stmt.cases[i].consequent || []));
            }
            
            this.executionStack.push({
                block: { statements: stmts },
                index: 0,
                type: 'switch'
            });
        }
    }
    
    executeBreak() {
        while (this.executionStack.length > 0) {
            const frame = this.executionStack.pop();
            if (['for', 'while', 'do_while', 'switch'].includes(frame.type)) {
                break;
            }
        }
    }
    
    executeContinue() {
        while (this.executionStack.length > 0) {
            const frame = this.executionStack[this.executionStack.length - 1];
            
            if (['for', 'while', 'do_while'].includes(frame.type)) {
                frame.index = frame.block.statements ? frame.block.statements.length : 0;
                break;
            }
            
            this.executionStack.pop();
        }
    }
    
    executeReturn(stmt) {
        while (this.executionStack.length > 0) {
            const frame = this.executionStack.pop();
            if (frame.type === 'function') {
                break;
            }
        }
        
        if (this.callStack.length > 0) {
            this.callStack.pop();
        }
    }
    
    executeGoto(stmt) {
        this.jumpToLabel(stmt.label);
    }
    
    jumpToLabel(labelName) {
        const label = this.labels[labelName];
        if (!label) {
            this.error(`Label '${labelName}' não encontrado`);
            return;
        }
        
        if (this.currentNPC && this.currentNPC.body) {
            const stmts = this.currentNPC.body.statements;
            const labelIndex = stmts.findIndex(s => s.type === NodeType.LABEL && s.name === labelName);
            
            if (labelIndex >= 0) {
                this.executionStack = [{
                    block: this.currentNPC.body,
                    index: labelIndex + 1,
                    type: 'block'
                }];
            }
        }
    }
    
    finish() {
        this.state = ExecutionState.FINISHED;
        this.log('success', 'Execução finalizada', 'FIM');
        
        if (this.stepTimer) {
            clearTimeout(this.stepTimer);
            this.stepTimer = null;
        }
        
        this.callbacks.onEnd();
    }
    
    error(message) {
        this.state = ExecutionState.ERROR;
        this.log('error', message, 'ERRO');
        
        if (this.stepTimer) {
            clearTimeout(this.stepTimer);
            this.stepTimer = null;
        }
        
        this.callbacks.onError({ message, line: this.currentLine });
    }
}

// Export
if (typeof window !== 'undefined') {
    window.ExecutionState = ExecutionState;
    window.Interpreter = Interpreter;
}
