# Aula 06: OnNPCKillEvent - Eventos de Kill de Monstros

## 🎯 Objetivo da Aula

Dominar o evento OnNPCKillEvent para criar sistemas de caça rewarding, tracking de kills, bounty hunting, kill streaks e integração com quests de hunting.

**Duração estimada:** 2h  
**Nível:** Intermediário-Avançado  
**Pré-requisito:** Aulas 01-05 completas

---

## 📖 Por Que Isso Importa?

Matar monstros é a **atividade principal** em MMORPGs! OnNPCKillEvent permite você tornar cada kill significativo:

**Servidor sem tracking de kills:**
- ❌ Kills são apenas números de EXP
- ❌ Sem senso de progresso
- ❌ Grinding mecânico e entediante
- ❌ Nenhuma recompensa especial

**Servidor com sistema de kills:**
- ✅ Cada kill conta para algo
- ✅ Milestones e achievements
- ✅ Streaks e combos recompensadores
- ✅ Bounties e quests dinâmicas
- ✅ Caça torna-se envolvente!

### Analogia do Mundo Real

```
TRABALHO SEM FEEDBACK:       TRABALHO COM PROGRESSO:
┌────────────────────┐      ┌──────────────────────────┐
│ Fazer tarefas      │      │ ✓ Task 1 completa (+10%)│
│ Sem contagem       │ VS   │ ✓ Task 2 completa (+20%)│
│ Sem metas          │      │ ⚡ 10 tasks = Bônus!    │
│ Desmotivador       │      │ 🏆 50 tasks = Promoção! │
└────────────────────┘      │ Motivador e recompensador│
                            └──────────────────────────┘
```

**OnNPCKillEvent** = Sistema de progresso para caça de monstros!

---

## 💡 O Que é OnNPCKillEvent?

OnNPCKillEvent é um **label especial** executado automaticamente quando um jogador **mata um monstro (NPC)**.

### Quando é Disparado?

```
FLUXO DE KILL DE MONSTRO
========================

┌────────────────────────────┐
│ Player em combate          │
│ Monstro HP: 1,234 / 10,000 │
└──────────┬─────────────────┘
           ↓ (ataque fatal)
┌────────────────────────────┐
│ Monstro HP chega a 0       │
│ Monstro morre              │
└──────────┬─────────────────┘
           ↓
┌────────────────────────────┐
│ 🔔 OnNPCKillEvent DISPARA! │ ← Momento crítico
│ Executa para o killer      │
└──────────┬─────────────────┘
           ↓
┌────────────────────────────┐
│ Monstro some do mapa       │
│ Dropa loot (se tiver)      │
│ Timer de respawn inicia    │
└────────────────────────────┘
```

**Importante:** Dispara APENAS para quem deu o killing blow (último hit)!

---

## 🔍 Variáveis Especiais Disponíveis

```javascript
OnNPCKillEvent:
    // ID do monstro morto
    .@mob_id = killedrid;
    
    // Informações do monstro
    .@name$ = getmonsterinfo(.@mob_id, MOB_NAME);
    .@level = getmonsterinfo(.@mob_id, MOB_LV);
    .@hp = getmonsterinfo(.@mob_id, MOB_MAXHP);
    .@race = getmonsterinfo(.@mob_id, MOB_RACE);
    .@element = getmonsterinfo(.@mob_id, MOB_ELEMENT);
    
    // Informações do killer (você)
    .@killer$ = strcharinfo(0);
    .@killer_level = BaseLevel;
    
    end;
```

### Constantes getmonsterinfo()

```javascript
MOB_NAME      // Nome do monstro
MOB_LV        // Level
MOB_MAXHP     // HP máximo
MOB_BASEEXP   // Base EXP que dá
MOB_JOBEXP    // Job EXP que dá
MOB_ATK1      // Ataque mínimo
MOB_ATK2      // Ataque máximo
MOB_DEF       // Defesa
MOB_MDEF      // Defesa mágica
MOB_RACE      // Raça (0=Formless,1=Undead,2=Beast...)
MOB_ELEMENT   // Elemento (0=Neutral,1=Water,2=Earth...)
MOB_MODE      // Modo (agressivo, etc)
```

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Básico - Contador de Kills

