/**
 * rAthena Script Parser
 * Parses tokenized rAthena scripts into an Abstract Syntax Tree (AST)
 */

// AST Node Types
const NodeType = {
    // Top-level
    PROGRAM: 'PROGRAM',
    MAPFLAG: 'MAPFLAG',
    MONSTER_SPAWN: 'MONSTER_SPAWN',
    WARP: 'WARP',
    NPC: 'NPC',
    SHOP: 'SHOP',
    FUNCTION_DEF: 'FUNCTION_DEF',
    DUPLICATE: 'DUPLICATE',
    
    // Statements
    BLOCK: 'BLOCK',
    EXPRESSION_STMT: 'EXPRESSION_STMT',
    IF_STMT: 'IF_STMT',
    FOR_STMT: 'FOR_STMT',
    WHILE_STMT: 'WHILE_STMT',
    DO_WHILE_STMT: 'DO_WHILE_STMT',
    SWITCH_STMT: 'SWITCH_STMT',
    CASE_CLAUSE: 'CASE_CLAUSE',
    DEFAULT_CLAUSE: 'DEFAULT_CLAUSE',
    BREAK_STMT: 'BREAK_STMT',
    CONTINUE_STMT: 'CONTINUE_STMT',
    RETURN_STMT: 'RETURN_STMT',
    GOTO_STMT: 'GOTO_STMT',
    LABEL: 'LABEL',
    FUNCTION_LOCAL: 'FUNCTION_LOCAL',
    EMPTY_STMT: 'EMPTY_STMT',
    
    // Expressions
    ASSIGNMENT: 'ASSIGNMENT',
    BINARY_EXPR: 'BINARY_EXPR',
    UNARY_EXPR: 'UNARY_EXPR',
    TERNARY_EXPR: 'TERNARY_EXPR',
    CALL_EXPR: 'CALL_EXPR',
    ARRAY_ACCESS: 'ARRAY_ACCESS',
    IDENTIFIER: 'IDENTIFIER',
    LITERAL: 'LITERAL',
    
    // Misc
    COMMENT: 'COMMENT',
    ERROR: 'ERROR'
};

/**
 * AST Node class
 */
class ASTNode {
    constructor(type, props = {}) {
        this.type = type;
        this.line = props.line || 0;
        this.column = props.column || 0;
        this.endLine = props.endLine || props.line || 0;
        this.endColumn = props.endColumn || props.column || 0;
        
        // Copy additional properties
        Object.keys(props).forEach(key => {
            if (!['line', 'column', 'endLine', 'endColumn'].includes(key)) {
                this[key] = props[key];
            }
        });
    }
}

/**
 * Parser class
 */
class Parser {
    constructor(tokens) {
        // Keep NEWLINE tokens for multiline support, only filter comments
        this.tokens = tokens.filter(t => 
            t.type !== TokenType.COMMENT
        );
        this.pos = 0;
        this.errors = [];
        this.warnings = [];
    }
    
    /**
     * Skip whitespace tokens (TAB and NEWLINE)
     */
    skipWhitespace() {
        while (this.match(TokenType.TAB) || this.match(TokenType.NEWLINE)) {}
    }
    
    /**
     * Get current token
     */
    current() {
        return this.tokens[this.pos] || new Token(TokenType.EOF, null, 0, 0);
    }
    
    /**
     * Peek at token at offset
     */
    peek(offset = 0) {
        const idx = this.pos + offset;
        return this.tokens[idx] || new Token(TokenType.EOF, null, 0, 0);
    }
    
    /**
     * Check if at end
     */
    isAtEnd() {
        return this.current().type === TokenType.EOF;
    }
    
    /**
     * Advance to next token
     */
    advance() {
        if (!this.isAtEnd()) {
            this.pos++;
        }
        return this.tokens[this.pos - 1];
    }
    
    /**
     * Check if current token matches type
     */
    check(type) {
        return this.current().type === type;
    }
    
    /**
     * Check if current token matches type and value
     */
    checkValue(type, value) {
        const tok = this.current();
        return tok.type === type && tok.value === value;
    }
    
    /**
     * Match and consume if type matches
     */
    match(...types) {
        for (const type of types) {
            if (this.check(type)) {
                this.advance();
                return true;
            }
        }
        return false;
    }
    
    /**
     * Match type and value
     */
    matchValue(type, value) {
        if (this.checkValue(type, value)) {
            this.advance();
            return true;
        }
        return false;
    }
    
    /**
     * Expect a token type or error
     */
    expect(type, message) {
        if (this.check(type)) {
            return this.advance();
        }
        this.error(message || `Expected ${type}`);
        return null;
    }
    
    /**
     * Add error
     */
    error(message) {
        const tok = this.current();
        this.errors.push({
            message,
            line: tok.line,
            column: tok.column,
            severity: 'error'
        });
    }
    
    /**
     * Add warning
     */
    warning(message) {
        const tok = this.current();
        this.warnings.push({
            message,
            line: tok.line,
            column: tok.column,
            severity: 'warning'
        });
    }
    
    /**
     * Synchronize after error
     */
    synchronize() {
        this.advance();
        
        while (!this.isAtEnd()) {
            // Stop at statement boundaries
            if (this.check(TokenType.SEMICOLON)) {
                this.advance();
                return;
            }
            
            if (this.check(TokenType.RBRACE)) {
                return;
            }
            
            // Stop at certain keywords
            const tok = this.current();
            if (tok.type === TokenType.KEYWORD) {
                const kw = tok.value;
                if (['if', 'for', 'while', 'switch', 'return', 'end', 'close', 'mes', 'next'].includes(kw)) {
                    return;
                }
            }
            
            if (tok.type === TokenType.LABEL) {
                return;
            }
            
            this.advance();
        }
    }
    
    /**
     * Parse the entire program
     */
    parse() {
        const program = new ASTNode(NodeType.PROGRAM, {
            body: [],
            line: 1,
            column: 1
        });
        
        while (!this.isAtEnd()) {
            try {
                const decl = this.parseTopLevel();
                if (decl) {
                    program.body.push(decl);
                }
            } catch (e) {
                this.error(e.message);
                this.synchronize();
            }
        }
        
        return program;
    }
    
    /**
     * Parse top-level declarations
     */
    parseTopLevel() {
        // Skip tabs and newlines at top level
        while (this.match(TokenType.TAB) || this.match(TokenType.NEWLINE)) {}
        
        if (this.isAtEnd()) return null;
        
        const tok = this.current();
        
        // Check for function definition
        if (this.checkValue(TokenType.KEYWORD, 'function')) {
            return this.parseFunctionDef();
        }
        
        // Check for - (floating NPC/shop)
        if (this.checkValue(TokenType.OPERATOR, '-')) {
            return this.parseFloatingDef();
        }
        
        // Should be a map-based definition (mapname,x,y,facing or just mapname)
        if (this.check(TokenType.IDENTIFIER) || this.check(TokenType.KEYWORD)) {
            return this.parseMapBasedDef();
        }
        
        // Skip unknown tokens silently at top level
        this.advance();
        return null;
    }
    
