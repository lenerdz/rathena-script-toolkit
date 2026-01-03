/**
 * rAthena Script IDE - Main Application
 * Using CodeMirror 5 for editor functionality
 */

// Define rAthena syntax highlighting mode for CodeMirror
CodeMirror.defineMode("rathena", function() {
    const keywords = new Set([
        'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'default', 'break',
        'function', 'return', 'end', 'goto', 'callfunc', 'callsub', 'getarg'
    ]);
    
    // Get builtins from COMMANDS if available (loaded from commands.js)
    const builtins = new Set(typeof COMMANDS !== 'undefined' ? Object.keys(COMMANDS) : []);
    
    const constants = new Set([
        'true', 'false', 'null', 'MAX_ZENY', 'MAX_LEVEL', 'MAX_STORAGE'
    ]);
    
    return {
        startState: function() {
            return { inString: false, inComment: false, inMultiComment: false };
        },
        token: function(stream, state) {
            // Handle multi-line comments
            if (state.inMultiComment) {
                if (stream.match("*/")) {
                    state.inMultiComment = false;
                } else {
                    stream.next();
                }
                return "comment";
            }
            
            // Skip whitespace
            if (stream.eatSpace()) return null;
            
            // Start of multi-line comment
            if (stream.match("/*")) {
                state.inMultiComment = true;
                return "comment";
            }
            
            // Single line comment
            if (stream.match("//")) {
                stream.skipToEnd();
                return "comment";
            }
            
            // Labels (end with :)
            if (stream.match(/^[A-Za-z_][A-Za-z0-9_]*:/)) {
                return "label";
            }
            
            // Strings
            if (stream.match('"')) {
                while (!stream.eol()) {
                    const ch = stream.next();
                    if (ch === '"') break;
                    if (ch === '\\') stream.next();
                }
                return "string";
            }
            
            // Numbers (hex and decimal)
            if (stream.match(/^0x[0-9a-fA-F]+/) || stream.match(/^-?\d+/)) {
                return "number";
            }
            
            // Variables with prefixes (different colors for each type)
            // .@ - Scope variable (local)
            if (stream.match(/^\.@[A-Za-z_][A-Za-z0-9_]*(\$)?(\[[^\]]*\])?/)) {
                return "variable-scope";
            }
            // $@ - Global temporary
            if (stream.match(/^\$@[A-Za-z_][A-Za-z0-9_]*(\$)?(\[[^\]]*\])?/)) {
                return "variable-global-temp";
            }
            // $ - Global permanent
            if (stream.match(/^\$[A-Za-z_][A-Za-z0-9_]*(\$)?(\[[^\]]*\])?/)) {
                return "variable-global";
            }
            // @ - Temporary
            if (stream.match(/^@[A-Za-z_][A-Za-z0-9_]*(\$)?(\[[^\]]*\])?/)) {
                return "variable-temp";
            }
            // . - NPC variable
            if (stream.match(/^\.[A-Za-z_][A-Za-z0-9_]*(\$)?(\[[^\]]*\])?/)) {
                return "variable-npc";
            }
            // ' - Instance variable
            if (stream.match(/^'[A-Za-z_][A-Za-z0-9_]*(\$)?/)) {
                return "variable-instance";
            }
            // ## - Global account
            if (stream.match(/^##[A-Za-z_][A-Za-z0-9_]*(\$)?/)) {
                return "variable-account-global";
            }
            // # - Account
            if (stream.match(/^#[A-Za-z_][A-Za-z0-9_]*(\$)?/)) {
                return "variable-account";
            }
            
            // Identifiers, keywords, builtins
            if (stream.match(/^[A-Za-z_][A-Za-z0-9_]*/)) {
                const word = stream.current();
                if (keywords.has(word)) return "keyword";
                if (builtins.has(word)) return "builtin";
                if (constants.has(word)) return "atom";
                return "variable-2";
            }
            
            // Operators
            if (stream.match(/^[+\-*/%<>=!&|^~]+/)) {
                return "operator";
            }
            
            // Brackets and punctuation
            if (stream.match(/^[{}()\[\];,]/)) {
                return "bracket";
            }
            
            stream.next();
            return null;
        }
    };
});

/**
 * Main IDE Application Class
 */
class RathenaIDE {
    constructor() {
        this.editor = null;
        this.interpreter = null;
        this.linter = null;
        this.isRunning = false;
        this.isPaused = false;
        this.shouldClearOnNextMes = false;
        this.currentFile = 'new_file.txt'; // Will be updated with translation in setupTabs
        this.highlightedLine = null;
        this.errorMarkers = [];
        this.shopWidgets = [];
        this.manualVariables = {};
        this.breakpoints = new Set();
        
        // Multi-tab support
        this.tabs = [];
        this.activeTabId = 0;
        this.tabIdCounter = 0;
        
        // Command usage tracking for intelligent ranking
        this.commandUsage = this.loadCommandUsage();
        this.commandDocs = null;
        this.commandDocsPromise = null;
        this.selectedCommandItem = null;
        
        // File explorer
        this.fileTree = [];
        this.loadedFiles = new Map();
        
        // Snippet manager
        this.snippetManager = null;
        
        // AI Assistant
        this.aiAssistant = null;
        
        this.init();
    }
    
    init() {
        this.setupEditor();
        this.setupEventListeners();
        this.setupDragAndDrop();
        this.setupResizeHandle();
        this.setupTabs();
        this.initializeComponents();
        
        // Initialize snippet manager
        if (typeof snippetManager !== 'undefined') {
            this.snippetManager = snippetManager;
        }
        
        // Initialize learning system
        if (typeof LearningSystem !== 'undefined') {
            this.learningSystem = new LearningSystem(this);
            this.setupLearningListeners();
        }
        
        // Initialize AI Assistant
        if (typeof AIAssistant !== 'undefined') {
            this.aiAssistant = new AIAssistant(this);
        }
        
        // Apply translations
        if (typeof i18n !== 'undefined') {
            const currentLang = i18n.getLanguage();
            document.documentElement.setAttribute('lang', currentLang === 'pt' ? 'pt-BR' : 'en');
            this.applyTranslations();
        }
        
        // Load layout from localStorage or sample code
        if (!this.loadLayout()) {
            this.loadSampleCode();
        }
        
        // Auto-save layout every 30 seconds
        setInterval(() => this.saveLayout(), 30000);
    }
    
    setupEditor() {
        const textarea = document.getElementById('code-editor');
        
        // Load saved settings
        const savedFontSize = localStorage.getItem('editor-font-size') || '14';
        const savedLineNumbers = localStorage.getItem('editor-line-numbers') !== 'false';
        const savedLineWrapping = localStorage.getItem('editor-line-wrapping') === 'true';
        const savedAutoCloseBrackets = localStorage.getItem('editor-auto-close-brackets') !== 'false';
        
        this.editor = CodeMirror.fromTextArea(textarea, {
            mode: 'rathena',
            theme: 'dracula',
            lineNumbers: savedLineNumbers,
            styleActiveLine: true,
            matchBrackets: true,
            autoCloseBrackets: savedAutoCloseBrackets,
            indentUnit: 4,
            tabSize: 4,
            indentWithTabs: true,
            lineWrapping: savedLineWrapping,
            // Code folding with brace-fold
            foldGutter: true,
            gutters: ["CodeMirror-linenumbers", "CodeMirror-foldgutter"],
            foldOptions: {
                rangeFinder: CodeMirror.fold.brace,
                widget: "..."
            },
            // Smart indent
            smartIndent: true,
            electricChars: true,
            extraKeys: {
                'Ctrl-S': () => this.saveFile(),
                'Ctrl-O': () => this.openFile(),
                'Ctrl-B': () => this.toggleSidebar(),
                'Ctrl-,': () => this.showSettings(),
                'Ctrl-F': (cm) => this.showSearchDialog(cm),
                'Ctrl-H': (cm) => this.showReplaceDialog(cm),
                'F3': (cm) => this.findNext(cm),
                'Shift-F3': (cm) => this.findPrevious(cm),
                'F5': () => this.run(),
                'F6': () => this.pause(),
                'F7': () => this.step(),
                'F8': () => this.reset(),
                'Ctrl-Q': (cm) => cm.foldCode(cm.getCursor()),
                'Ctrl-Space': (cm) => this.showAutocomplete(cm),
                'Ctrl-Shift-F': () => this.formatCode(),
                'Ctrl-Shift-/': () => this.toggleBlockComment(),
                'Alt-F12': () => this.peekDefinition(this.getWordAtCursor()),
                'Shift-F12': () => this.findAllReferences(this.getWordAtCursor()),
                'F12': () => this.goToDefinition(this.getWordAtCursor()),
                'Ctrl-D': () => this.duplicateLine(),
                'Ctrl-Shift-K': () => this.deleteLine(),
                'Alt-Up': () => this.moveLine(-1),
                'Alt-Down': () => this.moveLine(1),
                'Enter': (cm) => this.smartEnter(cm),
                'Tab': (cm) => this.handleTabKey(cm),
                'Shift-Tab': (cm) => this.handleShiftTabKey(cm),
                'Esc': (cm) => this.handleEscapeKey(cm)
            },
            hintOptions: {
                completeSingle: false,
                alignWithWord: true
            }
        });
        
        // Apply saved font size and line height
        const savedLineHeight = localStorage.getItem('editor-line-height') || '1.6';
        const wrapper = this.editor.getWrapperElement();
        wrapper.style.fontSize = savedFontSize + 'px';
        wrapper.style.lineHeight = savedLineHeight;
        
        // Apply to CodeMirror-lines as well
        setTimeout(() => {
            const cmLines = wrapper.querySelector('.CodeMirror-lines');
            if (cmLines) {
                cmLines.style.lineHeight = savedLineHeight;
            }
        }, 100);
        
        // Auto-lint on change and refresh shop widgets
        let lintTimeout;
        this.editor.on('change', () => {
            clearTimeout(lintTimeout);
            lintTimeout = setTimeout(() => this.runLinter(), 500);
            this.refreshShopWidgets();
            this.updateColorPreviews();
        });
        
        // Autocomplete on typing
        this.editor.on('inputRead', (cm, change) => {
            if (change.origin !== 'paste' && change.text[0].match(/[a-zA-Z_]/)) {
                this.showAutocomplete(cm);
            }
            // Show parameter hints when typing ( or ,
            if (change.text[0] === '(' || change.text[0] === ',') {
                this.showParameterHints(cm);
            }
        });
        
        // Highlight matching scope on cursor activity and update breadcrumbs
        this.editor.on('cursorActivity', () => {
            this.highlightScope();
            this.updateBreadcrumbs();
        });
        
        // Show hover documentation
        this.editor.getWrapperElement().addEventListener('mousemove', (e) => {
            this.handleHover(e);
        });
        
        // Hide tooltip when mouse leaves editor or when clicking
        this.editor.getWrapperElement().addEventListener('mouseleave', () => {
            this.hideHoverTooltip();
        });
        
        this.editor.on('mousedown', () => {
            this.hideHoverTooltip();
        });
        
        // Setup context menu for commands
        this.setupContextMenu();
        
        // Setup minimap
        this.setupMinimap();
        
        // Setup indent guides
        this.setupIndentGuides();
        
        // Setup sticky scroll
        this.setupStickyScroll();
        
        // Setup selection highlighting
        this.setupSelectionHighlight();
        
        // Setup bracket pair colorization
        this.setupBracketColorization();
    }
    
    // Get word at cursor
    getWordAtCursor() {
        const cursor = this.editor.getCursor();
        const token = this.editor.getTokenAt(cursor);
        return token.string;
    }
    
    // Show parameter hints for functions
    showParameterHints(cm) {
        const cursor = cm.getCursor();
        const line = cm.getLine(cursor.line);
        const beforeCursor = line.substring(0, cursor.ch);
        
        // Find function name before (
        const match = beforeCursor.match(/(\w+)\s*\([^)]*$/);
        if (!match) return;
        
        const funcName = match[1];
        const command = COMMANDS[funcName];
        
        if (!command) return;
        
        // Count current parameter (by counting commas)
        const afterParen = beforeCursor.substring(beforeCursor.lastIndexOf('(') + 1);
        const currentParam = (afterParen.match(/,/g) || []).length;
        
        // Remove existing hints
        const existingHint = document.getElementById('parameter-hint');
        if (existingHint) existingHint.remove();
        
        // Create hint widget
        const hint = document.createElement('div');
        hint.id = 'parameter-hint';
        hint.className = 'parameter-hint';
        
        // Build signature with types
        const signatureDiv = document.createElement('div');
        signatureDiv.className = 'hint-signature';
        
        let signature = `<span class="hint-func-name">${funcName}</span>(`;
        if (command.params && command.params.length > 0) {
            signature += command.params.map((p, idx) => {
                const isActive = idx === currentParam;
                const type = p.type || 'any';
                let param = '';
                
                if (isActive) {
                    param = `<span class="param-active">`;
                } else {
                    param = `<span class="param">`;
                }
                
                if (p.optional) {
                    param += `[<span class="param-name">${p.name}</span>: <span class="param-type">${type}</span>]`;
                } else {
                    param += `<span class="param-name">${p.name}</span>: <span class="param-type">${type}</span>`;
                }
                param += '</span>';
                
                return param;
            }).join(', ');
        }
        signature += ')';
        
        // Add return type if available
        if (command.returns) {
            signature += `: <span class="return-type">${command.returns}</span>`;
        }
        
        signatureDiv.innerHTML = signature;
        hint.appendChild(signatureDiv);
        
        // Add current parameter description
        if (command.params && command.params[currentParam]) {
            const paramInfo = command.params[currentParam];
            const paramDesc = document.createElement('div');
            paramDesc.className = 'hint-param-description';
            paramDesc.innerHTML = `<strong>${paramInfo.name}</strong>: ${paramInfo.description || 'Parâmetro ' + (currentParam + 1)}`;
            hint.appendChild(paramDesc);
        }
        
        // Add command description
        if (command.description) {
            const desc = document.createElement('div');
            desc.className = 'hint-description';
            desc.textContent = command.description;
            hint.appendChild(desc);
        }
        
        // Add example if available
        if (command.example) {
            const example = document.createElement('div');
            example.className = 'hint-example';
            example.innerHTML = `<strong>Exemplo:</strong> <code>${this.escapeHtml(command.example)}</code>`;
            hint.appendChild(example);
        }
        
        document.body.appendChild(hint);
        
        // Position hint
        const coords = cm.cursorCoords(true, 'page');
        hint.style.left = coords.left + 'px';
        hint.style.top = (coords.top - hint.offsetHeight - 5) + 'px';
        
        // Auto-hide on cursor move, typing, or escape
        const hideHint = () => {
            if (hint.parentNode) hint.remove();
            cm.off('cursorActivity', hideHint);
            cm.off('blur', hideHint);
            document.removeEventListener('keydown', escHandler);
        };
        
        const escHandler = (e) => {
            if (e.key === 'Escape') hideHint();
        };
        
        setTimeout(() => cm.on('cursorActivity', hideHint), 100);
        cm.on('blur', hideHint);
        document.addEventListener('keydown', escHandler);
        
        // Auto-hide after 10 seconds
        setTimeout(hideHint, 10000);
    }
    
    // Handle hover to show documentation
    handleHover(e) {
        // Cancel qualquer exibição pendente
        clearTimeout(this.hoverTimeout);
        
        const pos = this.editor.coordsChar({ left: e.clientX, top: e.clientY });
        const token = this.editor.getTokenAt(pos);
        
        // Remove imediatamente se não estiver sobre uma palavra válida
        if (!token || !token.string || token.string.length < 2) {
            this.currentHoveredWord = '';
            this.hideHoverTooltip();
            return;
        }
        
        const word = token.string;
        
        // Se mudou de palavra, esconda o tooltip imediatamente
        if (this.currentHoveredWord && this.currentHoveredWord !== word) {
            this.hideHoverTooltip();
        }
        
        // Armazena a palavra atual para validar antes de mostrar
        this.currentHoveredWord = word;
        const { clientX, clientY } = e;
        
        // Aguarda 0.5s antes de exibir; só mostra se o mouse continuar na mesma palavra
        this.hoverTimeout = setTimeout(() => {
            const currentPos = this.editor.coordsChar({ left: clientX, top: clientY });
            const currentToken = this.editor.getTokenAt(currentPos);
            if (!currentToken || currentToken.string !== word) {
                return;
            }
            
            // Check if it's a command
            if (COMMANDS[word]) {
                this.showHoverTooltip(COMMANDS[word], word, clientX, clientY, 'command');
                return;
            }
            
            // Check if it's a built-in variable
            if (typeof BUILTIN_VARIABLES !== 'undefined') {
                const builtinVar = BUILTIN_VARIABLES.find(v => v.name === word);
                if (builtinVar) {
                    this.showHoverTooltip(builtinVar, word, clientX, clientY, 'builtin');
                    return;
                }
            }
            
            // Check if it's a job constant
            if (typeof JOB_CONSTANTS !== 'undefined') {
                const jobConst = JOB_CONSTANTS.find(j => j.name === word);
                if (jobConst) {
                    this.showHoverTooltip(jobConst, word, clientX, clientY, 'constant');
                    return;
                }
            }
            
            // Check if it's a status constant
            if (typeof STATUS_CONSTANTS !== 'undefined') {
                const statusConst = STATUS_CONSTANTS.find(s => s.name === word);
                if (statusConst) {
                    this.showHoverTooltip(statusConst, word, clientX, clientY, 'constant');
                    return;
                }
            }
            
            // Check if it's a variable prefix
            if (typeof VARIABLE_PREFIXES !== 'undefined') {
                const prefix = this.detectVariablePrefix(word);
                if (prefix && VARIABLE_PREFIXES[prefix]) {
                    this.showHoverTooltip(VARIABLE_PREFIXES[prefix], word, clientX, clientY, 'variable');
                    return;
                }
            }
            
            this.hideHoverTooltip();
        }, 500);
    }
    
    detectVariablePrefix(word) {
        if (word.startsWith('$@')) return '$@';
        if (word.startsWith('.@')) return '.@';
        if (word.startsWith('##')) return '##';
        if (word.startsWith('$')) return '$';
        if (word.startsWith('@')) return '@';
        if (word.startsWith('#')) return '#';
        if (word.startsWith('.')) return '.';
        if (word.startsWith("'")) return "'";
        return '';
    }
    
    showHoverTooltip(info, word, x, y, type) {
        // Remove existing tooltip
        this.hideHoverTooltip();
        
        const tooltip = document.createElement('div');
        tooltip.id = 'hover-tooltip';
        tooltip.className = 'hover-tooltip';
        
        const currentLang = (typeof i18n !== 'undefined' && i18n.getLanguage()) || 'pt';
        const labels = {
            category: typeof i18n !== 'undefined' ? i18n.t('tooltip.category') : 'Categoria',
            scope: typeof i18n !== 'undefined' ? i18n.t('tooltip.scope') : 'Escopo',
            persistence: typeof i18n !== 'undefined' ? i18n.t('tooltip.persistence') : 'Persistência',
            example: typeof i18n !== 'undefined' ? i18n.t('tooltip.exampleLabel') : 'Exemplo'
        };
        
        const positionTooltip = () => {
            const tooltipRect = tooltip.getBoundingClientRect();
            let left = x + 10;
            let top = y + 10;
            
            if (left + tooltipRect.width > window.innerWidth) {
                left = x - tooltipRect.width - 10;
            }
            if (top + tooltipRect.height > window.innerHeight) {
                top = y - tooltipRect.height - 10;
            }
            
            tooltip.style.left = left + 'px';
            tooltip.style.top = top + 'px';
        };
        
        const ensureTooltipInDOM = () => {
            if (!tooltip.isConnected) {
                document.body.appendChild(tooltip);
            }
        };
        
        const renderCommandTooltip = (data) => {
            if (!tooltip.isConnected) return;
            tooltip.innerHTML = `
                <div class="hover-header">
                    <span class="hover-icon">⚡</span>
                    <span class="hover-title">${word}</span>
                    <span class="hover-category">${data.category || labels.category}</span>
                </div>
                <div class="hover-syntax">${this.escapeHtml(data.syntax || word)}</div>
                <div class="hover-description">${data.description || ''}</div>
                ${data.example ? `<div class="hover-example"><strong>${labels.example}:</strong><br><code>${this.escapeHtml(data.example)}</code></div>` : ''}
            `;
            positionTooltip();
        };
        
        // Append tooltip before rendering so .isConnected checks work
        ensureTooltipInDOM();
        
        if (type === 'command') {
            // Command documentation (default to bundled data)
            renderCommandTooltip({
                category: info.category,
                syntax: info.syntax,
                description: info.description,
                example: info.example
            });
            
            // When in English, try to replace content with the original docs (script_commands.txt)
            if (currentLang === 'en' && typeof this.loadCommandDocs === 'function') {
                this.loadCommandDocs()
                    .then((docs) => {
                        if (!tooltip.isConnected) return;
                        const docText = docs[word.toLowerCase()];
                        if (!docText) return;
                        const parsed = this.extractCommandDocInfo(docText);
                        renderCommandTooltip({
                            category: labels.category,
                            syntax: parsed.syntax || info.syntax,
                            description: parsed.description || info.description,
                            example: parsed.example || info.example
                        });
                    })
                    .catch(() => {});
            }
        } else if (type === 'builtin') {
            // Built-in variable
            tooltip.innerHTML = `
                <div class="hover-header">
                    <span class="hover-icon">ðŸ”·</span>
                    <span class="hover-title">${word}</span>
                    <span class="hover-type">${info.type}</span>
                </div>
                <div class="hover-description">${info.description}</div>
                <div class="hover-meta">
                    <span><strong>${labels.scope}:</strong> ${info.scope}</span>
                </div>
                ${info.example ? `<div class="hover-example"><strong>${labels.example}:</strong><br><code>${this.escapeHtml(info.example)}</code></div>` : ''}
            `;
            positionTooltip();
        } else if (type === 'constant') {
            // Constant
            tooltip.innerHTML = `
                <div class="hover-header">
                    <span class="hover-icon">${info.value !== undefined ? 'ðŸ”¢' : '⚡'}</span>
                    <span class="hover-title">${word}</span>
                    ${info.value !== undefined ? `<span class="hover-value">${info.value}</span>` : ''}
                </div>
                <div class="hover-description">${info.description}</div>
            `;
            positionTooltip();
        } else if (type === 'variable') {
            // Variable prefix info
            tooltip.innerHTML = `
                <div class="hover-header">
                    <span class="hover-icon">📍</span>
                    <span class="hover-title">${word}</span>
                </div>
                <div class="hover-description">${info.description}</div>
                <div class="hover-meta">
                    <span><strong>${labels.scope}:</strong> ${info.scope}</span>
                    <span><strong>${labels.persistence}:</strong> ${info.persistence}</span>
                </div>
                ${info.example ? `<div class="hover-example"><strong>${labels.example}:</strong><br><code>${this.escapeHtml(info.example)}</code></div>` : ''}
            `;
            positionTooltip();
        }
    }
    
    hideHoverTooltip() {
        const tooltip = document.getElementById('hover-tooltip');
        if (tooltip) {
            tooltip.remove();
        }
    }
    
    // Smart Enter - auto-indent based on context
    smartEnter(cm) {
        const cursor = cm.getCursor();
        const line = cm.getLine(cursor.line);
        const beforeCursor = line.substring(0, cursor.ch);
        const afterCursor = line.substring(cursor.ch);
        
        // Get current indentation
        const currentIndent = line.match(/^(\t*)/)[1];
        let newIndent = currentIndent;
        
        // If line ends with { increase indent
        if (beforeCursor.trim().endsWith('{')) {
            newIndent = currentIndent + '\t';
            
            // If cursor is between { and }, add extra line
            if (afterCursor.trim().startsWith('}')) {
                cm.replaceSelection('\n' + newIndent + '\n' + currentIndent);
                cm.setCursor({ line: cursor.line + 1, ch: newIndent.length });
                return;
            }
        }
        
        // After case: or default: increase indent
        if (/^\s*(case\s+.+:|default:)\s*$/.test(beforeCursor)) {
            newIndent = currentIndent + '\t';
        }
        
        cm.replaceSelection('\n' + newIndent);
    }
    
    // Duplicate current line
    duplicateLine() {
        const cursor = this.editor.getCursor();
        const line = this.editor.getLine(cursor.line);
        this.editor.replaceRange('\n' + line, { line: cursor.line, ch: line.length });
        this.editor.setCursor({ line: cursor.line + 1, ch: cursor.ch });
    }
    
    // Delete current line
    deleteLine() {
        const cursor = this.editor.getCursor();
        const lineCount = this.editor.lineCount();
        
        if (lineCount === 1) {
            this.editor.setValue('');
        } else if (cursor.line === lineCount - 1) {
            const prevLine = this.editor.getLine(cursor.line - 1);
            this.editor.replaceRange('', { line: cursor.line - 1, ch: prevLine.length }, { line: cursor.line, ch: this.editor.getLine(cursor.line).length });
        } else {
            this.editor.replaceRange('', { line: cursor.line, ch: 0 }, { line: cursor.line + 1, ch: 0 });
        }
    }
    
    // Move line up or down
    moveLine(direction) {
        const cursor = this.editor.getCursor();
        const line = cursor.line;
        const targetLine = line + direction;
        
        if (targetLine < 0 || targetLine >= this.editor.lineCount()) return;
        
        const currentContent = this.editor.getLine(line);
        const targetContent = this.editor.getLine(targetLine);
        
        this.editor.replaceRange(currentContent, { line: targetLine, ch: 0 }, { line: targetLine, ch: targetContent.length });
        this.editor.replaceRange(targetContent, { line: line, ch: 0 }, { line: line, ch: currentContent.length });
        
        this.editor.setCursor({ line: targetLine, ch: cursor.ch });
    }
    
    // Highlight current scope
    highlightScope() {
        // Clear previous highlights
        this.editor.getAllMarks().filter(m => m.className === 'cm-scope-highlight').forEach(m => m.clear());
        
        const cursor = this.editor.getCursor();
        const line = cursor.line;
        
        // Find matching braces
        let braceCount = 0;
        let startLine = -1;
        let endLine = -1;
        
        // Search backwards for opening brace
        for (let i = line; i >= 0; i--) {
            const content = this.editor.getLine(i);
            for (let j = content.length - 1; j >= 0; j--) {
                if (content[j] === '}') braceCount++;
                if (content[j] === '{') {
                    if (braceCount === 0) {
                        startLine = i;
                        break;
                    }
                    braceCount--;
                }
            }
            if (startLine !== -1) break;
        }
        
        if (startLine === -1) return;
        
        // Search forwards for closing brace
        braceCount = 1;
        for (let i = startLine; i < this.editor.lineCount(); i++) {
            const content = this.editor.getLine(i);
            const startJ = i === startLine ? content.indexOf('{') + 1 : 0;
            
            for (let j = startJ; j < content.length; j++) {
                if (content[j] === '{') braceCount++;
                if (content[j] === '}') {
                    braceCount--;
                    if (braceCount === 0) {
                        endLine = i;
                        break;
                    }
                }
            }
            if (endLine !== -1) break;
        }
        
        if (endLine === -1 || startLine === endLine) return;
        
        // Apply subtle background highlight to scope lines
        for (let i = startLine; i <= endLine; i++) {
            this.editor.markText(
                { line: i, ch: 0 },
                { line: i, ch: this.editor.getLine(i).length },
                { className: 'cm-scope-highlight' }
            );
        }
    }
    
    // Setup indent guides
    setupIndentGuides() {
        // Add CSS for indent guides
        const style = document.createElement('style');
        style.textContent = `
            .CodeMirror-line {
                position: relative;
            }
            .cm-indent-guide {
                position: absolute;
                border-left: 1px solid rgba(255, 255, 255, 0.08);
                height: 100%;
                top: 0;
            }
            .cm-scope-highlight {
                background: rgba(88, 166, 255, 0.04) !important;
            }
            .cm-color-preview {
                display: inline-block;
                width: 10px;
                height: 10px;
                border-radius: 2px;
                margin-right: 2px;
                vertical-align: middle;
                border: 1px solid rgba(255,255,255,0.3);
            }
        `;
        document.head.appendChild(style);
        
        // Render indent guides on update
        this.editor.on('renderLine', (cm, line, element) => {
            const text = line.text;
            const tabSize = cm.getOption('tabSize');
            let indent = 0;
            
            for (let i = 0; i < text.length; i++) {
                if (text[i] === '\t') {
                    indent += tabSize;
                } else if (text[i] === ' ') {
                    indent++;
                } else {
                    break;
                }
            }
            
            // Add indent guides
            const guides = document.createElement('span');
            guides.className = 'cm-indent-guides-container';
            
            for (let i = tabSize; i < indent; i += tabSize) {
                const guide = document.createElement('span');
                guide.className = 'cm-indent-guide';
                guide.style.left = `${i * cm.defaultCharWidth()}px`;
                guides.appendChild(guide);
            }
            
            if (guides.children.length > 0) {
                element.insertBefore(guides, element.firstChild);
            }
        });
    }
    
    // Update color previews for ^RRGGBB patterns
    updateColorPreviews() {
        // This will be called on editor change to show color previews
        // Implementation: mark color codes with colored boxes
        // Clear existing color marks
        this.editor.getAllMarks().filter(m => m.className === 'cm-color-mark').forEach(m => m.clear());
        
        const code = this.editor.getValue();
        const colorPattern = /\^([0-9A-Fa-f]{6})/g;
        let match;
        
        while ((match = colorPattern.exec(code)) !== null) {
            const pos = this.editor.posFromIndex(match.index);
            const color = match[1];
            
            // Create color preview widget
            const widget = document.createElement('span');
            widget.className = 'cm-color-preview';
            widget.style.backgroundColor = '#' + color;
            widget.title = '#' + color;
            
            this.editor.markText(
                pos,
                { line: pos.line, ch: pos.ch + 7 },
                { 
                    className: 'cm-color-mark',
                    css: `border-bottom: 2px solid #${color};`
                }
            );
        }
    }
    
    // Setup Sticky Scroll - Keep scope headers visible when scrolling
    setupStickyScroll() {
        // Create sticky scroll container
        const editorWrapper = document.querySelector('.editor-wrapper');
        const stickyContainer = document.createElement('div');
        stickyContainer.id = 'sticky-scroll';
        stickyContainer.className = 'sticky-scroll';
        editorWrapper.insertBefore(stickyContainer, editorWrapper.firstChild);
        
        // Track scroll and update sticky headers
        this.editor.on('scroll', () => this.updateStickyScroll());
        this.editor.on('change', () => this.updateStickyScroll());
    }
    
    updateStickyScroll() {
        const stickyContainer = document.getElementById('sticky-scroll');
        if (!stickyContainer) return;
        
        const scrollInfo = this.editor.getScrollInfo();
        const topLine = this.editor.lineAtHeight(scrollInfo.top, 'local');
        
        // Find containing scopes for top line
        const scopes = this.findContainingScopes(topLine);
        
        // Clear and rebuild sticky headers
        stickyContainer.innerHTML = '';
        
        if (scopes.length === 0) {
            stickyContainer.style.display = 'none';
            return;
        }
        
        stickyContainer.style.display = 'block';
        
        // Calculate height needed for sticky headers
        const lineHeight = this.editor.defaultTextHeight();
        const headerCount = Math.min(scopes.length, 3);
        const stickyHeight = headerCount * (lineHeight + 4); // 4px for padding
        
        // Position sticky scroll to not overlap with visible lines
        // Check if any of the scope lines are visible in the viewport
        let shouldHide = false;
        scopes.slice(0, 3).forEach(scope => {
            const scopeLineTop = this.editor.heightAtLine(scope.line, 'local');
            const visibleTop = scrollInfo.top;
            const visibleBottom = scrollInfo.top + scrollInfo.clientHeight;
            
            // If the scope line is visible in viewport, hide sticky for that scope
            if (scopeLineTop >= visibleTop && scopeLineTop < visibleTop + stickyHeight) {
                shouldHide = true;
            }
        });
        
        if (shouldHide) {
            stickyContainer.style.display = 'none';
            return;
        }
        
        scopes.slice(0, 3).forEach((scope, index) => { // Max 3 levels
            const header = document.createElement('div');
            header.className = 'sticky-scroll-line';
            header.style.paddingLeft = (scope.indent * 8) + 'px';
            header.textContent = scope.text.trim();
            header.dataset.line = scope.line;
            header.addEventListener('click', () => {
                this.editor.setCursor({ line: scope.line, ch: 0 });
                this.editor.scrollIntoView({ line: scope.line, ch: 0 }, 100);
            });
            stickyContainer.appendChild(header);
        });
    }
    
