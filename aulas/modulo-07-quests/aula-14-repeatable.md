# Aula 14: Repeatable Quests - Sistemas de Repetição e Replay Value

## 🎯 Objetivo da Aula

Dominar sistemas de quests repetíveis com cooldowns, limitações, streak bonus e quest boards para criar experiências com alto replay value.

**Duração estimada:** 2h  
**Nível:** Intermediário-Avançado  
**Pré-requisito:** Aulas 01-13 completas

---

## 📖 Por Que Isso Importa?

Repeatable quests são essenciais para **retenção de players** e economia do servidor!

**Quests únicas (one-time):**
- ⚠️ Jogador completa e esquece
- ⚠️ Sem replay value
- ⚠️ Baixa retenção
- ⚠️ Conteúdo se esgota rápido

**Repeatable quests profissionais:**
- ✅ Players retornam diariamente
- ✅ Economia balanceada
- ✅ Conteúdo inesgotável
- ✅ Streak incentiva hábito
- ✅ Sistema profissional!

### Analogia do Mundo Real

```
QUEST ÚNICA:                 REPEATABLE QUEST:
┌────────────────────┐      ┌──────────────────────────┐
│ Faça 1x e pronto   │      │ Daily: 1x por dia        │
│ Nunca mais         │  VS  │ → Players retornam       │
│ Sem replay         │      │ → Streak bonus           │
│                    │      │ → Economia estável       │
└────────────────────┘      │ → RETENÇÃO!              │
                            └──────────────────────────┘
```

**Repeatable quests** = Longevidade do servidor!

---

## 💡 Tipos de Repeatable Quests

```
TIPOS DE REPETIÇÃO:
═══════════════════

1. DAILY
   → 1x por dia
   → Reset às 00:00
   → checkquest + PLAYTIME (86400s)

2. WEEKLY
   → 1x por semana
   → Reset domingo 00:00
   → PLAYTIME (604800s)

3. COOLDOWN CUSTOM
   → X horas entre repetições
   → gettimetick para tracking
   → Flexível

4. LIMITADA
   → X vezes no total
   → Variável permanente
   → Recompensas finais

5. INFINITA
   → Sem limite
   → Tracking opcional
   → Economy sink

6. STREAK/COMBO
   → Bônus por fazer seguido
   → Incentiva daily login
   → Multiplicadores crescentes
```

### Tabela de Tempos Comuns

| Duração | Segundos | Uso Típico |
|---------|----------|------------|
| **5 minutos** | 300 | Cooldown curto |
| **1 hora** | 3600 | Cooldown médio |
| **3 horas** | 10800 | Cooldown longo |
| **1 dia** | 86400 | Daily quest |
| **7 dias** | 604800 | Weekly quest |

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Básico - Daily Quest com Reset Automático

**Objetivo:** Quest diária que reseta às 00:00.

