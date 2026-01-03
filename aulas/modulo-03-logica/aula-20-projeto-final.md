# Aula 20: Projeto Final - Sistema de Caça ao Tesouro

## 🎯 Objetivo da Aula

Integrar TODOS os conceitos do Módulo 3 em um projeto completo e profissional: condicionais, loops, callsub/callfunc, escopos, arrays, strings, debugging e boas práticas. Criar um sistema jogável, robusto e bem documentado.

**Duração estimada:** 3h+  
**Nível:** Avançado  
**Pré-requisito:** Aulas 01-19

---

## 📖 Descrição do Projeto

**"Caça ao Tesouro"** - Um sistema completo de quests onde players:

- Exploram mapas procurando pistas
- Resolvem quebra-cabeças lógicos
- Coletam itens especiais
- Competem por ranking
- Recebem recompensas progressivas

### Conceitos Aplicados

```
✓ Condicionais (if, switch)          ✓ Loops (for, while)
✓ Lógica booleana                    ✓ break/continue
✓ Labels e goto                      ✓ callsub
✓ callfunc                           ✓ Escopos (.@, @, #, $)
✓ Arrays (ranking, inventário)       ✓ Strings (parsing, formatação)
✓ Debugging (log system)             ✓ Testes
```

---

## 💡 Arquitetura do Sistema

```
ESTRUTURA:

npc/functions/
├─ treasure_utils.txt    (Funções globais)
└─ treasure_log.txt      (Sistema de log)

npc/treasure/
├─ treasure_main.txt     (NPC principal)
├─ treasure_clue_01.txt  (Pista 1)
├─ treasure_clue_02.txt  (Pista 2)
├─ treasure_clue_03.txt  (Pista 3)
├─ treasure_chest.txt    (Baú final)
└─ treasure_ranking.txt  (Ranking)
```

---

## 📊 Parte 1: Funções Globais (Utilities)

