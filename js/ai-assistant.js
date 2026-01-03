/**
 * Assistente de IA para scripts rAthena
 * Integra Gemini AI para ajudar na programação
 */
class AIAssistant {
	constructor(ide) {
		this.ide = ide;
		this.geminiClient = new GeminiClient();
		this.diffViewer = new DiffViewer();
		this.conversationManager = new ConversationManager();
		
		this.sidebar = null;
		this.messagesContainer = null;
		this.input = null;
		this.sendBtn = null;
		this.isOpen = false;
		this.isProcessing = false;
		
		// Command palette para comandos rápidos
		this.commandPalette = null;
		this.quickCommands = {
			'/explain': this.explainCode.bind(this),
			'/fix': this.fixLinterErrors.bind(this),
			'/optimize': this.optimizeCode.bind(this),
			'/translate': this.translateComments.bind(this),
			'/document': this.addDocumentation.bind(this),
			'/refactor': this.refactorCode.bind(this)
		};
		
		this.initialize();
	}
	
	/**
	 * Inicializa componentes do AI Assistant
	 */
	initialize() {
		this.sidebar = document.getElementById('ai-sidebar');
		this.messagesContainer = document.getElementById('ai-messages');
		this.input = document.getElementById('ai-input');
		this.sendBtn = document.getElementById('ai-send-btn');
		this.commandPalette = document.getElementById('ai-command-palette');
		
		if (!this.sidebar) {
			console.warn('AI Assistant sidebar not found');
			return;
		}
		
		this.setupEventListeners();
		this.setupConversationUI();
	}
	
	/**
	 * Configura event listeners
	 */
	setupEventListeners() {
		// Botão fechar
		const closeBtn = document.getElementById('ai-close-btn');
		if (closeBtn) {
			closeBtn.addEventListener('click', () => this.closeSidebar());
		}
		
		// Botão enviar
		if (this.sendBtn) {
			this.sendBtn.addEventListener('click', () => this.handleSend());
		}
		
		// Enter no input (Ctrl+Enter para enviar)
		if (this.input) {
			this.input.addEventListener('keydown', (e) => {
				if (e.key === 'Enter' && e.ctrlKey) {
					e.preventDefault();
					this.handleSend();
				}
				
				// Detecta comandos rápidos
				if (e.key === '/') {
					this.showCommandPalette();
				}
			});
			
			// Oculta command palette ao digitar
			this.input.addEventListener('input', () => {
				const text = this.input.value;
				if (!text.startsWith('/')) {
					this.hideCommandPalette();
				} else {
					this.filterCommandPalette(text);
				}
			});
		}
		
		// Event listeners para items do command palette
		if (this.commandPalette) {
			const items = this.commandPalette.querySelectorAll('.ai-command-item');
			items.forEach(item => {
				item.addEventListener('click', () => {
					const command = item.dataset.command;
					if (this.input) {
						this.input.value = command + ' ';
						this.input.focus();
						this.hideCommandPalette();
					}
				});
			});
		}
		
		// Botões de gerenciamento de conversas
		this.setupConversationControls();
		
		// Botões de export/import
		this.setupExportImport();
	}
	
	/**
	 * Configura UI de conversas
	 */
	setupConversationUI() {
		const select = document.getElementById('ai-conversation-select');
		if (!select) return;
		
		// Popula select com conversas
		this.updateConversationSelect();
		
		// Event listener para trocar conversa
		select.addEventListener('change', (e) => {
			const convId = e.target.value;
			this.conversationManager.switchConversation(convId);
			this.renderMessages();
		});
	}
	
	/**
	 * Atualiza select de conversas
	 */
	updateConversationSelect() {
		const select = document.getElementById('ai-conversation-select');
		if (!select) return;
		
		select.innerHTML = '';
		
		const conversations = this.conversationManager.getConversations();
		const activeId = this.conversationManager.activeConversationId;
		
		conversations.forEach(conv => {
			const option = document.createElement('option');
			option.value = conv.id;
			option.textContent = conv.name;
			option.selected = conv.id === activeId;
			select.appendChild(option);
		});
	}
	
