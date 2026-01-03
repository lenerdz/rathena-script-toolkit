/**
 * Cliente para comunicação com a API do Google Gemini
 * Gerencia autenticação, requisições e parsing de respostas
 */
class GeminiClient {
	constructor() {
		this.apiKey = null;
		this.model = 'gemini-2.5-flash'; // Modelo gratuito padrão (5 RPM)
		this.baseUrl = 'https://generativelanguage.googleapis.com/v1beta/models';
		this.requestCount = 0;
		this.lastRequestTime = 0;
		this.rateLimitPerMinute = 5; // gemini-2.5-flash tem limite de 5 RPM
		
		// Carregar chave do localStorage
		this.loadApiKey();
	}
	
	/**
	 * Define o modelo a ser usado
	 * @param {string} model - Nome do modelo
	 */
	setModel(model) {
		this.model = model;
		
		// Ajusta rate limit baseado no modelo
		const rateLimits = {
			'gemini-2.5-flash': 5,
			'gemini-2.5-flash-lite': 10,
			'gemini-3-flash': 5
		};
		
		this.rateLimitPerMinute = rateLimits[model] || 5;
		localStorage.setItem('gemini-model', model);
	}
	
	/**
	 * Obtém o modelo atual
	 * @returns {string}
	 */
	getModel() {
		return this.model;
	}
	
	/**
	 * Carrega chave API do localStorage
	 */
	loadApiKey() {
		const stored = localStorage.getItem('gemini-api-key');
		if (stored) {
			this.apiKey = stored;
		}
		
		// Carrega modelo salvo
		const storedModel = localStorage.getItem('gemini-model');
		if (storedModel) {
			this.model = storedModel;
			
			// Ajusta rate limit baseado no modelo
			const rateLimits = {
				'gemini-2.5-flash': 5,
				'gemini-2.5-flash-lite': 10,
				'gemini-3-flash': 5
			};
			
			this.rateLimitPerMinute = rateLimits[storedModel] || 5;
		}
	}
	
	/**
	 * Define e salva a chave API
	 * @param {string} key - Chave API do Gemini
	 */
	setApiKey(key) {
		this.apiKey = key;
		localStorage.setItem('gemini-api-key', key);
	}
	
	/**
	 * Obtém a chave API atual
	 * @returns {string|null}
	 */
	getApiKey() {
		return this.apiKey;
	}
	
	/**
	 * Remove a chave API
	 */
	clearApiKey() {
		this.apiKey = null;
		localStorage.removeItem('gemini-api-key');
	}
	
	/**
	 * Valida se a chave API está configurada e funcional
	 * @returns {Promise<{valid: boolean, message: string}>}
	 */
	async validateApiKey() {
		if (!this.apiKey) {
			return { valid: false, message: i18n.t('ai.error.noApiKey') };
		}
		
		try {
			// Testa com uma mensagem simples
			const response = await this.sendMessage('Hello', { test: true });
			return { valid: true, message: 'API key válida!' };
		} catch (error) {
			return { 
				valid: false, 
				message: `Erro: ${error.message}`
			};
		}
	}
	
	/**
	 * Verifica rate limiting
	 * @returns {boolean} true se pode fazer requisição
	 */
	checkRateLimit() {
		const now = Date.now();
		const minuteAgo = now - 60000;
		
		// Reset contador se passou 1 minuto
		if (this.lastRequestTime < minuteAgo) {
			this.requestCount = 0;
		}
		
		// Verifica se excedeu limite
		if (this.requestCount >= this.rateLimitPerMinute) {
			return false;
		}
		
		return true;
	}
	
