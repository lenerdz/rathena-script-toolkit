# Aula 09: Time Limit Quests - Temporizadores e Cooldowns

## 🎯 Objetivo da Aula

Dominar quests com limites de tempo, cooldowns diários/semanais, e mecânicas temporais avançadas com `checkquest + PLAYTIME`.

**Duração estimada:** 2h  
**Nível:** Intermediário-Avançado  
**Pré-requisito:** Aulas 01-08 completas

---

## 📖 Por Que Isso Importa?

Tempo adiciona **urgência e emoção**! Transforma quests comuns em desafios:

**Quest sem tempo:**
- ⚠️ Sem pressão
- ⚠️ Player procrastina
- ⚠️ Baixo engagement

**Quest com mecânicas temporais:**
- ✅ Urgência e emoção
- ✅ Recompensas por velocidade
- ✅ Daily/Weekly para replay
- ✅ Cooldowns para economia
- ✅ Desafios reais!

### Analogia do Mundo Real

```
SEM TEMPO:                   COM TEMPO:
┌────────────────────┐      ┌──────────────────────────┐
│ "Entregue a pizza" │      │ "Entregue em 30 minutos" │
│ → Sem pressa       │  VS  │ → Grátis se atrasar!     │
│ → Sem emoção       │      │ → Bônus se rápido!       │
└────────────────────┘      │ → URGÊNCIA REAL!         │
                            └──────────────────────────┘
```

**Tempo** = Emoção e desafio!

---

## 💡 Tipos de Mecânicas Temporais

```
MECÂNICAS TEMPORAIS:
════════════════════

1. LIMITE (Time Limit)
   → Tempo máximo para completar
   → Falha se passar
   → checkquest(ID, PLAYTIME) == 1

2. COOLDOWN
   → Tempo mínimo entre repetições
   → Daily/Weekly
   → checkquest(ID, PLAYTIME) == 2

3. COUNTDOWN
   → Timer visual decrescente
   → Cria tensão
   → gettimetick + variável

4. HORÁRIO ESPECÍFICO
   → Quest disponível em horários
   → gettime(DT_HOUR)
   → Ex: 18:00-22:00

5. BÔNUS POR VELOCIDADE
   → Recompensas extras se rápido
   → Ranks (S/A/B/C)
   → gettimetick para medir
```

---

## 📝 Configuração no quest_db.yml

```yaml
# Quest com limite de 30 minutos
- Id: 60900
  Title: Timed Challenge
  TimeLimit: 1800  # 30 minutos (em segundos)
  Targets:
    - Mob: PORING
      Count: 50

# Quest com cooldown de 24 horas (daily)
- Id: 60901
  Title: Daily Hunt
  TimeLimit: 86400  # 24 horas
  Targets:
    - Mob: PORING
      Count: 30
```

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Básico - Quest com Limite de Tempo

**Objetivo:** Quest que expira após 30 minutos.