	/**
	 * Configura controles de conversação
	 */
	setupConversationControls() {
		// Novo
		const newBtn = document.getElementById('ai-new-conversation-btn');
		if (newBtn) {
			newBtn.addEventListener('click', () => this.createNewConversation());
		}
		
		// Renomear
		const renameBtn = document.getElementById('ai-rename-conversation-btn');
		if (renameBtn) {
			renameBtn.addEventListener('click', () => this.renameConversation());
		}
		
		// Deletar
		const deleteBtn = document.getElementById('ai-delete-conversation-btn');
		if (deleteBtn) {
			deleteBtn.addEventListener('click', () => this.deleteConversation());
		}
		
		// Limpar mensagens
		const clearBtn = document.getElementById('ai-clear-messages-btn');
		if (clearBtn) {
			clearBtn.addEventListener('click', () => this.clearMessages());
		}
	}
	
	/**
	 * Configura export/import
	 */
	setupExportImport() {
		// Export
		const exportBtn = document.getElementById('ai-export-btn');
		if (exportBtn) {
			exportBtn.addEventListener('click', () => this.exportHistory());
		}
		
		// Import
		const importBtn = document.getElementById('ai-import-btn');
		if (importBtn) {
			importBtn.addEventListener('click', () => this.importHistory());
		}
	}
	
	/**
	 * Abre o sidebar
	 */
	openSidebar() {
		if (!this.sidebar) return;
		
		// Verifica se tem API key configurada
		if (!this.geminiClient.getApiKey()) {
			Swal.fire({
				icon: 'warning',
				title: i18n.t('ai.error.noApiKey'),
				text: i18n.t('ai.settings.configureFirst'),
				confirmButtonText: i18n.t('dialog.ok')
			});
			return;
		}
		
		this.sidebar.classList.remove('ai-sidebar--hidden');
		this.isOpen = true;
		this.renderMessages();
		
		// Foco no input
		if (this.input) {
			setTimeout(() => this.input.focus(), 100);
		}
	}
	
	/**
	 * Fecha o sidebar
	 */
	closeSidebar() {
		if (!this.sidebar) return;
		
		this.sidebar.classList.add('ai-sidebar--hidden');
		this.isOpen = false;
	}
	
	/**
	 * Toggle do sidebar
	 */
	toggleSidebar() {
		if (this.isOpen) {
			this.closeSidebar();
		} else {
			this.openSidebar();
		}
	}
	
	/**
	 * Processa envio de mensagem
	 */
	async handleSend() {
		if (!this.input || this.isProcessing) return;
		
		const message = this.input.value.trim();
		if (!message) return;
		
		// Verifica se é comando rápido
		if (message.startsWith('/')) {
			await this.handleQuickCommand(message);
			return;
		}
		
		// Verifica se é pedido de continuação
		const isContinuation = /^(continue|continuar|continua|continue\?)$/i.test(message);
		
		// Limpa input
		this.input.value = '';
		this.isProcessing = true;
		this.updateSendButton(false);
		
		try {
			// Adiciona mensagem do usuário
			this.conversationManager.addMessage('user', message);
			this.renderMessages();
			
			// Mostra indicador de digitação
			this.showTypingIndicator();
			
			// Constrói contexto
			const context = this.buildContext();
			
			// Adiciona mensagem informativa se o assistente tem acesso ao arquivo
			if (context.hasFile && this.conversationManager.getMessages().length === 1 && !isContinuation) {
				// Primeira mensagem - informa o contexto
				const infoMsg = context.selectedText 
					? `📄 ${i18n.t('ai.analyzingSelection', { lines: context.selectedText.split('\n').length, filename: context.filename })}`
					: `📄 ${i18n.t('ai.hasAccessToFile', { filename: context.filename, lines: context.totalLines })}`;
				
				this.conversationManager.addMessage('assistant', infoMsg, { isInfo: true });
			}
			
			// Cria prompt
			let prompt;
			if (isContinuation) {
				// Se é continuação, pede apenas para continuar de onde parou
				prompt = "Please continue from where you stopped. Complete the code or explanation that was cut off.";
			} else {
				prompt = this.buildPrompt(message, context);
			}
			
			// Envia para Gemini
			const response = await this.geminiClient.sendMessage(prompt);
			
			// Remove indicador
			this.hideTypingIndicator();
			
			// Adiciona resposta
			this.conversationManager.addMessage('assistant', response.text, {
				code: response.code,
				explanation: response.explanation,
				incomplete: response.incomplete
			});
			
			// Renderiza
			this.renderMessages();
			
			// Se tem código, pergunta se quer aplicar (mas apenas se não estiver incompleto)
			if (response.code && !response.incomplete) {
				this.promptApplyCode(response.code);
			}
			
		} catch (error) {
			this.hideTypingIndicator();
			this.addErrorMessage(error.message);
			console.error('AI Assistant error:', error);
		} finally {
			this.isProcessing = false;
			this.updateSendButton(true);
		}
	}
	
