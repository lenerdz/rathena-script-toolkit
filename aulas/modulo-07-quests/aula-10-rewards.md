# Aula 10: Reward Systems - Sistemas de Recompensa Avançados

## 🎯 Objetivo da Aula

Dominar sistemas complexos de recompensas: aleatórias, progressivas, por performance, escolha do player e streak bonus para criar experiências engajantes.

**Duração estimada:** 2h  
**Nível:** Avançado  
**Pré-requisito:** Aulas 01-09 completas

---

## 📖 Por Que Isso Importa?

Recompensas são a **motivação principal** do player! Recompensas chatas = quit:

**Recompensas básicas:**
- ⚠️ Sempre iguais
- ⚠️ Previsíveis
- ⚠️ Chatas
- ⚠️ Baixo replay value

**Recompensas avançadas:**
- ✅ Elemento surpresa
- ✅ Skill rewarded
- ✅ Escolha do player
- ✅ Streak incentiva replay
- ✅ Economia balanceada!

### Analogia do Mundo Real

```
REWARD BÁSICO:               REWARD AVANÇADO:
┌────────────────────┐      ┌──────────────────────────┐
│ "Ganhe $10"        │      │ "Ganhe:"                 │
│                    │  VS  │ • $10 fixo +             │
│ Sempre igual       │      │ • Loot box (0-100$) +    │
│ Previsível         │      │ • Bônus velocidade +     │
│                    │      │ • Streak multiplier!     │
└────────────────────┘      └──────────────────────────┘
```

**Reward systems** = Engajamento e replay!

---

## 💡 Tipos de Reward Systems

```
SISTEMAS DE RECOMPENSA:
═══════════════════════

1. FIXA
   → Sempre igual
   → getexp 10000, 5000

2. ALEATÓRIA (Loot Box)
   → rand() para raridade
   → Comum/Raro/Épico/Lendário

3. POR PERFORMANCE
   → Baseada em tempo/score
   → Ranks: S/A/B/C

4. ESCOLHA DO PLAYER
   → Menu de opções
   → EXP vs Zeny vs Itens

5. PROGRESSIVA
   → Aumenta a cada nível
   → Exponencial ou linear

6. STREAK BONUS
   → Multiplier por fazer seguido
   → Incentiva daily login
```

### Anatomia de um Reward System

```
SISTEMA COMPLETO:
═════════════════

Base Reward (fixo)
    ↓
+ Bonus por Performance
    ↓
+ Bonus por Streak
    ↓
+ Random Bonus
    ↓
= REWARD FINAL
```

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Intermediário - Recompensa Aleatória (Loot Box)

**Objetivo:** Quest com recompensa surpresa.

```javascript
//═══════════════════════════════════════════════════════════
// QUEST COM RECOMPENSA ALEATÓRIA (ID: 61000)
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Loot Box Quest	4_M_BARBER	{
	mes "[Quest Misteriosa]";
	
	.@status = checkquest(61000);
	
	if (.@status == -1) {
		// ═══════════════════════════════════════
		// OFERECER QUEST
		// ═══════════════════════════════════════
		
		mes "Quest com recompensa misteriosa!";
		mes " ";
		mes "^FFD700Objetivo:^000000";
		mes "• Matar 30 Porings";
		mes " ";
		mes "^FFFF00Recompensas Possíveis:^000000";
		mes " ";
		mes "^808080[Comum 50%]^000000 10 Apples";
		mes "^0000FF[Raro 30%]^000000 25 Apples + 5k EXP";
		mes "^FF00FF[Épico 15%]^000000 50 Apples + 20k EXP";
		mes "^FF0000[Lendário 5%]^000000 100 Apples + 100k EXP!";
		next;
		
		if (select("Aceitar:Recusar") == 2) {
			mes "Volte quando quiser!";
			close;
		}
		
		setquest 61000;
		
		mes "^00FF00Quest aceita!^000000";
		mes "Boa sorte!";
		close;
	}
	
	// ═══════════════════════════════════════
	// EM PROGRESSO
	// ═══════════════════════════════════════
	
	if (.@status == 0 || .@status == 1) {
		.@hunt = checkquest(61000, HUNTING);
		
		if (.@hunt != 2) {
			mes "Complete a caça!";
			close;
		}
		
		// ✓ COMPLETO!
		
		mes "^00FF00Objetivo completo!^000000";
		mes " ";
		mes "Abrindo baú de recompensas...";
		next;
		
		// ─────────────────────────────────
		// SISTEMA DE RARIDADE
		// ─────────────────────────────────
		
		.@roll = rand(1, 100);
		
		// Base reward (sempre)
		getexp 10000, 5000;
		Zeny += 5000;
		
		// Random reward
		if (.@roll <= 5) {
			// ★★★ LENDÁRIO (5%)
			mes "╔════════════════════════════════╗";
			mes "║  ★★★ LENDÁRIO! ★★★             ║";
			mes "╚════════════════════════════════╝";
			
			getitem 512, 100;
			getexp 100000, 50000;
			
			.@rarity$ = "Lendário";
			.@color$ = "^FF0000";
			
		} else if (.@roll <= 20) {
			// ★★ ÉPICO (15%)
			mes "╔════════════════════════════════╗";
			mes "║  ★★ ÉPICO! ★★                  ║";
			mes "╚════════════════════════════════╝";
			
			getitem 512, 50;
			getexp 20000, 10000;
			
			.@rarity$ = "Épico";
			.@color$ = "^FF00FF";
			
		} else if (.@roll <= 50) {
			// ★ RARO (30%)
			mes "╔════════════════════════════════╗";
			mes "║  ★ RARO!                       ║";
			mes "╚════════════════════════════════╝";
			
			getitem 512, 25;
			getexp 5000, 2500;
			
			.@rarity$ = "Raro";
			.@color$ = "^0000FF";
			
		} else {
			// COMUM (50%)
			mes "╔════════════════════════════════╗";
			mes "║  Comum                         ║";
			mes "╚════════════════════════════════╝";
			
			getitem 512, 10;
			
			.@rarity$ = "Comum";
			.@color$ = "^808080";
		}
		
		completequest 61000;
		
		next;
		
		mes "^00FF00Recompensas recebidas!^000000";
		mes " ";
		mes "Raridade: " + .@color$ + .@rarity$ + "^000000";
		
		announce "━━ Loot Box: " + .@rarity$ + "! ━━", bc_self | bc_blue;
		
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
```

