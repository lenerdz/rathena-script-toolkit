/**
 * rAthena Script Lexer/Tokenizer
 * Tokenizes rAthena NPC script files into a stream of tokens
 */

// Token Types
const TokenType = {
    // Literals
    NUMBER: 'NUMBER',
    STRING: 'STRING',
    IDENTIFIER: 'IDENTIFIER',
    
    // Keywords
    KEYWORD: 'KEYWORD',
    
    // Operators
    OPERATOR: 'OPERATOR',
    ASSIGNMENT: 'ASSIGNMENT',
    COMPARISON: 'COMPARISON',
    LOGICAL: 'LOGICAL',
    BITWISE: 'BITWISE',
    
    // Delimiters
    SEMICOLON: 'SEMICOLON',
    COMMA: 'COMMA',
    COLON: 'COLON',
    DOT: 'DOT',
    
    // Brackets
    LPAREN: 'LPAREN',
    RPAREN: 'RPAREN',
    LBRACE: 'LBRACE',
    RBRACE: 'RBRACE',
    LBRACKET: 'LBRACKET',
    RBRACKET: 'RBRACKET',
    
    // Special
    LABEL: 'LABEL',
    COMMENT: 'COMMENT',
    TAB: 'TAB',
    NEWLINE: 'NEWLINE',
    EOF: 'EOF',
    
    // Top-level
    TOP_LEVEL: 'TOP_LEVEL',
    
    // Unknown
    UNKNOWN: 'UNKNOWN'
};

