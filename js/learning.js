/**
 * Learning System - Sistema de Aprendizado Interativo
 * Gerencia aulas, progresso, atividades e avaliações
 */

class LearningSystem {
	constructor(ide) {
		this.ide = ide;
		this.currentModule = null;
		this.currentLesson = null;
		this.progress = this.loadProgress();
		this.modules = [];
		this.isLearningMode = false;
		this.currentLanguage = null; // Rastrear idioma atual
		
		this.initializeModules();
		this.watchLanguageChanges();
	}

	/**
	 * Observar mudanças de idioma
	 */
	watchLanguageChanges() {
		// Verificar mudança de idioma a cada 1 segundo
		setInterval(() => {
			if (typeof i18n !== 'undefined') {
				const newLang = i18n.getLanguage();
				if (this.currentLanguage !== newLang) {
					console.log(`🌐 Idioma alterado: ${this.currentLanguage} → ${newLang}`);
					this.currentLanguage = newLang;
					this.reloadModules();
				}
			}
		}, 1000);
	}

	/**
	 * Recarregar módulos quando idioma mudar
	 */
	async reloadModules() {
		if (typeof lessonDiscovery !== 'undefined') {
			await lessonDiscovery.setLanguage(this.currentLanguage);
			this.modules = lessonDiscovery.getModules();
			
			// Se o painel de aprendizado estiver aberto, atualizar
			if (this.isLearningMode) {
				this.renderModuleList();
			}
		}
	}

	/**
	 * Estrutura dos módulos e aulas - carregado automaticamente
	 */
	async initializeModules() {
		// Detectar idioma inicial
		if (typeof i18n !== 'undefined') {
			this.currentLanguage = i18n.getLanguage();
		} else {
			this.currentLanguage = 'pt'; // padrão
		}
		
		// Aguardar inicialização do sistema de descoberta
		if (typeof lessonDiscovery !== 'undefined') {
			await lessonDiscovery.setLanguage(this.currentLanguage);
			this.modules = lessonDiscovery.getModules();
			
			if (this.modules.length > 0) {
				const langLabel = this.currentLanguage === 'en' ? '🇺🇸 English' : '🇧🇷 Português';
				console.log(`✅ ${this.modules.length} módulos carregados (${langLabel})`);
			} else {
				console.error('❌ Nenhum módulo encontrado no sistema');
			}
		} else {
			console.error('❌ Sistema de descoberta não disponível');
		}
	}

	/**
	 * Abrir modo de aprendizado
	 */
	openLearningMode() {
		if (this.isLearningMode) {
			this.closeLearningMode();
			return;
		}

		this.isLearningMode = true;
		this.createLearningPanel();
		this.renderModuleList();
	}

	/**
	 * Fechar modo de aprendizado
	 */
	closeLearningMode() {
		this.isLearningMode = false;
		const panel = document.getElementById('learning-panel');
		if (panel) {
			panel.remove();
		}
		
		// Restaurar layout
		const mainContent = document.querySelector('.main-content');
		if (mainContent) {
			mainContent.style.marginLeft = '0';
		}
	}

	/**
	 * Criar painel de aprendizado
	 */
	createLearningPanel() {
		const panel = document.createElement('div');
		panel.id = 'learning-panel';
		panel.className = 'learning-panel';
		panel.innerHTML = `
			<div class="learning-header">
				<h2><i data-lucide="graduation-cap"></i> Aprender</h2>
				<button class="btn-close-learning" title="Fechar">
					<i data-lucide="x"></i>
				</button>
			</div>
			
			<div class="learning-progress">
				<div class="progress-stats">
					<div class="stat-item">
						<span class="stat-label">Progresso Total</span>
						<span class="stat-value">${this.getTotalProgress()}%</span>
					</div>
					<div class="progress-bar">
						<div class="progress-fill" style="width: ${this.getTotalProgress()}%"></div>
					</div>
				</div>
			</div>
			
			<div class="learning-search">
				<input type="text" placeholder="🔍 Buscar aula..." id="learning-search-input">
			</div>
			
			<div class="learning-content" id="learning-content">
				<!-- Módulos e aulas serão renderizados aqui -->
			</div>
		`;

		document.body.appendChild(panel);
		lucide.createIcons();

		// Event listeners
		const closeBtn = panel.querySelector('.btn-close-learning');
		if (closeBtn) {
			closeBtn.addEventListener('click', () => {
				this.closeLearningMode();
			});
		}

		const searchInput = panel.querySelector('#learning-search-input');
		if (searchInput) {
			searchInput.addEventListener('input', (e) => {
				this.filterLessons(e.target.value);
			});
		}

		// Ajustar layout
		const mainContent = document.querySelector('.main-content');
		if (mainContent) {
			mainContent.style.marginLeft = '320px';
			mainContent.style.transition = 'margin-left 0.3s ease';
		}
	}