**Objetivo:** Contar e informar kills do jogador.

```javascript
-	script	KillCounter	-1,{
end;

OnNPCKillEvent:
	// ═══════════════════════════════════════
	// CONTADORES
	// ═══════════════════════════════════════
	
	#total_mob_kills++;     // Total permanente
	@session_kills++;       // Sessão atual
	
	// ═══════════════════════════════════════
	// INFORMAÇÕES DO MONSTRO
	// ═══════════════════════════════════════
	
	.@mob_id = killedrid;
	.@mob_name$ = getmonsterinfo(.@mob_id, MOB_NAME);
	
	// ═══════════════════════════════════════
	// FEEDBACK
	// ═══════════════════════════════════════
	
	// A cada 10 kills, mostrar progresso
	if (#total_mob_kills % 10 == 0) {
		dispbottom "━━━━━━━━━━━━━━━━━━━━━━━━━━━";
		dispbottom "Total de Kills: ^00FF00" + #total_mob_kills + "^000000";
		dispbottom "Nesta sessão: ^0000FF" + @session_kills + "^000000";
		dispbottom "━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	}
	
	// ═══════════════════════════════════════
	// MILESTONES
	// ═══════════════════════════════════════
	
	// A cada 100 kills
	if (#total_mob_kills % 100 == 0) {
		announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_blue;
		announce "  🎯 " + #total_mob_kills + " KILLS TOTAIS!", bc_self | bc_blue;
		announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_blue;
		
		// Bônus por milestone
		getexp 10000, 5000;
		specialeffect2 EF_ENHANCE;
	}
	
	// ═══════════════════════════════════════
	// LOG
	// ═══════════════════════════════════════
	
	debugmes "[KILL] " + strcharinfo(0) + " matou " + .@mob_name$ + " (Total: " + #total_mob_kills + ")";
	
	end;
}
```

---

### Exemplo 2: Intermediário - Sistema de Bounty

**Objetivo:** Recompensas especiais por matar monstros específicos.

```javascript
-	script	BountySystem	-1,{
end;

OnInit:
	// ═══════════════════════════════════════
	// CONFIGURAR BOUNTIES
	// ═══════════════════════════════════════
	
	// Mob IDs com bounty
	setarray .bounty_mobs[0],
		1002,  // Poring
		1113,  // Drops
		1031,  // Poporing
		1096,  // Angeling
		1046;  // Doppelganger
	
	// Recompensas (EXP)
	setarray .bounty_exp[0],
		1000,
		2000,
		5000,
		50000,
		100000;
	
	// Recompensas (Zeny)
	setarray .bounty_zeny[0],
		500,
		1000,
		2500,
		25000,
		50000;
	
	// Nomes para display
	setarray .bounty_names$[0],
		"Poring",
		"Drops",
		"Poporing",
		"Angeling",
		"Doppelganger";
	
	debugmes "[BOUNTY] Sistema configurado com " + getarraysize(.bounty_mobs) + " bounties";
	
	end;

OnNPCKillEvent:
	// ═══════════════════════════════════════
	// VERIFICAR SE TEM BOUNTY
	// ═══════════════════════════════════════
	
	.@mob_id = killedrid;
	.@found = 0;
	.@index = -1;
	
	// Procurar na lista de bounties
	for (.@i = 0; .@i < getarraysize(.bounty_mobs); .@i++) {
		if (.bounty_mobs[.@i] == .@mob_id) {
			.@found = 1;
			.@index = .@i;
			break;
		}
	}
	
	// ═══════════════════════════════════════
	// PROCESSAR BOUNTY
	// ═══════════════════════════════════════
	
	if (.@found) {
		.@exp = .bounty_exp[.@index];
		.@zeny = .bounty_zeny[.@index];
		.@name$ = .bounty_names$[.@index];
		
		// Contador específico deste bounty
		.@bounty_key$ = "bounty_" + .@mob_id;
		setd "#" + .@bounty_key$, getd("#" + .@bounty_key$) + 1;
		.@count = getd("#" + .@bounty_key$);
		
		// Anúncio
		announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_yellow;
		announce "  💰 BOUNTY COMPLETADO!", bc_self | bc_yellow;
		announce "  " + .@name$, bc_self | bc_yellow;
		announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_yellow;
		
		sleep2 500;
		
		// Recompensas
		getexp .@exp, .@exp / 2;
		Zeny += .@zeny;
		
		// Efeito visual
		specialeffect2 EF_COIN;
		
		dispbottom "Recompensa de Bounty:";
		dispbottom "• " + .@exp + " Base EXP";
		dispbottom "• " + .@zeny + " Zeny";
		dispbottom "• Total caçados: " + .@count + "x";
		
		// Log
		debugmes "[BOUNTY] " + strcharinfo(0) + " completou bounty: " + .@name$ + " (Total: " + .@count + ")";
	}
	
	end;
}
```