```javascript
//═══════════════════════════════════════════════════════════
// QUEST COM LIMITE DE TEMPO (ID: 60900)
//═══════════════════════════════════════════════════════════
// quest_db.yml: TimeLimit: 1800 (30 minutos)

prontera,150,150,4	script	Timed Challenge	4_M_BARBER	{
	mes "[Desafio Cronometrado]";
	
	.@status = checkquest(60900);
	.@time = checkquest(60900, PLAYTIME);
	
	if (.@status == -1) {
		// ═══════════════════════════════════════
		// OFERECER QUEST
		// ═══════════════════════════════════════
		
		mes "Desafio contra o relógio!";
		mes " ";
		mes "^FFD700Objetivo:^000000";
		mes "• Matar 50 Porings";
		mes " ";
		mes "^FFFF00LIMITE: 30 minutos^000000";
		mes " ";
		mes "^00FF00Recompensa:^000000";
		mes "• 50,000 Base EXP";
		mes "• 25,000 Job EXP";
		mes "• Bônus se < 15 min";
		next;
		
		if (select("Aceitar:Recusar") == 2) {
			mes "Volte quando estiver pronto!";
			close;
		}
		
		setquest 60900;
		@quest_timed_start = gettimetick(2);
		
		mes "^00FF00Desafio aceito!^000000";
		mes " ";
		mes "⏰ ^FF0000Você tem 30 minutos!^000000";
		mes "O timer começou!";
		
		announce "━━ Desafio cronometrado iniciado! ━━", bc_self | bc_yellow;
		
		close;
	}
	
	// ═══════════════════════════════════════
	// EM PROGRESSO
	// ═══════════════════════════════════════
	
	if (.@status == 0 || .@status == 1) {
		// ─────────────────────────────────
		// VERIFICAR SE TEMPO EXPIROU
		// ─────────────────────────────────
		
		if (.@time == 1) {
			mes "^FF0000⏰ TEMPO ESGOTADO!^000000";
			mes " ";
			mes "Você não completou o";
			mes "desafio a tempo!";
			next;
			
			mes "[Desafio]";
			mes "Quest ^FF0000FALHOU^000000!";
			mes " ";
			mes "Quer tentar novamente?";
			next;
			
			if (select("Sim, tentar de novo:Não, cancelar") == 2) {
				erasequest 60900;
				@quest_timed_start = 0;
				
				mes "Cancelado.";
				close;
			}
			
			// RETRY
			erasequest 60900;
			setquest 60900;
			@quest_timed_start = gettimetick(2);
			
			mes "^00FF00Nova tentativa!^000000";
			mes "Boa sorte desta vez!";
			close;
		}
		
		// ─────────────────────────────────
		// MOSTRAR TEMPO RESTANTE
		// ─────────────────────────────────
		
		.@now = gettimetick(2);
		.@elapsed = .@now - @quest_timed_start;
		.@remaining = 1800 - .@elapsed;  // 1800s = 30min
		
		.@min = .@remaining / 60;
		.@sec = .@remaining % 60;
		
		mes "⏰ Tempo: ^FFFF00" + .@min + ":" + (.@sec < 10 ? "0" : "") + .@sec + "^000000";
		mes " ";
		
		// ─────────────────────────────────
		// VERIFICAR PROGRESSO
		// ─────────────────────────────────
		
		.@hunt = checkquest(60900, HUNTING);
		
		if (.@hunt == 2) {
			// ✓ COMPLETO!
			
			mes "^00FF00OBJETIVO COMPLETO!^000000";
			mes "Dentro do tempo!";
			next;
			
			// ─────────────────────────────────
			// CALCULAR BÔNUS POR VELOCIDADE
			// ─────────────────────────────────
			
			.@exp_base = 50000;
			.@exp_job = 25000;
			
			if (.@elapsed < 900) {  // Menos de 15 min
				mes "^FF0000⚡ ULTRA RÁPIDO! ⚡^000000";
				mes "Bônus: ^00FF00+100% EXP^000000";
				
				.@exp_base *= 2;
				.@exp_job *= 2;
				.@rank$ = "S";
				
			} else if (.@elapsed < 1200) {  // Menos de 20 min
				mes "^0000FF⚡ MUITO RÁPIDO! ⚡^000000";
				mes "Bônus: ^00FF00+50% EXP^000000";
				
				.@exp_base = .@exp_base * 3 / 2;
				.@exp_job = .@exp_job * 3 / 2;
				.@rank$ = "A";
				
			} else {
				mes "^00FF00Completo!^000000";
				.@rank$ = "B";
			}
			
			next;
			
			// Aplicar recompensas
			getexp .@exp_base, .@exp_job;
			getitem 512, 30;
			
			completequest 60900;
			@quest_timed_start = 0;
			
			mes "╔════════════════════════════════╗";
			mes "║  ✓ DESAFIO COMPLETO!           ║";
			mes "╠════════════════════════════════╣";
			mes "║  Rank: " + .@rank$ + "                        ║";
			mes "║  Base EXP: " + .@exp_base + "         ║";
			mes "║  Job EXP: " + .@exp_job + "          ║";
			mes "╚════════════════════════════════╝";
			
			announce "━━ Desafio completo - Rank " + .@rank$ + "! ━━", bc_self | bc_green;
			
		} else {
			mes "Continue caçando!";
			mes "^FF0000O tempo está passando!^000000";
		}
		
		close;
	}
	
	// ═══════════════════════════════════════
	// COMPLETA
	// ═══════════════════════════════════════
	
	if (.@status == 2) {
		mes "Desafio já completo!";
		mes "Parabéns pelo tempo!";
		close;
	}
}
```