```javascript
//═══════════════════════════════════════════════════════════
// DAILY QUEST (ID: 61400)
//═══════════════════════════════════════════════════════════
// quest_db.yml: TimeLimit: 86400 (24 horas)

prontera,150,150,4	script	Daily Quest	4_M_BARBER	{
	mes "[Daily Quest]";
	
	.@status = checkquest(61400);
	.@time = checkquest(61400, PLAYTIME);
	
	if (.@status == -1) {
		// ═══════════════════════════════════════
		// PRIMEIRA VEZ
		// ═══════════════════════════════════════
		
		mes "Daily quest disponível!";
		mes " ";
		mes "^FFFF00Objetivo:^000000";
		mes "• Matar 30 Porings";
		mes " ";
		mes "^0000FFReset: Diário (00:00)^000000";
		mes " ";
		mes "^00FF00Recompensa:^000000";
		mes "• 10,000 Base EXP";
		mes "• 5,000 Job EXP";
		mes "• 10 Red Potions";
		next;
		
		if (select("Aceitar:Recusar") == 2) {
			mes "Volte amanhã!";
			close;
		}
		
		setquest 61400;
		
		mes "^00FF00Daily quest aceita!^000000";
		mes " ";
		mes "^808080Dica: Veja progresso em Alt+U^000000";
		close;
	}
	
	// ═══════════════════════════════════════
	// VERIFICAR COOLDOWN
	// ═══════════════════════════════════════
	
	if (.@time == 2) {
		mes "^FF0000Daily já completa hoje!^000000";
		mes " ";
		mes "Volte ^0000FFamanhã^000000 para fazer novamente!";
		mes " ";
		mes "^808080Reset automático às 00:00^000000";
		close;
	}
	
	// ═══════════════════════════════════════
	// EM PROGRESSO
	// ═══════════════════════════════════════
	
	if (.@status == 0 || .@status == 1) {
		mes "Daily em progresso!";
		next;
		
		.@hunt = checkquest(61400, HUNTING);
		
		if (.@hunt != 2) {
			mes "Continue caçando!";
			mes "Veja progresso em Alt+U";
			close;
		}
		
		// ✓ COMPLETO!
		
		mes "^00FF00Objetivo completo!^000000";
		next;
		
		// Recompensas
		getexp 10000, 5000;
		getitem 512, 10;
		
		// ─────────────────────────────────
		// RESETAR PARA COOLDOWN DIÁRIO
		// ─────────────────────────────────
		
		erasequest 61400;  // Remove atual
		setquest 61400;    // Adiciona com cooldown de 24h
		
		// Tracking (opcional)
		#daily_quest_count++;
		
		mes "^00FF00Daily completa!^000000";
		mes " ";
		mes "Volte ^0000FFamanhã^000000 para fazer novamente!";
		mes " ";
		mes "Total de dailies: ^0000FF" + #daily_quest_count + "^000000";
		
		announce "━━ Daily Quest completa! ━━", bc_self | bc_green;
		
		close;
	}
	
	// ═══════════════════════════════════════
	// EM COOLDOWN
	// ═══════════════════════════════════════
	
	if (.@status == 2) {
		mes "^FF0000Daily em cooldown!^000000";
		mes "Volte amanhã!";
		close;
	}
}
```

---

## 🔍 Análise Linha por Linha (Daily Pattern)

```javascript
.@time = checkquest(61400, PLAYTIME);

if (.@time == 2) {
	// Cooldown ativo
```
**→** **PLAYTIME flag:** Verifica tempo  
**→** Retorna 2 = cooldown ativo (já fez hoje)  
**→** **CRÍTICO** para daily/weekly quests

```javascript
erasequest 61400;
setquest 61400;
```
**→** **PADRÃO DAILY:**  
**→** 1. erasequest = Remove quest atual (completa)  
**→** 2. setquest = Adiciona novamente COM cooldown de 24h  
**→** Cooldown definido no quest_db.yml (TimeLimit: 86400)

---

### Exemplo 2: Intermediário - Streak Bonus System

**Objetivo:** Daily com multiplicador por fazer seguido.

