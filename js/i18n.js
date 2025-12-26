/**
 * Sistema de Internacionalização (i18n)
 * Suporta múltiplos idiomas para o rAthena Script IDE
 */

const translations = {
	en: {
		// Menu Bar
		'menu.file': 'File',
		'menu.file.new': 'New File',
		'menu.file.open': 'Open File',
		'menu.file.openFolder': 'Open Folder',
		'menu.file.save': 'Save',
		'menu.file.saveAs': 'Save As',
		'menu.file.saveAll': 'Save All',
		'menu.file.close': 'Close',
		'menu.file.closeAll': 'Close All',
		'menu.file.export': 'Export',
		
		'menu.edit': 'Edit',
		'menu.edit.undo': 'Undo',
		'menu.edit.redo': 'Redo',
		'menu.edit.cut': 'Cut',
		'menu.edit.copy': 'Copy',
		'menu.edit.paste': 'Paste',
		'menu.edit.find': 'Find',
		'menu.edit.replace': 'Replace',
		'menu.edit.selectAll': 'Select All',
		'menu.edit.format': 'Format Code',
		'menu.edit.toggleComment': 'Toggle Comment',
		
		'menu.selection': 'Selection',
		'menu.selection.selectAll': 'Select All',
		'menu.selection.selectLine': 'Select Line',
		'menu.selection.duplicateLine': 'Duplicate Line',
		'menu.selection.moveLineUp': 'Move Line Up',
		'menu.selection.moveLineDown': 'Move Line Down',
		
		'menu.view': 'View',
		'menu.view.toggleSidebar': 'Toggle Sidebar',
		'menu.view.toggleOutput': 'Toggle Output',
		'menu.view.toggleMinimap': 'Toggle Minimap',
		'menu.view.toggleWhitespace': 'Show Whitespace',
		'menu.view.toggleLineNumbers': 'Toggle Line Numbers',
		'menu.view.toggleTheme': 'Toggle Theme',
		'menu.view.zoomIn': 'Zoom In',
		'menu.view.zoomOut': 'Zoom Out',
		'menu.view.zoomReset': 'Reset Zoom',
		
		'menu.go': 'Go',
		'menu.go.gotoLine': 'Go to Line...',
		'menu.go.gotoDefinition': 'Go to Definition',
		'menu.go.peekDefinition': 'Peek Definition',
		'menu.go.findReferences': 'Find References',
		
		'menu.run': 'Run',
		'menu.run.execute': 'Execute Script',
		'menu.run.start': 'Start Execution',
		'menu.run.pause': 'Pause',
		'menu.run.step': 'Step Over',
		'menu.run.stop': 'Stop Execution',
		'menu.run.toggleBreakpoint': 'Toggle Breakpoint',
		'menu.run.clearBreakpoints': 'Clear Breakpoints',
		'menu.run.debug': 'Debug',
		'menu.run.lint': 'Lint Code',
		
		'menu.tools': 'Tools',
		'menu.tools.shopGenerator': 'Shop Generator',
		'menu.tools.deadCode': 'Detect Dead Code',
		'menu.tools.translationWizard': 'Translation Wizard',
		'menu.tools.flowAnalysis': 'Flow Analysis',
		'menu.tools.snippetEditor': 'Snippet Editor',
		'menu.tools.playerConfig': 'Player Configuration',
		'menu.tools.commandsReference': 'Commands Reference',
		'menu.tools.snippets': 'Snippets Manager',
		'menu.tools.commands': 'Commands Reference',
		'menu.tools.settings': 'Settings',
		'menu.tools.shortcuts': 'Keyboard Shortcuts',
		
		'menu.help': 'Help',
		'menu.help.learning': 'Learning Mode',
		'menu.help.keyboardShortcuts': 'Keyboard Shortcuts',
		'menu.help.documentation': 'Documentation',
		'menu.help.settings': 'Settings',
		'menu.help.about': 'About',
		
		// Toolbar
		'toolbar.newFile': 'New File',
		'toolbar.openFile': 'Open File',
		'toolbar.save': 'Save',
		'toolbar.undo': 'Undo',
		'toolbar.redo': 'Redo',
		'toolbar.run': 'Run Script',
		'toolbar.debug': 'Debug',
		'toolbar.stop': 'Stop',
		'toolbar.lint': 'Lint',
		'toolbar.find': 'Find',
		'toolbar.replace': 'Replace',
		'toolbar.settings': 'Settings',
		
		// Sidebar
		'sidebar.explorer': 'Explorer',
		'sidebar.search': 'Search',
		'sidebar.outline': 'Outline',
		'sidebar.problems': 'Problems',
		'sidebar.files': 'Files',
		
		// Explorer
		'explorer.title': 'EXPLORER',
		'explorer.noFiles': 'No files open',
		'explorer.openFile': 'Open File',
		'explorer.newFile': 'New File',
		'explorer.newFolder': 'New Folder',
		'explorer.refresh': 'Refresh',
		
		// Search
		'search.title': 'SEARCH',
		'search.placeholder': 'Search in files...',
		'search.caseSensitive': 'Match Case',
		'search.wholeWord': 'Match Whole Word',
		'search.regex': 'Use Regular Expression',
		'search.results': 'results',
		'search.noResults': 'No results found',
		
		// Outline
		'outline.title': 'OUTLINE',
		'outline.noSymbols': 'No symbols found',
		'outline.npcs': 'NPCs',
		'outline.functions': 'Functions',
		'outline.labels': 'Labels',
		'outline.variables': 'Variables',
		
		// Problems
		'problems.title': 'PROBLEMS',
		'problems.noProblems': 'No problems found',
		'problems.error': 'Error',
		'problems.warning': 'Warning',
		'problems.info': 'Info',
		'problems.errors': 'errors',
		'problems.warnings': 'warnings',
		
		// Panels
		'panel.npcDialogue': 'NPC Dialogue',
		'panel.variables': 'Variables',
		'panel.fileStructure': 'File Structure',
		'panel.executionLog': 'Execution Log',
		
		// Tooltips
		'tooltip.run': 'Run (F5)',
		'tooltip.pause': 'Pause (F6)',
		'tooltip.clear': 'Clear',
		'tooltip.close': 'Close',
		'tooltip.closePanel': 'Close Panel (Ctrl+B)',
		'tooltip.category': 'Category',
		'tooltip.scope': 'Scope',
		'tooltip.persistence': 'Persistence',
		'tooltip.exampleLabel': 'Example',
		
		// Output Panel
		'output.title': 'OUTPUT',
		'output.clear': 'Clear Output',
		'output.wordWrap': 'Toggle Word Wrap',
		'output.scrollLock': 'Toggle Scroll Lock',
		'output.console': 'Console',
		'output.terminal': 'Terminal',
		'output.debug': 'Debug Console',
		'output.problems': 'Problems',
		
		// Editor
		'editor.untitled': 'Untitled',
		'editor.modified': 'Modified',
		'editor.readonly': 'Read-only',
		'editor.line': 'Line',
		'editor.column': 'Col',
		'editor.spaces': 'Spaces',
		'editor.tabs': 'Tabs',
		'editor.encoding': 'UTF-8',
		'editor.eol': 'LF',
		
		// Dialogs
		'dialog.confirm': 'Confirm',
		'dialog.cancel': 'Cancel',
		'dialog.ok': 'OK',
		'dialog.yes': 'Yes',
		'dialog.no': 'No',
		'dialog.save': 'Save',
		'dialog.dontSave': "Don't Save",
		'dialog.close': 'Close',
		'dialog.next': 'Next',
		
		// Settings
		'settings.title': 'Settings',
		'settings.general': 'General',
		'settings.editor': 'Editor',
		'settings.appearance': 'Appearance',
		'settings.keybindings': 'Keybindings',
		
		'settings.language': 'Language',
		'settings.language.desc': 'Select the interface language',
		'settings.theme': 'Theme',
		'settings.theme.desc': 'Select the color theme',
		'settings.theme.dark': 'Dark',
		'settings.theme.light': 'Light',
		
		'settings.fontSize': 'Font Size',
		'settings.fontSize.desc': 'Editor font size in pixels',
		'settings.fontSize.recommended': 'Recommended: 12-18px',
		'settings.fontFamily': 'Font Family',
		'settings.fontFamily.desc': 'Editor font family',
		'settings.lineHeight': 'Line Height',
		'settings.lineHeight.desc': 'Editor line height',
		'settings.lineHeight.spacing': 'Line spacing (1.0 = compact, 2.0 = spacious)',
		
		'settings.tabSize': 'Tab Size',
		'settings.tabSize.desc': 'Number of spaces per tab',
		'settings.insertSpaces': 'Insert Spaces',
		'settings.insertSpaces.desc': 'Insert spaces when pressing Tab',
		'settings.wordWrap': 'Word Wrap',
		'settings.wordWrap.desc': 'Wrap long lines',
		'settings.wordWrap.label': 'Word wrap',
		'settings.lineNumbers': 'Line Numbers',
		'settings.lineNumbers.desc': 'Show line numbers',
		'settings.lineNumbers.label': 'Show line numbers',
		'settings.minimap': 'Minimap',
		'settings.minimap.desc': 'Show code minimap',
		'settings.autoSave': 'Auto Save',
		'settings.autoSave.desc': 'Automatically save files',
		'settings.autoComplete': 'Auto Complete',
		'settings.autoComplete.desc': 'Enable auto-completion',
		'settings.autoCloseBrackets': 'Auto close brackets',
		'settings.highlightActiveLine': 'Highlight active line',
		'settings.matchBrackets': 'Highlight matching brackets',
		'settings.lintOnType': 'Lint on Type',
		'settings.lintOnType.desc': 'Lint code while typing',
		
		'settings.snippets': 'Snippets',
		'settings.showInlineDocs': 'Show inline documentation when inserting snippet',
		'settings.showInlineDocs.desc': 'Displays a box with description, syntax and example of the command below the inserted snippet.',
		'settings.docTimeout': 'Documentation display time',
		'settings.docTimeout.5s': '5 seconds',
		'settings.docTimeout.8s': '8 seconds',
		'settings.docTimeout.10s': '10 seconds',
		'settings.docTimeout.15s': '15 seconds',
		'settings.docTimeout.never': 'Do not close automatically',
		
		'settings.intellisense': 'IntelliSense',
		'settings.enableAutocomplete': 'Enable autocomplete',
		'settings.showParameterHints': 'Show parameter hints',
		'settings.autocompleteDelay': 'Autocomplete Delay (ms)',
		'settings.autocompleteDelay.desc': 'Wait time before showing suggestions',
		
		'settings.validation': 'Validation',
		'settings.enableLinter': 'Enable code validation',
		'settings.lintWhileTyping': 'Validate while typing',
		'settings.detectUnusedVars': 'Detect unused variables',
		'settings.detectUnusedVars.desc': 'Warns when local (.@) or temporary (@) variables are defined but never used',
		'settings.detectUndefinedVars': 'Detect undefined variables',
		'settings.detectUndefinedVars.desc': 'Warns when scope variables (.@) are used before being defined',
		
		'settings.appearance': 'Appearance',
		
		'settings.save': 'Save Settings',
		'settings.reset': 'Reset to Defaults',
		'settings.saved': 'Settings Saved!',
		'settings.savedText': 'Settings applied successfully.',
		
		// Snippets
		'snippets.title': 'Snippets Manager',
		'snippets.search': 'Search snippets...',
		'snippets.category': 'Category',
		'snippets.all': 'All',
		'snippets.trigger': 'Trigger',
		'snippets.description': 'Description',
		'snippets.preview': 'Preview',
		'snippets.insert': 'Insert',
		'snippets.edit': 'Edit',
		'snippets.delete': 'Delete',
		'snippets.new': 'New Snippet',
		'snippets.import': 'Import',
		'snippets.export': 'Export',
		
		// Commands Reference
		'commands.title': 'Commands Reference',
		'commands.search': 'Search commands...',
		'commands.category': 'Category',
		'commands.all': 'All',
		'commands.name': 'Command',
		'commands.description': 'Description',
		'commands.parameters': 'Parameters',
		'commands.examples': 'Examples',
		'commands.optional': 'optional',
		'commands.required': 'required',
		'commands.modal.title': 'Commands Reference',
		'commands.modal.searchPlaceholder': 'Search command...',
		'commands.modal.selectCommandTitle': 'Select a command',
		'commands.modal.selectCommandDescription': 'Select a command to see the full documentation.',
		'commands.modal.loading': 'Loading documentation...',
		'commands.modal.notFound': 'Could not find documentation for "{command}" in script_commands.txt.',
		'commands.modal.loadError': 'Failed to load documentation. Ensure script_commands.txt is accessible.',
		'commands.category.dialog': 'Dialog',
		'commands.category.menuInput': 'Menu & Input',
		'commands.category.variables': 'Variables',
		'commands.category.controlFlow': 'Control Flow',
		'commands.category.subroutines': 'Subroutines',
		'commands.category.itemsGet': 'Items - Give',
		'commands.category.itemsRemove': 'Items - Remove',
		'commands.category.itemsCount': 'Items - Count',
		'commands.category.itemsInfo': 'Items - Info',
		'commands.category.equipment': 'Equipment',
		'commands.category.playerInfo': 'Player Info',
		'commands.category.characterStatus': 'Character Status',
		'commands.category.warpTeleport': 'Warp & Teleport',
		'commands.category.announcements': 'Announcements & Messages',
		'commands.category.healing': 'Healing & Recovery',
		'commands.category.skillsStatus': 'Skills & Status',
		'commands.category.visualEffects': 'Visual Effects',
		'commands.category.npcs': 'NPCs',
		'commands.category.npcTimers': 'NPC Timers',
		'commands.category.events': 'Events',
		'commands.category.monsters': 'Monsters',
		'commands.category.units': 'Units',
		'commands.category.jobsClasses': 'Jobs & Classes',
		'commands.category.guild': 'Guild',
		'commands.category.party': 'Party',
		'commands.category.pet': 'Pet',
		'commands.category.homunculus': 'Homunculus',
		'commands.category.mercenary': 'Mercenary',
		'commands.category.instances': 'Instances',
		'commands.category.quest': 'Quest',
		'commands.category.battleground': 'Battleground',
		'commands.category.channel': 'Channel',
		'commands.category.achievement': 'Achievement',
		'commands.category.waitingRoom': 'Waiting Room',
		'commands.category.clan': 'Clan',
		'commands.category.woeGvg': 'WoE/GvG',
		'commands.category.bonuses': 'Bonuses',
		'commands.category.interface': 'Interface',
		'commands.category.mapCells': 'Map & Cells',
		'commands.category.math': 'Math',
		'commands.category.strings': 'Strings',
		'commands.category.sql': 'SQL',
		'commands.category.regex': 'Regex',
		'commands.category.time': 'Time',
		'commands.category.fame': 'Fame',
		'commands.category.navigation': 'Navigation',
		'commands.category.autoloot': 'Autoloot',
		'commands.category.users': 'Users',
		'commands.category.vending': 'Vending',
		'commands.category.gmCommands': 'GM Commands',
		'commands.category.settings': 'Settings',
		'commands.category.others': 'Others',
		
		// Keyboard Shortcuts
		'shortcuts.title': 'Keyboard Shortcuts',
		'shortcuts.search': 'Search shortcuts...',
		'shortcuts.action': 'Action',
		'shortcuts.shortcut': 'Shortcut',
		'shortcuts.customize': 'Customize',
		'shortcuts.saveFile': 'Save file',
		'shortcuts.openFile': 'Open file',
		'shortcuts.executeScript': 'Execute script',
		'shortcuts.pauseExecution': 'Pause execution',
		'shortcuts.stepExecution': 'Step execution',
		'shortcuts.resetExecution': 'Reset execution',
		'shortcuts.formatCode': 'Format code',
		'shortcuts.blockComment': 'Block comment',
		'shortcuts.gotoDefinition': 'Go to definition',
		'shortcuts.peekDefinition': 'Peek definition',
		'shortcuts.findReferences': 'Find references',
		'shortcuts.duplicateLine': 'Duplicate line',
		'shortcuts.deleteLine': 'Delete line',
		'shortcuts.moveLineUp': 'Move line up',
		'shortcuts.moveLineDown': 'Move line down',
		'shortcuts.foldCode': 'Fold code',
		'shortcuts.autocomplete': 'Autocomplete',
		
		// Debug Console
		'debug.title': 'Debug Console',
		'debug.start': 'Start Debugging',
		'debug.stop': 'Stop Debugging',
		'debug.stepOver': 'Step Over',
		'debug.stepInto': 'Step Into',
		'debug.stepOut': 'Step Out',
		'debug.continue': 'Continue',
		'debug.breakpoint': 'Toggle Breakpoint',
		'debug.variables': 'Variables',
		'debug.callStack': 'Call Stack',
		'debug.breakpoints': 'Breakpoints',
		
		// Messages
		'msg.fileNotSaved': 'File not saved',
		'msg.fileModified': 'The file <strong>"{fileName}"</strong> has been modified.<br>Do you want to close without saving?',
		'msg.closeWithoutSaving': 'Yes, close',
		'msg.saveChanges': 'Do you want to save changes?',
		'msg.fileExists': 'File already exists. Overwrite?',
		'msg.deleteFile': 'Are you sure you want to delete this file?',
		'msg.executionComplete': 'Execution completed',
		'msg.executionError': 'Execution error',
		'msg.noFileOpen': 'No file open',
		'msg.invalidSyntax': 'Invalid syntax',
		'msg.copied': 'Copied to clipboard',
		'msg.loading': 'Loading...',
		'msg.saving': 'Saving...',
		'msg.processing': 'Processing...',
		
		// About
		'about.title': 'rAthena Script IDE',
		'about.description': 'IDE for editing and executing rAthena scripts',
		'about.version': 'Version',
		'about.developedFor': 'Developed for the rAthena community',
		'about.author': 'Author',
		'about.license': 'License',
		'about.repository': 'Repository',
		
		// Status Bar
		'status.ready': 'Ready',
		'status.executing': 'Executing...',
		'status.debugging': 'Debugging...',
		'status.linting': 'Linting...',
		'status.saving': 'Saving...',
		'status.loading': 'Loading...',
		
		// Placeholders
		'placeholder.searchFile': 'Search file...',
		'placeholder.searchCommand': 'Search command...',
		'placeholder.searchSnippet': 'Search snippet...',
		'placeholder.inputValue': 'Enter a value...',
		'placeholder.varName': 'Name (e.g., .@myvar)',
		'placeholder.varValue': 'Value',
		'placeholder.snippetTrigger': 'E.g., mes, if, for',
		'placeholder.snippetLabel': 'E.g., mes - Message',
		'placeholder.snippetDescription': 'Snippet description',
		'placeholder.snippetTemplate': 'E.g., mes "${1:message}";',
		'placeholder.itemId': 'Item ID',
		'placeholder.itemQty': 'Qty',
		
		// Static text
		'text.executeScript': 'Run a script to see the dialogue here...',
		'text.noVariables': 'No variables defined',
		'text.loadFile': 'Load a file to see the structure...',
		'text.executionLog': 'Execution log will appear here...',
		'text.noProblems': 'No problems found',
		'text.newFile': 'New File',
		
		// Context menu
		'context.peekDefinition': 'Peek Definition',
		'context.gotoDefinition': 'Go to Definition',
		'context.findReferences': 'Find All References',
		'context.toggleComment': 'Toggle Block Comment',
		'context.surroundWith': 'Surround With',
		'context.formatCode': 'Format Code',
		'context.copy': 'Copy',
		'context.cut': 'Cut',
		'context.paste': 'Paste',
		
		// Modals
		'modal.shopGenerator': 'Shop Generator',
		'modal.deadCode': 'Dead Code Detection',
		'modal.translationWizard': 'Translation Wizard',
		'modal.flowAnalysis': 'Flow Analysis',
		'modal.referencesOf': 'References of',
		'modal.referencesFound': 'reference(s) found',
		
		// Buttons
		'button.apply': 'Apply',
		'button.reset': 'Reset',
		'button.extractTexts': 'Extract Texts',
		'button.applyTranslations': 'Apply Translations',
		'button.save': 'Save',
		'button.cancel': 'Cancel',
		'button.insertInEditor': 'Insert in Editor',
		
		// Welcome Screen
		'welcome.subtitle': 'Editor and simulator of scripts for rAthena',
		'welcome.newFile': 'New File',
		'welcome.openFile': 'Open File',
		'welcome.openFolder': 'Open Folder',
		'welcome.recent': 'Recent',
		
		// Shop Generator
		'shopGenerator.title': 'Shop Generator',
		'shopGenerator.npcName': 'NPC Name',
		'shopGenerator.map': 'Map',
		'shopGenerator.coordinates': 'X, Y',
		'shopGenerator.type': 'Type',
		'shopGenerator.sprite': 'Sprite',
		'shopGenerator.items': 'Items',
		'shopGenerator.preview': 'Preview',
		'shopGenerator.insertInEditor': 'Insert in Editor',
		
		// Player Config
		'playerConfig.title': 'Player Configuration',
		'playerConfig.basicInfo': 'Basic Information',
		'playerConfig.status': 'Status',
		'playerConfig.inventory': 'Inventory',
		'playerConfig.name': 'Name:',
		'playerConfig.baseLevel': 'Base Level:',
		'playerConfig.jobLevel': 'Job Level:',
		'playerConfig.zeny': 'Zeny:',
		'playerConfig.hp': 'HP:',
		'playerConfig.maxHp': 'Max HP:',
		'playerConfig.sp': 'SP:',
		'playerConfig.maxSp': 'Max SP:',
		'playerConfig.apply': 'Apply',
		'playerConfig.reset': 'Reset',
		
		// Flow Analysis
		'flowAnalysis.title': 'Flow Analysis',
		'flowAnalysis.labels': 'Labels',
		'flowAnalysis.subroutines': 'Subroutines',
		'flowAnalysis.calls': 'Calls',
		'flowAnalysis.npcs': 'NPCs',
		'flowAnalysis.functions': 'Functions',
		
		// Snippets
		'snippets.new': 'New',
		'snippets.export': 'Export',
		'snippets.import': 'Import',
		'snippets.filterByCategory': 'Filter by Category',
		'snippets.noSnippet': 'No snippet selected',
		'snippets.selectOrCreate': 'Select a snippet from the list or create a new one',
		
		// Snippet Editor
		'snippetEditor.title': 'Snippet Editor',
		'snippetEditor.new': 'New',
		'snippetEditor.export': 'Export',
		'snippetEditor.import': 'Import',
		'snippetEditor.filterByCategory': 'Filter by Category',
		'snippetEditor.noSnippetSelected': 'No snippet selected',
		'snippetEditor.selectOrCreate': 'Select a snippet from the list or create a new one',
		'snippetEditor.snippets': 'snippets',
		'snippetEditor.all': 'All',
		
		// Snippet Categories
		'category.advanced': 'Advanced',
		'category.announce': 'Announce',
		'category.attendance': 'Attendance',
		'category.bank': 'Bank',
		'category.channel': 'Channel',
		'category.clan': 'Clan',
		'category.controlFlow': 'Control Flow',
		'category.conversion': 'Conversion',
		'category.economy': 'Economy',
		'category.effect': 'Effect',
		'category.effects': 'Effects',
		'category.equipment': 'Equipment',
		'category.events': 'Events',
		'category.functions': 'Functions',
		'category.instance': 'Instance',
		'category.magic': 'Magic',
		'category.map': 'Map',
		'category.math': 'Math',
		'category.mercenary': 'Mercenary',
		'category.monster': 'Monster',
		'category.monsters': 'Monsters',
		'category.navigation': 'Navigation',
		'category.other': 'Other',
		'category.permission': 'Permission',
		'category.player': 'Player',
		'category.reputation': 'Reputation',
		'category.security': 'Security',
		'category.shop': 'Shop',
		'category.storage': 'Storage',
		'category.system': 'System',
		'category.time': 'Time',
		'category.unit': 'Unit',
		'category.utility': 'Utility',
		'category.waitingRoom': 'Waiting Room',
		
		// Translation Wizard
		'translation.description': 'This wizard helps you translate NPC dialogue texts. Select the texts you want to translate:',
		'translation.targetLanguage': 'Target language:',
		'translation.line': 'Line',
		'translation.originalText': 'Original Text',
		'translation.translation': 'Translation',
		'translation.clickExtract': 'Click "Extract Texts" to start',
		'translation.extractTexts': 'Extract Texts',
		'translation.applyTranslations': 'Apply Translations',
		
		// Dead Code
		'deadCode.title': 'No Dead Code Detected',
		'deadCode.allUsed': 'All labels and functions are being used.',
		'deadCode.detected': 'Dead Code Detected',
		'deadCode.found': 'unused label(s)/function(s) found:',
		'deadCode.line': 'Line',
		
		// Variable Filter
		'varFilter.all': 'All',
		'varFilter.scope': 'Scope (.@)',
		'varFilter.npc': 'NPC (.)',
		'varFilter.temp': 'Temp (@)',
		'varFilter.permanent': 'Permanent',
		'varFilter.global': 'Global ($)',
		
		// Buttons
		'button.cancel': 'Cancel',
		'button.ok': 'OK',
		
		// Placeholders
		'placeholder.quantity': 'Qty',
	},
	
	pt: {
		// Menu Bar
		'menu.file': 'Arquivo',
		'menu.file.new': 'Novo Arquivo',
		'menu.file.open': 'Abrir Arquivo',
		'menu.file.openFolder': 'Abrir Pasta',
		'menu.file.save': 'Salvar',
		'menu.file.saveAs': 'Salvar Como',
		'menu.file.saveAll': 'Salvar Tudo',
		'menu.file.close': 'Fechar',
		'menu.file.closeAll': 'Fechar Tudo',
		'menu.file.export': 'Exportar',
		
		'menu.edit': 'Editar',
		'menu.edit.undo': 'Desfazer',
		'menu.edit.redo': 'Refazer',
		'menu.edit.cut': 'Recortar',
		'menu.edit.copy': 'Copiar',
		'menu.edit.paste': 'Colar',
		'menu.edit.find': 'Localizar',
		'menu.edit.replace': 'Substituir',
		'menu.edit.selectAll': 'Selecionar Tudo',
		'menu.edit.format': 'Formatar Código',
		'menu.edit.toggleComment': 'Alternar Comentário',
		
		'menu.selection': 'Seleção',
		'menu.selection.selectAll': 'Selecionar Tudo',
		'menu.selection.selectLine': 'Selecionar Linha',
		'menu.selection.duplicateLine': 'Duplicar Linha',
		'menu.selection.moveLineUp': 'Mover Linha para Cima',
		'menu.selection.moveLineDown': 'Mover Linha para Baixo',
		
		'menu.view': 'Visualizar',
		'menu.view.toggleSidebar': 'Alternar Barra Lateral',
		'menu.view.toggleOutput': 'Alternar Saída',
		'menu.view.toggleMinimap': 'Alternar Minimapa',
		'menu.view.toggleWhitespace': 'Mostrar Espaços em Branco',
		'menu.view.toggleLineNumbers': 'Alternar Números de Linha',
		'menu.view.toggleTheme': 'Alternar Tema',
		'menu.view.zoomIn': 'Aumentar Zoom',
		'menu.view.zoomOut': 'Diminuir Zoom',
		'menu.view.zoomReset': 'Redefinir Zoom',
		
		'menu.go': 'Ir',
		'menu.go.gotoLine': 'Ir para Linha...',
		'menu.go.gotoDefinition': 'Ir para Definição',
		'menu.go.peekDefinition': 'Espiar Definição',
		'menu.go.findReferences': 'Encontrar Referências',
		
		'menu.run': 'Executar',
		'menu.run.execute': 'Executar Script',
		'menu.run.start': 'Iniciar Execução',
		'menu.run.pause': 'Pausar',
		'menu.run.step': 'Executar Passo',
		'menu.run.stop': 'Parar Execução',
		'menu.run.toggleBreakpoint': 'Alternar Breakpoint',
		'menu.run.clearBreakpoints': 'Limpar Breakpoints',
		'menu.run.debug': 'Depurar',
		'menu.run.lint': 'Validar Código',
		
		'menu.tools': 'Ferramentas',
		'menu.tools.shopGenerator': 'Gerador de Shop',
		'menu.tools.deadCode': 'Detectar Código Morto',
		'menu.tools.translationWizard': 'Wizard de Tradução',
		'menu.tools.flowAnalysis': 'Análise de Fluxo',
		'menu.tools.snippetEditor': 'Editor de Snippets',
		'menu.tools.playerConfig': 'Configurar Player',
		'menu.tools.commandsReference': 'Referência de Comandos',
		'menu.tools.snippets': 'Gerenciador de Snippets',
		'menu.tools.commands': 'Referência de Comandos',
		'menu.tools.settings': 'Configurações',
		'menu.tools.shortcuts': 'Atalhos de Teclado',
		
		'menu.help': 'Ajuda',
		'menu.help.learning': 'Modo Aprendizado',
		'menu.help.keyboardShortcuts': 'Atalhos de Teclado',
		'menu.help.documentation': 'Documentação',
		'menu.help.settings': 'Configurações',
		'menu.help.about': 'Sobre',
		
		// Toolbar
		'toolbar.newFile': 'Novo Arquivo',
		'toolbar.openFile': 'Abrir Arquivo',
		'toolbar.save': 'Salvar',
		'toolbar.undo': 'Desfazer',
		'toolbar.redo': 'Refazer',
		'toolbar.run': 'Executar Script',
		'toolbar.debug': 'Depurar',
		'toolbar.stop': 'Parar',
		'toolbar.lint': 'Validar',
		'toolbar.find': 'Localizar',
		'toolbar.replace': 'Substituir',
		'toolbar.settings': 'Configurações',
		
		// Sidebar
		'sidebar.explorer': 'Explorador',
		'sidebar.search': 'Pesquisar',
		'sidebar.outline': 'Estrutura',
		'sidebar.problems': 'Problemas',
		'sidebar.files': 'Arquivos',
		
		// Explorer
		'explorer.title': 'EXPLORADOR',
		'explorer.noFiles': 'Nenhum arquivo aberto',
		'explorer.openFile': 'Abrir Arquivo',
		'explorer.newFile': 'Novo Arquivo',
		'explorer.newFolder': 'Nova Pasta',
		'explorer.refresh': 'Atualizar',
		
		// Search
		'search.title': 'PESQUISAR',
		'search.placeholder': 'Pesquisar em arquivos...',
		'search.caseSensitive': 'Diferenciar Maiúsculas',
		'search.wholeWord': 'Palavra Inteira',
		'search.regex': 'Usar Expressão Regular',
		'search.results': 'resultados',
		'search.noResults': 'Nenhum resultado encontrado',
		
		// Outline
		'outline.title': 'ESTRUTURA',
		'outline.noSymbols': 'Nenhum símbolo encontrado',
		'outline.npcs': 'NPCs',
		'outline.functions': 'Funções',
		'outline.labels': 'Labels',
		'outline.variables': 'Variáveis',
		
		// Problems
		'problems.title': 'PROBLEMAS',
		'problems.noProblems': 'Nenhum problema encontrado',
		'problems.error': 'Erro',
		'problems.warning': 'Aviso',
		'problems.info': 'Info',
		'problems.errors': 'erros',
		'problems.warnings': 'avisos',
		
		// Panels
		'panel.npcDialogue': 'Diálogo do NPC',
		'panel.variables': 'Variáveis',
		'panel.fileStructure': 'Estrutura do Arquivo',
		'panel.executionLog': 'Log de Execução',
		
		// Tooltips
		'tooltip.run': 'Executar (F5)',
		'tooltip.pause': 'Pausar (F6)',
		'tooltip.clear': 'Limpar',
		'tooltip.close': 'Fechar',
		'tooltip.closePanel': 'Fechar Painel (Ctrl+B)',
		'tooltip.category': 'Categoria',
		'tooltip.scope': 'Escopo',
		'tooltip.persistence': 'Persistência',
		'tooltip.exampleLabel': 'Exemplo',
		
		// Output Panel
		'output.title': 'SAÍDA',
		'output.clear': 'Limpar Saída',
		'output.wordWrap': 'Alternar Quebra de Linha',
		'output.scrollLock': 'Alternar Bloqueio de Rolagem',
		'output.console': 'Console',
		'output.terminal': 'Terminal',
		'output.debug': 'Console de Depuração',
		'output.problems': 'Problemas',
		
		// Editor
		'editor.untitled': 'Sem título',
		'editor.modified': 'Modificado',
		'editor.readonly': 'Somente leitura',
		'editor.line': 'Linha',
		'editor.column': 'Col',
		'editor.spaces': 'Espaços',
		'editor.tabs': 'Tabs',
		'editor.encoding': 'UTF-8',
		'editor.eol': 'LF',
		
		// Dialogs
		'dialog.confirm': 'Confirmar',
		'dialog.cancel': 'Cancelar',
		'dialog.ok': 'OK',
		'dialog.yes': 'Sim',
		'dialog.no': 'Não',
		'dialog.save': 'Salvar',
		'dialog.dontSave': 'Não Salvar',
		'dialog.close': 'Fechar',
		'dialog.next': 'Próximo',
		
		// Settings
		'settings.title': 'Configurações',
		'settings.general': 'Geral',
		'settings.editor': 'Editor',
		'settings.appearance': 'Aparência',
		'settings.keybindings': 'Atalhos',
		
		'settings.language': 'Idioma',
		'settings.language.desc': 'Selecione o idioma da interface',
		'settings.theme': 'Tema',
		'settings.theme.desc': 'Selecione o tema de cores',
		'settings.theme.dark': 'Escuro',
		'settings.theme.light': 'Claro',
		
		'settings.fontSize': 'Tamanho da Fonte',
		'settings.fontSize.desc': 'Tamanho da fonte do editor em pixels',
		'settings.fontSize.recommended': 'Recomendado: 12-18px',
		'settings.fontFamily': 'Família da Fonte',
		'settings.fontFamily.desc': 'Família da fonte do editor',
		'settings.lineHeight': 'Altura da Linha',
		'settings.lineHeight.desc': 'Altura da linha do editor',
		'settings.lineHeight.spacing': 'Espaçamento entre linhas (1.0 = compacto, 2.0 = espaçoso)',
		
		'settings.tabSize': 'Tamanho da Tab',
		'settings.tabSize.desc': 'Número de espaços por tab',
		'settings.insertSpaces': 'Inserir Espaços',
		'settings.insertSpaces.desc': 'Inserir espaços ao pressionar Tab',
		'settings.wordWrap': 'Quebra de Linha',
		'settings.wordWrap.desc': 'Quebrar linhas longas',
		'settings.wordWrap.label': 'Quebra de linha automática',
		'settings.lineNumbers': 'Números de Linha',
		'settings.lineNumbers.desc': 'Mostrar números de linha',
		'settings.lineNumbers.label': 'Mostrar números de linha',
		'settings.minimap': 'Minimapa',
		'settings.minimap.desc': 'Mostrar minimapa do código',
		'settings.autoSave': 'Salvamento Automático',
		'settings.autoSave.desc': 'Salvar arquivos automaticamente',
		'settings.autoComplete': 'Auto Completar',
		'settings.autoComplete.desc': 'Habilitar auto-completar',
		'settings.autoCloseBrackets': 'Fechar chaves automaticamente',
		'settings.highlightActiveLine': 'Destacar linha atual',
		'settings.matchBrackets': 'Destacar pares de chaves',
		'settings.lintOnType': 'Validar ao Digitar',
		'settings.lintOnType.desc': 'Validar código enquanto digita',
		
		'settings.snippets': 'Snippets',
		'settings.showInlineDocs': 'Mostrar documentação inline ao inserir snippet',
		'settings.showInlineDocs.desc': 'Exibe uma caixa com descrição, sintaxe e exemplo do comando abaixo do snippet inserido.',
		'settings.docTimeout': 'Tempo de exibição da documentação',
		'settings.docTimeout.5s': '5 segundos',
		'settings.docTimeout.8s': '8 segundos',
		'settings.docTimeout.10s': '10 segundos',
		'settings.docTimeout.15s': '15 segundos',
		'settings.docTimeout.never': 'Não fechar automaticamente',
		
		'settings.intellisense': 'IntelliSense',
		'settings.enableAutocomplete': 'Ativar autocomplete',
		'settings.showParameterHints': 'Mostrar dicas de parâmetros',
		'settings.autocompleteDelay': 'Delay do Autocomplete (ms)',
		'settings.autocompleteDelay.desc': 'Tempo de espera antes de mostrar sugestões',
		
		'settings.validation': 'Validação',
		'settings.enableLinter': 'Ativar validação de código',
		'settings.lintWhileTyping': 'Validar enquanto digita',
		'settings.detectUnusedVars': 'Detectar variáveis não usadas',
		'settings.detectUnusedVars.desc': 'Avisa quando variáveis locais (.@) ou temporárias (@) são definidas mas nunca utilizadas',
		'settings.detectUndefinedVars': 'Detectar variáveis não definidas',
		'settings.detectUndefinedVars.desc': 'Avisa quando variáveis de escopo (.@) são usadas antes de serem definidas',
		
		'settings.appearance': 'Aparência',
		
		'settings.save': 'Salvar Configurações',
		'settings.reset': 'Restaurar Padrões',
		'settings.saved': 'Configurações Salvas!',
		'settings.savedText': 'As configurações foram aplicadas com sucesso.',
		
		// Snippets
		'snippets.title': 'Gerenciador de Snippets',
		'snippets.search': 'Pesquisar snippets...',
		'snippets.category': 'Categoria',
		'snippets.all': 'Todos',
		'snippets.trigger': 'Gatilho',
		'snippets.description': 'Descrição',
		'snippets.preview': 'Visualizar',
		'snippets.insert': 'Inserir',
		'snippets.edit': 'Editar',
		'snippets.delete': 'Excluir',
		'snippets.new': 'Novo Snippet',
		'snippets.import': 'Importar',
		'snippets.export': 'Exportar',
		
		// Commands Reference
		'commands.title': 'Referência de Comandos',
		'commands.search': 'Pesquisar comandos...',
		'commands.category': 'Categoria',
		'commands.all': 'Todos',
		'commands.name': 'Comando',
		'commands.description': 'Descrição',
		'commands.parameters': 'Parâmetros',
		'commands.examples': 'Exemplos',
		'commands.optional': 'opcional',
		'commands.required': 'obrigatório',
		'commands.modal.title': 'Referência de Comandos',
		'commands.modal.searchPlaceholder': 'Buscar comando...',
		'commands.modal.selectCommandTitle': 'Selecione um comando',
		'commands.modal.selectCommandDescription': 'Selecione um comando para ver a documentação completa.',
		'commands.modal.loading': 'Carregando documentação...',
		'commands.modal.notFound': 'Não foi possível localizar a documentação de "{command}" em script_commands.txt.',
		'commands.modal.loadError': 'Falha ao carregar a documentação. Verifique se script_commands.txt está acessível.',
		'commands.category.dialog': 'Diálogo',
		'commands.category.menuInput': 'Menu e Input',
		'commands.category.variables': 'Variáveis',
		'commands.category.controlFlow': 'Fluxo de Controle',
		'commands.category.subroutines': 'Subrotinas',
		'commands.category.itemsGet': 'Itens - Obter',
		'commands.category.itemsRemove': 'Itens - Remover',
		'commands.category.itemsCount': 'Itens - Contagem',
		'commands.category.itemsInfo': 'Itens - Info',
		'commands.category.equipment': 'Equipamentos',
		'commands.category.playerInfo': 'Informações do Jogador',
		'commands.category.characterStatus': 'Status do Personagem',
		'commands.category.warpTeleport': 'Warp e Teleporte',
		'commands.category.announcements': 'Anúncios e Mensagens',
		'commands.category.healing': 'Cura e Recuperação',
		'commands.category.skillsStatus': 'Skills e Status',
		'commands.category.visualEffects': 'Efeitos Visuais',
		'commands.category.npcs': 'NPCs',
		'commands.category.npcTimers': 'Timers de NPC',
		'commands.category.events': 'Eventos',
		'commands.category.monsters': 'Monstros',
		'commands.category.units': 'Unidades',
		'commands.category.jobsClasses': 'Jobs e Classes',
		'commands.category.guild': 'Guild',
		'commands.category.party': 'Party',
		'commands.category.pet': 'Pet',
		'commands.category.homunculus': 'Homunculus',
		'commands.category.mercenary': 'Mercenário',
		'commands.category.instances': 'Instâncias',
		'commands.category.quest': 'Quest',
		'commands.category.battleground': 'Battleground',
		'commands.category.channel': 'Canal',
		'commands.category.achievement': 'Achievement',
		'commands.category.waitingRoom': 'Waiting Room',
		'commands.category.clan': 'Clan',
		'commands.category.woeGvg': 'WoE/GvG',
		'commands.category.bonuses': 'Bônus',
		'commands.category.interface': 'Interface',
		'commands.category.mapCells': 'Mapa e Células',
		'commands.category.math': 'Matemática',
		'commands.category.strings': 'Strings',
		'commands.category.sql': 'SQL',
		'commands.category.regex': 'Regex',
		'commands.category.time': 'Tempo',
		'commands.category.fame': 'Fame',
		'commands.category.navigation': 'Navegação',
		'commands.category.autoloot': 'Autoloot',
		'commands.category.users': 'Usuários',
		'commands.category.vending': 'Vending',
		'commands.category.gmCommands': 'GM Commands',
		'commands.category.settings': 'Configurações',
		'commands.category.others': 'Outros',
		
		// Keyboard Shortcuts
		'shortcuts.title': 'Atalhos de Teclado',
		'shortcuts.search': 'Pesquisar atalhos...',
		'shortcuts.action': 'Ação',
		'shortcuts.shortcut': 'Atalho',
		'shortcuts.customize': 'Personalizar',
		'shortcuts.saveFile': 'Salvar arquivo',
		'shortcuts.openFile': 'Abrir arquivo',
		'shortcuts.executeScript': 'Executar script',
		'shortcuts.pauseExecution': 'Pausar execução',
		'shortcuts.stepExecution': 'Executar passo',
		'shortcuts.resetExecution': 'Resetar execução',
		'shortcuts.formatCode': 'Formatar código',
		'shortcuts.blockComment': 'Comentário de bloco',
		'shortcuts.gotoDefinition': 'Ir para definição',
		'shortcuts.peekDefinition': 'Espiar definição',
		'shortcuts.findReferences': 'Encontrar referências',
		'shortcuts.duplicateLine': 'Duplicar linha',
		'shortcuts.deleteLine': 'Deletar linha',
		'shortcuts.moveLineUp': 'Mover linha cima',
		'shortcuts.moveLineDown': 'Mover linha baixo',
		'shortcuts.foldCode': 'Dobrar código',
		'shortcuts.autocomplete': 'Autocomplete',
		
		// Debug Console
		'debug.title': 'Console de Depuração',
		'debug.start': 'Iniciar Depuração',
		'debug.stop': 'Parar Depuração',
		'debug.stepOver': 'Pular',
		'debug.stepInto': 'Entrar',
		'debug.stepOut': 'Sair',
		'debug.continue': 'Continuar',
		'debug.breakpoint': 'Alternar Breakpoint',
		'debug.variables': 'Variáveis',
		'debug.callStack': 'Pilha de Chamadas',
		'debug.breakpoints': 'Breakpoints',
		
		// Messages
		'msg.fileNotSaved': 'Arquivo não salvo',
		'msg.fileModified': 'O arquivo <strong>"{fileName}"</strong> foi modificado.<br>Deseja fechar sem salvar?',
		'msg.closeWithoutSaving': 'Sim, fechar',
		'msg.saveChanges': 'Deseja salvar as alterações?',
		'msg.fileExists': 'Arquivo já existe. Sobrescrever?',
		'msg.deleteFile': 'Tem certeza que deseja excluir este arquivo?',
		'msg.executionComplete': 'Execução concluída',
		'msg.executionError': 'Erro na execução',
		'msg.noFileOpen': 'Nenhum arquivo aberto',
		'msg.invalidSyntax': 'Sintaxe inválida',
		'msg.copied': 'Copiado para a área de transferência',
		'msg.loading': 'Carregando...',
		'msg.saving': 'Salvando...',
		'msg.processing': 'Processando...',
		
		// About
		'about.title': 'rAthena Script IDE',
		'about.description': 'IDE para edição e execução de scripts rAthena',
		'about.version': 'Versão',
		'about.developedFor': 'Desenvolvido para a comunidade rAthena',
		'about.author': 'Autor',
		'about.license': 'Licença',
		'about.repository': 'Repositório',
		
		// Status Bar
		'status.ready': 'Pronto',
		'status.executing': 'Executando...',
		'status.debugging': 'Depurando...',
		'status.linting': 'Validando...',
		'status.saving': 'Salvando...',
		'status.loading': 'Carregando...',
		
		// Placeholders
		'placeholder.searchFile': 'Buscar arquivo...',
		'placeholder.searchCommand': 'Buscar comando...',
		'placeholder.searchSnippet': 'Buscar snippet...',
		'placeholder.inputValue': 'Digite um valor...',
		'placeholder.varName': 'Nome (ex: .@minhavar)',
		'placeholder.varValue': 'Valor',
		'placeholder.snippetTrigger': 'Ex: mes, if, for',
		'placeholder.snippetLabel': 'Ex: mes - Message',
		'placeholder.snippetDescription': 'Descrição do snippet',
		'placeholder.snippetTemplate': 'Ex: mes "${1:message}";',
		'placeholder.itemId': 'Item ID',
		'placeholder.itemQty': 'Qtd',
		
		// Static text
		'text.executeScript': 'Execute um script para ver o diálogo aqui...',
		'text.noVariables': 'Nenhuma variável definida',
		'text.loadFile': 'Carregue um arquivo para ver a estrutura...',
		'text.executionLog': 'Log de execução aparecerá aqui...',
		'text.noProblems': 'Nenhum problema encontrado',
		'text.newFile': 'Novo Arquivo',
		
		// Context menu
		'context.peekDefinition': 'Espiar Definição',
		'context.gotoDefinition': 'Ir para Definição',
		'context.findReferences': 'Encontrar Todas as Referências',
		'context.toggleComment': 'Alternar Comentário de Bloco',
		'context.surroundWith': 'Envolver Seleção',
		'context.formatCode': 'Formatar Código',
		'context.copy': 'Copiar',
		'context.cut': 'Recortar',
		'context.paste': 'Colar',
		
		// Modals
		'modal.shopGenerator': 'Gerador de Shop',
		'modal.deadCode': 'Nenhum código morto detectado',
		'modal.translationWizard': 'Wizard de Tradução',
		'modal.flowAnalysis': 'Análise de Fluxo',
		'modal.referencesOf': 'Referências de',
		'modal.referencesFound': 'referência(s) encontrada(s)',
		
		// Buttons
		'button.apply': 'Aplicar',
		'button.reset': 'Restaurar',
		'button.extractTexts': 'Extrair Textos',
		'button.applyTranslations': 'Aplicar Traduções',
		'button.save': 'Salvar',
		'button.cancel': 'Cancelar',
		'button.insertInEditor': 'Inserir no Editor',
		
		// Welcome Screen
		'welcome.subtitle': 'Editor e simulador de scripts para rAthena',
		'welcome.newFile': 'Novo Arquivo',
		'welcome.openFile': 'Abrir Arquivo',
		'welcome.openFolder': 'Abrir Pasta',
		'welcome.recent': 'Recentes',
		
		// Shop Generator
		'shopGenerator.title': 'Gerador de Shop',
		'shopGenerator.npcName': 'Nome do NPC',
		'shopGenerator.map': 'Mapa',
		'shopGenerator.coordinates': 'X, Y',
		'shopGenerator.type': 'Tipo',
		'shopGenerator.sprite': 'Sprite',
		'shopGenerator.items': 'Itens',
		'shopGenerator.preview': 'Pré-visualização',
		'shopGenerator.insertInEditor': 'Inserir no Editor',
		
		// Player Config
		'playerConfig.title': 'Configurar Player',
		'playerConfig.basicInfo': 'Informações Básicas',
		'playerConfig.status': 'Status',
		'playerConfig.inventory': 'Inventário',
		'playerConfig.name': 'Nome:',
		'playerConfig.baseLevel': 'Base Level:',
		'playerConfig.jobLevel': 'Job Level:',
		'playerConfig.zeny': 'Zeny:',
		'playerConfig.hp': 'HP:',
		'playerConfig.maxHp': 'Max HP:',
		'playerConfig.sp': 'SP:',
		'playerConfig.maxSp': 'Max SP:',
		'playerConfig.apply': 'Aplicar',
		'playerConfig.reset': 'Restaurar',
		
		// Flow Analysis
		'flowAnalysis.title': 'Análise de Fluxo',
		'flowAnalysis.labels': 'Labels',
		'flowAnalysis.subroutines': 'Subrotinas',
		'flowAnalysis.calls': 'Chamadas',
		'flowAnalysis.npcs': 'NPCs',
		'flowAnalysis.functions': 'Funções',
		
		// Snippets
		'snippets.new': 'Novo',
		'snippets.export': 'Exportar',
		'snippets.import': 'Importar',
		'snippets.filterByCategory': 'Filtrar por Categoria',
		'snippets.noSnippet': 'Nenhum snippet selecionado',
		'snippets.selectOrCreate': 'Selecione um snippet da lista ou crie um novo',
		
		// Snippet Editor
		'snippetEditor.title': 'Editor de Snippets',
		'snippetEditor.new': 'Novo',
		'snippetEditor.export': 'Exportar',
		'snippetEditor.import': 'Importar',
		'snippetEditor.filterByCategory': 'Filtrar por Categoria',
		'snippetEditor.noSnippetSelected': 'Nenhum snippet selecionado',
		'snippetEditor.selectOrCreate': 'Selecione um snippet da lista ou crie um novo',
		'snippetEditor.snippets': 'snippets',
		'snippetEditor.all': 'Todos',
		
		// Snippet Categories
		'category.advanced': 'Avançado',
		'category.announce': 'Anúncio',
		'category.attendance': 'Presença',
		'category.bank': 'Banco',
		'category.channel': 'Canal',
		'category.clan': 'Clã',
		'category.controlFlow': 'Controle',
		'category.conversion': 'Conversão',
		'category.economy': 'Economia',
		'category.effect': 'Efeito',
		'category.effects': 'Efeitos',
		'category.equipment': 'Equipamento',
		'category.events': 'Eventos',
		'category.functions': 'Funções',
		'category.instance': 'Instância',
		'category.magic': 'Magia',
		'category.map': 'Mapa',
		'category.math': 'Matemática',
		'category.mercenary': 'Mercenário',
		'category.monster': 'Monstro',
		'category.monsters': 'Monstros',
		'category.navigation': 'Navegação',
		'category.other': 'Outros',
		'category.permission': 'Permissão',
		'category.player': 'Jogador',
		'category.reputation': 'Reputação',
		'category.security': 'Segurança',
		'category.shop': 'Loja',
		'category.storage': 'Armazém',
		'category.system': 'Sistema',
		'category.time': 'Tempo',
		'category.unit': 'Unidade',
		'category.utility': 'Utilidade',
		'category.waitingRoom': 'Sala de Espera',
		
		// Translation Wizard
		'translation.description': 'Este wizard ajuda a traduzir os textos de diálogo do NPC. Selecione os textos que deseja traduzir:',
		'translation.targetLanguage': 'Idioma de destino:',
		'translation.line': 'Linha',
		'translation.originalText': 'Texto Original',
		'translation.translation': 'Tradução',
		'translation.clickExtract': 'Clique em "Extrair Textos" para começar',
		'translation.extractTexts': 'Extrair Textos',
		'translation.applyTranslations': 'Aplicar Traduções',
		
		// Dead Code
		'deadCode.title': 'Nenhum Código Morto Detectado',
		'deadCode.allUsed': 'Todos os labels e funções estão sendo utilizados.',
		'deadCode.detected': 'Código Morto Detectado',
		'deadCode.found': 'label(s)/função(ões) não utilizados encontrados:',
		'deadCode.line': 'Linha',
		
		// Variable Filter
		'varFilter.all': 'Todas',
		'varFilter.scope': 'Escopo (.@)',
		'varFilter.npc': 'NPC (.)',
		'varFilter.temp': 'Temp (@)',
		'varFilter.permanent': 'Permanentes',
		'varFilter.global': 'Global ($)',
		
		// Buttons
		'button.cancel': 'Cancelar',
		'button.ok': 'OK',
		
		// Placeholders
		'placeholder.quantity': 'Qtd',
	}
};

