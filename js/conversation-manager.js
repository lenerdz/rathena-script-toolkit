/**
 * Gerenciador de múltiplas conversas do AI Assistant
 * Permite criar, renomear, deletar e alternar entre conversas
 */
class ConversationManager {
	constructor() {
		this.conversations = new Map();
		this.activeConversationId = null;
		this.storageKey = 'ai-conversations';
		
		this.loadFromLocalStorage();
		
		// Cria conversa padrão se não houver nenhuma
		if (this.conversations.size === 0) {
			this.createConversation(i18n.t('ai.defaultConversation') || 'Conversa Principal');
		}
	}
	
	/**
	 * Cria nova conversa
	 * @param {string} name - Nome da conversa
	 * @returns {string} ID da conversa criada
	 */
	createConversation(name = null) {
		const id = 'conv-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
		const conversation = {
			id: id,
			name: name || `${i18n.t('ai.newConversation')} ${this.conversations.size + 1}`,
			messages: [],
			createdAt: new Date().toISOString(),
			updatedAt: new Date().toISOString()
		};
		
		this.conversations.set(id, conversation);
		this.activeConversationId = id;
		this.saveToLocalStorage();
		
		return id;
	}
	
	/**
	 * Deleta uma conversa
	 * @param {string} id - ID da conversa
	 * @returns {boolean} Sucesso
	 */
	deleteConversation(id) {
		if (this.conversations.size <= 1) {
			// Não permite deletar última conversa
			return false;
		}
		
		const deleted = this.conversations.delete(id);
		
		// Se deletou a conversa ativa, seleciona outra
		if (deleted && this.activeConversationId === id) {
			const firstId = this.conversations.keys().next().value;
			this.activeConversationId = firstId;
		}
		
		this.saveToLocalStorage();
		return deleted;
	}
	
	/**
	 * Renomeia uma conversa
	 * @param {string} id - ID da conversa
	 * @param {string} newName - Novo nome
	 * @returns {boolean} Sucesso
	 */
	renameConversation(id, newName) {
		const conversation = this.conversations.get(id);
		if (!conversation) {
			return false;
		}
		
		conversation.name = newName;
		conversation.updatedAt = new Date().toISOString();
		this.saveToLocalStorage();
		
		return true;
	}
	
	/**
	 * Alterna para outra conversa
	 * @param {string} id - ID da conversa
	 * @returns {boolean} Sucesso
	 */
	switchConversation(id) {
		if (!this.conversations.has(id)) {
			return false;
		}
		
		this.activeConversationId = id;
		return true;
	}
	
	/**
	 * Obtém conversa ativa
	 * @returns {object|null}
	 */
	getActiveConversation() {
		return this.conversations.get(this.activeConversationId);
	}
	
	/**
	 * Obtém todas as conversas
	 * @returns {Array<object>}
	 */
	getConversations() {
		return Array.from(this.conversations.values());
	}
	
	/**
	 * Adiciona mensagem à conversa ativa
	 * @param {string} role - 'user' ou 'assistant'
	 * @param {string} content - Conteúdo da mensagem
	 * @param {object} metadata - Metadados adicionais
	 */
	addMessage(role, content, metadata = {}) {
		const conversation = this.getActiveConversation();
		if (!conversation) {
			return;
		}
		
		const message = {
			id: 'msg-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9),
			role: role,
			content: content,
			timestamp: new Date().toISOString(),
			...metadata
		};
		
		conversation.messages.push(message);
		conversation.updatedAt = new Date().toISOString();
		this.saveToLocalStorage();
		
		return message;
	}
	
	/**
	 * Obtém mensagens da conversa ativa
	 * @param {number} limit - Limite de mensagens (últimas N)
	 * @returns {Array<object>}
	 */
	getMessages(limit = null) {
		const conversation = this.getActiveConversation();
		if (!conversation) {
			return [];
		}
		
		if (limit) {
			return conversation.messages.slice(-limit);
		}
		
		return conversation.messages;
	}
	
	/**
	 * Limpa mensagens da conversa ativa
	 */
	clearMessages() {
		const conversation = this.getActiveConversation();
		if (!conversation) {
			return;
		}
		
		conversation.messages = [];
		conversation.updatedAt = new Date().toISOString();
		this.saveToLocalStorage();
	}
	
	/**
	 * Exporta conversas para JSON
	 * @param {Array<string>} ids - IDs das conversas (null = todas)
	 * @returns {object} Dados para export
	 */
	exportConversations(ids = null) {
		let conversationsToExport;
		
		if (ids && ids.length > 0) {
			conversationsToExport = ids.map(id => this.conversations.get(id)).filter(Boolean);
		} else {
			conversationsToExport = Array.from(this.conversations.values());
		}
		
		return {
			version: '1.0',
			exportDate: new Date().toISOString(),
			conversations: conversationsToExport
		};
	}
	
	/**
	 * Importa conversas de JSON
	 * @param {object} data - Dados importados
	 * @returns {number} Número de conversas importadas
	 */
	importConversations(data) {
		if (!data.conversations || !Array.isArray(data.conversations)) {
			throw new Error('Formato de dados inválido');
		}
		
		let imported = 0;
		
		data.conversations.forEach(conv => {
			// Gera novo ID para evitar conflitos
			const newId = 'conv-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
			
			const conversation = {
				id: newId,
				name: conv.name + ' (importado)',
				messages: conv.messages || [],
				createdAt: conv.createdAt || new Date().toISOString(),
				updatedAt: new Date().toISOString()
			};
			
			this.conversations.set(newId, conversation);
			imported++;
		});
		
		this.saveToLocalStorage();
		return imported;
	}
	
	/**
	 * Salva no localStorage
	 */
	saveToLocalStorage() {
		try {
			const data = {
				conversations: Array.from(this.conversations.entries()),
				activeId: this.activeConversationId
			};
			localStorage.setItem(this.storageKey, JSON.stringify(data));
		} catch (error) {
			console.error('Erro ao salvar conversas:', error);
		}
	}
	
	/**
	 * Carrega do localStorage
	 */
	loadFromLocalStorage() {
		try {
			const stored = localStorage.getItem(this.storageKey);
			if (!stored) {
				return;
			}
			
			const data = JSON.parse(stored);
			
			// Restaura conversas
			if (data.conversations && Array.isArray(data.conversations)) {
				this.conversations = new Map(data.conversations);
			}
			
			// Restaura conversa ativa
			if (data.activeId && this.conversations.has(data.activeId)) {
				this.activeConversationId = data.activeId;
			} else {
				// Seleciona primeira conversa como padrão
				const firstId = this.conversations.keys().next().value;
				this.activeConversationId = firstId;
			}
		} catch (error) {
			console.error('Erro ao carregar conversas:', error);
			this.conversations.clear();
		}
	}
	
	/**
	 * Limpa todas as conversas (use com cuidado!)
	 */
	clearAll() {
		this.conversations.clear();
		this.activeConversationId = null;
		localStorage.removeItem(this.storageKey);
		
		// Cria conversa padrão
		this.createConversation(i18n.t('ai.defaultConversation') || 'Conversa Principal');
	}
}