---

### Exemplo 3: Avançado - Sistema Completo com Streaks

**Objetivo:** Sistema robusto com kill streaks, combos e achievements.

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA AVANÇADO DE KILL TRACKING
//═══════════════════════════════════════════════════════════

-	script	AdvancedKillSystem	-1,{
end;

OnNPCKillEvent:
	// ═══════════════════════════════════════
	// INFORMAÇÕES DO KILL
	// ═══════════════════════════════════════
	
	.@mob_id = killedrid;
	.@mob_name$ = getmonsterinfo(.@mob_id, MOB_NAME);
	.@mob_level = getmonsterinfo(.@mob_id, MOB_LV);
	.@mob_hp = getmonsterinfo(.@mob_id, MOB_MAXHP);
	
	// ═══════════════════════════════════════
	// CONTADORES GERAIS
	// ═══════════════════════════════════════
	
	#total_mob_kills++;
	@session_kills++;
	
	// Contador específico por mob
	.@mob_key$ = "kills_" + .@mob_id;
	setd "#" + .@mob_key$, getd("#" + .@mob_key$) + 1;
	.@mob_count = getd("#" + .@mob_key$);
	
	// ═══════════════════════════════════════
	// KILL STREAK SYSTEM
	// ═══════════════════════════════════════
	
	@kill_streak++;
	.@now = gettimetick(2);
	
	// Verificar tempo desde último kill
	if (@last_kill_time > 0) {
		.@time_diff = .@now - @last_kill_time;
		
		// Se passou mais de 30 segundos, resetar streak
		if (.@time_diff > 30) {
			if (@kill_streak > 5) {
				announce "Kill streak perdido: " + (@kill_streak - 1), bc_self | bc_yellow;
			}
			@kill_streak = 1;
		}
	}
	
	@last_kill_time = .@now;
	
	// Salvar melhor streak
	if (@kill_streak > #best_kill_streak) {
		#best_kill_streak = @kill_streak;
	}
	
	// ═══════════════════════════════════════
	// ANÚNCIOS DE STREAK
	// ═══════════════════════════════════════
	
	if (@kill_streak == 5) {
		announce strcharinfo(0) + " está em ^00FF00Kill Streak^000000! (5 kills)", bc_map | bc_blue;
		getexp 5000, 2500;
		
	} else if (@kill_streak == 10) {
		announce strcharinfo(0) + " está ^FFD700IMPARÁVEL^000000! (10 kills)", bc_map | bc_yellow;
		getexp 15000, 7500;
		specialeffect2 EF_TEIHIT3;
		
	} else if (@kill_streak == 20) {
		announce strcharinfo(0) + " é uma ^FF0000MÁQUINA DE MATAR^000000! (20 kills)", bc_all | bc_red;
		getexp 50000, 25000;
		specialeffect2 EF_LORD;
		
	} else if (@kill_streak == 50) {
		announce "═══════════════════════════════", bc_all | bc_red;
		announce strcharinfo(0) + " alcançou ^FF0000GODLIKE^000000!", bc_all | bc_red;
		announce "50 KILLS EM SEQUÊNCIA!", bc_all | bc_red;
		announce "═══════════════════════════════", bc_all | bc_red;
		
		getexp 200000, 100000;
		getitem 674, 10;  // 10x Mithril Coin
		specialeffect2 EF_MAXPOWER;
	}
	
	// ═══════════════════════════════════════
	// BÔNUS DE STREAK PROGRESSIVO
	// ═══════════════════════════════════════
	
	if (@kill_streak >= 10 && @kill_streak % 5 == 0) {
		.@bonus_exp = 1000 * (@kill_streak / 5);
		getexp .@bonus_exp, .@bonus_exp / 2;
		
		dispbottom "Streak Bonus: +" + .@bonus_exp + " EXP";
	}
	
	// ═══════════════════════════════════════
	// DETECÇÃO DE BOSS
	// ═══════════════════════════════════════
	
	if (.@mob_hp >= 100000) {
		// Boss detectado!
		#boss_kills++;
		
		announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_all | bc_yellow;
		announce strcharinfo(0) + " derrotou " + .@mob_name$ + "!", bc_all | bc_yellow;
		announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_all | bc_yellow;
		
		// Recompensa especial
		getexp 100000, 50000;
		getitem 512, 30;
		
		dispbottom "Boss Kill Bonus!";
		specialeffect2 EF_ANGEL;
	}
	
	// ═══════════════════════════════════════
	// MILESTONES GERAIS
	// ═══════════════════════════════════════
	
	if (#total_mob_kills % 100 == 0) {
		announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_blue;
		announce "  🎯 MILESTONE: " + #total_mob_kills + " KILLS!", bc_self | bc_blue;
		announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_blue;
		
		getexp 20000, 10000;
		specialeffect2 EF_ENHANCE;
	}
	
	// ═══════════════════════════════════════
	// ACHIEVEMENTS
	// ═══════════════════════════════════════
	
	// 1000 kills totais
	if (#total_mob_kills == 1000 && !#achievement_hunter_1k) {
		#achievement_hunter_1k = 1;
		
		announce "★ ACHIEVEMENT: Caçador Iniciante!", bc_self | bc_green;
		announce "1,000 monstros eliminados!", bc_self | bc_green;
		
		getexp 100000, 50000;
		getitem 674, 5;
	}
	
	// 10000 kills totais
	if (#total_mob_kills == 10000 && !#achievement_hunter_10k) {
		#achievement_hunter_10k = 1;
		
		announce "★★ ACHIEVEMENT: Caçador Veterano!", bc_self | bc_green;
		announce "10,000 monstros eliminados!", bc_self | bc_green;
		
		getexp 500000, 250000;
		getitem 674, 20;
	}
	
	// 100 kills do mesmo mob
	if (.@mob_count == 100) {
		announce "★ ESPECIALISTA EM " + .@mob_name$ + "!", bc_self | bc_blue;
		announce "100 kills deste monstro!", bc_self | bc_blue;
		
		getexp 50000, 25000;
	}
	
	// ═══════════════════════════════════════
	// INTEGRAÇÃO COM QUESTS
	// ═══════════════════════════════════════
	
	// Verificar se tem quest de hunting ativa
	if (@quest_hunting_active && @quest_hunting_mob == .@mob_id) {
		@quest_hunting_count++;
		
		dispbottom "Quest: ^00FF00" + @quest_hunting_count + "/" + @quest_hunting_target + "^000000 " + .@mob_name$;
		
		// Verificar se completou
		if (@quest_hunting_count >= @quest_hunting_target) {
			announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_green;
			announce "  🎉 QUEST COMPLETA!", bc_self | bc_green;
			announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_green;
			
			// Chamar conclusão da quest
			donpcevent "@quest_hunting::OnComplete";
			
			// Reset
			@quest_hunting_active = 0;
			@quest_hunting_mob = 0;
			@quest_hunting_count = 0;
		}
	}
	
	// ═══════════════════════════════════════
	// SISTEMA DE PONTOS
	// ═══════════════════════════════════════
	
	// Ganhar pontos baseado no level do mob
	.@points = (.@mob_level / 10) + 1;
	
	if (.@mob_hp >= 100000) {
		.@points *= 10;  // Boss vale 10x mais
	}
	
	#hunting_points += .@points;
	
	// ═══════════════════════════════════════
	// FEEDBACK VISUAL
	// ═══════════════════════════════════════
	
	// Mostrar streak atual se >= 3
	if (@kill_streak >= 3) {
		dispbottom "Kill Streak: ^FF0000" + @kill_streak + "^000000 (+" + (@kill_streak * 100) + "% bonus)";
	}
	
	// ═══════════════════════════════════════
	// LOG DETALHADO
	// ═══════════════════════════════════════
	
	debugmes "═══════════════════════════════════";
	debugmes "[KILL] Player: " + strcharinfo(0);
	debugmes "[KILL] Mob: " + .@mob_name$ + " (ID: " + .@mob_id + ", Lv " + .@mob_level + ")";
	debugmes "[KILL] Total Kills: " + #total_mob_kills;
	debugmes "[KILL] This Mob: " + .@mob_count + "x";
	debugmes "[KILL] Streak: " + @kill_streak;
	debugmes "═══════════════════════════════════";
	
	end;
}