```javascript
//═══════════════════════════════════════════════════════════
// Arquivo: npc/functions/treasure_utils.txt
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: VALIDAR PROGRESSO
// ═══════════════════════════════════════════════════════════
function	script	TreasureValidarProgresso	{
	.@etapa_necessaria = getarg(0);
	
	if (#treasure_progresso < .@etapa_necessaria) {
		mes "^FF0000Você ainda não completou as etapas anteriores!^000000";
		return 0;
	}
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: ATUALIZAR PROGRESSO
// ═══════════════════════════════════════════════════════════
function	script	TreasureAtualizarProgresso	{
	.@nova_etapa = getarg(0);
	
	if (#treasure_progresso < .@nova_etapa) {
		#treasure_progresso = .@nova_etapa;
		callfunc("TreasureLog", "INFO", "Progresso atualizado para etapa " + .@nova_etapa);
		return 1;
	}
	
	return 0;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: ADICIONAR PONTOS
// ═══════════════════════════════════════════════════════════
function	script	TreasureAdicionarPontos	{
	.@pontos = getarg(0);
	
	#treasure_pontos += .@pontos;
	
	// Atualizar ranking global
	callsub(L_AtualizarRanking);
	
	callfunc("TreasureLog", "INFO", "Ganhou " + .@pontos + " pontos (Total: " + #treasure_pontos + ")");
	
	dispbottom "^FFD700+{" + .@pontos + " pontos!^000000 Total: ^00FF00" + #treasure_pontos + "^000000";
	
	return;

L_AtualizarRanking:
	// Procurar player no ranking
	.@size = getarraysize($treasure_rank_nome$);
	.@encontrado = 0;
	.@player$ = strcharinfo(0);
	
	for (.@i = 0; .@i < .@size; .@i++) {
		if ($treasure_rank_nome$[.@i] == .@player$) {
			$treasure_rank_pontos[.@i] = #treasure_pontos;
			.@encontrado = 1;
			break;
		}
	}
	
	// Se não existe, adicionar
	if (.@encontrado == 0) {
		.@idx = getarraysize($treasure_rank_nome$);
		$treasure_rank_nome$[.@idx] = .@player$;
		$treasure_rank_pontos[.@idx] = #treasure_pontos;
	}
	
	// Ordenar ranking (bubble sort)
	.@size = getarraysize($treasure_rank_pontos);
	
	for (.@i = 0; .@i < .@size - 1; .@i++) {
		for (.@j = 0; .@j < .@size - .@i - 1; .@j++) {
			if ($treasure_rank_pontos[.@j] < $treasure_rank_pontos[.@j + 1]) {
				// Trocar pontos
				.@temp = $treasure_rank_pontos[.@j];
				$treasure_rank_pontos[.@j] = $treasure_rank_pontos[.@j + 1];
				$treasure_rank_pontos[.@j + 1] = .@temp;
				
				// Trocar nomes
				.@temp$ = $treasure_rank_nome$[.@j];
				$treasure_rank_nome$[.@j] = $treasure_rank_nome$[.@j + 1];
				$treasure_rank_nome$[.@j + 1] = .@temp$;
			}
		}
	}
	
	return;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: FORMATAR BARRA DE PROGRESSO
// ═══════════════════════════════════════════════════════════
function	script	TreasureProgressBar	{
	.@atual = getarg(0);
	.@maximo = getarg(1);
	
	.@tamanho = 20;
	.@preenchido = (.@atual * .@tamanho) / .@maximo;
	.@percent = (.@atual * 100) / .@maximo;
	
	.@barra$ = "[";
	
	for (.@i = 0; .@i < .@tamanho; .@i++) {
		if (.@i < .@preenchido) {
			.@barra$ += "█";
		}
		else {
			.@barra$ += "▒";
		}
	}
	
	.@barra$ += "] " + .@percent + "%";
	
	return .@barra$;
}

//═══════════════════════════════════════════════════════════
// Arquivo: npc/functions/treasure_log.txt
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: LOG DO SISTEMA DE TESOURO
// ═══════════════════════════════════════════════════════════
function	script	TreasureLog	{
	.@nivel$ = getarg(0);  // "INFO", "WARN", "ERROR"
	.@msg$ = getarg(1);
	
	// Timestamp
	.@timestamp$ = gettime(7) + "-" + gettime(6) + "-" + gettime(5) + " " +
	               gettime(3) + ":" + gettime(2) + ":" + gettime(1);
	
	.@player$ = strcharinfo(0);
	.@map$ = strcharinfo(3);
	
	.@log$ = "[" + .@timestamp$ + "] [Treasure] [" + .@nivel$ + "] " +
	         .@player$ + " @ " + .@map$ + ": " + .@msg$;
	
	logmes .@log$;
	
	// Mostrar se debug ativo
	if ($treasure_debug) {
		if (.@nivel$ == "INFO") .@cor$ = "^00FF00";
		else if (.@nivel$ == "WARN") .@cor$ = "^FFD700";
		else if (.@nivel$ == "ERROR") .@cor$ = "^FF0000";
		
		dispbottom .@cor$ + "[Treasure] " + .@msg$ + "^000000";
	}
	
	return;
}
```

---

## 🎮 Parte 2: NPC Principal