	/**
	 * Renderizar lista de módulos
	 */
	renderModuleList() {
		const container = document.getElementById('learning-content');
		container.innerHTML = '';

		this.modules.forEach(module => {
			const moduleProgress = this.getModuleProgress(module.id);
			
			const moduleElement = document.createElement('div');
			moduleElement.className = 'learning-module';
			moduleElement.innerHTML = `
				<div class="module-header" data-module-id="${module.id}">
					<div class="module-icon">
						<i data-lucide="${this.getModuleIcon(module.id)}"></i>
					</div>
					<div class="module-info">
						<h3 class="module-title">${module.name}</h3>
						<p class="module-description">${module.description}</p>
						<div class="module-progress">
							<div class="progress-bar-small">
								<div class="progress-fill" style="width: ${moduleProgress}%"></div>
							</div>
							<span class="progress-text">${moduleProgress}% • ${this.getCompletedLessons(module.id)}/${module.lessons} aulas</span>
						</div>
					</div>
					<div class="module-chevron">
						<i data-lucide="chevron-down"></i>
					</div>
				</div>
				<div class="module-lessons" id="module-${module.id}-lessons" style="display: none;">
					<!-- Aulas serão carregadas aqui -->
				</div>
			`;

			container.appendChild(moduleElement);

			// Event listener para expandir módulo
			const header = moduleElement.querySelector('.module-header');
			header.addEventListener('click', () => {
				this.toggleModule(module.id);
			});
		});

		lucide.createIcons();
	}

	/**
	 * Alternar expansão do módulo
	 */
	toggleModule(moduleId) {
		const lessonsContainer = document.getElementById(`module-${moduleId}-lessons`);
		if (!lessonsContainer) return;
		
		const moduleHeader = lessonsContainer.previousElementSibling;
		if (!moduleHeader) return;
		
		const chevron = moduleHeader.querySelector('.module-chevron i');
		
		if (lessonsContainer.style.display === 'none' || lessonsContainer.style.display === '') {
			// Expandir
			lessonsContainer.style.display = 'block';
			if (chevron) chevron.style.transform = 'rotate(180deg)';
			
			// Carregar aulas se ainda não foram carregadas
			if (lessonsContainer.children.length === 0) {
				this.loadModuleLessons(moduleId);
			}
		} else {
			// Recolher
			lessonsContainer.style.display = 'none';
			if (chevron) chevron.style.transform = 'rotate(0deg)';
		}
	}

	/**
	 * Carregar aulas do módulo
	 */
	async loadModuleLessons(moduleId) {
		const module = this.modules.find(m => m.id === moduleId);
		if (!module) return;

		const container = document.getElementById(`module-${moduleId}-lessons`);
		container.innerHTML = '<div class="loading">Carregando aulas...</div>';

		try {
			const lessons = await this.fetchModuleLessons(module);
			this.renderLessons(moduleId, lessons);
		} catch (error) {
			container.innerHTML = '<div class="error">Erro ao carregar aulas</div>';
			console.error(error);
		}
	}