	/**
	 * Constrói contexto para o Gemini
	 * @returns {object}
	 */
	buildContext() {
		const context = {
			filename: 'untitled.txt',
			currentFile: '',
			selectedText: null,
			ast: null,
			linterErrors: [],
			commandsSummary: '',
			hasFile: false,
			cursorPosition: null,
			totalLines: 0
		};
		
		// Arquivo atual - SEMPRE tenta capturar do editor
		try {
			if (this.ide.editor) {
				const editorContent = this.ide.editor.getValue();
				
				if (editorContent && editorContent.trim().length > 0) {
					context.currentFile = editorContent;
					context.totalLines = editorContent.split('\n').length;
					context.hasFile = true;
					
					// Tenta obter nome do arquivo da aba ativa
					if (this.ide.activeTab && this.ide.tabs[this.ide.activeTab]) {
						const tab = this.ide.tabs[this.ide.activeTab];
						context.filename = tab.name || 'untitled.txt';
					}
					
					// Posição do cursor
					if (this.ide.editor.getCursor) {
						const cursor = this.ide.editor.getCursor();
						context.cursorPosition = {
							line: cursor.line + 1,
							ch: cursor.ch
						};
					}
				}
			}
		} catch (error) {
			console.warn('Error capturing editor content:', error);
			// Continua com valores padrão
		}
		
		// Texto selecionado (tem prioridade sobre arquivo completo em alguns contextos)
		try {
			if (this.ide.editor && this.ide.editor.getSelection) {
				const selection = this.ide.editor.getSelection();
				if (selection && selection.trim().length > 0) {
					context.selectedText = selection;
				}
			}
		} catch (error) {
			console.warn('Error capturing selection:', error);
		}
		
		// AST (se disponível)
		try {
			if (this.ide.parser && this.ide.currentAST) {
				context.ast = JSON.stringify(this.ide.currentAST, null, 2);
			}
		} catch (error) {
			console.warn('Error capturing AST:', error);
		}
		
		// Erros do linter
		try {
			if (this.ide.linter && this.ide.linter.problems) {
				context.linterErrors = this.ide.linter.problems.slice(0, 10); // Limita a 10
			}
		} catch (error) {
			console.warn('Error capturing linter errors:', error);
		}
		
		// Resumo de comandos (principais categorias)
		context.commandsSummary = this.getCommandsSummary();
		
		// Log para debug (pode ser removido depois)
		console.log('AI Context built:', {
			filename: context.filename,
			hasFile: context.hasFile,
			fileLength: context.currentFile.length,
			selectionLength: context.selectedText ? context.selectedText.length : 0,
			totalLines: context.totalLines,
			linterErrors: context.linterErrors.length
		});
		
		return context;
	}
	
	/**
	 * Obtém resumo dos comandos disponíveis
	 * @returns {string}
	 */
	getCommandsSummary() {
		if (!window.RATHENA_COMMANDS) {
			return 'Comandos básicos: mes, next, close, menu, input, if, for, while';
		}
		
		const categories = {};
		Object.entries(window.RATHENA_COMMANDS).forEach(([cmd, data]) => {
			const cat = data.category || 'Others';
			if (!categories[cat]) {
				categories[cat] = [];
			}
			categories[cat].push(cmd);
		});
		
		// Retorna resumo com top 5 comandos por categoria
		let summary = '';
		Object.entries(categories).slice(0, 10).forEach(([cat, cmds]) => {
			summary += `${cat}: ${cmds.slice(0, 5).join(', ')}\n`;
		});
		
		return summary;
	}
	