    /**
     * Parse function definition: function\tscript\tName\t{...}
     */
    parseFunctionDef() {
        const start = this.current();
        this.advance(); // function
        
        // Expect TAB
        this.match(TokenType.TAB);
        
        // Expect 'script' keyword
        if (!this.matchValue(TokenType.KEYWORD, 'script')) {
            this.error("Expected 'script' after 'function'");
        }
        
        this.match(TokenType.TAB);
        
        // Function name
        const name = this.expect(TokenType.IDENTIFIER, "Expected function name");
        
        this.match(TokenType.TAB);
        
        // Function body
        const body = this.parseBlock();
        
        return new ASTNode(NodeType.FUNCTION_DEF, {
            name: name ? name.value : 'unknown',
            body,
            line: start.line,
            column: start.column
        });
    }
    
    /**
     * Parse floating definition (- script/shop)
     */
    parseFloatingDef() {
        const start = this.current();
        this.advance(); // -
        
        this.match(TokenType.TAB);
        
        // Get the type
        const typeTok = this.current();
        
        if (this.matchValue(TokenType.KEYWORD, 'script')) {
            return this.parseNPCDef(null, start);
        } else if (this.matchValue(TokenType.KEYWORD, 'shop') || 
                   this.matchValue(TokenType.KEYWORD, 'cashshop') ||
                   this.matchValue(TokenType.KEYWORD, 'itemshop') ||
                   this.matchValue(TokenType.KEYWORD, 'pointshop')) {
            return this.parseShopDef(null, typeTok.value, start);
        } else if (this.checkValue(TokenType.KEYWORD, 'duplicate')) {
            return this.parseDuplicateDef(null, start);
        }
        
        // If it's a number or other non-keyword, skip silently
        if (this.check(TokenType.NUMBER) || !this.check(TokenType.KEYWORD)) {
            this.skipToEndOfTopLevel();
            return null;
        }
        
        this.error(`Unexpected top-level keyword: ${typeTok.value}`);
        return null;
    }
    
    /**
     * Parse map-based definition
     */
    parseMapBasedDef() {
        const start = this.current();
        
        // Parse location: mapname,x,y,facing or just mapname
        const location = this.parseLocation();
        
        this.match(TokenType.TAB);
        
        const typeTok = this.current();
        const typeVal = typeof typeTok.value === 'string' ? typeTok.value : String(typeTok.value || '');
        
        // Determine type
        if (this.matchValue(TokenType.KEYWORD, 'mapflag')) {
            return this.parseMapflag(location, start);
        } else if (this.matchValue(TokenType.KEYWORD, 'monster') ||
                   this.matchValue(TokenType.KEYWORD, 'boss_monster')) {
            return this.parseMonsterSpawn(location, typeTok.value === 'boss_monster', start);
        } else if (this.matchValue(TokenType.KEYWORD, 'warp') ||
                   this.matchValue(TokenType.KEYWORD, 'warp2') ||
                   (typeVal && typeVal.startsWith && typeVal.startsWith('warp'))) {
            if (!this.matchValue(TokenType.KEYWORD, 'warp') && !this.matchValue(TokenType.KEYWORD, 'warp2')) {
                this.advance(); // consume warp(state)
            }
            // Skip state like warp(HIDDEN)
            if (this.check(TokenType.LPAREN)) {
                this.skipToCloseParen();
            }
            return this.parseWarp(location, start);
        } else if (this.matchValue(TokenType.KEYWORD, 'script') ||
                   (typeVal && typeVal.startsWith && typeVal.startsWith('script'))) {
            if (!this.matchValue(TokenType.KEYWORD, 'script')) {
                this.advance(); // consume script(state)
            }
            // Skip state like script(CLOAKED)
            if (this.check(TokenType.LPAREN)) {
                this.skipToCloseParen();
            }
            return this.parseNPCDef(location, start);
        } else if (this.matchValue(TokenType.KEYWORD, 'shop') ||
                   this.matchValue(TokenType.KEYWORD, 'cashshop') ||
                   this.matchValue(TokenType.KEYWORD, 'itemshop') ||
                   this.matchValue(TokenType.KEYWORD, 'pointshop') ||
                   this.matchValue(TokenType.KEYWORD, 'marketshop')) {
            return this.parseShopDef(location, typeTok.value, start);
        } else if (this.checkValue(TokenType.KEYWORD, 'duplicate') ||
                   (typeVal && typeVal.startsWith && typeVal.startsWith('duplicate'))) {
            return this.parseDuplicateDef(location, start);
        }
        
        // Skip the rest of the line for unknown top-level constructs (silently, not an error)
        this.skipToEndOfTopLevel();
        return null;
    }
    
    /**
     * Skip to closing parenthesis
     */
    skipToCloseParen() {
        if (this.match(TokenType.LPAREN)) {
            while (!this.isAtEnd() && !this.check(TokenType.RPAREN)) {
                this.advance();
            }
            this.match(TokenType.RPAREN);
        }
    }
    
    /**
     * Skip to end of top-level line (until next TAB TAB or EOF)
     */
    skipToEndOfTopLevel() {
        while (!this.isAtEnd()) {
            if (this.check(TokenType.LBRACE)) {
                break; // Start of NPC block
            }
            // Check if we've reached a new top-level definition
            if (this.check(TokenType.IDENTIFIER) || this.check(TokenType.KEYWORD)) {
                const nextTok = this.peek(1);
                if (nextTok.type === TokenType.COMMA || nextTok.type === TokenType.TAB) {
                    // Looks like a new map definition
                    break;
                }
            }
            if (this.checkValue(TokenType.OPERATOR, '-')) {
                const nextTok = this.peek(1);
                if (nextTok.type === TokenType.TAB) {
                    break; // Floating definition
                }
            }
            this.advance();
        }
    }
    
    /**
     * Parse location: mapname,x,y,facing
     */
    parseLocation() {
        const map = this.advance(); // mapname
        
        const location = {
            map: map.value,
            x: 0,
            y: 0,
            facing: 0,
            xs: null,
            ys: null
        };
        
        if (this.match(TokenType.COMMA)) {
            // x
            if (this.check(TokenType.NUMBER)) {
                location.x = this.advance().value;
            }
            
            if (this.match(TokenType.COMMA)) {
                // y
                if (this.check(TokenType.NUMBER)) {
                    location.y = this.advance().value;
                }
                
                if (this.match(TokenType.COMMA)) {
                    // facing or xs
                    if (this.check(TokenType.NUMBER)) {
                        location.facing = this.advance().value;
                    }
                    
                    // Check for xs,ys (monster spawns)
                    if (this.match(TokenType.COMMA)) {
                        location.xs = location.facing;
                        location.facing = 0;
                        if (this.check(TokenType.NUMBER)) {
                            location.ys = this.advance().value;
                        }
                    }
                }
            }
        }
        
        return location;
    }
    
    /**
     * Parse mapflag
     */
    parseMapflag(location, start) {
        this.match(TokenType.TAB);
        
        let flag = '';
        if (this.check(TokenType.IDENTIFIER) || this.check(TokenType.KEYWORD)) {
            flag = this.advance().value;
        }
        
        // Optional flag arguments
        const args = [];
        while (this.match(TokenType.TAB) || this.match(TokenType.COMMA)) {
            if (this.check(TokenType.NUMBER) || this.check(TokenType.IDENTIFIER)) {
                args.push(this.advance().value);
            }
        }
        
        return new ASTNode(NodeType.MAPFLAG, {
            map: location.map,
            flag,
            args,
            line: start.line,
            column: start.column
        });
    }
    