	/**
	 * Buscar aulas do módulo - usa sistema de descoberta
	 */
	async fetchModuleLessons(module) {
		// Tentar usar sistema de descoberta
		if (typeof lessonDiscovery !== 'undefined' && lessonDiscovery.initialized) {
			const discoveredLessons = lessonDiscovery.getLessons(module.id);
			
			if (discoveredLessons && discoveredLessons.length > 0) {
				return discoveredLessons.map(lesson => ({
					id: lesson.id,
					number: lesson.number,
					moduleId: module.id,
					title: lesson.title,
					path: lesson.path,
					completed: this.isLessonCompleted(module.id, lesson.id)
				}));
			}
		}
		
		// Fallback: gerar lista genérica
		const lessons = [];
		for (let i = 1; i <= module.lessons; i++) {
			const lessonNum = i.toString().padStart(2, '0');
			lessons.push({
				id: i,
				number: lessonNum,
				moduleId: module.id,
				title: `Aula ${lessonNum}`,
				path: `${module.path}/aula-${lessonNum}.md`,
				completed: this.isLessonCompleted(module.id, i)
			});
		}

		return lessons;
	}

	/**
	 * Renderizar aulas
	 */
	renderLessons(moduleId, lessons) {
		const container = document.getElementById(`module-${moduleId}-lessons`);
		container.innerHTML = '';

		lessons.forEach(lesson => {
			const lessonElement = document.createElement('div');
			lessonElement.className = `lesson-item ${lesson.completed ? 'completed' : ''}`;
			
			// Usar título descoberto ou genérico
			const displayTitle = lesson.title || `Aula ${lesson.number}`;
			
			lessonElement.innerHTML = `
				<div class="lesson-icon">
					${lesson.completed ? '<i data-lucide="check-circle"></i>' : '<i data-lucide="circle"></i>'}
				</div>
				<div class="lesson-info">
					<span class="lesson-title">${displayTitle}</span>
					${lesson.completed ? '<span class="lesson-badge">Concluída</span>' : ''}
				</div>
			`;

			lessonElement.addEventListener('click', () => {
				this.openLesson(moduleId, lesson.id);
			});

			container.appendChild(lessonElement);
		});

		lucide.createIcons();
	}

	/**
	 * Abrir aula
	 */
	async openLesson(moduleId, lessonId) {
		const module = this.modules.find(m => m.id === moduleId);
		if (!module) return;

		// Criar modal da aula
		this.createLessonModal(module, lessonId);
		
		// Carregar conteúdo
		await this.loadLessonContent(module, lessonId);
	}

	/**
	 * Criar modal da aula
	 */
	createLessonModal(module, lessonId) {
		// Remover modal existente
		const existingModal = document.getElementById('lesson-modal');
		if (existingModal) {
			existingModal.remove();
		}

		const modal = document.createElement('div');
		modal.id = 'lesson-modal';
		modal.className = 'lesson-modal';
		modal.innerHTML = `
			<div class="lesson-modal-content">
				<div class="lesson-modal-header">
					<div class="lesson-modal-title">
						<i data-lucide="book-open"></i>
						<span>Módulo ${module.id} - Aula ${lessonId.toString().padStart(2, '0')}</span>
					</div>
					<div class="lesson-modal-actions">
						<button class="btn-lesson-prev" title="Aula Anterior">
							<i data-lucide="chevron-left"></i>
						</button>
						<button class="btn-lesson-next" title="Próxima Aula">
							<i data-lucide="chevron-right"></i>
						</button>
						<button class="btn-lesson-close" title="Fechar">
							<i data-lucide="x"></i>
						</button>
					</div>
				</div>
				
				<div class="lesson-modal-body">
					<div class="lesson-content-area" id="lesson-content-area">
						<div class="loading">Carregando aula...</div>
					</div>
				</div>
				
				<div class="lesson-modal-footer">
					<button class="btn-lesson-practice" id="btn-lesson-practice">
						<i data-lucide="code"></i>
						<span>Praticar no Editor</span>
					</button>
					<button class="btn-lesson-complete" id="btn-lesson-complete">
						<i data-lucide="check"></i>
						<span>Marcar como Concluída</span>
					</button>
				</div>
			</div>
		`;

		document.body.appendChild(modal);
		lucide.createIcons();

		// Event listeners
		modal.querySelector('.btn-lesson-close').addEventListener('click', () => {
			modal.remove();
		});

		modal.querySelector('.btn-lesson-prev').addEventListener('click', () => {
			this.navigateLesson(module.id, lessonId, -1);
		});

		modal.querySelector('.btn-lesson-next').addEventListener('click', () => {
			this.navigateLesson(module.id, lessonId, 1);
		});

		modal.querySelector('#btn-lesson-practice').addEventListener('click', () => {
			this.openLessonInEditor(module, lessonId);
		});

		modal.querySelector('#btn-lesson-complete').addEventListener('click', () => {
			this.markLessonComplete(module.id, lessonId);
		});

		this.currentModule = module.id;
		this.currentLesson = lessonId;
	}