---

### Exemplo 2: Intermediário - Daily Quest com Cooldown

**Objetivo:** Quest diária que reseta às 00:00.

```javascript
//═══════════════════════════════════════════════════════════
// DAILY QUEST (ID: 60901)
//═══════════════════════════════════════════════════════════
// quest_db.yml: TimeLimit: 86400 (24 horas)

prontera,155,150,4	script	Daily Master	4_F_SISTER	{
	mes "[Mestre Daily]";
	
	.@status = checkquest(60901);
	.@time = checkquest(60901, PLAYTIME);
	
	if (.@status == -1) {
		// ═══════════════════════════════════════
		// PRIMEIRA VEZ
		// ═══════════════════════════════════════
		
		mes "Quest diária disponível!";
		mes " ";
		mes "^FFD700Objetivo:^000000";
		mes "• Matar 30 Porings";
		mes " ";
		mes "^0000FFReset: Diário (00:00)^000000";
		mes " ";
		mes "^00FF00Recompensa:^000000";
		mes "• 5,000 Base EXP";
		mes "• 2,500 Job EXP";
		mes "• 10 Apples";
		next;
		
		if (select("Aceitar:Não") == 2) {
			mes "Volte amanhã!";
			close;
		}
		
		setquest 60901;
		
		mes "^00FF00Daily quest aceita!^000000";
		close;
	}
	
	// ═══════════════════════════════════════
	// VERIFICAR COOLDOWN
	// ═══════════════════════════════════════
	
	if (.@time == 2) {
		mes "^FF0000Daily já completa hoje!^000000";
		mes " ";
		mes "Volte amanhã para fazer novamente!";
		mes " ";
		mes "^808080(Reset automático às 00:00)^000000";
		close;
	}
	
	// ═══════════════════════════════════════
	// EM PROGRESSO
	// ═══════════════════════════════════════
	
	if (.@status == 0 || .@status == 1) {
		mes "Como está a caçada diária?";
		next;
		
		.@hunt = checkquest(60901, HUNTING);
		
		if (.@hunt == 2) {
			// ✓ COMPLETO!
			
			mes "^00FF00Perfeito!^000000";
			mes "Daily completa!";
			next;
			
			// Recompensa
			getexp 5000, 2500;
			getitem 512, 10;
			
			// ─────────────────────────────────
			// RESET PARA COOLDOWN DIÁRIO
			// ─────────────────────────────────
			
			erasequest 60901;   // Remove atual
			setquest 60901;     // Adiciona com cooldown de 24h
			
			mes "^00FF00Recompensas recebidas!^000000";
			mes " ";
			mes "Volte ^0000FFamanhã^000000 para";
			mes "fazer novamente!";
			
			announce "━━ Daily Quest completa! ━━", bc_self | bc_green;
			
		} else {
			mes "Continue caçando!";
			mes " ";
			mes "Progresso: Veja em Alt+U";
		}
		
		close;
	}
	
	// ═══════════════════════════════════════
	// EM COOLDOWN
	// ═══════════════════════════════════════
	
	if (.@status == 2) {
		mes "Daily já completa!";
		mes "Volte amanhã!";
		close;
	}
}
```

---

## 🔍 Análise Linha por Linha (Daily Pattern)

```javascript
.@time = checkquest(60901, PLAYTIME);

if (.@time == 2) {
	// Cooldown ativo
```
**→** **PLAYTIME flag** verifica tempo  
**→** Retorna 2 = cooldown ativo (já fez hoje)  
**→** **CRÍTICO** para daily quests!

```javascript
erasequest 60901;
setquest 60901;
```
**→** **PADRÃO DAILY:** Erase + Set  
**→** Remove quest atual (completa)  
**→** Adiciona novamente COM cooldown de 24h  
**→** Cooldown definido no quest_db.yml (TimeLimit: 86400)

---

### Exemplo 3: Avançado - Weekly Quest com Countdown Visual

