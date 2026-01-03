# Aula 07: Quest Objectives - Objetivos Múltiplos e Complexos

## 🎯 Objetivo da Aula

Dominar a criação de quests com múltiplos objetivos: sequenciais, paralelos, opcionais e condicionais, organizando sistemas complexos de forma clara e profissional.

**Duração estimada:** 2h  
**Nível:** Intermediário-Avançado  
**Pré-requisito:** Aulas 01-06 completas

---

## 📖 Por Que Isso Importa?

Quests reais raramente têm apenas 1 objetivo! Players esperam profundidade:

**Quest simples (1 objetivo):**
- ⚠️ Repetitivo e chato
- ⚠️ Sem desafio
- ⚠️ Baixo engagement

**Quest com múltiplos objetivos:**
- ✅ Engajante e variada
- ✅ Sensação de progresso
- ✅ Replayability
- ✅ Bônus opcionais
- ✅ Experiência profissional!

### Analogia do Mundo Real

```
QUEST SIMPLES:               QUEST COM OBJECTIVES:
┌────────────────────┐      ┌──────────────────────────┐
│ 1. Comprar pão     │      │ 1. Comprar pão ✓         │
│                    │  VS  │ 2. Comprar leite ✓       │
│ FIM.               │      │ 3. Comprar café ✓        │
└────────────────────┘      │ 4. [BÔNUS] Comprar bolo  │
                            │ → Lista completa!        │
                            └──────────────────────────┘
```

**Múltiplos objectives** = Experiência rica e profissional!

---

## 💡 Tipos de Objectives

```
TIPOS DE OBJETIVOS:
═══════════════════

1. OBRIGATÓRIOS    → Devem ser completos
2. OPCIONAIS       → Bônus (recompensas extras)
3. SEQUENCIAIS     → Ordem específica (1 → 2 → 3)
4. PARALELOS       → Qualquer ordem
5. CONDICIONAIS    → Baseado em classe/level/etc
6. HIDDEN          → Objetivos secretos
```

### Fluxo de Objectives

```
TIPOS DE FLUXO:
═══════════════

SEQUENCIAL:
Obj1 → [OK] → Obj2 → [OK] → Obj3 → [OK] → Completa

PARALELO:
┌─ Obj1 [OK]
├─ Obj2 [OK]  → Todos OK? → Completa
└─ Obj3 [OK]

CONDICIONAL:
Se Guerreiro → Obj A
Se Mago      → Obj B  → Completa
Se Arqueiro  → Obj C
```

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Básico - Múltiplos Objectives Obrigatórios

**Objetivo:** Quest com 4 objectives que devem ser completos.