// ═══════════════════════════════════════
// NPC DE ESTATÍSTICAS
// ═══════════════════════════════════════

prontera,170,150,4	script	Hunter Stats	4_M_ROGUE	{
	mes "[Estatísticas de Caça]";
	mes "Ver seu progresso?";
	next;
	
	mes "[Suas Estatísticas]";
	mes " ";
	mes "^FFD700Kills Gerais:^000000";
	mes "• Total de Kills: ^00FF00" + #total_mob_kills + "^000000";
	mes "• Boss Kills: ^FFD700" + #boss_kills + "^000000";
	mes "• Pontos de Caça: ^0000FF" + #hunting_points + "^000000";
	mes " ";
	mes "^FFD700Streaks:^000000";
	mes "• Melhor Streak: ^FF0000" + #best_kill_streak + "^000000";
	mes "• Streak Atual: " + (@kill_streak > 0 ? "^00FF00" + @kill_streak + "^000000" : "0");
	next;
	
	mes "[Top 5 Mobs Caçados]";
	mes " ";
	
	// Lista de mobs comuns para verificar
	setarray .@mobs[0], 1002, 1113, 1031, 1096, 1046;
	setarray .@names$[0], "Poring", "Drops", "Poporing", "Angeling", "Doppelganger";
	
	for (.@i = 0; .@i < 5; .@i++) {
		.@count = getd("#kills_" + .@mobs[.@i]);
		if (.@count > 0) {
			mes "• " + .@names$[.@i] + ": ^0000FF" + .@count + "x^000000";
		}
	}
	
	next;
	
	mes "[Achievements]";
	mes " ";
	
	if (#achievement_hunter_1k) {
		mes "^00FF00✓^000000 Caçador Iniciante (1K)";
	} else {
		mes "^999999✗ Caçador Iniciante (1K)^000000";
	}
	
	if (#achievement_hunter_10k) {
		mes "^00FF00✓^000000 Caçador Veterano (10K)";
	} else {
		mes "^999999✗ Caçador Veterano (10K)^000000";
	}
	
	close;
}
```

---

## 🔍 Análise Linha por Linha (Kill Streak)

```javascript
@kill_streak++;
```
**→** Incrementa streak a cada kill  
**→** Variável temporária (sessão) - reseta ao deslogar

```javascript
.@time_diff = .@now - @last_kill_time;
```
**→** Calcula segundos desde último kill  
**→** Usado para detectar se streak continua ativo

```javascript
if (.@time_diff > 30) {
	@kill_streak = 1;
}
```
**→** Se passou mais de 30 segundos sem kill  
**→** Streak é quebrado, recomeça em 1

```javascript
@last_kill_time = .@now;
```
**→** **CRÍTICO:** Atualiza timestamp do último kill  
**→** Necessário para calcular próximo intervalo

---

## 🎯 Casos de Uso Reais

### Quando Usar OnNPCKillEvent?

✅ **Kill Tracking**
```javascript
// Contar kills por tipo
```

✅ **Bounty Systems**
```javascript
// Recompensas por mobs específicos
```

✅ **Kill Streaks**
```javascript
// Bônus por kills consecutivos
```

✅ **Hunting Quests**
```javascript
// Integração com sistema de quests
```

✅ **Achievements**
```javascript
// Milestones e conquistas
```

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Não Verificar killedrid

```javascript
// ✗ PROBLEMA:
OnNPCKillEvent:
	.@name$ = getmonsterinfo(1002, MOB_NAME);
	// Sempre Poring!
