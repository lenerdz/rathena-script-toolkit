/**
 * Sistema de Aulas - Modo Fallback (SEM SERVIDOR)
 * Dados estáticos pré-mapeados para funcionar com file://
 * Suporta múltiplos idiomas (PT e EN)
 */

// Mapeamento completo de módulos e aulas - PORTUGUÊS
const STATIC_MODULES_DATA_PT = {
	modules: [
			{
					"id": 1,
					"folderName": "modulo-01-fundamentos",
					"name": "Fundamentos & Primeiro NPC",
					"path": "aulas/modulo-01-fundamentos",
					"description": "Bem-vindo ao primeiro módulo do curso! Aqui você aprenderá os fundamentos essenciais do rAthena e criará seus primeiros NPCs funcionais. Este módulo é projetado para iniciantes absolutos - não assumimos nenhum conhecimento prévio de programação ou scripting.",
					"lessons": [
							{
									"id": 1,
									"number": "01",
									"fileName": "aula-01-introducao.md",
									"title": "Introdução ao rAthena e Ragnarok Online"
							},
							{
									"id": 2,
									"number": "02",
									"fileName": "aula-02-instalacao.md",
									"title": "Instalação e Configuração do Ambiente"
							},
							{
									"id": 3,
									"number": "03",
									"fileName": "aula-03-estrutura-arquivos.md",
									"title": "Estrutura de Arquivos e Carregamento de Scripts"
							},
							{
									"id": 4,
									"number": "04",
									"fileName": "aula-04-ferramentas.md",
									"title": "Ferramentas de Desenvolvimento e Debugging"
							},
							{
									"id": 5,
									"number": "05",
									"fileName": "aula-05-anatomia-script.md",
									"title": "Anatomia de um Script - Sintaxe Top-Level"
							},
							{
									"id": 6,
									"number": "06",
									"fileName": "aula-06-primeiro-npc.md",
									"title": "Primeiro NPC - Projeto Diálogo Simples"
							},
							{
									"id": 7,
									"number": "07",
									"fileName": "aula-07-sintaxe-runtime.md",
									"title": "Sintaxe Runtime e Comandos Básicos"
							},
							{
									"id": 8,
									"number": "08",
									"fileName": "aula-08-sprites-localizacao.md",
									"title": "Sprites, Localização e Orientação"
							},
							{
									"id": 9,
									"number": "09",
									"fileName": "aula-09-variaveis.md",
									"title": "Variáveis - Tipos e Escopos"
							},
							{
									"id": 10,
									"number": "10",
									"fileName": "aula-10-variaveis-builtin.md",
									"title": "Variáveis Built-in do Sistema"
							},
							{
									"id": 11,
									"number": "11",
									"fileName": "aula-11-debug.md",
									"title": "Debug e Boas Práticas de Scripting"
							},
							{
									"id": 12,
									"number": "12",
									"fileName": "aula-12-projeto-final.md",
									"title": "PROJETO FINAL - NPC Healer Profissional Completo"
							}
					]
			},
			{
					"id": 2,
					"folderName": "modulo-02-dialogos",
					"name": "Diálogos e Interação",
					"path": "aulas/modulo-02-dialogos",
					"description": "Este módulo foca em dominar o sistema de diálogos e interação com players, criando experiências imersivas e profissionais.",
					"lessons": [
							{
									"id": 1,
									"number": "01",
									"fileName": "aula-01-mes-next-close.md",
									"title": "Sistema de Diálogos - mes, next, close"
							},
							{
									"id": 2,
									"number": "02",
									"fileName": "aula-02-menu-select.md",
									"title": "Sistema de Menu - menu e select"
							},
							{
									"id": 3,
									"number": "03",
									"fileName": "aula-03-input-prompt.md",
									"title": "Input do Usuário - input e prompt"
							},
							{
									"id": 4,
									"number": "04",
									"fileName": "aula-04-emotion-cutin.md",
									"title": "Emotion e Cutin - Expressões Visuais nos Diálogos"
							},
							{
									"id": 5,
									"number": "05",
									"fileName": "aula-05-efeitos-especiais.md",
									"title": "Efeitos Especiais em Diálogos"
							},
							{
									"id": 6,
									"number": "06",
									"fileName": "aula-06-viewpoint.md",
									"title": "Viewpoint - Marcadores no Minimapa"
							},
							{
									"id": 7,
									"number": "07",
									"fileName": "aula-07-guia-interativo.md",
									"title": "Sistema de Guia Interativo - Projeto Integrador"
							},
							{
									"id": 8,
									"number": "08",
									"fileName": "aula-08-npctalk-chatmes.md",
									"title": "NPC Talk e Chat Messages - Comunicação Diversificada"
							},
							{
									"id": 9,
									"number": "09",
									"fileName": "aula-09-dialogos-ramificados.md",
									"title": "Diálogos Ramificados e Estados de Quest"
							},
							{
									"id": 10,
									"number": "10",
									"fileName": "aula-10-reputacao-dialogos.md",
									"title": "Sistema de Reputação em Diálogos"
							},
							{
									"id": 11,
									"number": "11",
									"fileName": "aula-11-dialogos-dinamicos.md",
									"title": "Diálogos Dinâmicos por Contexto"
							},
							{
									"id": 12,
									"number": "12",
									"fileName": "aula-12-personalidade-npcs.md",
									"title": "Personalidade de NPCs - Criando Personagens Memoráveis"
							},
							{
									"id": 13,
									"number": "13",
									"fileName": "aula-13-projeto-mercador.md",
									"title": "PROJETO - Sistema de Mercador Completo"
							},
							{
									"id": 14,
									"number": "14",
									"fileName": "aula-14-projeto-quest-dialog.md",
									"title": "PROJETO - Sistema de Quest Dialog Avançado"
							},
							{
									"id": 15,
									"number": "15",
									"fileName": "aula-15-projeto-final.md",
									"title": "PROJETO FINAL - NPC Oráculo Místico Completo"
							}
					]
			},
			{
					"id": 3,
					"folderName": "modulo-03-logica",
					"name": "Lógica e Controle de Fluxo",
					"path": "aulas/modulo-03-logica",
					"description": "Dominar estruturas de controle, loops e lógica avançada para criar scripts eficientes e poderosos.",
					"lessons": [
							{
									"id": 1,
									"number": "01",
									"fileName": "aula-01-if-else-basico.md",
									"title": "if/else Básico - Fundamentos de Condicionais"
							},
							{
									"id": 2,
									"number": "02",
									"fileName": "aula-02-if-else-aninhado.md",
									"title": "if/else Aninhado - Condicionais Complexos"
							},
							{
									"id": 3,
									"number": "03",
									"fileName": "aula-03-switch-case.md",
									"title": "switch/case - Múltiplas Opções Organizadas"
							},
							{
									"id": 4,
									"number": "04",
									"fileName": "aula-04-operador-ternario.md",
									"title": "Operador Ternário - Condicionais Compactos"
							},
							{
									"id": 5,
									"number": "05",
									"fileName": "aula-05-logica-booleana.md",
									"title": "Lógica Booleana - AND, OR, NOT"
							},
							{
									"id": 6,
									"number": "06",
									"fileName": "aula-06-while-loops.md",
									"title": "while e do-while Loops - Repetição Controlada"
							},
							{
									"id": 7,
									"number": "07",
									"fileName": "aula-07-for-loop.md",
									"title": "for Loop - Iteração com Contador"
							},
							{
									"id": 8,
									"number": "08",
									"fileName": "aula-08-break-continue.md",
									"title": "break e continue - Controle de Loops"
							},
							{
									"id": 9,
									"number": "09",
									"fileName": "aula-09-loops-aninhados.md",
									"title": "Loops Aninhados - Estruturas Multidimensionais"
							},
							{
									"id": 10,
									"number": "10",
									"fileName": "aula-10-otimizacao-loops.md",
									"title": "Otimização de Loops - Performance e Boas Práticas"
							},
							{
									"id": 11,
									"number": "11",
									"fileName": "aula-11-labels-goto.md",
									"title": "Labels e goto - Controle de Fluxo Direto"
							},
							{
									"id": 12,
									"number": "12",
									"fileName": "aula-12-callsub.md",
									"title": "callsub - Subrotinas e Reutilização de Código"
							},
							{
									"id": 13,
									"number": "13",
									"fileName": "aula-13-callfunc.md",
									"title": "callfunc - Funções Globais Reutilizáveis"
							},
							{
									"id": 14,
									"number": "14",
									"fileName": "aula-14-escopo-variaveis.md",
									"title": "Escopo de Variáveis - Gestão Avançada"
							},
							{
									"id": 15,
									"number": "15",
									"fileName": "aula-15-recursao.md",
									"title": "Recursão (Funções Recursivas)"
							},
							{
									"id": 16,
									"number": "16",
									"fileName": "aula-16-arrays-avancados.md",
									"title": "Arrays Avançados - Estruturas de Dados"
							},
							{
									"id": 17,
									"number": "17",
									"fileName": "aula-17-tratamento-erros.md",
									"title": "Tratamento de Erros e Validações"
							},
							{
									"id": 18,
									"number": "18",
									"fileName": "aula-18-strings-avancadas.md",
									"title": "Strings Avançadas - Manipulação de Texto"
							},
							{
									"id": 19,
									"number": "19",
									"fileName": "aula-19-debugging-testes.md",
									"title": "Debugging e Testes - Encontrar e Corrigir Bugs"
							},
							{
									"id": 20,
									"number": "20",
									"fileName": "aula-20-projeto-final.md",
									"title": "Projeto Final - Sistema de Caça ao Tesouro"
							}
					]
			},
			{
					"id": 4,
					"folderName": "modulo-04-funcoes",
					"name": "Funções e Comandos do Sistema",
					"path": "aulas/modulo-04-funcoes",
					"description": "",
					"lessons": [
							{
									"id": 1,
									"number": "01",
									"fileName": "aula-01-funcoes-local-global.md",
									"title": "Funções Locais vs Globais - Arquitetura de Código"
							},
							{
									"id": 2,
									"number": "02",
									"fileName": "aula-02-parametros-retorno.md",
									"title": "Parâmetros e Retorno Avançados - Comunicação Entre Funções"
							},
							{
									"id": 3,
									"number": "03",
									"fileName": "aula-03-recursao.md",
									"title": "Recursão - Funções que Chamam a Si Mesmas"
							},
							{
									"id": 4,
									"number": "04",
									"fileName": "aula-04-funcoes-ordem-superior.md",
									"title": "Funções de Ordem Superior - Callbacks e Estratégias"
							},
							{
									"id": 5,
									"number": "05",
									"fileName": "aula-05-biblioteca-funcoes.md",
									"title": "Biblioteca de Funções Úteis - Construindo Seu Arsenal"
							},
							{
									"id": 6,
									"number": "06",
									"fileName": "aula-06-gettime-timestamps.md",
									"title": "gettime e Timestamps - Manipulando Tempo"
							},
							{
									"id": 7,
									"number": "07",
									"fileName": "aula-07-eventos-temporais.md",
									"title": "Eventos Temporais Avançados - Sistemas Automáticos"
							},
							{
									"id": 8,
									"number": "08",
									"fileName": "aula-08-cooldowns-timers.md",
									"title": "Cooldowns e Timers - Controle de Tempo Preciso"
							},
							{
									"id": 9,
									"number": "09",
									"fileName": "aula-09-calendario.md",
									"title": "Sistema de Calendário - Organização Temporal Completa"
							},
							{
									"id": 10,
									"number": "10",
									"fileName": "aula-10-rand-probabilidades.md",
									"title": "rand() e Probabilidades - Aleatoriedade Controlada"
							},
							{
									"id": 11,
									"number": "11",
									"fileName": "aula-11-string-functions.md",
									"title": "Funções de String Avançadas - Manipulação de Texto"
							},
							{
									"id": 12,
									"number": "12",
									"fileName": "aula-12-array-functions.md",
									"title": "Funções de Array Avançadas - Manipulação de Listas"
							},
							{
									"id": 13,
									"number": "13",
									"fileName": "aula-13-matematica.md",
									"title": "Matemática e Cálculos - Operações Numéricas Avançadas"
							},
							{
									"id": 14,
									"number": "14",
									"fileName": "aula-14-validacao.md",
									"title": "Validação e Sanitização - Segurança e Qualidade de Dados"
							},
							{
									"id": 15,
									"number": "15",
									"fileName": "aula-15-error-handling.md",
									"title": "Tratamento de Erros - Robustez e Confiabilidade"
							},
							{
									"id": 16,
									"number": "16",
									"fileName": "aula-16-debug-testes.md",
									"title": "Debug e Testes - Encontrar e Corrigir Bugs"
							},
							{
									"id": 17,
									"number": "17",
									"fileName": "aula-17-performance.md",
									"title": "Performance e Otimização - Código Rápido e Eficiente"
							},
							{
									"id": 18,
									"number": "18",
									"fileName": "aula-18-patterns.md",
									"title": "Patterns e Best Practices - Código Profissional"
							},
							{
									"id": 19,
									"number": "19",
									"fileName": "aula-19-refactoring.md",
									"title": "Refatoração - Melhorar Código Existente"
							},
							{
									"id": 20,
									"number": "20",
									"fileName": "aula-20-projeto-final.md",
									"title": "Projeto Final - Sistema de Economia Completo"
							}
					]
			},
			{
					"id": 5,
					"folderName": "modulo-05-itens",
					"name": "Sistema de Itens e Inventário",
					"path": "aulas/modulo-05-itens",
					"description": "Dominar manipulação de itens, inventário, crafting e economia de jogo.\r",
					"lessons": [
							{
									"id": 1,
									"number": "01",
									"fileName": "aula-01-fundamentos-itens.md",
									"title": "Fundamentos do Sistema de Itens"
							},
							{
									"id": 2,
									"number": "02",
									"fileName": "aula-02-getitem-delitem.md",
									"title": "getitem e delitem Avançado"
							},
							{
									"id": 3,
									"number": "03",
									"fileName": "aula-03-checkweight.md",
									"title": "checkweight e Gerenciamento de Peso"
							},
							{
									"id": 4,
									"number": "04",
									"fileName": "aula-04-getinventorylist.md",
									"title": "getinventorylist - Análise de Inventário"
							},
							{
									"id": 5,
									"number": "05",
									"fileName": "aula-05-equipamentos.md",
									"title": "Equipamentos e Slots"
							},
							{
									"id": 6,
									"number": "06",
									"fileName": "aula-06-refino.md",
									"title": "Refino e Upgrade de Equipamentos"
							},
							{
									"id": 7,
									"number": "07",
									"fileName": "aula-07-consumiveis.md",
									"title": "Consumíveis e Efeitos de Itens"
							},
							{
									"id": 8,
									"number": "08",
									"fileName": "aula-08-loot.md",
									"title": "Sistemas de Loot e Drop Tables"
							},
							{
									"id": 9,
									"number": "09",
									"fileName": "aula-09-crafting.md",
									"title": "Sistema de Crafting Avançado"
							},
							{
									"id": 10,
									"number": "10",
									"fileName": "aula-10-armazenamento.md",
									"title": "Sistemas de Armazenamento"
							},
							{
									"id": 11,
									"number": "11",
									"fileName": "aula-11-shops.md",
									"title": "Shops e Sistemas de Comércio"
							},
							{
									"id": 12,
									"number": "12",
									"fileName": "aula-12-encantamento.md",
									"title": "Encantamento e Sistema de Upgrade"
							},
							{
									"id": 13,
									"number": "13",
									"fileName": "aula-13-random-options.md",
									"title": "Random Options (Opções Aleatórias)"
							},
							{
									"id": 14,
									"number": "14",
									"fileName": "aula-14-item-bindings.md",
									"title": "Item Bindings (Itens Vinculados)"
							},
							{
									"id": 15,
									"number": "15",
									"fileName": "aula-15-combos.md",
									"title": "Combos de Itens"
							},
							{
									"id": 16,
									"number": "16",
									"fileName": "aula-16-item-scripts.md",
									"title": "Item Scripts Customizados"
							},
							{
									"id": 17,
									"number": "17",
									"fileName": "aula-17-trade-systems.md",
									"title": "Sistemas de Troca e Vending"
							},
							{
									"id": 18,
									"number": "18",
									"fileName": "aula-18-rental.md",
									"title": "Sistema de Rental (Aluguel de Itens)"
							},
							{
									"id": 19,
									"number": "19",
									"fileName": "aula-19-producao.md",
									"title": "Produção e Manufatura"
							},
							{
									"id": 20,
									"number": "20",
									"fileName": "aula-20-projeto-final.md",
									"title": "Projeto Final - Sistema de Economia Completo"
							}
					]
			},
			{
					"id": 6,
					"folderName": "modulo-06-eventos",
					"name": "Sistema de Eventos",
					"path": "aulas/modulo-06-eventos",
					"description": "Criar eventos automáticos, timers e sistemas de automação complexos.",
					"lessons": [
							{
									"id": 1,
									"number": "01",
									"fileName": "aula-01-oninit.md",
									"title": "OnInit - Inicialização Automática de Sistemas"
							},
							{
									"id": 2,
									"number": "02",
									"fileName": "aula-02-onclock.md",
									"title": "OnClock - Eventos Baseados em Tempo Real"
							},
							{
									"id": 3,
									"number": "03",
									"fileName": "aula-03-onpcloginevent.md",
									"title": "OnPCLoginEvent - Eventos de Login"
							},
							{
									"id": 4,
									"number": "04",
									"fileName": "aula-04-onpcdie.md",
									"title": "OnPCDieEvent - Eventos de Morte"
							},
							{
									"id": 5,
									"number": "05",
									"fileName": "aula-05-onpcloadmap.md",
									"title": "OnPCLoadMapEvent - Eventos de Troca de Mapa"
							},
							{
									"id": 6,
									"number": "06",
									"fileName": "aula-06-onnpckill.md",
									"title": "OnNPCKillEvent - Eventos de Kill de Monstros"
							},
							{
									"id": 7,
									"number": "07",
									"fileName": "aula-07-labels-custom.md",
									"title": "Labels Customizados e doevent"
							},
							{
									"id": 8,
									"number": "08",
									"fileName": "aula-08-addtimer.md",
									"title": "addtimer - Timers Individuais"
							},
							{
									"id": 9,
									"number": "09",
									"fileName": "aula-09-addtimer-avancado.md",
									"title": "addtimer Avançado - Técnicas Complexas"
							},
							{
									"id": 10,
									"number": "10",
									"fileName": "aula-10-initnpctimer.md",
									"title": "initnpctimer - Timers de NPC"
							},
							{
									"id": 11,
									"number": "11",
									"fileName": "aula-11-npctimer-management.md",
									"title": "NPC Timer Management Avançado"
							},
							{
									"id": 12,
									"number": "12",
									"fileName": "aula-12-cooldown.md",
									"title": "Sistemas de Cooldown"
							},
							{
									"id": 13,
									"number": "13",
									"fileName": "aula-13-doevent.md",
									"title": "doevent e donpcevent - Comunicação Entre NPCs"
							},
							{
									"id": 14,
									"number": "14",
									"fileName": "aula-14-announce.md",
									"title": "announce e mapannounce - Sistema de Anúncios"
							},
							{
									"id": 15,
									"number": "15",
									"fileName": "aula-15-global-vars.md",
									"title": "Variáveis Globais em Eventos"
							},
							{
									"id": 16,
									"number": "16",
									"fileName": "aula-16-sync.md",
									"title": "Event Synchronization - Sincronização Avançada"
							},
							{
									"id": 17,
									"number": "17",
									"fileName": "aula-17-projeto-auto-events.md",
									"title": "Projeto - Sistema de Auto-Events Completo"
							},
							{
									"id": 18,
									"number": "18",
									"fileName": "aula-18-projeto-boss-schedule.md",
									"title": "Projeto - Boss Spawn Schedule Avançado"
							},
							{
									"id": 19,
									"number": "19",
									"fileName": "aula-19-projeto-best-practices.md",
									"title": "Best Practices - Código Profissional"
							},
							{
									"id": 20,
									"number": "20",
									"fileName": "aula-20-projeto-final.md",
									"title": "Projeto Final - Event Manager Completo"
							}
					]
			},
			{
					"id": 7,
					"folderName": "modulo-07-quests",
					"name": "Sistema de Quests",
					"path": "aulas/modulo-07-quests",
					"description": "Dominar o sistema de quests do rAthena, desde quests simples até chains complexas com múltiplas etapas e recompensas.\r",
					"lessons": [
							{
									"id": 1,
									"number": "01",
									"fileName": "aula-01-introducao-quests.md",
									"title": "Introdução ao Sistema de Quests"
							},
							{
									"id": 2,
									"number": "02",
									"fileName": "aula-02-variaveis-quest.md",
									"title": "Variáveis de Quest - Fundamentos de Tracking"
							},
							{
									"id": 3,
									"number": "03",
									"fileName": "aula-03-quest-log.md",
									"title": "Quest Log - Sistema Oficial do Cliente"
							},
							{
									"id": 4,
									"number": "04",
									"fileName": "aula-04-questinfo.md",
									"title": "questinfo - Indicadores Visuais nos NPCs"
							},
							{
									"id": 5,
									"number": "05",
									"fileName": "aula-05-checkquest.md",
									"title": "checkquest Avançado - Domínio Completo"
							},
							{
									"id": 6,
									"number": "06",
									"fileName": "aula-06-erase-change.md",
									"title": "erasequest e changequest - Gestão do Ciclo de Vida"
							},
							{
									"id": 7,
									"number": "07",
									"fileName": "aula-07-objectives.md",
									"title": "Quest Objectives - Objetivos Múltiplos e Complexos"
							},
							{
									"id": 8,
									"number": "08",
									"fileName": "aula-08-hunting.md",
									"title": "Hunting Quests Avançadas - Tracking de Mobs"
							},
							{
									"id": 9,
									"number": "09",
									"fileName": "aula-09-time-limit.md",
									"title": "Time Limit Quests - Temporizadores e Cooldowns"
							},
							{
									"id": 10,
									"number": "10",
									"fileName": "aula-10-rewards.md",
									"title": "Reward Systems - Sistemas de Recompensa Avançados"
							},
							{
									"id": 11,
									"number": "11",
									"fileName": "aula-11-requirements.md",
									"title": "Quest Requirements - Sistema de Requisitos"
							},
							{
									"id": 12,
									"number": "12",
									"fileName": "aula-12-quest-chains.md",
									"title": "Quest Chains - Cadeias de Quests Narrativas"
							},
							{
									"id": 13,
									"number": "13",
									"fileName": "aula-13-party-quests.md",
									"title": "Party Quests - Sistemas Colaborativos"
							},
							{
									"id": 14,
									"number": "14",
									"fileName": "aula-14-repeatable.md",
									"title": "Repeatable Quests - Sistemas de Repetição e Replay Value"
							},
							{
									"id": 15,
									"number": "15",
									"fileName": "aula-15-quest-db.md",
									"title": "Quest Database - Configuração no Servidor"
							},
							{
									"id": 16,
									"number": "16",
									"fileName": "aula-16-notifications.md",
									"title": "Quest Notifications - Sistemas de Feedback Visual"
							},
							{
									"id": 17,
									"number": "17",
									"fileName": "aula-17-gui.md",
									"title": "Quest GUI - Interfaces e Menus Avançados"
							},
							{
									"id": 18,
									"number": "18",
									"fileName": "aula-18-testing.md",
									"title": "Testing e Debug - Testando Sistemas de Quest"
							},
							{
									"id": 19,
									"number": "19",
									"fileName": "aula-19-optimization.md",
									"title": "Quest Optimization - Otimização e Performance"
							},
							{
									"id": 20,
									"number": "20",
									"fileName": "aula-20-achievements.md",
									"title": "Achievements - Sistema de Conquistas e Títulos"
							},
							{
									"id": 21,
									"number": "21",
									"fileName": "aula-21-best-practices.md",
									"title": "Best Practices - Melhores Práticas de Quest Systems"
							},
							{
									"id": 22,
									"number": "22",
									"fileName": "aula-22-projeto-final.md",
									"title": "Projeto Final - Quest Hub System Completo"
							}
					]
			},
			{
					"id": 8,
					"folderName": "modulo-08-monstros",
					"name": "Sistema de Monstros e Combat",
					"path": "aulas/modulo-08-monstros",
					"description": "Spawn, controle e manipulação avançada de monstros e sistemas de combate.",
					"lessons": [
							{
									"id": 1,
									"number": "01",
									"fileName": "aula-01-monster.md",
									"title": "monster - Spawn Básico de Monstros"
							},
							{
									"id": 2,
									"number": "02",
									"fileName": "aula-02-areamonster.md",
									"title": "areamonster - Spawn em Área Retangular"
							},
							{
									"id": 3,
									"number": "03",
									"fileName": "aula-03-spawn-aleatorio.md",
									"title": "Spawn Aleatório e Padrões Dinâmicos"
							},
							{
									"id": 4,
									"number": "04",
									"fileName": "aula-04-spawn-tempo.md",
									"title": "Spawn por Tempo e mobcount"
							},
							{
									"id": 5,
									"number": "05",
									"fileName": "aula-05-killmonster.md",
									"title": "killmonster - Limpeza Controlada de Monstros"
							},
							{
									"id": 6,
									"number": "06",
									"fileName": "aula-06-onmymobdead.md",
									"title": "OnMyMobDead - Event Labels e Tracking"
							},
							{
									"id": 7,
									"number": "07",
									"fileName": "aula-07-boss-spawn.md",
									"title": "Boss Spawn - Sistemas Avançados de Boss"
							},
							{
									"id": 8,
									"number": "08",
									"fileName": "aula-08-mvp.md",
									"title": "MVP Mechanics - Bosses Lendários"
							},
							{
									"id": 9,
									"number": "09",
									"fileName": "aula-09-boss-announcements.md",
									"title": "Boss Announcements - Comunicação Épica"
							},
							{
									"id": 10,
									"number": "10",
									"fileName": "aula-10-multi-boss.md",
									"title": "Multi-Boss Systems - Gerenciamento de Múltiplos Bosses"
							},
							{
									"id": 11,
									"number": "11",
									"fileName": "aula-11-boss-ranking.md",
									"title": "Boss Ranking - Leaderboards e Sistemas Competitivos"
							},
							{
									"id": 12,
									"number": "12",
									"fileName": "aula-12-addmonsterdrop.md",
									"title": "addmonsterdrop - Drops Customizados"
							},
							{
									"id": 13,
									"number": "13",
									"fileName": "aula-13-delmonsterdrop.md",
									"title": "delmonsterdrop - Gerenciamento de Drop Tables"
							},
							{
									"id": 14,
									"number": "14",
									"fileName": "aula-14-mob-idleevent.md",
									"title": "mob_idleevent - Comportamento de Mobs Parados"
							},
							{
									"id": 15,
									"number": "15",
									"fileName": "aula-15-areamobuseskill.md",
									"title": "areamobuseskill - Forçar Skills em Área"
							},
							{
									"id": 16,
									"number": "16",
									"fileName": "aula-16-drop-advanced.md",
									"title": "Drops Avançados - Loot Tables Inteligentes"
							},
							{
									"id": 17,
									"number": "17",
									"fileName": "aula-17-spawn-patterns.md",
									"title": "Spawn Patterns - Padrões Geométricos e Táticos"
							},
							{
									"id": 18,
									"number": "18",
									"fileName": "aula-18-projeto-boss-system.md",
									"title": "PROJETO - Boss System Completo"
							},
							{
									"id": 19,
									"number": "19",
									"fileName": "aula-19-projeto-wave-defense.md",
									"title": "PROJETO - Wave Defense System"
							},
							{
									"id": 20,
									"number": "20",
									"fileName": "aula-20-projeto-final.md",
									"title": "PROJETO FINAL - Dungeon Boss Rush Completo"
							}
					]
			},
			{
					"id": 9,
					"folderName": "modulo-09-navegacao",
					"name": "Navegação, Warps e Mapas",
					"path": "aulas/modulo-09-navegacao",
					"description": "Sistemas de teleporte, warps, mapflags e manipulação de mapas.",
					"lessons": [
							{
									"id": 1,
									"number": "01",
									"fileName": "aula-01-introducao.md",
									"title": "Introdução ao Sistema de Navegação"
							},
							{
									"id": 2,
									"number": "02",
									"fileName": "aula-02-warper-menu.md",
									"title": "Warpers com Menu"
							},
							{
									"id": 3,
									"number": "03",
									"fileName": "aula-03-taxa-teleporte.md",
									"title": "Taxa de Teleporte e Restrições"
							},
							{
									"id": 4,
									"number": "04",
									"fileName": "aula-04-warp-portals.md",
									"title": "Warp NPCs e Portais"
							},
							{
									"id": 5,
									"number": "05",
									"fileName": "aula-05-savepoint.md",
									"title": "Savepoint e Sistema de Retorno"
							},
							{
									"id": 6,
									"number": "06",
									"fileName": "aula-06-navegacao-avancada.md",
									"title": "Comandos de Navegação Avançados"
							},
							{
									"id": 7,
									"number": "07",
									"fileName": "aula-07-mapflags.md",
									"title": "Mapflags - Controlando Comportamento de Mapas"
							},
							{
									"id": 8,
									"number": "08",
									"fileName": "aula-08-getmapxy.md",
									"title": "getmapxy - Detecção de Posição e Proximidade"
							},
							{
									"id": 9,
									"number": "09",
									"fileName": "aula-09-navegacao-verificacoes.md",
									"title": "Navegação com Verificações e Requisitos"
							},
							{
									"id": 10,
									"number": "10",
									"fileName": "aula-10-cooldown.md",
									"title": "Cooldown de Teleporte"
							},
							{
									"id": 11,
									"number": "11",
									"fileName": "aula-11-waypoints.md",
									"title": "Sistema de Waypoints"
							},
							{
									"id": 12,
									"number": "12",
									"fileName": "aula-12-navegacao-quest.md",
									"title": "Navegação por Quest"
							},
							{
									"id": 13,
									"number": "13",
									"fileName": "aula-13-fog-of-war.md",
									"title": "Sistema de Mapa Fog of War"
							},
							{
									"id": 14,
									"number": "14",
									"fileName": "aula-14-fast-travel.md",
									"title": "Sistema de Fast Travel Completo"
							},
							{
									"id": 15,
									"number": "15",
									"fileName": "aula-15-navegacao-vip.md",
									"title": "Navegação VIP Avançada"
							},
							{
									"id": 16,
									"number": "16",
									"fileName": "aula-16-projeto-taxi.md",
									"title": "PROJETO - Sistema de Taxi"
							},
							{
									"id": 17,
									"number": "17",
									"fileName": "aula-17-projeto-warp-network.md",
									"title": "PROJETO - Warp Network (Rede de Portais)"
							},
							{
									"id": 18,
									"number": "18",
									"fileName": "aula-18-projeto-final.md",
									"title": "PROJETO FINAL - Sistema Completo de Navegação"
							}
					]
			},
			{
					"id": 10,
					"folderName": "modulo-10-instancias",
					"name": "Instâncias e Dungeons",
					"path": "aulas/modulo-10-instancias",
					"description": "",
					"lessons": [
							{
									"id": 1,
									"number": "01",
									"fileName": "aula-01-introducao-instancias.md",
									"title": "Introdução às Instâncias"
							},
							{
									"id": 2,
									"number": "02",
									"fileName": "aula-02-primeira-instancia.md",
									"title": "Criar Primeira Instância"
							},
							{
									"id": 3,
									"number": "03",
									"fileName": "aula-03-party-instances.md",
									"title": "Party Instances (Instâncias de Grupo)"
							},
							{
									"id": 4,
									"number": "04",
									"fileName": "aula-04-solo-instances.md",
									"title": "Solo Instances Avançadas"
							},
							{
									"id": 5,
									"number": "05",
									"fileName": "aula-05-instance-variables.md",
									"title": "Variáveis de Instância"
							},
							{
									"id": 6,
									"number": "06",
									"fileName": "aula-06-timers-limitacoes.md",
									"title": "Timers e Limitações de Instâncias"
							},
							{
									"id": 7,
									"number": "07",
									"fileName": "aula-07-instance-npcs.md",
									"title": "Instance NPCs e Mapas"
							},
							{
									"id": 8,
									"number": "08",
									"fileName": "aula-08-checkpoints.md",
									"title": "Sistema de Checkpoints e Progresso"
							},
							{
									"id": 9,
									"number": "09",
									"fileName": "aula-09-sistema-waves.md",
									"title": "Sistema de Waves (Ondas de Monstros)"
							},
							{
									"id": 10,
									"number": "10",
									"fileName": "aula-10-boss-spawn.md",
									"title": "Boss Spawn Dinâmico e Mecânicas"
							},
							{
									"id": 11,
									"number": "11",
									"fileName": "aula-11-recompensas.md",
									"title": "Sistema de Recompensas Progressivas"
							},
							{
									"id": 12,
									"number": "12",
									"fileName": "aula-12-ranking.md",
									"title": "Sistema de Ranking e Clear Time"
							},
							{
									"id": 13,
									"number": "13",
									"fileName": "aula-13-difficulty-scaling.md",
									"title": "Difficulty Scaling (Escalação de Dificuldade)"
							},
							{
									"id": 14,
									"number": "14",
									"fileName": "aula-14-multi-floor.md",
									"title": "Multi-Floor Dungeons (Dungeons com Múltiplos Andares)"
							},
							{
									"id": 15,
									"number": "15",
									"fileName": "aula-15-projeto-solo-dungeon.md",
									"title": "PROJETO - Solo Dungeon Completa"
							},
							{
									"id": 16,
									"number": "16",
									"fileName": "aula-16-projeto-party-dungeon.md",
									"title": "PROJETO - Party Dungeon"
							},
							{
									"id": 17,
									"number": "17",
									"fileName": "aula-17-projeto-guild-instance.md",
									"title": "PROJETO - Guild Instance"
							},
							{
									"id": 18,
									"number": "18",
									"fileName": "aula-18-projeto-raid-boss.md",
									"title": "PROJETO - Raid Boss Instance"
							},
							{
									"id": 19,
									"number": "19",
									"fileName": "aula-19-projeto-tower.md",
									"title": "PROJETO - Tower Challenge (Desafio Infinito)"
							},
							{
									"id": 20,
									"number": "20",
									"fileName": "aula-20-projeto-final.md",
									"title": "PROJETO FINAL - Instance Manager System"
							}
					]
			},
			{
					"id": 11,
					"folderName": "modulo-11-sistemas-avancados",
					"name": "Sistemas Avançados",
					"path": "aulas/modulo-11-sistemas-avancados",
					"description": "",
					"lessons": [
							{
									"id": 1,
									"number": "01",
									"fileName": "aula-01-guild-storage.md",
									"title": "Guild Storage Avançado - Gestão Completa"
							},
							{
									"id": 2,
									"number": "02",
									"fileName": "aula-02-guild-skills.md",
									"title": "Guild Skills e Buffs de Guild"
							},
							{
									"id": 3,
									"number": "03",
									"fileName": "aula-03-guild-emblem-woe.md",
									"title": "Guild Emblem e War of Emperium (WoE)"
							},
							{
									"id": 4,
									"number": "04",
									"fileName": "aula-04-gvg-systems.md",
									"title": "Guild vs Guild Systems (GvG Avançado)"
							},
							{
									"id": 5,
									"number": "05",
									"fileName": "aula-05-guild-ranking.md",
									"title": "Guild Ranking e Sistema de Reputação"
							},
							{
									"id": 6,
									"number": "06",
									"fileName": "aula-06-guild-manager.md",
									"title": "Guild Manager System (Projeto Completo)"
							},
							{
									"id": 7,
									"number": "07",
									"fileName": "aula-07-bg-basico.md",
									"title": "Battleground Básico (Sistema BG)"
							},
							{
									"id": 8,
									"number": "08",
									"fileName": "aula-08-bg-teams.md",
									"title": "BG Teams e Balanceamento"
							},
							{
									"id": 9,
									"number": "09",
									"fileName": "aula-09-bg-objetivos.md",
									"title": "BG Objetivos e Modos de Jogo"
							},
							{
									"id": 10,
									"number": "10",
									"fileName": "aula-10-bg-recompensas.md",
									"title": "BG Recompensas e Sistema de Badges"
							},
							{
									"id": 11,
									"number": "11",
									"fileName": "aula-11-sql-queries.md",
									"title": "SQL Queries Avançadas"
							},
							{
									"id": 12,
									"number": "12",
									"fileName": "aula-12-custom-logs.md",
									"title": "Custom Logs e Tracking System"
							},
							{
									"id": 13,
									"number": "13",
									"fileName": "aula-13-rankings-dinamicos.md",
									"title": "Rankings Dinâmicos e Leaderboards"
							},
							{
									"id": 14,
									"number": "14",
									"fileName": "aula-14-web-integration.md",
									"title": "Web Integration e API"
							},
							{
									"id": 15,
									"number": "15",
									"fileName": "aula-15-pet-system.md",
									"title": "Pet System Completo"
							},
							{
									"id": 16,
									"number": "16",
									"fileName": "aula-16-homunculus.md",
									"title": "Homunculus System e AI"
							},
							{
									"id": 17,
									"number": "17",
									"fileName": "aula-17-mercenary.md",
									"title": "Mercenary System"
							},
							{
									"id": 18,
									"number": "18",
									"fileName": "aula-18-evolution.md",
									"title": "Evolution Systems (Pet/Hom/Merc)"
							},
							{
									"id": 19,
									"number": "19",
									"fileName": "aula-19-achievement-system.md",
									"title": "Achievement System"
							},
							{
									"id": 20,
									"number": "20",
									"fileName": "aula-20-titulos-badges.md",
									"title": "Títulos e Badges"
							},
							{
									"id": 21,
									"number": "21",
									"fileName": "aula-21-progression.md",
									"title": "Progression Tracking"
							},
							{
									"id": 22,
									"number": "22",
									"fileName": "aula-22-achievement-rewards.md",
									"title": "Achievement Rewards e Shop"
							},
							{
									"id": 23,
									"number": "23",
									"fileName": "aula-23-custom-commands.md",
									"title": "Custom Commands e @commands"
							},
							{
									"id": 24,
									"number": "24",
									"fileName": "aula-24-optimization.md",
									"title": "Script Optimization"
							},
							{
									"id": 25,
									"number": "25",
									"fileName": "aula-25-security.md",
									"title": "Security Best Practices"
							},
							{
									"id": 26,
									"number": "26",
									"fileName": "aula-26-multi-language.md",
									"title": "Multi-language Support"
							},
							{
									"id": 27,
									"number": "27",
									"fileName": "aula-27-projeto-guild.md",
									"title": "PROJETO - Sistema de Guild Completo"
							},
							{
									"id": 28,
									"number": "28",
									"fileName": "aula-28-projeto-bg.md",
									"title": "PROJETO - Battleground Arena Completa"
							},
							{
									"id": 29,
									"number": "29",
									"fileName": "aula-29-projeto-achievements.md",
									"title": "PROJETO - Achievement Tracker System"
							},
							{
									"id": 30,
									"number": "30",
									"fileName": "aula-30-projeto-final.md",
									"title": "PROJETO FINAL - Server Management Dashboard"
							}
					]
			}
	]
};