```javascript
//═══════════════════════════════════════════════════════════
// QUEST COM MÚLTIPLOS OBJECTIVES (ID: 60600)
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Multi Objective Quest	4_M_BARBER	{
	mes "[Quest Múltipla]";
	
	.@status = checkquest(60600);
	
	if (.@status == -1) {
		// ═══════════════════════════════════════
		// OFERECER QUEST
		// ═══════════════════════════════════════
		
		mes "Quest com 4 objetivos!";
		mes " ";
		mes "^FFD700Objetivos Obrigatórios:^000000";
		mes "1. Matar 15 Porings";
		mes "2. Coletar 20 Jellopy";
		mes "3. Ter Base Level 25+";
		mes "4. Visitar Geffen";
		mes " ";
		mes "^00FF00Recompensa:^000000";
		mes "• 30,000 Base EXP";
		mes "• 15,000 Job EXP";
		mes "• 20 Apples";
		next;
		
		if (select("Aceitar:Recusar") == 2) {
			mes "Volte quando quiser!";
			close;
		}
		
		setquest 60600;
		
		mes "^00FF00Quest aceita!^000000";
		mes " ";
		mes "Complete todos os 4 objetivos!";
		close;
	}
	
	// ═══════════════════════════════════════
	// EM PROGRESSO - VERIFICAR OBJECTIVES
	// ═══════════════════════════════════════
	
	if (.@status == 0 || .@status == 1) {
		mes "^FFD700Progresso:^000000";
		mes "━━━━━━━━━━━━━━━━━━━━";
		mes " ";
		
		// ─────────────────────────────────
		// OBJECTIVE 1: Caça (HUNTING)
		// ─────────────────────────────────
		
		.@hunt = checkquest(60600, HUNTING);
		
		if (.@hunt == 2) {
			mes "^00FF00✓ 1. Porings mortos (15/15)^000000";
			.@obj1 = 1;
		} else {
			mes "^FF0000✗ 1. Mate 15 Porings^000000";
		}
		
		// ─────────────────────────────────
		// OBJECTIVE 2: Coleta (countitem)
		// ─────────────────────────────────
		
		.@jellopy = countitem(909);
		
		if (.@jellopy >= 20) {
			mes "^00FF00✓ 2. Jellopy coletados (20/20)^000000";
			.@obj2 = 1;
		} else {
			mes "^FF0000✗ 2. Colete Jellopy (" + .@jellopy + "/20)^000000";
		}
		
		// ─────────────────────────────────
		// OBJECTIVE 3: Nível (BaseLevel)
		// ─────────────────────────────────
		
		if (BaseLevel >= 25) {
			mes "^00FF00✓ 3. Level 25 atingido^000000";
			.@obj3 = 1;
		} else {
			mes "^FF0000✗ 3. Atinja Level 25 (atual: " + BaseLevel + ")^000000";
		}
		
		// ─────────────────────────────────
		// OBJECTIVE 4: Localização (variável)
		// ─────────────────────────────────
		
		if (#quest_60600_visited_geffen) {
			mes "^00FF00✓ 4. Geffen visitado^000000";
			.@obj4 = 1;
		} else {
			mes "^FF0000✗ 4. Visite Geffen^000000";
		}
		
		mes "━━━━━━━━━━━━━━━━━━━━";
		
		// ─────────────────────────────────
		// CALCULAR PROGRESSO TOTAL
		// ─────────────────────────────────
		
		.@total = .@obj1 + .@obj2 + .@obj3 + .@obj4;
		
		mes " ";
		mes "^0000FFTotal: " + .@total + "/4 objetivos^000000";
		next;
		
		// ─────────────────────────────────
		// VERIFICAR COMPLETUDE
		// ─────────────────────────────────
		
		if (.@total < 4) {
			mes "Complete todos os objetivos!";
			close;
		}
		
		// ─────────────────────────────────
		// TODOS COMPLETOS!
		// ─────────────────────────────────
		
		mes "^00FF00TODOS OS OBJETIVOS COMPLETOS!^000000";
		mes " ";
		mes "Entregar quest?";
		next;
		
		if (select("Sim, entregar:Não, ainda não") == 2) {
			mes "Volte quando quiser entregar!";
			close;
		}
		
		// Consumir itens
		delitem 909, 20;
		
		// Recompensas
		getexp 30000, 15000;
		getitem 512, 20;
		
		completequest 60600;
		#quest_60600_visited_geffen = 0;  // Limpar flag
		
		mes "^00FF00QUEST COMPLETA!^000000";
		mes " ";
		mes "Recompensas recebidas!";
		
		announce "━━ Quest Múltipla completa! ━━", bc_self | bc_green;
		
		close;
	}
	
	// ═══════════════════════════════════════
	// COMPLETA
	// ═══════════════════════════════════════
	
	if (.@status == 2) {
		mes "Quest já completa!";
		mes "Obrigado pela ajuda!";
		close;
	}
}

// NPC em Geffen para marcar visita
geffen,120,59,4	script	Geffen Marker	4_F_SISTER	{
	if (checkquest(60600) == 1 || checkquest(60600) == 0) {
		if (!#quest_60600_visited_geffen) {
			#quest_60600_visited_geffen = 1;
			
			mes "[Marcador de Geffen]";
			mes "^00FF00Objetivo 4 completo!^000000";
			mes " ";
			mes "Você visitou Geffen!";
			
			announce "━━ Geffen visitado! ━━", bc_self | bc_blue;
			
			close;
		}
	}
	
	mes "[Guia de Geffen]";
	mes "Bem-vindo a Geffen!";
	close;
}
```