	/**
	 * Constrói prompt para o Gemini
	 * @param {string} userMessage - Mensagem do usuário
	 * @param {object} context - Contexto do código
	 * @returns {string}
	 */
	buildPrompt(userMessage, context) {
		const language = i18n.getLanguage();
		const languageName = language === 'pt' ? 'Português' : 'English';
		
		const systemPrompt = `You are an expert assistant specializing in rAthena scripts for Ragnarok Online.

YOU HAVE FULL ACCESS TO:
✓ Read the current file opened in the editor (${context.filename})
✓ Read any selected text by the user
✓ Edit and modify the code
✓ Fix errors and optimize code
✓ Create new code from scratch

CURRENT CONTEXT:
- File opened: ${context.filename}
- File has ${context.currentFile ? context.currentFile.split('\n').length : 0} lines
- Selected text: ${context.selectedText ? 'YES (' + context.selectedText.split('\n').length + ' lines)' : 'NO (full file available)'}
- Linter errors: ${context.linterErrors.length} error(s)

LANGUAGE & SYNTAX:
- Language: rAthena Script (C-like syntax)
- Available commands: ${context.commandsSummary}

RULES:
1. ALWAYS use valid rAthena syntax
2. Use explanatory comments in ${languageName}
3. Prefer simple, readable commands
4. Always close dialogs with 'close;'
5. Use .@ variables for local scope
6. Tab-separated values in top-level NPC definitions

RESPONSE FORMAT:
Briefly explain what you'll create/modify (in ${languageName}), then provide code between ~~~rathena and ~~~

Example:
I'll create a potion vendor NPC:

~~~rathena
prontera,150,150,4\tscript\tVendor#test\t4_M_BARBER\t{
\tmes "Welcome!";
\t// Your code here
\tclose;
}
~~~`;
		
		// Adiciona contexto do arquivo atual (truncado)
		let fullPrompt = systemPrompt + '\n\n';
		
		// Prioriza texto selecionado, mas SEMPRE inclui informação do arquivo
		if (context.selectedText) {
			fullPrompt += `=== SELECTED CODE (User wants to focus on this) ===\n${this.geminiClient.truncateContext(context.selectedText, 50000)}\n\n`;
			
			// Adiciona também o arquivo completo em menor detalhe se houver espaço
			if (context.currentFile && context.currentFile.length < 100000) {
				fullPrompt += `=== FULL FILE CONTEXT (for reference) ===\n${this.geminiClient.truncateContext(context.currentFile, 50000)}\n\n`;
			}
		} else if (context.currentFile) {
			// Gemini 2.5 Flash suporta 1M tokens de entrada (~750k caracteres)
			// Enviamos até 150k caracteres para deixar espaço para o resto do prompt
			fullPrompt += `=== CURRENT FILE CONTENT (FULL ACCESS) ===\n${this.geminiClient.truncateContext(context.currentFile, 150000)}\n\n`;
		} else {
			fullPrompt += `=== NO FILE CURRENTLY OPEN ===\nThe editor is empty or no file is selected. You can create new code from scratch.\n\n`;
		}
		
		// Adiciona erros do linter
		if (context.linterErrors.length > 0) {
			fullPrompt += `=== LINTER ERRORS TO FIX ===\n`;
			context.linterErrors.forEach(err => {
				fullPrompt += `- Line ${err.line}: ${err.message}\n`;
			});
			fullPrompt += '\n';
		}
		
		// Adiciona histórico de conversação (últimas 3 mensagens)
		const history = this.conversationManager.getMessages(6); // 3 pares
		if (history.length > 0) {
			fullPrompt += `=== CONVERSATION HISTORY ===\n`;
			history.forEach(msg => {
				fullPrompt += `${msg.role === 'user' ? 'User' : 'Assistant'}: ${msg.content.substring(0, 200)}${msg.content.length > 200 ? '...' : ''}\n`;
			});
			fullPrompt += '\n';
		}
		
		// Mensagem do usuário
		fullPrompt += `=== USER REQUEST ===\n${userMessage}\n\n`;
		fullPrompt += `IMPORTANT: You have FULL ACCESS to the file "${context.filename}". You can read it, analyze it, and suggest edits. The user expects you to help with their code.`;
		
		return fullPrompt;
	}
	