const STATIC_MODULES_DATA_EN = {
	modules: [
			{
					"id": 1,
					"folderName": "module-01-fundamentals",
					"name": "Fundamentals & First NPC",
					"path": "aulas_eng/module-01-fundamentals",
					"description": "Welcome to the first module of the course! Here you'll learn the essential fundamentals of rAthena and create your first functional NPCs. This module is designed for absolute beginners - we assume no prior knowledge of programming or scripting.",
					"lessons": [
							{
									"id": 1,
									"number": "01",
									"fileName": "lesson-01-introduction.md",
									"title": "Introduction to rAthena and Ragnarok Online"
							},
							{
									"id": 2,
									"number": "02",
									"fileName": "lesson-02-installation.md",
									"title": "Environment Installation and Configuration"
							},
							{
									"id": 3,
									"number": "03",
									"fileName": "lesson-03-file-structure.md",
									"title": "File Structure and Script Loading"
							},
							{
									"id": 4,
									"number": "04",
									"fileName": "lesson-04-tools.md",
									"title": "Development Tools and Debugging"
							},
							{
									"id": 5,
									"number": "05",
									"fileName": "lesson-05-script-anatomy.md",
									"title": "Anatomy of a Script - Top-Level Syntax"
							},
							{
									"id": 6,
									"number": "06",
									"fileName": "lesson-06-first-npc.md",
									"title": "First NPC - Simple Dialog Project"
							},
							{
									"id": 7,
									"number": "07",
									"fileName": "lesson-07-syntax-runtime.md",
									"title": "Runtime Syntax and Basic Commands"
							},
							{
									"id": 8,
									"number": "08",
									"fileName": "lesson-08-sprites-location.md",
									"title": "Sprites, Location and Orientation"
							},
							{
									"id": 9,
									"number": "09",
									"fileName": "lesson-09-variables.md",
									"title": "Variables - Types and Scopes"
							},
							{
									"id": 10,
									"number": "10",
									"fileName": "lesson-10-builtin-variables.md",
									"title": "System Built-in Variables"
							},
							{
									"id": 11,
									"number": "11",
									"fileName": "lesson-11-debug.md",
									"title": "Debug and Scripting Best Practices"
							},
							{
									"id": 12,
									"number": "12",
									"fileName": "lesson-12-final-project.md",
									"title": "FINAL PROJECT - Complete Professional Healer NPC"
							}
					]
			},
			{
					"id": 2,
					"folderName": "module-02-dialogs",
					"name": "Dialogs and Interaction",
					"path": "aulas_eng/module-02-dialogs",
					"description": "This module focuses on mastering the dialog and player interaction system, creating immersive and professional experiences.",
					"lessons": [
							{
									"id": 1,
									"number": "01",
									"fileName": "lesson-01-mes-next-close.md",
									"title": "Dialog System - mes, next, close"
							},
							{
									"id": 2,
									"number": "02",
									"fileName": "lesson-02-menu-select.md",
									"title": "Menu System - menu and select"
							},
							{
									"id": 3,
									"number": "03",
									"fileName": "lesson-03-input-prompt.md",
									"title": "User Input - input and prompt"
							},
							{
									"id": 4,
									"number": "04",
									"fileName": "lesson-04-emotion-cutin.md",
									"title": "Emotion and Cutin - Visual Expressions in Dialogs"
							},
							{
									"id": 5,
									"number": "05",
									"fileName": "lesson-05-special-effects.md",
									"title": "Special Effects in Dialogs"
							},
							{
									"id": 6,
									"number": "06",
									"fileName": "lesson-06-viewpoint.md",
									"title": "Viewpoint - Minimap Markers"
							},
							{
									"id": 7,
									"number": "07",
									"fileName": "lesson-07-interactive-guide.md",
									"title": "Interactive Guide System - Integrating Project"
							},
							{
									"id": 8,
									"number": "08",
									"fileName": "lesson-08-npctalk-chatmes.md",
									"title": "NPC Talk and Chat Messages - Diversified Communication"
							},
							{
									"id": 9,
									"number": "09",
									"fileName": "lesson-09-branching-dialogs.md",
									"title": "Branching Dialogs and Quest States"
							},
							{
									"id": 10,
									"number": "10",
									"fileName": "lesson-10-reputation-dialogs.md",
									"title": "Reputation System in Dialogs"
							},
							{
									"id": 11,
									"number": "11",
									"fileName": "lesson-11-dynamic-dialogs.md",
									"title": "Dynamic Dialogs by Context"
							},
							{
									"id": 12,
									"number": "12",
									"fileName": "lesson-12-npc-personality.md",
									"title": "NPC Personality - Creating Memorable Characters"
							},
							{
									"id": 13,
									"number": "13",
									"fileName": "lesson-13-merchant-project.md",
									"title": "PROJECT - Complete Merchant System"
							},
							{
									"id": 14,
									"number": "14",
									"fileName": "lesson-14-advanced-quest-project.md",
									"title": "PROJECT - Advanced Quest Dialog System"
							},
							{
									"id": 15,
									"number": "15",
									"fileName": "lesson-15-final-project.md",
									"title": "FINAL PROJECT - Complete Mystic Oracle NPC"
							}
					]
			},
			{
					"id": 3,
					"folderName": "module-03-logic",
					"name": "Logic and Flow Control",
					"path": "aulas_eng/module-03-logic",
					"description": "Master control structures, loops and advanced logic to create efficient and powerful scripts.",
					"lessons": [
							{
									"id": 1,
									"number": "01",
									"fileName": "lesson-01-basic-if-else.md",
									"title": "Basic if/else - Conditional Fundamentals"
							},
							{
									"id": 2,
									"number": "02",
									"fileName": "lesson-02-nested-if-else.md",
									"title": "Nested if/else - Complex Conditionals"
							},
							{
									"id": 3,
									"number": "03",
									"fileName": "lesson-03-switch-case.md",
									"title": "switch/case - Organized Multiple Options"
							},
							{
									"id": 4,
									"number": "04",
									"fileName": "lesson-04-ternary-operator.md",
									"title": "Ternary Operator - Compact Conditionals"
							},
							{
									"id": 5,
									"number": "05",
									"fileName": "lesson-05-boolean-logic.md",
									"title": "Boolean Logic - AND, OR, NOT"
							},
							{
									"id": 6,
									"number": "06",
									"fileName": "lesson-06-while-loops.md",
									"title": "while and do-while Loops - Controlled Repetition"
							},
							{
									"id": 7,
									"number": "07",
									"fileName": "lesson-07-for-loop.md",
									"title": "for Loop - Iteration with Counter"
							},
							{
									"id": 8,
									"number": "08",
									"fileName": "lesson-08-break-continue.md",
									"title": "break and continue - Loop Control"
							},
							{
									"id": 9,
									"number": "09",
									"fileName": "lesson-09-nested-loops.md",
									"title": "Nested Loops - Multidimensional Structures"
							},
							{
									"id": 10,
									"number": "10",
									"fileName": "lesson-10-loop-optimization.md",
									"title": "Loop Optimization - Performance and Best Practices"
							},
							{
									"id": 11,
									"number": "11",
									"fileName": "lesson-11-labels-goto.md",
									"title": "Labels and goto - Direct Flow Control"
							},
							{
									"id": 12,
									"number": "12",
									"fileName": "lesson-12-callsub.md",
									"title": "callsub - Subroutines and Code Reusability"
							},
							{
									"id": 13,
									"number": "13",
									"fileName": "lesson-13-callfunc.md",
									"title": "callfunc - Reusable Global Functions"
							},
							{
									"id": 14,
									"number": "14",
									"fileName": "lesson-14-variable-scope.md",
									"title": "Variable Scope - Advanced Management"
							},
							{
									"id": 15,
									"number": "15",
									"fileName": "lesson-15-recursion.md",
									"title": "Recursion (Recursive Functions)"
							},
							{
									"id": 16,
									"number": "16",
									"fileName": "lesson-16-advanced-arrays.md",
									"title": "Advanced Arrays - Data Structures"
							},
							{
									"id": 17,
									"number": "17",
									"fileName": "lesson-17-error-handling.md",
									"title": "Error Handling and Validations"
							},
							{
									"id": 18,
									"number": "18",
									"fileName": "lesson-18-advanced-strings.md",
									"title": "Advanced Strings - Text Manipulation"
							},
							{
									"id": 19,
									"number": "19",
									"fileName": "lesson-19-debugging-testing.md",
									"title": "Debugging and Testing - Finding and Fixing Bugs"
							},
							{
									"id": 20,
									"number": "20",
									"fileName": "lesson-20-final-project.md",
									"title": "Final Project - Treasure Hunt System"
							}
					]
			},
			{
					"id": 4,
					"folderName": "module-04-functions",
					"name": "Functions and System Commands",
					"path": "aulas_eng/module-04-functions",
					"description": "",
					"lessons": [
							{
									"id": 1,
									"number": "01",
									"fileName": "lesson-01-local-global-functions.md",
									"title": "Local vs Global Functions - Code Architecture"
							},
							{
									"id": 2,
									"number": "02",
									"fileName": "lesson-02-parameters-return.md",
									"title": "Advanced Parameters and Return - Communication Between Functions"
							},
							{
									"id": 3,
									"number": "03",
									"fileName": "lesson-03-recursion.md",
									"title": "Recursion - Functions That Call Themselves"
							},
							{
									"id": 4,
									"number": "04",
									"fileName": "lesson-04-higher-order-functions.md",
									"title": "Higher-Order Functions - Callbacks and Strategies"
							},
							{
									"id": 5,
									"number": "05",
									"fileName": "lesson-05-function-library.md",
									"title": "Useful Function Library - Building Your Arsenal"
							},
							{
									"id": 6,
									"number": "06",
									"fileName": "lesson-06-gettime-timestamps.md",
									"title": "gettime and Timestamps - Manipulating Time"
							},
							{
									"id": 7,
									"number": "07",
									"fileName": "lesson-07-temporal-events.md",
									"title": "Advanced Temporal Events - Automatic Systems"
							},
							{
									"id": 8,
									"number": "08",
									"fileName": "lesson-08-cooldowns-timers.md",
									"title": "Cooldowns and Timers - Precise Time Control"
							},
							{
									"id": 9,
									"number": "09",
									"fileName": "lesson-09-calendar.md",
									"title": "Calendar System - Complete Temporal Organization"
							},
							{
									"id": 10,
									"number": "10",
									"fileName": "lesson-10-rand-probabilities.md",
									"title": "rand() and Probabilities - Controlled Randomness"
							},
							{
									"id": 11,
									"number": "11",
									"fileName": "lesson-11-string-functions.md",
									"title": "Advanced String Functions - Text Manipulation"
							},
							{
									"id": 12,
									"number": "12",
									"fileName": "lesson-12-array-functions.md",
									"title": "Advanced Array Functions - List Manipulation"
							},
							{
									"id": 13,
									"number": "13",
									"fileName": "lesson-13-mathematics.md",
									"title": "Mathematics and Calculations - Advanced Numerical Operations"
							},
							{
									"id": 14,
									"number": "14",
									"fileName": "lesson-14-validation.md",
									"title": "Validation and Sanitization - Data Security and Quality"
							},
							{
									"id": 15,
									"number": "15",
									"fileName": "lesson-15-error-handling.md",
									"title": "Error Handling - Robustness and Reliability"
							},
							{
									"id": 16,
									"number": "16",
									"fileName": "lesson-16-debug-testing.md",
									"title": "Debug and Testing - Finding and Fixing Bugs"
							},
							{
									"id": 17,
									"number": "17",
									"fileName": "lesson-17-performance.md",
									"title": "Performance and Optimization - Fast and Efficient Code"
							},
							{
									"id": 18,
									"number": "18",
									"fileName": "lesson-18-patterns.md",
									"title": "Patterns and Best Practices - Professional Code"
							},
							{
									"id": 19,
									"number": "19",
									"fileName": "lesson-19-refactoring.md",
									"title": "Refactoring - Improving Existing Code"
							},
							{
									"id": 20,
									"number": "20",
									"fileName": "lesson-20-final-project.md",
									"title": "Final Project - Complete Economy System"
							}
					]
			},
			{
					"id": 5,
					"folderName": "module-05-items",
					"name": "Item and Inventory System",
					"path": "aulas_eng/module-05-items",
					"description": "Master item manipulation, inventory, crafting, and game economy.\r",
					"lessons": [
							{
									"id": 1,
									"number": "01",
									"fileName": "lesson-01-item-fundamentals.md",
									"title": "Item System Fundamentals"
							},
							{
									"id": 2,
									"number": "02",
									"fileName": "lesson-02-getitem-delitem.md",
									"title": "Advanced getitem and delitem"
							},
							{
									"id": 3,
									"number": "03",
									"fileName": "lesson-03-checkweight.md",
									"title": "checkweight and Weight Management"
							},
							{
									"id": 4,
									"number": "04",
									"fileName": "lesson-04-getinventorylist.md",
									"title": "getinventorylist - Inventory Analysis"
							},
							{
									"id": 5,
									"number": "05",
									"fileName": "lesson-05-equipment.md",
									"title": "Equipment and Slots"
							},
							{
									"id": 6,
									"number": "06",
									"fileName": "lesson-06-refine.md",
									"title": "Equipment Refine and Upgrade"
							},
							{
									"id": 7,
									"number": "07",
									"fileName": "lesson-07-consumables.md",
									"title": "Consumables and Item Effects"
							},
							{
									"id": 8,
									"number": "08",
									"fileName": "lesson-08-loot.md",
									"title": "Loot Systems and Drop Tables"
							},
							{
									"id": 9,
									"number": "09",
									"fileName": "lesson-09-crafting.md",
									"title": "Advanced Crafting System"
							},
							{
									"id": 10,
									"number": "10",
									"fileName": "lesson-10-storage.md",
									"title": "Storage Systems"
							},
							{
									"id": 11,
									"number": "11",
									"fileName": "lesson-11-shops.md",
									"title": "Shops and Commerce Systems"
							},
							{
									"id": 12,
									"number": "12",
									"fileName": "lesson-12-enchantment.md",
									"title": "Enchantment and Upgrade System"
							},
							{
									"id": 13,
									"number": "13",
									"fileName": "lesson-13-random-options.md",
									"title": "Random Options"
							},
							{
									"id": 14,
									"number": "14",
									"fileName": "lesson-14-item-bindings.md",
									"title": "Item Bindings (Bound Items)"
							},
							{
									"id": 15,
									"number": "15",
									"fileName": "lesson-15-combos.md",
									"title": "Item Combos"
							},
							{
									"id": 16,
									"number": "16",
									"fileName": "lesson-16-item-scripts.md",
									"title": "Custom Item Scripts"
							},
							{
									"id": 17,
									"number": "17",
									"fileName": "lesson-17-trade-systems.md",
									"title": "Trading and Vending Systems"
							},
							{
									"id": 18,
									"number": "18",
									"fileName": "lesson-18-rental.md",
									"title": "Rental System (Item Rental)"
							},
							{
									"id": 19,
									"number": "19",
									"fileName": "lesson-19-producao.md",
									"title": "Production and Manufacturing"
							},
							{
									"id": 20,
									"number": "20",
									"fileName": "lesson-20-projeto-final.md",
									"title": "Final Project - Complete Economy System"
							}
					]
			},
			{
					"id": 6,
					"folderName": "module-06-events",
					"name": "Event System",
					"path": "aulas_eng/module-06-events",
					"description": "Create automatic events, timers, and complex automation systems.\r",
					"lessons": [
							{
									"id": 1,
									"number": "01",
									"fileName": "lesson-01-oninit.md",
									"title": "OnInit - Automatic System Initialization"
							},
							{
									"id": 2,
									"number": "02",
									"fileName": "lesson-02-onclock.md",
									"title": "OnClock - Real-Time Based Events"
							},
							{
									"id": 3,
									"number": "03",
									"fileName": "lesson-03-onpcloginevent.md",
									"title": "OnPCLoginEvent - Login Events"
							},
							{
									"id": 4,
									"number": "04",
									"fileName": "lesson-04-onpcdie.md",
									"title": "OnPCDieEvent - Death Events"
							},
							{
									"id": 5,
									"number": "05",
									"fileName": "lesson-05-onpcloadmap.md",
									"title": "OnPCLoadMapEvent - Map Change Events"
							},
							{
									"id": 6,
									"number": "06",
									"fileName": "lesson-06-onnpckill.md",
									"title": "OnNPCKillEvent - Monster Kill Events"
							},
							{
									"id": 7,
									"number": "07",
									"fileName": "lesson-07-labels-custom.md",
									"title": "Custom Labels and doevent"
							},
							{
									"id": 8,
									"number": "08",
									"fileName": "lesson-08-addtimer.md",
									"title": "addtimer - Individual Timers"
							},
							{
									"id": 9,
									"number": "09",
									"fileName": "lesson-09-addtimer-advanced.md",
									"title": "Advanced addtimer - Complex Techniques"
							},
							{
									"id": 10,
									"number": "10",
									"fileName": "lesson-10-initnpctimer.md",
									"title": "initnpctimer - NPC Timers"
							},
							{
									"id": 11,
									"number": "11",
									"fileName": "lesson-11-npctimer-management.md",
									"title": "Advanced NPC Timer Management"
							},
							{
									"id": 12,
									"number": "12",
									"fileName": "lesson-12-cooldown.md",
									"title": "Cooldown Systems"
							},
							{
									"id": 13,
									"number": "13",
									"fileName": "lesson-13-doevent.md",
									"title": "doevent and donpcevent - Communication Between NPCs"
							},
							{
									"id": 14,
									"number": "14",
									"fileName": "lesson-14-announce.md",
									"title": "announce and mapannounce - Announcement System"
							},
							{
									"id": 15,
									"number": "15",
									"fileName": "lesson-15-global-vars.md",
									"title": "Global Variables in Events"
							},
							{
									"id": 16,
									"number": "16",
									"fileName": "lesson-16-sync.md",
									"title": "Event Synchronization - Advanced Synchronization"
							},
							{
									"id": 17,
									"number": "17",
									"fileName": "lesson-17-project-auto-events.md",
									"title": "Project - Complete Auto-Events System"
							},
							{
									"id": 18,
									"number": "18",
									"fileName": "lesson-18-project-boss-schedule.md",
									"title": "Project - Advanced Boss Spawn Schedule"
							},
							{
									"id": 19,
									"number": "19",
									"fileName": "lesson-19-project-best-practices.md",
									"title": "Best Practices - Professional Code"
							},
							{
									"id": 20,
									"number": "20",
									"fileName": "lesson-20-project-final.md",
									"title": "Final Project - Complete Event Manager"
							}
					]
			},
			{
					"id": 7,
					"folderName": "module-07-quests",
					"name": "Quest System",
					"path": "aulas_eng/module-07-quests",
					"description": "Master the rAthena quest system, from simple quests to complex chains with multiple stages and rewards.\r",
					"lessons": [
							{
									"id": 1,
									"number": "01",
									"fileName": "lesson-01-introducao-quests.md",
									"title": "Introduction to Quest System"
							},
							{
									"id": 2,
									"number": "02",
									"fileName": "lesson-02-variaveis-quest.md",
									"title": "Quest Variables - Tracking Fundamentals"
							},
							{
									"id": 3,
									"number": "03",
									"fileName": "lesson-03-quest-log.md",
									"title": "Quest Log - Official Client System"
							},
							{
									"id": 4,
									"number": "04",
									"fileName": "lesson-04-questinfo.md",
									"title": "questinfo - Visual Indicators on NPCs"
							},
							{
									"id": 5,
									"number": "05",
									"fileName": "lesson-05-checkquest.md",
									"title": "Advanced checkquest - Complete Mastery"
							},
							{
									"id": 6,
									"number": "06",
									"fileName": "lesson-06-erase-change.md",
									"title": "erasequest and changequest - Lifecycle Management"
							},
							{
									"id": 7,
									"number": "07",
									"fileName": "lesson-07-objectives.md",
									"title": "Quest Objectives - Multiple and Complex Objectives"
							},
							{
									"id": 8,
									"number": "08",
									"fileName": "lesson-08-hunting.md",
									"title": "Advanced Hunting Quests - Mob Tracking"
							},
							{
									"id": 9,
									"number": "09",
									"fileName": "lesson-09-time-limit.md",
									"title": "Time Limit Quests - Timers and Cooldowns"
							},
							{
									"id": 10,
									"number": "10",
									"fileName": "lesson-10-rewards.md",
									"title": "Reward Systems - Advanced Reward Systems"
							},
							{
									"id": 11,
									"number": "11",
									"fileName": "lesson-11-requirements.md",
									"title": "Quest Requirements - Requirement System"
							},
							{
									"id": 12,
									"number": "12",
									"fileName": "lesson-12-quest-chains.md",
									"title": "Quest Chains - Narrative Quest Chains"
							},
							{
									"id": 13,
									"number": "13",
									"fileName": "lesson-13-party-quests.md",
									"title": "Party Quests - Collaborative Systems"
							},
							{
									"id": 14,
									"number": "14",
									"fileName": "lesson-14-repeatable.md",
									"title": "Repeatable Quests - Repetition Systems and Replay Value"
							},
							{
									"id": 15,
									"number": "15",
									"fileName": "lesson-15-quest-db.md",
									"title": "Quest Database - Server Configuration"
							},
							{
									"id": 16,
									"number": "16",
									"fileName": "lesson-16-notifications.md",
									"title": "Quest Notifications - Visual Feedback Systems"
							},
							{
									"id": 17,
									"number": "17",
									"fileName": "lesson-17-gui.md",
									"title": "Quest GUI - Advanced Interfaces and Menus"
							},
							{
									"id": 18,
									"number": "18",
									"fileName": "lesson-18-testing.md",
									"title": "Testing and Debug - Testing Quest Systems"
							},
							{
									"id": 19,
									"number": "19",
									"fileName": "lesson-19-optimization.md",
									"title": "Quest Optimization - Optimization and Performance"
							},
							{
									"id": 20,
									"number": "20",
									"fileName": "lesson-20-achievements.md",
									"title": "Achievements - Achievement and Title System"
							},
							{
									"id": 21,
									"number": "21",
									"fileName": "lesson-21-best-practices.md",
									"title": "Best Practices - Quest System Best Practices"
							},
							{
									"id": 22,
									"number": "22",
									"fileName": "lesson-22-projeto-final.md",
									"title": "Final Project - Complete Quest Hub System"
							}
					]
			},
			{
					"id": 8,
					"folderName": "module-08-monsters",
					"name": "Monster and Combat System",
					"path": "aulas_eng/module-08-monsters",
					"description": "Spawn, control, and advanced manipulation of monsters and combat systems.\r",
					"lessons": [
							{
									"id": 1,
									"number": "01",
									"fileName": "lesson-01-monster.md",
									"title": "monster - Basic Monster Spawning"
							},
							{
									"id": 2,
									"number": "02",
									"fileName": "lesson-02-areamonster.md",
									"title": "areamonster - Spawn in Rectangular Area"
							},
							{
									"id": 3,
									"number": "03",
									"fileName": "lesson-03-spawn-aleatorio.md",
									"title": "Random Spawn and Dynamic Patterns"
							},
							{
									"id": 4,
									"number": "04",
									"fileName": "lesson-04-spawn-tempo.md",
									"title": "Time-based Spawn and mobcount"
							},
							{
									"id": 5,
									"number": "05",
									"fileName": "lesson-05-killmonster.md",
									"title": "killmonster - Controlled Monster Cleanup"
							},
							{
									"id": 6,
									"number": "06",
									"fileName": "lesson-06-onmymobdead.md",
									"title": "OnMyMobDead - Event Labels and Tracking"
							},
							{
									"id": 7,
									"number": "07",
									"fileName": "lesson-07-boss-spawn.md",
									"title": "Boss Spawn - Advanced Boss Systems"
							},
							{
									"id": 8,
									"number": "08",
									"fileName": "lesson-08-mvp.md",
									"title": "MVP Mechanics - Legendary Bosses"
							},
							{
									"id": 9,
									"number": "09",
									"fileName": "lesson-09-boss-announcements.md",
									"title": "Boss Announcements - Epic Communication"
							},
							{
									"id": 10,
									"number": "10",
									"fileName": "lesson-10-multi-boss.md",
									"title": "Multi-Boss Systems - Managing Multiple Bosses"
							},
							{
									"id": 11,
									"number": "11",
									"fileName": "lesson-11-boss-ranking.md",
									"title": "Boss Ranking - Leaderboards and Competitive Systems"
							},
							{
									"id": 12,
									"number": "12",
									"fileName": "lesson-12-addmonsterdrop.md",
									"title": "addmonsterdrop - Custom Drops"
							},
							{
									"id": 13,
									"number": "13",
									"fileName": "lesson-13-delmonsterdrop.md",
									"title": "delmonsterdrop - Drop Table Management"
							},
							{
									"id": 14,
									"number": "14",
									"fileName": "lesson-14-mob-idleevent.md",
									"title": "mob_idleevent - Idle Mob Behavior"
							},
							{
									"id": 15,
									"number": "15",
									"fileName": "lesson-15-areamobuseskill.md",
									"title": "areamobuseskill - Force Skills in Area"
							},
							{
									"id": 16,
									"number": "16",
									"fileName": "lesson-16-drop-advanced.md",
									"title": "Advanced Drops - Intelligent Loot Tables"
							},
							{
									"id": 17,
									"number": "17",
									"fileName": "lesson-17-spawn-patterns.md",
									"title": "Spawn Patterns - Geometric and Tactical Patterns"
							},
							{
									"id": 18,
									"number": "18",
									"fileName": "lesson-18-projeto-boss-system.md",
									"title": "PROJECT - Complete Boss System"
							},
							{
									"id": 19,
									"number": "19",
									"fileName": "lesson-19-projeto-wave-defense.md",
									"title": "PROJECT - Wave Defense System"
							},
							{
									"id": 20,
									"number": "20",
									"fileName": "lesson-20-projeto-final.md",
									"title": "FINAL PROJECT - Complete Dungeon Boss Rush"
							}
					]
			},
			{
					"id": 9,
					"folderName": "module-09-navigation",
					"name": "Navigation, Warps and Maps",
					"path": "aulas_eng/module-09-navigation",
					"description": "Teleport systems, warps, mapflags and map manipulation.\r",
					"lessons": [
							{
									"id": 1,
									"number": "01",
									"fileName": "lesson-01-introducao.md",
									"title": "Introduction to Navigation System"
							},
							{
									"id": 2,
									"number": "02",
									"fileName": "lesson-02-warper-menu.md",
									"title": "Warpers with Menu"
							},
							{
									"id": 3,
									"number": "03",
									"fileName": "lesson-03-taxa-teleporte.md",
									"title": "Teleport Fees and Restrictions"
							},
							{
									"id": 4,
									"number": "04",
									"fileName": "lesson-04-warp-portals.md",
									"title": "Warp NPCs and Portals"
							},
							{
									"id": 5,
									"number": "05",
									"fileName": "lesson-05-savepoint.md",
									"title": "Savepoint and Return System"
							},
							{
									"id": 6,
									"number": "06",
									"fileName": "lesson-06-navegacao-avancada.md",
									"title": "Advanced Navigation Commands"
							},
							{
									"id": 7,
									"number": "07",
									"fileName": "lesson-07-mapflags.md",
									"title": "Mapflags - Controlling Map Behavior"
							},
							{
									"id": 8,
									"number": "08",
									"fileName": "lesson-08-getmapxy.md",
									"title": "getmapxy - Position Detection and Proximity"
							},
							{
									"id": 9,
									"number": "09",
									"fileName": "lesson-09-navegacao-verificacoes.md",
									"title": "Navigation with Checks and Requirements"
							},
							{
									"id": 10,
									"number": "10",
									"fileName": "lesson-10-cooldown.md",
									"title": "Teleport Cooldown"
							},
							{
									"id": 11,
									"number": "11",
									"fileName": "lesson-11-waypoints.md",
									"title": "Waypoint System"
							},
							{
									"id": 12,
									"number": "12",
									"fileName": "lesson-12-navegacao-quest.md",
									"title": "Quest-Based Navigation"
							},
							{
									"id": 13,
									"number": "13",
									"fileName": "lesson-13-fog-of-war.md",
									"title": "Fog of War Map System"
							},
							{
									"id": 14,
									"number": "14",
									"fileName": "lesson-14-fast-travel.md",
									"title": "Complete Fast Travel System"
							},
							{
									"id": 15,
									"number": "15",
									"fileName": "lesson-15-navegacao-vip.md",
									"title": "Advanced VIP Navigation"
							},
							{
									"id": 16,
									"number": "16",
									"fileName": "lesson-16-projeto-taxi.md",
									"title": "PROJECT - Taxi System"
							},
							{
									"id": 17,
									"number": "17",
									"fileName": "lesson-17-projeto-warp-network.md",
									"title": "PROJECT - Warp Network (Portal Network)"
							},
							{
									"id": 18,
									"number": "18",
									"fileName": "lesson-18-projeto-final.md",
									"title": "FINAL PROJECT - Complete Navigation System"
							}
					]
			},
			{
					"id": 10,
					"folderName": "module-10-instances",
					"name": "Instances and Dungeons",
					"path": "aulas_eng/module-10-instances",
					"description": "",
					"lessons": [
							{
									"id": 1,
									"number": "01",
									"fileName": "lesson-01-introducao-instancias.md",
									"title": "Introduction to Instances"
							},
							{
									"id": 2,
									"number": "02",
									"fileName": "lesson-02-primeira-instancia.md",
									"title": "Create First Instance"
							},
							{
									"id": 3,
									"number": "03",
									"fileName": "lesson-03-party-instances.md",
									"title": "Party Instances (Group Instances)"
							},
							{
									"id": 4,
									"number": "04",
									"fileName": "lesson-04-solo-instances.md",
									"title": "Advanced Solo Instances"
							},
							{
									"id": 5,
									"number": "05",
									"fileName": "lesson-05-instance-variables.md",
									"title": "Instance Variables"
							},
							{
									"id": 6,
									"number": "06",
									"fileName": "lesson-06-timers-limitacoes.md",
									"title": "Instance Timers and Limitations"
							},
							{
									"id": 7,
									"number": "07",
									"fileName": "lesson-07-instance-npcs.md",
									"title": "Instance NPCs and Maps"
							},
							{
									"id": 8,
									"number": "08",
									"fileName": "lesson-08-checkpoints.md",
									"title": "Checkpoint and Progress System"
							},
							{
									"id": 9,
									"number": "09",
									"fileName": "lesson-09-sistema-waves.md",
									"title": "Wave System (Monster Waves)"
							},
							{
									"id": 10,
									"number": "10",
									"fileName": "lesson-10-boss-spawn.md",
									"title": "Dynamic Boss Spawn and Mechanics"
							},
							{
									"id": 11,
									"number": "11",
									"fileName": "lesson-11-recompensas.md",
									"title": "Progressive Reward System"
							},
							{
									"id": 12,
									"number": "12",
									"fileName": "lesson-12-ranking.md",
									"title": "Ranking and Clear Time System"
							},
							{
									"id": 13,
									"number": "13",
									"fileName": "lesson-13-difficulty-scaling.md",
									"title": "Difficulty Scaling"
							},
							{
									"id": 14,
									"number": "14",
									"fileName": "lesson-14-multi-floor.md",
									"title": "Multi-Floor Dungeons"
							},
							{
									"id": 15,
									"number": "15",
									"fileName": "lesson-15-projeto-solo-dungeon.md",
									"title": "PROJECT - Complete Solo Dungeon"
							},
							{
									"id": 16,
									"number": "16",
									"fileName": "lesson-16-projeto-party-dungeon.md",
									"title": "PROJECT - Party Dungeon"
							},
							{
									"id": 17,
									"number": "17",
									"fileName": "lesson-17-projeto-guild-instance.md",
									"title": "PROJECT - Guild Instance"
							},
							{
									"id": 18,
									"number": "18",
									"fileName": "lesson-18-projeto-raid-boss.md",
									"title": "PROJECT - Raid Boss Instance"
							},
							{
									"id": 19,
									"number": "19",
									"fileName": "lesson-19-projeto-tower.md",
									"title": "PROJECT - Tower Challenge (Endless)"
							},
							{
									"id": 20,
									"number": "20",
									"fileName": "lesson-20-projeto-final.md",
									"title": "FINAL PROJECT - Instance Manager System"
							}
					]
			},
			{
					"id": 11,
					"folderName": "module-11-advanced-systems",
					"name": "Advanced Systems",
					"path": "aulas_eng/module-11-advanced-systems",
					"description": "",
					"lessons": [
							{
									"id": 1,
									"number": "01",
									"fileName": "lesson-01-guild-storage.md",
									"title": "Advanced Guild Storage - Complete Management"
							},
							{
									"id": 2,
									"number": "02",
									"fileName": "lesson-02-guild-skills.md",
									"title": "Guild Skills and Guild Buffs"
							},
							{
									"id": 3,
									"number": "03",
									"fileName": "lesson-03-guild-emblem-woe.md",
									"title": "Guild Emblem and War of Emperium (WoE)"
							},
							{
									"id": 4,
									"number": "04",
									"fileName": "lesson-04-gvg-systems.md",
									"title": "Guild vs Guild Systems (Advanced GvG)"
							},
							{
									"id": 5,
									"number": "05",
									"fileName": "lesson-05-guild-ranking.md",
									"title": "Guild Ranking and Reputation System"
							},
							{
									"id": 6,
									"number": "06",
									"fileName": "lesson-06-guild-manager.md",
									"title": "Guild Manager System (Complete Project)"
							},
							{
									"id": 7,
									"number": "07",
									"fileName": "lesson-07-bg-basico.md",
									"title": "Basic Battleground (BG System)"
							},
							{
									"id": 8,
									"number": "08",
									"fileName": "lesson-08-bg-teams.md",
									"title": "BG Teams and Balancing"
							},
							{
									"id": 9,
									"number": "09",
									"fileName": "lesson-09-bg-objetivos.md",
									"title": "BG Objectives and Game Modes"
							},
							{
									"id": 10,
									"number": "10",
									"fileName": "lesson-10-bg-recompensas.md",
									"title": "BG Rewards and Badge System"
							},
							{
									"id": 11,
									"number": "11",
									"fileName": "lesson-11-sql-queries.md",
									"title": "Advanced SQL Queries"
							},
							{
									"id": 12,
									"number": "12",
									"fileName": "lesson-12-custom-logs.md",
									"title": "Custom Logs and Tracking System"
							},
							{
									"id": 13,
									"number": "13",
									"fileName": "lesson-13-rankings-dinamicos.md",
									"title": "Dynamic Rankings and Leaderboards"
							},
							{
									"id": 14,
									"number": "14",
									"fileName": "lesson-14-web-integration.md",
									"title": "Web Integration and API"
							},
							{
									"id": 15,
									"number": "15",
									"fileName": "lesson-15-pet-system.md",
									"title": "Complete Pet System"
							},
							{
									"id": 16,
									"number": "16",
									"fileName": "lesson-16-homunculus.md",
									"title": "Homunculus System and AI"
							},
							{
									"id": 17,
									"number": "17",
									"fileName": "lesson-17-mercenary.md",
									"title": "Mercenary System"
							},
							{
									"id": 18,
									"number": "18",
									"fileName": "lesson-18-evolution.md",
									"title": "Evolution Systems (Pet/Hom/Merc)"
							},
							{
									"id": 19,
									"number": "19",
									"fileName": "lesson-19-achievement-system.md",
									"title": "Achievement System"
							},
							{
									"id": 20,
									"number": "20",
									"fileName": "lesson-20-titulos-badges.md",
									"title": "Titles and Badges"
							},
							{
									"id": 21,
									"number": "21",
									"fileName": "lesson-21-progression.md",
									"title": "Progression Tracking"
							},
							{
									"id": 22,
									"number": "22",
									"fileName": "lesson-22-achievement-rewards.md",
									"title": "Achievement Rewards and Shop"
							},
							{
									"id": 23,
									"number": "23",
									"fileName": "lesson-23-custom-commands.md",
									"title": "Custom Commands and @commands"
							},
							{
									"id": 24,
									"number": "24",
									"fileName": "lesson-24-optimization.md",
									"title": "Script Optimization"
							},
							{
									"id": 25,
									"number": "25",
									"fileName": "lesson-25-security.md",
									"title": "Security Best Practices"
							},
							{
									"id": 26,
									"number": "26",
									"fileName": "lesson-26-multi-language.md",
									"title": "Multi-language Support"
							},
							{
									"id": 27,
									"number": "27",
									"fileName": "lesson-27-projeto-guild.md",
									"title": "FINAL PROJECT - Complete Guild System"
							},
							{
									"id": 28,
									"number": "28",
									"fileName": "lesson-28-projeto-bg.md",
									"title": "FINAL PROJECT - Complete Battleground System"
							},
							{
									"id": 29,
									"number": "29",
									"fileName": "lesson-29-projeto-achievements.md",
									"title": "FINAL PROJECT - Complete Achievement System"
							},
							{
									"id": 30,
									"number": "30",
									"fileName": "lesson-30-projeto-final.md",
									"title": "ULTIMATE FINAL PROJECT - Server Management Dashboard"
							}
					]
			}
	]
};