// Keywords in rAthena scripting
const KEYWORDS = new Set([
    // Control flow
    'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'default', 'break', 'continue',
    'goto', 'return', 'end', 'function',
    
    // Top-level definitions
    'script', 'warp', 'warp2', 'shop', 'cashshop', 'itemshop', 'pointshop', 'marketshop',
    'monster', 'boss_monster', 'mapflag', 'duplicate',
    
    // Built-in commands (most common ones)
    'mes', 'next', 'close', 'close2', 'close3', 'clear',
    'menu', 'select', 'prompt', 'input',
    'set', 'setarray', 'getarraysize', 'copyarray', 'deletearray', 'cleararray',
    'callfunc', 'callsub', 'getarg', 'getargcount',
    'warp', 'areawarp', 'warpchar', 'warpparty', 'warpguild',
    'getitem', 'getitem2', 'delitem', 'delitem2', 'countitem', 'countitem2',
    'announce', 'mapannounce', 'areaannounce',
    'getcharid', 'strcharinfo', 'getpartymember', 'getguildmember',
    'jobchange', 'jobname', 'eaclass', 'roclass',
    'bonus', 'bonus2', 'bonus3', 'bonus4', 'bonus5',
    'skill', 'addtoskill', 'getskilllv', 'skilleffect',
    'heal', 'percentheal', 'recovery', 'itemheal',
    'sc_start', 'sc_start2', 'sc_start4', 'sc_end',
    'emotion', 'soundeffect', 'playBGM', 'cutin', 'viewpoint',
    'dispbottom', 'message', 'npctalk', 'debugmes',
    'rand', 'gettimetick', 'gettime',
    'attachrid', 'detachrid', 'playerattached', 'getattachedrid',
    'initnpctimer', 'startnpctimer', 'stopnpctimer', 'setnpctimer', 'getnpctimer',
    'enablenpc', 'disablenpc', 'hideonnpc', 'hideoffnpc',
    'doevent', 'donpcevent', 'addtimer', 'deltimer',
    'getvariableofnpc', 'getd', 'setd',
    'checkriding', 'checkfalcon', 'checkcart', 'checkwug', 'ismounting',
    'setriding', 'setfalcon', 'setcart',
    'getmapxy', 'getmapusers', 'getareausers',
    'atcommand', 'charcommand', 'bindatcmd', 'unbindatcmd',
    'query_sql', 'query_logsql', 'escape_sql',
    'instance_create', 'instance_destroy', 'instance_enter', 'instance_npcname',
    'getinstancevar', 'setinstancevar',
    'questinfo', 'setquest', 'completequest', 'erasequest', 'isbegin_quest', 'checkquest',
    'navigateto', 'hateffect', 'adopt', 'marriage', 'divorce',
    'getiteminfo', 'getequipid', 'getequipname', 'getequiprefinerycnt',
    'getequipweaponlv', 'getequipcardid', 'getequipcardcnt',
    'successrefitem', 'failedrefitem', 'downrefitem',
    'makeitem', 'delequip', 'breakequip', 'successremovecards', 'failedremovecards',
    'getnameditem', 'produce', 'cooking',
    'pet', 'bpet', 'makepet', 'getpetinfo', 'petloot', 'petskillbonus', 'petrecovery',
    'gethominfo', 'homevolution', 'morphembryo', 'hommutate',
    'getmercinfo', 'mercenary_create', 'mercenary_heal', 'mercenary_sc_start',
    'getmonsterinfo', 'summon', 'clone', 'monster', 'areamonster', 'killmonster',
    'mobcount', 'strmobinfo', 'guardian', 'guardianinfo',
    'getguildinfo', 'getguildname', 'getguildmaster', 'getguildmasterid',
    'getcastledata', 'setcastledata', 'requestguildinfo',
    'agitstart', 'agitend', 'agitstart2', 'agitend2', 'agitstart3', 'agitend3',
    'waitingroom', 'delwaitingroom', 'kickwaitingroom', 'getwaitingroomstate',
    'enablewaitingroomevent', 'disablewaitingroomevent',
    'warpwaitingpc', 'mapwarp',
    'getpartyleader', 'getpartyname',
    'progressbar', 'progressbar_npc',
    'unitwalk', 'unitkill', 'unitattack', 'unitstop',
    'freeloop', 'setcell', 'checkcell', 'setwall', 'delwall',
    'implode', 'explode', 'sprintf', 'sscanf',
    'getstrlen', 'charat', 'setchar', 'insertchar', 'delchar', 'strtoupper', 'strtolower',
    'substr', 'replacestr', 'countstr', 'compare', 'strcmp',
    'getitemname', 'getitemslots', 'getequipslotcnt',
    'preg_match', 'preg_replace',
    'pow', 'sqrt', 'distance', 'min', 'max', 'abs', 'log', 'log10',
    'md5', 'charnameid',
    
    // Special labels keywords
    'OnInit', 'OnInterIfInit', 'OnInterIfInitOnce', 'OnAgitStart', 'OnAgitEnd', 'OnAgitInit',
    'OnTouch', 'OnTouchNPC', 'OnPCLoginEvent', 'OnPCLogoutEvent', 'OnPCDieEvent', 'OnPCKillEvent',
    'OnNPCKillEvent', 'OnPCBaseLvUpEvent', 'OnPCJobLvUpEvent', 'OnWhisperGlobal'
]);