	/**
	 * Renderiza mensagens no chat
	 */
	renderMessages() {
		if (!this.messagesContainer) return;
		
		const messages = this.conversationManager.getMessages();
		this.messagesContainer.innerHTML = '';
		
		if (messages.length === 0) {
			// Verifica se há arquivo aberto
			const context = this.buildContext();
			const hasFileInfo = context.hasFile 
				? `<div class="ai-file-info" style="background: var(--bg-secondary); padding: 12px; border-radius: 8px; margin-top: 16px; border-left: 3px solid var(--accent-success);">
					<div style="display: flex; align-items: center; gap: 8px; font-size: 0.9em; color: var(--text-primary);">
						<i data-lucide="file-text" style="width: 18px; height: 18px;"></i>
						<strong>${i18n.t('ai.fileDetected')}</strong> ${context.filename}
					</div>
					<div style="font-size: 0.85em; color: var(--text-muted); margin-top: 4px; margin-left: 26px;">
						${context.totalLines} ${i18n.t('ai.linesCanRead')}
					</div>
				</div>`
				: `<p style="color: var(--text-muted); font-size: 0.9em; margin-top: 16px;">💡 ${i18n.t('ai.noFileOpen')}</p>`;
			
			this.messagesContainer.innerHTML = `
				<div class="ai-welcome-message">
					<i data-lucide="sparkles" class="ai-welcome-icon"></i>
					<h3>${i18n.t('ai.welcome')}</h3>
					<p>${i18n.t('ai.welcomeDesc')}</p>
					${hasFileInfo}
					<div class="ai-capabilities" style="margin-top: 20px; padding: 16px; background: var(--bg-tertiary); border-radius: 8px;">
						<h4 style="margin: 0 0 12px 0; font-size: 0.95em; color: var(--text-primary);">🎯 ${i18n.t('ai.capabilities.title')}</h4>
						<ul style="margin: 0; padding-left: 20px; font-size: 0.85em; color: var(--text-secondary); line-height: 1.8;">
							<li>✅ ${i18n.t('ai.capabilities.readCode')}</li>
							<li>✅ ${i18n.t('ai.capabilities.explain')}</li>
							<li>✅ ${i18n.t('ai.capabilities.fixBugs')}</li>
							<li>✅ ${i18n.t('ai.capabilities.optimize')}</li>
							<li>✅ ${i18n.t('ai.capabilities.createNpcs')}</li>
							<li>✅ ${i18n.t('ai.capabilities.translate')}</li>
							<li>✅ ${i18n.t('ai.capabilities.document')}</li>
						</ul>
						<div style="margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--border-color); font-size: 0.8em; color: var(--text-muted);">
							💬 ${i18n.t('ai.capabilities.prompt')}
						</div>
					</div>
				</div>
			`;
			lucide.createIcons();
			return;
		}
		
		messages.forEach(msg => {
			const messageEl = this.createMessageElement(msg);
			this.messagesContainer.appendChild(messageEl);
		});
		
		// Scroll para o fim
		this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
		
		// Inicializa ícones
		lucide.createIcons();
	}
	
	/**
	 * Cria elemento de mensagem
	 * @param {object} msg - Objeto de mensagem
	 * @returns {HTMLElement}
	 */
	createMessageElement(msg) {
		const div = document.createElement('div');
		div.className = `ai-message ai-message--${msg.role}`;
		
		const content = document.createElement('div');
		content.className = 'ai-message-content';
		
		// Se tem código, renderiza separado
		if (msg.code) {
			const explanation = document.createElement('p');
			explanation.textContent = msg.explanation || msg.content;
			content.appendChild(explanation);
			
			const codeBlock = document.createElement('pre');
			codeBlock.className = 'ai-code-block';
			const code = document.createElement('code');
			code.textContent = msg.code;
			codeBlock.appendChild(code);
			content.appendChild(codeBlock);
			
			// Botão copiar
			const copyBtn = document.createElement('button');
			copyBtn.className = 'btn btn--sm ai-copy-btn';
			copyBtn.innerHTML = '<i data-lucide="copy"></i>';
			copyBtn.title = i18n.t('context.copy');
			copyBtn.addEventListener('click', () => {
				navigator.clipboard.writeText(msg.code);
				this.showToast(i18n.t('msg.copied'));
			});
			codeBlock.appendChild(copyBtn);
		} else {
			content.textContent = msg.content;
		}
		
		div.appendChild(content);
		
		// Timestamp
		const time = document.createElement('div');
		time.className = 'ai-message-time';
		time.textContent = new Date(msg.timestamp).toLocaleTimeString();
		div.appendChild(time);
		
		return div;
	}
	
	/**
	 * Mostra indicador de digitação
	 */
	showTypingIndicator() {
		if (!this.messagesContainer) return;
		
		const indicator = document.createElement('div');
		indicator.className = 'ai-typing-indicator';
		indicator.id = 'ai-typing';
		indicator.innerHTML = `
			<div class="ai-typing-dot"></div>
			<div class="ai-typing-dot"></div>
			<div class="ai-typing-dot"></div>
		`;
		
		this.messagesContainer.appendChild(indicator);
		this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
	}
	