    /**
     * Parse monster spawn
     */
    parseMonsterSpawn(location, isBoss, start) {
        this.match(TokenType.TAB);
        
        // Monster name
        let name = '--ja--';
        if (this.check(TokenType.IDENTIFIER) || this.check(TokenType.STRING)) {
            name = this.advance().value;
        }
        
        // Optional level after name with comma
        let level = null;
        if (this.match(TokenType.COMMA)) {
            if (this.check(TokenType.NUMBER)) {
                level = this.advance().value;
            }
        }
        
        this.match(TokenType.TAB);
        
        // Mob ID and amount: id,amount
        let mobId = 0;
        let amount = 1;
        
        if (this.check(TokenType.NUMBER)) {
            mobId = this.advance().value;
        }
        
        if (this.match(TokenType.COMMA)) {
            if (this.check(TokenType.NUMBER)) {
                amount = this.advance().value;
            }
        }
        
        // Optional delays and event
        let delay1 = null, delay2 = null, event = null;
        
        if (this.match(TokenType.COMMA)) {
            if (this.check(TokenType.NUMBER)) {
                delay1 = this.advance().value;
            }
            
            if (this.match(TokenType.COMMA)) {
                if (this.check(TokenType.NUMBER)) {
                    delay2 = this.advance().value;
                }
                
                if (this.match(TokenType.COMMA)) {
                    if (this.check(TokenType.STRING)) {
                        event = this.advance().value;
                    }
                }
            }
        }
        
        return new ASTNode(NodeType.MONSTER_SPAWN, {
            location,
            name,
            level,
            mobId,
            amount,
            delay1,
            delay2,
            event,
            isBoss,
            line: start.line,
            column: start.column
        });
    }
    
    /**
     * Parse warp
     */
    parseWarp(location, start) {
        this.match(TokenType.TAB);
        
        // Warp name - can contain special characters
        let name = 'warp';
        let nameParts = [];
        while (!this.isAtEnd() && !this.check(TokenType.TAB)) {
            if (this.check(TokenType.IDENTIFIER) || this.check(TokenType.NUMBER) || 
                this.check(TokenType.KEYWORD) || this.checkValue(TokenType.OPERATOR, '-')) {
                nameParts.push(this.advance().value);
            } else if (this.check(TokenType.COLON)) {
                // Handle :: in names
                this.advance();
                if (this.check(TokenType.COLON)) {
                    this.advance();
                    nameParts.push('::');
                } else {
                    nameParts.push(':');
                }
            } else {
                break;
            }
        }
        if (nameParts.length > 0) {
            name = nameParts.join('');
        }
        
        this.match(TokenType.TAB);
        
        // spanx,spany,tomap,tox,toy
        let spanX = 0, spanY = 0;
        let toMap = '', toX = 0, toY = 0;
        
        if (this.check(TokenType.NUMBER)) {
            spanX = this.advance().value;
        }
        
        this.match(TokenType.COMMA);
        
        if (this.check(TokenType.NUMBER)) {
            spanY = this.advance().value;
        }
        
        this.match(TokenType.COMMA);
        
        // Destination map - can contain underscores
        if (this.check(TokenType.IDENTIFIER) || this.check(TokenType.KEYWORD)) {
            toMap = this.advance().value;
        }
        
        this.match(TokenType.COMMA);
        
        if (this.check(TokenType.NUMBER)) {
            toX = this.advance().value;
        }
        
        this.match(TokenType.COMMA);
        
        if (this.check(TokenType.NUMBER)) {
            toY = this.advance().value;
        }
        
        return new ASTNode(NodeType.WARP, {
            location,
            name,
            spanX,
            spanY,
            destination: { map: toMap, x: toX, y: toY },
            line: start.line,
            column: start.column
        });
    }
    
    /**
     * Parse NPC definition
     */
    parseNPCDef(location, start) {
        this.match(TokenType.TAB);
        
        // NPC name - can contain special characters
        let name = '';
        
        // Collect NPC name tokens
        while (!this.isAtEnd() && !this.check(TokenType.TAB)) {
            if (this.check(TokenType.IDENTIFIER) || 
                this.check(TokenType.KEYWORD) ||
                this.check(TokenType.NUMBER) ||
                this.checkValue(TokenType.OPERATOR, '#')) {
                name += this.advance().value;
            } else if (this.check(TokenType.COLON)) {
                // Check for :: (unique name)
                this.advance();
                if (this.check(TokenType.COLON)) {
                    this.advance();
                    name += '::';
                } else {
                    // Just a colon in the name
                    name += ':';
                }
            } else {
                break;
            }
        }
        
        if (!name) name = 'NPC';
        
        this.match(TokenType.TAB);
        
        // Sprite ID - can be number or constant name like 4_M_BARBER
        let spriteId = -1;
        let spriteStr = '';
        
        // Handle negative sprite IDs
        if (this.checkValue(TokenType.OPERATOR, '-')) {
            this.advance();
            if (this.check(TokenType.NUMBER)) {
                spriteId = -this.advance().value;
            }
        } else if (this.check(TokenType.NUMBER)) {
            spriteId = this.advance().value;
        } else if (this.check(TokenType.IDENTIFIER)) {
            // Sprite constant like 4_M_BARBER, HIDDEN_WARP_NPC, etc.
            spriteStr = this.advance().value;
            spriteId = spriteStr;
        }
        
        // Optional trigger area or just comma before block
        let triggerX = null, triggerY = null;
        
        if (this.match(TokenType.COMMA)) {
            // Could be: trigger area (number,number) OR just comma before {
            if (this.check(TokenType.NUMBER)) {
                const firstNum = this.advance().value;
                
                if (this.match(TokenType.COMMA)) {
                    if (this.check(TokenType.NUMBER)) {
                        triggerX = firstNum;
                        triggerY = this.advance().value;
                    } else if (this.check(TokenType.LBRACE)) {
                        // Was sprite,{
                        triggerX = null;
                        triggerY = null;
                    }
                } else if (this.check(TokenType.LBRACE)) {
                    // Was just one number then {, unusual format
                    triggerX = firstNum;
                }
            }
            // If next is { or TAB, no trigger area
        }
        
        // Skip any remaining commas/tabs before block
        while (this.match(TokenType.TAB) || this.match(TokenType.COMMA)) {}
        
        // Parse script body (if exists)
        let body = null;
        if (this.check(TokenType.LBRACE)) {
            body = this.parseBlock();
        }
        
        return new ASTNode(NodeType.NPC, {
            location,
            name,
            spriteId,
            triggerX,
            triggerY,
            body,
            line: start.line,
            column: start.column
        });
    }
    