// Built-in constants
const CONSTANTS = new Set([
    // Character info
    'Zeny', 'Hp', 'MaxHp', 'Sp', 'MaxSp', 'StatusPoint', 'SkillPoint',
    'BaseLevel', 'JobLevel', 'BaseExp', 'JobExp', 'NextBaseExp', 'NextJobExp',
    'Weight', 'MaxWeight', 'Sex', 'Class', 'Upper', 'BaseClass', 'BaseJob',
    'Karma', 'Manner', 'Ap', 'MaxAp',
    
    // Jobs
    'Job_Novice', 'Job_Swordman', 'Job_Mage', 'Job_Archer', 'Job_Acolyte', 'Job_Merchant', 'Job_Thief',
    'Job_Knight', 'Job_Priest', 'Job_Wizard', 'Job_Blacksmith', 'Job_Hunter', 'Job_Assassin',
    'Job_Crusader', 'Job_Monk', 'Job_Sage', 'Job_Rogue', 'Job_Alchemist', 'Job_Bard', 'Job_Dancer',
    'Job_Super_Novice', 'Job_Gunslinger', 'Job_Ninja', 'Job_Taekwon', 'Job_Star_Gladiator', 'Job_Soul_Linker',
    'Job_Lord_Knight', 'Job_High_Priest', 'Job_High_Wizard', 'Job_Whitesmith', 'Job_Sniper', 'Job_Assassin_Cross',
    'Job_Paladin', 'Job_Champion', 'Job_Professor', 'Job_Stalker', 'Job_Creator', 'Job_Clown', 'Job_Gypsy',
    'Job_Rune_Knight', 'Job_Warlock', 'Job_Ranger', 'Job_Arch_Bishop', 'Job_Mechanic', 'Job_Guillotine_Cross',
    'Job_Royal_Guard', 'Job_Sorcerer', 'Job_Minstrel', 'Job_Wanderer', 'Job_Sura', 'Job_Genetic', 'Job_Shadow_Chaser',
    
    // Equipment positions
    'EQI_HEAD_TOP', 'EQI_HEAD_MID', 'EQI_HEAD_LOW', 'EQI_ARMOR', 'EQI_HAND_L', 'EQI_HAND_R',
    'EQI_GARMENT', 'EQI_SHOES', 'EQI_ACC_L', 'EQI_ACC_R', 'EQI_AMMO',
    'EQI_COSTUME_HEAD_TOP', 'EQI_COSTUME_HEAD_MID', 'EQI_COSTUME_HEAD_LOW', 'EQI_COSTUME_GARMENT',
    'EQI_SHADOW_ARMOR', 'EQI_SHADOW_WEAPON', 'EQI_SHADOW_SHIELD', 'EQI_SHADOW_SHOES',
    'EQI_SHADOW_ACC_R', 'EQI_SHADOW_ACC_L',
    
    // Equipment locations (bitwise)
    'EQP_HEAD_LOW', 'EQP_HEAD_MID', 'EQP_HEAD_TOP', 'EQP_HAND_R', 'EQP_HAND_L',
    'EQP_ARMOR', 'EQP_SHOES', 'EQP_GARMENT', 'EQP_ACC_L', 'EQP_ACC_R', 'EQP_ACC_RL',
    
    // Size constants
    'Size_Small', 'Size_Medium', 'Size_Large',
    
    // AI constants
    'AI_NONE', 'AI_ATTACK', 'AI_SPHERE', 'AI_FLORA', 'AI_ZANZOU', 'AI_LEGION', 'AI_FAW', 'AI_WAVEMODE',
    
    // Misc
    'PACKETVER', 'MAX_LEVEL', 'MAX_STORAGE', 'MAX_INVENTORY', 'MAX_CART', 'MAX_ZENY',
    'MAX_PARTY', 'MAX_GUILD', 'MAX_GUILDLEVEL', 'MAX_GUILD_STORAGE',
    
    // Skill flags
    'SKILL_PERM', 'SKILL_TEMP', 'SKILL_TEMPLEVEL',
    
    // Item info
    'ITEMINFO_BUY', 'ITEMINFO_SELL', 'ITEMINFO_TYPE', 'ITEMINFO_MAXCHANCE',
    'ITEMINFO_GENDER', 'ITEMINFO_LOCATIONS', 'ITEMINFO_WEIGHT', 'ITEMINFO_ATTACK',
    'ITEMINFO_DEFENSE', 'ITEMINFO_RANGE', 'ITEMINFO_SLOTS', 'ITEMINFO_SUBTYPE',
    'ITEMINFO_ELV', 'ITEMINFO_WLV', 'ITEMINFO_VIEW', 'ITEMINFO_MATK',
    
    // Boolean-like
    'true', 'false'
]);

/**
 * Token class representing a single token
 */
class Token {
    constructor(type, value, line, column, raw = null) {
        this.type = type;
        this.value = value;
        this.line = line;
        this.column = column;
        this.raw = raw || value;
    }
    
    toString() {
        return `Token(${this.type}, ${JSON.stringify(this.value)}, ${this.line}:${this.column})`;
    }
}