---

## 🔍 Análise Linha por Linha (Multiple Checks)

```javascript
.@hunt = checkquest(60600, HUNTING);

if (.@hunt == 2) {
	mes "^00FF00✓ 1. Porings mortos (15/15)^000000";
	.@obj1 = 1;
```
**→** Verificar HUNTING flag  
**→** Se completo (2), marcar .@obj1 = 1  
**→** Variável booleana para tracking

```javascript
.@jellopy = countitem(909);

if (.@jellopy >= 20) {
	mes "^00FF00✓ 2. Jellopy coletados (20/20)^000000";
	.@obj2 = 1;
```
**→** Objective manual com countitem  
**→** Não usa quest_db, apenas verifica inventário

```javascript
.@total = .@obj1 + .@obj2 + .@obj3 + .@obj4;

if (.@total < 4) {
```
**→** **IMPORTANTE:** Somar booleans = contador  
**→** Se < 4, faltam objectives

---

### Exemplo 2: Intermediário - Objectives Opcionais (Bônus)

**Objetivo:** Quest com objectives obrigatórios + opcionais.

```javascript
//═══════════════════════════════════════════════════════════
// QUEST COM OBJECTIVES OPCIONAIS (ID: 60601)
//═══════════════════════════════════════════════════════════

prontera,155,150,4	script	Optional Objectives	4_F_SISTER	{
	mes "[Quest com Bônus]";
	
	.@status = checkquest(60601);
	
	if (.@status == -1) {
		// ═══════════════════════════════════════
		// OFERECER QUEST
		// ═══════════════════════════════════════
		
		mes "Quest com objetivos opcionais!";
		mes " ";
		mes "^FF0000Obrigatório:^000000";
		mes "• Matar 10 Porings";
		mes " ";
		mes "^0000FFOpcionais (Bônus):^000000";
		mes "• Matar 20 Drops (+50% EXP)";
		mes "• Coletar 50 Jellopy (Item raro)";
		mes "• Não morrer (Título especial)";
		next;
		
		if (select("Aceitar:Recusar") == 2) {
			mes "Tudo bem!";
			close;
		}
		
		setquest 60601;
		@quest_60601_deaths = 0;  // Contador de mortes
		
		mes "^00FF00Quest aceita!^000000";
		mes " ";
		mes "Tente completar os bônus!";
		close;
	}
	
	// ═══════════════════════════════════════
	// EM PROGRESSO
	// ═══════════════════════════════════════
	
	if (.@status == 0 || .@status == 1) {
		mes "^FFD700Progresso:^000000";
		mes "━━━━━━━━━━━━━━━━━━━━";
		mes " ";
		
		// ─────────────────────────────────
		// OBRIGATÓRIO
		// ─────────────────────────────────
		
		.@hunt = checkquest(60601, HUNTING);
		
		if (.@hunt == 2) {
			mes "^00FF00✓ Porings mortos (10/10)^000000";
			.@required = 1;
		} else {
			mes "^FF0000✗ Mate 10 Porings^000000";
		}
		
		mes " ";
		mes "^0000FFBônus:^000000";
		
		// ─────────────────────────────────
		// OPCIONAL 1: Matar Drops
		// ─────────────────────────────────
		
		if (@quest_60601_drops >= 20) {
			mes "^00FF00★ Drops mortos (20/20)^000000";
			.@bonus1 = 1;
		} else {
			mes "^808080○ Drops: " + @quest_60601_drops + "/20^000000";
		}
		
		// ─────────────────────────────────
		// OPCIONAL 2: Coletar Jellopy
		// ─────────────────────────────────
		
		.@jellopy = countitem(909);
		
		if (.@jellopy >= 50) {
			mes "^00FF00★ Jellopy coletados (50/50)^000000";
			.@bonus2 = 1;
		} else {
			mes "^808080○ Jellopy: " + .@jellopy + "/50^000000";
		}
		
		// ─────────────────────────────────
		// OPCIONAL 3: Não Morrer
		// ─────────────────────────────────
		
		if (@quest_60601_deaths == 0) {
			mes "^00FF00★ Sem mortes!^000000";
			.@bonus3 = 1;
		} else {
			mes "^808080○ Mortes: " + @quest_60601_deaths + "^000000";
		}
		
		mes "━━━━━━━━━━━━━━━━━━━━";
		next;
		
		// ─────────────────────────────────
		// VERIFICAR OBRIGATÓRIO
		// ─────────────────────────────────
		
		if (!.@required) {
			mes "Complete o objetivo obrigatório!";
			close;
		}
		
		// ─────────────────────────────────
		// MOSTRAR BÔNUS ATIVOS
		// ─────────────────────────────────
		
		.@bonus_total = .@bonus1 + .@bonus2 + .@bonus3;
		
		mes "^00FF00Objetivo obrigatório completo!^000000";
		mes " ";
		
		if (.@bonus_total > 0) {
			mes "^0000FFBônus ativos: " + .@bonus_total + "/3^000000";
			
			if (.@bonus1) mes "• +50% EXP";
			if (.@bonus2) mes "• Item raro";
			if (.@bonus3) mes "• Título especial";
		} else {
			mes "^808080Nenhum bônus ativo.^000000";
		}
		
		next;
		
		if (select("Entregar:Continuar") == 2) {
			mes "Continue para mais bônus!";
			close;
		}
		
		// ─────────────────────────────────
		// RECOMPENSAS
		// ─────────────────────────────────
		
		// Base
		.@exp = 10000;
		
		// Bônus 1: +50% EXP
		if (.@bonus1) {
			.@exp = .@exp * 3 / 2;
			mes "^00FF00+50% EXP do bônus 1!^000000";
		}
		
		getexp .@exp, .@exp / 2;
		
		// Bônus 2: Item raro
		if (.@bonus2) {
			delitem 909, 50;
			getitem 512, 50;
			
			mes "^00FF00Item raro obtido!^000000";
		}
		
		// Bônus 3: Título
		if (.@bonus3) {
			#title_no_death = 1;
			
			mes "^00FF00Título desbloqueado!^000000";
			mes "^FFD700[Invencível]^000000";
		}
		
		completequest 60601;
		
		// Limpar variáveis
		@quest_60601_drops = 0;
		@quest_60601_deaths = 0;
		
		mes " ";
		mes "^00FF00QUEST COMPLETA!^000000";
		mes "Bônus: " + .@bonus_total + "/3";
		
		close;
	}
	
	// ═══════════════════════════════════════
	// COMPLETA
	// ═══════════════════════════════════════
	
	if (.@status == 2) {
		mes "Quest já completa!";
		close;
	}
}

// Tracker para objectives opcionais
-	script	OptionalQuestTracker	-1,{
end;

OnNPCKillEvent:
	if (checkquest(60601) != 1 && checkquest(60601) != 0) end;
	
	// Contar Drops (opcional 1)
	if (killedrid == 1113) {  // Drop
		if (@quest_60601_drops < 20) {
			@quest_60601_drops++;
			
			dispbottom "Drops: " + @quest_60601_drops + "/20";
			
			if (@quest_60601_drops >= 20) {
				announce "━━ Bônus 1 completo! ━━", bc_self | bc_blue;
			}
		}
	}
	
	end;

OnPCDieEvent:
	if (checkquest(60601) == 1 || checkquest(60601) == 0) {
		@quest_60601_deaths++;
		
		dispbottom "Você morreu! Bônus 3 perdido.";
	}
	
	end;
}
```