    /**
     * Parse shop definition
     */
    parseShopDef(location, shopType, start) {
        this.match(TokenType.TAB);
        
        // Shop name - can contain spaces and special characters
        let name = 'Shop';
        let nameParts = [];
        while (!this.isAtEnd() && !this.check(TokenType.TAB)) {
            if (this.check(TokenType.IDENTIFIER) || this.check(TokenType.KEYWORD) ||
                this.check(TokenType.NUMBER)) {
                nameParts.push(this.advance().value);
                // Handle spaces in shop names (consume as part of name)
            } else if (this.check(TokenType.COLON)) {
                this.advance();
                if (this.check(TokenType.COLON)) {
                    this.advance();
                    nameParts.push('::');
                } else {
                    nameParts.push(':');
                }
            } else {
                break;
            }
        }
        if (nameParts.length > 0) {
            name = nameParts.join(' ').trim();
        }
        
        this.match(TokenType.TAB);
        
        // Sprite ID
        let spriteId = -1;
        if (this.check(TokenType.NUMBER)) {
            spriteId = this.advance().value;
        } else if (this.check(TokenType.IDENTIFIER)) {
            spriteId = this.advance().value;
        }
        
        // Optional discount flag
        let discount = null;
        if (this.match(TokenType.COMMA)) {
            if (this.checkValue(TokenType.IDENTIFIER, 'yes') || 
                this.checkValue(TokenType.IDENTIFIER, 'no') ||
                this.checkValue(TokenType.IDENTIFIER, 'discount')) {
                discount = this.advance().value;
                this.match(TokenType.COMMA);
            }
        }
        
        // For itemshop/pointshop, there's a cost variable/item
        let costVariable = null;
        if ((shopType === 'itemshop' || shopType === 'pointshop') && this.check(TokenType.IDENTIFIER)) {
            costVariable = this.advance().value;
            if (this.match(TokenType.COLON)) {
                // Discount flag
                if (this.check(TokenType.IDENTIFIER)) {
                    discount = this.advance().value;
                }
            }
            this.match(TokenType.COMMA);
        }
        
        // Items: itemid:price,itemid:price,...
        // Continue until we hit a new top-level definition or EOF
        const items = [];
        while (!this.isAtEnd()) {
            // Check for new top-level definition
            if (this.check(TokenType.IDENTIFIER) || this.check(TokenType.KEYWORD)) {
                const nextTok = this.peek(1);
                if (nextTok.type === TokenType.COMMA) {
                    const afterComma = this.peek(2);
                    if (afterComma.type === TokenType.NUMBER) {
                        // Looks like mapname,x,y - new definition
                        break;
                    }
                }
            }
            if (this.checkValue(TokenType.OPERATOR, '-')) {
                const nextTok = this.peek(1);
                if (nextTok.type === TokenType.TAB) {
                    break; // New floating definition
                }
            }
            if (this.check(TokenType.LBRACE) || this.check(TokenType.EOF)) {
                break;
            }
            
            if (this.check(TokenType.NUMBER) || this.check(TokenType.IDENTIFIER)) {
                const itemId = this.advance().value;
                let price = -1;
                let stock = null;
                
                if (this.match(TokenType.COLON)) {
                    if (this.check(TokenType.NUMBER) || this.checkValue(TokenType.OPERATOR, '-')) {
                        if (this.checkValue(TokenType.OPERATOR, '-')) {
                            this.advance();
                            if (this.check(TokenType.NUMBER)) {
                                price = -this.advance().value;
                            } else {
                                price = -1;
                            }
                        } else {
                            price = this.advance().value;
                        }
                    }
                    
                    // For marketshop, there's also stock
                    if (shopType === 'marketshop' && this.match(TokenType.COLON)) {
                        if (this.check(TokenType.NUMBER) || this.checkValue(TokenType.OPERATOR, '-')) {
                            if (this.checkValue(TokenType.OPERATOR, '-')) {
                                this.advance();
                                stock = -1;
                            } else {
                                stock = this.advance().value;
                            }
                        }
                    }
                }
                
                items.push({ itemId, price, stock });
            }
            
            if (!this.match(TokenType.COMMA)) {
                // Skip any remaining tokens on this line
                while (!this.isAtEnd() && !this.check(TokenType.COMMA)) {
                    if (this.check(TokenType.NUMBER) || this.check(TokenType.IDENTIFIER)) {
                        break;
                    }
                    this.advance();
                }
                if (!this.match(TokenType.COMMA)) {
                    break;
                }
            }
        }
        
        return new ASTNode(NodeType.SHOP, {
            location,
            name,
            shopType,
            spriteId,
            discount,
            costVariable,
            items,
            line: start.line,
            column: start.column
        });
    }
    
    /**
     * Parse duplicate definition
     */
    parseDuplicateDef(location, start) {
        // Could be 'duplicate' keyword or 'duplicate(label)'
        const tok = this.current();
        if (this.checkValue(TokenType.KEYWORD, 'duplicate')) {
            this.advance();
        } else {
            // It's something like duplicate(Label), advance past it
            this.advance();
        }
        
        // (label)
        if (!this.check(TokenType.LPAREN)) {
            // Skip to end of line
            this.skipToEndOfTopLevel();
            return new ASTNode(NodeType.DUPLICATE, {
                location,
                label: '',
                name: 'duplicate',
                spriteId: null,
                spanX: null,
                spanY: null,
                line: start.line,
                column: start.column
            });
        }
        
        this.advance(); // (
        
        // Label can contain special characters and ::
        let label = '';
        let labelParts = [];
        while (!this.isAtEnd() && !this.check(TokenType.RPAREN)) {
            if (this.check(TokenType.IDENTIFIER) || this.check(TokenType.KEYWORD) ||
                this.check(TokenType.NUMBER)) {
                labelParts.push(this.advance().value);
            } else if (this.check(TokenType.COLON)) {
                this.advance();
                if (this.check(TokenType.COLON)) {
                    this.advance();
                    labelParts.push('::');
                } else {
                    labelParts.push(':');
                }
            } else if (this.checkValue(TokenType.OPERATOR, '#')) {
                labelParts.push(this.advance().value);
            } else {
                break;
            }
        }
        label = labelParts.join('');
        
        this.match(TokenType.RPAREN);
        this.match(TokenType.TAB);
        
        // Name - can contain special characters
        let name = 'duplicate';
        let nameParts = [];
        while (!this.isAtEnd() && !this.check(TokenType.TAB)) {
            if (this.check(TokenType.IDENTIFIER) || this.check(TokenType.KEYWORD) ||
                this.check(TokenType.NUMBER)) {
                nameParts.push(this.advance().value);
            } else if (this.check(TokenType.COLON)) {
                this.advance();
                if (this.check(TokenType.COLON)) {
                    this.advance();
                    nameParts.push('::');
                } else {
                    nameParts.push(':');
                }
            } else if (this.checkValue(TokenType.OPERATOR, '#')) {
                nameParts.push(this.advance().value);
            } else {
                break;
            }
        }
        if (nameParts.length > 0) {
            name = nameParts.join('');
        }
        
        this.match(TokenType.TAB);
        
        // Sprite or span
        let spriteId = null;
        let spanX = null, spanY = null;
        
        if (this.check(TokenType.NUMBER)) {
            const first = this.advance().value;
            
            if (this.match(TokenType.COMMA)) {
                // Could be spanX,spanY (for warp) or sprite,triggerX,triggerY
                if (this.check(TokenType.NUMBER)) {
                    // For warps, it's spanX,spanY
                    // For NPCs, it's triggerX,triggerY
                    spanX = first;
                    spanY = this.advance().value;
                    
                    // Check for more (triggerX, triggerY for NPCs)
                    if (this.match(TokenType.COMMA) && this.check(TokenType.NUMBER)) {
                        // It was sprite,triggerX,triggerY
                        spriteId = spanX;
                        spanX = spanY;
                        spanY = this.advance().value;
                    }
                }
            } else {
                spriteId = first;
            }
        } else if (this.check(TokenType.IDENTIFIER)) {
            // Sprite constant
            spriteId = this.advance().value;
        }
        
        return new ASTNode(NodeType.DUPLICATE, {
            location,
            label,
            name,
            spriteId,
            spanX,
            spanY,
            line: start.line,
            column: start.column
        });
    }
    