/**
 * Lexer class for tokenizing rAthena scripts
 */
class Lexer {
    constructor(source) {
        this.source = source;
        this.pos = 0;
        this.line = 1;
        this.column = 1;
        this.tokens = [];
        this.errors = [];
    }
    
    /**
     * Check if we've reached the end of input
     */
    isAtEnd() {
        return this.pos >= this.source.length;
    }
    
    /**
     * Get current character without advancing
     */
    peek(offset = 0) {
        const idx = this.pos + offset;
        return idx < this.source.length ? this.source[idx] : '\0';
    }
    
    /**
     * Advance to next character and return current
     */
    advance() {
        const char = this.source[this.pos++];
        if (char === '\n') {
            this.line++;
            this.column = 1;
        } else {
            this.column++;
        }
        return char;
    }
    
    /**
     * Check if current char matches expected
     */
    match(expected) {
        if (this.isAtEnd() || this.peek() !== expected) {
            return false;
        }
        this.advance();
        return true;
    }
    
    /**
     * Add a token to the list
     */
    addToken(type, value, raw = null) {
        this.tokens.push(new Token(type, value, this.tokenLine, this.tokenColumn, raw));
    }
    
    /**
     * Add an error
     */
    addError(message) {
        this.errors.push({
            message,
            line: this.line,
            column: this.column
        });
    }
    
    /**
     * Skip whitespace (except tabs and newlines in certain contexts)
     */
    skipWhitespace() {
        while (!this.isAtEnd()) {
            const char = this.peek();
            if (char === ' ' || char === '\r') {
                this.advance();
            } else {
                break;
            }
        }
    }
    
    /**
     * Tokenize the entire source
     */
    tokenize() {
        while (!this.isAtEnd()) {
            this.tokenLine = this.line;
            this.tokenColumn = this.column;
            this.scanToken();
        }
        
        this.addToken(TokenType.EOF, null);
        return this.tokens;
    }
    