	/**
	 * Esconde indicador de digitação
	 */
	hideTypingIndicator() {
		const indicator = document.getElementById('ai-typing');
		if (indicator) {
			indicator.remove();
		}
	}
	
	/**
	 * Adiciona mensagem de erro
	 * @param {string} errorMsg - Mensagem de erro
	 */
	addErrorMessage(errorMsg) {
		this.conversationManager.addMessage('assistant', `❌ Erro: ${errorMsg}`, {
			isError: true
		});
		this.renderMessages();
	}
	
	/**
	 * Atualiza estado do botão enviar
	 * @param {boolean} enabled - Se está habilitado
	 */
	updateSendButton(enabled) {
		if (!this.sendBtn) return;
		
		this.sendBtn.disabled = !enabled;
		if (enabled) {
			this.sendBtn.innerHTML = '<i data-lucide="send"></i>';
		} else {
			this.sendBtn.innerHTML = '<i data-lucide="loader"></i>';
		}
		lucide.createIcons();
	}
	
	/**
	 * Pergunta se quer aplicar código
	 * @param {string} code - Código gerado
	 */
	promptApplyCode(code) {
		const currentCode = this.ide.editor.getValue();
		
		this.diffViewer.showDiff(currentCode, code, {
			onAccept: (modifiedCode) => {
				this.ide.editor.setValue(modifiedCode);
				this.showToast(i18n.t('ai.codeApplied'));
			},
			onReject: () => {
				// Nada a fazer
			}
		});
	}
	
	/**
	 * Mostra toast notification
	 * @param {string} message - Mensagem
	 */
	showToast(message) {
		Swal.fire({
			toast: true,
			position: 'bottom-end',
			icon: 'success',
			title: message,
			showConfirmButton: false,
			timer: 2000
		});
	}
	
	// COMANDOS RÁPIDOS (continuação no próximo arquivo)
	
	/**
	 * Processa comando rápido
	 * @param {string} command - Comando digitado
	 */
	async handleQuickCommand(command) {
		const [cmd, ...args] = command.split(' ');
		
		if (!this.quickCommands[cmd]) {
			this.addErrorMessage(i18n.t('ai.error.unknownCommand'));
			return;
		}
		
		this.input.value = '';
		this.isProcessing = true;
		this.updateSendButton(false);
		
		try {
			const context = this.buildContext();
			await this.quickCommands[cmd](context, ...args);
		} catch (error) {
			this.addErrorMessage(error.message);
		} finally {
			this.isProcessing = false;
			this.updateSendButton(true);
		}
	}
	
	/**
	 * Comando: /explain
	 */
	async explainCode(context) {
		const code = context.selectedText || context.currentFile;
		if (!code) {
			throw new Error(i18n.t('ai.error.noCode'));
		}
		
		const prompt = `Explain this rAthena script code in detail:\n\n${code}`;
		this.conversationManager.addMessage('user', '/explain');
		this.renderMessages();
		this.showTypingIndicator();
		
		const response = await this.geminiClient.sendMessage(prompt);
		this.hideTypingIndicator();
		
		this.conversationManager.addMessage('assistant', response.text);
		this.renderMessages();
	}
	
	/**
	 * Comando: /fix
	 */
	async fixLinterErrors(context) {
		if (context.linterErrors.length === 0) {
			throw new Error(i18n.t('ai.error.noErrors'));
		}
		
		const errorsDesc = context.linterErrors.map(e => 
			`Line ${e.line}: ${e.message}`
		).join('\n');
		
		const prompt = `Fix these errors in the rAthena script:\n\n${errorsDesc}\n\nCurrent code:\n${context.currentFile}`;
		this.conversationManager.addMessage('user', '/fix');
		this.renderMessages();
		this.showTypingIndicator();
		
		const response = await this.geminiClient.sendMessage(prompt);
		this.hideTypingIndicator();
		
		this.conversationManager.addMessage('assistant', response.text, {
			code: response.code
		});
		this.renderMessages();
		
		if (response.code) {
			this.promptApplyCode(response.code);
		}
	}
	