    /**
     * Parse a block { ... }
     */
    parseBlock() {
        const start = this.current();
        
        if (!this.expect(TokenType.LBRACE, "Expected '{'")) {
            return new ASTNode(NodeType.BLOCK, { statements: [], line: start.line, column: start.column });
        }
        
        const statements = [];
        
        while (!this.isAtEnd() && !this.check(TokenType.RBRACE)) {
            const stmt = this.parseStatement();
            if (stmt) {
                statements.push(stmt);
            }
        }
        
        this.expect(TokenType.RBRACE, "Expected '}'");
        
        return new ASTNode(NodeType.BLOCK, {
            statements,
            line: start.line,
            column: start.column
        });
    }
    
    /**
     * Parse a statement
     */
    parseStatement() {
        // Skip whitespace (tabs and newlines) first
        this.skipWhitespace();
        
        if (this.isAtEnd() || this.check(TokenType.RBRACE)) {
            return null;
        }
        
        const tok = this.current();
        
        // Check for label
        if (this.check(TokenType.LABEL)) {
            return this.parseLabel();
        }
        
        // Check for keywords
        if (this.check(TokenType.KEYWORD)) {
            const kw = this.current().value;
            
            switch (kw) {
                case 'if':
                    return this.parseIfStatement();
                case 'for':
                    return this.parseForStatement();
                case 'while':
                    return this.parseWhileStatement();
                case 'do':
                    return this.parseDoWhileStatement();
                case 'switch':
                    return this.parseSwitchStatement();
                case 'case':
                case 'default':
                    // These should be inside switch, but handle gracefully
                    return this.parseCaseClause();
                case 'break':
                    return this.parseBreakStatement();
                case 'continue':
                    return this.parseContinueStatement();
                case 'return':
                    return this.parseReturnStatement();
                case 'goto':
                    return this.parseGotoStatement();
                case 'end':
                    return this.parseEndStatement();
                case 'function':
                    return this.parseLocalFunction();
                default:
                    // Other keywords are likely commands (mes, next, close, etc.)
                    return this.parseExpressionStatement();
            }
        }
        
        // Check for identifier that might be label
        if (this.check(TokenType.IDENTIFIER)) {
            // Look ahead for colon (label)
            if (this.peek(1).type === TokenType.COLON && 
                this.peek(2).type !== TokenType.COLON) {
                const labelTok = this.current();
                const name = this.advance().value;
                this.advance(); // colon
                return new ASTNode(NodeType.LABEL, {
                    name,
                    line: labelTok.line,
                    column: labelTok.column
                });
            }
        }
        
        // Empty statement
        if (this.check(TokenType.SEMICOLON)) {
            const semiTok = this.advance();
            return new ASTNode(NodeType.EMPTY_STMT, {
                line: semiTok.line,
                column: semiTok.column
            });
        }
        
        // Expression statement
        return this.parseExpressionStatement();
    }
    
    /**
     * Parse label
     */
    parseLabel() {
        const tok = this.advance();
        return new ASTNode(NodeType.LABEL, {
            name: tok.value,
            line: tok.line,
            column: tok.column
        });
    }
    
    /**
     * Parse if statement
     */
    parseIfStatement() {
        const start = this.advance(); // if
        
        this.skipWhitespace();
        this.expect(TokenType.LPAREN, "Expected '(' after 'if'");
        this.skipWhitespace();
        const condition = this.parseExpression();
        this.skipWhitespace();
        this.expect(TokenType.RPAREN, "Expected ')' after condition");
        
        const consequent = this.parseStatementOrBlock();
        let alternate = null;
        
        // Check for else
        this.skipWhitespace();
        if (this.matchValue(TokenType.KEYWORD, 'else')) {
            this.skipWhitespace();
            alternate = this.parseStatementOrBlock();
        }
        
        return new ASTNode(NodeType.IF_STMT, {
            condition,
            consequent,
            alternate,
            line: start.line,
            column: start.column
        });
    }
    
    /**
     * Parse statement or block
     * Supports { on the same line or the next line
     */
    parseStatementOrBlock() {
        // Skip whitespace to support { on next line
        this.skipWhitespace();
        
        if (this.check(TokenType.LBRACE)) {
            return this.parseBlock();
        }
        return this.parseStatement();
    }
    
    /**
     * Parse for statement
     */
    parseForStatement() {
        const start = this.advance(); // for
        
        this.skipWhitespace();
        this.expect(TokenType.LPAREN, "Expected '(' after 'for'");
        this.skipWhitespace();
        
        // Init (could use 'set' keyword or direct assignment)
        let init = null;
        if (!this.check(TokenType.SEMICOLON)) {
            if (this.matchValue(TokenType.KEYWORD, 'set')) {
                // set var, value
                init = this.parseSetExpression();
            } else {
                init = this.parseExpression();
            }
        }
        this.skipWhitespace();
        this.expect(TokenType.SEMICOLON, "Expected ';' after for init");
        this.skipWhitespace();
        
        // Condition
        let condition = null;
        if (!this.check(TokenType.SEMICOLON)) {
            condition = this.parseExpression();
        }
        this.skipWhitespace();
        this.expect(TokenType.SEMICOLON, "Expected ';' after for condition");
        this.skipWhitespace();
        
        // Update
        let update = null;
        if (!this.check(TokenType.RPAREN)) {
            if (this.matchValue(TokenType.KEYWORD, 'set')) {
                update = this.parseSetExpression();
            } else {
                update = this.parseExpression();
            }
        }
        this.skipWhitespace();
        this.expect(TokenType.RPAREN, "Expected ')' after for clauses");
        
        const body = this.parseStatementOrBlock();
        
        return new ASTNode(NodeType.FOR_STMT, {
            init,
            condition,
            update,
            body,
            line: start.line,
            column: start.column
        });
    }
    
    /**
     * Parse while statement
     */
    parseWhileStatement() {
        const start = this.advance(); // while
        
        this.skipWhitespace();
        this.expect(TokenType.LPAREN, "Expected '(' after 'while'");
        this.skipWhitespace();
        const condition = this.parseExpression();
        this.skipWhitespace();
        this.expect(TokenType.RPAREN, "Expected ')' after condition");
        
        const body = this.parseStatementOrBlock();
        
        return new ASTNode(NodeType.WHILE_STMT, {
            condition,
            body,
            line: start.line,
            column: start.column
        });
    }
    
    /**
     * Parse do-while statement
     */
    parseDoWhileStatement() {
        const start = this.advance(); // do
        
        const body = this.parseStatementOrBlock();
        
        this.skipWhitespace();
        this.expect(TokenType.KEYWORD, "Expected 'while' after do block");
        
        this.skipWhitespace();
        this.expect(TokenType.LPAREN, "Expected '(' after 'while'");
        this.skipWhitespace();
        const condition = this.parseExpression();
        this.skipWhitespace();
        this.expect(TokenType.RPAREN, "Expected ')' after condition");
        this.skipWhitespace();
        this.expect(TokenType.SEMICOLON, "Expected ';' after do-while");
        
        return new ASTNode(NodeType.DO_WHILE_STMT, {
            body,
            condition,
            line: start.line,
            column: start.column
        });
    }
    