    /**
     * Scan a single token
     */
    scanToken() {
        const char = this.advance();
        
        switch (char) {
            // Whitespace
            case ' ':
            case '\r':
                // Skip regular whitespace
                break;
            
            case '\t':
                this.addToken(TokenType.TAB, '\t');
                break;
            
            case '\n':
                this.addToken(TokenType.NEWLINE, '\n');
                break;
            
            // Single character tokens
            case '(':
                this.addToken(TokenType.LPAREN, '(');
                break;
            case ')':
                this.addToken(TokenType.RPAREN, ')');
                break;
            case '{':
                this.addToken(TokenType.LBRACE, '{');
                break;
            case '}':
                this.addToken(TokenType.RBRACE, '}');
                break;
            case '[':
                this.addToken(TokenType.LBRACKET, '[');
                break;
            case ']':
                this.addToken(TokenType.RBRACKET, ']');
                break;
            case ';':
                this.addToken(TokenType.SEMICOLON, ';');
                break;
            case ',':
                this.addToken(TokenType.COMMA, ',');
                break;
            case ':':
                this.addToken(TokenType.COLON, ':');
                break;
            case '.':
                if (this.peek() === '@') {
                    // Scope variable prefix .@
                    this.advance(); // consume @
                    // Now we should be at the start of the variable name (e.g., 'm' in maxhp)
                    // Verify there's an identifier after @
                    const nextChar = this.peek();
                    if (this.isAlpha(nextChar)) {
                        this.scanIdentifier('.@');
                    } else {
                        // Edge case: .@ without identifier after it
                        // This could happen with .@ followed by space or other character
                        // Try to be more lenient - scan what we can
                        this.scanIdentifier('.@');
                    }
                } else if (/[a-zA-Z_]/.test(this.peek())) {
                    // NPC variable prefix .
                    this.scanIdentifier('.');
                } else {
                    this.addToken(TokenType.DOT, '.');
                }
                break;
            
            // Operators
            case '+':
                if (this.match('+')) {
                    this.addToken(TokenType.OPERATOR, '++');
                } else if (this.match('=')) {
                    this.addToken(TokenType.ASSIGNMENT, '+=');
                } else {
                    this.addToken(TokenType.OPERATOR, '+');
                }
                break;
            case '-':
                if (this.match('-')) {
                    this.addToken(TokenType.OPERATOR, '--');
                } else if (this.match('=')) {
                    this.addToken(TokenType.ASSIGNMENT, '-=');
                } else {
                    this.addToken(TokenType.OPERATOR, '-');
                }
                break;
            case '*':
                if (this.match('=')) {
                    this.addToken(TokenType.ASSIGNMENT, '*=');
                } else {
                    this.addToken(TokenType.OPERATOR, '*');
                }
                break;
            case '/':
                if (this.match('/')) {
                    // Single line comment
                    this.scanLineComment();
                } else if (this.match('*')) {
                    // Block comment
                    this.scanBlockComment();
                } else if (this.match('=')) {
                    this.addToken(TokenType.ASSIGNMENT, '/=');
                } else {
                    this.addToken(TokenType.OPERATOR, '/');
                }
                break;
            case '%':
                if (this.match('=')) {
                    this.addToken(TokenType.ASSIGNMENT, '%=');
                } else {
                    this.addToken(TokenType.OPERATOR, '%');
                }
                break;
            
            // Comparison/Assignment operators
            case '=':
                if (this.match('=')) {
                    this.addToken(TokenType.COMPARISON, '==');
                } else {
                    this.addToken(TokenType.ASSIGNMENT, '=');
                }
                break;
            case '!':
                if (this.match('=')) {
                    this.addToken(TokenType.COMPARISON, '!=');
                } else {
                    this.addToken(TokenType.LOGICAL, '!');
                }
                break;
            case '<':
                if (this.match('<')) {
                    if (this.match('=')) {
                        this.addToken(TokenType.ASSIGNMENT, '<<=');
                    } else {
                        this.addToken(TokenType.BITWISE, '<<');
                    }
                } else if (this.match('=')) {
                    this.addToken(TokenType.COMPARISON, '<=');
                } else {
                    this.addToken(TokenType.COMPARISON, '<');
                }
                break;
            case '>':
                if (this.match('>')) {
                    if (this.match('=')) {
                        this.addToken(TokenType.ASSIGNMENT, '>>=');
                    } else {
                        this.addToken(TokenType.BITWISE, '>>');
                    }
                } else if (this.match('=')) {
                    this.addToken(TokenType.COMPARISON, '>=');
                } else {
                    this.addToken(TokenType.COMPARISON, '>');
                }
                break;
            
            // Logical operators
            case '&':
                if (this.match('&')) {
                    this.addToken(TokenType.LOGICAL, '&&');
                } else if (this.match('=')) {
                    this.addToken(TokenType.ASSIGNMENT, '&=');
                } else {
                    this.addToken(TokenType.BITWISE, '&');
                }
                break;
            case '|':
                if (this.match('|')) {
                    this.addToken(TokenType.LOGICAL, '||');
                } else if (this.match('=')) {
                    this.addToken(TokenType.ASSIGNMENT, '|=');
                } else {
                    this.addToken(TokenType.BITWISE, '|');
                }
                break;
            case '^':
                if (this.match('=')) {
                    this.addToken(TokenType.ASSIGNMENT, '^=');
                } else {
                    this.addToken(TokenType.BITWISE, '^');
                }
                break;
            case '~':
                this.addToken(TokenType.BITWISE, '~');
                break;
            
            // Ternary
            case '?':
                this.addToken(TokenType.OPERATOR, '?');
                break;
            
            // String
            case '"':
                this.scanString();
                break;
            
            // Special variable prefixes
            case '@':
                this.scanIdentifier('@');
                break;
            case '$':
                if (this.match('@')) {
                    this.scanIdentifier('$@');
                } else {
                    this.scanIdentifier('$');
                }
                break;
            case '#':
                if (this.match('#')) {
                    this.scanIdentifier('##');
                } else {
                    this.scanIdentifier('#');
                }
                break;
            case "'":
                // Instance variable prefix
                this.scanIdentifier("'");
                break;
            
            default:
                if (this.isDigit(char)) {
                    this.scanNumber(char);
                } else if (this.isAlpha(char)) {
                    this.scanIdentifier(char);
                } else {
                    this.addError(`Unexpected character: ${char}`);
                    this.addToken(TokenType.UNKNOWN, char);
                }
        }
    }
    