	/**
	 * Carregar conteúdo da aula do arquivo markdown
	 */
	async loadLessonContent(module, lessonId) {
		const contentArea = document.getElementById('lesson-content-area');
		contentArea.innerHTML = '<div class="loading"><i data-lucide="loader"></i> Carregando conteúdo...</div>';
		lucide.createIcons();
		
		// Obter informações da aula
		const lessons = lessonDiscovery.getLessons(module.id);
		const lesson = lessons.find(l => l.id === lessonId);
		
		if (!lesson) {
			contentArea.innerHTML = `
				<div class="error-message">
					<i data-lucide="alert-circle"></i>
					<h3>Aula Não Encontrada</h3>
					<p>Não foi possível encontrar informações sobre esta aula.</p>
				</div>
			`;
			lucide.createIcons();
			return;
		}
		
		const filePath = lesson.path;
		
		try {
			// Tentar carregar o arquivo markdown
			const response = await fetch(filePath);
			
			if (!response.ok) {
				throw new Error('Arquivo não encontrado');
			}
			
			const markdown = await response.text();
			
			// Renderizar o markdown
			this.renderLessonMarkdown(markdown, module, lessonId);
			
		} catch (error) {
			console.warn('Não foi possível carregar o arquivo via HTTP, mostrando modo fallback:', error);
			
			// Modo Fallback: Mostrar informações e instruções
			const fullPath = window.location.href.replace('index.html', '').replace(/\/$/, '') + '/' + filePath;
			
			contentArea.innerHTML = `
				<div class="lesson-header">
					<h1>${lesson.title}</h1>
					<div class="lesson-metadata">
						<p><strong>Módulo:</strong> ${module.name}</p>
						<p><strong>Aula:</strong> ${lesson.number}</p>
					</div>
				</div>
				
				<div class="lesson-body">
					<div class="info-box" style="background: var(--bg-secondary); border-left: 4px solid var(--accent-info); padding: 20px; margin: 20px 0; border-radius: 8px;">
						<h3 style="color: var(--accent-info); margin-top: 0;">
							<i data-lucide="info"></i>
							Modo Sem Servidor
						</h3>
						<p>Você está usando o sistema sem servidor HTTP. Para visualizar o conteúdo completo desta aula:</p>
						
						<h4 style="margin-top: 20px;">📂 Abrir Arquivo Manualmente:</h4>
						<p style="font-family: var(--font-mono); background: var(--bg-tertiary); padding: 10px; border-radius: 4px; word-break: break-all;">
							${filePath}
						</p>
						
						<h4 style="margin-top: 20px;">💡 Ou Use um Servidor HTTP:</h4>
						<p>Para melhor experiência, inicie um servidor local:</p>
						<pre style="background: var(--bg-tertiary); padding: 15px; border-radius: 4px; overflow-x: auto;">
# Python
python -m http.server 8000

# Node.js
npx http-server -p 8000

# PHP
php -S localhost:8000</pre>
						<p>Depois acesse: <code>http://localhost:8000</code></p>
					</div>
					
					<h3 style="margin-top: 30px;">📝 Informações da Aula</h3>
					<ul>
						<li><strong>Arquivo:</strong> ${lesson.fileName}</li>
						<li><strong>Caminho:</strong> ${filePath}</li>
					</ul>
				</div>
				
				<div class="lesson-exercises">
					<h3><i data-lucide="clipboard-list"></i> Próximos Passos</h3>
					<div class="exercise-list">
						<div class="exercise-item">
							<div class="exercise-header">
								<span class="exercise-number">1</span>
								<h4>Abrir o arquivo da aula</h4>
							</div>
							<p class="exercise-description">Navegue até a pasta do projeto e abra o arquivo markdown no seu editor favorito.</p>
						</div>
						<div class="exercise-item">
							<div class="exercise-header">
								<span class="exercise-number">2</span>
								<h4>Estudar o conteúdo</h4>
							</div>
							<p class="exercise-description">Leia o material e pratique os exemplos apresentados.</p>
						</div>
						<div class="exercise-item">
							<div class="exercise-header">
								<span class="exercise-number">3</span>
								<h4>Marcar como concluída</h4>
							</div>
							<p class="exercise-description">Após terminar, volte aqui e marque a aula como concluída para acompanhar seu progresso.</p>
						</div>
					</div>
				</div>
			`;
			
			lucide.createIcons();
		}
	}
	