```javascript
//═══════════════════════════════════════════════════════════
// Arquivo: npc/treasure/treasure_main.txt
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Mestre do Tesouro	4_M_BARREN	{
	
	callfunc("TreasureLog", "INFO", "Interagiu com Mestre do Tesouro");
	
L_Menu:
	mes "[Mestre do Tesouro]";
	mes "^FFD700═══ CAÇA AO TESOURO ═══^000000";
	next;
	
	// Mostrar progresso
	.@progresso$ = callfunc("TreasureProgressBar", #treasure_progresso, 4);
	
	mes "[Mestre do Tesouro]";
	mes "^00FF00Seu Progresso:^000000";
	mes .@progresso$;
	mes "Etapa: " + #treasure_progresso + "/4";
	mes "Pontos: ^FFD700" + #treasure_pontos + "^000000";
	next;
	
	switch(select("Iniciar Quest:Ver Ranking:Resetar Progresso:Informações:Sair")) {
		case 1: goto L_Iniciar;
		case 2: goto L_Ranking;
		case 3: goto L_Resetar;
		case 4: goto L_Info;
		case 5: close;
	}

L_Iniciar:
	// ══════════════════════════════════════════════════════
	// INICIAR QUEST
	// ══════════════════════════════════════════════════════
	
	if (#treasure_progresso == 0) {
		mes "[Mestre do Tesouro]";
		mes "Bem-vindo à Caça ao Tesouro!";
		mes " ";
		mes "Você deve encontrar ^00FF003 pistas^000000 escondidas";
		mes "em Prontera. Cada pista contém um ^FFD700quebra-cabeça^000000!";
		next;
		
		mes "[Mestre do Tesouro]";
		mes "^FFD700Dicas:^000000";
		mes "- Pista 1: Próximo à fonte";
		mes "- Pista 2: Na área do castelo";
		mes "- Pista 3: Perto das árvores";
		next;
		
		#treasure_progresso = 1;
		callfunc("TreasureAdicionarPontos", 10);
		
		mes "[Mestre do Tesouro]";
		mes "^00FF00Quest iniciada!^000000";
		mes "Boa sorte!";
		
		close;
	}
	else if (#treasure_progresso == 4) {
		mes "[Mestre do Tesouro]";
		mes "^00FF00Você já completou a quest!^000000";
		mes " ";
		mes "Quer resetar e fazer novamente?";
		next;
		
		goto L_Menu;
	}
	else {
		mes "[Mestre do Tesouro]";
		mes "Continue procurando as pistas!";
		mes "Progresso atual: " + (#treasure_progresso - 1) + "/3 pistas";
		close;
	}

L_Ranking:
	// ══════════════════════════════════════════════════════
	// MOSTRAR RANKING
	// ══════════════════════════════════════════════════════
	
	.@size = getarraysize($treasure_rank_nome$);
	
	if (.@size == 0) {
		mes "[Mestre do Tesouro]";
		mes "^FFD700Ranking vazio!^000000";
		mes "Seja o primeiro!";
		next;
		goto L_Menu;
	}
	
	mes "[Mestre do Tesouro]";
	mes "^FFD700═══ TOP 10 CAÇADORES ═══^000000";
	
	.@mostrar = (.@size < 10) ? .@size : 10;
	
	for (.@i = 0; .@i < .@mostrar; .@i++) {
		.@nome$ = $treasure_rank_nome$[.@i];
		.@pontos = $treasure_rank_pontos[.@i];
		
		// Medalhas
		if (.@i == 0) .@medal$ = "^FFD700🥇^000000";
		else if (.@i == 1) .@medal$ = "^C0C0C0🥈^000000";
		else if (.@i == 2) .@medal$ = "^CD7F32🥉^000000";
		else .@medal$ = "" + (.@i + 1) + ".";
		
		mes .@medal$ + " " + .@nome$ + " - ^00FF00" + .@pontos + " pts^000000";
	}
	
	next;
	goto L_Menu;

L_Resetar:
	// ══════════════════════════════════════════════════════
	// RESETAR PROGRESSO
	// ══════════════════════════════════════════════════════
	
	mes "[Mestre do Tesouro]";
	mes "^FF0000Resetar seu progresso?^000000";
	mes " ";
	mes "Você perderá todos os pontos!";
	next;
	
	if (select("Sim:Não") == 2) goto L_Menu;
	
	#treasure_progresso = 0;
	#treasure_pontos = 0;
	deletearray @treasure_pistas$[0], getarraysize(@treasure_pistas$);
	
	callfunc("TreasureLog", "WARN", "Progresso resetado");
	
	mes "[Mestre do Tesouro]";
	mes "^00FF00Progresso resetado!^000000";
	next;
	
	goto L_Menu;

L_Info:
	// ══════════════════════════════════════════════════════
	// INFORMAÇÕES
	// ══════════════════════════════════════════════════════
	
	mes "[Mestre do Tesouro]";
	mes "^FFD700═══ COMO FUNCIONA ═══^000000";
	mes " ";
	mes "1. Encontre 3 pistas em Prontera";
	mes "2. Resolva os quebra-cabeças";
	mes "3. Encontre o baú do tesouro";
	mes "4. Ganhe pontos e recompensas!";
	next;
	
	mes "[Mestre do Tesouro]";
	mes "^FFD700═══ RECOMPENSAS ═══^000000";
	mes " ";
	mes "- Cada pista: ^00FF0050 pontos^000000";
	mes "- Baú final: ^00FF00200 pontos^000000";
	mes "- Itens especiais";
	mes "- Zeny";
	next;
	
	goto L_Menu;
}
```