    /**
     * Parse switch statement
     */
    parseSwitchStatement() {
        const start = this.advance(); // switch
        
        this.skipWhitespace();
        this.expect(TokenType.LPAREN, "Expected '(' after 'switch'");
        this.skipWhitespace();
        const discriminant = this.parseExpression();
        this.skipWhitespace();
        this.expect(TokenType.RPAREN, "Expected ')' after switch expression");
        
        this.skipWhitespace();
        this.expect(TokenType.LBRACE, "Expected '{' for switch body");
        
        const cases = [];
        
        while (!this.isAtEnd() && !this.check(TokenType.RBRACE)) {
            this.skipWhitespace();
            
            if (this.checkValue(TokenType.KEYWORD, 'case')) {
                cases.push(this.parseCaseClause());
            } else if (this.checkValue(TokenType.KEYWORD, 'default')) {
                cases.push(this.parseDefaultClause());
            } else if (this.check(TokenType.RBRACE)) {
                break;
            } else {
                // Statement inside case
                const stmt = this.parseStatement();
                if (stmt && cases.length > 0) {
                    cases[cases.length - 1].consequent.push(stmt);
                }
            }
        }
        
        this.skipWhitespace();
        this.expect(TokenType.RBRACE, "Expected '}' after switch body");
        
        return new ASTNode(NodeType.SWITCH_STMT, {
            discriminant,
            cases,
            line: start.line,
            column: start.column
        });
    }
    
    /**
     * Parse case clause
     */
    parseCaseClause() {
        const start = this.advance(); // case
        
        const test = this.parseExpression();
        this.expect(TokenType.COLON, "Expected ':' after case value");
        
        return new ASTNode(NodeType.CASE_CLAUSE, {
            test,
            consequent: [],
            line: start.line,
            column: start.column
        });
    }
    
    /**
     * Parse default clause
     */
    parseDefaultClause() {
        const start = this.advance(); // default
        this.expect(TokenType.COLON, "Expected ':' after 'default'");
        
        return new ASTNode(NodeType.DEFAULT_CLAUSE, {
            consequent: [],
            line: start.line,
            column: start.column
        });
    }
    
    /**
     * Parse break statement
     */
    parseBreakStatement() {
        const start = this.advance(); // break
        this.expect(TokenType.SEMICOLON, "Expected ';' after 'break'");
        
        return new ASTNode(NodeType.BREAK_STMT, {
            line: start.line,
            column: start.column
        });
    }
    
    /**
     * Parse continue statement
     */
    parseContinueStatement() {
        const start = this.advance(); // continue
        this.expect(TokenType.SEMICOLON, "Expected ';' after 'continue'");
        
        return new ASTNode(NodeType.CONTINUE_STMT, {
            line: start.line,
            column: start.column
        });
    }
    
    /**
     * Parse return statement
     */
    parseReturnStatement() {
        const start = this.advance(); // return
        
        let value = null;
        if (!this.check(TokenType.SEMICOLON)) {
            value = this.parseExpression();
        }
        
        this.expect(TokenType.SEMICOLON, "Expected ';' after return");
        
        return new ASTNode(NodeType.RETURN_STMT, {
            value,
            line: start.line,
            column: start.column
        });
    }
    
    /**
     * Parse goto statement
     */
    parseGotoStatement() {
        const start = this.advance(); // goto
        
        let label = '';
        if (this.check(TokenType.IDENTIFIER) || this.check(TokenType.KEYWORD)) {
            label = this.advance().value;
        }
        
        this.expect(TokenType.SEMICOLON, "Expected ';' after goto");
        
        return new ASTNode(NodeType.GOTO_STMT, {
            label,
            line: start.line,
            column: start.column
        });
    }
    
    /**
     * Parse end statement
     */
    parseEndStatement() {
        const start = this.advance(); // end
        this.expect(TokenType.SEMICOLON, "Expected ';' after 'end'");
        
        return new ASTNode(NodeType.EXPRESSION_STMT, {
            expression: new ASTNode(NodeType.CALL_EXPR, {
                callee: 'end',
                arguments: [],
                line: start.line,
                column: start.column
            }),
            line: start.line,
            column: start.column
        });
    }
    
    /**
     * Parse local function definition
     */
    parseLocalFunction() {
        const start = this.advance(); // function
        
        let name = '';
        if (this.check(TokenType.IDENTIFIER)) {
            name = this.advance().value;
        }
        
        // Check for declaration only (function name;)
        if (this.match(TokenType.SEMICOLON)) {
            return new ASTNode(NodeType.FUNCTION_LOCAL, {
                name,
                body: null,
                isDeclaration: true,
                line: start.line,
                column: start.column
            });
        }
        
        // Full definition
        const body = this.parseBlock();
        
        return new ASTNode(NodeType.FUNCTION_LOCAL, {
            name,
            body,
            isDeclaration: false,
            line: start.line,
            column: start.column
        });
    }
    
    /**
     * Parse expression statement
     * Handles both regular expressions and rAthena command syntax (without parentheses)
     */
    parseExpressionStatement() {
        const start = this.current();
        
        // Check for rAthena command syntax: command arg1, arg2, ...;
        // Commands are keywords or identifiers followed by non-operator, non-semicolon tokens
        if ((this.check(TokenType.KEYWORD) || this.check(TokenType.IDENTIFIER)) &&
            !this.checkValue(TokenType.KEYWORD, 'if') &&
            !this.checkValue(TokenType.KEYWORD, 'for') &&
            !this.checkValue(TokenType.KEYWORD, 'while') &&
            !this.checkValue(TokenType.KEYWORD, 'switch') &&
            !this.checkValue(TokenType.KEYWORD, 'return') &&
            !this.checkValue(TokenType.KEYWORD, 'break') &&
            !this.checkValue(TokenType.KEYWORD, 'continue') &&
            !this.checkValue(TokenType.KEYWORD, 'goto') &&
            !this.checkValue(TokenType.KEYWORD, 'function')) {
            
            const cmdName = this.current().value;
            const nextTok = this.peek(1);
            
            // Check if this looks like a command call (not followed by = or ( or operators for regular expressions)
            // Commands like: mes "text"; getitem 501, 10; next;
            if (nextTok.type === TokenType.STRING ||
                nextTok.type === TokenType.NUMBER ||
                nextTok.type === TokenType.IDENTIFIER ||
                nextTok.type === TokenType.SEMICOLON ||
                nextTok.type === TokenType.DOT ||  // For .@var
                (nextTok.type === TokenType.KEYWORD && !['if', 'for', 'while', 'switch'].includes(nextTok.value)) ||
                (nextTok.type === TokenType.OPERATOR && (nextTok.value === '-' || nextTok.value === '!' || nextTok.value === '+'))) {
                
                // This is a command call without parentheses
                return this.parseCommandCall();
            }
        }
        
        // Regular expression
        const expr = this.parseExpression();
        
        // Semicolon is optional if we hit RBRACE or EOF
        if (!this.check(TokenType.RBRACE) && !this.isAtEnd()) {
            this.expect(TokenType.SEMICOLON, "Expected ';' after expression");
        } else {
            this.match(TokenType.SEMICOLON); // Optional
        }
        
        return new ASTNode(NodeType.EXPRESSION_STMT, {
            expression: expr,
            line: start.line,
            column: start.column
        });
    }
    