---

### Exemplo 3: Avançado - Objectives Sequenciais (Etapas)

**Objetivo:** Quest com etapas que devem ser feitas em ordem.

```javascript
//═══════════════════════════════════════════════════════════
// QUEST SEQUENCIAL (ID: 60602)
//═══════════════════════════════════════════════════════════

prontera,160,150,4	script	Sequential Quest	4_M_SAGE_C	{
	mes "[Quest Sequencial]";
	
	.@status = checkquest(60602);
	
	if (.@status == -1) {
		// ═══════════════════════════════════════
		// OFERECER QUEST
		// ═══════════════════════════════════════
		
		mes "Quest em etapas sequenciais!";
		mes "Complete em ordem!";
		mes " ";
		mes "^FFD700Etapas:^000000";
		mes "1. Matar 10 Porings";
		mes "2. Coletar 20 Jellopy";
		mes "3. Visitar Geffen";
		mes "4. Atingir Level 30";
		mes "5. Retornar para recompensa";
		next;
		
		if (select("Aceitar:Recusar") == 2) {
			mes "Volte depois!";
			close;
		}
		
		setquest 60602;
		@quest_60602_step = 1;  // Etapa inicial
		
		mes "^00FF00Quest aceita!^000000";
		mes " ";
		mes "^0000FFEtapa 1:^000000 Mate 10 Porings";
		close;
	}
	
	// ═══════════════════════════════════════
	// EM PROGRESSO - SISTEMA DE ETAPAS
	// ═══════════════════════════════════════
	
	if (.@status == 0 || .@status == 1) {
		switch (@quest_60602_step) {
		case 1:  // ETAPA 1: Caça
			mes "^0000FFEtapa 1 de 5^000000";
			mes "Mate 10 Porings!";
			next;
			
			.@hunt = checkquest(60602, HUNTING);
			
			if (.@hunt != 2) {
				mes "Continue caçando!";
				mes "Veja progresso em Alt+U";
				close;
			}
			
			// Etapa completa!
			mes "^00FF00Etapa 1 completa!^000000";
			
			getexp 5000, 2500;
			@quest_60602_step = 2;
			
			mes " ";
			mes "^0000FFEtapa 2:^000000 Colete 20 Jellopy";
			close;
			
		case 2:  // ETAPA 2: Coleta
			mes "^0000FFEtapa 2 de 5^000000";
			mes "Colete 20 Jellopy!";
			next;
			
			.@count = countitem(909);
			
			if (.@count < 20) {
				mes "Jellopy: " + .@count + "/20";
				mes "Continue coletando!";
				close;
			}
			
			mes "^00FF00Etapa 2 completa!^000000";
			
			getexp 5000, 2500;
			@quest_60602_step = 3;
			
			mes " ";
			mes "^0000FFEtapa 3:^000000 Visite Geffen";
			close;
			
		case 3:  // ETAPA 3: Localização
			mes "^0000FFEtapa 3 de 5^000000";
			mes "Visite Geffen!";
			next;
			
			if (strcharinfo(3) != "geffen") {
				mes "Vá para Geffen!";
				close;
			}
			
			mes "^00FF00Etapa 3 completa!^000000";
			
			getexp 5000, 2500;
			@quest_60602_step = 4;
			
			mes " ";
			mes "^0000FFEtapa 4:^000000 Atinja Level 30";
			close;
			
		case 4:  // ETAPA 4: Nível
			mes "^0000FFEtapa 4 de 5^000000";
			mes "Atinja Base Level 30!";
			next;
			
			if (BaseLevel < 30) {
				mes "Level atual: " + BaseLevel;
				mes "Continue treinando!";
				close;
			}
			
			mes "^00FF00Etapa 4 completa!^000000";
			
			getexp 5000, 2500;
			@quest_60602_step = 5;
			
			mes " ";
			mes "^0000FFEtapa 5 (FINAL):^000000";
			mes "Volte para recompensa final!";
			close;
			
		case 5:  // ETAPA 5: Final
			mes "^FF0000【 ETAPA FINAL 】^000000";
			mes " ";
			mes "Parabéns por completar";
			mes "todas as etapas!";
			next;
			
			// Consumir itens
			delitem 909, 20;
			
			// Recompensa final
			getexp 50000, 25000;
			getitem 512, 50;
			Zeny += 50000;
			
			completequest 60602;
			@quest_60602_step = 0;
			
			mes "╔════════════════════════════════╗";
			mes "║  ✓ QUEST SEQUENCIAL COMPLETA!  ║";
			mes "╠════════════════════════════════╣";
			mes "║  Todas as 5 etapas finalizadas!║";
			mes "║  Recompensa épica recebida!    ║";
			mes "╚════════════════════════════════╝";
			
			announce "━━ Quest Sequencial completa! ━━", bc_self | bc_green;
			
			close;
		}
	}
	
	// ═══════════════════════════════════════
	// COMPLETA
	// ═══════════════════════════════════════
	
	if (.@status == 2) {
		mes "Quest já completa!";
		mes "Parabéns pelas 5 etapas!";
		close;
	}
}
```

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Não Mostrar Progresso