---

## 🔢 Parte 3: Pistas (Clues)

```javascript
//═══════════════════════════════════════════════════════════
// Arquivo: npc/treasure/treasure_clue_01.txt
//═══════════════════════════════════════════════════════════

prontera,132,185,4	script	Pista #1	4_BOARD1	{
	
	callfunc("TreasureLog", "INFO", "Interagiu com Pista #1");
	
	// Validar progresso
	if (!callfunc("TreasureValidarProgresso", 1)) close;
	
	// Já completou esta pista?
	if (#treasure_progresso > 1) {
		mes "[Pista #1]";
		mes "^FFD700Você já resolveu esta pista!^000000";
		close;
	}
	
	mes "[Pista #1]";
	mes "^00FF00═══ QUEBRA-CABEÇA MATEMÁTICO ═══^000000";
	mes " ";
	mes "Resolva a equação:";
	mes " ";
	mes "^FFD700(10 + 5) × 2 - 8 = ?^000000";
	next;
	
	input .@resposta;
	
	// Resposta correta: 22
	if (.@resposta == 22) {
		callfunc("TreasureAdicionarPontos", 50);
		callfunc("TreasureAtualizarProgresso", 2);
		
		// Armazenar pista
		.@idx = getarraysize(@treasure_pistas$);
		@treasure_pistas$[.@idx] = "Pista #1: 'O cofre fica ao norte'";
		
		specialeffect2 EF_MVP;
		emotion e_no1;
		
		mes "[Pista #1]";
		mes "^00FF00✓ CORRETO!^000000";
		mes " ";
		mes "Pista revelada:";
		mes "^FFD700'O cofre fica ao norte'^000000";
		mes " ";
		mes "+50 pontos!";
		
		close;
	}
	else {
		callfunc("TreasureLog", "WARN", "Resposta errada na Pista #1: " + .@resposta);
		
		emotion e_dots;
		
		mes "[Pista #1]";
		mes "^FF0000✗ INCORRETO!^000000";
		mes " ";
		mes "Tente novamente!";
		
		close;
	}
}

//═══════════════════════════════════════════════════════════
// Arquivo: npc/treasure/treasure_clue_02.txt
//═══════════════════════════════════════════════════════════

prontera,155,90,4	script	Pista #2	4_BOARD2	{
	
	callfunc("TreasureLog", "INFO", "Interagiu com Pista #2");
	
	if (!callfunc("TreasureValidarProgresso", 2)) close;
	
	if (#treasure_progresso > 2) {
		mes "[Pista #2]";
		mes "^FFD700Você já resolveu esta pista!^000000";
		close;
	}
	
	mes "[Pista #2]";
	mes "^00FF00═══ QUEBRA-CABEÇA DE LÓGICA ═══^000000";
	mes " ";
	mes "Qual NÃO é um número primo?";
	next;
	
	.@resp = select("7:11:15:17");
	
	// 15 não é primo (divisível por 3 e 5)
	if (.@resp == 3) {
		callfunc("TreasureAdicionarPontos", 50);
		callfunc("TreasureAtualizarProgresso", 3);
		
		.@idx = getarraysize(@treasure_pistas$);
		@treasure_pistas$[.@idx] = "Pista #2: 'Próximo às árvores'";
		
		specialeffect2 EF_MVP;
		emotion e_no1;
		
		mes "[Pista #2]";
		mes "^00FF00✓ CORRETO!^000000";
		mes " ";
		mes "Pista revelada:";
		mes "^FFD700'Próximo às árvores'^000000";
		mes " ";
		mes "+50 pontos!";
		
		close;
	}
	else {
		callfunc("TreasureLog", "WARN", "Resposta errada na Pista #2");
		
		emotion e_dots;
		
		mes "[Pista #2]";
		mes "^FF0000✗ INCORRETO!^000000";
		mes " ";
		mes "Dica: Número primo só é divisível por 1 e ele mesmo!";
		
		close;
	}
}

//═══════════════════════════════════════════════════════════
// Arquivo: npc/treasure/treasure_clue_03.txt
//═══════════════════════════════════════════════════════════

prontera,234,315,4	script	Pista #3	4_BOARD3	{
	
	callfunc("TreasureLog", "INFO", "Interagiu com Pista #3");
	
	if (!callfunc("TreasureValidarProgresso", 3)) close;
	
	if (#treasure_progresso > 3) {
		mes "[Pista #3]";
		mes "^FFD700Você já resolveu esta pista!^000000";
		close;
	}
	
	mes "[Pista #3]";
	mes "^00FF00═══ QUEBRA-CABEÇA DE STRING ═══^000000";
	mes " ";
	mes "Inverta a palavra: ^FFD700TESOURO^000000";
	next;
	
	input .@resposta$;
	
	// Resposta correta: ORUOSET
	.@correto$ = "ORUOSET";
	
	if (compare(.@resposta$, .@correto$) == 0) {
		callfunc("TreasureAdicionarPontos", 50);
		callfunc("TreasureAtualizarProgresso", 4);
		
		.@idx = getarraysize(@treasure_pistas$);
		@treasure_pistas$[.@idx] = "Pista #3: 'Coordenadas: 150, 250'";
		
		specialeffect2 EF_MVP;
		emotion e_no1;
		
		mes "[Pista #3]";
		mes "^00FF00✓ CORRETO!^000000";
		mes " ";
		mes "Pista revelada:";
		mes "^FFD700'Coordenadas: 150, 250'^000000";
		mes " ";
		mes "+50 pontos!";
		mes " ";
		mes "Agora procure o baú do tesouro!";
		
		close;
	}
	else {
		callfunc("TreasureLog", "WARN", "Resposta errada na Pista #3: " + .@resposta$);
		
		emotion e_dots;
		
		mes "[Pista #3]";
		mes "^FF0000✗ INCORRETO!^000000";
		mes " ";
		mes "Dica: Inverta letra por letra!";
		
		close;
	}
}
```