	/**
	 * Renderizar markdown da aula
	 */
	renderLessonMarkdown(markdown, module, lessonId) {
		const contentArea = document.getElementById('lesson-content-area');
		
		// Extrair seções do markdown
		const sections = this.parseMarkdownSections(markdown);
		
		// Debug: verificar o que foi extraído
		console.log('Seções extraídas:', {
			title: sections.title,
			hasMetadata: !!sections.metadata,
			hasObjectives: !!sections.objectives,
			contentLength: sections.content?.length || 0,
			hasExercises: !!sections.exercises
		});
		
		// Renderizar HTML
		let html = '';
		
		// Header
		html += `
			<div class="lesson-header">
				<h1>${sections.title || `Aula ${lessonId.toString().padStart(2, '0')}`}</h1>
				${sections.metadata ? `<div class="lesson-metadata">${marked.parse(sections.metadata)}</div>` : ''}
			</div>
		`;
		
		// Objetivos
		if (sections.objectives) {
			html += `
				<div class="lesson-objectives">
					<h3><i data-lucide="target"></i> Objetivos da Aula</h3>
					${marked.parse(sections.objectives)}
				</div>
			`;
		}
		
		// Conteúdo principal
		if (sections.content && sections.content.length > 0) {
			// Remover links de navegação (← Voltar, → Próxima Aula, 📚 Índice)
			let cleanContent = sections.content
				.replace(/\[←[^\]]*\]\([^\)]+\)/g, '') // Remove links ←
				.replace(/\[→[^\]]*\]\([^\)]+\)/g, '') // Remove links →
				.replace(/\[📚[^\]]*\]\([^\)]+\)/g, '') // Remove links 📚
				.replace(/←\s*\[Voltar[^\]]*\]/g, '') // Remove ← [Voltar...]
				.replace(/→\s*\[Próxima[^\]]*\]/g, '') // Remove → [Próxima...]
				.replace(/\|\s*\n/g, '\n') // Remove linhas com apenas |
				.replace(/---\s*$/g, ''); // Remove --- no final
			
			html += `
				<div class="lesson-body">
					${marked.parse(cleanContent)}
				</div>
			`;
		} else {
			// Fallback: renderizar TODO o markdown se não conseguiu extrair
			console.warn('Conteúdo não extraído corretamente, renderizando markdown completo');
			
			// Remover título, exercícios e links de navegação
			let fallbackContent = markdown
				.replace(/^#\s+.+$/m, '') // Remove título
				.replace(/## 🎯 Exercícios[\s\S]*$/, '') // Remove exercícios
				.replace(/## 💪 Prática[\s\S]*$/, '')
				.replace(/## ✏️ Atividades[\s\S]*$/, '')
				.replace(/## ✅ Resumo[\s\S]*$/, '')
				.replace(/\[←[^\]]*\]\([^\)]+\)/g, '') // Remove links ←
				.replace(/\[→[^\]]*\]\([^\)]+\)/g, '') // Remove links →
				.replace(/\[📚[^\]]*\]\([^\)]+\)/g, '') // Remove links 📚
				.replace(/←\s*\[Voltar[^\]]*\]/g, '') // Remove ← [Voltar...]
				.replace(/→\s*\[Próxima[^\]]*\]/g, ''); // Remove → [Próxima...]
			
			html += `
				<div class="lesson-body">
					${marked.parse(fallbackContent)}
				</div>
			`;
		}
		
		// Exercícios APENAS se existirem no arquivo
		if (sections.exercises) {
			html += `
				<div class="lesson-exercises">
					<h3><i data-lucide="clipboard-list"></i> Exercícios Práticos</h3>
					<div class="exercise-list">
						${marked.parse(sections.exercises)}
					</div>
				</div>
			`;
		}
		
		contentArea.innerHTML = html;
		
		// Reinicializar ícones e event listeners
		lucide.createIcons();
		this.setupExerciseButtons(module, lessonId);
	}
	
	/**
	 * Parser seções do markdown
	 */
	parseMarkdownSections(markdown) {
		const sections = {
			title: null,
			metadata: null,
			objectives: null,
			content: null,
			exercises: null
		};
		
		// Extrair título (primeira linha #)
		const titleMatch = markdown.match(/^#\s+(.+)$/m);
		if (titleMatch) {
			sections.title = titleMatch[1];
		}
		
		// Extrair metadados
		const metadataMatch = markdown.match(/## 📋 Metadados da Aula\s*\n([\s\S]*?)(?=\n---|\n##)/);
		if (metadataMatch) {
			sections.metadata = metadataMatch[1];
		}
		
		// Extrair objetivos (aceita várias variações)
		const objectivesMatch = markdown.match(/## 🎯 (?:Objetivos|Objetivos de Aprendizado|Objetivos da Aula)\s*\n([\s\S]*?)(?=\n---|\n##)/);
		if (objectivesMatch) {
			sections.objectives = objectivesMatch[1];
		}
		
		// Extrair conteúdo principal (tudo após objetivos até exercícios/resumo)
		// Pega tudo depois do último --- até encontrar seção de exercícios
		const contentStartMatch = markdown.match(/---\s*\n([\s\S]*?)(?=## (?:🎯 Exercícios|💪 Prática|✏️ Atividades|✅ Resumo)|$)/);
		if (contentStartMatch) {
			// Pegar o conteúdo, mas remover a parte de metadados e objetivos se ainda estiver lá
			let content = contentStartMatch[1];
			
			// Se ainda tem metadados no conteúdo, remover
			content = content.replace(/## 📋 Metadados da Aula[\s\S]*?(?=\n---|\n##)/, '');
			content = content.replace(/## 🎯 (?:Objetivos|Objetivos de Aprendizado)[\s\S]*?(?=\n---|\n##)/, '');
			
			// Remover múltiplos --- seguidos
			content = content.replace(/---\s*\n---/g, '---');
			
			sections.content = content.trim();
		}
		
		// Se não encontrou conteúdo ainda, tentar pegar tudo após objetivos
		if (!sections.content || sections.content.length < 50) {
			const fallbackMatch = markdown.match(/## 🎯 (?:Objetivos|Objetivos de Aprendizado)[\s\S]*?\n---\s*\n([\s\S]*?)(?=## (?:🎯 Exercícios|💪|✏️|✅)|$)/);
			if (fallbackMatch) {
				sections.content = fallbackMatch[1].trim();
			}
		}
		
		// Extrair exercícios
		const exercisesMatch = markdown.match(/## (?:🎯 Exercícios|💪 Prática|✏️ Atividades|📝 Exercícios).*?\n([\s\S]*?)(?=## ✅|$)/);
		if (exercisesMatch) {
			sections.exercises = exercisesMatch[1];
		}
		
		return sections;
	}

	/**
	 * Configurar botões de exercício
	 */
	setupExerciseButtons(module, lessonId) {
		const exerciseButtons = document.querySelectorAll('.btn-start-exercise');
		
		exerciseButtons.forEach((button, idx) => {
			button.addEventListener('click', () => {
				this.startExercise(module, lessonId, idx);
			});
		});
	}

	/**
	 * Iniciar exercício
	 */
	startExercise(module, lessonId, exerciseIdx) {
		// Fechar modal
		const modal = document.getElementById('lesson-modal');
		if (modal) {
			modal.style.display = 'none';
		}

		// Obter exercício
		const exercises = this.getExercisesForLesson(module.id, lessonId);
		const exercise = exercises[exerciseIdx];

		// Criar template específico do exercício
		const template = this.getExerciseTemplate(module.id, lessonId, exerciseIdx, exercise);
		
		// Abrir no editor
		this.ide.createNewTab(`exercicio-${module.id}-${lessonId}-${exerciseIdx + 1}.txt`, template);
		
		// Mostrar mensagem
		this.ide.showToast(`Exercício ${exerciseIdx + 1} iniciado! Complete o código.`, 'info');
	}

	/**
	 * Obter template do exercício
	 */
	getExerciseTemplate(moduleId, lessonId, exerciseIdx, exercise) {
		return `// ==========================================
// Módulo ${moduleId} - Aula ${lessonId}
// Exercício ${exerciseIdx + 1}: ${exercise.title}
// Dificuldade: ${exercise.difficulty.toUpperCase()}
// ==========================================
// 
// ${exercise.description}
//
// Instruções:
// 1. Complete o código abaixo
// 2. Teste com F5 (Executar)
// 3. Verifique se funciona corretamente
//
// ==========================================

prontera,150,150,4	script	Exercicio${exerciseIdx + 1}	4_M_BARMUND	{
	mes "[Exercício ${exerciseIdx + 1}]";
	mes "Complete este NPC!";
	
	// TODO: Adicione seu código aqui
	
	close;
}
`;
	}

	/**
	 * Navegar entre aulas
	 */
	navigateLesson(moduleId, currentLessonId, direction) {
		const module = this.modules.find(m => m.id === moduleId);
		if (!module) return;

		let newLessonId = currentLessonId + direction;

		// Se passou do limite, ir para próximo módulo
		if (newLessonId > module.lessons) {
			if (moduleId < this.modules.length) {
				this.openLesson(moduleId + 1, 1);
			}
			return;
		}

		// Se voltou além do início, ir para módulo anterior
		if (newLessonId < 1) {
			if (moduleId > 1) {
				const prevModule = this.modules.find(m => m.id === moduleId - 1);
				this.openLesson(moduleId - 1, prevModule.lessons);
			}
			return;
		}

		this.openLesson(moduleId, newLessonId);
	}

	/**
	 * Abrir aula no editor
	 */
	openLessonInEditor(module, lessonId) {
		const modal = document.getElementById('lesson-modal');
		if (modal) {
			modal.style.display = 'none';
		}

		// Criar nova aba com template da aula
		const template = this.getLessonTemplate(module.id, lessonId);
		this.ide.createNewTab(`aula-${module.id}-${lessonId}.txt`, template);
		
		// Mostrar mensagem
		this.ide.showToast('Editor aberto! Complete os exercícios e teste seu código.', 'success');
	}

	/**
	 * Obter template da aula
	 */
	getLessonTemplate(moduleId, lessonId) {
		return `// ==========================================
// Módulo ${moduleId} - Aula ${lessonId}
// ==========================================
// 
// Instruções:
// 1. Complete os exercícios abaixo
// 2. Teste seu código no interpretador
// 3. Marque a aula como concluída quando terminar
//
// ==========================================

prontera,150,150,4	script	ExercicioAula	4_M_BARMUND	{
	mes "[Exercício]";
	mes "Complete este NPC!";
	close;
}
`;
	}

	/**
	 * Marcar aula como concluída
	 */
	markLessonComplete(moduleId, lessonId) {
		if (!this.progress[moduleId]) {
			this.progress[moduleId] = {};
		}

		this.progress[moduleId][lessonId] = {
			completed: true,
			completedAt: Date.now(),
			score: 100
		};

		this.saveProgress();
		this.renderModuleList();
		
		// Atualizar modal
		const modal = document.getElementById('lesson-modal');
		if (modal) {
			modal.remove();
		}

		// Mostrar parabéns
		this.showCompletionMessage(moduleId, lessonId);
	}

	/**
	 * Mostrar mensagem de conclusão
	 */
	showCompletionMessage(moduleId, lessonId) {
		const module = this.modules.find(m => m.id === moduleId);
		
		Swal.fire({
			icon: 'success',
			title: 'Aula Concluída!',
			html: `
				<p>Parabéns! Você completou:</p>
				<strong>Módulo ${moduleId} - Aula ${lessonId}</strong>
				<p>${module.name}</p>
			`,
			confirmButtonText: 'Próxima Aula',
			showCancelButton: true,
			cancelButtonText: 'Voltar'
		}).then((result) => {
			if (result.isConfirmed) {
				this.navigateLesson(moduleId, lessonId, 1);
			}
		});
	}

	// ==========================================
	// PROGRESS SYSTEM
	// ==========================================

	loadProgress() {
		const saved = localStorage.getItem('rathena-learning-progress');
		return saved ? JSON.parse(saved) : {};
	}

	saveProgress() {
		localStorage.setItem('rathena-learning-progress', JSON.stringify(this.progress));
	}

	getTotalProgress() {
		const totalLessons = this.modules.reduce((sum, m) => sum + m.lessons, 0);
		const completedLessons = Object.values(this.progress).reduce((sum, module) => {
			return sum + Object.values(module).filter(l => l.completed).length;
		}, 0);

		return Math.round((completedLessons / totalLessons) * 100);
	}

	getModuleProgress(moduleId) {
		const module = this.modules.find(m => m.id === moduleId);
		if (!module || !this.progress[moduleId]) return 0;

		const completed = Object.values(this.progress[moduleId]).filter(l => l.completed).length;
		return Math.round((completed / module.lessons) * 100);
	}

	getCompletedLessons(moduleId) {
		if (!this.progress[moduleId]) return 0;
		return Object.values(this.progress[moduleId]).filter(l => l.completed).length;
	}

	isLessonCompleted(moduleId, lessonId) {
		return this.progress[moduleId]?.[lessonId]?.completed || false;
	}

	isLessonUnlocked(moduleId, lessonId) {
		// TODAS as aulas estão desbloqueadas
		return true;
	}

	isModuleUnlocked(moduleId) {
		// TODOS os módulos estão desbloqueados
		return true;
	}

	showLockedMessage(moduleId) {
		const prevModule = this.modules.find(m => m.id === moduleId - 1);
		
		Swal.fire({
			icon: 'warning',
			title: 'Módulo Bloqueado',
			text: `Complete o Módulo ${prevModule.id} (${prevModule.name}) para desbloquear este módulo.`
		});
	}

	showLockedLessonMessage() {
		Swal.fire({
			icon: 'info',
			title: 'Aula Bloqueada',
			text: 'Complete a aula anterior para desbloquear esta aula.'
		});
	}

	// ==========================================
	// HELPERS
	// ==========================================

	getModuleIcon(moduleId) {
		const icons = [
			'book-open',        // 1. Fundamentos
			'message-square',   // 2. Diálogos
			'git-branch',       // 3. Lógica e Estruturas
			'code',             // 4. Funções
			'package',          // 5. Sistema de Itens
			'clock',            // 6. Eventos e Timers
			'compass',          // 7. Sistema de Quests
			'swords',           // 8. Monstros e Combat
			'map',              // 9. Navegação e Mapas
			'layers',           // 10. Instâncias
			'settings'          // 11. Sistemas Avançados
		];
		return icons[moduleId - 1] || 'book';
	}

	getModuleDifficulty(moduleId) {
		if (moduleId <= 3) return 'Iniciante';
		if (moduleId <= 6) return 'Intermediário';
		if (moduleId <= 9) return 'Avançado';
		return 'Especialista';
	}

	getLessonTitle(moduleId, lessonId) {
		// Títulos genéricos - na prática, você extrairia do arquivo markdown
		return `Conceitos e Prática`;
	}

	filterLessons(query) {
		// Implementar filtro de aulas
		// TODO: filtrar por nome, descrição, etc.
	}
}