	/**
	 * Envia mensagem para o Gemini
	 * @param {string} prompt - Prompt do usuário
	 * @param {object} options - Opções adicionais
	 * @returns {Promise<object>} Resposta do Gemini
	 */
	async sendMessage(prompt, options = {}) {
		if (!this.apiKey) {
			throw new Error(i18n.t('ai.error.noApiKey'));
		}
		
		// Verifica rate limiting
		if (!this.checkRateLimit() && !options.test) {
			throw new Error(i18n.t('ai.error.rateLimited'));
		}
		
		// Incrementa contador
		this.requestCount++;
		this.lastRequestTime = Date.now();
		
		// Monta payload
		const payload = {
			contents: [{
				parts: [{
					text: prompt
				}]
			}],
			generationConfig: {
				temperature: options.temperature || 0.7,
				topK: options.topK || 40,
				topP: options.topP || 0.95,
				maxOutputTokens: options.maxOutputTokens || 65536, // Gemini 2.5 Flash suporta até 8192 tokens de saída
			},
			safetySettings: [
				{
					category: "HARM_CATEGORY_HARASSMENT",
					threshold: "BLOCK_NONE"
				},
				{
					category: "HARM_CATEGORY_HATE_SPEECH",
					threshold: "BLOCK_NONE"
				},
				{
					category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
					threshold: "BLOCK_NONE"
				},
				{
					category: "HARM_CATEGORY_DANGEROUS_CONTENT",
					threshold: "BLOCK_NONE"
				}
			]
		};
		
		try {
			const endpoint = `${this.baseUrl}/${this.model}:generateContent?key=${this.apiKey}`;
			
			const response = await fetch(endpoint, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify(payload)
			});
			
			if (!response.ok) {
				const errorData = await response.json().catch(() => ({}));
				throw new Error(errorData.error?.message || `HTTP ${response.status}: ${response.statusText}`);
			}
			
			const data = await response.json();
			return this.parseResponse(data);
		} catch (error) {
			console.error('Gemini API Error:', error);
			throw error;
		}
	}
	
	/**
	 * Extrai texto da resposta do Gemini
	 * @param {object} response - Resposta da API
	 * @returns {object} Dados parseados
	 */
	parseResponse(response) {
		try {
			// Extrai texto da resposta
			const text = response.candidates?.[0]?.content?.parts?.[0]?.text || '';
			const finishReason = response.candidates?.[0]?.finishReason || '';
			
			// Avisa se a resposta foi cortada
			let warning = '';
			let incomplete = false;
			
			if (finishReason === 'MAX_TOKENS') {
				warning = '⚠️ **RESPOSTA INCOMPLETA** - Limite de tokens atingido.\n\n';
				warning += '💡 **Solução:** Digite "continue" ou "continuar" para receber o resto da resposta.\n\n';
				incomplete = true;
			}
			
			// Extrai blocos de código
			const codeBlocks = this.extractCodeBlocks(text);
			
			// Remove blocos de código do texto para pegar apenas explicação
			let explanation = text;
			codeBlocks.forEach(block => {
				explanation = explanation.replace(block.raw, '');
			});
			explanation = explanation.trim();
			
			// Adiciona aviso se houver
			if (warning) {
				explanation = warning + explanation;
			}
			
			return {
				text: text,
				explanation: explanation,
				code: codeBlocks.length > 0 ? codeBlocks[0].code : null,
				codeBlocks: codeBlocks,
				raw: response,
				incomplete: incomplete,
				finishReason: finishReason
			};
		} catch (error) {
			console.error('Error parsing Gemini response:', error);
			return {
				text: '',
				explanation: '',
				code: null,
				codeBlocks: [],
				raw: response,
				error: error.message,
				incomplete: false
			};
		}
	}
	
	/**
	 * Extrai blocos de código da resposta
	 * @param {string} text - Texto da resposta
	 * @returns {Array<{language: string, code: string, raw: string}>}
	 */
	extractCodeBlocks(text) {
		const blocks = [];
		
		// Regex para blocos com ~~~ ou ```
		const regex = /(?:~~~|```)([\w]*)\n([\s\S]*?)(?:~~~|```)/g;
		let match;
		
		while ((match = regex.exec(text)) !== null) {
			blocks.push({
				language: match[1] || 'rathena',
				code: match[2].trim(),
				raw: match[0]
			});
		}
		
		return blocks;
	}
	
	/**
	 * Sanitiza código gerado (remove potenciais comandos maliciosos)
	 * @param {string} code - Código a ser sanitizado
	 * @returns {string} Código sanitizado
	 */
	sanitizeCode(code) {
		// Remove comandos potencialmente perigosos
		// (Nota: em rAthena script isso é menos crítico pois é simulado)
		const dangerous = [
			/@reloadscript/gi,
			/@loadnpc/gi,
			/@unloadnpc/gi,
			/@shutdown/gi
		];
		
		let sanitized = code;
		dangerous.forEach(pattern => {
			sanitized = sanitized.replace(pattern, '// [REMOVIDO POR SEGURANÇA]');
		});
		
		return sanitized;
	}
	
	/**
	 * Trunca contexto para caber no limite de tokens
	 * @param {string} context - Contexto a ser truncado
	 * @param {number} maxChars - Máximo de caracteres (aproximado para tokens)
	 * @returns {string}
	 */
	truncateContext(context, maxChars = 200000) {
		if (context.length <= maxChars) {
			return context;
		}
		
		return context.substring(0, maxChars) + '\n\n[... arquivo muito grande, truncado para caber no limite de tokens ...]';
	}
}