```

```javascript
// ✓ CORRETO:
OnNPCKillEvent:
	.@mob_id = killedrid;  // ID do mob morto
	.@name$ = getmonsterinfo(.@mob_id, MOB_NAME);
```

---

### Erro 2: Streak Infinito

```javascript
// ✗ PROBLEMA:
OnNPCKillEvent:
	@kill_streak++;
	// Nunca reseta!
```

```javascript
// ✓ CORRETO:
OnNPCKillEvent:
	.@time_diff = gettimetick(2) - @last_kill_time;
	
	if (.@time_diff > 30) {
		@kill_streak = 1;
	} else {
		@kill_streak++;
	}
	
	@last_kill_time = gettimetick(2);
```

---

## 🎮 Exercícios Práticos

### Desafio 1: Básico - Top 10 Mobs

**Objetivo:** Sistema que mostra top 10 mobs mais caçados

**Requisitos:**
- Array com 10 slots
- Ordenar por quantidade de kills
- NPC que mostra ranking
- Atualizar a cada kill

---

### Desafio 2: Intermediário - Daily Hunting Quest

**Objetivo:** Quest automática diária de caça

**Requisitos:**
- Mob aleatório por dia
- Quantidade: 50-100
- Recompensa ao completar
- Reset à meia-noite

---

### Desafio 3: Avançado - Kill Combo System

**Objetivo:** Combos especiais ao matar sequência

**Requisitos:**
- Detectar 3+ kills do mesmo mob seguidos
- Bônus crescente: 3=+10%, 5=+25%, 10=+50%
- Efeito visual por combo
- Som especial
- Anúncio no mapa

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **OnNPCKillEvent** = dispara ao matar monstro  
✅ `killedrid` = ID do mob morto  
✅ `getmonsterinfo()` = informações do mob  
✅ Kill tracking por tipo de mob  
✅ Sistema de bounty/recompensas  
✅ Kill streaks com timeout  
✅ Milestones e achievements  
✅ Integração com hunting quests  
✅ Detecção de bosses  
✅ Sistema de pontos  

### Checklist de Verificação

- [ ] Sei criar OnNPCKillEvent básico?
- [ ] Entendo como usar killedrid?
- [ ] Posso usar getmonsterinfo()?
- [ ] Sei criar sistema de bounty?
- [ ] Posso implementar kill streaks?
- [ ] Entendo timeout de streaks?
- [ ] Sei detectar bosses por HP?

---

## 🔗 Próximos Passos

**Próxima Aula:** [Labels Customizados e doevent](aula-07-labels-custom.md)

Na próxima aula você aprenderá:
- Criar labels customizados
- doevent e donpcevent
- Comunicação entre NPCs
- Event chains
- Sistemas modulares

**Prepare-se para:** Criar arquiteturas complexas e modulares!

---

**[→ Próxima Aula: Labels Customizados](aula-07-labels-custom.md)**

[← Aula Anterior: OnPCLoadMapEvent](aula-05-onpcloadmap.md) | [Voltar ao Módulo 6](README.md) | [📚 Índice Geral](../README.md)