    findContainingScopes(lineNum) {
        const scopes = [];
        const lines = this.editor.getValue().split('\n');
        
        // Track open braces to find containing blocks
        let braceStack = [];
        
        for (let i = 0; i <= lineNum && i < lines.length; i++) {
            const line = lines[i];
            const trimmed = line.trim();
            const indent = line.match(/^(\t*)/)[1].length;
            
            // Check for scope-starting patterns
            if (/^(function|if|else|while|for|switch|do|OnInit:|On[A-Za-z]+:|\w+:)/.test(trimmed) ||
                /\{[\s]*$/.test(trimmed)) {
                
                // Count braces
                const openBraces = (line.match(/\{/g) || []).length;
                const closeBraces = (line.match(/\}/g) || []).length;
                
                if (openBraces > closeBraces) {
                    braceStack.push({ line: i, text: trimmed, indent });
                }
            }
            
            // Handle closing braces
            const closingBraces = (line.match(/\}/g) || []).length - (line.match(/\{/g) || []).length;
            for (let j = 0; j < closingBraces && braceStack.length > 0; j++) {
                braceStack.pop();
            }
        }
        
        return braceStack;
    }
    
    // Setup Selection Highlighting - Highlight all occurrences of selected text
    setupSelectionHighlight() {
        this.selectionMarks = [];
        
        this.editor.on('cursorActivity', () => {
            // Clear previous marks
            this.selectionMarks.forEach(mark => mark.clear());
            this.selectionMarks = [];
            
            const selection = this.editor.getSelection();
            if (!selection || selection.length < 2 || selection.includes('\n')) {
                return;
            }
            
            // Find all occurrences
            const code = this.editor.getValue();
            const escapedSelection = selection.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const pattern = new RegExp(`\\b${escapedSelection}\\b`, 'g');
            
            let match;
            while ((match = pattern.exec(code)) !== null) {
                const pos = this.editor.posFromIndex(match.index);
                const endPos = this.editor.posFromIndex(match.index + selection.length);
                
                // Don't highlight the actual selection
                const cursor = this.editor.getCursor();
                if (pos.line === cursor.line && pos.ch === cursor.ch - selection.length) {
                    continue;
                }
                
                const mark = this.editor.markText(pos, endPos, {
                    className: 'cm-selection-match'
                });
                this.selectionMarks.push(mark);
            }
        });
    }
    
    // Setup Bracket Pair Colorization
    setupBracketColorization() {
        const bracketColors = [
            '#FFD700', // Gold
            '#DA70D6', // Orchid
            '#00CED1', // DarkTurquoise
            '#FF6347', // Tomato
            '#32CD32', // LimeGreen
            '#FF69B4'  // HotPink
        ];
        
        this.bracketMarks = [];
        
        // Add styles
        const style = document.createElement('style');
        bracketColors.forEach((color, i) => {
            style.textContent += `.cm-bracket-${i} { color: ${color} !important; font-weight: bold; }\n`;
        });
        document.head.appendChild(style);
        
        // Update bracket colors on change
        this.editor.on('change', () => this.updateBracketColors(bracketColors));
        this.updateBracketColors(bracketColors);
    }
    
    updateBracketColors(colors) {
        // Clear existing marks
        this.bracketMarks.forEach(mark => mark.clear());
        this.bracketMarks = [];
        
        const code = this.editor.getValue();
        let depth = 0;
        
        for (let i = 0; i < code.length; i++) {
            const char = code[i];
            
            if (char === '{' || char === '(' || char === '[') {
                const pos = this.editor.posFromIndex(i);
                const colorIndex = depth % colors.length;
                const mark = this.editor.markText(
                    pos,
                    { line: pos.line, ch: pos.ch + 1 },
                    { className: `cm-bracket-${colorIndex}` }
                );
                this.bracketMarks.push(mark);
                depth++;
            } else if (char === '}' || char === ')' || char === ']') {
                depth = Math.max(0, depth - 1);
                const pos = this.editor.posFromIndex(i);
                const colorIndex = depth % colors.length;
                const mark = this.editor.markText(
                    pos,
                    { line: pos.line, ch: pos.ch + 1 },
                    { className: `cm-bracket-${colorIndex}` }
                );
                this.bracketMarks.push(mark);
            }
        }
    }
    
    // Update minimap with highlights for errors and search results
    updateMinimapHighlights() {
        const canvas = document.getElementById('minimap-canvas');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        const lineCount = this.editor.lineCount();
        const lineHeight = canvas.height / lineCount;
        
        // Draw error highlights
        if (this.lintErrors && this.lintErrors.length > 0) {
            ctx.fillStyle = 'rgba(255, 85, 85, 0.8)';
            this.lintErrors.forEach(error => {
                const y = error.line * lineHeight;
                ctx.fillRect(canvas.width - 4, y, 4, Math.max(lineHeight, 2));
            });
        }
        
        // Draw search result highlights
        if (this.searchResults && this.searchResults.length > 0) {
            ctx.fillStyle = 'rgba(255, 200, 50, 0.8)';
            this.searchResults.forEach(result => {
                const y = result.line * lineHeight;
                ctx.fillRect(canvas.width - 8, y, 4, Math.max(lineHeight, 2));
            });
        }
        
        // Draw breakpoint highlights
        if (this.breakpoints && this.breakpoints.size > 0) {
            ctx.fillStyle = 'rgba(255, 100, 100, 1)';
            this.breakpoints.forEach(line => {
                const y = line * lineHeight;
                ctx.beginPath();
                ctx.arc(canvas.width - 10, y + lineHeight/2, 3, 0, Math.PI * 2);
                ctx.fill();
            });
        }
    }
    
    setupMinimap() {
        const minimap = document.getElementById('code-minimap');
        const canvas = document.getElementById('minimap-canvas');
        const viewport = document.getElementById('minimap-viewport');
        
        if (!minimap || !canvas || !viewport) return;
        
        const ctx = canvas.getContext('2d');
        const lineHeight = 2;
        const charWidth = 0.6;
        
        // Get colors based on theme
        const getMinimapColors = () => {
            const isLight = document.documentElement.getAttribute('data-theme') === 'light';
            return isLight ? {
                keyword: '#d73a49',
                string: '#032f62',
                number: '#005cc5',
                comment: '#6a737d',
                default: '#24292f',
                background: '#f6f8fa'
            } : {
                keyword: '#ff79c6',
                string: '#f1fa8c',
                number: '#bd93f9',
                comment: '#6272a4',
                default: '#f8f8f2',
                background: '#1e2127'
            };
        };
        
        // Calcula a escala do minimap baseado no tamanho visível
        const getMinimapScale = () => {
            const totalLines = this.editor.lineCount();
            const minimapHeight = minimap.clientHeight;
            const contentHeight = totalLines * lineHeight;
            
            // Se o conteúdo cabe no minimap, escala 1:1
            if (contentHeight <= minimapHeight) {
                return 1;
            }
            // Senão, comprime para caber
            return minimapHeight / contentHeight;
        };
        
        // Atualiza o minimap
        const updateMinimap = () => {
            const colors = getMinimapColors();
            const code = this.editor.getValue();
            const lines = code.split('\n');
            const scale = getMinimapScale();
            
            // Ajusta o tamanho do canvas para o tamanho do container
            canvas.width = minimap.clientWidth * 2;
            canvas.height = minimap.clientHeight * 2;
            canvas.style.width = minimap.clientWidth + 'px';
            canvas.style.height = minimap.clientHeight + 'px';
            
            // Limpa o canvas
            ctx.fillStyle = colors.background;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            
            // Desenha cada linha
            lines.forEach((line, i) => {
                const y = i * lineHeight * scale * 2;
                
                // Detecta tipo de conteúdo simplificado
                const trimmed = line.trim();
                let color = colors.default;
                
                if (trimmed.startsWith('//')) {
                    color = colors.comment;
                } else if (trimmed.match(/^(if|else|while|for|switch|case|function|return|mes|next|close|end)/)) {
                    color = colors.keyword;
                } else if (trimmed.includes('"')) {
                    color = colors.string;
                }
                
                ctx.fillStyle = color;
                
                // Desenha representação simplificada da linha
                const indent = line.search(/\S|$/);
                const displayWidth = Math.min((line.length - indent) * charWidth * 2, canvas.width - indent * charWidth);
                if (displayWidth > 0) {
                    ctx.fillRect(indent * charWidth * 2, y, displayWidth, Math.max(lineHeight * scale * 2 - 1, 1));
                }
            });
            
            // Atualiza o viewport
            updateViewport();
        };
        
        // Atualiza a posição do viewport
        const updateViewport = () => {
            const scrollInfo = this.editor.getScrollInfo();
            const totalLines = this.editor.lineCount();
            const visibleLines = Math.floor(scrollInfo.clientHeight / this.editor.defaultTextHeight());
            const firstVisibleLine = Math.floor(scrollInfo.top / this.editor.defaultTextHeight());
            const scale = getMinimapScale();
            
            const viewportTop = firstVisibleLine * lineHeight * scale;
            const viewportHeight = visibleLines * lineHeight * scale;
            
            viewport.style.top = Math.max(0, viewportTop) + 'px';
            viewport.style.height = Math.max(viewportHeight, 20) + 'px';
        };
        
        // Navega para posição baseada no clique
        const navigateToPosition = (clientY) => {
            const rect = minimap.getBoundingClientRect();
            const mouseY = clientY - rect.top;
            const scale = getMinimapScale();
            const totalLines = this.editor.lineCount();
            
            // Calcula a linha alvo baseado na posição do mouse
            const targetLine = Math.floor(mouseY / (lineHeight * scale));
            const clampedLine = Math.max(0, Math.min(targetLine, totalLines - 1));
            
            // Centraliza a visualização na linha
            const visibleLines = Math.floor(this.editor.getScrollInfo().clientHeight / this.editor.defaultTextHeight());
            const scrollToLine = Math.max(0, clampedLine - Math.floor(visibleLines / 2));
            
            this.editor.scrollTo(null, scrollToLine * this.editor.defaultTextHeight());
        };
        
        // Drag state
        let isDragging = false;
        let dragStartY = 0;
        let dragStartScroll = 0;
        
        // Mousedown no minimap inteiro
        minimap.addEventListener('mousedown', (e) => {
            if (e.target === viewport) {
                // Drag do viewport
                isDragging = true;
                dragStartY = e.clientY;
                dragStartScroll = this.editor.getScrollInfo().top;
                viewport.classList.add('dragging');
            } else {
                // Clique direto no minimap
                navigateToPosition(e.clientY);
            }
            e.preventDefault();
        });
        
        // Mousemove global para drag
        document.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            
            const scale = getMinimapScale();
            const deltaY = e.clientY - dragStartY;
            const scrollDelta = deltaY / scale / lineHeight * this.editor.defaultTextHeight();
            
            this.editor.scrollTo(null, dragStartScroll + scrollDelta);
        });
        
        // Mouseup global para terminar drag
        document.addEventListener('mouseup', () => {
            if (isDragging) {
                isDragging = false;
                viewport.classList.remove('dragging');
            }
        });
        
        // Atualiza minimap quando o código muda
        this.editor.on('change', () => {
            requestAnimationFrame(() => {
                updateMinimap();
                this.updateMinimapHighlights();
            });
        });
        
        // Atualiza viewport quando rola
        this.editor.on('scroll', () => {
            requestAnimationFrame(updateViewport);
        });
        
        // Atualiza quando redimensiona
        window.addEventListener('resize', () => {
            requestAnimationFrame(() => {
                updateMinimap();
                this.updateMinimapHighlights();
            });
        });
        
        // Store reference to updateMinimap for external calls
        this.refreshMinimap = () => {
            updateMinimap();
            this.updateMinimapHighlights();
        };
        