```javascript
//═══════════════════════════════════════════════════════════
// STREAK BONUS SYSTEM (ID: 61401)
//═══════════════════════════════════════════════════════════

prontera,155,150,4	script	Streak Master	4_F_SISTER	{
	mes "[Mestre de Streak]";
	
	// ═══════════════════════════════════════
	// MOSTRAR STREAK ATUAL
	// ═══════════════════════════════════════
	
	if (#quest_streak < 0) #quest_streak = 0;
	
	mes "Sequência atual: ^0000FF" + #quest_streak + " dias^000000";
	mes " ";
	
	// Calcular bônus
	.@bonus_percent = #quest_streak * 10;  // +10% por dia
	
	if (.@bonus_percent > 100) {
		.@bonus_percent = 100;  // Cap em +100%
	}
	
	if (.@bonus_percent > 0) {
		mes "Bônus ativo: ^00FF00+" + .@bonus_percent + "%^000000";
		mes " ";
	}
	
	.@status = checkquest(61401);
	
	if (.@status == -1) {
		// ═══════════════════════════════════════
		// OFERECER QUEST
		// ═══════════════════════════════════════
		
		mes "Daily Quest com Streak Bonus!";
		mes " ";
		mes "^FFD700Sistema:^000000";
		mes "• Cada dia seguido: ^00FF00+10% EXP^000000";
		mes "• Máximo: ^FF0000+100%^000000 (10 dias)";
		mes "• Perde se não fizer por 1 dia";
		mes " ";
		mes "^FFFF00Objetivo:^000000";
		mes "• Matar 20 Porings";
		mes " ";
		mes "^00FF00Recompensa Base:^000000";
		mes "• 20,000 Base EXP";
		mes "• 10,000 Job EXP";
		next;
		
		if (select("Aceitar:Recusar") == 2) {
			mes "Volte depois!";
			close;
		}
		
		setquest 61401;
		#streak_last_day = gettime(DT_DAYOFYEAR);
		
		mes "^00FF00Quest aceita!^000000";
		mes "Comece seu streak!";
		close;
	}
	
	// ═══════════════════════════════════════
	// EM PROGRESSO
	// ═══════════════════════════════════════
	
	if (.@status == 0 || .@status == 1) {
		.@hunt = checkquest(61401, HUNTING);
		
		if (.@hunt != 2) {
			mes "Complete a caça!";
			close;
		}
		
		// ✓ COMPLETO!
		
		mes "^00FF00Objetivo completo!^000000";
		next;
		
		// ─────────────────────────────────
		// VERIFICAR STREAK
		// ─────────────────────────────────
		
		.@today = gettime(DT_DAYOFYEAR);
		.@day_diff = .@today - #streak_last_day;
		
		if (.@day_diff > 1) {
			// Perdeu o streak!
			#quest_streak = 0;
			
			mes "^FF0000Streak perdido!^000000";
			mes " ";
			mes "Você não fez por mais de 1 dia.";
			mes "Streak resetado para 0.";
			next;
		}
		
		// ─────────────────────────────────
		// CALCULAR RECOMPENSAS COM STREAK
		// ─────────────────────────────────
		
		.@base_exp = 20000;
		.@job_exp = 10000;
		
		// Aplicar streak bonus
		.@multiplier = 100 + .@bonus_percent;
		.@base_exp = .@base_exp * .@multiplier / 100;
		.@job_exp = .@job_exp * .@multiplier / 100;
		
		mes "^FFD700Recompensas:^000000";
		mes " ";
		mes "Base EXP: ^00FF00" + .@base_exp + "^000000";
		mes "Job EXP: ^00FF00" + .@job_exp + "^000000";
		mes " ";
		mes "Streak: ^0000FF" + #quest_streak + " dias^000000";
		mes "Bônus: ^00FF00+" + .@bonus_percent + "%^000000";
		next;
		
		// Aplicar recompensas
		getexp .@base_exp, .@job_exp;
		getitem 512, 10;
		
		completequest 61401;
		
		// ─────────────────────────────────
		// INCREMENTAR STREAK
		// ─────────────────────────────────
		
		#quest_streak++;
		
		if (#quest_streak > 10) {
			#quest_streak = 10;  // Cap em 10
		}
		
		#streak_last_day = .@today;
		
		mes "^00FF00Recompensas recebidas!^000000";
		mes " ";
		mes "^0000FFNovo Streak: " + #quest_streak + " dias^000000";
		
		// Milestones
		if (#quest_streak == 7) {
			next;
			mes "^FF0000⚡ 7 DIAS DE STREAK! ⚡^000000";
			mes "Bônus especial!";
			
			getitem 512, 70;
			Zeny += 70000;
			
		} else if (#quest_streak >= 10) {
			next;
			mes "╔════════════════════════════════╗";
			mes "║  ⚡ MÁXIMO STREAK! ⚡           ║";
			mes "╠════════════════════════════════╣";
			mes "║  +100% de recompensas!         ║";
			mes "╚════════════════════════════════╝";
		}
		
		close;
	}
	
	// ═══════════════════════════════════════
	// COMPLETA
	// ═══════════════════════════════════════
	
	if (.@status == 2) {
		mes "Quest completa!";
		mes " ";
		mes "Volte ^0000FFamanhã^000000 para manter o streak!";
		mes " ";
		mes "^FF0000Não perca o streak!^000000";
		close;
	}
}
```