    /**
     * Scan a single line comment
     */
    scanLineComment() {
        const start = this.pos;
        while (!this.isAtEnd() && this.peek() !== '\n') {
            this.advance();
        }
        const comment = this.source.slice(start, this.pos);
        this.addToken(TokenType.COMMENT, comment.trim(), '//' + comment);
    }
    
    /**
     * Scan a block comment
     */
    scanBlockComment() {
        const start = this.pos;
        const startLine = this.line;
        
        while (!this.isAtEnd()) {
            if (this.peek() === '*' && this.peek(1) === '/') {
                this.advance(); // *
                this.advance(); // /
                break;
            }
            this.advance();
        }
        
        if (this.isAtEnd() && !(this.source.endsWith('*/'))) {
            this.addError(`Unterminated block comment starting at line ${startLine}`);
        }
        
        const comment = this.source.slice(start, this.pos - 2);
        this.addToken(TokenType.COMMENT, comment.trim(), '/*' + comment + '*/');
    }
    
    /**
     * Scan a string literal
     */
    scanString() {
        const startLine = this.line;
        let value = '';
        let raw = '"';
        
        while (!this.isAtEnd() && this.peek() !== '"') {
            const char = this.peek();
            
            // Handle escape sequences
            if (char === '\\') {
                this.advance();
                raw += '\\';
                const escaped = this.peek();
                switch (escaped) {
                    case 'n': value += '\n'; break;
                    case 't': value += '\t'; break;
                    case 'r': value += '\r'; break;
                    case '"': value += '"'; break;
                    case '\\': value += '\\'; break;
                    default: value += escaped;
                }
                raw += this.advance();
            } else if (char === '\n') {
                // Strings can't span multiple lines without escape
                this.addError(`Unterminated string starting at line ${startLine}`);
                break;
            } else {
                value += this.advance();
                raw += value[value.length - 1];
            }
        }
        
        if (this.isAtEnd()) {
            this.addError(`Unterminated string starting at line ${startLine}`);
        } else {
            this.advance(); // Closing "
            raw += '"';
        }
        
        this.addToken(TokenType.STRING, value, raw);
    }
    
    /**
     * Scan a number (decimal or hex) or identifier starting with digit (like 4_M_BARBER)
     */
    scanNumber(firstChar) {
        let value = firstChar;
        
        // Check for hex
        if (firstChar === '0' && (this.peek() === 'x' || this.peek() === 'X')) {
            value += this.advance(); // x
            while (!this.isAtEnd() && this.isHexDigit(this.peek())) {
                value += this.advance();
            }
            this.addToken(TokenType.NUMBER, parseInt(value, 16), value);
            return;
        }
        
        // Decimal - integer part
        while (!this.isAtEnd() && this.isDigit(this.peek())) {
            value += this.advance();
        }
        
        // Check for decimal point followed by digits
        if (this.peek() === '.' && this.isDigit(this.peek(1))) {
            value += this.advance(); // consume .
            while (!this.isAtEnd() && this.isDigit(this.peek())) {
                value += this.advance();
            }
        }
        
        // Check for identifier starting with digit (like 4_M_BARBER, 1_F_MARIA)
        // This is common for sprite constants in rAthena
        if (this.peek() === '_' && this.isAlpha(this.peek(1))) {
            value += this.advance(); // _
            while (!this.isAtEnd() && this.isAlphaNumeric(this.peek())) {
                value += this.advance();
            }
            // Check for underscores in the middle (like 4_M_BARBER)
            while (this.peek() === '_') {
                value += this.advance();
                while (!this.isAtEnd() && this.isAlphaNumeric(this.peek())) {
                    value += this.advance();
                }
            }
            this.addToken(TokenType.IDENTIFIER, value);
            return;
        }
        
        this.addToken(TokenType.NUMBER, parseFloat(value), value);
    }
    