// Classe simplificada para modo fallback (sem CORS)
class LessonDiscoveryFallback {
	constructor() {
		this.modules = [];
		this.lessonsCache = new Map();
		this.initialized = false;
		this.currentLanguage = 'pt'; // padrão português
	}

	/**
	 * Define o idioma e reinicializa
	 */
	setLanguage(lang) {
		if (lang !== this.currentLanguage) {
			this.currentLanguage = lang;
			this.initialized = false;
			this.modules = [];
			this.lessonsCache.clear();
			return this.initialize();
		}
	}

	/**
	 * Obtém o mapeamento de dados baseado no idioma
	 */
	getDataSource() {
		return this.currentLanguage === 'en' ? STATIC_MODULES_DATA_EN : STATIC_MODULES_DATA_PT;
	}

	/**
	 * Inicializar com dados estáticos
	 */
	async initialize() {
		if (this.initialized) return;

		try {
			const dataSource = this.getDataSource();
			const basePath = this.currentLanguage === 'en' ? 'aulas_eng' : 'aulas';
			
			// Carregar dados estáticos
			this.modules = dataSource.modules.map(mod => ({
				id: mod.id,
				folderName: mod.folderName,
				name: mod.name,
				path: mod.path,
				lessons: mod.lessons.length,
				description: mod.description
			}));

			// Cachear aulas
			dataSource.modules.forEach(mod => {
				this.lessonsCache.set(mod.id, mod.lessons.map(lesson => ({
					...lesson,
					path: `${mod.path}/${lesson.fileName}`
				})));
			});

			this.initialized = true;
			const langLabel = this.currentLanguage === 'en' ? '🇺🇸 English' : '🇧🇷 Português';
			console.log(`📚 Sistema de Aprendizado (${langLabel}): ${this.getTotalLessons()} aulas em ${this.modules.length} módulos!`);
			console.log('✅ Sistema de descoberta de aulas pronto!');
		} catch (error) {
			console.error('Erro ao inicializar sistema de aulas:', error);
		}
	}

	/**
	 * Obter todos os módulos
	 */
	getModules() {
		return this.modules;
	}

	/**
	 * Obter aulas de um módulo
	 */
	getLessons(moduleId) {
		return this.lessonsCache.get(moduleId) || [];
	}

	/**
	 * Obter caminho do arquivo de uma aula
	 */
	getLessonFilePath(moduleId, lessonId) {
		const lessons = this.getLessons(moduleId);
		const lesson = lessons.find(l => l.id === lessonId);
		return lesson ? lesson.path : null;
	}

	/**
	 * Obter total de aulas
	 */
	getTotalLessons() {
		return Array.from(this.lessonsCache.values()).reduce((sum, lessons) => sum + lessons.length, 0);
	}
}

// Instância global
const lessonDiscovery = new LessonDiscoveryFallback();

// Auto-inicializar quando script carregar
lessonDiscovery.initialize().then(() => {
	console.log('Sistema de aulas inicializado!');
}).catch(err => {
	console.error('Erro ao inicializar sistema:', err);
});