**Objetivo:** Quest semanal com feedback de tempo real.

```javascript
//═══════════════════════════════════════════════════════════
// WEEKLY QUEST COM COUNTDOWN (ID: 60902)
//═══════════════════════════════════════════════════════════
// quest_db.yml: TimeLimit: 604800 (7 dias)

prontera,160,150,4	script	Weekly Master	4_M_SAGE_C	{
	mes "[Mestre Semanal]";
	
	.@status = checkquest(60902);
	.@time = checkquest(60902, PLAYTIME);
	
	if (.@status == -1) {
		// ═══════════════════════════════════════
		// PRIMEIRA VEZ
		// ═══════════════════════════════════════
		
		mes "Quest semanal disponível!";
		mes "Grande recompensa!";
		mes " ";
		mes "^FFD700Objetivo:^000000";
		mes "• Matar 200 monstros";
		mes " ";
		mes "^0000FFReset: Semanal (Domingos 00:00)^000000";
		mes " ";
		mes "^00FF00Recompensa:^000000";
		mes "• 250,000 Base EXP";
		mes "• 125,000 Job EXP";
		mes "• 100 Apples";
		mes "• 50,000 Zeny";
		next;
		
		if (select("Aceitar:Recusar") == 2) {
			mes "Volte na próxima semana!";
			close;
		}
		
		setquest 60902;
		@weekly_kills = 0;
		@weekly_start = gettimetick(2);
		
		mes "^00FF00Weekly quest aceita!^000000";
		mes "Você tem 1 semana!";
		close;
	}
	
	// ═══════════════════════════════════════
	// VERIFICAR COOLDOWN
	// ═══════════════════════════════════════
	
	if (.@time == 2) {
		mes "^FF0000Weekly já completa!^000000";
		mes " ";
		
		// ─────────────────────────────────
		// CALCULAR TEMPO ATÉ RESET
		// ─────────────────────────────────
		
		// Próximo domingo 00:00
		.@today = gettime(DT_DAYOFWEEK);
		.@days_until_sunday = (7 - .@today) % 7;
		
		if (.@days_until_sunday == 0) {
			.@days_until_sunday = 7;
		}
		
		mes "Reset em: ^0000FF" + .@days_until_sunday + " dia(s)^000000";
		mes " ";
		mes "^808080(Domingos às 00:00)^000000";
		close;
	}
	
	// ═══════════════════════════════════════
	// EM PROGRESSO
	// ═══════════════════════════════════════
	
	if (.@status == 0 || .@status == 1) {
		// ─────────────────────────────────
		// MOSTRAR PROGRESSO E TEMPO
		// ─────────────────────────────────
		
		mes "^0000FFWeekly em progresso!^000000";
		mes " ";
		
		// Progresso de kills
		mes "Monstros: ^FFFF00" + @weekly_kills + "/200^000000";
		mes " ";
		
		// Tempo decorrido
		.@elapsed = gettimetick(2) - @weekly_start;
		.@elapsed_hours = .@elapsed / 3600;
		
		mes "Tempo: ^808080" + .@elapsed_hours + "h^000000";
		next;
		
		// ─────────────────────────────────
		// VERIFICAR COMPLETUDE
		// ─────────────────────────────────
		
		if (@weekly_kills < 200) {
			mes "Continue caçando!";
			mes "Você tem tempo!";
			close;
		}
		
		// ✓ COMPLETO!
		
		mes "^00FF00OBJETIVO COMPLETO!^000000";
		next;
		
		// Calcular tempo total
		.@total_time = gettimetick(2) - @weekly_start;
		.@total_hours = .@total_time / 3600;
		
		// Recompensa épica
		getexp 250000, 125000;
		getitem 512, 100;
		Zeny += 50000;
		
		// ─────────────────────────────────
		// RESET PARA COOLDOWN SEMANAL
		// ─────────────────────────────────
		
		erasequest 60902;
		setquest 60902;
		
		@weekly_kills = 0;
		@weekly_start = 0;
		
		mes "╔════════════════════════════════╗";
		mes "║  ✓ WEEKLY QUEST COMPLETA!      ║";
		mes "╠════════════════════════════════╣";
		mes "║  Tempo: " + .@total_hours + "h             ║";
		mes "║  Recompensas épicas!           ║";
		mes "╚════════════════════════════════╝";
		
		announce "━━ Weekly Quest completa! ━━", bc_self | bc_blue;
		
		close;
	}
	
	// ═══════════════════════════════════════
	// COMPLETA
	// ═══════════════════════════════════════
	
	if (.@status == 2) {
		mes "Weekly completa!";
		mes "Volte na próxima semana!";
		close;
	}
}

// Tracker para weekly
-	script	WeeklyQuestTracker	-1,{
end;

OnNPCKillEvent:
	if (checkquest(60902) != 1 && checkquest(60902) != 0) end;
	
	if (@weekly_kills < 200) {
		@weekly_kills++;
		
		// Feedback a cada 10 kills
		if (@weekly_kills % 10 == 0) {
			dispbottom "Weekly: " + @weekly_kills + "/200";
		}
		
		if (@weekly_kills >= 200) {
			announce "━━ Weekly completa! Volte ao NPC! ━━", bc_self | bc_blue;
		}
	}
	
	end;
}
```

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Confundir TimeLimit

