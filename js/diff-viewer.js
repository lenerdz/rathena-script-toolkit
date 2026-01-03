/**
 * Visualizador de diferenças entre código original e modificado
 * Exibe diff com highlight e permite aceitar/rejeitar mudanças
 */
class DiffViewer {
	constructor() {
		this.overlay = null;
		this.currentDiff = null;
		this.onAccept = null;
		this.onReject = null;
		
		this.initialize();
	}
	
	/**
	 * Inicializa elementos do DOM
	 */
	initialize() {
		this.overlay = document.getElementById('diff-viewer-overlay');
		if (!this.overlay) {
			console.warn('Diff viewer overlay not found in DOM');
			return;
		}
		
		// Botões de ação
		const acceptBtn = document.getElementById('diff-accept-btn');
		const rejectBtn = document.getElementById('diff-reject-btn');
		
		if (acceptBtn) {
			acceptBtn.addEventListener('click', () => this.acceptChange());
		}
		
		if (rejectBtn) {
			rejectBtn.addEventListener('click', () => this.rejectChange());
		}
		
		// Fechar ao clicar fora
		this.overlay.addEventListener('click', (e) => {
			if (e.target === this.overlay) {
				this.hide();
			}
		});
		
		// ESC para fechar
		document.addEventListener('keydown', (e) => {
			if (e.key === 'Escape' && this.isVisible()) {
				this.hide();
			}
		});
	}
	
	/**
	 * Mostra diff entre original e modificado
	 * @param {string} original - Código original
	 * @param {string} modified - Código modificado
	 * @param {object} options - Opções adicionais
	 */
	showDiff(original, modified, options = {}) {
		if (!this.overlay) {
			console.error('Diff viewer not initialized');
			return;
		}
		
		// Calcula diferenças
		const diff = this.computeDiff(original, modified);
		this.currentDiff = {
			original,
			modified,
			diff,
			lineStart: options.lineStart || 1,
			...options
		};
		
		// Renderiza diff
		this.renderDiff(diff);
		
		// Callbacks
		this.onAccept = options.onAccept || null;
		this.onReject = options.onReject || null;
		
		// Mostra overlay
		this.show();
	}
	
	/**
	 * Computa diferenças linha por linha
	 * @param {string} original - Texto original
	 * @param {string} modified - Texto modificado
	 * @returns {Array} Array de diferenças
	 */
	computeDiff(original, modified) {
		const originalLines = original.split('\n');
		const modifiedLines = modified.split('\n');
		const diff = [];
		
		// Algoritmo simples de diff linha por linha
		const maxLen = Math.max(originalLines.length, modifiedLines.length);
		
		for (let i = 0; i < maxLen; i++) {
			const origLine = originalLines[i];
			const modLine = modifiedLines[i];
			
			if (origLine === undefined && modLine !== undefined) {
				// Linha adicionada
				diff.push({
					type: 'added',
					line: i + 1,
					content: modLine
				});
			} else if (origLine !== undefined && modLine === undefined) {
				// Linha removida
				diff.push({
					type: 'removed',
					line: i + 1,
					content: origLine
				});
			} else if (origLine !== modLine) {
				// Linha modificada (remove + adiciona)
				diff.push({
					type: 'removed',
					line: i + 1,
					content: origLine
				});
				diff.push({
					type: 'added',
					line: i + 1,
					content: modLine
				});
			} else {
				// Linha sem mudança (contexto)
				diff.push({
					type: 'unchanged',
					line: i + 1,
					content: origLine
				});
			}
		}
		
		return diff;
	}
	
	/**
	 * Renderiza diff no DOM
	 * @param {Array} diff - Array de diferenças
	 */
	renderDiff(diff) {
		const container = document.getElementById('diff-content');
		if (!container) return;
		
		container.innerHTML = '';
		
		// Agrupa linhas consecutivas
		let html = '<div class="diff-lines">';
		
		diff.forEach((item, index) => {
			const lineClass = `diff-line diff-line--${item.type}`;
			const lineNumber = item.line;
			const content = this.escapeHtml(item.content || '');
			
			// Ícones para cada tipo
			let icon = '';
			if (item.type === 'added') {
				icon = '<span class="diff-icon diff-icon--added">+</span>';
			} else if (item.type === 'removed') {
				icon = '<span class="diff-icon diff-icon--removed">-</span>';
			} else {
				icon = '<span class="diff-icon"> </span>';
			}
			
			html += `
				<div class="${lineClass}">
					${icon}
					<span class="diff-line-number">${lineNumber}</span>
					<span class="diff-line-content">${content}</span>
				</div>
			`;
		});
		
		html += '</div>';
		container.innerHTML = html;
	}
	
	/**
	 * Aceita as mudanças
	 */
	acceptChange() {
		if (this.onAccept && this.currentDiff) {
			this.onAccept(this.currentDiff.modified, this.currentDiff);
		}
		this.hide();
	}
	
	/**
	 * Rejeita as mudanças
	 */
	rejectChange() {
		if (this.onReject && this.currentDiff) {
			this.onReject(this.currentDiff);
		}
		this.hide();
	}
	
	/**
	 * Mostra o overlay
	 */
	show() {
		if (this.overlay) {
			this.overlay.style.display = 'flex';
			// Força reflow para animação
			setTimeout(() => {
				this.overlay.classList.add('diff-viewer-overlay--visible');
			}, 10);
		}
	}
	
	/**
	 * Esconde o overlay
	 */
	hide() {
		if (this.overlay) {
			this.overlay.classList.remove('diff-viewer-overlay--visible');
			setTimeout(() => {
				this.overlay.style.display = 'none';
			}, 300); // Tempo da animação CSS
		}
		
		this.currentDiff = null;
		this.onAccept = null;
		this.onReject = null;
	}
	
	/**
	 * Verifica se está visível
	 * @returns {boolean}
	 */
	isVisible() {
		return this.overlay && this.overlay.style.display !== 'none';
	}
	
	/**
	 * Escapa HTML para prevenir XSS
	 * @param {string} text - Texto a escapar
	 * @returns {string}
	 */
	escapeHtml(text) {
		const map = {
			'&': '&amp;',
			'<': '&lt;',
			'>': '&gt;',
			'"': '&quot;',
			"'": '&#039;'
		};
		return text.replace(/[&<>"']/g, m => map[m]);
	}
	
	/**
	 * Cria preview de diff inline (para usar no editor)
	 * @param {string} original - Código original
	 * @param {string} modified - Código modificado
	 * @param {number} lineStart - Linha inicial
	 * @returns {HTMLElement}
	 */
	createInlinePreview(original, modified, lineStart = 1) {
		const diff = this.computeDiff(original, modified);
		const container = document.createElement('div');
		container.className = 'diff-inline-preview';
		
		let html = '<div class="diff-preview-lines">';
		
		// Mostra apenas linhas com mudanças e contexto
		const changedLines = diff.filter(item => item.type !== 'unchanged');
		const contextRange = 2; // Linhas de contexto antes/depois
		
		changedLines.forEach(item => {
			const start = Math.max(0, item.line - contextRange - 1);
			const end = Math.min(diff.length, item.line + contextRange);
			
			for (let i = start; i < end; i++) {
				const line = diff[i];
				const lineClass = `diff-preview-line diff-preview-line--${line.type}`;
				const content = this.escapeHtml(line.content || '');
				
				html += `
					<div class="${lineClass}">
						<span class="diff-preview-number">${line.line}</span>
						<span class="diff-preview-content">${content}</span>
					</div>
				`;
			}
		});
		
		html += '</div>';
		container.innerHTML = html;
		
		return container;
	}
}