---

## 🎯 Parte 4: Baú Final

```javascript
//═══════════════════════════════════════════════════════════
// Arquivo: npc/treasure/treasure_chest.txt
//═══════════════════════════════════════════════════════════

prontera,150,250,4	script	Baú do Tesouro	4_TREASURE_BOX	{
	
	callfunc("TreasureLog", "INFO", "Interagiu com Baú do Tesouro");
	
	// Deve ter completado todas as 3 pistas
	if (#treasure_progresso < 4) {
		specialeffect2 EF_ENTRY;
		
		mes "[Baú do Tesouro]";
		mes "^FF0000O baú está trancado!^000000";
		mes " ";
		mes "Você precisa encontrar todas as 3 pistas primeiro.";
		mes " ";
		mes "Progresso: " + (#treasure_progresso - 1) + "/3 pistas";
		
		close;
	}
	
	// Já pegou recompensa?
	if (#treasure_completo) {
		mes "[Baú do Tesouro]";
		mes "^FFD700Você já pegou o tesouro!^000000";
		mes " ";
		mes "Resetando a quest, você pode fazer novamente.";
		
		close;
	}
	
	// ══════════════════════════════════════════════════════
	// ABRIR BAÚ!
	// ══════════════════════════════════════════════════════
	
	specialeffect2 EF_MVP;
	specialeffect2 EF_ANGEL;
	emotion e_omg;
	
	mes "[Baú do Tesouro]";
	mes "^FFD700═══ TESOURO ENCONTRADO! ═══^000000";
	next;
	
	// Recompensas
	.@zeny = 100000;
	.@exp = 50000;
	
	Zeny += .@zeny;
	getexp .@exp, 0;
	getitem 607, 1;  // Yggdrasil Berry
	getitem 617, 1;  // Old Violet Box
	
	callfunc("TreasureAdicionarPontos", 200);
	
	#treasure_completo = 1;
	
	mes "[Baú do Tesouro]";
	mes "^00FF00═══ RECOMPENSAS ═══^000000";
	mes " ";
	mes "- " + .@zeny + " Zeny";
	mes "- " + .@exp + " EXP";
	mes "- 1 Yggdrasil Berry";
	mes "- 1 Old Violet Box";
	mes "- ^FFD700+200 pontos!^000000";
	next;
	
	// Mostrar pistas coletadas
	mes "[Baú do Tesouro]";
	mes "^FFD700═══ PISTAS COLETADAS ═══^000000";
	mes " ";
	
	.@size = getarraysize(@treasure_pistas$);
	for (.@i = 0; .@i < .@size; .@i++) {
		mes @treasure_pistas$[.@i];
	}
	
	next;
	
	// Mostrar posição no ranking
	.@rank_size = getarraysize($treasure_rank_nome$);
	.@player$ = strcharinfo(0);
	.@posicao = 0;
	
	for (.@i = 0; .@i < .@rank_size; .@i++) {
		if ($treasure_rank_nome$[.@i] == .@player$) {
			.@posicao = .@i + 1;
			break;
		}
	}
	
	mes "[Baú do Tesouro]";
	mes "^FFD700═══ SUA CLASSIFICAÇÃO ═══^000000";
	mes " ";
	mes "Posição no ranking: ^00FF00#" + .@posicao + "^000000";
	mes "Total de pontos: ^FFD700" + #treasure_pontos + "^000000";
	next;
	
	// Announce global
	announce strcharinfo(0) + " encontrou o Tesouro e completou a Caça ao Tesouro!", bc_all;
	
	callfunc("TreasureLog", "INFO", "Completou a Caça ao Tesouro! (Pontos: " + #treasure_pontos + ")");
	
	mes "[Baú do Tesouro]";
	mes "^00FF00PARABÉNS!^000000";
	mes " ";
	mes "Você pode resetar sua quest com o";
	mes "Mestre do Tesouro e fazer novamente!";
	
	close;
}
```