    /**
     * Parse rAthena command call (without parentheses)
     * Syntax: command arg1, arg2, arg3;
     * Also supports multiline: command arg1,
     *                                 arg2;
     */
    parseCommandCall() {
        const start = this.current();
        const cmdName = this.advance().value; // command name
        
        const args = [];
        
        // Parse arguments until semicolon or RBRACE (for end of block)
        while (!this.isAtEnd() && !this.check(TokenType.SEMICOLON) && !this.check(TokenType.RBRACE)) {
            // Skip whitespace (for multiline formatting)
            this.skipWhitespace();
            
            if (this.check(TokenType.SEMICOLON) || this.check(TokenType.RBRACE)) {
                break;
            }
            
            // Parse argument expression
            try {
                const arg = this.parseExpression();
                if (arg) {
                    args.push(arg);
                }
            } catch (e) {
                // Skip problematic arguments
                break;
            }
            
            // Skip whitespace after argument
            this.skipWhitespace();
            
            // Check for comma separator
            if (!this.match(TokenType.COMMA)) {
                break;
            }
            
            // Skip whitespace after comma (multiline support)
            this.skipWhitespace();
        }
        
        // Skip whitespace before semicolon
        this.skipWhitespace();
        
        // Semicolon is expected but don't error if we hit RBRACE
        if (!this.check(TokenType.RBRACE) && !this.isAtEnd()) {
            this.match(TokenType.SEMICOLON); // Try to match, but don't error
        }
        
        return new ASTNode(NodeType.EXPRESSION_STMT, {
            expression: new ASTNode(NodeType.CALL_EXPR, {
                callee: cmdName,
                arguments: args,
                line: start.line,
                column: start.column
            }),
            line: start.line,
            column: start.column
        });
    }
    
    /**
     * Parse set expression (for backwards compatibility)
     */
    parseSetExpression() {
        // set var, value or set(var, value)
        let useParen = false;
        if (this.match(TokenType.LPAREN)) {
            useParen = true;
        }
        
        const target = this.parseExpression();
        
        this.expect(TokenType.COMMA, "Expected ',' in set expression");
        
        const value = this.parseExpression();
        
        if (useParen) {
            this.expect(TokenType.RPAREN, "Expected ')' after set");
        }
        
        return new ASTNode(NodeType.ASSIGNMENT, {
            operator: '=',
            target,
            value,
            line: target.line,
            column: target.column
        });
    }
    
    /**
     * Parse expression
     */
    parseExpression() {
        return this.parseAssignment();
    }
    
    /**
     * Parse assignment expression
     */
    parseAssignment() {
        const expr = this.parseTernary();
        
        if (this.check(TokenType.ASSIGNMENT)) {
            const op = this.advance();
            const value = this.parseAssignment();
            
            return new ASTNode(NodeType.ASSIGNMENT, {
                operator: op.value,
                target: expr,
                value,
                line: expr.line,
                column: expr.column
            });
        }
        
        return expr;
    }
    
    /**
     * Parse ternary expression
     */
    parseTernary() {
        let expr = this.parseLogicalOr();
        
        if (this.matchValue(TokenType.OPERATOR, '?')) {
            const consequent = this.parseExpression();
            this.expect(TokenType.COLON, "Expected ':' in ternary expression");
            const alternate = this.parseTernary();
            
            return new ASTNode(NodeType.TERNARY_EXPR, {
                condition: expr,
                consequent,
                alternate,
                line: expr.line,
                column: expr.column
            });
        }
        
        return expr;
    }
    
    /**
     * Parse logical OR
     * Supports multiline: condition1 ||
     *                     condition2
     */
    parseLogicalOr() {
        let expr = this.parseLogicalAnd();
        
        // Skip whitespace before checking for ||
        this.skipWhitespace();
        
        while (this.matchValue(TokenType.LOGICAL, '||')) {
            // Skip whitespace after ||
            this.skipWhitespace();
            const right = this.parseLogicalAnd();
            expr = new ASTNode(NodeType.BINARY_EXPR, {
                operator: '||',
                left: expr,
                right,
                line: expr.line,
                column: expr.column
            });
            // Skip whitespace before checking for next ||
            this.skipWhitespace();
        }
        
        return expr;
    }
    
    /**
     * Parse logical AND
     * Supports multiline: condition1 &&
     *                     condition2
     */
    parseLogicalAnd() {
        let expr = this.parseBitwiseOr();
        
        // Skip whitespace before checking for &&
        this.skipWhitespace();
        
        while (this.matchValue(TokenType.LOGICAL, '&&')) {
            // Skip whitespace after &&
            this.skipWhitespace();
            const right = this.parseBitwiseOr();
            expr = new ASTNode(NodeType.BINARY_EXPR, {
                operator: '&&',
                left: expr,
                right,
                line: expr.line,
                column: expr.column
            });
            // Skip whitespace before checking for next &&
            this.skipWhitespace();
        }
        
        return expr;
    }
    
    /**
     * Parse bitwise OR
     */
    parseBitwiseOr() {
        let expr = this.parseBitwiseXor();
        
        this.skipWhitespace();
        while (this.matchValue(TokenType.BITWISE, '|')) {
            this.skipWhitespace();
            const right = this.parseBitwiseXor();
            expr = new ASTNode(NodeType.BINARY_EXPR, {
                operator: '|',
                left: expr,
                right,
                line: expr.line,
                column: expr.column
            });
            this.skipWhitespace();
        }
        
        return expr;
    }
    
    /**
     * Parse bitwise XOR
     */
    parseBitwiseXor() {
        let expr = this.parseBitwiseAnd();
        
        this.skipWhitespace();
        while (this.matchValue(TokenType.BITWISE, '^')) {
            this.skipWhitespace();
            const right = this.parseBitwiseAnd();
            expr = new ASTNode(NodeType.BINARY_EXPR, {
                operator: '^',
                left: expr,
                right,
                line: expr.line,
                column: expr.column
            });
            this.skipWhitespace();
        }
        
        return expr;
    }
    
    /**
     * Parse bitwise AND
     */
    parseBitwiseAnd() {
        let expr = this.parseEquality();
        
        this.skipWhitespace();
        while (this.matchValue(TokenType.BITWISE, '&')) {
            this.skipWhitespace();
            const right = this.parseEquality();
            expr = new ASTNode(NodeType.BINARY_EXPR, {
                operator: '&',
                left: expr,
                right,
                line: expr.line,
                column: expr.column
            });
        }
        
        return expr;
    }
    
    /**
     * Parse equality
     */
    parseEquality() {
        let expr = this.parseComparison();
        
        this.skipWhitespace();
        while (this.check(TokenType.COMPARISON)) {
            const op = this.current().value;
            if (op === '==' || op === '!=') {
                this.advance();
                this.skipWhitespace();
                const right = this.parseComparison();
                expr = new ASTNode(NodeType.BINARY_EXPR, {
                    operator: op,
                    left: expr,
                    right,
                    line: expr.line,
                    column: expr.column
                });
                this.skipWhitespace();
            } else {
                break;
            }
        }
        
        return expr;
    }
    
    /**
     * Parse comparison
     */
    parseComparison() {
        let expr = this.parseShift();
        
        this.skipWhitespace();
        while (this.check(TokenType.COMPARISON)) {
            const op = this.current().value;
            if (op === '<' || op === '>' || op === '<=' || op === '>=') {
                this.advance();
                this.skipWhitespace();
                const right = this.parseShift();
                expr = new ASTNode(NodeType.BINARY_EXPR, {
                    operator: op,
                    left: expr,
                    right,
                    line: expr.line,
                    column: expr.column
                });
                this.skipWhitespace();
            } else {
                break;
            }
        }
        
        return expr;
    }
    