```javascript
// ✗ PROBLEMA:
if (.@obj1 && .@obj2 && .@obj3) {
	// Player não vê o que falta!
}
```

```javascript
// ✓ CORRETO:
mes (.@obj1 ? "^00FF00✓^000000" : "^FF0000✗^000000") + " Objetivo 1";
mes (.@obj2 ? "^00FF00✓^000000" : "^FF0000✗^000000") + " Objetivo 2";
mes (.@obj3 ? "^00FF00✓^000000" : "^FF0000✗^000000") + " Objetivo 3";
```

---

### Erro 2: Objectives Impossíveis

```javascript
// ✗ PROBLEMA:
if (BaseLevel >= 99 && countitem(999999) >= 1000) {
	// Impossível!
}
```

```javascript
// ✓ CORRETO:
// Objectives realistas e balanceados
if (BaseLevel >= 30 && countitem(909) >= 20) {
	// Viável!
}
```

---

### Erro 3: Esquecer de Consumir Itens

```javascript
// ✗ PROBLEMA:
if (countitem(909) >= 50) {
	completequest 60600;
	// Não deletou os itens!
}
```

```javascript
// ✓ CORRETO:
if (countitem(909) >= 50) {
	delitem 909, 50;  // CONSUMIR!
	completequest 60600;
}
```