	/**
	 * Comando: /optimize
	 */
	async optimizeCode(context) {
		const code = context.selectedText || context.currentFile;
		if (!code) {
			throw new Error(i18n.t('ai.error.noCode'));
		}
		
		const prompt = `Optimize this rAthena script for better performance and readability:\n\n${code}`;
		this.conversationManager.addMessage('user', '/optimize');
		this.renderMessages();
		this.showTypingIndicator();
		
		const response = await this.geminiClient.sendMessage(prompt);
		this.hideTypingIndicator();
		
		this.conversationManager.addMessage('assistant', response.text, {
			code: response.code
		});
		this.renderMessages();
		
		if (response.code) {
			this.promptApplyCode(response.code);
		}
	}
	
	/**
	 * Comando: /translate
	 */
	async translateComments(context, targetLang = 'en') {
		const code = context.selectedText || context.currentFile;
		if (!code) {
			throw new Error(i18n.t('ai.error.noCode'));
		}
		
		const prompt = `Translate all comments in this rAthena script to ${targetLang === 'pt' ? 'Portuguese' : 'English'}:\n\n${code}`;
		this.conversationManager.addMessage('user', `/translate ${targetLang}`);
		this.renderMessages();
		this.showTypingIndicator();
		
		const response = await this.geminiClient.sendMessage(prompt);
		this.hideTypingIndicator();
		
		this.conversationManager.addMessage('assistant', response.text, {
			code: response.code
		});
		this.renderMessages();
		
		if (response.code) {
			this.promptApplyCode(response.code);
		}
	}
	
	/**
	 * Comando: /document
	 */
	async addDocumentation(context) {
		const code = context.selectedText || context.currentFile;
		if (!code) {
			throw new Error(i18n.t('ai.error.noCode'));
		}
		
		const language = i18n.getLanguage() === 'pt' ? 'Portuguese' : 'English';
		const prompt = `Add detailed comments and documentation to this rAthena script in ${language}:\n\n${code}`;
		this.conversationManager.addMessage('user', '/document');
		this.renderMessages();
		this.showTypingIndicator();
		
		const response = await this.geminiClient.sendMessage(prompt);
		this.hideTypingIndicator();
		
		this.conversationManager.addMessage('assistant', response.text, {
			code: response.code
		});
		this.renderMessages();
		
		if (response.code) {
			this.promptApplyCode(response.code);
		}
	}
	
	/**
	 * Comando: /refactor
	 */
	async refactorCode(context) {
		const code = context.selectedText || context.currentFile;
		if (!code) {
			throw new Error(i18n.t('ai.error.noCode'));
		}
		
		const prompt = `Refactor this rAthena script for better structure and maintainability:\n\n${code}`;
		this.conversationManager.addMessage('user', '/refactor');
		this.renderMessages();
		this.showTypingIndicator();
		
		const response = await this.geminiClient.sendMessage(prompt);
		this.hideTypingIndicator();
		
		this.conversationManager.addMessage('assistant', response.text, {
			code: response.code
		});
		this.renderMessages();
		
		if (response.code) {
			this.promptApplyCode(response.code);
		}
	}
	
	/**
	 * Mostra palette de comandos
	 */
	showCommandPalette() {
		if (!this.commandPalette) return;
		this.commandPalette.style.display = 'block';
	}
	
	/**
	 * Esconde palette de comandos
	 */
	hideCommandPalette() {
		if (!this.commandPalette) return;
		this.commandPalette.style.display = 'none';
	}
	
	/**
	 * Filtra palette de comandos
	 * @param {string} text - Texto digitado
	 */
	filterCommandPalette(text) {
		if (!this.commandPalette) return;
		
		const items = this.commandPalette.querySelectorAll('.ai-command-item');
		items.forEach(item => {
			const command = item.dataset.command;
			if (command.startsWith(text)) {
				item.style.display = 'flex';
			} else {
				item.style.display = 'none';
			}
		});
	}
	
	/**
	 * Cria nova conversa
	 */
	async createNewConversation() {
		const { value: name } = await Swal.fire({
			title: i18n.t('ai.newConversation'),
			input: 'text',
			inputPlaceholder: i18n.t('ai.conversationName'),
			showCancelButton: true,
			confirmButtonText: i18n.t('dialog.ok'),
			cancelButtonText: i18n.t('dialog.cancel')
		});
		
		if (name) {
			this.conversationManager.createConversation(name);
			this.updateConversationSelect();
			this.renderMessages();
		}
	}
	