---

### Exemplo 2: Avançado - Streak Bonus System

**Objetivo:** Multiplicador por fazer quests seguidas.

```javascript
//═══════════════════════════════════════════════════════════
// STREAK BONUS SYSTEM (ID: 61001)
//═══════════════════════════════════════════════════════════

prontera,155,150,4	script	Streak Master	4_F_SISTER	{
	mes "[Mestre de Streak]";
	
	// ═══════════════════════════════════════
	// MOSTRAR STREAK ATUAL
	// ═══════════════════════════════════════
	
	if (#quest_streak < 0) #quest_streak = 0;
	
	mes "Sequência atual: ^0000FF" + #quest_streak + "^000000";
	mes " ";
	
	// Calcular bônus
	.@bonus_percent = #quest_streak * 10;
	
	if (.@bonus_percent > 100) {
		.@bonus_percent = 100;
	}
	
	if (.@bonus_percent > 0) {
		mes "Bônus ativo: ^00FF00+" + .@bonus_percent + "%^000000";
		mes " ";
	}
	
	.@status = checkquest(61001);
	
	if (.@status == -1) {
		// ═══════════════════════════════════════
		// OFERECER QUEST
		// ═══════════════════════════════════════
		
		mes "Quest com streak bonus!";
		mes " ";
		mes "^FFD700Sistema:^000000";
		mes "• Cada quest seguida: +10%";
		mes "• Máximo: +100% (10 streaks)";
		mes "• Perde se não fizer por 1 dia";
		mes " ";
		mes "^00FF00Recompensa Base:^000000";
		mes "• 20,000 Base EXP";
		mes "• 10,000 Job EXP";
		next;
		
		if (select("Aceitar:Recusar") == 2) {
			mes "Volte depois!";
			close;
		}
		
		setquest 61001;
		#streak_last_day = gettime(DT_DAYOFYEAR);
		
		mes "^00FF00Quest aceita!^000000";
		close;
	}
	
	// ═══════════════════════════════════════
	// EM PROGRESSO
	// ═══════════════════════════════════════
	
	if (.@status == 0 || .@status == 1) {
		.@hunt = checkquest(61001, HUNTING);
		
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
			mes "Você não fez por mais de 1 dia.";
			mes " ";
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
		mes "Streak: ^0000FF" + #quest_streak + "^000000";
		mes "Bônus: ^00FF00+" + .@bonus_percent + "%^000000";
		next;
		
		// Aplicar recompensas
		getexp .@base_exp, .@job_exp;
		getitem 512, 10;
		
		completequest 61001;
		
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
		mes "^0000FFNovo Streak: " + #quest_streak + "^000000";
		
		if (#quest_streak >= 10) {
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
		mes "Volte amanhã para manter o streak!";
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
**→** Pattern para qualquer tipo de bonus

```javascript
#quest_streak++;