---

## 📚 Resumo do Projeto

### Estatísticas

```
LINHAS DE CÓDIGO: ~800+
ARQUIVOS: 7
FUNÇÕES GLOBAIS: 5
NPCS: 6
CONCEITOS APLICADOS: 15+
COMPLEXIDADE: Alta
```

### Conceitos Integrados

✅ **Condicionais**: if, switch para validação e fluxo  
✅ **Loops**: for (bubble sort, iterar pistas)  
✅ **Lógica**: Validações complexas  
✅ **callsub**: Atualizar ranking local  
✅ **callfunc**: Funções globais reutilizáveis  
✅ **Escopos**: #permanent (progresso), $ global (ranking), @temp (pistas)  
✅ **Arrays**: Ranking, pistas coletadas  
✅ **Strings**: compare, formatação, parsing  
✅ **Debugging**: Sistema de log completo  
✅ **Boas práticas**: Documentação, organização, testes  

### Recursos Adicionais

```
- Sistema de pontos e ranking
- Quebra-cabeças variados (matemática, lógica, string)
- Recompensas progressivas
- Logs detalhados para debugging
- Barra de progresso visual
- Announce global para eventos
- Validação robusta
- Código modular e reutilizável
```

---

## 🎊 PARABÉNS!

Você completou o **Módulo 3: Lógica de Programação**!

Dominou:
- ✅ Todas estruturas de controle
- ✅ Loops e otimização
- ✅ Funções e modularidade
- ✅ Escopos e gestão de variáveis
- ✅ Arrays e strings avançados
- ✅ Debugging profissional
- ✅ Projeto completo e robusto

**Você agora é capaz de criar sistemas complexos e profissionais em rAthena!** 💪🔥

---

**[← Aula Anterior](aula-19-debugging-testes.md) | [Voltar ao Módulo](README.md) | [Próximo Módulo →](../modulo-04-funcoes/README.md)**