```javascript
// ✗ PROBLEMA:
// TimeLimit: 30 (no quest_db)
// Pensa que é 30 minutos, mas é 30 segundos!
```

```javascript
// ✓ CORRETO:
// TimeLimit SEMPRE em segundos!
// 30 min = 1800 segundos
// 1 hora = 3600 segundos
// 1 dia = 86400 segundos
```

---

### Erro 2: Não Verificar PLAYTIME

```javascript
// ✗ PROBLEMA:
if (checkquest(60900) == 1) {
	// Pode estar expirada!
}
```

```javascript
// ✓ CORRETO:
.@time = checkquest(60900, PLAYTIME);
if (.@time == 1) {
	// EXPIROU!
	erasequest 60900;
}
```

---

### Erro 3: Esquecer Erase em Daily

```javascript
// ✗ PROBLEMA:
completequest 60901;
// Não reseta! Player não pode refazer
```

```javascript
// ✓ CORRETO:
erasequest 60901;
setquest 60901;  // Reset com cooldown
```

---

## 🎮 Exercícios Práticos

### Desafio 1: Básico - Quest com 10 Minutos

**Objetivo:** Timed quest simples

**Requisitos:**
- 10 minutos de limite
- Falhar se expirar
- Permitir retry

---

### Desafio 2: Intermediário - Daily com 3 Opções

**Objetivo:** Daily com escolha de objetivo

**Requisitos:**
- 3 tipos de caça (player escolhe)
- Reset diário
- Cooldown de 24h

---

### Desafio 3: Avançado - Weekend Quest

**Objetivo:** Quest apenas em finais de semana

**Requisitos:**
- Disponível Sexta 18:00 - Domingo 23:59
- Verificar dia e hora
- Cooldown até próximo fim de semana

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **checkquest + PLAYTIME** - verificar tempo  
✅ **TimeLimit** no quest_db.yml  
✅ **Daily pattern:** erase + set  
✅ **Weekly quests** com cooldown longo  
✅ Countdown visual com gettimetick  
✅ Bônus por velocidade (ranks)  
✅ Quests por horário específico  
✅ Cálculo de tempo restante  

### Checklist de Verificação

- [ ] Sei configurar TimeLimit?
- [ ] Entendo PLAYTIME flag?
- [ ] Posso fazer daily reset?
- [ ] Sei calcular tempo restante?
- [ ] Entendo ranks por velocidade?

---

## 🔗 Próximos Passos

**Próxima Aula:** [Reward Systems - Recompensas Avançadas](aula-10-rewards.md)

Na próxima aula você aprenderá:
- Sistemas de recompensa complexos
- Recompensas aleatórias (loot box)
- Recompensas por performance
- Escolha de recompensa
- Streak bonus

**Prepare-se para:** Criar sistemas de reward profissionais!

---

**[→ Próxima Aula: Reward Systems](aula-10-rewards.md)**

[← Aula Anterior: Hunting Quests](aula-08-hunting.md) | [Voltar ao Módulo 7](README.md) | [📚 Índice Geral](../README.md)