if (#quest_streak > 10) {
	#quest_streak = 10;  // Cap
```
**→** Incrementar streak  
**→** **IMPORTANTE:** Cap em máximo (evita overflow)

---

### Exemplo 3: Avançado - Escolha de Recompensa com Performance

**Objetivo:** Player escolhe tipo + bônus por velocidade.

```javascript
//═══════════════════════════════════════════════════════════
// REWARD CHOICE + PERFORMANCE (ID: 61002)
//═══════════════════════════════════════════════════════════

prontera,160,150,4	script	Choice + Performance	4_M_SAGE_C	{
	mes "[Recompensa Personalizada]";
	
	.@status = checkquest(61002);
	.@time = checkquest(61002, PLAYTIME);
	
	if (.@status == -1) {
		// ═══════════════════════════════════════
		// OFERECER QUEST
		// ═══════════════════════════════════════
		
		mes "Quest customizável!";
		mes " ";
		mes "^FFD700Objetivo:^000000";
		mes "• Matar 100 monstros";
		mes " ";
		mes "^FFFF00Tempo: 30 minutos^000000";
		mes " ";
		mes "^0000FFEscolha ao completar:^000000";
		mes "• Foco em EXP";
		mes "• Foco em Zeny";
		mes "• Foco em Itens";
		mes " ";
		mes "^00FF00+ Bônus por velocidade!^000000";
		next;
		
		if (select("Aceitar:Recusar") == 2) {
			mes "Volte depois!";
			close;
		}
		
		setquest 61002;
		@quest_choice_start = gettimetick(2);
		@quest_choice_kills = 0;
		
		mes "^00FF00Quest aceita!^000000";
		mes "Corra!";
		close;
	}
	
	// ═══════════════════════════════════════
	// EM PROGRESSO
	// ═══════════════════════════════════════
	
	if (.@status == 0 || .@status == 1) {
		// ─────────────────────────────────
		// VERIFICAR TEMPO LIMITE
		// ─────────────────────────────────
		
		if (.@time == 1) {
			mes "^FF0000Tempo esgotado!^000000";
			mes "Quest falhou!";
			
			erasequest 61002;
			@quest_choice_start = 0;
			@quest_choice_kills = 0;
			
			close;
		}
		
		// ─────────────────────────────────
		// VERIFICAR KILLS
		// ─────────────────────────────────
		
		mes "Progresso: ^0000FF" + @quest_choice_kills + "/100^000000";
		next;
		
		if (@quest_choice_kills < 100) {
			mes "Continue caçando!";
			close;
		}
		
		// ✓ OBJETIVO COMPLETO!
		
		mes "^00FF00OBJETIVO COMPLETO!^000000";
		next;
		
		// ─────────────────────────────────
		// CALCULAR PERFORMANCE
		// ─────────────────────────────────
		
		.@elapsed = gettimetick(2) - @quest_choice_start;
		.@minutes = .@elapsed / 60;
		
		mes "Tempo: ^0000FF" + .@minutes + " minutos^000000";
		mes " ";
		
		// Determinar rank
		if (.@minutes < 10) {
			mes "Rank: ^FF0000S^000000 (+100% bônus)";
			.@perf_multiplier = 200;  // 2x
		} else if (.@minutes < 15) {
			mes "Rank: ^0000FFA^000000 (+75% bônus)";
			.@perf_multiplier = 175;  // 1.75x
		} else if (.@minutes < 20) {
			mes "Rank: ^00FF00B^000000 (+50% bônus)";
			.@perf_multiplier = 150;  // 1.5x
		} else if (.@minutes < 25) {
			mes "Rank: ^FFFF00C^000000 (+25% bônus)";
			.@perf_multiplier = 125;  // 1.25x
		} else {
			mes "Rank: ^808080D^000000 (sem bônus)";
			.@perf_multiplier = 100;  // 1x
		}
		
		next;
		
		// ─────────────────────────────────
		// ESCOLHA DE RECOMPENSA
		// ─────────────────────────────────
		
		mes "Escolha seu foco:";
		next;
		
		switch (select("Foco em EXP:Foco em Zeny:Foco em Itens")) {
		case 1:  // EXP
			.@base = 100000;
			.@job = 50000;
			.@zeny = 5000;
			.@items = 10;
			
			mes "Você escolheu ^0000FFEXP^000000!";
			break;
			
		case 2:  // Zeny
			.@base = 10000;
			.@job = 5000;
			.@zeny = 100000;
			.@items = 10;
			
			mes "Você escolheu ^00FF00ZENY^000000!";
			break;
			
		case 3:  // Itens
			.@base = 10000;
			.@job = 5000;
			.@zeny = 5000;
			.@items = 100;
			
			mes "Você escolheu ^FFFF00ITENS^000000!";
			break;
		}
		
		next;
		
		// ─────────────────────────────────
		// APLICAR PERFORMANCE MULTIPLIER
		// ─────────────────────────────────
		
		.@base = .@base * .@perf_multiplier / 100;
		.@job = .@job * .@perf_multiplier / 100;
		.@zeny = .@zeny * .@perf_multiplier / 100;
		.@items = .@items * .@perf_multiplier / 100;
		
		// Aplicar recompensas
		getexp .@base, .@job;
		Zeny += .@zeny;
		getitem 512, .@items;
		
		completequest 61002;
		@quest_choice_start = 0;
		@quest_choice_kills = 0;
		
		mes "╔════════════════════════════════╗";
		mes "║  ✓ RECOMPENSAS RECEBIDAS!      ║";
		mes "╠════════════════════════════════╣";
		mes "║  Base EXP: " + .@base + "        ║";
		mes "║  Job EXP: " + .@job + "         ║";
		mes "║  Zeny: " + .@zeny + "            ║";
		mes "║  Itens: " + .@items + "              ║";
		mes "╚════════════════════════════════╝";
		
		close;
	}
	
	// ═══════════════════════════════════════
	// COMPLETA
	// ═══════════════════════════════════════
	
	if (.@status == 2) {
		mes "Quest completa!";
		close;
	}
}

// Tracker para choice quest
-	script	ChoiceQuestTracker	-1,{
end;

OnNPCKillEvent:
	if (checkquest(61002) == 1 || checkquest(61002) == 0) {
		if (@quest_choice_kills < 100) {
			@quest_choice_kills++;
			
			if (@quest_choice_kills % 10 == 0) {
				dispbottom "Progresso: " + @quest_choice_kills + "/100";
			}
			
			if (@quest_choice_kills >= 100) {
				announce "━━ 100 kills! Volte ao NPC! ━━", bc_self | bc_green;
			}
		}
	}
	
	end;
}
```

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Não Validar Peso

```javascript
// ✗ PROBLEMA:
getitem 512, 1000;
// Inventário pode estar cheio!
```

```javascript
// ✓ CORRETO:
if (checkweight(512, 1000)) {
	getitem 512, 1000;
} else {
	mes "^FF0000Inventário cheio!^000000";
}
```

---

### Erro 2: Recompensas Desbalanceadas

```javascript
// ✗ PROBLEMA:
getexp 1, 1;  // Muito baixo!
getexp 9999999999, 9999999999;  // Muito alto!
```

```javascript
// ✓ CORRETO:
// Considerar level do player
.@exp = BaseLevel * BaseLevel * 50;
getexp .@exp, .@exp / 2;
```

---

### Erro 3: Não Dar Feedback

```javascript
// ✗ PROBLEMA:
getexp 50000, 25000;
// Player não vê quanto ganhou!
```

```javascript
// ✓ CORRETO:
getexp 50000, 25000;
mes "✓ 50,000 Base EXP recebido!";
mes "✓ 25,000 Job EXP recebido!";
```

---

## 🎮 Exercícios Práticos

### Desafio 1: Básico - Loot Box Simples

**Objetivo:** Quest com 3 raridades

**Requisitos:**
- Comum 60%, Raro 30%, Épico 10%
- Recompensas diferentes por raridade
- Feedback visual

---

### Desafio 2: Intermediário - Performance Ranks

**Objetivo:** 5 ranks por tempo (S/A/B/C/D)

**Requisitos:**
- Calcular tempo
- 5 faixas de bônus
- Feedback de rank

---

### Desafio 3: Avançado - Sistema Completo

**Objetivo:** Combo de tudo

**Requisitos:**
- Streak bonus
- Performance ranks
- Escolha de recompensa
- Loot box no final

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **Recompensas aleatórias** (loot box)  
✅ **Performance-based** rewards (ranks)  
✅ **Escolha do player** (customização)  
✅ **Streak bonus** system  
✅ **Progressive rewards** (níveis)  
✅ Multiplicadores e fórmulas  
✅ Feedback visual rico  
✅ Balanceamento de economia  

### Checklist de Verificação

- [ ] Sei criar loot box?
- [ ] Entendo performance ranks?
- [ ] Posso fazer streak bonus?
- [ ] Sei calcular multiplicadores?
- [ ] Lembro de validar peso?

---

## 🔗 Próximos Passos

**Próxima Aula:** [Quest Requirements - Sistema de Requisitos](aula-11-requirements.md)

Na próxima aula você aprenderá:
- Requisitos de level, classe, itens
- Validação antes de aceitar
- Party requirements
- Quest prerequisites
- Equipment requirements

**Prepare-se para:** Controlar acesso às quests!

---

**[→ Próxima Aula: Quest Requirements](aula-11-requirements.md)**

[← Aula Anterior: Time Limit Quests](aula-09-time-limit.md) | [Voltar ao Módulo 7](README.md) | [📚 Índice Geral](../README.md)