---

## 🔍 Análise Linha por Linha (Streak System)

```javascript
.@today = gettime(DT_DAYOFYEAR);
.@day_diff = .@today - #streak_last_day;

if (.@day_diff > 1) {
	// Perdeu o streak!
	#quest_streak = 0;
```
**→** Verificar se player fez ontem  
**→** Se passou mais de 1 dia, perde streak  
**→** **IMPORTANTE:** Incentiva daily login!

```javascript
.@multiplier = 100 + .@bonus_percent;
.@base_exp = .@base_exp * .@multiplier / 100;
```
**→** Calcular multiplicador (100% = base, +50% = 150%)  
**→** Aplicar ao EXP base  
**→** **Pattern** para qualquer tipo de bonus

```javascript
#quest_streak++;

if (#quest_streak > 10) {
	#quest_streak = 10;  // Cap
```
**→** Incrementar streak  
**→** **IMPORTANTE:** Cap em máximo (evita overflow)  
**→** Define teto de recompensa

---

### Exemplo 3: Avançado - Quest Board com Múltiplas Repeatable

**Objetivo:** Sistema de quest board com múltiplas opções.

```javascript
//═══════════════════════════════════════════════════════════
// QUEST BOARD SYSTEM (IDs: 61410-61412)
//═══════════════════════════════════════════════════════════

prontera,160,150,4	script	Quest Board	4_BOARD3	{
	mes "[Quadro de Quests]";
	mes "Escolha uma quest repetível!";
	next;
	
	switch (select("^00FF00Quest Fácil^000000 (5min):^FFFF00Quest Média^000000 (15min):^FF0000Quest Difícil^000000 (30min):^808080Estatísticas^000000:Sair")) {
		case 1:
			// ═══════════════════════════════════════
			// QUEST FÁCIL
			// ═══════════════════════════════════════
			
			mes "^00FF00Quest Fácil^000000";
			mes "Cooldown: 5 minutos";
			mes " ";
			mes "^FFFF00Objetivo:^000000";
			mes "• Mate 10 Porings";
			mes " ";
			mes "^00FF00Recompensa:^000000";
			mes "• 5,000 EXP";
			mes "• 5 Potions";
			next;
			
			// ─────────────────────────────────
			// VERIFICAR COOLDOWN
			// ─────────────────────────────────
			
			.@now = gettimetick(2);
			
			if (#board_easy_last > 0) {
				.@elapsed = .@now - #board_easy_last;
				
				if (.@elapsed < 300) {
					.@remaining = 300 - .@elapsed;
					.@min = .@remaining / 60;
					.@sec = .@remaining % 60;
					
					mes "^FF0000Cooldown: " + .@min + "m " + .@sec + "s^000000";
					close;
				}
			}
			
			if (select("Aceitar:Cancelar") == 2) {
				close;
			}
			
			setquest 61410;
			@board_easy_kills = 0;
			
			mes "^00FF00Quest aceita!^000000";
			close;
			
		case 2:
			// ═══════════════════════════════════════
			// QUEST MÉDIA
			// ═══════════════════════════════════════
			
			mes "^FFFF00Quest Média^000000";
			mes "Cooldown: 15 minutos";
			mes " ";
			mes "^FFFF00Objetivo:^000000";
			mes "• Mate 30 monstros";
			mes " ";
			mes "^00FF00Recompensa:^000000";
			mes "• 20,000 EXP";
			mes "• 20 Potions";
			next;
			
			.@now = gettimetick(2);
			
			if (#board_medium_last > 0) {
				.@elapsed = .@now - #board_medium_last;
				
				if (.@elapsed < 900) {
					.@remaining = 900 - .@elapsed;
					.@min = .@remaining / 60;
					
					mes "^FF0000Cooldown: " + .@min + " minutos^000000";
					close;
				}
			}
			
			if (select("Aceitar:Cancelar") == 2) {
				close;
			}
			
			setquest 61411;
			@board_medium_kills = 0;
			
			mes "^00FF00Quest aceita!^000000";
			close;
			
		case 3:
			// ═══════════════════════════════════════
			// QUEST DIFÍCIL
			// ═══════════════════════════════════════
			
			mes "^FF0000Quest Difícil^000000";
			mes "Cooldown: 30 minutos";
			mes " ";
			mes "^FFFF00Objetivo:^000000";
			mes "• Mate 100 monstros";
			mes " ";
			mes "^00FF00Recompensa:^000000";
			mes "• 100,000 EXP";
			mes "• 100 Potions";
			mes "• 100,000 Zeny";
			next;
			
			.@now = gettimetick(2);
			
			if (#board_hard_last > 0) {
				.@elapsed = .@now - #board_hard_last;
				
				if (.@elapsed < 1800) {
					.@remaining = 1800 - .@elapsed;
					.@min = .@remaining / 60;
					
					mes "^FF0000Cooldown: " + .@min + " minutos^000000";
					close;
				}
			}
			
			if (select("Aceitar:Cancelar") == 2) {
				close;
			}
			
			setquest 61412;
			@board_hard_kills = 0;
			
			mes "^00FF00Quest aceita!^000000";
			close;
			
		case 4:
			// ═══════════════════════════════════════
			// ESTATÍSTICAS
			// ═══════════════════════════════════════
			
			mes "^0000FFEstatísticas de Quests^000000";
			mes "━━━━━━━━━━━━━━━━━━━━";
			mes " ";
			mes "Quest Fácil: ^00FF00" + #board_easy_count + "x^000000";
			mes "Quest Média: ^FFFF00" + #board_medium_count + "x^000000";
			mes "Quest Difícil: ^FF0000" + #board_hard_count + "x^000000";
			mes " ";
			mes "Total: ^0000FF" + (#board_easy_count + #board_medium_count + #board_hard_count) + " quests^000000";
			close;
			
		case 5:
			mes "Até mais!";
			close;
	}
}

// Completar quests do board
prontera,160,155,4	script	Quest Completer	4_M_BARBER	{
	mes "[Entregador]";
	mes "Completou alguma quest?";
	next;
	
	// Quest fácil
	.@easy = checkquest(61410);
	
	if (.@easy == 1 || .@easy == 0) {
		if (@board_easy_kills >= 10) {
			mes "^00FF00Quest Fácil completa!^000000";
			
			getexp 5000, 2500;
			getitem 512, 5;
			
			completequest 61410;
			
			#board_easy_last = gettimetick(2);
			#board_easy_count++;
			@board_easy_kills = 0;
			
			mes "Recompensas recebidas!";
			close;
		}
	}
	
	// Quest média
	.@medium = checkquest(61411);
	
	if (.@medium == 1 || .@medium == 0) {
		if (@board_medium_kills >= 30) {
			mes "^FFFF00Quest Média completa!^000000";
			
			getexp 20000, 10000;
			getitem 512, 20;
			
			completequest 61411;
			
			#board_medium_last = gettimetick(2);
			#board_medium_count++;
			@board_medium_kills = 0;
			
			mes "Recompensas recebidas!";
			close;
		}
	}
	
	// Quest difícil
	.@hard = checkquest(61412);
	
	if (.@hard == 1 || .@hard == 0) {
		if (@board_hard_kills >= 100) {
			mes "^FF0000Quest Difícil completa!^000000";
			
			getexp 100000, 50000;
			getitem 512, 100;
			Zeny += 100000;
			
			completequest 61412;
			
			#board_hard_last = gettimetick(2);
			#board_hard_count++;
			@board_hard_kills = 0;
			
			mes "Recompensas épicas recebidas!";
			close;
		}
	}
	
	mes "Você não completou nenhuma quest ainda!";
	close;
}

// Trackers para quest board
-	script	BoardQuestTracker	-1,{
end;

OnNPCKillEvent:
	// Easy
	if (checkquest(61410) == 1 || checkquest(61410) == 0) {
		if (@board_easy_kills < 10) {
			@board_easy_kills++;
			dispbottom "Quest Fácil: " + @board_easy_kills + "/10";
		}
	}
	
	// Medium
	if (checkquest(61411) == 1 || checkquest(61411) == 0) {
		if (@board_medium_kills < 30) {
			@board_medium_kills++;
			
			if (@board_medium_kills % 5 == 0) {
				dispbottom "Quest Média: " + @board_medium_kills + "/30";
			}
		}
	}
	
	// Hard
	if (checkquest(61412) == 1 || checkquest(61412) == 0) {
		if (@board_hard_kills < 100) {
			@board_hard_kills++;
			
			if (@board_hard_kills % 10 == 0) {
				dispbottom "Quest Difícil: " + @board_hard_kills + "/100";
			}
		}
	}
	
	end;
}
```

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Não Mostrar Cooldown Restante