    /**
     * Scan an identifier or keyword
     */
    scanIdentifier(prefix = '') {
        let value = prefix;
        const startLength = value.length;
        
        while (!this.isAtEnd() && this.isAlphaNumeric(this.peek())) {
            value += this.advance();
        }
        
        // Check for string suffix ($) for string variables
        if (this.peek() === '$') {
            value += this.advance();
        }
        
        // If we didn't scan anything beyond the prefix and there's no prefix,
        // that's an error - but if there IS a prefix like .@ or @, create the token anyway
        if (value.length === startLength && prefix.length === 0) {
            // No identifier found at all
            this.addError('Expected identifier');
            return;
        }
        
        // Even if we only have the prefix (like .@ without a name), create a token
        // This is more forgiving and lets the parser handle it
        
        // Check for array index
        // Note: we don't consume array brackets here, they'll be separate tokens
        
        // Check if it's a label (ends with :)
        // Labels in rAthena: OnInit:, OnTouch:, L_MyLabel:, etc.
        if (this.peek() === ':' && this.peek(1) !== ':') {
            // It's a label if:
            // 1. It starts with "On" (special event labels)
            // 2. It starts with "L_" (user labels)
            // 3. Next non-whitespace is newline, EOF, comment, or certain tokens
            const isEventLabel = value.startsWith('On');
            const isUserLabel = value.startsWith('L_') || value.startsWith('S_') || value.startsWith('M_');
            const nextNonWhite = this.peekNonWhitespace();
            
            if (isEventLabel || isUserLabel || 
                nextNonWhite === '\n' || nextNonWhite === '\0' || 
                nextNonWhite === '/' || nextNonWhite === '\t' ||
                nextNonWhite === '}') {
                this.advance(); // consume :
                this.addToken(TokenType.LABEL, value);
                return;
            }
        }
        
        // Determine token type
        let type = TokenType.IDENTIFIER;
        
        // Check if it's a keyword
        if (KEYWORDS.has(value)) {
            type = TokenType.KEYWORD;
        } else if (CONSTANTS.has(value)) {
            type = TokenType.IDENTIFIER; // Constants are still identifiers
        }
        
        this.addToken(type, value);
    }
    
    /**
     * Peek at next non-whitespace character
     */
    peekNonWhitespace() {
        let offset = 0;
        while (this.pos + offset < this.source.length) {
            const char = this.source[this.pos + offset];
            if (char !== ' ' && char !== '\t' && char !== '\r') {
                return char;
            }
            offset++;
        }
        return '\0';
    }
    
    /**
     * Check if character is a digit
     */
    isDigit(char) {
        return char >= '0' && char <= '9';
    }
    
    /**
     * Check if character is a hex digit
     */
    isHexDigit(char) {
        return this.isDigit(char) || 
               (char >= 'a' && char <= 'f') || 
               (char >= 'A' && char <= 'F');
    }
    
    /**
     * Check if character is alphabetic or underscore
     */
    isAlpha(char) {
        return (char >= 'a' && char <= 'z') ||
               (char >= 'A' && char <= 'Z') ||
               char === '_';
    }
    
    /**
     * Check if character is alphanumeric or underscore
     */
    isAlphaNumeric(char) {
        return this.isAlpha(char) || this.isDigit(char);
    }
}

// Export for use in other modules
if (typeof window !== 'undefined') {
    window.TokenType = TokenType;
    window.Token = Token;
    window.Lexer = Lexer;
    window.KEYWORDS = KEYWORDS;
    window.CONSTANTS = CONSTANTS;
}