---

## 🎮 Exercícios Práticos

### Desafio 1: Básico - Quest com 3 Objectives

**Objetivo:** Quest simples multi-objetivo

**Requisitos:**
- 3 objectives obrigatórios
- Feedback visual (✓ e ✗)
- Contador de progresso

---

### Desafio 2: Intermediário - Quest com Bônus

**Objetivo:** 1 obrigatório + 2 opcionais

**Requisitos:**
- 1 objective obrigatório
- 2 objectives opcionais (bônus)
- Recompensas extras por bônus

---

### Desafio 3: Avançado - Quest Sequencial de 7 Etapas

**Objetivo:** Chain longa sequencial

**Requisitos:**
- 7 etapas em ordem
- Recompensa por cada etapa
- Recompensa final épica
- Sistema de etapas com @variable

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **Múltiplos objectives** em uma quest  
✅ Objectives **obrigatórios** vs **opcionais**  
✅ Objectives **sequenciais** (etapas)  
✅ Objectives **paralelos** (ordem livre)  
✅ **Feedback visual** (✓/✗)  
✅ **Contador de progresso** (X/Y)  
✅ Sistema de bônus  
✅ Tracking com variáveis  

### Checklist de Verificação

- [ ] Sei criar quest multi-objetivo?
- [ ] Entendo objectives opcionais?
- [ ] Posso fazer quest sequencial?
- [ ] Sei mostrar progresso visual?
- [ ] Lembro de consumir itens?

---

## 🔗 Próximos Passos

**Próxima Aula:** [Hunting Quests Avançadas - Tracking de Mobs](aula-08-hunting.md)

Na próxima aula você aprenderá:
- Hunting quests com quest_db.yml
- Múltiplos mobs em uma quest
- Contadores manuais com OnNPCKillEvent
- Sistema progressivo de hunting
- Recompensas por kill

**Prepare-se para:** Dominar quests de caça!

---

**[→ Próxima Aula: Hunting Quests](aula-08-hunting.md)**

[← Aula Anterior: erasequest e changequest](aula-06-erase-change.md) | [Voltar ao Módulo 7](README.md) | [📚 Índice Geral](../README.md)