```javascript
// ✗ PROBLEMA:
if (.@elapsed < 300) {
	mes "Em cooldown!";
	// Player não sabe quanto falta
}
```

```javascript
// ✓ CORRETO:
if (.@elapsed < 300) {
	.@remaining = 300 - .@elapsed;
	.@min = .@remaining / 60;
	.@sec = .@remaining % 60;
	mes "Cooldown: " + .@min + "m " + .@sec + "s";
}
```

---

### Erro 2: Esquecer de Limpar Variáveis

```javascript
// ✗ PROBLEMA:
completequest 61400;
// @kills ainda tem valor antigo!
```

```javascript
// ✓ CORRETO:
completequest 61400;
@kills = 0;
@start_time = 0;
```

---

### Erro 3: Confundir TimeLimit

```javascript
// ✗ PROBLEMA:
// TimeLimit: 30 (no quest_db)
// Pensa que é 30 minutos, mas é 30 segundos!
```

```javascript
// ✓ CORRETO:
// TimeLimit SEMPRE em segundos!
// 30 min = 1800 segundos
// 1 dia = 86400 segundos
```

---

## 🎮 Exercícios Práticos

### Desafio 1: Básico - Daily Quest Simples

**Objetivo:** Daily com reset automático

**Requisitos:**
- Usar checkquest + PLAYTIME
- erasequest + setquest pattern
- Feedback de cooldown
- Tracking de quantas vezes fez