	/**
	 * Renomeia conversa atual
	 */
	async renameConversation() {
		const conv = this.conversationManager.getActiveConversation();
		if (!conv) return;
		
		const { value: name } = await Swal.fire({
			title: i18n.t('ai.renameConversation'),
			input: 'text',
			inputValue: conv.name,
			showCancelButton: true,
			confirmButtonText: i18n.t('dialog.ok'),
			cancelButtonText: i18n.t('dialog.cancel')
		});
		
		if (name) {
			this.conversationManager.renameConversation(conv.id, name);
			this.updateConversationSelect();
		}
	}
	
	/**
	 * Deleta conversa atual
	 */
	async deleteConversation() {
		const conv = this.conversationManager.getActiveConversation();
		if (!conv) return;
		
		const result = await Swal.fire({
			title: i18n.t('ai.deleteConversation'),
			text: i18n.t('ai.deleteConfirm'),
			icon: 'warning',
			showCancelButton: true,
			confirmButtonText: i18n.t('dialog.yes'),
			cancelButtonText: i18n.t('dialog.cancel')
		});
		
		if (result.isConfirmed) {
			this.conversationManager.deleteConversation(conv.id);
			this.updateConversationSelect();
			this.renderMessages();
		}
	}
	
	/**
	 * Limpa mensagens da conversa
	 */
	async clearMessages() {
		const result = await Swal.fire({
			title: i18n.t('ai.clearMessages'),
			text: i18n.t('ai.clearConfirm'),
			icon: 'warning',
			showCancelButton: true,
			confirmButtonText: i18n.t('dialog.yes'),
			cancelButtonText: i18n.t('dialog.cancel')
		});
		
		if (result.isConfirmed) {
			this.conversationManager.clearMessages();
			this.renderMessages();
		}
	}
	
	/**
	 * Exporta histórico
	 */
	exportHistory() {
		const data = this.conversationManager.exportConversations();
		const json = JSON.stringify(data, null, 2);
		const blob = new Blob([json], { type: 'application/json' });
		const url = URL.createObjectURL(blob);
		
		const a = document.createElement('a');
		a.href = url;
		a.download = `ai-conversations-${Date.now()}.json`;
		a.click();
		
		URL.revokeObjectURL(url);
		this.showToast(i18n.t('ai.exported'));
	}
	
	/**
	 * Importa histórico
	 */
	async importHistory() {
		const input = document.createElement('input');
		input.type = 'file';
		input.accept = '.json';
		
		input.onchange = async (e) => {
			const file = e.target.files[0];
			if (!file) return;
			
			try {
				const text = await file.text();
				const data = JSON.parse(text);
				const count = this.conversationManager.importConversations(data);
				
				this.updateConversationSelect();
				this.showToast(i18n.t('ai.importedCount', { count }));
			} catch (error) {
				Swal.fire({
					icon: 'error',
					title: i18n.t('ai.error.import'),
					text: error.message
				});
			}
		};
		
		input.click();
	}
	
	/**
	 * Analisa erro de runtime (integração com debugger)
	 * @param {object} error - Erro detectado
	 * @param {object} context - Contexto do erro
	 */
	async analyzeRuntimeError(error, debugContext) {
		const prompt = `
RUNTIME ERROR DETECTED:
Line ${error.line}: ${error.message}

CODE CONTEXT:
${debugContext.surroundingCode}

VARIABLES AT ERROR:
${JSON.stringify(debugContext.variables, null, 2)}

Please explain the error and suggest a fix.
		`.trim();
		
		this.conversationManager.addMessage('user', '[Debug Analysis]');
		this.renderMessages();
		this.showTypingIndicator();
		
		try {
			const response = await this.geminiClient.sendMessage(prompt);
			this.hideTypingIndicator();
			
			this.conversationManager.addMessage('assistant', response.text, {
				code: response.code,
				isDebug: true
			});
			this.renderMessages();
			
			if (response.code) {
				this.promptApplyCode(response.code);
			}
		} catch (err) {
			this.hideTypingIndicator();
			this.addErrorMessage(err.message);
		}
	}
	
	/**
	 * Sugere fixes para problemas do linter
	 * @param {Array} problems - Problemas detectados
	 */
	async suggestFixes(problems) {
		if (problems.length === 0) return;
		
		// Mostra apenas erros críticos
		const criticalErrors = problems.filter(p => p.severity === 'error').slice(0, 3);
		if (criticalErrors.length === 0) return;
		
		// TODO: Implementar UI de sugestões inline
		// Por enquanto, adiciona apenas no log
		console.log('AI: Sugestões disponíveis para', criticalErrors.length, 'erros');
	}
}