    /**
     * Parse shift
     */
    parseShift() {
        let expr = this.parseAdditive();
        
        while (this.check(TokenType.BITWISE)) {
            const op = this.current().value;
            if (op === '<<' || op === '>>') {
                this.advance();
                const right = this.parseAdditive();
                expr = new ASTNode(NodeType.BINARY_EXPR, {
                    operator: op,
                    left: expr,
                    right,
                    line: expr.line,
                    column: expr.column
                });
            } else {
                break;
            }
        }
        
        return expr;
    }
    
    /**
     * Parse additive
     */
    parseAdditive() {
        let expr = this.parseMultiplicative();
        
        while (this.check(TokenType.OPERATOR)) {
            const op = this.current().value;
            if (op === '+' || op === '-') {
                this.advance();
                const right = this.parseMultiplicative();
                expr = new ASTNode(NodeType.BINARY_EXPR, {
                    operator: op,
                    left: expr,
                    right,
                    line: expr.line,
                    column: expr.column
                });
            } else {
                break;
            }
        }
        
        return expr;
    }
    
    /**
     * Parse multiplicative
     */
    parseMultiplicative() {
        let expr = this.parseUnary();
        
        while (this.check(TokenType.OPERATOR)) {
            const op = this.current().value;
            if (op === '*' || op === '/' || op === '%') {
                this.advance();
                const right = this.parseUnary();
                expr = new ASTNode(NodeType.BINARY_EXPR, {
                    operator: op,
                    left: expr,
                    right,
                    line: expr.line,
                    column: expr.column
                });
            } else {
                break;
            }
        }
        
        return expr;
    }
    
    /**
     * Parse unary
     */
    parseUnary() {
        const tok = this.current();
        
        // Unary operators: !, -, ~, ++, --
        if (this.checkValue(TokenType.LOGICAL, '!') ||
            this.checkValue(TokenType.OPERATOR, '-') ||
            this.checkValue(TokenType.BITWISE, '~') ||
            this.checkValue(TokenType.OPERATOR, '++') ||
            this.checkValue(TokenType.OPERATOR, '--')) {
            const op = this.advance().value;
            const operand = this.parseUnary();
            
            return new ASTNode(NodeType.UNARY_EXPR, {
                operator: op,
                operand,
                prefix: true,
                line: tok.line,
                column: tok.column
            });
        }
        
        return this.parsePostfix();
    }
    
    /**
     * Parse postfix
     */
    parsePostfix() {
        let expr = this.parseCall();
        
        // Postfix ++, --
        if (this.checkValue(TokenType.OPERATOR, '++') ||
            this.checkValue(TokenType.OPERATOR, '--')) {
            const op = this.advance().value;
            return new ASTNode(NodeType.UNARY_EXPR, {
                operator: op,
                operand: expr,
                prefix: false,
                line: expr.line,
                column: expr.column
            });
        }
        
        return expr;
    }
    
    /**
     * Parse call expression
     */
    parseCall() {
        let expr = this.parsePrimary();
        
        while (true) {
            if (this.match(TokenType.LPAREN)) {
                // Function call - supports multiline arguments
                const args = [];
                
                // Skip whitespace after (
                this.skipWhitespace();
                
                if (!this.check(TokenType.RPAREN)) {
                    do {
                        // Skip whitespace before argument
                        this.skipWhitespace();
                        if (this.check(TokenType.RPAREN)) break;
                        
                        args.push(this.parseExpression());
                        
                        // Skip whitespace after argument
                        this.skipWhitespace();
                    } while (this.match(TokenType.COMMA));
                }
                
                // Skip whitespace before )
                this.skipWhitespace();
                this.expect(TokenType.RPAREN, "Expected ')' after arguments");
                
                expr = new ASTNode(NodeType.CALL_EXPR, {
                    callee: expr.type === NodeType.IDENTIFIER ? expr.name : expr,
                    arguments: args,
                    line: expr.line,
                    column: expr.column
                });
            } else if (this.match(TokenType.LBRACKET)) {
                // Array access
                const index = this.parseExpression();
                this.expect(TokenType.RBRACKET, "Expected ']' after array index");
                
                expr = new ASTNode(NodeType.ARRAY_ACCESS, {
                    array: expr,
                    index,
                    line: expr.line,
                    column: expr.column
                });
            } else {
                break;
            }
        }
        
        return expr;
    }
    
    /**
     * Parse primary expression
     */
    parsePrimary() {
        const tok = this.current();
        
        // Number literal
        if (this.match(TokenType.NUMBER)) {
            return new ASTNode(NodeType.LITERAL, {
                value: tok.value,
                raw: tok.raw,
                dataType: 'number',
                line: tok.line,
                column: tok.column
            });
        }
        
        // String literal
        if (this.match(TokenType.STRING)) {
            return new ASTNode(NodeType.LITERAL, {
                value: tok.value,
                raw: tok.raw,
                dataType: 'string',
                line: tok.line,
                column: tok.column
            });
        }
        
        // Identifier or keyword (for command calls)
        if (this.match(TokenType.IDENTIFIER) || this.match(TokenType.KEYWORD)) {
            return new ASTNode(NodeType.IDENTIFIER, {
                name: tok.value,
                line: tok.line,
                column: tok.column
            });
        }
        
        // Handle special case: DOT token (for .@var or .var that got separated)
        // This shouldn't happen with the lexer, but we handle it defensively
        if (this.check(TokenType.DOT)) {
            const dotTok = this.advance();
            let name = '.';
            
            // Check if next is @ followed by identifier (making .@variable)
            // @ might come as IDENTIFIER token with value starting with @
            if (this.check(TokenType.IDENTIFIER)) {
                const idTok = this.advance();
                // If identifier starts with @, it's part of the variable name
                if (idTok.value.startsWith('@')) {
                    name += idTok.value;
                } else {
                    name += idTok.value;
                }
                return new ASTNode(NodeType.IDENTIFIER, {
                    name: name,
                    line: dotTok.line,
                    column: dotTok.column
                });
            }
            
            // If not followed by identifier, skip the dot and try parsing the next token
            // This is more forgiving and allows the parser to continue
            return this.parsePrimary();
        }
        
        // Grouped expression
        if (this.match(TokenType.LPAREN)) {
            this.skipWhitespace();
            const expr = this.parseExpression();
            this.skipWhitespace();
            this.expect(TokenType.RPAREN, "Expected ')' after expression");
            return expr;
        }
        
        // Special: negative number
        if (this.checkValue(TokenType.OPERATOR, '-')) {
            this.advance();
            if (this.check(TokenType.NUMBER)) {
                const num = this.advance();
                return new ASTNode(NodeType.LITERAL, {
                    value: -num.value,
                    raw: '-' + num.raw,
                    dataType: 'number',
                    line: tok.line,
                    column: tok.column
                });
            }
            // Put back and let unary handle it
            this.pos--;
        }
        
        this.error(`Unexpected token: ${tok.type} (${tok.value})`);
        this.advance();
        
        return new ASTNode(NodeType.ERROR, {
            message: `Unexpected token: ${tok.value}`,
            line: tok.line,
            column: tok.column
        });
    }
}

// Export for use in other modules
if (typeof window !== 'undefined') {
    window.NodeType = NodeType;
    window.ASTNode = ASTNode;
    window.Parser = Parser;
}