---

### Desafio 2: Intermediário - Weekly Quest

**Objetivo:** Weekly com progresso complexo

**Requisitos:**
- Cooldown de 7 dias
- Múltiplos objectives
- Sistema de progresso
- Reset domingo 00:00

---

### Desafio 3: Avançado - Quest Board de 5 Quests

**Objetivo:** Board com múltiplas repeatable

**Requisitos:**
- 5 quests diferentes
- Cooldowns variados
- Estatísticas de progresso
- Sistema unificado

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **Daily/Weekly** quests (erasequest + setquest)  
✅ **checkquest + PLAYTIME** flag  
✅ **Streak bonus** system  
✅ **Cooldown customizado** com gettimetick  
✅ Quest boards  
✅ Tracking de repetições  
✅ Milestones (7 dias, 30 dias, etc)  
✅ Cálculo de tempo restante  

### Checklist de Verificação

- [ ] Sei fazer daily reset?
- [ ] Entendo PLAYTIME flag?
- [ ] Posso criar streak system?
- [ ] Sei calcular cooldown?
- [ ] Mostro tempo restante?

---

## 🔗 Próximos Passos

**Próxima Aula:** [Quest Database - quest_db.yml](aula-15-quest-db.md)

Na próxima aula você aprenderá:
- Estrutura do quest_db.yml
- Configurar hunting targets
- TimeLimit no database
- Organização de IDs
- Best practices

**Prepare-se para:** Configurar quests no servidor!

---

**[→ Próxima Aula: Quest Database](aula-15-quest-db.md)**

[← Aula Anterior: Party Quests](aula-13-party-quests.md) | [Voltar ao Módulo 7](README.md) | [📚 Índice Geral](../README.md)