/**
 * Classe de gerenciamento de internacionalização
 */
class I18n {
	constructor() {
		this.currentLanguage = 'en'; // Inglês como padrão
		this.translations = translations;
		this.loadLanguage();
	}
	
	/**
	 * Carrega o idioma salvo ou usa o padrão
	 */
	loadLanguage() {
		const saved = localStorage.getItem('rathena-ide-language');
		if (saved && this.translations[saved]) {
			this.currentLanguage = saved;
		}
	}
	
	/**
	 * Define o idioma atual
	 * @param {string} lang - Código do idioma (en, pt)
	 */
	setLanguage(lang) {
		if (this.translations[lang]) {
			this.currentLanguage = lang;
			localStorage.setItem('rathena-ide-language', lang);
			return true;
		}
		return false;
	}
	
	/**
	 * Obtém o idioma atual
	 * @returns {string}
	 */
	getLanguage() {
		return this.currentLanguage;
	}
	
	/**
	 * Traduz uma chave
	 * @param {string} key - Chave de tradução
	 * @param {object} params - Parâmetros para interpolação
	 * @returns {string}
	 */
	t(key, params = {}) {
		let text = this.translations[this.currentLanguage][key] || key;
		
		// Interpolação de parâmetros
		Object.keys(params).forEach(param => {
			text = text.replace(`{${param}}`, params[param]);
		});
		
		return text;
	}
	
	/**
	 * Obtém lista de idiomas disponíveis
	 * @returns {Array}
	 */
	getAvailableLanguages() {
		return [
			{ code: 'en', name: 'English', nativeName: 'English' },
			{ code: 'pt', name: 'Portuguese', nativeName: 'Português' }
		];
	}
}

// Instância global
const i18n = new I18n();