        // Atualização inicial
        setTimeout(() => {
            this.refreshMinimap();
        }, 100);
    }
    
    setupEventListeners() {
        // Setup IDE Menu
        this.setupMenuListeners();
        
        // File operations (hidden inputs)
        document.getElementById('file-input').addEventListener('change', (e) => this.handleFileSelect(e));
        document.getElementById('folder-input').addEventListener('change', (e) => this.handleFolderSelect(e));
        
        // Folder operations
        document.getElementById('file-search').addEventListener('input', (e) => this.filterFileTree(e.target.value));
        document.getElementById('btn-expand-all').addEventListener('click', () => this.expandAllFolders());
        document.getElementById('btn-collapse-all').addEventListener('click', () => this.collapseAllFolders());
        document.getElementById('btn-close-sidebar').addEventListener('click', () => this.toggleSidebar());
        
        // Tab operations
        document.getElementById('btn-new-tab').addEventListener('click', () => this.createNewTab());
        
        // Execution controls
        document.getElementById('btn-run').addEventListener('click', () => this.run());
        document.getElementById('btn-pause').addEventListener('click', () => this.pause());
        document.getElementById('btn-step').addEventListener('click', () => this.step());
        document.getElementById('btn-reset').addEventListener('click', () => this.reset());
        
        // AI Assistant button
        const aiBtn = document.getElementById('btn-ai-assistant');
        if (aiBtn) {
            aiBtn.addEventListener('click', () => {
                if (this.aiAssistant) {
                    this.aiAssistant.toggleSidebar();
                }
            });
        }
        
        // Clear buttons
        document.getElementById('btn-clear-dialog').addEventListener('click', () => this.clearDialog());
        document.getElementById('btn-clear-log').addEventListener('click', () => this.clearLog());
        
        // Variable filter
        document.getElementById('var-scope-filter').addEventListener('change', (e) => {
            this.updateVariablesDisplay(e.target.value);
        });
        
        // Input submit
        document.getElementById('input-submit').addEventListener('click', () => this.submitInput());
        document.getElementById('input-field').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.submitInput();
        });
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 'o') {
                e.preventDefault();
                this.openFile();
            }
            if (e.key === 'Escape') {
                this.closeCommandsModal();
                this.closeAllMenus();
            }
            if (e.ctrlKey && e.key === 'n') {
                e.preventDefault();
                this.createNewTab();
            }
            if (e.ctrlKey && e.key === 'w') {
                e.preventDefault();
                this.closeTab(this.activeTabId);
            }
            if (e.ctrlKey && e.key === 'g') {
                e.preventDefault();
                this.goToLine();
            }
            if (e.ctrlKey && e.key === 'b') {
                e.preventDefault();
                this.toggleSidebar();
            }
            if (e.ctrlKey && e.shiftKey && e.key === 'A') {
                e.preventDefault();
                if (this.aiAssistant) {
                    this.aiAssistant.toggleSidebar();
                }
            }
            if (e.key === 'F9') {
                e.preventDefault();
                this.toggleBreakpointAtCursor();
            }
        });
        
        // Commands modal
        document.getElementById('btn-close-modal').addEventListener('click', () => this.closeCommandsModal());
        document.getElementById('commands-search').addEventListener('input', (e) => this.filterCommands(e.target.value));
        
        // NPC selector modal
        document.getElementById('btn-close-npc-modal').addEventListener('click', () => this.closeNPCSelector());
        
        // Shop modal
        document.getElementById('btn-close-shop-modal').addEventListener('click', () => this.closeShopModal());
        
        // Flow analysis modal
        document.getElementById('btn-close-flow-modal').addEventListener('click', () => this.closeFlowModal());
        
        // Player config modal
        document.getElementById('btn-close-player-modal').addEventListener('click', () => this.closePlayerModal());
        document.getElementById('btn-apply-player-config').addEventListener('click', () => this.applyPlayerConfig());
        document.getElementById('btn-reset-player-config').addEventListener('click', () => this.resetPlayerConfig());
        document.getElementById('btn-add-inv-item').addEventListener('click', () => this.addInventoryItem());
        
        // Translation wizard modal
        document.getElementById('btn-close-translation-modal').addEventListener('click', () => this.closeTranslationWizard());
        document.getElementById('btn-extract-texts').addEventListener('click', () => this.extractTextsForTranslation());
        document.getElementById('btn-apply-translations').addEventListener('click', () => this.applyTranslationsToCode());
        
        // Close modals on overlay click
        document.querySelectorAll('.modal-overlay').forEach(overlay => {
            overlay.addEventListener('click', (e) => {
                const modal = e.target.closest('.modal');
                if (modal) modal.style.display = 'none';
            });
        });
        
        // Add variable
        document.getElementById('btn-add-var').addEventListener('click', () => this.showAddVarForm());
        document.getElementById('btn-cancel-var').addEventListener('click', () => this.hideAddVarForm());
        document.getElementById('btn-set-var').addEventListener('click', () => this.addVariable());
        document.getElementById('var-name-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addVariable();
        });
        document.getElementById('var-value-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addVariable();
        });
        
        // Setup collapsible panels
        this.setupCollapsiblePanels();
        
        // Refresh structure button
        const refreshBtn = document.getElementById('btn-refresh-structure');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', () => this.updateFileStructure());
        }
    }
    
    setupDragAndDrop() {
        const dropZone = document.querySelector('.panel-editor');
        const editorWrapper = this.editor.getWrapperElement();
        
        // Create drop overlay
        const dropOverlay = document.createElement('div');
        dropOverlay.className = 'drop-overlay';
        dropOverlay.innerHTML = `
            <div class="drop-message">
                <i data-lucide="upload-cloud" class="drop-icon"></i>
                <p>Solte para carregar arquivo ou pasta</p>
            </div>
        `;
        dropZone.appendChild(dropOverlay);
        
        // Initialize icons
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
        
        // Prevent default drag behaviors
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            dropZone.addEventListener(eventName, (e) => {
                e.preventDefault();
                e.stopPropagation();
            }, false);
        });
        
        // Highlight drop zone when dragging over
        ['dragenter', 'dragover'].forEach(eventName => {
            dropZone.addEventListener(eventName, () => {
                editorWrapper.classList.add('drag-over');
                dropOverlay.classList.add('active');
                // Don't hide welcome screen - overlay appears on top
            }, false);
        });
        
        ['dragleave', 'drop'].forEach(eventName => {
            dropZone.addEventListener(eventName, () => {
                editorWrapper.classList.remove('drag-over');
                dropOverlay.classList.remove('active');
            }, false);
        });
        
        // Handle dropped files and folders
        dropZone.addEventListener('drop', async (e) => {
            const dt = e.dataTransfer;
            const items = dt.items;
            
            if (!items || items.length === 0) return;
            
            // Check if any items are folders
            for (let i = 0; i < items.length; i++) {
                const item = items[i];
                
                if (item.kind === 'file') {
                    const entry = item.webkitGetAsEntry();
                    
                    if (entry) {
                        if (entry.isDirectory) {
                            // Process folder
                            await this.processDroppedFolder(entry);
                        } else {
                            // Process file
                            const file = item.getAsFile();
                            if (file) {
                                await this.processDroppedFile(file);
                            }
                        }
                    }
                }
            }
            
            // Fallback for simple file drop (no DataTransferItemList support)
            if (!items && dt.files.length > 0) {
                for (let i = 0; i < dt.files.length; i++) {
                    await this.processDroppedFile(dt.files[i]);
                }
            }
        }, false);
    }
    
    async processDroppedFile(file) {
        // Only accept text files
        if (file.type && !file.type.startsWith('text/') && 
            !file.name.endsWith('.txt') && 
            !file.name.endsWith('.script') && 
            !file.name.endsWith('.npc')) {
            return;
        }
        
        try {
            const content = await file.text();
            
            // Create new tab with file content using tabIdCounter
            const tabId = this.tabIdCounter++;
            this.tabs.push({
                id: tabId,
                name: file.name,
                content: content,
                modified: false,
                pinned: false
            });
            
            this.switchToTab(tabId);
            this.addLogEntry({ 
                type: 'info', 
                message: `Arquivo "${file.name}" carregado com sucesso` 
            });
        } catch (error) {
            this.addLogEntry({ 
                type: 'error', 
                message: `Erro ao carregar arquivo "${file.name}": ${error.message}` 
            });
        }
    }
    
    async processDroppedFolder(directoryEntry) {
        // Load folder like opening a folder
        try {
            const files = await this.readDirectory(directoryEntry);
            
            this.loadedFiles = files;
            this.fileTree = this.buildFileTree(files);
            this.renderFileTree();
            this.showSidebar();
            
            this.addLogEntry({ 
                type: 'info', 
                message: `Pasta "${directoryEntry.name}" carregada com ${files.size} arquivo(s)` 
            });
        } catch (error) {
            this.addLogEntry({ 
                type: 'error', 
                message: `Erro ao carregar pasta "${directoryEntry.name}": ${error.message}` 
            });
        }
    }
    
    async readDirectory(directoryEntry) {
        const files = new Map();
        
        const readEntriesPromise = (directoryReader) => {
            return new Promise((resolve, reject) => {
                directoryReader.readEntries(resolve, reject);
            });
        };
        
        const readEntryAsFile = (fileEntry) => {
            return new Promise((resolve, reject) => {
                fileEntry.file(resolve, reject);
            });
        };
        
        const traverseDirectory = async (entry, path = '') => {
            const fullPath = path ? `${path}/${entry.name}` : entry.name;
            
            if (entry.isFile) {
                // Only accept text-like files
                if (entry.name.endsWith('.txt') || 
                    entry.name.endsWith('.npc') || 
                    entry.name.endsWith('.script')) {
                    const file = await readEntryAsFile(entry);
                    files.set(fullPath, file);
                }
            } else if (entry.isDirectory) {
                const dirReader = entry.createReader();
                let entries = [];
                let readEntries = await readEntriesPromise(dirReader);
                
                while (readEntries.length > 0) {
                    entries = entries.concat(readEntries);
                    readEntries = await readEntriesPromise(dirReader);
                }
                
                for (const subEntry of entries) {
                    await traverseDirectory(subEntry, fullPath);
                }
            }
        };
        
        await traverseDirectory(directoryEntry);
        return files;
    }
    
    buildFileTree(filesMap) {
        const tree = [];
        const folderMap = new Map();
        
        // Sort paths
        const paths = Array.from(filesMap.keys()).sort();
        
        paths.forEach(path => {
            const parts = path.split('/');
            const fileName = parts.pop();
            const folderPath = parts.join('/');
            
            // Get or create folder structure
            let currentLevel = tree;
            let currentPath = '';
            
            parts.forEach(part => {
                currentPath = currentPath ? `${currentPath}/${part}` : part;
                
                if (!folderMap.has(currentPath)) {
                    const folder = {
                        name: part,
                        type: 'folder',
                        children: [],
                        expanded: true
                    };
                    currentLevel.push(folder);
                    folderMap.set(currentPath, folder);
                }
                
                currentLevel = folderMap.get(currentPath).children;
            });
            
            // Add file
            currentLevel.push({
                name: fileName,
                type: 'file',
                path: path
            });
        });
        
        return tree;
    }
    
    setupMenuListeners() {
        // Welcome screen buttons
        const welcomeNewFile = document.getElementById('welcome-new-file');
        const welcomeOpenFile = document.getElementById('welcome-open-file');
        const welcomeOpenFolder = document.getElementById('welcome-open-folder');
        
        if (welcomeNewFile) {
            welcomeNewFile.addEventListener('click', () => {
                this.createNewTab();
            });
        }
        if (welcomeOpenFile) {
            welcomeOpenFile.addEventListener('click', () => {
                this.openFile();
            });
        }
        if (welcomeOpenFolder) {
            welcomeOpenFolder.addEventListener('click', () => {
                this.openFolder();
            });
        }
        
        // Close menus when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.menu-item')) {
                this.closeAllMenus();
            }
        });
        
        // File menu
        this.addMenuListener('menu-new-file', () => this.createNewTab());
        this.addMenuListener('menu-open-file', () => this.openFile());
        this.addMenuListener('menu-open-folder', () => this.openFolder());
        this.addMenuListener('menu-save', () => this.saveFile());
        this.addMenuListener('menu-save-as', () => this.saveFile(true));
        this.addMenuListener('menu-close-tab', () => this.closeTab(this.activeTabId));
        
        // Edit menu
        this.addMenuListener('menu-undo', () => this.editor.undo());
        this.addMenuListener('menu-redo', () => this.editor.redo());
        this.addMenuListener('menu-cut', () => document.execCommand('cut'));
        this.addMenuListener('menu-copy', () => document.execCommand('copy'));
        this.addMenuListener('menu-paste', () => document.execCommand('paste'));
        this.addMenuListener('menu-find', () => this.editor.execCommand('find'));
        this.addMenuListener('menu-replace', () => this.editor.execCommand('replace'));
        this.addMenuListener('menu-format', () => this.formatCode());
        this.addMenuListener('menu-toggle-comment', () => this.toggleLineComment());
        
        // Selection menu
        this.addMenuListener('menu-select-all', () => this.editor.execCommand('selectAll'));
        this.addMenuListener('menu-select-line', () => this.selectLine());
        this.addMenuListener('menu-duplicate-line', () => this.duplicateLine());
        this.addMenuListener('menu-move-line-up', () => this.moveLine(-1));
        this.addMenuListener('menu-move-line-down', () => this.moveLine(1));
        
        // View menu
        this.addMenuListener('menu-toggle-sidebar', () => this.toggleSidebar());
        this.addMenuListener('menu-toggle-minimap', () => this.toggleMinimap());
        this.addMenuListener('menu-toggle-whitespace', () => this.toggleWhitespace());
        this.addMenuListener('menu-zoom-in', () => this.zoomEditor(1));
        this.addMenuListener('menu-zoom-out', () => this.zoomEditor(-1));
        this.addMenuListener('menu-zoom-reset', () => this.zoomEditor(0));
        this.addMenuListener('menu-toggle-theme', () => this.toggleTheme());
        
        // Go menu
        this.addMenuListener('menu-goto-line', () => this.goToLine());
        this.addMenuListener('menu-goto-definition', () => this.goToDefinition(this.getWordAtCursor()));
        this.addMenuListener('menu-peek-definition', () => this.peekDefinition(this.getWordAtCursor()));
        this.addMenuListener('menu-find-references', () => this.findAllReferences(this.getWordAtCursor()));
        
        // Run menu
        this.addMenuListener('menu-run', () => this.run());
        this.addMenuListener('menu-pause', () => this.pause());
        this.addMenuListener('menu-step', () => this.step());
        this.addMenuListener('menu-stop', () => this.reset());
        this.addMenuListener('menu-toggle-breakpoint', () => this.toggleBreakpointAtCursor());
        this.addMenuListener('menu-clear-breakpoints', () => this.clearAllBreakpoints());
        
        // Tools menu
        this.addMenuListener('menu-shop-generator', () => this.showShopGenerator());
        this.addMenuListener('menu-dead-code', () => this.detectDeadCode());
        this.addMenuListener('menu-translation-wizard', () => this.showTranslationWizard());
        this.addMenuListener('menu-flow-analysis', () => this.showFlowAnalysis());
        this.addMenuListener('menu-snippet-editor', () => this.showSnippetEditor());
        this.addMenuListener('menu-player-config', () => this.showPlayerConfig());
        this.addMenuListener('menu-commands-reference', () => this.showCommandsModal());
        
        // Help menu
        this.addMenuListener('menu-keyboard-shortcuts', () => this.showKeyboardShortcuts());
        this.addMenuListener('menu-documentation', () => window.open('https://rathena.org/wiki', '_blank'));
        this.addMenuListener('menu-settings', () => this.showSettings());
        this.addMenuListener('menu-about', () => this.showAbout());
    }
    
    addMenuListener(id, callback) {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener('click', () => {
                callback();
                this.closeAllMenus();
            });
        }
    }
    
    closeAllMenus() {
        document.querySelectorAll('.menu-dropdown').forEach(menu => {
            menu.style.display = '';
        });
    }
    
    toggleSidebar() {
        const sidebar = document.querySelector('.sidebar');
        const resizeHandle = document.getElementById('sidebar-resize-handle');
        
        if (sidebar.classList.contains('collapsed')) {
            sidebar.classList.remove('collapsed');
            if (resizeHandle) resizeHandle.style.display = '';
        } else {
            sidebar.classList.add('collapsed');
            if (resizeHandle) resizeHandle.style.display = 'none';
        }
    }
    
    toggleMinimap() {
        const minimap = document.getElementById('code-minimap');
        if (minimap) {
            minimap.style.display = minimap.style.display === 'none' ? '' : 'none';
        }
    }
    
    toggleWhitespace() {
        this.showWhitespace = !this.showWhitespace;
        if (this.showWhitespace) {
            this.editor.setOption('specialChars', /[ \t]/g);
            this.editor.setOption('specialCharPlaceholder', (char) => {
                const span = document.createElement('span');
                span.className = 'cm-whitespace';
                span.textContent = char === ' ' ? '·' : '→';
                return span;
            });
        } else {
            this.editor.setOption('specialChars', /[\u0000-\u001f\u007f-\u009f\u00ad\u061c\u200b-\u200c\u200e\u200f\u2028\u2029\ufeff\ufff9-\ufffc]/);
        }
        this.editor.refresh();
    }
    
    zoomEditor(direction) {
        if (!this.editorFontSize) this.editorFontSize = 14;
        if (direction === 0) {
            this.editorFontSize = 14;
        } else {
            this.editorFontSize += direction * 2;
            this.editorFontSize = Math.max(8, Math.min(32, this.editorFontSize));
        }
        document.querySelector('.CodeMirror').style.fontSize = this.editorFontSize + 'px';
        this.editor.refresh();
    }
    
    goToLine() {
        Swal.fire({
            title: 'Ir para Linha',
            input: 'number',
            inputLabel: 'Número da linha:',
            inputAttributes: { min: 1, max: this.editor.lineCount() },
            showCancelButton: true,
            confirmButtonText: 'Ir',
            cancelButtonText: 'Cancelar',
            background: '#161b22',
            color: '#e6edf3'
        }).then(result => {
            if (result.isConfirmed && result.value) {
                const line = parseInt(result.value) - 1;
                this.editor.setCursor({ line, ch: 0 });
                this.editor.scrollIntoView({ line, ch: 0 }, 100);
                this.editor.focus();
            }
        });
    }
    
    selectLine() {
        const cursor = this.editor.getCursor();
        const line = cursor.line;
        this.editor.setSelection(
            { line, ch: 0 },
            { line: line + 1, ch: 0 }
        );
    }
    
    toggleBreakpointAtCursor() {
        const cursor = this.editor.getCursor();
        const line = cursor.line;
        
        if (this.breakpoints.has(line)) {
            this.breakpoints.delete(line);
        } else {
            this.breakpoints.add(line);
        }
        
        this.renderBreakpoints();
        this.updateMinimap();
    }
    
    renderBreakpoints() {
        // Clear all breakpoint markers
        this.editor.clearGutter('CodeMirror-linenumbers');
        
        // Add breakpoint markers
        this.breakpoints.forEach(line => {
            const marker = document.createElement('div');
            marker.style.color = '#ff6b6b';
            marker.style.fontSize = '16px';
            marker.innerHTML = 'ââ€”Â';
            marker.title = 'Breakpoint';
            this.editor.setGutterMarker(line, 'CodeMirror-linenumbers', marker);
        });
    }
    
    clearAllBreakpoints() {
        this.breakpoints.clear();
        this.editor.clearGutter('CodeMirror-linenumbers');
        this.renderBreakpoints();
    }
    
    showAbout() {
        Swal.fire({
            title: `⚡ ${i18n.t('about.title')}`,
            html: `
                <div style="text-align: center;">
                    <p>${i18n.t('about.description')}</p>
                    <p style="color: var(--text-muted); font-size: 12px;">
                        ${i18n.t('about.version')} 1.0.0<br>
                        ${i18n.t('about.developedFor')}
                    </p>
                </div>
            `,
            background: '#161b22',
            color: '#e6edf3',
            confirmButtonText: 'OK'
        });
    }
    
    showSettings() {
        const modal = document.getElementById('settings-modal');
        modal.style.display = 'flex';
        
        // Update translations
        this.updateI18nElements();
        
        // Load current settings
        this.loadSettings();
        
        // Setup event listeners
        this.setupSettingsListeners();
    }
    
    /**
     * Update all elements with data-i18n attributes
     */
    updateI18nElements() {
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            const translation = i18n.t(key);
            
            // Update text content or value depending on element type
            if (element.tagName === 'INPUT' && element.type === 'text') {
                element.placeholder = translation;
            } else if (element.tagName === 'OPTION') {
                element.textContent = translation;
            } else {
                element.textContent = translation;
            }
        });
    }
    
    /**
     * Apply translations to the entire interface
     */
    applyTranslations() {
        // Update all data-i18n elements
        this.updateI18nElements();
        
        // Refresh icons after updating text
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }
    
    loadSettings() {
        // Editor settings
        const fontSize = localStorage.getItem('editor-font-size') || '14';
        const lineHeight = localStorage.getItem('editor-line-height') || '1.6';
        const lineNumbers = localStorage.getItem('editor-line-numbers') !== 'false';
        const lineWrapping = localStorage.getItem('editor-line-wrapping') === 'true';
        const autoCloseBrackets = localStorage.getItem('editor-auto-close-brackets') !== 'false';
        const highlightActiveLine = localStorage.getItem('editor-highlight-active-line') !== 'false';
        const matchBrackets = localStorage.getItem('editor-match-brackets') !== 'false';
        
        document.getElementById('setting-font-size').value = fontSize;
        document.getElementById('setting-line-height').value = lineHeight;
        document.getElementById('setting-line-numbers').checked = lineNumbers;
        document.getElementById('setting-line-wrapping').checked = lineWrapping;
        document.getElementById('setting-auto-close-brackets').checked = autoCloseBrackets;
        document.getElementById('setting-highlight-active-line').checked = highlightActiveLine;
        document.getElementById('setting-match-brackets').checked = matchBrackets;
        
        // Snippet settings
        const showInlineDocs = localStorage.getItem('rathena-show-inline-docs') !== 'false';
        const docTimeout = localStorage.getItem('rathena-doc-timeout') || '8000';
        
        document.getElementById('setting-show-inline-docs').checked = showInlineDocs;
        document.getElementById('setting-doc-timeout').value = docTimeout;
        
        // IntelliSense settings
        const autoComplete = localStorage.getItem('editor-auto-complete') !== 'false';
        const parameterHints = localStorage.getItem('editor-parameter-hints') !== 'false';
        const autocompleteDelay = localStorage.getItem('editor-autocomplete-delay') || '300';
        
        document.getElementById('setting-auto-complete').checked = autoComplete;
        document.getElementById('setting-parameter-hints').checked = parameterHints;
        document.getElementById('setting-autocomplete-delay').value = autocompleteDelay;
        
        // Linter settings
        const enableLinter = localStorage.getItem('enable-linter') !== 'false';
        const lintOnType = localStorage.getItem('lint-on-type') !== 'false';
        const lintUnusedVars = localStorage.getItem('linter-unused-variables') !== 'false';
        const lintUndefinedVars = localStorage.getItem('linter-undefined-variables') !== 'false';
        
        document.getElementById('setting-enable-linter').checked = enableLinter;
        document.getElementById('setting-lint-on-type').checked = lintOnType;
        document.getElementById('setting-lint-unused-vars').checked = lintUnusedVars;
        document.getElementById('setting-lint-undefined-vars').checked = lintUndefinedVars;
        
        // Language
        const language = i18n.getLanguage();
        document.getElementById('setting-language').value = language;
        
        // Theme
        const theme = document.documentElement.getAttribute('data-theme') || 'dark';
        document.getElementById('setting-theme').value = theme;
        
        // AI Assistant settings
        const geminiApiKey = localStorage.getItem('gemini-api-key') || '';
        const geminiModel = localStorage.getItem('gemini-model') || 'gemini-2.5-flash';
        const aiAutoSuggest = localStorage.getItem('ai-auto-suggest') !== 'false';
        
        const geminiKeyInput = document.getElementById('gemini-api-key');
        const geminiModelSelect = document.getElementById('gemini-model');
        const aiAutoSuggestInput = document.getElementById('setting-ai-auto-suggest');
        
        if (geminiKeyInput) {
            geminiKeyInput.value = geminiApiKey;
        }
        
        if (geminiModelSelect) {
            geminiModelSelect.value = geminiModel;
        }
        
        if (aiAutoSuggestInput) {
            aiAutoSuggestInput.checked = aiAutoSuggest;
        }
    }
    
    setupSettingsListeners() {
        // Close button
        const closeBtn = document.getElementById('btn-close-settings');
        if (closeBtn && !closeBtn.dataset.listenerAdded) {
            closeBtn.addEventListener('click', () => {
                document.getElementById('settings-modal').style.display = 'none';
            });
            closeBtn.dataset.listenerAdded = 'true';
        }
        
        // Close on overlay click
        const overlay = document.querySelector('#settings-modal .modal-overlay');
        if (overlay && !overlay.dataset.listenerAdded) {
            overlay.addEventListener('click', () => {
                document.getElementById('settings-modal').style.display = 'none';
            });
            overlay.dataset.listenerAdded = 'true';
        }
        
        // Save button
        const saveBtn = document.getElementById('btn-save-settings');
        if (saveBtn && !saveBtn.dataset.listenerAdded) {
            saveBtn.addEventListener('click', () => this.saveSettings());
            saveBtn.dataset.listenerAdded = 'true';
        }
        
        // Reset button
        const resetBtn = document.getElementById('btn-reset-settings');
        if (resetBtn && !resetBtn.dataset.listenerAdded) {
            resetBtn.addEventListener('click', () => this.resetSettings());
            resetBtn.dataset.listenerAdded = 'true';
        }
        
        // Gemini tutorial button
        const geminiTutorialBtn = document.getElementById('gemini-tutorial-btn');
        if (geminiTutorialBtn && !geminiTutorialBtn.dataset.listenerAdded) {
            geminiTutorialBtn.addEventListener('click', () => this.showGeminiTutorial());
            geminiTutorialBtn.dataset.listenerAdded = 'true';
        }
        
        // Gemini test button
        const geminiTestBtn = document.getElementById('gemini-test-btn');
        if (geminiTestBtn && !geminiTestBtn.dataset.listenerAdded) {
            geminiTestBtn.addEventListener('click', () => this.testGeminiApiKey());
            geminiTestBtn.dataset.listenerAdded = 'true';
        }
        
        // Gemini tutorial modal close
        const tutorialModal = document.getElementById('gemini-tutorial-modal');
        if (tutorialModal) {
            const closeBtn = tutorialModal.querySelector('#btn-close-gemini-tutorial');
            if (closeBtn && !closeBtn.dataset.listenerAdded) {
                closeBtn.addEventListener('click', () => {
                    tutorialModal.style.display = 'none';
                });
                closeBtn.dataset.listenerAdded = 'true';
            }
            
            // Close on overlay click
            const overlay = tutorialModal.querySelector('.modal-overlay');
            if (overlay && !overlay.dataset.listenerAdded) {
                overlay.addEventListener('click', () => {
                    tutorialModal.style.display = 'none';
                });
                overlay.dataset.listenerAdded = 'true';
            }
        }
    }
    
    saveSettings() {
        // Editor settings
        const fontSize = document.getElementById('setting-font-size').value;
        const lineHeight = document.getElementById('setting-line-height').value;
        const lineNumbers = document.getElementById('setting-line-numbers').checked;
        const lineWrapping = document.getElementById('setting-line-wrapping').checked;
        const autoCloseBrackets = document.getElementById('setting-auto-close-brackets').checked;
        const highlightActiveLine = document.getElementById('setting-highlight-active-line').checked;
        const matchBrackets = document.getElementById('setting-match-brackets').checked;
        
        localStorage.setItem('editor-font-size', fontSize);
        localStorage.setItem('editor-line-height', lineHeight);
        localStorage.setItem('editor-line-numbers', lineNumbers);
        localStorage.setItem('editor-line-wrapping', lineWrapping);
        localStorage.setItem('editor-auto-close-brackets', autoCloseBrackets);
        localStorage.setItem('editor-highlight-active-line', highlightActiveLine);
        localStorage.setItem('editor-match-brackets', matchBrackets);
        
        // Apply editor settings
        this.editor.setOption('lineNumbers', lineNumbers);
        this.editor.setOption('lineWrapping', lineWrapping);
        this.editor.setOption('autoCloseBrackets', autoCloseBrackets);
        this.editor.setOption('styleActiveLine', highlightActiveLine);
        this.editor.setOption('matchBrackets', matchBrackets);
        
        // Apply font size
        const wrapper = this.editor.getWrapperElement();
        wrapper.style.fontSize = fontSize + 'px';
        
        // Apply line height to the wrapper (affects all lines)
        const cmLines = wrapper.querySelector('.CodeMirror-lines');
        if (cmLines) {
            cmLines.style.lineHeight = lineHeight;
        }
        
        // Also set on the wrapper for consistency
        wrapper.style.lineHeight = lineHeight;
        
        // Force multiple refreshes to ensure changes are applied
        this.editor.refresh();
        setTimeout(() => this.editor.refresh(), 50);
        setTimeout(() => this.editor.refresh(), 100);
        
        // Snippet settings
        const showInlineDocs = document.getElementById('setting-show-inline-docs').checked;
        const docTimeout = document.getElementById('setting-doc-timeout').value;
        
        localStorage.setItem('rathena-show-inline-docs', showInlineDocs);
        localStorage.setItem('rathena-doc-timeout', docTimeout);
        
        // IntelliSense settings
        const autoComplete = document.getElementById('setting-auto-complete').checked;
        const parameterHints = document.getElementById('setting-parameter-hints').checked;
        const autocompleteDelay = document.getElementById('setting-autocomplete-delay').value;
        
        localStorage.setItem('editor-auto-complete', autoComplete);
        localStorage.setItem('editor-parameter-hints', parameterHints);
        localStorage.setItem('editor-autocomplete-delay', autocompleteDelay);
        
        // Linter settings
        const enableLinter = document.getElementById('setting-enable-linter').checked;
        const lintOnType = document.getElementById('setting-lint-on-type').checked;
        const lintUnusedVars = document.getElementById('setting-lint-unused-vars').checked;
        const lintUndefinedVars = document.getElementById('setting-lint-undefined-vars').checked;
        
        localStorage.setItem('enable-linter', enableLinter);
        localStorage.setItem('lint-on-type', lintOnType);
        localStorage.setItem('linter-unused-variables', lintUnusedVars);
        localStorage.setItem('linter-undefined-variables', lintUndefinedVars);
        
        // Re-run linter if settings changed
        this.runLinter();
        
        // Language
        const language = document.getElementById('setting-language').value;
        const oldLanguage = i18n.getLanguage();
        if (language !== oldLanguage) {
            i18n.setLanguage(language);
            document.documentElement.setAttribute('lang', language === 'pt' ? 'pt-BR' : 'en');
            this.applyTranslations();
        }
        
        // Theme
        const theme = document.getElementById('setting-theme').value;
        if (theme !== document.documentElement.getAttribute('data-theme')) {
            this.toggleTheme();
        }
        
        // AI Assistant settings
        const geminiApiKey = document.getElementById('gemini-api-key').value;
        const geminiModel = document.getElementById('gemini-model').value;
        const aiAutoSuggest = document.getElementById('setting-ai-auto-suggest').checked;
        
        if (geminiApiKey && this.aiAssistant) {
            this.aiAssistant.geminiClient.setApiKey(geminiApiKey);
        }
        
        if (geminiModel && this.aiAssistant) {
            this.aiAssistant.geminiClient.setModel(geminiModel);
        }
        
        localStorage.setItem('ai-auto-suggest', aiAutoSuggest);
        
        // Close modal
        document.getElementById('settings-modal').style.display = 'none';
        
        // Show success message
        Swal.fire({
            title: i18n.t('settings.saved'),
            text: i18n.t('settings.savedText'),
            icon: 'success',
            background: '#161b22',
            color: '#e6edf3',
            timer: 2000,
            showConfirmButton: false
        });
    }
    
    resetSettings() {
        Swal.fire({
            title: 'Restaurar PadrÃµes?',
            text: 'Isso irá resetar todas as configuraçÃµes para os valores padrão',
            icon: 'warning',
            background: '#161b22',
            color: '#e6edf3',
            showCancelButton: true,
            confirmButtonText: 'Sim, restaurar',
            cancelButtonText: 'Cancelar'
        }).then((result) => {
            if (result.isConfirmed) {
                // Clear all settings
                localStorage.removeItem('editor-font-size');
                localStorage.removeItem('editor-line-numbers');
                localStorage.removeItem('editor-line-wrapping');
                localStorage.removeItem('editor-auto-close-brackets');
                localStorage.removeItem('rathena-show-inline-docs');
                localStorage.removeItem('rathena-doc-timeout');
                localStorage.removeItem('enable-linter');
                localStorage.removeItem('lint-on-type');
                
                // Reload settings
                this.loadSettings();
                
                Swal.fire({
                    title: 'Restaurado!',
                    text: 'ConfiguraçÃµes restauradas para os valores padrão',
                    icon: 'success',
                    background: '#161b22',
                    color: '#e6edf3',
                    timer: 2000,
                    showConfirmButton: false
                });
            }
        });
    }
    
    // Search and Replace functionality
    showSearchDialog(cm) {
        const searchQuery = prompt('Buscar:', this.lastSearch || '');
        if (searchQuery) {
            this.lastSearch = searchQuery;
            this.searchQuery = searchQuery;
            this.findNext(cm);
        }
    }
    
    showReplaceDialog(cm) {
        const searchQuery = prompt('Buscar:', this.lastSearch || '');
        if (!searchQuery) return;
        
        const replaceText = prompt('Substituir por:', this.lastReplace || '');
        if (replaceText === null) return;
        
        this.lastSearch = searchQuery;
        this.lastReplace = replaceText;
        this.searchQuery = searchQuery;
        this.replaceText = replaceText;
        
        // Ask if replace all or one by one
        const replaceAll = confirm('Substituir todas as ocorrências?\n\nOK = Todas\nCancelar = Uma por vez');
        
        if (replaceAll) {
            this.replaceAll(cm, searchQuery, replaceText);
        } else {
            this.findAndReplace(cm, searchQuery, replaceText);
        }
    }
    
    findNext(cm) {
        if (!this.searchQuery) {
            this.showSearchDialog(cm);
            return;
        }
        
        const cursor = cm.getCursor();
        const searchCursor = cm.getSearchCursor(this.searchQuery, cursor);
        
        if (searchCursor.findNext()) {
            cm.setSelection(searchCursor.from(), searchCursor.to());
            cm.scrollIntoView({from: searchCursor.from(), to: searchCursor.to()}, 100);
        } else {
            // Wrap around to beginning
            const searchCursorFromStart = cm.getSearchCursor(this.searchQuery);
            if (searchCursorFromStart.findNext()) {
                cm.setSelection(searchCursorFromStart.from(), searchCursorFromStart.to());
                cm.scrollIntoView({from: searchCursorFromStart.from(), to: searchCursorFromStart.to()}, 100);
            } else {
                alert('Nenhuma ocorrência encontrada');
            }
        }
    }
    
    findPrevious(cm) {
        if (!this.searchQuery) {
            this.showSearchDialog(cm);
            return;
        }
        
        const cursor = cm.getCursor();
        const searchCursor = cm.getSearchCursor(this.searchQuery, cursor);
        
        if (searchCursor.findPrevious()) {
            cm.setSelection(searchCursor.from(), searchCursor.to());
            cm.scrollIntoView({from: searchCursor.from(), to: searchCursor.to()}, 100);
        } else {
            // Wrap around to end
            const lastPos = {line: cm.lastLine(), ch: cm.getLine(cm.lastLine()).length};
            const searchCursorFromEnd = cm.getSearchCursor(this.searchQuery, lastPos);
            if (searchCursorFromEnd.findPrevious()) {
                cm.setSelection(searchCursorFromEnd.from(), searchCursorFromEnd.to());
                cm.scrollIntoView({from: searchCursorFromEnd.from(), to: searchCursorFromEnd.to()}, 100);
            } else {
                alert('Nenhuma ocorrência encontrada');
            }
        }
    }
    
    findAndReplace(cm, searchQuery, replaceText) {
        const cursor = cm.getCursor();
        const searchCursor = cm.getSearchCursor(searchQuery, cursor);
        
        if (searchCursor.findNext()) {
            cm.setSelection(searchCursor.from(), searchCursor.to());
            cm.scrollIntoView({from: searchCursor.from(), to: searchCursor.to()}, 100);
            
            const replace = confirm('Substituir esta ocorrência?');
            if (replace) {
                cm.replaceRange(replaceText, searchCursor.from(), searchCursor.to());
                this.findAndReplace(cm, searchQuery, replaceText);
            } else {
                // Move to next occurrence
                this.findNext(cm);
            }
        } else {
            alert('Não há mais ocorrências');
        }
    }
    
    replaceAll(cm, searchQuery, replaceText) {
        let count = 0;
        const searchCursor = cm.getSearchCursor(searchQuery);
        
        cm.operation(() => {
            while (searchCursor.findNext()) {
                cm.replaceRange(replaceText, searchCursor.from(), searchCursor.to());
                count++;
            }
        });
        
        alert(`${count} ocorrência(s) substituída(s)`);
    }
    
    // Setup collapsible panel headers with dock behavior
    setupCollapsiblePanels() {
        const dock = document.getElementById('panels-collapsed-dock');
        
        // Define ordem original dos painéis e seus ícones
        const panelConfig = {
            'dialog-section': { order: 0, icon: 'message-square', title: i18n.t('panel.npcDialogue') },
            'variables-section': { order: 1, icon: 'variable', title: i18n.t('panel.variables') },
            'structure-section': { order: 2, icon: 'list-tree', title: i18n.t('panel.fileStructure') },
            'log-section': { order: 3, icon: 'scroll-text', title: i18n.t('panel.executionLog') }
        };
        
        document.querySelectorAll('.panel-header.collapsible').forEach(header => {
            header.addEventListener('click', (e) => {
                // Don't collapse if clicking on buttons inside header
                if (e.target.closest('button') || e.target.closest('select')) return;
                
                const targetId = header.dataset.target;
                const sectionId = header.dataset.section;
                const content = document.getElementById(targetId);
                const section = document.getElementById(sectionId);
                
                if (content && section) {
                    const isCollapsed = header.classList.contains('collapsed');
                    
                    if (!isCollapsed) {
                        // Collapse: move to dock
                        header.classList.add('collapsed');
                        content.classList.add('collapsed');
                        section.classList.add('docked');
                        
                        // Get panel config
                        const config = panelConfig[sectionId] || { order: 99, icon: 'pin', title: 'Painel' };
                        
                        const tab = document.createElement('div');
                        tab.className = 'collapsed-panel-tab';
                        tab.dataset.section = sectionId;
                        tab.dataset.order = config.order;
                        tab.innerHTML = `
                            <span class="tab-icon"><i data-lucide="${config.icon}" class="icon-sm"></i></span>
                            <span class="tab-title">${config.title}</span>
                        `;
                        tab.addEventListener('click', () => this.expandDockPanel(sectionId));
                        
                        // Inserir na posição correta mantendo ordem
                        const existingTabs = Array.from(dock.querySelectorAll('.collapsed-panel-tab'));
                        let inserted = false;
                        
                        for (const existingTab of existingTabs) {
                            const existingOrder = parseInt(existingTab.dataset.order);
                            if (config.order < existingOrder) {
                                dock.insertBefore(tab, existingTab);
                                inserted = true;
                                break;
                            }
                        }
                        
                        if (!inserted) {
                            dock.appendChild(tab);
                        }
                        
                        // Reinitialize icons
                        if (typeof lucide !== 'undefined') lucide.createIcons();
                    } else {
                        // Expand: remove from dock
                        this.expandDockPanel(sectionId);
                    }
                }
            });
        });
    }
    
    // Expand a panel from the dock
    expandDockPanel(sectionId) {
        const dock = document.getElementById('panels-collapsed-dock');
        const section = document.getElementById(sectionId);
        const header = section?.querySelector('.panel-header.collapsible');
        const targetId = header?.dataset.target;
        const content = document.getElementById(targetId);
        
        if (section && header && content) {
            header.classList.remove('collapsed');
            content.classList.remove('collapsed');
            section.classList.remove('docked');
            
            // Remove dock tab
            const tab = dock.querySelector(`[data-section="${sectionId}"]`);
            if (tab) tab.remove();
        }
    }
    
    // ============================================
    // PERSISTENT LAYOUT
    // ============================================
    
    saveLayout() {
        const layout = {
            tabs: this.tabs.map(tab => ({
                id: tab.id,
                name: tab.name,
                content: tab.content,
                modified: tab.modified,
                pinned: tab.pinned,
                filePath: tab.filePath
            })),
            activeTabId: this.activeTabId,
            panelSizes: {
                output: document.querySelector('.panel-output')?.style.width || '',
                dialog: document.getElementById('dialog-section')?.style.height || '',
                variables: document.getElementById('variables-section')?.style.height || '',
                structure: document.getElementById('structure-section')?.style.height || ''
            },
            panelStates: {
                dialogCollapsed: document.getElementById('dialog-section')?.classList.contains('collapsed') || false,
                variablesCollapsed: document.getElementById('variables-section')?.classList.contains('collapsed') || false,
                structureCollapsed: document.getElementById('structure-section')?.classList.contains('collapsed') || false,
                logCollapsed: document.getElementById('log-section')?.classList.contains('collapsed') || false
            },
            sidebarOpen: document.getElementById('sidebar')?.style.display !== 'none',
            sidebarWidth: document.getElementById('sidebar')?.style.width || '',
            theme: document.documentElement.getAttribute('data-theme') || 'dark'
        };
        
        localStorage.setItem('rathena-ide-layout', JSON.stringify(layout));
    }
    
    loadLayout() {
        const saved = localStorage.getItem('rathena-ide-layout');
        if (!saved) return false;
        
        try {
            const layout = JSON.parse(saved);
            
            // Restore tabs
            if (layout.tabs && layout.tabs.length > 0) {
                this.tabs = layout.tabs;
                this.renderTabs();
                
                // Restore active tab
                if (layout.activeTabId) {
                    this.switchToTab(layout.activeTabId);
                }
            }
            
            // Restore panel sizes
            if (layout.panelSizes) {
                const output = document.querySelector('.panel-output');
                
                // Restore right panel width
                if (output && layout.panelSizes.output) {
                    output.style.width = layout.panelSizes.output;
                }
                
                // Right panel sections
                ['dialog', 'variables', 'structure'].forEach(section => {
                    const el = document.getElementById(`${section}-section`);
                    if (el && layout.panelSizes[section]) {
                        el.style.height = layout.panelSizes[section];
                        el.style.flexGrow = '0';
                        el.style.flexShrink = '0';
                    }
                });
            }
            
            // Restore panel states (collapsed/expanded)
            if (layout.panelStates) {
                Object.keys(layout.panelStates).forEach(key => {
                    const sectionName = key.replace('Collapsed', '');
                    const section = document.getElementById(`${sectionName}-section`);
                    if (section && layout.panelStates[key]) {
                        section.classList.add('collapsed');
                    }
                });
            }
            
            // Restore sidebar state
            if (layout.sidebarOpen !== undefined) {
                const sidebar = document.getElementById('sidebar');
                if (sidebar) {
                    sidebar.style.display = layout.sidebarOpen ? 'flex' : 'none';
                    if (layout.sidebarWidth) {
                        sidebar.style.width = layout.sidebarWidth;
                    }
                }
            }
            
            // Restore theme
            if (layout.theme) {
                this.setTheme(layout.theme);
            }
            
            return true;
        } catch (error) {
            console.error('Failed to load layout:', error);
            return false;
        }
    }
    
    // Update breadcrumbs with file info and cursor position
    updateBreadcrumbs() {
        const cursor = this.editor.getCursor();
        const positionEl = document.getElementById('breadcrumb-position');
        const fileEl = document.getElementById('breadcrumb-file');
        const folderEl = document.getElementById('breadcrumb-folder');
        
        if (positionEl) {
            positionEl.textContent = `Ln ${cursor.line + 1}, Col ${cursor.ch + 1}`;
        }
        
        // Update file name from current tab
        const tab = this.tabs.find(t => t.id === this.activeTabId);
        if (tab && fileEl) {
            fileEl.textContent = tab.name;
            
            // Update folder based on file path
            if (folderEl) {
                if (tab.filePath) {
                    const parts = tab.filePath.split(/[/\\]/);
                    if (parts.length > 1) {
                        folderEl.innerHTML = `<i data-lucide="folder" class="icon-xs"></i> ${parts.slice(-2, -1)[0]}`;
                    } else {
                        folderEl.innerHTML = `<i data-lucide="folder" class="icon-xs"></i>`;
                    }
                } else {
                    folderEl.innerHTML = `<i data-lucide="folder" class="icon-xs"></i>`;
                }
                // Reinitialize icons
                if (typeof lucide !== 'undefined') {
                    lucide.createIcons();
                }
            }
        }
    }
    
    // Parse and display file structure (NPCs, shops, warps, etc.)
    updateFileStructure() {
        const code = this.editor.getValue();
        const structure = this.parseFileStructure(code);
        this.renderFileStructure(structure);
    }
    
    parseFileStructure(code) {
        const lines = code.split('\n');
        const structure = {
            npcs: [],
            shops: [],
            warps: [],
            duplicates: [],
            monsters: [],
            functions: [],
            mapflags: []
        };
        
        lines.forEach((line, index) => {
            const lineNum = index + 1;
            const trimmed = line.trim();
            
            // Skip comments and empty lines
            if (trimmed.startsWith('//') || trimmed === '') return;
            
            // NPC: map,x,y,dir<TAB>script<TAB>Name<TAB>sprite,{
            const npcMatch = trimmed.match(/^([^,\t]+),(\d+),(\d+),(\d+)\t+script\t+([^\t]+)\t+(\d+)/);
            if (npcMatch) {
                structure.npcs.push({
                    line: lineNum,
                    map: npcMatch[1],
                    x: parseInt(npcMatch[2]),
                    y: parseInt(npcMatch[3]),
                    name: npcMatch[5].replace(/#.*/, '').trim(),
                    sprite: npcMatch[6]
                });
                return;
            }
            
            // Floating NPC: -<TAB>script<TAB>Name<TAB>-1,{
            const floatingMatch = trimmed.match(/^-\t+script\t+([^\t]+)\t+(-?\d+)/);
            if (floatingMatch) {
                structure.npcs.push({
                    line: lineNum,
                    map: '(flutuante)',
                    name: floatingMatch[1].replace(/#.*/, '').trim(),
                    sprite: floatingMatch[2],
                    floating: true
                });
                return;
            }
            
            // Shop: map,x,y,dir<TAB>shop/cashshop<TAB>Name<TAB>sprite,item:price,...
            const shopMatch = trimmed.match(/^([^,\t]+),(\d+),(\d+),(\d+)\t+(shop|cashshop|itemshop|pointshop|marketshop)\t+([^\t]+)\t+(\d+)/);
            if (shopMatch) {
                structure.shops.push({
                    line: lineNum,
                    map: shopMatch[1],
                    name: shopMatch[6].replace(/#.*/, '').trim(),
                    type: shopMatch[5]
                });
                return;
            }
            
            // Warp: map,x,y,0<TAB>warp<TAB>Name<TAB>width,height,destmap,destx,desty
            const warpMatch = trimmed.match(/^([^,\t]+),(\d+),(\d+),\d+\t+warp\t+([^\t]+)\t+(\d+),(\d+),([^,]+),(\d+),(\d+)/);
            if (warpMatch) {
                structure.warps.push({
                    line: lineNum,
                    map: warpMatch[1],
                    name: warpMatch[4],
                    destMap: warpMatch[7],
                    destX: parseInt(warpMatch[8]),
                    destY: parseInt(warpMatch[9])
                });
                return;
            }
            
            // Duplicate: map,x,y,dir<TAB>duplicate(source)<TAB>Name<TAB>sprite
            const dupMatch = trimmed.match(/^([^,\t]+),(\d+),(\d+),(\d+)\t+duplicate\(([^)]+)\)\t+([^\t]+)\t+(\d+)/);
            if (dupMatch) {
                structure.duplicates.push({
                    line: lineNum,
                    map: dupMatch[1],
                    name: dupMatch[6].replace(/#.*/, '').trim(),
                    source: dupMatch[5]
                });
                return;
            }
            
            // Monster: map,x,y<TAB>monster<TAB>Name<TAB>id,amount,delay (format 1: map,x,y)
            // Monster: map,x,y,xs,ys<TAB>monster<TAB>Name<TAB>id,amount,delay (format 2: map,x,y,xs,ys)
            const monsterMatch = trimmed.match(/^([^,\t]+),(\d+),(\d+)(?:,\d+)?(?:,\d+)?\t+monster\t+([^\t]+)\t+(\d+),(\d+)/);
            if (monsterMatch) {
                structure.monsters.push({
                    line: lineNum,
                    map: monsterMatch[1],
                    name: monsterMatch[4],
                    mobId: monsterMatch[5],
                    amount: parseInt(monsterMatch[6])
                });
                return;
            }
            
            // Function: function<TAB>script<TAB>FunctionName<TAB>{
            const funcMatch = trimmed.match(/^function\t+script\t+([^\t]+)\t*\{?/);
            if (funcMatch) {
                structure.functions.push({
                    line: lineNum,
                    name: funcMatch[1].trim()
                });
                return;
            }
            
            // Mapflag: map<TAB>mapflag<TAB>flagname
            const mapflagMatch = trimmed.match(/^([^\t]+)\t+mapflag\t+([^\t\s]+)/);
            if (mapflagMatch) {
                structure.mapflags.push({
                    line: lineNum,
                    map: mapflagMatch[1],
                    flag: mapflagMatch[2]
                });
                return;
            }
        });
        
        return structure;
    }
    
    renderFileStructure(structure) {
        const container = document.getElementById('structure-tree');
        if (!container) return;
        
        const categories = [
            { key: 'npcs', icon: 'user', label: 'NPCs', itemClass: 'npc' },
            { key: 'shops', icon: 'shopping-cart', label: 'Lojas', itemClass: 'shop' },
            { key: 'warps', icon: 'door-open', label: 'Portais', itemClass: 'warp' },
            { key: 'duplicates', icon: 'copy', label: 'Duplicatas', itemClass: 'duplicate' },
            { key: 'monsters', icon: 'skull', label: 'Monstros', itemClass: 'monster' },
            { key: 'functions', icon: 'function-square', label: 'Funções', itemClass: 'function' },
            { key: 'mapflags', icon: 'flag', label: 'Mapflags', itemClass: 'mapflag' }
        ];
        
        const totalItems = Object.values(structure).reduce((sum, arr) => sum + arr.length, 0);
        
        if (totalItems === 0) {
            container.innerHTML = '<div class="structure-placeholder">Nenhum elemento encontrado no arquivo.</div>';
            return;
        }
        
        let html = '';
        
        categories.forEach(cat => {
            const items = structure[cat.key];
            if (items.length === 0) return;
            
            html += `
                <div class="structure-category">
                    <div class="structure-category-header" data-category="${cat.key}">
                        <span class="cat-icon"><i data-lucide="${cat.icon}" class="icon-sm"></i></span>
                        <span>${cat.label}</span>
                        <span class="cat-count">${items.length}</span>
                    </div>
                    <div class="structure-items" id="struct-${cat.key}">
            `;
            
            items.forEach(item => {
                const displayName = item.name || item.flag || 'Sem nome';
                const location = item.map ? `${item.map}` : '';
                
                html += `
                    <div class="structure-item ${cat.itemClass}" data-line="${item.line}" title="${location}">
                        <span class="item-icon"><i data-lucide="${cat.icon}" class="icon-xs"></i></span>
                        <span class="item-name">${this.escapeHtml(displayName)}</span>
                        <span class="item-line">L${item.line}</span>
                    </div>
                `;
            });
            
            html += '</div></div>';
        });
        
        container.innerHTML = html;
        
        // Reinitialize icons
        if (typeof lucide !== 'undefined') lucide.createIcons();
        
        // Add click handlers for items (go to line)
        container.querySelectorAll('.structure-item').forEach(item => {
            item.addEventListener('click', () => {
                const line = parseInt(item.dataset.line);
                this.goToLine(line);
            });
        });
        
        // Add toggle for category headers
        container.querySelectorAll('.structure-category-header').forEach(header => {
            header.addEventListener('click', () => {
                const category = header.dataset.category;
                const items = document.getElementById(`struct-${category}`);
                if (items) {
                    items.style.display = items.style.display === 'none' ? 'block' : 'none';
                    header.classList.toggle('collapsed');
                }
            });
        });
    }
    
    // Go to specific line in editor
    goToLine(lineNumber) {
        this.editor.setCursor({ line: lineNumber - 1, ch: 0 });
        this.editor.scrollIntoView({ line: lineNumber - 1, ch: 0 }, 100);
        this.editor.focus();
        
        // Highlight the line briefly
        const lineHandle = this.editor.addLineClass(lineNumber - 1, 'background', 'line-highlight');
        setTimeout(() => {
            this.editor.removeLineClass(lineHandle, 'background', 'line-highlight');
        }, 1500);
    }
    
    setupResizeHandle() {
        // Right panel resize handle
        const handle = document.getElementById('output-resize-handle');
        const outputPanel = document.querySelector('.panel-output');
        let isResizing = false;
        let startX = 0;
        let startWidth = 0;
        
        if (handle) {
            handle.addEventListener('mousedown', (e) => {
                isResizing = true;
                startX = e.clientX;
                startWidth = outputPanel.offsetWidth;
                handle.classList.add('active');
                document.body.style.cursor = 'col-resize';
                document.body.style.userSelect = 'none';
            });
        }
        
        document.addEventListener('mousemove', (e) => {
            if (!isResizing) return;
            
            // Dragging left increases width, dragging right decreases
            const deltaX = startX - e.clientX;
            const newWidth = startWidth + deltaX;
            const minWidth = 280;
            const maxWidth = window.innerWidth * 0.5;
            
            if (newWidth >= minWidth && newWidth <= maxWidth) {
                outputPanel.style.width = newWidth + 'px';
            }
        });
        
        document.addEventListener('mouseup', () => {
            if (isResizing) {
                isResizing = false;
                if (handle) handle.classList.remove('active');
                document.body.style.cursor = '';
                document.body.style.userSelect = '';
                this.editor.refresh();
            }
        });
        
        // Sidebar resize handle
        this.setupSidebarResize();
        
        // Vertical resize (errors panel)
        this.setupErrorsPanelResize();
        
        // Output sections resize
        this.setupOutputSectionsResize();
    }
    
    setupOutputSectionsResize() {
        const handles = document.querySelectorAll('.section-resize-handle');
        let activeResize = null;
        let startY = 0;
        let startHeight = 0;
        
        handles.forEach(handle => {
            handle.addEventListener('mousedown', (e) => {
                e.preventDefault();
                e.stopPropagation();
                
                const sectionId = handle.dataset.resize;
                const section = document.getElementById(sectionId);
                
                if (section) {
                    activeResize = { handle, section };
                    startY = e.clientY;
                    startHeight = section.offsetHeight;
                    handle.classList.add('active');
                    document.body.style.cursor = 'ns-resize';
                    document.body.style.userSelect = 'none';
                }
            });
        });
        
        document.addEventListener('mousemove', (e) => {
            if (!activeResize) return;
            e.preventDefault();
            
            // Invert deltaY so dragging up increases height, down decreases
            const deltaY = startY - e.clientY;
            const minHeight = 80;
            const maxHeight = 600;
            const newHeight = Math.max(minHeight, Math.min(maxHeight, startHeight + deltaY));
            activeResize.section.style.height = newHeight + 'px';
            activeResize.section.style.flexGrow = '0';
            activeResize.section.style.flexShrink = '0';
        });
        
        document.addEventListener('mouseup', () => {
            if (activeResize) {
                activeResize.handle.classList.remove('active');
                activeResize = null;
                document.body.style.cursor = '';
                document.body.style.userSelect = '';
            }
        });
    }
    
    setupErrorsPanelResize() {
        const vHandle = document.getElementById('resize-handle-vertical');
        const errorsPanel = document.getElementById('errors-panel');
        const toggleBtn = document.getElementById('btn-toggle-errors');
        let isVResizing = false;
        let startY = 0;
        let startHeight = 0;
        
        // Resize handle drag
        vHandle.addEventListener('mousedown', (e) => {
            e.preventDefault();
            e.stopPropagation();
            isVResizing = true;
            startY = e.clientY;
            startHeight = errorsPanel.offsetHeight;
            vHandle.classList.add('active');
            document.body.style.cursor = 'ns-resize';
            document.body.style.userSelect = 'none';
            errorsPanel.classList.remove('minimized');
        });
        
        document.addEventListener('mousemove', (e) => {
            if (!isVResizing) return;
            e.preventDefault();
            
            const deltaY = startY - e.clientY;
            const minHeight = 80;
            const maxHeight = window.innerHeight * 0.6;
            const newHeight = Math.max(minHeight, Math.min(maxHeight, startHeight + deltaY));
            errorsPanel.style.height = newHeight + 'px';
        });
        
        document.addEventListener('mouseup', () => {
            if (isVResizing) {
                isVResizing = false;
                vHandle.classList.remove('active');
                document.body.style.cursor = '';
                document.body.style.userSelect = '';
                if (this.editor) {
                    this.editor.refresh();
                }
            }
        });
        
        // Toggle button
        toggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            errorsPanel.classList.toggle('minimized');
            if (!errorsPanel.classList.contains('minimized')) {
                errorsPanel.style.height = '150px'; // Reset to default height
                if (this.editor) {
                    this.editor.refresh();
                }
            }
        });
        
        // Double-click on header to toggle
        const panelHeader = errorsPanel.querySelector('.panel-header');
        panelHeader.addEventListener('dblclick', () => {
            errorsPanel.classList.toggle('minimized');
            if (!errorsPanel.classList.contains('minimized')) {
                errorsPanel.style.height = '150px'; // Reset to default height
                if (this.editor) {
                    this.editor.refresh();
                }
            }
        });
    }
    
    initializeComponents() {
        // Create interpreter instance
        this.interpreter = new Interpreter();
        this.interpreter.setCallbacks({
            onMessage: (msg) => this.displayMessage(msg),
            onNext: () => this.showNextButton(),
            onClose: () => this.closeDialog(),
            onMenu: (options) => this.showMenu(options),
            onInput: (varName, type) => this.showInput(varName, type),
            onVariableChange: (name, value) => this.updateVariable(name, value),
            onLineExecute: (line) => this.highlightLine(line),
            onLog: (entry) => this.addLogEntry(entry),
            onEnd: () => this.onExecutionEnd(),
            onError: (error) => this.showRuntimeError(error)
        });
        
        // Create linter instance
        this.linter = new Linter();
        
        // Load saved theme
        this.loadTheme();
    }
    
    loadSampleCode() {
        // Using actual tabs (\t) in the NPC header - this is the rAthena format
        const sampleCode = 
`// Exemplo de NPC rAthena
// Este é um NPC de teste para demonstrar a IDE

prontera,150,180,4	script	Assistente	4_M_BARBER,{
    // Saudação inicial
    mes "[Assistente]";
    mes "Olá, " + strcharinfo(0) + "!";
    mes "Como posso ajudá-lo hoje?";
    next;
    
    // Menu de opções
    switch(select("Ver meu status:Receber item:Sobre:Sair")) {
        case 1:
            mes "[Assistente]";
            mes "Seu nível base é: " + BaseLevel;
            mes "Seu nível de job é: " + JobLevel;
            mes "Você tem " + Zeny + " zeny.";
            break;
        case 2:
            mes "[Assistente]";
            getitem 501, 10; // Red Potion
            mes "Você recebeu 10 Red Potions!";
            break;
        case 3:
            mes "[Assistente]";
            mes "Esta é uma IDE para scripts rAthena.";
            mes "Você pode testar seus scripts aqui!";
            break;
        case 4:
            mes "[Assistente]";
            mes "Até mais!";
            close;
    }
    
    next;
    mes "[Assistente]";
    mes "Precisa de mais alguma coisa?";
    close;
}
`;
        this.editor.setValue(sampleCode);
        this.runLinter();
        this.addShopWidgets();
    }
    
    // File Operations
    openFile() {
        document.getElementById('file-input').click();
    }
    
    handleFileSelect(event) {
        const file = event.target.files[0];
        if (!file) return;
        
        const reader = new FileReader();
        reader.onload = (e) => {
            this.editor.setValue(e.target.result);
            this.currentFile = file.name;
            document.getElementById('file-name').textContent = file.name;
            this.runLinter();
            this.addShopWidgets();
            this.updateFileStructure();
        };
        reader.readAsText(file);
        event.target.value = '';
    }
    
    saveFile() {
        const content = this.editor.getValue();
        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = this.currentFile;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
    
    // Execution Controls
    run() {
        if (this.isPaused) {
            this.isPaused = false;
            this.interpreter.resume();
            this.updateStatus('running', 'Executando...');
            return;
        }
        
        this.reset();
        
        const code = this.editor.getValue();
        
        // Parse the code
        try {
            const lexer = new Lexer(code);
            const tokens = lexer.tokenize();
            
            const parser = new Parser(tokens);
            const ast = parser.parse();
            
            if (parser.errors.length > 0) {
                this.displayErrors(parser.errors);
                this.updateStatus('error', 'Erro de parsing');
                return;
            }
            
            // Find all executable NPCs (scripts with bodies)
            const npcs = this.findExecutableNPCs(ast);
            
            if (npcs.length === 0) {
                this.updateStatus('error', 'Nenhum NPC executável encontrado');
                return;
            }
            
            if (npcs.length === 1) {
                // Only one NPC, execute directly
                this.executeNPC(ast, npcs[0]);
            } else {
                // Multiple NPCs, show selector
                this.showNPCSelector(ast, npcs);
            }
            
        } catch (error) {
            console.error('Execution error:', error);
            this.showRuntimeError({ message: error.message, line: error.line || 1 });
            this.updateStatus('error', 'Erro');
        }
    }
    
    /**
     * Find all executable NPCs in the AST
     */
    findExecutableNPCs(ast) {
        const npcs = [];
        
        if (ast && ast.definitions) {
            for (const def of ast.definitions) {
                // Check for NPC type (parser uses 'NPC' as the type)
                if ((def.type === 'NPC' || def.type === 'NPC_DEF') && def.body) {
                    npcs.push({
                        name: def.name || 'NPC sem nome',
                        location: def.location ? `${def.location.map},${def.location.x},${def.location.y}` : 'Desconhecido',
                        type: 'script',
                        definition: def
                    });
                } else if (def.type === 'FUNCTION_DEF' && def.body) {
                    npcs.push({
                        name: def.name || 'Função',
                        location: 'function',
                        type: 'function',
                        definition: def
                    });
                }
            }
        }
        
        // Also check old AST structure (ast.body)
        if (ast && ast.body) {
            for (const node of ast.body) {
                if ((node.type === 'NPC' || node.type === 'NPC_DEF') && node.body) {
                    // Avoid duplicates
                    const exists = npcs.some(n => n.name === node.name && n.location === 
                        (node.location ? `${node.location.map},${node.location.x},${node.location.y}` : 'Desconhecido'));
                    if (!exists) {
                        npcs.push({
                            name: node.name || 'NPC sem nome',
                            location: node.location ? `${node.location.map},${node.location.x},${node.location.y}` : 'Desconhecido',
                            type: 'script',
                            definition: node
                        });
                    }
                }
            }
        }
        
        return npcs;
    }
    
    /**
     * Show NPC selector modal
     */
    showNPCSelector(ast, npcs) {
        const modal = document.getElementById('npc-selector-modal');
        const list = document.getElementById('npc-list');
        
        list.innerHTML = npcs.map((npc, idx) => `
            <div class="npc-item" data-index="${idx}">
                <span class="npc-item-icon">${npc.type === 'script' ? 'ðŸŽ­' : '📜'}</span>
                <div class="npc-item-info">
                    <div class="npc-item-name">${this.escapeHtml(npc.name)}</div>
                    <div class="npc-item-location">📍Â ${this.escapeHtml(npc.location)}</div>
                </div>
                <span class="npc-item-type">${npc.type}</span>
            </div>
        `).join('');
        
        list.querySelectorAll('.npc-item').forEach(item => {
            item.addEventListener('click', () => {
                const index = parseInt(item.dataset.index);
                this.closeNPCSelector();
                this.executeNPC(ast, npcs[index]);
            });
        });
        
        modal.style.display = 'flex';
    }
    
    /**
     * Close NPC selector modal
     */
    closeNPCSelector() {
        document.getElementById('npc-selector-modal').style.display = 'none';
    }
    
    /**
     * Execute a specific NPC
     */
    executeNPC(ast, npc) {
        this.isRunning = true;
        this.isPaused = false;
        this.updateStatus('running', `${i18n.t('status.executing')} ${npc.name}`);
        
        document.getElementById('btn-pause').disabled = false;
        
        this.interpreter.setSpeed(5);
        this.interpreter.execute(ast, false, npc.definition);
    }
    
    pause() {
        if (this.isRunning && !this.isPaused) {
            this.isPaused = true;
            this.interpreter.pause();
            this.updateStatus('paused', 'Pausado');
        }
    }
    
    step() {
        if (!this.isRunning) {
            // Start fresh execution in step mode
            const code = this.editor.getValue();
            
            try {
                const lexer = new Lexer(code);
                const tokens = lexer.tokenize();
                
                const parser = new Parser(tokens);
                const ast = parser.parse();
                
                if (parser.errors.length > 0) {
                    this.displayErrors(parser.errors);
                    return;
                }
                
                this.isRunning = true;
                this.isPaused = true;
                this.updateStatus('paused', 'Passo a passo');
                
                document.getElementById('btn-pause').disabled = false;
                
                this.interpreter.execute(ast, true);
                
            } catch (error) {
                console.error('Execution error:', error);
                this.showRuntimeError({ message: error.message, line: error.line || 1 });
            }
        } else {
            this.interpreter.step();
        }
    }
    
    reset() {
        this.isRunning = false;
        this.isPaused = false;
        this.shouldClearOnNextMes = false;
        
        if (this.interpreter) {
            this.interpreter.reset();
        }
        
        this.clearHighlights();
        this.clearDialog();
        this.clearLog();
        this.clearVariables();
        
        document.getElementById('btn-pause').disabled = true;
        this.updateStatus('ready', 'Pronto');
    }
    
    // Linter
    runLinter() {
        const code = this.editor.getValue();
        
        try {
            const lexer = new Lexer(code);
            const tokens = lexer.tokenize();
            
            const parser = new Parser(tokens);
            parser.parse();
            
            // Combine parse errors with lint errors
            const errors = [...parser.errors];
            
            // Run linter
            const lintErrors = this.linter.lint(tokens, code);
            errors.push(...lintErrors);
            
            this.displayErrors(errors);
            this.markErrorLines(errors);
            
        } catch (error) {
            console.error('Linter error:', error);
            this.displayErrors([{ line: 1, message: error.message, type: 'error' }]);
        }
    }
    
    // UI Updates
    updateStatus(state, text) {
        const indicator = document.getElementById('status-indicator');
        indicator.className = 'status-indicator ' + state;
        indicator.textContent = text;
    }
    
    highlightLine(lineNumber) {
        this.clearHighlights();
        
        if (lineNumber > 0) {
            const lineHandle = this.editor.getLineHandle(lineNumber - 1);
            if (lineHandle) {
                this.editor.addLineClass(lineNumber - 1, 'background', 'cm-highlight-line');
                this.highlightedLine = lineNumber - 1;
                this.editor.scrollIntoView({ line: lineNumber - 1, ch: 0 }, 100);
            }
        }
    }
    
    clearHighlights() {
        if (this.highlightedLine !== null) {
            this.editor.removeLineClass(this.highlightedLine, 'background', 'cm-highlight-line');
            this.highlightedLine = null;
        }
    }
    
    markErrorLines(errors) {
        // Clear existing error markers
        this.errorMarkers.forEach(marker => {
            this.editor.removeLineClass(marker, 'background', 'cm-error-line');
        });
        this.errorMarkers = [];
        
        // Add new error markers
        errors.forEach(error => {
            if (error.line > 0) {
                const lineNum = error.line - 1;
                this.editor.addLineClass(lineNum, 'background', 'cm-error-line');
                this.errorMarkers.push(lineNum);
            }
        });
    }
    
    displayErrors(errors) {
        const container = document.getElementById('errors-container');
        const countEl = document.getElementById('error-count');
        const panel = document.getElementById('errors-panel');
        const toggleBtn = document.getElementById('btn-toggle-errors');
        
        countEl.textContent = errors.length;
        countEl.className = 'error-count' + (errors.length === 0 ? ' zero' : '');
        
        if (errors.length === 0) {
            container.innerHTML = '<div class="errors-placeholder">Nenhum problema encontrado</div>';
            // Colapsar painel quando não há erros
            panel.classList.add('collapsed');
            container.style.display = 'none';
            toggleBtn.innerHTML = '<i data-lucide="chevron-right" class="icon-xs"></i>';
            if (typeof lucide !== 'undefined') lucide.createIcons();
            return;
        }
        
        // Expandir painel quando há erros
        panel.classList.remove('collapsed');
        container.style.display = '';
        toggleBtn.innerHTML = '<i data-lucide="chevron-down" class="icon-xs"></i>';
        
        container.innerHTML = errors.map((error, idx) => {
            const quickFix = this.getQuickFix(error);
            return `
            <div class="error-item" data-line="${error.line}" data-error-idx="${idx}">
                <span class="error-icon ${error.type === 'warning' ? 'warning' : ''}">
                    <i data-lucide="${error.type === 'warning' ? 'alert-triangle' : 'x-circle'}" class="icon-xs"></i>
                </span>
                <span class="error-location">Linha ${error.line}:</span>
                <span class="error-message">${this.escapeHtml(error.message)}</span>
                ${quickFix ? `
                <button class="quick-fix-btn" data-error-idx="${idx}" title="${quickFix.description}">
                    <i data-lucide="zap" class="icon-xs"></i>
                    ${quickFix.label}
                </button>
                ` : ''}
            </div>
        `}).join('');
        
        // Reinitialize icons
        if (typeof lucide !== 'undefined') lucide.createIcons();
        
        // Click to go to line
        container.querySelectorAll('.error-item').forEach(item => {
            item.addEventListener('click', (e) => {
                // Don't navigate if clicking on quick fix button
                if (e.target.closest('.quick-fix-btn')) return;
                
                const line = parseInt(item.dataset.line) - 1;
                this.editor.setCursor({ line: line, ch: 0 });
                this.editor.focus();
            });
        });
        
        // Quick fix buttons
        container.querySelectorAll('.quick-fix-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const errorIdx = parseInt(btn.dataset.errorIdx);
                this.applyQuickFix(errors[errorIdx]);
            });
        });
    }
    
    /**
     * Get quick fix for an error
     */
    getQuickFix(error) {
        const msg = error.message;
        
        // Unused variable
        if (msg.includes('definida mas nunca usada')) {
            return {
                label: 'Remover variável',
                description: 'Remove a variável não utilizada',
                action: 'remove-unused-var'
            };
        }
        
        // Missing semicolon
        if (msg.includes('ponto e vírgula')) {
            return {
                label: 'Adicionar ;',
                description: 'Adiciona ponto e vírgula no final da linha',
                action: 'add-semicolon'
            };
        }
        
        // Unclosed string
        if (msg.includes('String não fechada')) {
            return {
                label: 'Fechar string',
                description: 'Adiciona aspas no final da linha',
                action: 'close-string'
            };
        }
        
        // Undefined variable (suggestion to define)
        if (msg.includes('usada antes de ser definida')) {
            return {
                label: 'Definir variável',
                description: 'Adiciona definição da variável antes do uso',
                action: 'define-variable'
            };
        }
        
        return null;
    }
    
    /**
     * Apply quick fix for an error
     */
    applyQuickFix(error) {
        const quickFix = this.getQuickFix(error);
        if (!quickFix) return;
        
        const line = error.line - 1;
        const lineContent = this.editor.getLine(line);
        
        switch (quickFix.action) {
            case 'remove-unused-var':
                // Extract variable name from message
                const varMatch = error.message.match(/'([^']+)'/);
                if (varMatch) {
                    const varName = varMatch[1];
                    // Find and remove the line with the variable definition
                    const escapedVar = varName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                    const regex = new RegExp(`^\\s*${escapedVar}\\s*=.*$`, 'gm');
                    const newContent = lineContent.replace(regex, '');
                    this.editor.replaceRange(newContent, { line, ch: 0 }, { line, ch: lineContent.length });
                }
                break;
                
            case 'add-semicolon':
                // Add semicolon at end of line
                const trimmed = lineContent.trimEnd();
                if (!trimmed.endsWith(';')) {
                    this.editor.replaceRange(';', { line, ch: trimmed.length });
                }
                break;
                
            case 'close-string':
                // Find the unclosed string character
                const quoteMatch = error.message.match(/faltando (.)/);
                if (quoteMatch) {
                    const quote = quoteMatch[1];
                    this.editor.replaceRange(quote, { line, ch: lineContent.length });
                }
                break;
                
            case 'define-variable':
                // Extract variable name and add definition before current line
                const defineVarMatch = error.message.match(/'([^']+)'/);
                if (defineVarMatch) {
                    const varName = defineVarMatch[1];
                    const indent = lineContent.match(/^\s*/)[0];
                    this.editor.replaceRange(`${indent}${varName} = 0; // Auto-definida\n`, { line, ch: 0 });
                }
                break;
        }
        
        // Re-run linter after fix
        setTimeout(() => this.runLinter(), 100);
    }
    
    // Dialog Display
    displayMessage(message) {
        const content = document.getElementById('dialog-content');
        
        // Clear content if flagged (after 'next' button was clicked)
        if (this.shouldClearOnNextMes) {
            this.clearDialogContent();
            this.shouldClearOnNextMes = false;
        }
        
        // Remove placeholder
        const placeholder = content.querySelector('.dialog-placeholder');
        if (placeholder) placeholder.remove();
        
        // Parse color codes and formatting
        const formattedMsg = this.formatDialogMessage(message);
        
        const p = document.createElement('p');
        p.innerHTML = formattedMsg;
        content.appendChild(p);
        
        // Scroll to bottom
        content.scrollTop = content.scrollHeight;
    }
    
    formatDialogMessage(message) {
        // Handle rAthena color codes ^RRGGBB
        // First, split by color codes and process each part
        const colorRegex = /\^([0-9A-Fa-f]{6})/g;
        let result = '';
        let lastIndex = 0;
        let currentColor = null;
        let match;
        
        // Find all color codes and build the HTML
        const parts = [];
        let tempMessage = message;
        
        while ((match = colorRegex.exec(message)) !== null) {
            // Text before this color code
            const textBefore = message.slice(lastIndex, match.index);
            if (textBefore) {
                parts.push({ text: textBefore, color: currentColor });
            }
            // Update current color
            currentColor = '#' + match[1];
            lastIndex = match.index + match[0].length;
        }
        
        // Remaining text after last color code
        const remaining = message.slice(lastIndex);
        if (remaining) {
            parts.push({ text: remaining, color: currentColor });
        }
        
        // If no color codes found, just escape and return
        if (parts.length === 0) {
            return this.escapeHtml(message);
        }
        
        // Build the result HTML
        for (const part of parts) {
            const escapedText = this.escapeHtml(part.text);
            if (part.color) {
                result += `<span style="color: ${part.color}">${escapedText}</span>`;
            } else {
                result += escapedText;
            }
        }
        
        return result;
    }
    
    showNextButton() {
        const buttons = document.getElementById('dialog-buttons');
        buttons.innerHTML = `<button class="dialog-btn" id="btn-next"><i data-lucide="chevron-right" class="icon-sm"></i> ${i18n.t('dialog.next')}</button>`;
        
        // Reinicializar ícones Lucide
        lucide.createIcons();
        
        document.getElementById('btn-next').addEventListener('click', () => {
            buttons.innerHTML = '';
            // Mark that we should clear on next 'mes' command, not immediately
            // This allows menus to appear without clearing previous text
            this.shouldClearOnNextMes = true;
            this.interpreter.continueExecution();
        });
    }
    
    /**
     * Clear only the dialog content (not the entire dialog UI)
     */
    clearDialogContent() {
        const content = document.getElementById('dialog-content');
        content.innerHTML = '';
    }
    
    closeDialog() {
        const buttons = document.getElementById('dialog-buttons');
        buttons.innerHTML = `<button class="dialog-btn" id="btn-close">${i18n.t('dialog.close')}</button>`;
        
        document.getElementById('btn-close').addEventListener('click', () => {
            this.clearDialog();
            this.onExecutionEnd();
        });
    }
    
    showMenu(options) {
        const menu = document.getElementById('dialog-menu');
        menu.innerHTML = options.map((opt, idx) => `
            <div class="menu-option" data-index="${idx + 1}">
                <span class="menu-option-number">${idx + 1}</span>
                <span class="menu-option-text">${this.escapeHtml(opt)}</span>
            </div>
        `).join('');
        
        menu.querySelectorAll('.menu-option').forEach(item => {
            item.addEventListener('click', () => {
                const index = parseInt(item.dataset.index);
                menu.innerHTML = '';
                // Clear dialog content when user selects a menu option
                this.clearDialogContent();
                this.shouldClearOnNextMes = false;
                this.interpreter.selectMenuOption(index);
            });
        });
    }
    
    showInput(varName, type) {
        const inputDiv = document.getElementById('dialog-input');
        const inputField = document.getElementById('input-field');
        
        inputDiv.style.display = 'flex';
        inputField.placeholder = type === 'string' ? 'Digite um texto...' : 'Digite um número...';
        inputField.type = type === 'string' ? 'text' : 'number';
        inputField.value = '';
        inputField.dataset.varName = varName;
        inputField.focus();
    }
    
    submitInput() {
        const inputField = document.getElementById('input-field');
        const inputDiv = document.getElementById('dialog-input');
        
        const value = inputField.type === 'number' ? 
            parseInt(inputField.value) || 0 : 
            inputField.value;
        
        inputDiv.style.display = 'none';
        this.interpreter.submitInput(value);
    }
    
    clearDialog() {
        const content = document.getElementById('dialog-content');
        content.innerHTML = '<p class="dialog-placeholder">Execute um script para ver o diálogo aqui...</p>';
        
        document.getElementById('dialog-buttons').innerHTML = '';
        document.getElementById('dialog-menu').innerHTML = '';
        document.getElementById('dialog-input').style.display = 'none';
    }
    
    // Variables Display
    updateVariable(name, value) {
        this.updateVariablesDisplay();
    }
    
    updateVariablesDisplay(filter = 'all') {
        const container = document.getElementById('variables-container');
        const variables = this.interpreter ? this.interpreter.getVariables() : {};
        
        let filtered = Object.entries(variables);
        
        if (filter !== 'all') {
            filtered = filtered.filter(([name, value]) => {
                switch (filter) {
                    case 'scope': return name.startsWith('.@');
                    case 'npc': return name.startsWith('.') && !name.startsWith('.@');
                    case 'temp': return name.startsWith('@') && !name.startsWith('.@');
                    case 'global': return name.startsWith('$');
                    case 'perm': return !name.startsWith('.') && !name.startsWith('@') && !name.startsWith('$');
                    default: return true;
                }
            });
        }
        
        if (filtered.length === 0) {
            container.innerHTML = '<div class="variables-placeholder">Nenhuma variável definida</div>';
            return;
        }
        
        container.innerHTML = filtered.map(([name, value]) => {
            const isNumber = typeof value === 'number';
            const displayValue = Array.isArray(value) ? 
                `[${value.join(', ')}]` : 
                (typeof value === 'string' ? `"${value}"` : value);
            
            return `
                <div class="var-item">
                    <span class="var-name">${this.escapeHtml(name)}</span>
                    <span class="var-value ${isNumber ? 'number' : ''}">${this.escapeHtml(String(displayValue))}</span>
                </div>
            `;
        }).join('');
    }
    
    clearVariables() {
        const container = document.getElementById('variables-container');
        container.innerHTML = '<div class="variables-placeholder">Nenhuma variável definida</div>';
    }
    
    // Execution Log
    addLogEntry(entry) {
        const log = document.getElementById('execution-log');
        
        // Remove placeholder
        const placeholder = log.querySelector('.log-placeholder');
        if (placeholder) placeholder.remove();
        
        const div = document.createElement('div');
        div.className = `log-entry ${entry.type || 'info'}`;
        div.innerHTML = `
            <span class="log-line">[${entry.line || '?'}]</span>
            <span class="log-cmd">${this.escapeHtml(entry.command || '')}</span>
            <span class="log-msg">${this.escapeHtml(entry.message || '')}</span>
        `;
        log.appendChild(div);
        
        log.scrollTop = log.scrollHeight;
    }
    
    clearLog() {
        const log = document.getElementById('execution-log');
        log.innerHTML = '<div class="log-placeholder">Log de execução aparecerá aqui...</div>';
    }
    
    // Error Handling
    showRuntimeError(error) {
        this.addLogEntry({
            type: 'error',
            line: error.line,
            command: 'ERRO',
            message: error.message
        });
        
        if (error.line) {
            this.highlightLine(error.line);
        }
        
        this.updateStatus('error', 'Erro de execução');
    }
    
    onExecutionEnd() {
        this.isRunning = false;
        this.isPaused = false;
        this.clearHighlights();
        document.getElementById('btn-pause').disabled = true;
        this.updateStatus('ready', 'Concluído');
        
        this.addLogEntry({
            type: 'success',
            command: 'FIM',
            message: 'Execução finalizada'
        });
    }
    
    // ============================================
    // Theme Management
    // ============================================
    
    loadTheme() {
        const savedTheme = localStorage.getItem('rathena-ide-theme') || 'dark';
        this.setTheme(savedTheme);
    }
    
    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        this.setTheme(newTheme);
        localStorage.setItem('rathena-ide-theme', newTheme);
    }
    
    setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        
        // Refresh editor and minimap to apply theme changes
        if (this.editor) {
            setTimeout(() => {
                this.editor.refresh();
                // Update minimap colors
                if (this.refreshMinimap) {
                    this.refreshMinimap();
                }
            }, 50);
        }
    }
    
    // ============================================
    // Commands Modal
    // ============================================
    
    async loadCommandDocs(lang = 'en', forceReload = false) {
        this.commandDocsByLang = this.commandDocsByLang || {};
        this.commandDocsPromiseByLang = this.commandDocsPromiseByLang || {};
        
        if (forceReload) {
            delete this.commandDocsByLang[lang];
            delete this.commandDocsPromiseByLang[lang];
        }
        
        if (this.commandDocsByLang[lang]) return this.commandDocsByLang[lang];
        if (this.commandDocsPromiseByLang[lang]) return this.commandDocsPromiseByLang[lang];
        
        const fileName = lang === 'pt' ? 'script_commands_pt.txt' : 'script_commands.txt';
        const fallbackFile = 'script_commands.txt';
        
        const fetchDocs = (file) => fetch(file).then(response => {
            if (!response.ok) {
                throw new Error(`Falha ao carregar ${file}`);
            }
            return response.text();
        }).then(text => this.parseCommandDocs(text));
        
        this.commandDocsPromiseByLang[lang] = fetchDocs(fileName)
            .catch(error => {
                console.warn(`Erro ao carregar ${fileName}, tentando fallback:`, error);
                if (fileName !== fallbackFile) {
                    return fetchDocs(fallbackFile);
                }
                throw error;
            })
            .then(docs => {
                this.commandDocsByLang[lang] = docs || {};
                return this.commandDocsByLang[lang];
            })
            .catch(error => {
                console.error('Erro ao carregar documentação de comandos:', error);
                this.commandDocsByLang[lang] = {};
                return this.commandDocsByLang[lang];
            });
        
        return this.commandDocsPromiseByLang[lang];
    }
    
    parseCommandDocs(rawText) {
        const docs = {};
        const lines = rawText.split(/\r?\n/);
        let currentCommand = null;
        let buffer = [];
        
        const flush = () => {
            if (currentCommand) {
                docs[currentCommand.toLowerCase()] = buffer.join('\n').trim();
            }
            currentCommand = null;
            buffer = [];
        };
        
        for (const line of lines) {
            const trimmed = line.trim();
            
            if (/^-{5,}$/.test(trimmed)) {
                flush();
                continue;
            }
            
            if (!currentCommand) {
                const match = trimmed.match(/^\*([^\s(]+)(?:\([^)]*\))?/);
                if (match) {
                    const normalizedName = match[1].replace(/[;:]+$/, '').trim();
                    if (normalizedName) {
                        currentCommand = normalizedName;
                        buffer.push(line);
                    }
                }
                continue;
            }
            
            buffer.push(line);
        }
        
        flush();
        return docs;
    }
    
    extractSingleCommandDoc(rawText, cmd) {
        if (!rawText || !cmd) return null;
        
        const target = cmd.toLowerCase();
        const lines = rawText.split(/\r?\n/);
        let collecting = false;
        const buffer = [];
        
        for (const line of lines) {
            const trimmed = line.trim();
            
            if (/^-{5,}$/.test(trimmed)) {
                if (collecting) break;
                continue;
            }
            
            if (!collecting) {
                const match = trimmed.match(/^\*([^\s(]+)(?:\([^)]*\))?/);
                if (match) {
                    const name = match[1].replace(/[;:]+$/, '').trim().toLowerCase();
                    if (name === target) {
                        collecting = true;
                        buffer.push(line);
                    }
                }
            } else {
                buffer.push(line);
            }
        }
        
        return buffer.length ? buffer.join('\n').trim() : null;
    }
    
    extractCommandDocInfo(docText) {
        if (!docText) return {};
        
        const lines = docText.split('\n');
        const trimmedLines = lines.map(line => line.trim());
        const syntaxLine = trimmedLines.find(line => line.startsWith('*')) || trimmedLines.find(line => line.length > 0);
        const syntax = syntaxLine ? syntaxLine.replace(/^\*/, '').trim() : undefined;
        const startIndex = syntaxLine ? trimmedLines.indexOf(syntaxLine) + 1 : 0;
        
        const descriptionLines = [];
        const exampleLines = [];
        let collectingExamples = false;
        
        for (let i = startIndex; i < lines.length; i++) {
            const raw = lines[i];
            const trimmed = trimmedLines[i];
            
            if (!trimmed) {
                if (descriptionLines.length && !collectingExamples) {
                    collectingExamples = true;
                }
                continue;
            }
            
            const looksLikeExample = raw.startsWith('\t') || raw.startsWith('    ') || trimmed.startsWith('//');
            
            if (looksLikeExample) {
                collectingExamples = true;
            }
            
            if (collectingExamples) {
                exampleLines.push(raw);
            } else {
                descriptionLines.push(trimmed);
            }
        }
        
        const description = descriptionLines.join(' ');
        const example = exampleLines.join('\n').trim();
        
        return {
            syntax,
            description: description || undefined,
            example: example || undefined
        };
    }
    
    async showCommandDocumentation(cmd) {
        const docTitle = document.getElementById('command-doc-title');
        const docContent = document.getElementById('command-doc-content');
        const t = (key, params) => (typeof i18n !== 'undefined' && i18n?.t) ? i18n.t(key, params) : (params?.command ? key.replace('{command}', params.command) : key);
        
        if (!docTitle || !docContent) return;
        
        docTitle.textContent = cmd || t('commands.modal.selectCommandTitle');
        docContent.textContent = t('commands.modal.loading');
        
        try {
            const lang = (typeof i18n !== 'undefined' && i18n?.getLanguage) ? i18n.getLanguage() : 'en';
            let docs = await this.loadCommandDocs(lang);
            let docText = docs[cmd.toLowerCase()];
            
            // Tentativa de recarregar caso ainda não esteja no cache
            if (!docText) {
                docs = await this.loadCommandDocs(lang, true);
                docText = docs[cmd.toLowerCase()];
            }
            
            // Fallback: busca direta no arquivo se ainda não encontrado
            if (!docText) {
                const fileName = lang === 'pt' ? 'script_commands_pt.txt' : 'script_commands.txt';
                try {
                    const text = await fetch(fileName).then(r => r.text());
                    const single = this.extractSingleCommandDoc(text, cmd);
                    if (single) {
                        docText = single;
                        // Cacheia para futuras chamadas
                        docs[cmd.toLowerCase()] = single;
                        this.commandDocsByLang = this.commandDocsByLang || {};
                        this.commandDocsByLang[lang] = docs;
                    }
                } catch (err) {
                    console.warn('Falha no fallback de documentação:', err);
                }
            }
            
            if (docText) {
                docContent.textContent = docText;
            } else {
                docContent.textContent = t('commands.modal.notFound', { command: cmd });
            }
        } catch (error) {
            docContent.textContent = t('commands.modal.loadError');
        }
    }
    
    _slugifyCategory(name = '') {
        return name
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase()
            .replace(/&/g, 'e')
            .replace(/[^a-z0-9]+/g, '')
            || 'others';
    }
    
    _translateCategoryName(name = '', lang = 'pt') {
        const translations = {
            dialogo: { pt: 'Diálogo', en: 'Dialog' },
            menu: { pt: 'Menu', en: 'Menu' },
            variaveis: { pt: 'Variáveis', en: 'Variables' },
            fluxodecontrole: { pt: 'Fluxo de Controle', en: 'Control Flow' },
            subrotinas: { pt: 'Subrotinas', en: 'Subroutines' },
            itensobter: { pt: 'Itens - Obter', en: 'Items - Give' },
            itensremover: { pt: 'Itens - Remover', en: 'Items - Remove' },
            itenscontagem: { pt: 'Itens - Contagem', en: 'Items - Count' },
            itensinfo: { pt: 'Itens - Info', en: 'Items - Info' },
            equipamentos: { pt: 'Equipamentos', en: 'Equipment' },
            informacoesdojogador: { pt: 'Informações do Jogador', en: 'Player Info' },
            statusdopersonagem: { pt: 'Status do Personagem', en: 'Character Status' },
            warpetelporte: { pt: 'Warp e Teleporte', en: 'Warp & Teleport' },
            anunciosemensagens: { pt: 'Anúncios e Mensagens', en: 'Announcements & Messages' },
            curarecuperacao: { pt: 'Cura e Recuperação', en: 'Healing & Recovery' },
            skillseestatus: { pt: 'Skills e Status', en: 'Skills & Status' },
            efeitosvisuais: { pt: 'Efeitos Visuais', en: 'Visual Effects' },
            npcs: { pt: 'NPCs', en: 'NPCs' },
            timersdenpc: { pt: 'Timers de NPC', en: 'NPC Timers' },
            eventos: { pt: 'Eventos', en: 'Events' },
            monstros: { pt: 'Monstros', en: 'Monsters' },
            unidades: { pt: 'Unidades', en: 'Units' },
            jobsclasses: { pt: 'Jobs e Classes', en: 'Jobs & Classes' },
            guild: { pt: 'Guild', en: 'Guild' },
            party: { pt: 'Party', en: 'Party' },
            pet: { pt: 'Pet', en: 'Pet' },
            homunculus: { pt: 'Homunculus', en: 'Homunculus' },
            mercenary: { pt: 'Mercenary', en: 'Mercenary' },
            instancias: { pt: 'Instâncias', en: 'Instances' },
            quest: { pt: 'Quest', en: 'Quest' },
            battleground: { pt: 'Battleground', en: 'Battleground' },
            canal: { pt: 'Canal', en: 'Channel' },
            achievement: { pt: 'Achievement', en: 'Achievement' },
            waitingroom: { pt: 'Waiting Room', en: 'Waiting Room' },
            clan: { pt: 'Clan', en: 'Clan' },
            woegvg: { pt: 'WoE/GvG', en: 'WoE/GvG' },
            bonus: { pt: 'Bônus', en: 'Bonuses' },
            interface: { pt: 'Interface', en: 'Interface' },
            mapaecelulas: { pt: 'Mapa e Células', en: 'Map & Cells' },
            matematica: { pt: 'Matemática', en: 'Math' },
            strings: { pt: 'Strings', en: 'Strings' },
            sql: { pt: 'SQL', en: 'SQL' },
            regex: { pt: 'Regex', en: 'Regex' },
            tempo: { pt: 'Tempo', en: 'Time' },
            fame: { pt: 'Fama', en: 'Fame' },
            navegacao: { pt: 'Navegação', en: 'Navigation' },
            autoloot: { pt: 'Autoloot', en: 'Autoloot' },
            usuarios: { pt: 'Usuários', en: 'Users' },
            vending: { pt: 'Vending', en: 'Vending' },
            gmcommands: { pt: 'GM Commands', en: 'GM Commands' },
            configuracoes: { pt: 'Configurações', en: 'Settings' },
            outros: { pt: 'Outros', en: 'Others' },
            
            // Novas derivadas de documentação
            acoes: { pt: 'Ações', en: 'Actions' },
            anuncio: { pt: 'Anúncio', en: 'Announcement' },
            anuncios: { pt: 'Anúncios', en: 'Announcements' },
            aparencia: { pt: 'Aparência', en: 'Appearance' },
            area: { pt: 'Área', en: 'Area' },
        };
        
        const slug = this._slugifyCategory(name);
        const found = translations[slug];
        if (found) return lang === 'en' ? found.en : found.pt;
        return name || (lang === 'en' ? 'Others' : 'Outros');
    }
    
    buildCommandCategories(docCommands = []) {
        const map = new Map();
        const addCmd = (catName, cmd) => {
            const slug = this._slugifyCategory(catName || 'Outros');
            if (!map.has(slug)) {
                map.set(slug, { name: catName || 'Outros', commands: [] });
            }
            const entry = map.get(slug);
            if (!entry.commands.includes(cmd)) {
                entry.commands.push(cmd);
            }
        };
        
        // A partir do COMMANDS (fonte principal de verdade)
        if (typeof COMMANDS !== 'undefined' && COMMANDS) {
            for (const [cmd, def] of Object.entries(COMMANDS)) {
                addCmd(def.category || 'Outros', cmd);
            }
        }
        
        // Complementa com comandos encontrados na documentação mas não mapeados
        docCommands.forEach(cmd => {
            // Se já existe em algum grupo, pula
            for (const entry of map.values()) {
                if (entry.commands.includes(cmd)) return;
            }
            addCmd('Outros', cmd);
        });
        
        // Ordena comandos por nome dentro de cada categoria
        for (const entry of map.values()) {
            entry.commands.sort((a, b) => a.localeCompare(b));
        }
        
        // Ordena categorias alfabeticamente pelo nome exibido
        return Array.from(map.entries())
            .sort((a, b) => a[1].name.localeCompare(b[1].name))
            .map(([slug, data]) => ({ slug, ...data }));
    }
    
    async showCommandsModal() {
        const modal = document.getElementById('commands-modal');
        const commandsList = document.getElementById('commands-list');
        const t = (key, params) => (typeof i18n !== 'undefined' && i18n?.t) ? i18n.t(key, params) : (params?.command ? key.replace('{command}', params.command) : key);
        const modalTitle = modal?.querySelector('#commands-title-text');
        if (modalTitle) modalTitle.textContent = t('commands.modal.title');
        
        const searchInput = document.getElementById('commands-search');
        if (searchInput) searchInput.placeholder = t('commands.modal.searchPlaceholder');
        
        const docTitle = document.getElementById('command-doc-title');
        if (docTitle) docTitle.textContent = t('commands.modal.selectCommandTitle');
        
        const docContent = document.getElementById('command-doc-content');
        if (docContent) docContent.textContent = t('commands.modal.selectCommandDescription');
        
        const lang = (typeof i18n !== 'undefined' && i18n?.getLanguage) ? i18n.getLanguage() : 'en';
        let docCommands = [];
        try {
            const docs = await this.loadCommandDocs(lang);
            docCommands = Object.keys(docs || {});
        } catch (e) {
            console.warn('Não foi possível carregar docs para categorizar:', e);
        }
        
        const categories = this.buildCommandCategories(docCommands);
        const uniqueTotal = new Set(categories.flatMap(cat => cat.commands)).size;
        const countEl = document.getElementById('commands-count');
        if (countEl) {
            const countLabel = lang === 'en' ? 'commands' : 'comandos';
            countEl.textContent = uniqueTotal ? ` · ${uniqueTotal} ${countLabel}` : '';
        }
        const countPill = document.getElementById('commands-count-pill');
        if (countPill) {
            const countLabel = lang === 'en' ? 'commands' : 'comandos';
            countPill.textContent = uniqueTotal ? `${uniqueTotal} ${countLabel}` : '';
        }
        if (modalTitle) {
            const baseTitle = t('commands.modal.title');
            const countLabel = lang === 'en' ? 'commands' : 'comandos';
            modalTitle.textContent = uniqueTotal ? `${baseTitle} · ${uniqueTotal} ${countLabel}` : baseTitle;
        }
        
        let html = '';
        for (const category of categories) {
            let label = this._translateCategoryName(category.name || category.slug, lang);
            html += `
                <div class="commands-category">
                    <div class="commands-category-title">${label}</div>
                    <div class="commands-grid">
                        ${category.commands.map(cmd => `<div class="command-item" data-cmd="${cmd}">${cmd}</div>`).join('')}
                    </div>
                </div>
            `;
        }
        
        commandsList.innerHTML = html;
        
        // Add click handlers to exibir documentação
        commandsList.querySelectorAll('.command-item').forEach(item => {
            item.addEventListener('click', () => {
                if (this.selectedCommandItem) {
                    this.selectedCommandItem.classList.remove('active');
                }
                this.selectedCommandItem = item;
                item.classList.add('active');
                
                const cmd = item.dataset.cmd;
                this.showCommandDocumentation(cmd);
            });
        });
        
        modal.style.display = 'flex';
        document.getElementById('commands-search').focus();
    }
    
    closeCommandsModal() {
        document.getElementById('commands-modal').style.display = 'none';
        document.getElementById('commands-search').value = '';
        this.filterCommands('');
        
        if (this.selectedCommandItem) {
            this.selectedCommandItem.classList.remove('active');
            this.selectedCommandItem = null;
        }
        
        const docTitle = document.getElementById('command-doc-title');
        const docContent = document.getElementById('command-doc-content');
        
        if (docTitle) docTitle.textContent = 'Selecione um comando';
        if (docContent) docContent.textContent = 'Selecione um comando para ver a documentação completa.';
    }
    
    filterCommands(searchTerm) {
        const items = document.querySelectorAll('.command-item');
        const term = searchTerm.toLowerCase();
        
        items.forEach(item => {
            const cmd = item.dataset.cmd.toLowerCase();
            if (cmd.includes(term)) {
                item.classList.remove('hidden');
            } else {
                item.classList.add('hidden');
            }
        });
        
        // Hide empty categories
        document.querySelectorAll('.commands-category').forEach(cat => {
            const visibleItems = cat.querySelectorAll('.command-item:not(.hidden)');
            cat.style.display = visibleItems.length > 0 ? 'block' : 'none';
        });
    }
    
    insertCommandInEditor(cmd) {
        const cursor = this.editor.getCursor();
        const templates = {
            'mes': 'mes "";',
            'next': 'next;',
            'close': 'close;',
            'menu': 'menu "Opção 1",L_Op1,"Opção 2",L_Op2;',
            'select': 'select("Opção 1:Opção 2:Opção 3")',
            'input': 'input .@var;',
            'set': 'set .@var, 0;',
            'setarray': 'setarray .@arr[0], 1, 2, 3;',
            'if': 'if () {\n    \n}',
            'for': 'for (set .@i, 0; .@i < 10; set .@i, .@i + 1) {\n    \n}',
            'while': 'while () {\n    \n}',
            'switch': 'switch () {\n    case 1:\n        break;\n    default:\n        break;\n}',
            'getitem': 'getitem 501, 1;',
            'delitem': 'delitem 501, 1;',
            'warp': 'warp "prontera", 150, 180;',
            'announce': 'announce "Mensagem", bc_all;',
            'callfunc': 'callfunc "NomeFuncao";',
            'callsub': 'callsub L_Sub;'
        };
        
        const text = templates[cmd] || cmd + ';';
        this.editor.replaceRange(text, cursor);
        this.editor.focus();
    }
    
    // ============================================
    // Variable Management
    // ============================================
    
    showAddVarForm() {
        document.getElementById('add-var-form').style.display = 'flex';
        document.getElementById('var-name-input').focus();
    }
    
    hideAddVarForm() {
        document.getElementById('add-var-form').style.display = 'none';
        document.getElementById('var-name-input').value = '';
        document.getElementById('var-value-input').value = '';
    }
    
    addVariable() {
        const nameInput = document.getElementById('var-name-input');
        const valueInput = document.getElementById('var-value-input');
        
        const name = nameInput.value.trim();
        let value = valueInput.value.trim();
        
        if (!name) {
            nameInput.focus();
            return;
        }
        
        // Determine type (string if starts/ends with quotes or var name ends with $)
        const isString = name.endsWith('$') || 
                        (value.startsWith('"') && value.endsWith('"')) ||
                        (value.startsWith("'") && value.endsWith("'"));
        
        if (isString) {
            // Remove quotes if present
            if ((value.startsWith('"') && value.endsWith('"')) ||
                (value.startsWith("'") && value.endsWith("'"))) {
                value = value.slice(1, -1);
            }
        } else {
            // Try to parse as number
            const numVal = parseInt(value);
            value = isNaN(numVal) ? value : numVal;
        }
        
        // Add to interpreter variables
        if (this.interpreter) {
            this.interpreter.setVariable(name, value);
        } else {
            // Store in a local map if interpreter not running
            if (!this.manualVariables) {
                this.manualVariables = {};
            }
            this.manualVariables[name] = value;
        }
        
        this.hideAddVarForm();
        this.updateVariablesDisplay();
    }
    
    // Override updateVariablesDisplay to include manual variables
    updateVariablesDisplay(filter = 'all') {
        const container = document.getElementById('variables-container');
        let variables = this.interpreter ? this.interpreter.getVariables() : {};
        
        // Merge with manual variables
        if (this.manualVariables) {
            variables = { ...this.manualVariables, ...variables };
        }
        
        let filtered = Object.entries(variables);
        
        if (filter !== 'all') {
            filtered = filtered.filter(([name, value]) => {
                switch (filter) {
                    case 'scope': return name.startsWith('.@');
                    case 'npc': return name.startsWith('.') && !name.startsWith('.@');
                    case 'temp': return name.startsWith('@') && !name.startsWith('.@');
                    case 'global': return name.startsWith('$');
                    case 'perm': return !name.startsWith('.') && !name.startsWith('@') && !name.startsWith('$');
                    default: return true;
                }
            });
        }
        
        if (filtered.length === 0) {
            container.innerHTML = '<div class="variables-placeholder">Nenhuma variável definida</div>';
            return;
        }
        
        container.innerHTML = filtered.map(([name, value]) => {
            const isNumber = typeof value === 'number';
            const displayValue = Array.isArray(value) ? 
                `[${value.join(', ')}]` : 
                (typeof value === 'string' ? `"${value}"` : value);
            
            return `
                <div class="var-item" data-var-name="${this.escapeHtml(name)}">
                    <span class="var-name">${this.escapeHtml(name)}</span>
                    <span class="var-value ${isNumber ? 'number' : ''}">${this.escapeHtml(String(displayValue))}</span>
                </div>
            `;
        }).join('');
        
        // Add click to edit functionality
        container.querySelectorAll('.var-item').forEach(item => {
            item.addEventListener('dblclick', () => this.editVariable(item));
        });
    }
    
    editVariable(item) {
        const varName = item.dataset.varName;
        const valueSpan = item.querySelector('.var-value');
        const currentValue = valueSpan.textContent;
        
        // Create input for editing
        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'var-edit-input';
        input.value = currentValue.replace(/^"|"$/g, ''); // Remove quotes
        
        valueSpan.replaceWith(input);
        item.classList.add('editing');
        input.focus();
        input.select();
        
        const saveEdit = () => {
            let newValue = input.value;
            const isString = varName.endsWith('$');
            
            if (!isString) {
                const numVal = parseInt(newValue);
                newValue = isNaN(numVal) ? newValue : numVal;
            }
            
            // Update variable
            if (this.interpreter) {
                this.interpreter.setVariable(varName, newValue);
            }
            if (this.manualVariables) {
                this.manualVariables[varName] = newValue;
            } else {
                this.manualVariables = { [varName]: newValue };
            }
            
            this.updateVariablesDisplay(document.getElementById('var-scope-filter').value);
        };
        
        input.addEventListener('blur', saveEdit);
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                input.blur();
            }
        });
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.updateVariablesDisplay(document.getElementById('var-scope-filter').value);
            }
        });
    }
    
    // ============================================
    // Shop Viewer
    // ============================================
    
    /**
     * Close shop modal
     */
    closeShopModal() {
        document.getElementById('shop-modal').style.display = 'none';
    }
    
    /**
     * Find and add shop widgets to editor
     */
    addShopWidgets() {
        // Clear existing widgets
        if (this.shopWidgets) {
            this.shopWidgets.forEach(widget => widget.clear());
        }
        this.shopWidgets = [];
        
        const code = this.editor.getValue();
        const lines = code.split('\n');
        
        // Find shop definitions using regex
        const shopRegex = /^([^\t]+)\t+shop\t+([^\t]+)\t+(\d+|[A-Z_]+)(?:,(-?\d+))?(?:,(.*?))?$/;
        const traderRegex = /^([^\t]+)\t+trader\t+([^\t]+)\t+(\d+|[A-Z_]+)(?:,(-?\d+))?(?:,(.*?))?$/;
        
        for (let i = 0; i < lines.length; i++) {
            const line = lines[i].trim();
            let match = line.match(shopRegex) || line.match(traderRegex);
            
            if (match || line.includes('\tshop\t') || line.includes('\ttrader\t')) {
                // Parse shop data
                const shopData = this.parseShopLine(line, i + 1);
                if (shopData) {
                    this.addShopWidget(i, shopData);
                }
            }
        }
    }
    
    /**
     * Parse a shop line to extract items
     */
    parseShopLine(line, lineNum) {
        const parts = line.split('\t');
        if (parts.length < 3) return null;
        
        const typeIdx = parts.findIndex(p => p === 'shop' || p === 'trader');
        if (typeIdx === -1) return null;
        
        const location = parts[0] || '';
        const type = parts[typeIdx];
        const name = parts[typeIdx + 1] || 'Shop';
        
        // Parse items - they come after the sprite ID
        let items = [];
        const remainingParts = parts.slice(typeIdx + 2).join('\t');
        
        // Items are separated by commas, format: itemId:price or itemId:price:qty
        const itemPart = remainingParts.split(',').slice(1); // Skip sprite ID
        
        for (const item of itemPart) {
            const itemMatch = item.trim().match(/(\d+):(-?\d+)(?::(\d+))?/);
            if (itemMatch) {
                items.push({
                    id: parseInt(itemMatch[1]),
                    price: parseInt(itemMatch[2]),
                    qty: itemMatch[3] ? parseInt(itemMatch[3]) : null
                });
            }
        }
        
        return {
            name: name.replace(/#.*$/, '').trim(),
            location,
            type,
            items,
            line: lineNum
        };
    }
    
    /**
     * Add a shop widget to a line
     */
    addShopWidget(lineNum, shopData) {
        const widget = document.createElement('span');
        widget.className = 'shop-line-widget';
        widget.innerHTML = `<button class="shop-btn" title="Ver itens do shop"><span class="shop-btn-icon">ðŸ›’</span> Ver Shop</button>`;
        
        widget.querySelector('.shop-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            this.showShopModal(shopData);
        });
        
        // Add widget to the end of the line
        const lineWidget = this.editor.addLineWidget(lineNum, widget, {
            coverGutter: false,
            noHScroll: true,
            above: false,
            handleMouseEvents: true
        });
        
        this.shopWidgets.push(lineWidget);
    }
    
    /**
     * Show shop modal with items
     */
    showShopModal(shopData) {
        const modal = document.getElementById('shop-modal');
        const nameEl = document.getElementById('shop-name');
        const list = document.getElementById('shop-items-list');
        
        nameEl.textContent = shopData.name;
        
        if (shopData.items.length === 0) {
            list.innerHTML = '<p style="text-align: center; color: var(--text-muted);">Nenhum item encontrado neste shop.</p>';
        } else {
            let html = `
                <table class="shop-items-table">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Item ID</th>
                            <th>Preço</th>
                            ${shopData.items.some(i => i.qty !== null) ? '<th>Quantidade</th>' : ''}
                        </tr>
                    </thead>
                    <tbody>
            `;
            
            shopData.items.forEach((item, idx) => {
                const priceClass = item.price === -1 ? 'custom' : '';
                const priceText = item.price === -1 ? 'Preço padrão' : item.price.toLocaleString() + ' z';
                
                html += `
                    <tr>
                        <td>${idx + 1}</td>
                        <td class="shop-item-id">${item.id}</td>
                        <td class="shop-item-price ${priceClass}">${priceText}</td>
                        ${shopData.items.some(i => i.qty !== null) ? `<td>${item.qty !== null ? item.qty : 'âË†Å¾'}</td>` : ''}
                    </tr>
                `;
            });
            
            html += '</tbody></table>';
            list.innerHTML = html;
        }
        
        modal.style.display = 'flex';
    }
    
    /**
     * Refresh shop widgets when code changes
     */
    refreshShopWidgets() {
        // Debounce the refresh
        if (this.shopWidgetTimeout) {
            clearTimeout(this.shopWidgetTimeout);
        }
        this.shopWidgetTimeout = setTimeout(() => {
            this.addShopWidgets();
        }, 1000);
    }
    
    // ============================================
    // AUTOCOMPLETE INTELIGENTE
    // ============================================
    
    showAutocomplete(cm) {
        const cursor = cm.getCursor();
        const token = cm.getTokenAt(cursor);
        const word = token.string;
        
        if (word.length < 1) return;
        
        const hints = this.getCompletionHints(word, cm);
        
        if (hints.length === 0) return;
        
        cm.showHint({
            hint: () => ({
                list: hints,
                from: CodeMirror.Pos(cursor.line, token.start),
                to: CodeMirror.Pos(cursor.line, token.end)
            }),
            completeSingle: false
        });
        
        // Track command usage when a hint is picked
        CodeMirror.on(cm, 'endCompletion', () => {
            setTimeout(() => {
                const newToken = cm.getTokenAt(cm.getCursor());
                const completed = newToken.string;
                if (COMMANDS[completed]) {
                    this.trackCommandUsage(completed);
                }
            }, 50);
        });
    }
    
    getCompletionHints(word, cm) {
        const hints = [];
        const wordLower = word.toLowerCase();
        
        // Snippets (high priority)
        if (this.snippetManager) {
            const snippets = this.snippetManager.searchSnippets(word);
            snippets.forEach(snippet => {
                hints.push({
                    text: snippet.trigger,
                    displayText: snippet.label,
                    className: 'hint-snippet',
                    priority: snippet.priority || 10,
                    snippet: snippet,
                    render: (elt, data, cur) => {
                        elt.innerHTML = `<span class="hint-snippet-icon"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg></span><span class="hint-snippet">${snippet.trigger}</span> <span style="color: var(--text-muted); font-size: 0.9em">${snippet.category || ''}</span>`;
                    },
                    hint: (cm, data, completion) => {
                        // Custom hint function to insert snippet
                        this.insertSnippet(cm, completion.snippet);
                    }
                });
            });
        }
        
        // Built-in Variables (highest priority for exact matches)
        if (typeof BUILTIN_VARIABLES !== 'undefined') {
            BUILTIN_VARIABLES.forEach(varInfo => {
                if (varInfo.name.toLowerCase().startsWith(wordLower)) {
                    hints.push({
                        text: varInfo.name,
                        displayText: `${varInfo.name} - ${varInfo.description}`,
                        className: 'hint-builtin-var',
                        priority: 20, // Very high priority
                        render: (elt, data, cur) => {
                            elt.innerHTML = `<span class="hint-builtin-icon">ðŸ”·</span><span class="hint-builtin-var">${cur.text}</span> <span style="color: var(--text-muted); font-size: 0.9em">${varInfo.type}</span>`;
                        }
                    });
                }
            });
        }
        
        // Job Constants
        if (typeof JOB_CONSTANTS !== 'undefined') {
            JOB_CONSTANTS.forEach(job => {
                if (job.name.toLowerCase().startsWith(wordLower)) {
                    hints.push({
                        text: job.name,
                        displayText: `${job.name} - ${job.description}`,
                        className: 'hint-constant',
                        priority: 18,
                        render: (elt, data, cur) => {
                            elt.innerHTML = `<span class="hint-constant-icon">👤</span><span class="hint-constant">${cur.text}</span> <span style="color: var(--text-muted); font-size: 0.9em">${job.description}</span>`;
                        }
                    });
                }
            });
        }
        
        // Status Constants
        if (typeof STATUS_CONSTANTS !== 'undefined') {
            STATUS_CONSTANTS.forEach(status => {
                if (status.name.toLowerCase().startsWith(wordLower)) {
                    hints.push({
                        text: status.name,
                        displayText: `${status.name} - ${status.description}`,
                        className: 'hint-constant',
                        priority: 18,
                        render: (elt, data, cur) => {
                            elt.innerHTML = `<span class="hint-constant-icon">⚡</span><span class="hint-constant">${cur.text}</span> <span style="color: var(--text-muted); font-size: 0.9em">${status.description}</span>`;
                        }
                    });
                }
            });
        }
        
        // Mapflag Constants
        if (typeof MAPFLAG_CONSTANTS !== 'undefined') {
            MAPFLAG_CONSTANTS.forEach(flag => {
                if (flag.name.toLowerCase().startsWith(wordLower)) {
                    hints.push({
                        text: flag.name,
                        displayText: `${flag.name} - ${flag.description}`,
                        className: 'hint-constant',
                        priority: 17,
                        render: (elt, data, cur) => {
                            elt.innerHTML = `<span class="hint-constant-icon">🗺️</span><span class="hint-constant">${cur.text}</span> <span style="color: var(--text-muted); font-size: 0.9em">${flag.description}</span>`;
                        }
                    });
                }
            });
        }
        
        // Commands with usage tracking
        Object.keys(COMMANDS).forEach(cmd => {
            if (cmd.toLowerCase().startsWith(wordLower)) {
                const info = COMMANDS[cmd];
                const usage = this.commandUsage[cmd] || 0;
                hints.push({
                    text: cmd,
                    displayText: `${cmd} - ${info.category || 'Comando'}`,
                    className: 'hint-command',
                    usage: usage,
                    priority: usage > 0 ? 10 + usage : 5, // Higher priority for used commands
                    render: (elt, data, cur) => {
                        elt.innerHTML = `<span class="hint-command">${cur.text}</span> <span style="color: var(--text-muted); font-size: 0.9em">${info.category || ''}</span>`;
                    }
                });
            }
        });
        
        // Labels from current code (high priority - local context)
        const labels = this.findLabelsInCode(cm.getValue());
        labels.forEach(label => {
            if (label.toLowerCase().startsWith(wordLower)) {
                hints.push({
                    text: label,
                    displayText: `${label} - Label`,
                    className: 'hint-label',
                    priority: 15 // Higher than commands
                });
            }
        });
        
        // Variables from current code and manual (high priority - local context)
        const variables = this.findVariablesInCode(cm.getValue());
        variables.forEach(varName => {
            if (varName.toLowerCase().startsWith(wordLower)) {
                hints.push({
                    text: varName,
                    displayText: `${varName} - Variável`,
                    className: 'hint-variable',
                    priority: 14
                });
            }
        });
        
        // Keywords
        const keywords = ['if', 'else', 'for', 'while', 'do', 'switch', 'case', 'default', 'break', 'function', 'return', 'end', 'goto', 'callfunc', 'callsub', 'getarg'];
        keywords.forEach(kw => {
            if (kw.startsWith(wordLower)) {
                hints.push({
                    text: kw,
                    displayText: `${kw} - Keyword`,
                    className: 'hint-keyword',
                    priority: 8
                });
            }
        });
        
        // Sort by priority (desc), then by usage (desc), then alphabetically
        hints.sort((a, b) => {
            const priorityDiff = (b.priority || 0) - (a.priority || 0);
            if (priorityDiff !== 0) return priorityDiff;
            
            const usageDiff = (b.usage || 0) - (a.usage || 0);
            if (usageDiff !== 0) return usageDiff;
            
            return a.text.localeCompare(b.text);
        });
        
        // Limit results
        return hints.slice(0, 20);
    }
    
    // Track command usage for intelligent ranking
    trackCommandUsage(command) {
        this.commandUsage[command] = (this.commandUsage[command] || 0) + 1;
        this.saveCommandUsage();
    }
    
    loadCommandUsage() {
        const saved = localStorage.getItem('rathena-ide-command-usage');
        return saved ? JSON.parse(saved) : {};
    }
    
    saveCommandUsage() {
        localStorage.setItem('rathena-ide-command-usage', JSON.stringify(this.commandUsage));
    }
    
    // ============================================
    // SNIPPET METHODS
    // ============================================
    
    insertSnippet(cm, snippet) {
        if (!this.snippetManager) return;
        
        this.snippetManager.insertSnippet(cm, snippet);
    }
    
    handleTabKey(cm) {
        // If snippet is active, move to next tab stop
        if (this.snippetManager && this.snippetManager.isActive()) {
            const moved = this.snippetManager.nextTabStop();
            if (moved) {
                return;
            }
        }
        
        // Otherwise, do normal tab behavior
        if (cm.somethingSelected()) {
            cm.indentSelection("add");
        } else {
            cm.replaceSelection("\t", "end");
        }
    }
    
    handleShiftTabKey(cm) {
        // If snippet is active, move to previous tab stop
        if (this.snippetManager && this.snippetManager.isActive()) {
            const moved = this.snippetManager.previousTabStop();
            if (moved) {
                return;
            }
        }
        
        // Otherwise, do normal shift-tab behavior
        cm.indentSelection("subtract");
    }
    
    handleEscapeKey(cm) {
        // If snippet is active, finish it
        if (this.snippetManager && this.snippetManager.isActive()) {
            this.snippetManager.finishSnippet();
            return;
        }
    }
    
    findLabelsInCode(code) {
        const labels = [];
        const labelRegex = /^([A-Za-z_][A-Za-z0-9_]*):/gm;
        let match;
        while ((match = labelRegex.exec(code)) !== null) {
            if (!labels.includes(match[1])) {
                labels.push(match[1]);
            }
        }
        return labels;
    }
    
    findVariablesInCode(code) {
        const variables = new Set();
        // Various variable patterns
        const patterns = [
            /\.@([A-Za-z_][A-Za-z0-9_]*\$?)/g,  // .@var
            /@([A-Za-z_][A-Za-z0-9_]*\$?)/g,     // @var
            /\$@?([A-Za-z_][A-Za-z0-9_]*\$?)/g,  // $var, $@var
            /\.([A-Za-z_][A-Za-z0-9_]*\$?)/g,    // .var
            /'([A-Za-z_][A-Za-z0-9_]*\$?)/g      // 'var
        ];
        
        patterns.forEach(pattern => {
            let match;
            while ((match = pattern.exec(code)) !== null) {
                const prefix = match[0].charAt(0) === '.' && match[0].charAt(1) === '@' ? '.@' :
                              match[0].charAt(0) === '$' && match[0].charAt(1) === '@' ? '$@' :
                              match[0].charAt(0);
                variables.add(prefix + match[1]);
            }
        });
        
        return Array.from(variables);
    }
    
    // ============================================
    // CONTEXT MENU (RIGHT-CLICK)
    // ============================================
    
    setupContextMenu() {
        const contextMenu = document.getElementById('context-menu');
        const colorizeItem = document.getElementById('context-colorize');
        this.contextMenuData = null;
        
        // Right-click on editor
        this.editor.getWrapperElement().addEventListener('contextmenu', (e) => {
            e.preventDefault();
            
            const coords = this.editor.coordsChar({ left: e.clientX, top: e.clientY });
            const token = this.editor.getTokenAt(coords);
            const selection = this.editor.getSelection();
            const lineContent = this.editor.getLine(coords.line);
            
            // Check if we're inside a mes/message string with selection
            const isInMesString = this.isInsideMesString(lineContent, coords.ch);
            const hasSelection = selection && selection.length > 0;
            
            // Show/hide colorize option
            if (colorizeItem) {
                colorizeItem.style.display = (isInMesString && hasSelection) ? 'flex' : 'none';
            }
            
            let tokenStr = '';
            if (!token || !token.string || token.string.trim() === '') {
                // Still show menu if there's a selection in a mes string
                if (isInMesString && hasSelection) {
                    this.contextMenuData = { token: selection, type: 'string', coords, isInMes: true };
                    tokenStr = selection;
                } else {
                    // Show basic menu without token-specific options
                    this.contextMenuData = { token: '', type: '', coords, isInMes: false };
                    tokenStr = '';
                }
            } else {
                tokenStr = token.string.trim();
                this.contextMenuData = { token: tokenStr, type: token.type, coords, isInMes: isInMesString };
            }
            
            // Update context menu items based on availability
            this.updateContextMenuItems(tokenStr);
            
            // Position and show menu
            contextMenu.style.left = e.clientX + 'px';
            contextMenu.style.top = e.clientY + 'px';
            contextMenu.style.display = 'block';
            
            // Initialize icons
            if (typeof lucide !== 'undefined') lucide.createIcons();
            
            // Adjust if menu goes off screen
            const menuRect = contextMenu.getBoundingClientRect();
            if (menuRect.right > window.innerWidth) {
                contextMenu.style.left = (e.clientX - menuRect.width) + 'px';
            }
            if (menuRect.bottom > window.innerHeight) {
                contextMenu.style.top = (e.clientY - menuRect.height) + 'px';
            }
        });
        
        // Click on menu item
        contextMenu.querySelectorAll('.context-menu-item').forEach(item => {
            item.addEventListener('click', () => {
                if (item.classList.contains('disabled')) return;
                const action = item.dataset.action;
                this.handleContextMenuAction(action);
                this.hideContextMenu();
            });
        });
        
        // Hide menu on mousedown anywhere (more reliable than click)
        document.addEventListener('mousedown', (e) => {
            if (!contextMenu.contains(e.target) && e.button !== 2) {
                this.hideContextMenu();
            }
        });
        
        // Hide menu on scroll
        this.editor.on('scroll', () => this.hideContextMenu());
        
        // Hide menu on any key press
        document.addEventListener('keydown', () => this.hideContextMenu());
    }
    
    // Update context menu items based on token availability
    updateContextMenuItems(token) {
        const referenceItem = document.querySelector('[data-action="reference"]');
        const gotoDefItem = document.querySelector('[data-action="goto-definition"]');
        const peekDefItem = document.querySelector('[data-action="peek-definition"]');
        const findUsagesItem = document.querySelector('[data-action="find-usages"]');
        
        // Check if token has a command reference
        const hasReference = token && (
            (typeof COMMANDS !== 'undefined' && COMMANDS[token]) ||
            token.match(/^[\.\$@']/)
        );
        
        // Check if token has a definition (label or function)
        const hasDefinition = token && this.findDefinitionLine(token) !== -1;
        
        // Check if token has usages
        const hasUsages = token && this.countReferences(token) > 0;
        
        // Update reference item
        if (referenceItem) {
            if (hasReference) {
                referenceItem.classList.remove('disabled');
                referenceItem.title = '';
            } else {
                referenceItem.classList.add('disabled');
                referenceItem.title = 'Nenhuma referência disponível';
            }
        }
        
        // Update goto definition item
        if (gotoDefItem) {
            if (hasDefinition) {
                gotoDefItem.classList.remove('disabled');
                gotoDefItem.title = '';
            } else {
                gotoDefItem.classList.add('disabled');
                gotoDefItem.title = 'Nenhuma definição encontrada';
            }
        }
        
        // Update peek definition item
        if (peekDefItem) {
            if (hasDefinition) {
                peekDefItem.classList.remove('disabled');
                peekDefItem.title = '';
            } else {
                peekDefItem.classList.add('disabled');
                peekDefItem.title = 'Nenhuma definição encontrada';
            }
        }
        
        // Update find usages item
        if (findUsagesItem) {
            if (hasUsages) {
                findUsagesItem.classList.remove('disabled');
                findUsagesItem.title = '';
            } else {
                findUsagesItem.classList.add('disabled');
                findUsagesItem.title = 'Nenhum uso encontrado';
            }
        }
    }
    
    // Find definition line for a token (label or function)
    findDefinitionLine(token) {
        const code = this.editor.getValue();
        const lines = code.split('\n');
        
        // Search for label definition (token:)
        const labelPattern = new RegExp(`^\\s*${this.escapeRegex(token)}:`);
        
        // Search for function definition
        const funcPattern = new RegExp(`function\\s+script\\s+${this.escapeRegex(token)}\\s*\\{?`);
        
        for (let i = 0; i < lines.length; i++) {
            if (labelPattern.test(lines[i]) || funcPattern.test(lines[i])) {
                return i;
            }
        }
        
        return -1;
    }
    
    // Count references to a token
    countReferences(token) {
        const code = this.editor.getValue();
        const pattern = new RegExp(`\\b${this.escapeRegex(token)}\\b`, 'g');
        const matches = code.match(pattern);
        return matches ? matches.length : 0;
    }
    
    // Escape special regex characters
    escapeRegex(str) {
        return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }
    
    // Check if cursor position is inside a mes/message/npctalk string
    isInsideMesString(lineContent, cursorPos) {
        // Check if line starts with mes, message, npctalk, etc.
        const mesPatterns = /^\s*(mes|mesf|message|npctalk|announce|dispbottom|mapannounce|areaannounce)\s+"/;
        if (!mesPatterns.test(lineContent)) {
            return false;
        }
        
        // Find the position of the string content
        const quoteStart = lineContent.indexOf('"');
        const quoteEnd = lineContent.lastIndexOf('"');
        
        if (quoteStart === -1 || quoteEnd === -1 || quoteStart === quoteEnd) {
            return false;
        }
        
        // Check if cursor is between the quotes
        return cursorPos > quoteStart && cursorPos < quoteEnd;
    }
    
    hideContextMenu() {
        document.getElementById('context-menu').style.display = 'none';
        this.contextMenuData = null;
    }
    
    handleContextMenuAction(action) {
        if (!this.contextMenuData && !action.startsWith('wrap-') && action !== 'toggle-block-comment' && action !== 'format-code') return;
        
        const token = this.contextMenuData?.token;
        
        switch (action) {
            case 'reference':
                this.showCommandReference(token);
                break;
            case 'goto-definition':
                this.goToDefinition(token);
                break;
            case 'peek-definition':
                this.peekDefinition(token);
                break;
            case 'find-usages':
                this.findAllReferences(token);
                break;
            case 'copy':
                navigator.clipboard.writeText(this.editor.getSelection() || token);
                break;
            case 'cut':
                navigator.clipboard.writeText(this.editor.getSelection());
                this.editor.replaceSelection('');
                break;
            case 'paste':
                navigator.clipboard.readText().then(text => {
                    this.editor.replaceSelection(text);
                });
                break;
            case 'colorize-text':
                this.showColorPicker();
                break;
            case 'toggle-block-comment':
                this.toggleBlockComment();
                break;
            case 'format-code':
                this.formatCode();
                break;
            case 'wrap-if':
                this.wrapSelection('if (/* condição */) {\n', '\n}');
                break;
            case 'wrap-else':
                this.wrapSelection('else {\n', '\n}');
                break;
            case 'wrap-while':
                this.wrapSelection('while (/* condição */) {\n', '\n}');
                break;
            case 'wrap-for':
                this.wrapSelection('for (.@i = 0; .@i < /* limite */; .@i++) {\n', '\n}');
                break;
            case 'wrap-switch':
                this.wrapSelection('switch (/* expressão */) {\n    case 1:\n', '\n        break;\n    default:\n        break;\n}');
                break;
            case 'wrap-function':
                this.wrapSelection('function\tscript\t/* Nome */\t{\n', '\n}');
                break;
        }
    }
    
    // Wrap selection with prefix and suffix
    wrapSelection(prefix, suffix) {
        const selection = this.editor.getSelection();
        if (!selection) {
            this.editor.replaceSelection(prefix + '\t' + suffix);
            return;
        }
        
        const from = this.editor.getCursor('from');
        const indentedSelection = selection.split('\n').map(line => '\t' + line).join('\n');
        this.editor.replaceSelection(prefix + indentedSelection + suffix);
        
        // Move cursor to placeholder
        const newContent = prefix + indentedSelection + suffix;
        const placeholderMatch = newContent.match(/\/\*.*?\*\//);
        if (placeholderMatch) {
            const startPos = this.editor.posFromIndex(
                this.editor.indexFromPos(from) + newContent.indexOf(placeholderMatch[0])
            );
            const endPos = this.editor.posFromIndex(
                this.editor.indexFromPos(from) + newContent.indexOf(placeholderMatch[0]) + placeholderMatch[0].length
            );
            this.editor.setSelection(startPos, endPos);
        }
    }
    
    // Toggle block comment /* */
    toggleBlockComment() {
        const selection = this.editor.getSelection();
        const from = this.editor.getCursor('from');
        const to = this.editor.getCursor('to');
        
        if (selection) {
            // Check if already commented
            if (selection.startsWith('/*') && selection.endsWith('*/')) {
                // Remove comment
                const uncommented = selection.slice(2, -2).trim();
                this.editor.replaceSelection(uncommented);
            } else {
                // Add comment
                this.editor.replaceSelection('/* ' + selection + ' */');
            }
        } else {
            // No selection - comment current line
            const line = this.editor.getLine(from.line);
            const trimmed = line.trim();
            
            if (trimmed.startsWith('/*') && trimmed.endsWith('*/')) {
                // Remove comment
                const uncommented = trimmed.slice(2, -2).trim();
                this.editor.replaceRange(uncommented, { line: from.line, ch: 0 }, { line: from.line, ch: line.length });
            } else {
                // Add comment
                this.editor.replaceRange('/* ' + line + ' */', { line: from.line, ch: 0 }, { line: from.line, ch: line.length });
            }
        }
    }
    
    // Peek definition inline
    peekDefinition(token) {
        if (!token) return;
        
        // Find label or function definition
        const code = this.editor.getValue();
        const lines = code.split('\n');
        let definitionLine = -1;
        let definitionContent = [];
        
        // Search for label
        const labelPattern = new RegExp(`^\\s*${token}\\s*:`);
        // Search for function
        const funcPattern = new RegExp(`function\\s+script\\s+${token}\\s*\\{?`);
        
        for (let i = 0; i < lines.length; i++) {
            if (labelPattern.test(lines[i]) || funcPattern.test(lines[i])) {
                definitionLine = i;
                // Get context (5 lines before and 10 after)
                const start = Math.max(0, i - 2);
                const end = Math.min(lines.length, i + 15);
                definitionContent = lines.slice(start, end);
                break;
            }
        }
        
        if (definitionLine === -1) {
            // Check if it's a command
            if (COMMANDS[token]) {
                this.showCommandReference(token);
                return;
            }
            
            Swal.fire({
                title: 'Definição não encontrada',
                text: `Não foi possível encontrar a definição de "${token}"`,
                icon: 'info',
                background: '#161b22',
                color: '#e6edf3'
            });
            return;
        }
        
        // Show peek popup
        Swal.fire({
            title: `👁️ ${token}`,
            html: `
                <div style="text-align: left;">
                    <div style="font-size: 12px; color: #8b949e; margin-bottom: 8px;">
                        Linha ${definitionLine + 1}
                    </div>
                    <pre style="background: #0d1117; padding: 12px; border-radius: 6px; font-family: 'Fira Code', monospace; font-size: 12px; overflow-x: auto; max-height: 300px; color: #e6edf3; margin: 0;">
${this.escapeHtml(definitionContent.join('\n'))}
                    </pre>
                </div>
            `,
            background: '#161b22',
            color: '#e6edf3',
            width: 600,
            showCancelButton: true,
            confirmButtonText: 'Ir para Definição',
            cancelButtonText: 'Fechar',
            confirmButtonColor: '#238636'
        }).then((result) => {
            if (result.isConfirmed) {
                this.goToDefinition(token);
            }
        });
    }
    
    // Find all references
    findAllReferences(token) {
        if (!token) return;
        
        const code = this.editor.getValue();
        const lines = code.split('\n');
        const references = [];
        
        // Search for all occurrences
        const pattern = new RegExp(`\\b${token}\\b`, 'g');
        
        lines.forEach((line, index) => {
            let match;
            while ((match = pattern.exec(line)) !== null) {
                references.push({
                    line: index + 1,
                    column: match.index + 1,
                    content: line.trim(),
                    isDefinition: line.trim().startsWith(token + ':') || 
                                  line.includes(`function\tscript\t${token}`)
                });
            }
        });
        
        if (references.length === 0) {
            Swal.fire({
                title: 'Nenhuma referência encontrada',
                text: `"${token}" não foi encontrado no código`,
                icon: 'info',
                background: '#161b22',
                color: '#e6edf3'
            });
            return;
        }
        
        // Show references list
        const refsHtml = references.map(ref => `
            <div class="ref-item" data-line="${ref.line}" style="padding: 8px 12px; cursor: pointer; border-radius: 4px; margin-bottom: 4px; background: ${ref.isDefinition ? '#1f3d23' : '#21262d'}; border-left: 3px solid ${ref.isDefinition ? '#3fb950' : '#30363d'};">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span style="font-size: 12px; color: #8b949e;">Linha ${ref.line}:${ref.column}</span>
                    ${ref.isDefinition ? '<span style="font-size: 10px; background: #238636; color: white; padding: 2px 6px; border-radius: 3px;">Definição</span>' : ''}
                </div>
                <code style="font-size: 12px; color: #e6edf3; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; display: block; margin-top: 4px;">${this.escapeHtml(ref.content.substring(0, 80))}${ref.content.length > 80 ? '...' : ''}</code>
            </div>
        `).join('');
        
        Swal.fire({
            title: `📍â€” Referências de "${token}"`,
            html: `
                <div style="text-align: left; max-height: 400px; overflow-y: auto;">
                    <div style="margin-bottom: 12px; color: #8b949e; font-size: 13px;">
                        ${references.length} ${i18n.t('modal.referencesFound')}
                    </div>
                    <div id="refs-container">
                        ${refsHtml}
                    </div>
                </div>
            `,
            background: '#161b22',
            color: '#e6edf3',
            width: 550,
            showConfirmButton: false,
            showCloseButton: true,
            didOpen: () => {
                document.querySelectorAll('.ref-item').forEach(item => {
                    item.addEventListener('click', () => {
                        const line = parseInt(item.dataset.line);
                        this.editor.setCursor({ line: line - 1, ch: 0 });
                        this.editor.scrollIntoView({ line: line - 1, ch: 0 }, 200);
                        Swal.close();
                    });
                    item.addEventListener('mouseenter', () => {
                        item.style.background = '#30363d';
                    });
                    item.addEventListener('mouseleave', () => {
                        const isDefinition = item.querySelector('[style*="238636"]');
                        item.style.background = isDefinition ? '#1f3d23' : '#21262d';
                    });
                });
            }
        });
    }
    
    // Format code (beautify)
    formatCode() {
        const code = this.editor.getValue();
        const formatted = this.beautifyCode(code);
        
        // Save cursor position
        const cursor = this.editor.getCursor();
        
        this.editor.setValue(formatted);
        
        // Restore cursor position
        this.editor.setCursor(cursor);
        
        this.addLogEntry({
            type: 'info',
            message: 'Código formatado com sucesso',
            timestamp: new Date().toLocaleTimeString()
        });
    }
    
    // Beautify rAthena code
    beautifyCode(code) {
        const lines = code.split('\n');
        const result = [];
        let indentLevel = 0;
        const tabChar = '\t';
        
        for (let line of lines) {
            let trimmed = line.trim();
            
            // Skip empty lines
            if (trimmed === '') {
                result.push('');
                continue;
            }
            
            // Decrease indent for closing braces
            if (trimmed.startsWith('}') || trimmed.startsWith('case ') || trimmed.startsWith('default:')) {
                if (trimmed.startsWith('}')) {
                    indentLevel = Math.max(0, indentLevel - 1);
                }
            }
            
            // Handle labels (no indent, except inside functions)
            if (/^[A-Za-z_][A-Za-z0-9_]*:$/.test(trimmed) && !trimmed.startsWith('case') && !trimmed.startsWith('default')) {
                result.push(tabChar.repeat(Math.max(0, indentLevel - 1)) + trimmed);
            } else {
                result.push(tabChar.repeat(indentLevel) + trimmed);
            }
            
            // Increase indent after opening braces
            if (trimmed.endsWith('{') || trimmed.endsWith('{,')) {
                indentLevel++;
            }
            
            // Handle switch cases
            if (trimmed.startsWith('case ') || trimmed === 'default:') {
                indentLevel++;
            }
            if (trimmed === 'break;' && indentLevel > 0) {
                indentLevel--;
            }
        }
        
        return result.join('\n');
    }
    
    // Show shop generator wizard
    showShopGenerator() {
        const shopTypes = [
            { value: 'shop', label: 'Common Shop' },
            { value: 'cashshop', label: 'Cash Shop' },
            { value: 'itemshop', label: 'Item Shop' },
            { value: 'pointshop', label: 'Point Shop' },
            { value: 'marketshop', label: 'Market Shop' }
        ];
        
        Swal.fire({
            title: `🛒 ${i18n.t('shopGenerator.title')}`,
            html: `
                <div style="text-align: left;">
                    <div style="margin-bottom: 15px;">
                        <label style="color: #8b949e; display: block; margin-bottom: 5px;">${i18n.t('shopGenerator.npcName')}:</label>
                        <input type="text" id="shop-npc-name" value="Seller" 
                            style="width: 100%; padding: 8px; background: #21262d; border: 1px solid #30363d; border-radius: 4px; color: #e6edf3;">
                    </div>
                    <div style="display: flex; gap: 10px; margin-bottom: 15px;">
                        <div style="flex: 1;">
                            <label style="color: #8b949e; display: block; margin-bottom: 5px;">${i18n.t('shopGenerator.map')}:</label>
                            <input type="text" id="shop-map" value="prontera" 
                                style="width: 100%; padding: 8px; background: #21262d; border: 1px solid #30363d; border-radius: 4px; color: #e6edf3;">
                        </div>
                        <div style="flex: 1;">
                            <label style="color: #8b949e; display: block; margin-bottom: 5px;">${i18n.t('shopGenerator.coordinates')}:</label>
                            <input type="text" id="shop-coords" value="150,180" 
                                style="width: 100%; padding: 8px; background: #21262d; border: 1px solid #30363d; border-radius: 4px; color: #e6edf3;">
                        </div>
                    </div>
                    <div style="display: flex; gap: 10px; margin-bottom: 15px;">
                        <div style="flex: 1;">
                            <label style="color: #8b949e; display: block; margin-bottom: 5px;">${i18n.t('shopGenerator.type')}:</label>
                            <select id="shop-type" style="width: 100%; padding: 8px; background: #21262d; border: 1px solid #30363d; border-radius: 4px; color: #e6edf3;">
                                ${shopTypes.map(t => `<option value="${t.value}">${t.label}</option>`).join('')}
                            </select>
                        </div>
                        <div style="flex: 1;">
                            <label style="color: #8b949e; display: block; margin-bottom: 5px;">${i18n.t('shopGenerator.sprite')}:</label>
                            <input type="number" id="shop-sprite" value="116" 
                                style="width: 100%; padding: 8px; background: #21262d; border: 1px solid #30363d; border-radius: 4px; color: #e6edf3;">
                        </div>
                    </div>
                    <div style="margin-bottom: 15px;">
                        <label style="color: #8b949e; display: block; margin-bottom: 5px;">${i18n.t('shopGenerator.items')} (ID:${i18n.t('placeholder.quantity')}):</label>
                        <textarea id="shop-items" rows="8" placeholder="501:50&#10;502:100&#10;503:150"
                            style="width: 100%; padding: 8px; background: #21262d; border: 1px solid #30363d; border-radius: 4px; color: #e6edf3; font-family: monospace; resize: vertical;">501:50
502:100
503:150</textarea>
                    </div>
                    <div style="background: #0d1117; padding: 12px; border-radius: 6px; font-family: monospace; font-size: 11px; border-left: 3px solid #3fb950; max-height: 150px; overflow: auto;">
                        <span style="color: #8b949e;">${i18n.t('shopGenerator.preview')}:</span><br>
                        <pre id="shop-preview" style="margin: 8px 0 0 0; color: #e6edf3; white-space: pre-wrap;"></pre>
                    </div>
                </div>
            `,
            background: '#161b22',
            color: '#e6edf3',
            width: 550,
            showCancelButton: true,
            confirmButtonText: i18n.t('shopGenerator.insertInEditor'),
            cancelButtonText: i18n.t('button.cancel'),
            confirmButtonColor: '#238636',
            didOpen: () => {
                const updatePreview = () => {
                    const name = document.getElementById('shop-npc-name').value;
                    const map = document.getElementById('shop-map').value;
                    const coords = document.getElementById('shop-coords').value;
                    const type = document.getElementById('shop-type').value;
                    const sprite = document.getElementById('shop-sprite').value;
                    const itemsText = document.getElementById('shop-items').value;
                    
                    const items = itemsText.split('\n')
                        .map(line => line.trim())
                        .filter(line => line && line.includes(':'))
                        .join(',');
                    
                    const [x, y] = coords.split(',').map(c => c.trim());
                    
                    const preview = `${map},${x},${y},4\t${type}\t${name}\t${sprite},${items}`;
                    document.getElementById('shop-preview').textContent = preview;
                };
                
                // Add listeners
                ['shop-npc-name', 'shop-map', 'shop-coords', 'shop-type', 'shop-sprite', 'shop-items'].forEach(id => {
                    document.getElementById(id).addEventListener('input', updatePreview);
                });
                
                updatePreview();
            }
        }).then((result) => {
            if (result.isConfirmed) {
                const preview = document.getElementById('shop-preview').textContent;
                this.editor.replaceSelection(preview + '\n');
            }
        });
    }
    
    // Detect dead code (unused labels/functions)
    detectDeadCode() {
        const code = this.editor.getValue();
        const lines = code.split('\n');
        
        // Find all labels and functions
        const definitions = [];
        const labelPattern = /^([A-Za-z_][A-Za-z0-9_]*):\s*$/;
        const funcPattern = /function\s+script\s+([A-Za-z_][A-Za-z0-9_]*)/;
        
        lines.forEach((line, index) => {
            const labelMatch = line.match(labelPattern);
            if (labelMatch && !line.trim().startsWith('case') && !line.trim().startsWith('default')) {
                definitions.push({ name: labelMatch[1], line: index + 1, type: 'label' });
            }
            
            const funcMatch = line.match(funcPattern);
            if (funcMatch) {
                definitions.push({ name: funcMatch[1], line: index + 1, type: 'function' });
            }
        });
        
        // Find usages
        const deadCode = [];
        const specialLabels = ['OnInit', 'OnClock', 'OnMinute', 'OnHour', 'OnDay', 'OnPCDieEvent', 'OnPCKillEvent', 'OnNPCKillEvent', 'OnPCLoginEvent', 'OnPCLogoutEvent', 'OnPCBaseLvUpEvent', 'OnPCJobLvUpEvent', 'OnTouch', 'OnTouchNPC', 'OnUnTouch'];
        
        definitions.forEach(def => {
            // Skip special event labels
            if (def.type === 'label' && specialLabels.some(s => def.name.startsWith(s))) {
                return;
            }
            
            // Count usages (excluding definition)
            const usagePattern = new RegExp(`\\b${def.name}\\b`, 'g');
            const matches = code.match(usagePattern) || [];
            
            // If only 1 match (the definition itself), it's dead code
            if (matches.length <= 1) {
                deadCode.push(def);
            }
        });
        
        if (deadCode.length === 0) {
            Swal.fire({
                title: `✅ ${i18n.t('deadCode.title')}`,
                text: i18n.t('deadCode.allUsed'),
                icon: 'success',
                background: '#161b22',
                color: '#e6edf3'
            });
            return;
        }
        
        // Show dead code list
        const listHtml = deadCode.map(d => `
            <div class="dead-code-item" data-line="${d.line}" style="padding: 8px 12px; cursor: pointer; border-radius: 4px; margin-bottom: 4px; background: #21262d; border-left: 3px solid #f85149; display: flex; justify-content: space-between; align-items: center;">
                <div>
                    <span style="color: #f85149;">${d.type === 'label' ? '🏷️' : '⚙️'}</span>
                    <code style="margin-left: 8px; color: #e6edf3;">${d.name}</code>
                </div>
                <span style="font-size: 11px; color: #8b949e;">${i18n.t('deadCode.line')} ${d.line}</span>
            </div>
        `).join('');
        
        Swal.fire({
            title: `⚠️ ${i18n.t('deadCode.detected')}`,
            html: `
                <div style="text-align: left; max-height: 400px; overflow-y: auto;">
                    <div style="margin-bottom: 12px; color: #8b949e; font-size: 13px;">
                        ${deadCode.length} ${i18n.t('deadCode.found')}
                    </div>
                    <div id="dead-code-list">
                        ${listHtml}
                    </div>
                </div>
            `,
            background: '#161b22',
            color: '#e6edf3',
            width: 500,
            showConfirmButton: false,
            showCloseButton: true,
            didOpen: () => {
                document.querySelectorAll('.dead-code-item').forEach(item => {
                    item.addEventListener('click', () => {
                        const line = parseInt(item.dataset.line);
                        this.editor.setCursor({ line: line - 1, ch: 0 });
                        this.editor.scrollIntoView({ line: line - 1, ch: 0 }, 200);
                        Swal.close();
                    });
                    item.addEventListener('mouseenter', () => {
                        item.style.background = '#30363d';
                    });
                    item.addEventListener('mouseleave', () => {
                        item.style.background = '#21262d';
                    });
                });
            }
        });
    }
    
    // Show keyboard shortcuts editor
    showKeyboardShortcuts() {
        const defaultShortcuts = {
            [i18n.t('shortcuts.saveFile')]: 'Ctrl+S',
            [i18n.t('shortcuts.openFile')]: 'Ctrl+O',
            [i18n.t('shortcuts.executeScript')]: 'F5',
            [i18n.t('shortcuts.pauseExecution')]: 'F6',
            [i18n.t('shortcuts.stepExecution')]: 'F7',
            [i18n.t('shortcuts.resetExecution')]: 'F8',
            [i18n.t('shortcuts.formatCode')]: 'Ctrl+Shift+F',
            [i18n.t('shortcuts.blockComment')]: 'Ctrl+Shift+/',
            [i18n.t('shortcuts.gotoDefinition')]: 'F12',
            [i18n.t('shortcuts.peekDefinition')]: 'Alt+F12',
            [i18n.t('shortcuts.findReferences')]: 'Shift+F12',
            [i18n.t('shortcuts.duplicateLine')]: 'Ctrl+D',
            [i18n.t('shortcuts.deleteLine')]: 'Ctrl+Shift+K',
            [i18n.t('shortcuts.moveLineUp')]: 'Alt+↑',
            [i18n.t('shortcuts.moveLineDown')]: 'Alt+↓',
            [i18n.t('shortcuts.foldCode')]: 'Ctrl+Q',
            [i18n.t('shortcuts.autocomplete')]: 'Ctrl+Space'
        };
        
        const shortcutsHtml = Object.entries(defaultShortcuts).map(([action, shortcut]) => `
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px 12px; background: #21262d; border-radius: 4px; margin-bottom: 4px;">
                <span style="color: #e6edf3;">${action}</span>
                <kbd style="background: #0d1117; padding: 4px 8px; border-radius: 4px; font-family: monospace; font-size: 12px; color: #58a6ff; border: 1px solid #30363d;">${shortcut}</kbd>
            </div>
        `).join('');
        
        Swal.fire({
            title: `⌨️ ${i18n.t('shortcuts.title')}`,
            html: `
                <div style="text-align: left; max-height: 450px; overflow-y: auto;">
                    ${shortcutsHtml}
                </div>
            `,
            background: '#161b22',
            color: '#e6edf3',
            width: 450,
            showConfirmButton: false,
            showCloseButton: true
        });
    }
    
    // Show color picker for text colorization
    showColorPicker() {
        const selection = this.editor.getSelection();
        if (!selection) return;
        
        // Create color picker modal using Swal
        Swal.fire({
            title: '🎨 Colorir Texto',
            html: `
                <div style="text-align: left;">
                    <p style="color: #8b949e; margin-bottom: 15px;">Selecione a cor para o texto:</p>
                    <div style="display: flex; align-items: center; gap: 15px; margin-bottom: 20px;">
                        <input type="color" id="color-picker-input" value="#FF0000" 
                            style="width: 60px; height: 40px; cursor: pointer; border: none; background: none;">
                        <input type="text" id="color-hex-input" value="FF0000" 
                            style="width: 100px; padding: 8px; font-family: monospace; background: #21262d; border: 1px solid #30363d; border-radius: 4px; color: #e6edf3;">
                    </div>
                    <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 20px;">
                        <button type="button" class="color-preset" data-color="FF0000" style="width: 32px; height: 32px; background: #FF0000; border: 2px solid transparent; border-radius: 4px; cursor: pointer;" title="Vermelho"></button>
                        <button type="button" class="color-preset" data-color="00FF00" style="width: 32px; height: 32px; background: #00FF00; border: 2px solid transparent; border-radius: 4px; cursor: pointer;" title="Verde"></button>
                        <button type="button" class="color-preset" data-color="0000FF" style="width: 32px; height: 32px; background: #0000FF; border: 2px solid transparent; border-radius: 4px; cursor: pointer;" title="Azul"></button>
                        <button type="button" class="color-preset" data-color="FFFF00" style="width: 32px; height: 32px; background: #FFFF00; border: 2px solid transparent; border-radius: 4px; cursor: pointer;" title="Amarelo"></button>
                        <button type="button" class="color-preset" data-color="FF00FF" style="width: 32px; height: 32px; background: #FF00FF; border: 2px solid transparent; border-radius: 4px; cursor: pointer;" title="Magenta"></button>
                        <button type="button" class="color-preset" data-color="00FFFF" style="width: 32px; height: 32px; background: #00FFFF; border: 2px solid transparent; border-radius: 4px; cursor: pointer;" title="Ciano"></button>
                        <button type="button" class="color-preset" data-color="FFA500" style="width: 32px; height: 32px; background: #FFA500; border: 2px solid transparent; border-radius: 4px; cursor: pointer;" title="Laranja"></button>
                        <button type="button" class="color-preset" data-color="FFFFFF" style="width: 32px; height: 32px; background: #FFFFFF; border: 2px solid #30363d; border-radius: 4px; cursor: pointer;" title="Branco"></button>
                    </div>
                    <div style="background: #0d1117; padding: 12px; border-radius: 6px; font-family: monospace; border-left: 3px solid #3fb950;">
                        <span style="color: #8b949e;">Preview:</span><br>
                        <span id="color-preview" style="color: #FF0000;">${this.escapeHtml(selection)}</span>
                    </div>
                </div>
            `,
            background: '#161b22',
            color: '#e6edf3',
            showCancelButton: true,
            confirmButtonText: 'Aplicar',
            cancelButtonText: 'Cancelar',
            confirmButtonColor: '#238636',
            didOpen: () => {
                const colorPicker = document.getElementById('color-picker-input');
                const hexInput = document.getElementById('color-hex-input');
                const preview = document.getElementById('color-preview');
                const presets = document.querySelectorAll('.color-preset');
                
                // Sync color picker with hex input
                colorPicker.addEventListener('input', (e) => {
                    const hex = e.target.value.substring(1).toUpperCase();
                    hexInput.value = hex;
                    preview.style.color = e.target.value;
                });
                
                // Sync hex input with color picker
                hexInput.addEventListener('input', (e) => {
                    let hex = e.target.value.replace('#', '').toUpperCase();
                    if (/^[0-9A-F]{6}$/i.test(hex)) {
                        colorPicker.value = '#' + hex;
                        preview.style.color = '#' + hex;
                    }
                });
                
                // Preset buttons
                presets.forEach(btn => {
                    btn.addEventListener('click', () => {
                        const color = btn.dataset.color;
                        colorPicker.value = '#' + color;
                        hexInput.value = color;
                        preview.style.color = '#' + color;
                        
                        // Highlight selected preset
                        presets.forEach(p => p.style.borderColor = 'transparent');
                        btn.style.borderColor = '#58a6ff';
                    });
                });
            }
        }).then((result) => {
            if (result.isConfirmed) {
                const hexInput = document.getElementById('color-hex-input');
                const color = hexInput.value.toUpperCase();
                this.applyColorToSelection(color);
            }
        });
    }
    
    // Apply color code to selected text
    applyColorToSelection(colorHex) {
        const selection = this.editor.getSelection();
        if (!selection) return;
        
        // Format: ^RRGGBB for rAthena color codes
        const coloredText = `^${colorHex}${selection}^000000`;
        
        this.editor.replaceSelection(coloredText);
        this.markModified();
    }
    
    // Helper to escape HTML for preview
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    showCommandReference(cmdName) {
        if (typeof COMMANDS === 'undefined' || !COMMANDS[cmdName]) {
            // Check if it's a variable
            if (cmdName.match(/^[\.\$@']/)) {
                this.showVariableReference(cmdName);
                return;
            }
            
            Swal.fire({
                title: 'Comando não encontrado',
                text: `"${cmdName}" não é um comando reconhecido.`,
                icon: 'info',
                background: '#161b22',
                color: '#e6edf3'
            });
            return;
        }
        
        const cmd = COMMANDS[cmdName];
        
        Swal.fire({
            title: `📍â€“ ${cmdName}`,
            html: `
                <div style="text-align: left; font-size: 14px;">
                    <div style="margin-bottom: 12px;">
                        <span style="background: #30363d; padding: 3px 8px; border-radius: 4px; font-size: 11px; text-transform: uppercase;">
                            ${cmd.category || 'Comando'}
                        </span>
                    </div>
                    <div style="background: #21262d; padding: 10px; border-radius: 6px; font-family: monospace; margin-bottom: 12px; color: #d2a8ff;">
                        ${cmd.syntax || cmdName + '(...);'}
                    </div>
                    <p style="color: #8b949e; line-height: 1.6; margin-bottom: 12px;">
                        ${cmd.description || 'Sem descrição disponível.'}
                    </p>
                    ${cmd.example ? `
                        <div style="background: #0d1117; padding: 10px; border-radius: 6px; font-family: monospace; font-size: 12px; border-left: 3px solid #3fb950; color: #a5d6ff;">
                            ${cmd.example}
                        </div>
                    ` : ''}
                </div>
            `,
            background: '#161b22',
            color: '#e6edf3',
            width: 500,
            showCloseButton: true,
            showConfirmButton: false
        });
    }
    
    showVariableReference(varName) {
        let scope = 'Variável';
        let desc = '';
        let color = '#ffa657';
        
        if (varName.startsWith('.@')) {
            scope = 'Scope Local';
            desc = 'Variável local da instância atual. É destruída quando o script termina de executar para aquele jogador.';
            color = '#79c0ff';
        } else if (varName.startsWith('@')) {
            scope = 'Player Temporária';
            desc = 'Variável temporária ligada ao jogador. É destruída quando o jogador desloga.';
            color = '#7ee787';
        } else if (varName.startsWith('$@')) {
            scope = 'Server Temporária';
            desc = 'Variável temporária global do servidor. É destruída quando o servidor reinicia.';
            color = '#ff7b72';
        } else if (varName.startsWith('$')) {
            scope = 'Server Permanente';
            desc = 'Variável permanente global do servidor. É salva no banco de dados e persiste entre reinicializações.';
            color = '#f85149';
        } else if (varName.startsWith('.')) {
            scope = 'NPC Local';
            desc = 'Variável local do NPC. É compartilhada entre todas as instâncias do mesmo NPC.';
            color = '#d2a8ff';
        } else if (varName.startsWith("'")) {
            scope = 'Instance';
            desc = 'Variável de instância. É compartilhada entre todos os jogadores no mesmo grupo de instância.';
            color = '#a5d6ff';
        }
        
        const isString = varName.endsWith('$');
        const isArray = varName.includes('[');
        
        Swal.fire({
            title: `📍Å  ${varName}`,
            html: `
                <div style="text-align: left; font-size: 14px;">
                    <div style="margin-bottom: 12px;">
                        <span style="background: #30363d; padding: 3px 8px; border-radius: 4px; font-size: 11px; text-transform: uppercase; color: ${color};">
                            ${scope}
                        </span>
                        ${isString ? '<span style="background: #30363d; padding: 3px 8px; border-radius: 4px; font-size: 11px; margin-left: 6px;">STRING</span>' : ''}
                        ${isArray ? '<span style="background: #30363d; padding: 3px 8px; border-radius: 4px; font-size: 11px; margin-left: 6px;">ARRAY</span>' : ''}
                    </div>
                    <p style="color: #8b949e; line-height: 1.6;">
                        ${desc}
                    </p>
                </div>
            `,
            background: '#161b22',
            color: '#e6edf3',
            width: 450,
            showCloseButton: true,
            showConfirmButton: false
        });
    }
    
    goToDefinition(token) {
        // Find label or function definition
        const code = this.editor.getValue();
        const lines = code.split('\n');
        
        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            // Check for label
            if (line.match(new RegExp(`^\\s*${token}\\s*:`))) {
                this.editor.setCursor(i, 0);
                this.editor.scrollIntoView({ line: i, ch: 0 }, 100);
                this.highlightLine(i + 1);
                return;
            }
            // Check for function
            if (line.match(new RegExp(`function\\s+script\\s+${token}`))) {
                this.editor.setCursor(i, 0);
                this.editor.scrollIntoView({ line: i, ch: 0 }, 100);
                this.highlightLine(i + 1);
                return;
            }
        }
        
        Swal.fire({
            title: 'Definição não encontrada',
            text: `Não foi possível encontrar a definição de "${token}"`,
            icon: 'info',
            background: '#161b22',
            color: '#e6edf3',
            timer: 2000,
            showConfirmButton: false
        });
    }
    
    findUsages(token) {
        const code = this.editor.getValue();
        const lines = code.split('\n');
        const usages = [];
        
        lines.forEach((line, idx) => {
            if (line.includes(token)) {
                usages.push({ line: idx + 1, text: line.trim().substring(0, 60) });
            }
        });
        
        if (usages.length === 0) {
            Swal.fire({
                title: 'Nenhum uso encontrado',
                text: `"${token}" não foi encontrado no código.`,
                icon: 'info',
                background: '#161b22',
                color: '#e6edf3'
            });
            return;
        }
        
        const usagesList = usages.slice(0, 20).map(u => 
            `<div class="usage-item" data-line="${u.line}" style="padding: 8px; margin: 4px 0; background: #21262d; border-radius: 4px; cursor: pointer; font-family: monospace; font-size: 12px;">
                <span style="color: #79c0ff;">L${u.line}:</span> ${this.escapeHtml(u.text)}...
            </div>`
        ).join('');
        
        Swal.fire({
            title: `📍â€” Usos de "${token}"`,
            html: `
                <div style="text-align: left; max-height: 400px; overflow-y: auto;">
                    <p style="color: #8b949e; margin-bottom: 12px;">Encontrado ${usages.length} uso(s)</p>
                    ${usagesList}
                </div>
            `,
            background: '#161b22',
            color: '#e6edf3',
            width: 500,
            showCloseButton: true,
            showConfirmButton: false,
            didOpen: () => {
                document.querySelectorAll('.usage-item').forEach(item => {
                    item.addEventListener('click', () => {
                        const line = parseInt(item.dataset.line) - 1;
                        this.editor.setCursor(line, 0);
                        this.editor.scrollIntoView({ line: line, ch: 0 }, 100);
                        this.highlightLine(line + 1);
                        Swal.close();
                    });
                });
            }
        });
    }
    
    findLabelUsages(labelName, code) {
        const usages = [];
        const patterns = [
            new RegExp(`goto\\s+${labelName}\\s*;`, 'g'),
            new RegExp(`callsub\\s+${labelName}`, 'g'),
            new RegExp(`menu\\s+[^;]*${labelName}`, 'g')
        ];
        
        patterns.forEach(pattern => {
            let match;
            while ((match = pattern.exec(code)) !== null) {
                usages.push(match.index);
            }
        });
        
        return usages;
    }
    
    // ============================================
    // SIMULADOR DE PLAYER CONFIGURÁVEL
    // ============================================
    
    showPlayerConfig() {
        const modal = document.getElementById('player-modal');
        if (!modal) return;
        
        // Load current player state if interpreter exists
        if (this.interpreter && this.interpreter.playerState) {
            const state = this.interpreter.playerState;
            document.getElementById('player-name').value = state.name || 'Player';
            document.getElementById('player-base-lv').value = state.baseLevel || 99;
            document.getElementById('player-job-lv').value = state.jobLevel || 50;
            document.getElementById('player-zeny').value = state.zeny || 100000;
            document.getElementById('player-hp').value = state.hp || 5000;
            document.getElementById('player-max-hp').value = state.maxHp || 5000;
            document.getElementById('player-sp').value = state.sp || 500;
            document.getElementById('player-max-sp').value = state.maxSp || 500;
            
            this.refreshInventoryDisplay(state.inventory || {});
        }
        
        modal.style.display = 'flex';
    }
    
    closePlayerModal() {
        document.getElementById('player-modal').style.display = 'none';
    }
    
    applyPlayerConfig() {
        if (!this.interpreter) {
            this.interpreter = new Interpreter();
        }
        
        if (!this.interpreter.playerState) {
            this.interpreter.playerState = {};
        }
        
        this.interpreter.playerState = {
            ...this.interpreter.playerState,
            name: document.getElementById('player-name').value,
            baseLevel: parseInt(document.getElementById('player-base-lv').value) || 99,
            jobLevel: parseInt(document.getElementById('player-job-lv').value) || 50,
            zeny: parseInt(document.getElementById('player-zeny').value) || 100000,
            hp: parseInt(document.getElementById('player-hp').value) || 5000,
            maxHp: parseInt(document.getElementById('player-max-hp').value) || 5000,
            sp: parseInt(document.getElementById('player-sp').value) || 500,
            maxSp: parseInt(document.getElementById('player-max-sp').value) || 500
        };
        
        // Update variables panel
        this.updateVariablesDisplay();
        
        this.closePlayerModal();
        this.addToLog('info', 'Configuração do player aplicada.');
    }
    
    resetPlayerConfig() {
        document.getElementById('player-name').value = 'Player';
        document.getElementById('player-base-lv').value = 99;
        document.getElementById('player-job-lv').value = 50;
        document.getElementById('player-zeny').value = 100000;
        document.getElementById('player-hp').value = 5000;
        document.getElementById('player-max-hp').value = 5000;
        document.getElementById('player-sp').value = 500;
        document.getElementById('player-max-sp').value = 500;
        document.getElementById('inventory-items').innerHTML = '';
        document.getElementById('inv-item-id').value = '';
        document.getElementById('inv-item-qty').value = '1';
    }
    
    addInventoryItem() {
        const itemId = parseInt(document.getElementById('inv-item-id').value);
        const qty = parseInt(document.getElementById('inv-item-qty').value) || 1;
        
        if (!itemId || itemId <= 0) {
            alert('ID de item inválido');
            return;
        }
        
        if (!this.interpreter) {
            this.interpreter = new Interpreter();
        }
        if (!this.interpreter.playerState) {
            this.interpreter.playerState = {};
        }
        if (!this.interpreter.playerState.inventory) {
            this.interpreter.playerState.inventory = {};
        }
        
        this.interpreter.playerState.inventory[itemId] = 
            (this.interpreter.playerState.inventory[itemId] || 0) + qty;
        
        this.refreshInventoryDisplay(this.interpreter.playerState.inventory);
        
        document.getElementById('inv-item-id').value = '';
        document.getElementById('inv-item-qty').value = '1';
    }
    
    refreshInventoryDisplay(inventory) {
        const container = document.getElementById('inventory-items');
        container.innerHTML = '';
        
        Object.entries(inventory).forEach(([itemId, qty]) => {
            if (qty > 0) {
                const div = document.createElement('div');
                div.className = 'inv-item';
                div.innerHTML = `
                    <span class="inv-item-info">
                        <span class="inv-item-id">#${itemId}</span>
                        <span class="inv-item-qty">x${qty}</span>
                    </span>
                    <button class="inv-item-remove" data-item="${itemId}">âÅ“â€¢</button>
                `;
                
                div.querySelector('.inv-item-remove').addEventListener('click', () => {
                    this.removeInventoryItem(parseInt(itemId));
                });
                
                container.appendChild(div);
            }
        });
    }
    
    removeInventoryItem(itemId) {
        if (this.interpreter && this.interpreter.playerState && this.interpreter.playerState.inventory) {
            delete this.interpreter.playerState.inventory[itemId];
            this.refreshInventoryDisplay(this.interpreter.playerState.inventory);
        }
    }
    
    // ============================================
    // NAVEGAÃâ€¡ÃÆ’O ENTRE LABELS E SUBROTINAS
    // ============================================
    
    goToLabel(labelName) {
        const code = this.editor.getValue();
        const lines = code.split('\n');
        
        for (let i = 0; i < lines.length; i++) {
            if (lines[i].match(new RegExp(`^\\s*${labelName}\\s*:`))) {
                this.editor.setCursor(i, 0);
                this.editor.scrollIntoView({ line: i, ch: 0 }, 100);
                this.editor.focus();
                
                // Highlight the line briefly
                this.highlightLine(i + 1);
                setTimeout(() => this.clearHighlightedLine(), 2000);
                
                return true;
            }
        }
        
        return false;
    }
    
    goToLine(lineNumber) {
        const line = lineNumber - 1;
        this.editor.setCursor(line, 0);
        this.editor.scrollIntoView({ line: line, ch: 0 }, 100);
        this.editor.focus();
    }
    
    // ============================================
    // ANÁLISE DE FLUXO VISUAL
    // ============================================
    
    showFlowAnalysis() {
        const modal = document.getElementById('flow-modal');
        if (!modal) return;
        
        const code = this.editor.getValue();
        const analysis = this.analyzeCodeFlow(code);
        
        // Populate labels list
        const labelsList = document.getElementById('flow-labels-list');
        labelsList.innerHTML = '';
        analysis.labels.forEach(label => {
            const div = document.createElement('div');
            div.className = 'flow-item';
            div.innerHTML = `
                <span>${label.name}</span>
                <span class="flow-item-line">L${label.line}</span>
            `;
            div.addEventListener('click', () => {
                this.goToLine(label.line);
                this.closeFlowModal();
            });
            labelsList.appendChild(div);
        });
        
        // Populate subs list
        const subsList = document.getElementById('flow-subs-list');
        subsList.innerHTML = '';
        analysis.functions.forEach(func => {
            const div = document.createElement('div');
            div.className = 'flow-item';
            div.innerHTML = `
                <span>${func.name}</span>
                <span class="flow-item-line">L${func.line}</span>
            `;
            div.addEventListener('click', () => {
                this.goToLine(func.line);
                this.closeFlowModal();
            });
            subsList.appendChild(div);
        });
        
        // Populate calls list
        const callsList = document.getElementById('flow-calls-list');
        callsList.innerHTML = '';
        analysis.calls.forEach(call => {
            const div = document.createElement('div');
            div.className = 'flow-item';
            div.innerHTML = `
                <span>${call.type}: ${call.target}</span>
                <span class="flow-item-line">L${call.line}</span>
            `;
            div.addEventListener('click', () => {
                this.goToLine(call.line);
                this.closeFlowModal();
            });
            callsList.appendChild(div);
        });
        
        // Draw flow diagram
        this.drawFlowDiagram(analysis);
        
        modal.style.display = 'flex';
    }
    
    closeFlowModal() {
        document.getElementById('flow-modal').style.display = 'none';
    }
    
    analyzeCodeFlow(code) {
        const lines = code.split('\n');
        const analysis = {
            labels: [],
            functions: [],
            calls: [],
            gotos: [],
            npcs: []
        };
        
        lines.forEach((line, idx) => {
            const lineNum = idx + 1;
            const trimmed = line.trim();
            
            // Labels
            const labelMatch = trimmed.match(/^([A-Za-z_][A-Za-z0-9_]*):/);
            if (labelMatch && !trimmed.includes('script') && !trimmed.includes('warp')) {
                analysis.labels.push({ name: labelMatch[1], line: lineNum });
            }
            
            // Functions
            const funcMatch = trimmed.match(/^function\s+script\s+([A-Za-z_][A-Za-z0-9_]*)/);
            if (funcMatch) {
                analysis.functions.push({ name: funcMatch[1], line: lineNum });
            }
            
            // Script NPC
            const npcMatch = trimmed.match(/script\s+([^\t{]+)/);
            if (npcMatch && !funcMatch) {
                analysis.npcs.push({ name: npcMatch[1].trim(), line: lineNum });
            }
            
            // Callsub/callfunc/goto
            const callsubMatch = trimmed.match(/callsub\s+([A-Za-z_][A-Za-z0-9_]*)/);
            if (callsubMatch) {
                analysis.calls.push({ type: 'callsub', target: callsubMatch[1], line: lineNum });
            }
            
            const callfuncMatch = trimmed.match(/callfunc\s+"?([A-Za-z_][A-Za-z0-9_]*)"?/);
            if (callfuncMatch) {
                analysis.calls.push({ type: 'callfunc', target: callfuncMatch[1], line: lineNum });
            }
            
            const gotoMatch = trimmed.match(/goto\s+([A-Za-z_][A-Za-z0-9_]*)/);
            if (gotoMatch) {
                analysis.gotos.push({ target: gotoMatch[1], line: lineNum });
                analysis.calls.push({ type: 'goto', target: gotoMatch[1], line: lineNum });
            }
        });
        
        return analysis;
    }
    
    drawFlowDiagram(analysis) {
        const canvas = document.getElementById('flow-canvas');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        const container = canvas.parentElement;
        
        const nodeWidth = 160;
        const nodeHeight = 36;
        const colSpacing = 220;
        const rowSpacing = 55;
        const startX = 30;
        const startY = 40;
        
        // Calculate canvas size based on content
        const maxRows = Math.max(analysis.npcs.length, analysis.labels.length, analysis.functions.length, 1);
        canvas.width = Math.max(700, container.offsetWidth - 20);
        canvas.height = Math.max(350, maxRows * rowSpacing + 80);
        
        // Clear canvas with background
        ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--bg-primary').trim() || '#1e1e2e';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        const nodePositions = {};
        
        // Helper function to draw a node
        const drawNode = (x, y, text, bgColor, borderColor, type) => {
            // Box with gradient effect
            ctx.fillStyle = bgColor;
            ctx.strokeStyle = borderColor;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.roundRect(x, y, nodeWidth, nodeHeight, 6);
            ctx.fill();
            ctx.stroke();
            
            // Text
            ctx.fillStyle = '#fff';
            ctx.font = 'bold 11px monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(text.substring(0, 20), x + nodeWidth/2, y + nodeHeight/2);
            
            return { 
                x: x, 
                y: y, 
                centerX: x + nodeWidth/2, 
                centerY: y + nodeHeight/2,
                right: x + nodeWidth,
                left: x
            };
        };
        
        // Draw column headers
        ctx.fillStyle = 'rgba(255,255,255,0.5)';
        ctx.font = '10px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('NPCs', startX + nodeWidth/2, 20);
        ctx.fillText('Labels', startX + colSpacing + nodeWidth/2, 20);
        ctx.fillText('Functions', startX + colSpacing * 2 + nodeWidth/2, 20);
        
        // Draw NPCs (column 1)
        analysis.npcs.forEach((npc, i) => {
            const x = startX;
            const y = startY + i * rowSpacing;
            const pos = drawNode(x, y, npc.name, 'rgba(211, 84, 0, 0.25)', '#D35400', 'npc');
            nodePositions['npc_' + npc.name] = pos;
            nodePositions['npc_' + i] = pos;
        });
        
        // Draw Labels (column 2)
        analysis.labels.forEach((label, i) => {
            const x = startX + colSpacing;
            const y = startY + i * rowSpacing;
            const pos = drawNode(x, y, label.name + ':', 'rgba(139, 92, 246, 0.25)', '#8B5CF6', 'label');
            nodePositions[label.name] = pos;
        });
        
        // Draw Functions (column 3)
        analysis.functions.forEach((func, i) => {
            const x = startX + colSpacing * 2;
            const y = startY + i * rowSpacing;
            const pos = drawNode(x, y, 'Ã†â€™ ' + func.name, 'rgba(34, 197, 94, 0.25)', '#22C55E', 'function');
            nodePositions[func.name] = pos;
        });
        
        // Draw connections with bezier curves
        const drawConnection = (fromPos, toPos, color) => {
            if (!fromPos || !toPos) return;
            
            ctx.strokeStyle = color;
            ctx.lineWidth = 1.5;
            ctx.setLineDash([4, 4]);
            
            const startX = fromPos.right;
            const startY = fromPos.centerY;
            const endX = toPos.left;
            const endY = toPos.centerY;
            
            ctx.beginPath();
            ctx.moveTo(startX, startY);
            
            // Bezier curve for smooth connection
            const cpX = startX + (endX - startX) / 2;
            ctx.bezierCurveTo(cpX, startY, cpX, endY, endX, endY);
            ctx.stroke();
            
            // Draw arrowhead
            ctx.setLineDash([]);
            ctx.beginPath();
            ctx.moveTo(endX, endY);
            ctx.lineTo(endX - 6, endY - 4);
            ctx.lineTo(endX - 6, endY + 4);
            ctx.closePath();
            ctx.fillStyle = color;
            ctx.fill();
        };
        
        // Draw connections from NPCs to their labels/calls
        // Group calls by source NPC
        const npcCallMap = {};
        analysis.calls.forEach(call => {
            // Find which NPC this call belongs to
            let sourceNpcIdx = 0;
            for (let i = analysis.npcs.length - 1; i >= 0; i--) {
                if (analysis.npcs[i].line < call.line) {
                    sourceNpcIdx = i;
                    break;
                }
            }
            if (!npcCallMap[sourceNpcIdx]) npcCallMap[sourceNpcIdx] = [];
            npcCallMap[sourceNpcIdx].push(call);
        });
        
        // Draw NPC to label/function connections
        Object.entries(npcCallMap).forEach(([npcIdx, calls]) => {
            const npcPos = nodePositions['npc_' + npcIdx];
            if (!npcPos) return;
            
            calls.forEach(call => {
                const targetPos = nodePositions[call.target];
                if (targetPos) {
                    const color = call.type === 'goto' ? 'rgba(239, 68, 68, 0.6)' : 
                                  call.type === 'callsub' ? 'rgba(139, 92, 246, 0.6)' : 
                                  'rgba(34, 197, 94, 0.6)';
                    drawConnection(npcPos, targetPos, color);
                }
            });
        });
        
        ctx.setLineDash([]);
    }
    
    // ============================================
    // TAB MANAGEMENT
    // ============================================
    
    setupTabs() {
        // Initialize with first tab
        const defaultName = i18n.t('text.newFile').toLowerCase().replace(/\s+/g, '_') + '.txt';
        this.tabs = [{
            id: 0,
            name: defaultName,
            content: this.editor.getValue(),
            modified: false,
            filePath: null
        }];
        this.activeTabId = 0;
        this.tabIdCounter = 1;
        
        // Setup tab container event delegation
        document.getElementById('tabs-container').addEventListener('click', (e) => {
            const tab = e.target.closest('.tab');
            if (!tab) return;
            
            // Check if clicked on close button or its icon
            const closeBtn = e.target.closest('.tab-close');
            if (closeBtn) {
                e.stopPropagation();
                this.closeTab(parseInt(tab.dataset.tab));
                return;
            }
            
            // Check if clicked on pin button
            const pinBtn = e.target.closest('.tab-pin');
            if (pinBtn) {
                e.stopPropagation();
                this.togglePinTab(parseInt(tab.dataset.tab));
                return;
            }
            
            // Otherwise switch to tab
            this.switchToTab(parseInt(tab.dataset.tab));
        });
        
        // Middle mouse button click to close tab (prevent scroll behavior)
        const tabsContainer = document.getElementById('tabs-container');
        
        tabsContainer.addEventListener('mousedown', (e) => {
            if (e.button === 1) { // Middle button
                e.preventDefault(); // Prevent auto-scroll cursor
                const tab = e.target.closest('.tab');
                if (tab && !tab.classList.contains('pinned')) {
                    this.closeTab(parseInt(tab.dataset.tab));
                }
            }
        });
        
        // Prevent default middle-click behavior
        tabsContainer.addEventListener('auxclick', (e) => {
            if (e.button === 1) {
                e.preventDefault();
            }
        });
        
        // Flag to ignore changes when loading content
        this.ignoringChanges = false;
        
        // Track content changes for modified indicator
        this.editor.on('change', () => {
            if (this.ignoringChanges) return;
            
            const tab = this.tabs.find(t => t.id === this.activeTabId);
            if (tab && !tab.modified) {
                tab.modified = true;
                this.renderTabs();
            }
        });
    }
    
    createNewTab(name = null, content = '', filePath = null) {
        // Hide welcome screen
        this.hideWelcomeScreen();
        
        // Use translated name if not provided
        if (!name) {
            name = i18n.t('text.newFile').toLowerCase().replace(/\s+/g, '_') + '.txt';
        }
        
        // Save current tab content
        this.saveCurrentTabContent();
        
        const newTab = {
            id: this.tabIdCounter++,
            name: name,
            content: content,
            modified: false,
            filePath: filePath
        };
        
        this.tabs.push(newTab);
        this.switchToTab(newTab.id);
        this.renderTabs();
        
        // Reinitialize icons after rendering
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
        
        return newTab;
    }
    
    switchToTab(tabId) {
        // Save current tab content first
        this.saveCurrentTabContent();
        
        const tab = this.tabs.find(t => t.id === tabId);
        if (!tab) return;
        
        // Hide welcome screen when switching to a tab
        this.hideWelcomeScreen();
        
        this.activeTabId = tabId;
        this.currentFile = tab.name;
        
        // Ignore the change event when setting content
        this.ignoringChanges = true;
        this.editor.setValue(tab.content);
        this.ignoringChanges = false;
        
        const fileNameEl = document.getElementById('file-name');
        if (fileNameEl) fileNameEl.textContent = tab.name;
        
        this.renderTabs();
        this.runLinter();
        this.refreshShopWidgets();
        this.updateFileStructure();
        this.updateBreadcrumbs();
    }
    
    async closeTab(tabId) {
        const tabIndex = this.tabs.findIndex(t => t.id === tabId);
        if (tabIndex === -1) return;
        
        const tab = this.tabs[tabIndex];
        
        // Don't close pinned tabs
        if (tab.pinned) return;
        
        // Confirm if modified using SweetAlert2
        if (tab.modified) {
            const result = await Swal.fire({
                title: i18n.t('msg.fileNotSaved'),
                html: i18n.t('msg.fileModified', { fileName: tab.name }),
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#f85149',
                cancelButtonColor: '#30363d',
                confirmButtonText: i18n.t('msg.closeWithoutSaving'),
                cancelButtonText: i18n.t('dialog.cancel'),
                background: '#161b22',
                color: '#e6edf3',
                customClass: {
                    popup: 'swal-dark-popup'
                }
            });
            
            if (!result.isConfirmed) {
                return;
            }
        }
        
        // Remove tab
        this.tabs.splice(tabIndex, 1);
        
        // If we closed the active tab, switch to another
        if (tabId === this.activeTabId) {
            if (this.tabs.length === 0) {
                // Show welcome screen when all tabs are closed
                this.showWelcomeScreen();
            } else {
                // Switch to the previous tab or first available
                const newActiveTab = this.tabs[Math.max(0, tabIndex - 1)];
                this.switchToTab(newActiveTab.id);
            }
        } else {
            this.renderTabs();
        }
    }
    
    showWelcomeScreen() {
        const welcomeScreen = document.getElementById('welcome-screen');
        const editorWrapper = document.getElementById('editor-wrapper');
        const breadcrumbs = document.getElementById('breadcrumbs');
        const tabsArea = document.querySelector('.tabs-area');
        
        if (welcomeScreen) welcomeScreen.style.display = 'flex';
        if (editorWrapper) editorWrapper.style.display = 'none';
        if (breadcrumbs) breadcrumbs.style.display = 'none';
        if (tabsArea) tabsArea.style.display = 'none';
        
        this.activeTabId = null;
        this.renderTabs();
    }
    
    hideWelcomeScreen() {
        const welcomeScreen = document.getElementById('welcome-screen');
        const editorWrapper = document.getElementById('editor-wrapper');
        const breadcrumbs = document.getElementById('breadcrumbs');
        const tabsArea = document.querySelector('.tabs-area');
        
        if (welcomeScreen) welcomeScreen.style.display = 'none';
        if (editorWrapper) editorWrapper.style.display = '';
        if (breadcrumbs) breadcrumbs.style.display = '';
        if (tabsArea) tabsArea.style.display = '';
    }
    
    saveCurrentTabContent() {
        const tab = this.tabs.find(t => t.id === this.activeTabId);
        if (tab) {
            tab.content = this.editor.getValue();
        }
    }
    
    renderTabs() {
        const container = document.getElementById('tabs-container');
        
        // Sort tabs: pinned first
        const sortedTabs = [...this.tabs].sort((a, b) => {
            if (a.pinned && !b.pinned) return -1;
            if (!a.pinned && b.pinned) return 1;
            return 0;
        });
        
        container.innerHTML = sortedTabs.map(tab => `
            <div class="tab ${tab.id === this.activeTabId ? 'active' : ''} ${tab.modified ? 'modified' : ''} ${tab.pinned ? 'pinned' : ''}" data-tab="${tab.id}">
                <span class="tab-pin" title="${tab.pinned ? 'Desafixar' : 'Fixar'}"><i data-lucide="${tab.pinned ? 'pin' : 'pin-off'}" class="icon-xs"></i></span>
                <span class="tab-name">${this.escapeHtml(tab.name)}</span>
                <span class="tab-close" title="Fechar"><i data-lucide="x" class="icon-xs"></i></span>
            </div>
        `).join('');
        
        // Reinitialize icons
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }
    
    togglePinTab(tabId) {
        const tab = this.tabs.find(t => t.id === tabId);
        if (tab) {
            tab.pinned = !tab.pinned;
            this.renderTabs();
        }
    }
    
    // ============================================
    // FOLDER / FILE EXPLORER
    // ============================================
    
    openFolder() {
        document.getElementById('folder-input').click();
    }
    
    handleFolderSelect(event) {
        const files = Array.from(event.target.files);
        if (files.length === 0) return;
        
        // Build file tree structure
        this.fileTree = [];
        this.loadedFiles.clear();
        
        // Helper function to get or create a folder in the tree
        const getOrCreateFolder = (tree, pathParts) => {
            if (pathParts.length === 0) return tree;
            
            const folderName = pathParts[0];
            let folder = tree.find(item => item.type === 'folder' && item.name === folderName);
            
            if (!folder) {
                folder = {
                    name: folderName,
                    type: 'folder',
                    expanded: false,
                    children: []
                };
                tree.push(folder);
            }
            
            if (pathParts.length === 1) {
                return folder.children;
            }
            
            return getOrCreateFolder(folder.children, pathParts.slice(1));
        };
        
        // Helper function to sort tree recursively
        const sortTree = (items) => {
            items.sort((a, b) => {
                if (a.type === b.type) return a.name.localeCompare(b.name);
                return a.type === 'folder' ? -1 : 1;
            });
            items.forEach(item => {
                if (item.type === 'folder' && item.children) {
                    sortTree(item.children);
                }
            });
        };
        
        files.forEach(file => {
            // Filter only script files
            if (!file.name.match(/\.(txt|npc|script|yml)$/i)) return;
            
            const pathParts = file.webkitRelativePath.split('/');
            const rootFolder = pathParts.shift(); // Remove root folder name
            const fileName = pathParts.pop();
            
            // Store file reference
            this.loadedFiles.set(file.webkitRelativePath, file);
            
            // Navigate to/create the appropriate folder
            const targetFolder = getOrCreateFolder(this.fileTree, pathParts);
            
            // Add the file
            targetFolder.push({
                name: fileName,
                path: file.webkitRelativePath,
                type: 'file'
            });
        });
        
        // Sort the entire tree recursively
        sortTree(this.fileTree);
        
        // Show sidebar and render tree
        this.showSidebar();
        this.renderFileTree();
        
        // Reset input
        event.target.value = '';
    }
    
    showSidebar() {
        document.getElementById('sidebar').style.display = 'flex';
        document.getElementById('sidebar-resize-handle').style.display = 'block';
        this.setupSidebarResize();
    }
    
    closeSidebar() {
        document.getElementById('sidebar').style.display = 'none';
        document.getElementById('sidebar-resize-handle').style.display = 'none';
    }
    
    setupSidebarResize() {
        const handle = document.getElementById('sidebar-resize-handle');
        const sidebar = document.getElementById('sidebar');
        let isResizing = false;
        
        handle.addEventListener('mousedown', (e) => {
            isResizing = true;
            handle.classList.add('active');
            document.body.style.cursor = 'col-resize';
            document.body.style.userSelect = 'none';
        });
        
        document.addEventListener('mousemove', (e) => {
            if (!isResizing) return;
            const newWidth = e.clientX;
            if (newWidth >= 180 && newWidth <= 400) {
                sidebar.style.width = newWidth + 'px';
            }
        });
        
        document.addEventListener('mouseup', () => {
            if (isResizing) {
                isResizing = false;
                handle.classList.remove('active');
                document.body.style.cursor = '';
                document.body.style.userSelect = '';
            }
        });
    }
    
    renderFileTree(filter = '') {
        const container = document.getElementById('file-tree');
        const filterLower = filter.toLowerCase();
        
        const renderItem = (item, depth = 0, parentPath = '') => {
            const fullPath = parentPath ? `${parentPath}/${item.name}` : item.name;
            
            if (item.type === 'folder') {
                // Check if folder has children (recursively render)
                const childrenHtml = (item.children || [])
                    .map(child => renderItem(child, depth + 1, fullPath))
                    .filter(html => html)
                    .join('');
                
                // If filtering and no matching children, skip this folder
                if (filter && !childrenHtml && !item.name.toLowerCase().includes(filterLower)) return '';
                
                const isExpanded = item.expanded !== false; // Default to expanded
                const chevronIcon = isExpanded ? 'chevron-down' : 'chevron-right';
                const folderIcon = isExpanded ? 'folder-open' : 'folder';
                
                return `
                    <div class="file-tree-item file-tree-folder ${isExpanded ? 'expanded' : ''}" 
                         data-folder-path="${fullPath}" 
                         style="padding-left: ${8 + depth * 14}px;">
                        <span class="folder-chevron"><i data-lucide="${chevronIcon}" class="icon-xs"></i></span>
                        <span class="file-icon"><i data-lucide="${folderIcon}" class="icon-sm"></i></span>
                        <span class="file-name">${this.escapeHtml(item.name)}</span>
                    </div>
                    <div class="folder-contents ${isExpanded ? '' : 'collapsed'}" data-folder="${fullPath}">
                        ${childrenHtml}
                    </div>
                `;
            } else {
                if (filter && !item.name.toLowerCase().includes(filterLower)) return '';
                
                const icon = this.getFileIcon(item.name);
                return `
                    <div class="file-tree-item file-tree-file" 
                         data-path="${item.path}" 
                         style="padding-left: ${22 + depth * 14}px;">
                        <span class="file-icon"><i data-lucide="${icon}" class="icon-sm"></i></span>
                        <span class="file-name">${this.escapeHtml(item.name)}</span>
                    </div>
                `;
            }
        };
        
        container.innerHTML = this.fileTree.map(item => renderItem(item, 0, '')).join('');
        
        // Reinitialize icons
        if (typeof lucide !== 'undefined') lucide.createIcons();
        
        // Add click handlers for folders (toggle)
        container.querySelectorAll('.file-tree-folder').forEach(folderItem => {
            folderItem.addEventListener('click', (e) => {
                e.stopPropagation();
                const folderPath = folderItem.dataset.folderPath;
                this.toggleFolder(folderPath);
            });
        });
        
        // Add click handlers for files (open)
        container.querySelectorAll('.file-tree-file').forEach(fileItem => {
            fileItem.addEventListener('click', (e) => {
                e.stopPropagation();
                const path = fileItem.dataset.path;
                this.openFileFromTree(path);
            });
        });
    }
    
    toggleFolder(folderPath) {
        // Find the folder in the tree (handles nested paths)
        const findFolder = (items, pathParts) => {
            if (pathParts.length === 0) return null;
            
            const folderName = pathParts[0];
            for (const item of items) {
                if (item.type === 'folder' && item.name === folderName) {
                    if (pathParts.length === 1) {
                        return item;
                    }
                    // Check children
                    if (item.children) {
                        const found = findFolder(item.children, pathParts.slice(1));
                        if (found) return found;
                    }
                }
            }
            return null;
        };
        
        const pathParts = folderPath.split('/');
        const folder = findFolder(this.fileTree, pathParts);
        if (folder) {
            folder.expanded = !folder.expanded;
            this.renderFileTree(document.getElementById('file-search').value);
        }
    }
    
    expandAllFolders() {
        const setExpanded = (items, expanded) => {
            for (const item of items) {
                if (item.type === 'folder') {
                    item.expanded = expanded;
                    if (item.children) {
                        setExpanded(item.children, expanded);
                    }
                }
            }
        };
        
        setExpanded(this.fileTree, true);
        this.renderFileTree(document.getElementById('file-search').value);
    }
    
    collapseAllFolders() {
        const setExpanded = (items, expanded) => {
            for (const item of items) {
                if (item.type === 'folder') {
                    item.expanded = expanded;
                    if (item.children) {
                        setExpanded(item.children, expanded);
                    }
                }
            }
        };
        
        setExpanded(this.fileTree, false);
        this.renderFileTree(document.getElementById('file-search').value);
    }
    
    getFileIcon(filename) {
        if (filename.endsWith('.txt')) return 'file-text';
        if (filename.endsWith('.npc')) return 'user';
        if (filename.endsWith('.script')) return 'file-code';
        return 'file';
    }
    
    async openFileFromTree(path) {
        const file = this.loadedFiles.get(path);
        if (!file) return;
        
        // Check if already open in a tab
        const existingTab = this.tabs.find(t => t.filePath === path);
        if (existingTab) {
            this.switchToTab(existingTab.id);
            return;
        }
        
        // Read file content
        try {
            const content = await file.text();
            this.createNewTab(file.name, content, path);
            
            // Mark as active in file tree
            document.querySelectorAll('.file-tree-item').forEach(item => {
                item.classList.remove('active');
                if (item.dataset.path === path) {
                    item.classList.add('active');
                }
            });
        } catch (error) {
            console.error('Error reading file:', error);
            Swal.fire({
                title: 'Erro ao ler arquivo',
                text: error.message,
                icon: 'error',
                background: '#161b22',
                color: '#e6edf3',
                confirmButtonColor: '#f85149'
            });
        }
    }
    
    filterFileTree(filter) {
        this.renderFileTree(filter);
    }
    
    // ============================================
    // TRANSLATION WIZARD
    // ============================================
    
    showTranslationWizard() {
        document.getElementById('translation-modal').style.display = 'flex';
        this.translationTexts = [];
    }
    
    closeTranslationWizard() {
        document.getElementById('translation-modal').style.display = 'none';
    }
    
    extractTextsForTranslation() {
        const code = this.editor.getValue();
        const lines = code.split('\n');
        this.translationTexts = [];
        
        // Regex patterns for extractable texts
        const patterns = [
            { regex: /mes\s+"([^"]+)"/g, type: 'mes' },
            { regex: /mes\s+'([^']+)'/g, type: 'mes' },
            { regex: /select\s*\(\s*"([^"]+)"\s*\)/g, type: 'select' },
            { regex: /menu\s+"([^"]+)"/g, type: 'menu' },
            { regex: /npctalk\s+"([^"]+)"/g, type: 'npctalk' },
            { regex: /announce\s+"([^"]+)"/g, type: 'announce' },
            { regex: /dispbottom\s+"([^"]+)"/g, type: 'dispbottom' },
            { regex: /message\s+[^,]+,\s*"([^"]+)"/g, type: 'message' }
        ];
        
        lines.forEach((line, lineIndex) => {
            patterns.forEach(pattern => {
                let match;
                const regex = new RegExp(pattern.regex.source, 'g');
                while ((match = regex.exec(line)) !== null) {
                    // Skip color codes and special formatting
                    const text = match[1];
                    if (text && text.length > 0 && !/^\^[0-9A-Fa-f]{6}$/.test(text)) {
                        this.translationTexts.push({
                            line: lineIndex + 1,
                            original: text,
                            translation: '',
                            type: pattern.type,
                            fullMatch: match[0]
                        });
                    }
                }
            });
        });
        
        this.renderTranslationTable();
        
        if (this.translationTexts.length === 0) {
            Swal.fire({
                title: 'Nenhum texto encontrado',
                text: 'Não foram encontrados textos de diálogo para traduzir neste script.',
                icon: 'info',
                background: '#161b22',
                color: '#e6edf3'
            });
        } else {
            document.getElementById('btn-apply-translations').disabled = false;
        }
    }
    
    renderTranslationTable() {
        const tbody = document.getElementById('translation-rows');
        
        if (this.translationTexts.length === 0) {
            tbody.innerHTML = `
                <tr class="placeholder-row">
                    <td colspan="3">Nenhum texto encontrado para traduzir</td>
                </tr>
            `;
            return;
        }
        
        tbody.innerHTML = this.translationTexts.map((item, index) => `
            <tr class="translation-row" data-index="${index}">
                <td>${item.line}</td>
                <td class="original-text" title="${this.escapeHtml(item.type)}">${this.escapeHtml(item.original)}</td>
                <td>
                    <input type="text" 
                           class="translation-input" 
                           data-index="${index}"
                           placeholder="Digite a tradução..."
                           value="${this.escapeHtml(item.translation)}">
                </td>
            </tr>
        `).join('');
        
        // Add event listeners to inputs
        tbody.querySelectorAll('.translation-input').forEach(input => {
            input.addEventListener('input', (e) => {
                const index = parseInt(e.target.dataset.index);
                this.translationTexts[index].translation = e.target.value;
                
                // Add visual feedback
                const row = e.target.closest('.translation-row');
                if (e.target.value.trim()) {
                    row.classList.add('translated');
                } else {
                    row.classList.remove('translated');
                }
            });
            
            // Go to line on click
            input.addEventListener('focus', (e) => {
                const index = parseInt(e.target.dataset.index);
                const line = this.translationTexts[index].line - 1;
                this.editor.setCursor({ line: line, ch: 0 });
                this.editor.scrollIntoView({ line: line, ch: 0 }, 200);
            });
        });
    }
    
    applyTranslationsToCode() {
        let code = this.editor.getValue();
        let appliedCount = 0;
        
        // Sort by line in reverse order to avoid offset issues
        const sortedTexts = [...this.translationTexts]
            .filter(item => item.translation.trim() !== '')
            .sort((a, b) => b.line - a.line);
        
        sortedTexts.forEach(item => {
            if (item.translation.trim()) {
                // Replace the original text with the translation
                const escapedOriginal = item.original.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                const regex = new RegExp(escapedOriginal, 'g');
                const newCode = code.replace(regex, item.translation);
                
                if (newCode !== code) {
                    code = newCode;
                    appliedCount++;
                }
            }
        });
        
        if (appliedCount > 0) {
            this.editor.setValue(code);
            
            Swal.fire({
                title: 'Traduções aplicadas!',
                html: `<strong>${appliedCount}</strong> texto(s) foram traduzidos com sucesso.`,
                icon: 'success',
                background: '#161b22',
                color: '#e6edf3',
                confirmButtonColor: '#3fb950'
            });
            
            this.closeTranslationWizard();
        } else {
            Swal.fire({
                title: 'Nenhuma tradução aplicada',
                text: 'Preencha pelo menos uma tradução antes de aplicar.',
                icon: 'warning',
                background: '#161b22',
                color: '#e6edf3'
            });
        }
    }
    
    // Utility
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    // ============================================
    // SNIPPET EDITOR
    // ============================================
    
    showSnippetEditor() {
        const modal = document.getElementById('snippet-editor-modal');
        modal.style.display = 'flex';
        
        this.currentEditingSnippet = null;
        this.selectedCategory = 'all';
        
        this.renderSnippetList();
        this.showEmptyState();
        
        // Setup event listeners
        this.setupSnippetEditorListeners();
        
        // Apply translations
        this.translateSnippetEditor();
    }
    
    setupSnippetEditorListeners() {
        // Close button
        const closeBtn = document.getElementById('btn-close-snippet-editor');
        if (closeBtn && !closeBtn.dataset.listenerAdded) {
            closeBtn.addEventListener('click', () => this.closeSnippetEditor());
            closeBtn.dataset.listenerAdded = 'true';
        }
        
        // Search
        const searchInput = document.getElementById('snippet-search');
        if (searchInput && !searchInput.dataset.listenerAdded) {
            searchInput.addEventListener('input', (e) => {
                this.filterSnippets(e.target.value);
            });
            searchInput.dataset.listenerAdded = 'true';
        }
        
        // Category buttons
        document.querySelectorAll('.snippet-category-btn').forEach(btn => {
            if (!btn.dataset.listenerAdded) {
                btn.addEventListener('click', (e) => {
                    document.querySelectorAll('.snippet-category-btn').forEach(b => b.classList.remove('active'));
                    e.target.classList.add('active');
                    this.selectedCategory = e.target.dataset.category;
                    this.renderSnippetList();
                });
                btn.dataset.listenerAdded = 'true';
            }
        });
        
        // New snippet button
        const newBtn = document.getElementById('btn-new-snippet');
        if (newBtn && !newBtn.dataset.listenerAdded) {
            newBtn.addEventListener('click', () => this.createNewSnippet());
            newBtn.dataset.listenerAdded = 'true';
        }
        
        // Export snippets button
        const exportBtn = document.getElementById('btn-export-snippets');
        if (exportBtn && !exportBtn.dataset.listenerAdded) {
            exportBtn.addEventListener('click', () => this.exportSnippets());
            exportBtn.dataset.listenerAdded = 'true';
        }
        
        // Import snippets button
        const importBtn = document.getElementById('btn-import-snippets');
        const importFile = document.getElementById('snippet-import-file');
        if (importBtn && importFile && !importBtn.dataset.listenerAdded) {
            importBtn.addEventListener('click', () => importFile.click());
            importFile.addEventListener('change', (e) => this.importSnippets(e));
            importBtn.dataset.listenerAdded = 'true';
        }
        
        // Toggle categories button
        const toggleBtn = document.getElementById('toggle-categories');
        const categoriesDiv = document.querySelector('.snippet-categories');
        if (toggleBtn && categoriesDiv && !toggleBtn.dataset.listenerAdded) {
            toggleBtn.addEventListener('click', () => {
                categoriesDiv.classList.toggle('collapsed');
                toggleBtn.classList.toggle('collapsed');
            });
            toggleBtn.dataset.listenerAdded = 'true';
        }
        
        // Form buttons
        const saveBtn = document.getElementById('btn-save-snippet');
        if (saveBtn && !saveBtn.dataset.listenerAdded) {
            saveBtn.addEventListener('click', () => this.saveSnippet());
            saveBtn.dataset.listenerAdded = 'true';
        }
        
        const deleteBtn = document.getElementById('btn-delete-snippet');
        if (deleteBtn && !deleteBtn.dataset.listenerAdded) {
            deleteBtn.addEventListener('click', () => this.deleteSnippet());
            deleteBtn.dataset.listenerAdded = 'true';
        }
        
        const cancelBtn = document.getElementById('btn-cancel-snippet');
        if (cancelBtn && !cancelBtn.dataset.listenerAdded) {
            cancelBtn.addEventListener('click', () => this.cancelSnippetEdit());
            cancelBtn.dataset.listenerAdded = 'true';
        }
        
        const testBtn = document.getElementById('btn-test-snippet');
        if (testBtn && !testBtn.dataset.listenerAdded) {
            testBtn.addEventListener('click', () => this.testSnippet());
            testBtn.dataset.listenerAdded = 'true';
        }
        
        // Template input - update preview
        const templateInput = document.getElementById('snippet-template');
        if (templateInput && !templateInput.dataset.listenerAdded) {
            templateInput.addEventListener('input', () => this.updateSnippetPreview());
            templateInput.dataset.listenerAdded = 'true';
        }
    }
    
    renderSnippetList() {
        if (!this.snippetManager) return;
        
        const listContainer = document.getElementById('snippet-list');
        const searchTerm = document.getElementById('snippet-search').value.toLowerCase();
        
        let snippets = this.snippetManager.getAllSnippets();
        const totalSnippets = snippets.length;
        
        // Filter by category
        if (this.selectedCategory && this.selectedCategory !== 'all') {
            snippets = snippets.filter(s => s.category === this.selectedCategory);
        }
        
        // Filter by search
        if (searchTerm) {
            snippets = snippets.filter(s => {
                const desc = this.snippetManager.getSnippetDescription(s);
                return s.trigger.toLowerCase().includes(searchTerm) ||
                       s.label.toLowerCase().includes(searchTerm) ||
                       desc.toLowerCase().includes(searchTerm);
            });
        }
        
        // Sort by trigger
        snippets.sort((a, b) => a.trigger.localeCompare(b.trigger));
        
        // Update counter
        const counterElement = document.getElementById('snippet-count');
        if (counterElement) {
            counterElement.textContent = snippets.length;
        }
        
        if (snippets.length === 0) {
            listContainer.innerHTML = `<div style="padding: 20px; text-align: center; color: var(--text-muted);">${i18n.t('snippetEditor.noSnippetFound') || 'No snippet found'}</div>`;
            return;
        }
        
        listContainer.innerHTML = snippets.map(snippet => {
            const desc = this.snippetManager.getSnippetDescription(snippet);
            return `
            <div class="snippet-list-item" data-trigger="${snippet.trigger}">
                <div class="snippet-list-item-trigger">${snippet.trigger}</div>
                <div class="snippet-list-item-label">${snippet.label || desc}</div>
                <span class="snippet-list-item-category">${snippet.category || 'Other'}</span>
            </div>
            `;
        }).join('');
        
        // Add click listeners
        listContainer.querySelectorAll('.snippet-list-item').forEach(item => {
            item.addEventListener('click', () => {
                const trigger = item.dataset.trigger;
                this.editSnippet(trigger);
                
                // Update active state
                listContainer.querySelectorAll('.snippet-list-item').forEach(i => i.classList.remove('active'));
                item.classList.add('active');
            });
        });
    }
    
    filterSnippets(searchTerm) {
        this.renderSnippetList();
    }
    
    createNewSnippet() {
        this.currentEditingSnippet = null;
        this.showSnippetForm();
        
        // Clear form
        document.getElementById('snippet-trigger').value = '';
        document.getElementById('snippet-label').value = '';
        document.getElementById('snippet-category').value = 'Custom';
        document.getElementById('snippet-priority').value = '90';
        document.getElementById('snippet-description').value = '';
        document.getElementById('snippet-template').value = '';
        document.getElementById('snippet-preview-content').textContent = '';
        
        document.getElementById('btn-delete-snippet').style.display = 'none';
    }
    
    editSnippet(trigger) {
        if (!this.snippetManager) return;
        
        const snippet = this.snippetManager.getSnippet(trigger);
        if (!snippet) return;
        
        this.currentEditingSnippet = trigger;
        this.showSnippetForm();
        
        // Fill form
        document.getElementById('snippet-trigger').value = snippet.trigger;
        document.getElementById('snippet-label').value = snippet.label || '';
        document.getElementById('snippet-category').value = snippet.category || 'Custom';
        document.getElementById('snippet-priority').value = snippet.priority || 90;
        document.getElementById('snippet-description').value = this.snippetManager.getSnippetDescription(snippet) || '';
        document.getElementById('snippet-template').value = snippet.template || '';
        
        this.updateSnippetPreview();
        
        // Show delete button only for custom snippets
        const isCustom = snippet.category === 'Custom' || snippet.isCustom;
        document.getElementById('btn-delete-snippet').style.display = isCustom ? 'inline-block' : 'none';
    }
    
    saveSnippet() {
        const trigger = document.getElementById('snippet-trigger').value.trim();
        const label = document.getElementById('snippet-label').value.trim();
        const category = document.getElementById('snippet-category').value;
        const priority = parseInt(document.getElementById('snippet-priority').value) || 90;
        const description = document.getElementById('snippet-description').value.trim();
        const template = document.getElementById('snippet-template').value;
        
        if (!trigger) {
            Swal.fire({
                title: 'Erro',
                text: 'O trigger é obrigatório',
                icon: 'error',
                background: '#161b22',
                color: '#e6edf3'
            });
            return;
        }
        
        if (!template) {
            Swal.fire({
                title: 'Erro',
                text: 'O template é obrigatório',
                icon: 'error',
                background: '#161b22',
                color: '#e6edf3'
            });
            return;
        }
        
        const snippetData = {
            trigger,
            label: label || trigger,
            category,
            priority,
            description,
            template,
            isCustom: true
        };
        
        if (this.currentEditingSnippet && this.currentEditingSnippet !== trigger) {
            // Trigger changed, delete old and create new
            this.snippetManager.deleteSnippet(this.currentEditingSnippet);
        }
        
        this.snippetManager.addSnippet(trigger, snippetData);
        this.snippetManager.saveCustomSnippets();
        
        Swal.fire({
            title: 'Sucesso!',
            text: 'Snippet salvo com sucesso',
            icon: 'success',
            background: '#161b22',
            color: '#e6edf3',
            timer: 2000,
            showConfirmButton: false
        });
        
        this.renderSnippetList();
        this.currentEditingSnippet = trigger;
    }
    
    deleteSnippet() {
        if (!this.currentEditingSnippet) return;
        
        Swal.fire({
            title: 'Confirmar exclusão',
            text: 'Tem certeza que deseja deletar este snippet?',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Sim, deletar',
            cancelButtonText: 'Cancelar',
            background: '#161b22',
            color: '#e6edf3'
        }).then((result) => {
            if (result.isConfirmed) {
                this.snippetManager.deleteSnippet(this.currentEditingSnippet);
                this.snippetManager.saveCustomSnippets();
                
                Swal.fire({
                    title: 'Deletado!',
                    text: 'Snippet deletado com sucesso',
                    icon: 'success',
                    background: '#161b22',
                    color: '#e6edf3',
                    timer: 2000,
                    showConfirmButton: false
                });
                
                this.renderSnippetList();
                this.showEmptyState();
                this.currentEditingSnippet = null;
            }
        });
    }
    
    cancelSnippetEdit() {
        this.showEmptyState();
        this.currentEditingSnippet = null;
        
        // Clear active state
        document.querySelectorAll('.snippet-list-item').forEach(item => item.classList.remove('active'));
    }
    
    testSnippet() {
        const template = document.getElementById('snippet-template').value;
        
        if (!template) {
            Swal.fire({
                title: 'Erro',
                text: 'Digite um template para testar',
                icon: 'error',
                background: '#161b22',
                color: '#e6edf3'
            });
            return;
        }
        
        // Close modal and insert snippet in editor
        this.closeSnippetEditor();
        
        const expanded = this.snippetManager.expandTemplate(template);
        this.editor.replaceSelection(expanded);
        this.editor.focus();
    }
    
    updateSnippetPreview() {
        const template = document.getElementById('snippet-template').value;
        const preview = document.getElementById('snippet-preview-content');
        
        if (!template) {
            preview.textContent = '';
            return;
        }
        
        const expanded = this.snippetManager.expandTemplate(template);
        preview.textContent = expanded;
    }
    
    showSnippetForm() {
        document.getElementById('snippet-form').style.display = 'block';
        document.getElementById('snippet-empty-state').style.display = 'none';
    }
    
    showEmptyState() {
        document.getElementById('snippet-form').style.display = 'none';
        document.getElementById('snippet-empty-state').style.display = 'flex';
    }
    
    closeSnippetEditor() {
        document.getElementById('snippet-editor-modal').style.display = 'none';
        this.currentEditingSnippet = null;
    }
    
    exportSnippets() {
        const json = this.snippetManager.exportSnippets();
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `rathena-snippets-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        Swal.fire({
            title: 'Exportado!',
            text: 'Snippets exportados com sucesso',
            icon: 'success',
            background: '#161b22',
            color: '#e6edf3',
            timer: 2000,
            showConfirmButton: false
        });
    }
    
    async importSnippets(event) {
        const file = event.target.files[0];
        if (!file) return;
        
        try {
            const text = await file.text();
            const success = this.snippetManager.importSnippets(text);
            
            if (success) {
                this.renderSnippetList();
                
                Swal.fire({
                    title: 'Importado!',
                    text: 'Snippets importados com sucesso',
                    icon: 'success',
                    background: '#161b22',
                    color: '#e6edf3',
                    timer: 2000,
                    showConfirmButton: false
                });
            } else {
                throw new Error('Formato inválido');
            }
        } catch (e) {
            Swal.fire({
                title: 'Erro',
                text: 'Erro ao importar snippets: ' + e.message,
                icon: 'error',
                background: '#161b22',
                color: '#e6edf3'
            });
        }
        
        // Reset file input
        event.target.value = '';
    }
}

// Adicionar métodos faltantes ao RathenaIDE
RathenaIDE.prototype.setupLearningListeners = function() {
    // Menu "Aprender"
    const menuLearning = document.getElementById('menu-learning');
    if (menuLearning) {
        menuLearning.addEventListener('click', () => {
            if (this.learningSystem) {
                this.learningSystem.openLearningMode();
            }
        });
    }
    
    // Botão "Aprender" na toolbar
    const btnLearning = document.getElementById('btn-learning');
    if (btnLearning) {
        btnLearning.addEventListener('click', () => {
            if (this.learningSystem) {
                this.learningSystem.openLearningMode();
            }
        });
    }
    
    // Atalho F1
    document.addEventListener('keydown', (e) => {
        if (e.key === 'F1') {
            e.preventDefault();
            if (this.learningSystem) {
                this.learningSystem.openLearningMode();
            }
        }
    });
};

/**
 * Aplica as traduções em todos os elementos da interface
 */
RathenaIDE.prototype.applyTranslations = function() {
    // Menu Bar - File
    this.translateElement('.menu-item:nth-child(2) .menu-title', 'menu.file');
    this.translateElement('#menu-new-file span:first-child', 'menu.file.new');
    this.translateElement('#menu-open-file span:first-child', 'menu.file.open');
    this.translateElement('#menu-open-folder span:first-child', 'menu.file.openFolder');
    this.translateElement('#menu-save span:first-child', 'menu.file.save');
    this.translateElement('#menu-save-as span:first-child', 'menu.file.saveAs');
    this.translateElement('#menu-close-tab span:first-child', 'menu.file.close');
    
    // Menu Bar - Edit
    this.translateElement('.menu-item:nth-child(3) .menu-title', 'menu.edit');
    this.translateElement('#menu-undo span:first-child', 'menu.edit.undo');
    this.translateElement('#menu-redo span:first-child', 'menu.edit.redo');
    this.translateElement('#menu-cut span:first-child', 'menu.edit.cut');
    this.translateElement('#menu-copy span:first-child', 'menu.edit.copy');
    this.translateElement('#menu-paste span:first-child', 'menu.edit.paste');
    this.translateElement('#menu-find span:first-child', 'menu.edit.find');
    this.translateElement('#menu-replace span:first-child', 'menu.edit.replace');
    this.translateElement('#menu-format span:first-child', 'menu.edit.format');
    this.translateElement('#menu-toggle-comment span:first-child', 'menu.edit.toggleComment');
    
    // Menu Bar - Selection
    this.translateElement('.menu-item:nth-child(4) .menu-title', 'menu.selection');
    this.translateElement('#menu-select-all span:first-child', 'menu.selection.selectAll');
    this.translateElement('#menu-select-line span:first-child', 'menu.selection.selectLine');
    this.translateElement('#menu-duplicate-line span:first-child', 'menu.selection.duplicateLine');
    this.translateElement('#menu-move-line-up span:first-child', 'menu.selection.moveLineUp');
    this.translateElement('#menu-move-line-down span:first-child', 'menu.selection.moveLineDown');
    
    // Menu Bar - View
    this.translateElement('.menu-item:nth-child(5) .menu-title', 'menu.view');
    this.translateElement('#menu-toggle-sidebar span:first-child', 'menu.view.toggleSidebar');
    this.translateElement('#menu-toggle-minimap span:first-child', 'menu.view.toggleMinimap');
    this.translateElement('#menu-toggle-whitespace span:first-child', 'menu.view.toggleWhitespace');
    this.translateElement('#menu-zoom-in span:first-child', 'menu.view.zoomIn');
    this.translateElement('#menu-zoom-out span:first-child', 'menu.view.zoomOut');
    this.translateElement('#menu-zoom-reset span:first-child', 'menu.view.zoomReset');
    this.translateElement('#menu-toggle-theme span:first-child', 'menu.view.toggleTheme');
    
    // Menu Bar - Go
    this.translateElement('.menu-item:nth-child(6) .menu-title', 'menu.go');
    this.translateElement('#menu-goto-line span:first-child', 'menu.go.gotoLine');
    this.translateElement('#menu-goto-definition span:first-child', 'menu.go.gotoDefinition');
    this.translateElement('#menu-peek-definition span:first-child', 'menu.go.peekDefinition');
    this.translateElement('#menu-find-references span:first-child', 'menu.go.findReferences');
    
    // Menu Bar - Run
    this.translateElement('.menu-item:nth-child(7) .menu-title', 'menu.run');
    this.translateElement('#menu-run span:nth-child(2)', 'menu.run.start');
    this.translateElement('#menu-pause span:nth-child(2)', 'menu.run.pause');
    this.translateElement('#menu-step span:nth-child(2)', 'menu.run.step');
    this.translateElement('#menu-stop span:nth-child(2)', 'menu.run.stop');
    this.translateElement('#menu-toggle-breakpoint span:nth-child(2)', 'menu.run.toggleBreakpoint');
    this.translateElement('#menu-clear-breakpoints span:nth-child(2)', 'menu.run.clearBreakpoints');
    
    // Menu Bar - Tools
    this.translateElement('.menu-item:nth-child(8) .menu-title', 'menu.tools');
    this.translateElement('#menu-shop-generator span:nth-child(2)', 'menu.tools.shopGenerator');
    this.translateElement('#menu-dead-code span:nth-child(2)', 'menu.tools.deadCode');
    this.translateElement('#menu-translation-wizard span:nth-child(2)', 'menu.tools.translationWizard');
    this.translateElement('#menu-flow-analysis span:nth-child(2)', 'menu.tools.flowAnalysis');
    this.translateElement('#menu-snippet-editor span:nth-child(2)', 'menu.tools.snippetEditor');
    this.translateElement('#menu-player-config span:nth-child(2)', 'menu.tools.playerConfig');
    this.translateElement('#menu-commands-reference span:nth-child(2)', 'menu.tools.commandsReference');
    
    // Menu Bar - Help
    this.translateElement('.menu-item:nth-child(9) .menu-title', 'menu.help');
    this.translateElement('#menu-learning span:nth-child(2)', 'menu.help.learning');
    this.translateElement('#menu-keyboard-shortcuts span:nth-child(2)', 'menu.help.keyboardShortcuts');
    this.translateElement('#menu-documentation span:nth-child(2)', 'menu.help.documentation');
    this.translateElement('#menu-settings span:nth-child(2)', 'menu.help.settings');
    this.translateElement('#menu-about span:nth-child(2)', 'menu.help.about');
    
    // Sidebar tabs
    this.translateElement('.sidebar-tab[data-tab="explorer"]', 'sidebar.explorer');
    this.translateElement('.sidebar-tab[data-tab="search"]', 'sidebar.search');
    this.translateElement('.sidebar-tab[data-tab="outline"]', 'sidebar.outline');
    this.translateElement('.sidebar-tab[data-tab="problems"]', 'sidebar.problems');
    
    // Sidebar titles
    const sidebarTitle = document.querySelector('.sidebar-title');
    if (sidebarTitle) {
        const icon = sidebarTitle.querySelector('i');
        if (icon) {
            const iconClone = icon.cloneNode(true);
            sidebarTitle.textContent = ' ' + i18n.t('sidebar.files');
            sidebarTitle.insertBefore(iconClone, sidebarTitle.firstChild);
        }
    }
    
    // Panel titles
    this.translatePanelTitle('.panel-title', 'message-square', 'panel.npcDialogue');
    this.translatePanelTitle('.panel-title', 'variable', 'panel.variables');
    this.translatePanelTitle('.panel-title', 'list-tree', 'panel.fileStructure');
    this.translatePanelTitle('.panel-title', 'scroll-text', 'panel.executionLog');
    
    // Problems panel title (tem estrutura diferente)
    const problemsTitle = document.querySelector('#problems-panel-title');
    if (problemsTitle) {
        const icon = problemsTitle.querySelector('i');
        const errorCount = problemsTitle.querySelector('#error-count');
        if (icon && errorCount) {
            const iconClone = icon.cloneNode(true);
            const errorCountClone = errorCount.cloneNode(true);
            problemsTitle.textContent = ' ' + i18n.t('sidebar.problems') + ' ';
            problemsTitle.insertBefore(iconClone, problemsTitle.firstChild);
            problemsTitle.appendChild(errorCountClone);
        }
    }
    
    // Buttons with tooltips
    this.translateTooltip('#btn-run', 'tooltip.run');
    this.translateTooltip('#btn-pause', 'tooltip.pause');
    this.translateTooltip('#btn-clear-dialog', 'tooltip.clear');
    this.translateTooltip('#btn-clear-log', 'tooltip.clear');
    this.translateTooltip('#btn-close-sidebar', 'tooltip.closePanel');
    
    // Tab close buttons
    const tabCloses = document.querySelectorAll('.tab-close');
    tabCloses.forEach(el => el.title = i18n.t('tooltip.close'));
    
    // Variable scope filter
    this.translateVariableScopeFilter();
    
    // Output Panel
    this.translateElement('.output-header h3', 'output.title');
    
    // Settings Modal
    this.translateElement('#settings-modal .modal-header h2', 'settings.title');
    this.translateElement('label[for="setting-language"]', 'settings.language');
    this.translateElement('label[for="setting-theme"]', 'settings.theme');
    this.translateElement('label[for="setting-font-size"]', 'settings.fontSize');
    this.translateElement('label[for="setting-line-height"]', 'settings.lineHeight');
    
    // Settings checkboxes
    this.translateCheckbox('#setting-line-numbers', 'settings.lineNumbers.label');
    this.translateCheckbox('#setting-line-wrapping', 'settings.wordWrap.label');
    this.translateCheckbox('#setting-auto-close-brackets', 'settings.autoCloseBrackets');
    this.translateCheckbox('#setting-highlight-active-line', 'settings.highlightActiveLine');
    this.translateCheckbox('#setting-match-brackets', 'settings.matchBrackets');
    
    // Settings descriptions
    this.translateDescription('#setting-font-size', 'settings.fontSize.recommended');
    this.translateDescription('#setting-line-height', 'settings.lineHeight.spacing');
    
    // Settings buttons
    const saveBtn = document.querySelector('#btn-save-settings');
    if (saveBtn) {
        const icon = saveBtn.querySelector('i');
        if (icon) {
            const iconClone = icon.cloneNode(true);
            saveBtn.textContent = ' ' + i18n.t('settings.save');
            saveBtn.insertBefore(iconClone, saveBtn.firstChild);
        }
    }
    
    const resetBtn = document.querySelector('#btn-reset-settings');
    if (resetBtn) {
        const icon = resetBtn.querySelector('i');
        if (icon) {
            const iconClone = icon.cloneNode(true);
            resetBtn.textContent = ' ' + i18n.t('settings.reset');
            resetBtn.insertBefore(iconClone, resetBtn.firstChild);
        }
    }
    
    // Theme options
    const themeSelect = document.querySelector('#setting-theme');
    if (themeSelect) {
        const options = themeSelect.querySelectorAll('option');
        if (options[0]) options[0].textContent = i18n.t('settings.theme.dark');
        if (options[1]) options[1].textContent = i18n.t('settings.theme.light');
    }
    
    // Snippets Modal
    this.translateElement('#snippets-modal .modal-header h2', 'snippets.title');
    
    // Commands Modal
    this.translateElement('#commands-modal .modal-header h2', 'commands.title');
    
    // Placeholders
    this.translatePlaceholder('#file-search', 'placeholder.searchFile');
    this.translatePlaceholder('#commands-search', 'placeholder.searchCommand');
    this.translatePlaceholder('#snippet-search', 'placeholder.searchSnippet');
    this.translatePlaceholder('#input-field', 'placeholder.inputValue');
    this.translatePlaceholder('#var-name-input', 'placeholder.varName');
    this.translatePlaceholder('#var-value-input', 'placeholder.varValue');
    this.translatePlaceholder('#snippet-trigger', 'placeholder.snippetTrigger');
    this.translatePlaceholder('#snippet-label', 'placeholder.snippetLabel');
    this.translatePlaceholder('#snippet-description', 'placeholder.snippetDescription');
    this.translatePlaceholder('#snippet-template', 'placeholder.snippetTemplate');
    this.translatePlaceholder('#inv-item-id', 'placeholder.itemId');
    this.translatePlaceholder('#inv-item-qty', 'placeholder.itemQty');
    
    // Static text elements
    this.translateStaticText('.dialog-placeholder', 'text.executeScript');
    this.translateStaticText('.variables-placeholder', 'text.noVariables');
    this.translateStaticText('.structure-placeholder', 'text.loadFile');
    this.translateStaticText('.log-placeholder', 'text.executionLog');
    this.translateStaticText('.errors-placeholder', 'text.noProblems');
    
    // Context menu items
    this.translateContextMenu();
    
    // Modal titles
    this.translateModalTitles();
    
    // Status bar
    const statusText = document.querySelector('.status-text');
    if (statusText && (statusText.textContent.includes('Pronto') || statusText.textContent.includes('Ready'))) {
        statusText.textContent = i18n.t('status.ready');
    }
    
    // Status indicator
    const statusIndicator = document.querySelector('#status-indicator');
    if (statusIndicator && (statusIndicator.textContent.includes('Pronto') || statusIndicator.textContent.includes('Ready'))) {
        statusIndicator.textContent = i18n.t('status.ready');
    }
    
    // Refresh icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
};

/**
 * Helper para traduzir um elemento
 */
RathenaIDE.prototype.translateElement = function(selector, key) {
    const element = document.querySelector(selector);
    if (element) {
        const translation = i18n.t(key);
        if (translation !== key) { // Só atualiza se a tradução existir
            // Preserva ícones se existirem
            const icon = element.querySelector('[data-lucide]');
            if (icon) {
                const iconClone = icon.cloneNode(true);
                element.textContent = translation;
                element.insertBefore(iconClone, element.firstChild);
            } else {
                element.textContent = translation;
            }
        }
    }
};

/**
 * Helper para traduzir título de painel com ícone
 */
RathenaIDE.prototype.translatePanelTitle = function(selector, iconName, key) {
    const elements = document.querySelectorAll(selector);
    elements.forEach(element => {
        const icon = element.querySelector(`[data-lucide="${iconName}"]`);
        if (icon) {
            const iconClone = icon.cloneNode(true);
            element.textContent = ' ' + i18n.t(key);
            element.insertBefore(iconClone, element.firstChild);
        }
    });
};

/**
 * Helper para traduzir tooltip
 */
RathenaIDE.prototype.translateTooltip = function(selector, key) {
    const element = document.querySelector(selector);
    if (element) {
        element.title = i18n.t(key);
    }
};

/**
 * Helper para traduzir checkbox label
 */
RathenaIDE.prototype.translateCheckbox = function(checkboxId, key) {
    const checkbox = document.querySelector(checkboxId);
    if (checkbox) {
        const label = checkbox.closest('.setting-checkbox');
        if (label) {
            const span = label.querySelector('span');
            if (span) {
                span.textContent = i18n.t(key);
            }
        }
    }
};

/**
 * Helper para traduzir description
 */
RathenaIDE.prototype.translateDescription = function(inputId, key) {
    const input = document.querySelector(inputId);
    if (input) {
        const settingItem = input.closest('.setting-item');
        if (settingItem) {
            const description = settingItem.querySelector('.setting-description');
            if (description) {
                description.textContent = i18n.t(key);
            }
        }
    }
};

/**
 * Helper para traduzir placeholder
 */
RathenaIDE.prototype.translatePlaceholder = function(selector, key) {
    const element = document.querySelector(selector);
    if (element) {
        element.placeholder = i18n.t(key);
    }
};

/**
 * Helper para traduzir texto estático
 */
RathenaIDE.prototype.translateStaticText = function(selector, key) {
    const element = document.querySelector(selector);
    if (element) {
        element.textContent = i18n.t(key);
    }
};

/**
 * Traduz o menu de contexto
 */
RathenaIDE.prototype.translateContextMenu = function() {
    const contextItems = [
        { selector: '[data-action="peek-definition"]', key: 'context.peekDefinition' },
        { selector: '[data-action="goto-definition"]', key: 'context.gotoDefinition' },
        { selector: '[data-action="find-references"]', key: 'context.findReferences' },
        { selector: '[data-action="toggle-comment"]', key: 'context.toggleComment' },
        { selector: '[data-action="surround-with"]', key: 'context.surroundWith' },
        { selector: '[data-action="format-code"]', key: 'context.formatCode' },
        { selector: '[data-action="copy"]', key: 'context.copy' },
        { selector: '[data-action="cut"]', key: 'context.cut' },
        { selector: '[data-action="paste"]', key: 'context.paste' }
    ];
    
    contextItems.forEach(item => {
        const element = document.querySelector(`.context-menu-item${item.selector}`);
        if (element) {
            const text = element.textContent.split('\n')[0].trim(); // Pega só o texto, sem o atalho
            const icon = element.querySelector('i');
            const shortcut = element.querySelector('.context-shortcut');
            
            if (icon && shortcut) {
                const iconClone = icon.cloneNode(true);
                const shortcutClone = shortcut.cloneNode(true);
                element.textContent = '';
                element.appendChild(iconClone);
                element.appendChild(document.createTextNode(' ' + i18n.t(item.key)));
                element.appendChild(shortcutClone);
            }
        }
    });
};

/**
 * Traduz títulos dos modais
 */
RathenaIDE.prototype.translateModalTitles = function() {
    // Shop Generator
    const shopTitle = document.querySelector('#shop-generator-modal .modal-header h2');
    if (shopTitle) {
        const icon = shopTitle.querySelector('i');
        if (icon) {
            const iconClone = icon.cloneNode(true);
            shopTitle.textContent = ' ' + i18n.t('modal.shopGenerator');
            shopTitle.insertBefore(iconClone, shopTitle.firstChild);
        }
    }
    
    // Dead Code Detection
    const deadCodeTitle = document.querySelector('#dead-code-modal .modal-header h2');
    if (deadCodeTitle) {
        const icon = deadCodeTitle.querySelector('i');
        if (icon) {
            const iconClone = icon.cloneNode(true);
            deadCodeTitle.textContent = ' ' + i18n.t('modal.deadCode');
            deadCodeTitle.insertBefore(iconClone, deadCodeTitle.firstChild);
        }
    }
    
    // Translation Wizard
    const translationTitle = document.querySelector('#translation-modal .modal-header h2');
    if (translationTitle) {
        const icon = translationTitle.querySelector('i');
        if (icon) {
            const iconClone = icon.cloneNode(true);
            translationTitle.textContent = ' ' + i18n.t('modal.translationWizard');
            translationTitle.insertBefore(iconClone, translationTitle.firstChild);
        }
    }
    
    // Flow Analysis
    const flowTitle = document.querySelector('#flow-modal .modal-header h2');
    if (flowTitle) {
        const icon = flowTitle.querySelector('i');
        if (icon) {
            const iconClone = icon.cloneNode(true);
            flowTitle.textContent = ' ' + i18n.t('modal.flowAnalysis');
            flowTitle.insertBefore(iconClone, flowTitle.firstChild);
        }
    }
    
    // Translate modal buttons and labels
    this.translateElement('#btn-apply-player-config', 'button.apply');
    this.translateElement('#btn-reset-player-config', 'button.reset');
    this.translateElement('#btn-extract-texts', 'button.extractTexts');
    this.translateElement('#btn-apply-translations', 'button.applyTranslations');
    this.translateElement('#btn-save-snippet', 'button.save');
    this.translateElement('#btn-cancel-snippet', 'button.cancel');
    
    // Welcome Screen
    this.translateWelcomeScreen();
    
    // Shop Generator Modal
    this.translateShopGenerator();
    
    // Player Config Modal
    this.translatePlayerConfig();
    
    // Flow Analysis Modal
    this.translateFlowAnalysis();
    
    // Snippet Editor Modal
    this.translateSnippetEditor();
    
    // Translation Wizard Modal
    this.translateTranslationWizard();
    
    // Dead Code Modal
    this.translateDeadCodeModal();
};

/**
 * Traduz a tela de boas-vindas
 */
RathenaIDE.prototype.translateWelcomeScreen = function() {
    // Title
    const welcomeTitle = document.querySelector('.welcome-title');
    if (welcomeTitle) {
        welcomeTitle.textContent = 'rAthena Script Toolkit';
    }
    
    // Subtitle
    const welcomeSubtitle = document.querySelector('.welcome-subtitle');
    if (welcomeSubtitle) {
        welcomeSubtitle.textContent = i18n.t('welcome.subtitle');
    }
    
    // Buttons - usando o seletor correto e preservando estrutura
    const newFileBtn = document.querySelector('#welcome-new-file span');
    if (newFileBtn) {
        newFileBtn.textContent = i18n.t('welcome.newFile');
    }
    
    const openFileBtn = document.querySelector('#welcome-open-file span');
    if (openFileBtn) {
        openFileBtn.textContent = i18n.t('welcome.openFile');
    }
    
    const openFolderBtn = document.querySelector('#welcome-open-folder span');
    if (openFolderBtn) {
        openFolderBtn.textContent = i18n.t('welcome.openFolder');
    }
    
    // Recent files header
    const recentHeader = document.querySelector('.welcome-recent h3');
    if (recentHeader) {
        recentHeader.textContent = i18n.t('welcome.recent');
    }
};

/**
 * Traduz o modal do Shop Generator
 */
RathenaIDE.prototype.translateShopGenerator = function() {
    // Labels
    const labels = {
        '.form-label:nth-of-type(1)': 'shopGen.npcName',
        '.form-label:nth-of-type(2)': 'shopGen.map',
        '.form-label:nth-of-type(3)': 'shopGen.coordinates',
        '.form-label:nth-of-type(4)': 'shopGen.type',
        '.form-label:nth-of-type(5)': 'shopGen.sprite',
        '.form-label:nth-of-type(6)': 'shopGen.items'
    };
    
    // Translate labels within shop modal
    const shopModal = document.querySelector('#shop-generator-modal');
    if (shopModal) {
        const labels = shopModal.querySelectorAll('.form-label, label');
        if (labels[0]) labels[0].textContent = i18n.t('shopGen.npcName');
        if (labels[1]) labels[1].textContent = i18n.t('shopGen.map');
        if (labels[2]) labels[2].textContent = i18n.t('shopGen.coordinates');
        if (labels[3]) labels[3].textContent = i18n.t('shopGen.type');
        if (labels[4]) labels[4].textContent = i18n.t('shopGen.sprite');
        if (labels[5]) labels[5].textContent = i18n.t('shopGen.items');
        
        // Preview label
        const previewLabel = shopModal.querySelector('.shop-preview-label');
        if (previewLabel) previewLabel.textContent = i18n.t('shopGen.preview');
        
        // Button
        const insertBtn = shopModal.querySelector('button.btn-primary');
        if (insertBtn) {
            const icon = insertBtn.querySelector('i');
            if (icon) {
                const iconClone = icon.cloneNode(true);
                insertBtn.textContent = ' ' + i18n.t('button.insertInEditor');
                insertBtn.insertBefore(iconClone, insertBtn.firstChild);
            }
        }
    }
};

/**
 * Traduz o modal de configuração do player
 */
RathenaIDE.prototype.translatePlayerConfig = function() {
    const playerModal = document.querySelector('#player-modal');
    if (playerModal) {
        // Title
        const title = playerModal.querySelector('.modal-header h2');
        if (title) {
            title.textContent = `🎮 ${i18n.t('playerConfig.title')}`;
        }
        
        // Sections
        const sections = playerModal.querySelectorAll('.config-section h3');
        if (sections[0]) sections[0].textContent = `👤 ${i18n.t('playerConfig.basicInfo')}`;
        if (sections[1]) sections[1].textContent = `❤️ ${i18n.t('playerConfig.status')}`;
        if (sections[2]) sections[2].textContent = `🎒 ${i18n.t('playerConfig.inventory')}`;
        
        // Labels
        const labels = playerModal.querySelectorAll('label');
        labels.forEach(label => {
            const text = label.textContent.trim();
            if (text.includes('Nome:') || text.includes('Name:')) {
                label.childNodes[0].textContent = i18n.t('playerConfig.name') + ' ';
            }
            else if (text.includes('Base Level:')) {
                label.childNodes[0].textContent = i18n.t('playerConfig.baseLevel') + ' ';
            }
            else if (text.includes('Job Level:')) {
                label.childNodes[0].textContent = i18n.t('playerConfig.jobLevel') + ' ';
            }
            else if (text.includes('Zeny:')) {
                label.childNodes[0].textContent = i18n.t('playerConfig.zeny') + ' ';
            }
            else if (text.includes('HP:') && !text.includes('Max')) {
                label.childNodes[0].textContent = i18n.t('playerConfig.hp') + ' ';
            }
            else if (text.includes('Max HP:')) {
                label.childNodes[0].textContent = i18n.t('playerConfig.maxHp') + ' ';
            }
            else if (text.includes('SP:') && !text.includes('Max')) {
                label.childNodes[0].textContent = i18n.t('playerConfig.sp') + ' ';
            }
            else if (text.includes('Max SP:')) {
                label.childNodes[0].textContent = i18n.t('playerConfig.maxSp') + ' ';
            }
        });
        
        // Buttons
        const applyBtn = playerModal.querySelector('#btn-apply-player-config');
        if (applyBtn) {
            applyBtn.textContent = i18n.t('playerConfig.apply');
        }
        
        const resetBtn = playerModal.querySelector('#btn-reset-player-config');
        if (resetBtn) {
            resetBtn.textContent = i18n.t('playerConfig.reset');
        }
        
        // Placeholders
        const itemIdInput = playerModal.querySelector('#inv-item-id');
        if (itemIdInput) {
            itemIdInput.placeholder = i18n.t('placeholder.itemId');
        }
        
        const itemQtyInput = playerModal.querySelector('#inv-item-qty');
        if (itemQtyInput) {
            itemQtyInput.placeholder = i18n.t('placeholder.quantity');
        }
    }
};

/**
 * Traduz o modal de análise de fluxo
 */
RathenaIDE.prototype.translateFlowAnalysis = function() {
    const flowModal = document.querySelector('#flow-modal');
    if (flowModal) {
        // Title
        const title = flowModal.querySelector('.modal-header h2');
        if (title) {
            title.textContent = `📊 ${i18n.t('flowAnalysis.title')}`;
        }
        
        // Sidebar headers (h3 elements)
        const sidebarHeaders = flowModal.querySelectorAll('.flow-sidebar h3');
        if (sidebarHeaders[0]) {
            sidebarHeaders[0].textContent = `📍 ${i18n.t('flowAnalysis.labels')}`;
        }
        if (sidebarHeaders[1]) {
            sidebarHeaders[1].textContent = `📞 ${i18n.t('flowAnalysis.subroutines')}`;
        }
        if (sidebarHeaders[2]) {
            sidebarHeaders[2].textContent = `🔗 ${i18n.t('flowAnalysis.calls')}`;
        }
    }
};

/**
 * Traduz o modal do editor de snippets
 */
RathenaIDE.prototype.translateSnippetEditor = function() {
    const snippetModal = document.querySelector('#snippet-editor-modal');
    if (snippetModal) {
        // Title
        const title = snippetModal.querySelector('.modal-header h2');
        if (title) {
            title.textContent = `⚡ ${i18n.t('snippetEditor.title')}`;
        }
        
        // Search placeholder
        const searchInput = snippetModal.querySelector('#snippet-search');
        if (searchInput) {
            searchInput.placeholder = i18n.t('placeholder.searchSnippet');
        }
        
        // Buttons
        const newBtn = snippetModal.querySelector('#btn-new-snippet span');
        if (newBtn) {
            newBtn.textContent = i18n.t('snippetEditor.new');
        }
        
        const exportBtn = snippetModal.querySelector('#btn-export-snippets span');
        if (exportBtn) {
            exportBtn.textContent = i18n.t('snippetEditor.export');
        }
        
        const importBtn = snippetModal.querySelector('#btn-import-snippets span');
        if (importBtn) {
            importBtn.textContent = i18n.t('snippetEditor.import');
        }
        
        // Filter label
        const filterBtn = snippetModal.querySelector('#toggle-categories span');
        if (filterBtn) {
            filterBtn.textContent = i18n.t('snippetEditor.filterByCategory');
        }
        
        // Snippet counter text
        const snippetCountLabel = snippetModal.querySelector('#snippet-count-label');
        if (snippetCountLabel) {
            snippetCountLabel.textContent = i18n.t('snippetEditor.snippets');
        }
        
        // Empty state
        const emptyState = snippetModal.querySelector('.snippet-editor-empty h3');
        if (emptyState) emptyState.textContent = i18n.t('snippetEditor.noSnippetSelected');
        
        const emptyStateP = snippetModal.querySelector('.snippet-editor-empty p');
        if (emptyStateP) emptyStateP.textContent = i18n.t('snippetEditor.selectOrCreate');
        
        // Category "All" button
        const allCategoryBtn = snippetModal.querySelector('.snippet-category-btn[data-category="all"]');
        if (allCategoryBtn) {
            allCategoryBtn.textContent = i18n.t('snippetEditor.all');
        }
        
        // Translate all category buttons
        const categoryMapping = {
            'Advanced': 'category.advanced',
            'Announce': 'category.announce',
            'Attendance': 'category.attendance',
            'Bank': 'category.bank',
            'Channel': 'category.channel',
            'Clan': 'category.clan',
            'Control Flow': 'category.controlFlow',
            'Conversion': 'category.conversion',
            'Economy': 'category.economy',
            'Effect': 'category.effect',
            'Effects': 'category.effects',
            'Equipamento': 'category.equipment',
            'Events': 'category.events',
            'Functions': 'category.functions',
            'Instance': 'category.instance',
            'Magic': 'category.magic',
            'Map': 'category.map',
            'Math': 'category.math',
            'Mercenary': 'category.mercenary',
            'Monster': 'category.monster',
            'Monsters': 'category.monsters',
            'Navigation': 'category.navigation',
            'Outros': 'category.other',
            'Permission': 'category.permission',
            'Player': 'category.player',
            'Reputation': 'category.reputation',
            'Security': 'category.security',
            'Shop': 'category.shop',
            'Storage': 'category.storage',
            'System': 'category.system',
            'Time': 'category.time',
            'Unit': 'category.unit',
            'Utility': 'category.utility',
            'Waitingroom': 'category.waitingRoom'
        };
        
        const categoryBtns = snippetModal.querySelectorAll('.snippet-category-btn');
        categoryBtns.forEach(btn => {
            const category = btn.getAttribute('data-category');
            if (categoryMapping[category]) {
                btn.textContent = i18n.t(categoryMapping[category]);
            }
        });
    }
};

/**
 * Traduz o modal do wizard de tradução
 */
RathenaIDE.prototype.translateTranslationWizard = function() {
    const translationModal = document.querySelector('#translation-modal');
    if (translationModal) {
        // Title
        const title = translationModal.querySelector('.modal-header h2');
        if (title) {
            title.textContent = `🌐 ${i18n.t('menu.tools.translationWizard')}`;
        }
        
        // Description
        const description = translationModal.querySelector('.translation-info p');
        if (description) {
            description.textContent = i18n.t('translation.description');
        }
        
        // Language label
        const langLabel = translationModal.querySelector('.translation-controls label');
        if (langLabel) {
            langLabel.childNodes[0].textContent = i18n.t('translation.targetLanguage') + ' ';
        }
        
        // Buttons
        const extractBtn = translationModal.querySelector('#btn-extract-texts');
        if (extractBtn) {
            const icon = extractBtn.querySelector('i');
            if (icon) {
                const iconClone = icon.cloneNode(true);
                extractBtn.textContent = ' ' + i18n.t('translation.extractTexts');
                extractBtn.insertBefore(iconClone, extractBtn.firstChild);
            }
        }
        
        const applyBtn = translationModal.querySelector('#btn-apply-translations');
        if (applyBtn) {
            const icon = applyBtn.querySelector('i');
            if (icon) {
                const iconClone = icon.cloneNode(true);
                applyBtn.textContent = ' ' + i18n.t('translation.applyTranslations');
                applyBtn.insertBefore(iconClone, applyBtn.firstChild);
            }
        }
        
        // Table headers
        const headers = translationModal.querySelectorAll('th');
        if (headers[0]) headers[0].textContent = i18n.t('translation.line');
        if (headers[1]) headers[1].textContent = i18n.t('translation.originalText');
        if (headers[2]) headers[2].textContent = i18n.t('translation.translation');
        
        // Empty state
        const emptyState = translationModal.querySelector('.placeholder-row td');
        if (emptyState) {
            emptyState.textContent = i18n.t('translation.clickExtract');
        }
    }
};

/**
 * Traduz o modal de dead code
 */
RathenaIDE.prototype.translateDeadCodeModal = function() {
    const deadCodeModal = document.querySelector('#dead-code-modal');
    if (deadCodeModal) {
        // Result message
        const resultDiv = deadCodeModal.querySelector('.dead-code-result');
        if (resultDiv) {
            const text = resultDiv.querySelector('p');
            if (text && text.textContent.includes('Todos')) {
                text.textContent = i18n.t('deadCode.allUsed');
            }
        }
    }
};

/**
 * Traduz o filtro de escopo de variáveis
 */
RathenaIDE.prototype.translateVariableScopeFilter = function() {
    const filter = document.querySelector('#var-scope-filter');
    if (filter) {
        const options = filter.querySelectorAll('option');
        if (options[0]) options[0].textContent = i18n.t('varFilter.all');
        if (options[1]) options[1].textContent = i18n.t('varFilter.scope');
        if (options[2]) options[2].textContent = i18n.t('varFilter.npc');
        if (options[3]) options[3].textContent = i18n.t('varFilter.temp');
        if (options[4]) options[4].textContent = i18n.t('varFilter.permanent');
        if (options[5]) options[5].textContent = i18n.t('varFilter.global');
    }
};

RathenaIDE.prototype.showToast = function(message, type = 'info') {
    const icon = type === 'success' ? 'success' : type === 'error' ? 'error' : 'info';
    
    Swal.fire({
        title: message,
        icon: icon,
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
        background: '#161b22',
        color: '#e6edf3'
    });
};

RathenaIDE.prototype.showGeminiTutorial = function() {
    const modal = document.getElementById('gemini-tutorial-modal');
    if (modal) {
        modal.style.display = 'flex';
        // Inicializa ícones Lucide
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }
};

RathenaIDE.prototype.testGeminiApiKey = async function() {
    const apiKeyInput = document.getElementById('gemini-api-key');
    if (!apiKeyInput) return;
    
    const apiKey = apiKeyInput.value.trim();
    if (!apiKey) {
        Swal.fire({
            icon: 'warning',
            title: i18n.t('ai.error.noApiKey'),
            background: '#161b22',
            color: '#e6edf3'
        });
        return;
    }
    
    // Mostra loading
    Swal.fire({
        title: i18n.t('ai.thinking'),
        text: i18n.t('msg.loading'),
        allowOutsideClick: false,
        didOpen: () => {
            Swal.showLoading();
        },
        background: '#161b22',
        color: '#e6edf3'
    });
    
    try {
        // Testa a chave temporariamente
        const tempClient = new GeminiClient();
        tempClient.setApiKey(apiKey);
        
        const result = await tempClient.validateApiKey();
        
        Swal.close();
        
        if (result.valid) {
            Swal.fire({
                icon: 'success',
                title: 'API Key Válida!',
                text: result.message,
                background: '#161b22',
                color: '#e6edf3'
            });
        } else {
            Swal.fire({
                icon: 'error',
                title: 'API Key Inválida',
                text: result.message,
                background: '#161b22',
                color: '#e6edf3'
            });
        }
    } catch (error) {
        Swal.close();
        Swal.fire({
            icon: 'error',
            title: 'Erro ao Testar',
            text: error.message,
            background: '#161b22',
            color: '#e6edf3'
        });
    }
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.ide = new RathenaIDE();
    
    // Aguardar i18n estar pronto
    const waitForI18n = setInterval(() => {
        if (typeof i18n !== 'undefined') {
            clearInterval(waitForI18n);
            
            // Aplicar traduções iniciais
            console.log('🌐 Aplicando traduções iniciais...');
            applyI18nTranslations();
            
            // Reaplicar após 1 segundo para garantir
            setTimeout(() => {
                console.log('🌐 Reaplicando traduções...');
                applyI18nTranslations();
            }, 1000);
        }
    }, 100);
    
    // Listener direto no select de idioma
    const languageSelect = document.getElementById('setting-language');
    if (languageSelect) {
        languageSelect.addEventListener('change', (e) => {
            const newLang = e.target.value;
            console.log(`🌐 Idioma selecionado via UI: ${newLang}`);
            
            // Atualizar i18n
            if (typeof i18n !== 'undefined') {
                i18n.setLanguage(newLang);
                
                // Aplicar traduções imediatamente
                setTimeout(() => {
                    applyI18nTranslations();
                }, 100);
            }
        });
    }
    
    // Observar mudanças de idioma (verificação contínua)
    let currentLang = null;
    setInterval(() => {
        if (typeof i18n !== 'undefined') {
            const newLang = i18n.getLanguage();
            if (currentLang !== newLang) {
                currentLang = newLang;
                console.log(`🌐 Idioma alterado para: ${newLang}`);
                applyI18nTranslations();
            }
        }
    }, 500);
    
    // Aplicar traduções periodicamente (fallback)
    setInterval(() => {
        if (typeof i18n !== 'undefined') {
            applyI18nTranslations();
        }
    }, 2000);
});

/**
 * Aplica traduções a elementos com data-i18n e data-i18n-title
 */
function applyI18nTranslations() {
    if (typeof i18n === 'undefined') {
        console.warn('i18n não está disponível ainda');
        return;
    }
    
    let translatedCount = 0;
    
    // Traduzir textos
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (key) {
            const translation = i18n.t(key);
            if (el.textContent !== translation) {
                el.textContent = translation;
                translatedCount++;
            }
        }
    });
    
    // Traduzir títulos/tooltips
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
        const key = el.getAttribute('data-i18n-title');
        if (key) {
            el.setAttribute('title', i18n.t(key));
        }
    });
    
    // Traduzir placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (key) {
            el.setAttribute('placeholder', i18n.t(key));
        }
    });
    
    if (translatedCount > 0) {
        console.log(`✅ ${translatedCount} elementos traduzidos para: ${i18n.getLanguage()}`);
    }
}
