# Aula 04: OnPCDieEvent - Eventos de Morte

## 🎯 Objetivo da Aula

Dominar o evento OnPCDieEvent para criar sistemas de morte personalizados, penalidades balanceadas, tracking de mortes e mecânicas que tornam a morte significativa no gameplay.

**Duração estimada:** 1h 45min  
**Nível:** Intermediário  
**Pré-requisito:** Aulas 01-03 completas

---

## 📖 Por Que Isso Importa?

A morte é um **momento crítico** no gameplay de qualquer MMORPG. Como você trata a morte do jogador define muito sobre a experiência:

**Servidor sem sistema de morte:**
- ❌ Morte sem consequências = sem tensão
- ❌ Jogadores fazem rush sem estratégia
- ❌ Nenhum senso de perigo
- ❌ Gameplay vazio e sem profundidade

**Servidor com sistema de morte bem feito:**
- ✅ Penalidades equilibradas criam tensão
- ✅ Jogadores pensam antes de arriscar
- ✅ Vitórias são mais gratificantes
- ✅ Morte tem significado narrativo

### Analogia do Mundo Real

```
JOGO SEM CONSEQUÊNCIAS:      JOGO COM CONSEQUÊNCIAS:
┌─────────────────────┐     ┌──────────────────────────┐
│ Game Over           │     │ -10% EXP                 │
│ Respawn imediato    │     │ -5,000 Zeny              │
│ Sem penalidade      │ VS  │ Cooldown de revive       │
│ = Sem tensão        │     │ Quebra streak            │
│ = Entediante        │     │ = Consequências reais    │
└─────────────────────┘     │ = Gameplay profundo      │
                            └──────────────────────────┘
```

**OnPCDieEvent** = Chance de criar morte significativa e equilibrada!

---

## 💡 O Que é OnPCDieEvent?

OnPCDieEvent é um **label especial** executado automaticamente quando um jogador **morre** (HP chega a 0).

### Quando é Disparado?

```
FLUXO DE MORTE
==============

┌────────────────────────────┐
│ Player em combate          │
│ HP: 5,432 / 10,000         │
└──────────┬─────────────────┘
           ↓ (recebe dano fatal)
┌────────────────────────────┐
│ HP chega a 0               │
│ Status: MORTO              │
└──────────┬─────────────────┘
           ↓
┌────────────────────────────┐
│ 🔔 OnPCDieEvent DISPARA!   │ ← Momento crítico
│ Executa TODOS os scripts  │
│ que têm este label         │
└──────────┬─────────────────┘
           ↓
┌────────────────────────────┐
│ Tela de morte aparece      │
│ (mensagem "You have died") │
└──────────┬─────────────────┘
           ↓
┌────────────────────────────┐
│ Player respawna            │
│ (save point ou escolha)    │
└────────────────────────────┘
```

**Importante:** OnPCDieEvent executa **ANTES** do respawn, permitindo você processar a morte!

---

## 🔍 Variáveis Especiais Disponíveis

Dentro do OnPCDieEvent, você tem acesso a:

```javascript
OnPCDieEvent:
    // Informações do morto
    .@dead_name$ = strcharinfo(0);     // Nome do char que morreu
    .@dead_level = BaseLevel;          // Level do char
    
    // Localização da morte
    .@map$ = strcharinfo(3);           // Mapa onde morreu
    getmapxy(.@map$, .@x, .@y, 0);    // Coordenadas exatas
    
    // Quem matou (se foi PvP)
    .@killer_aid = killerrid;          // Account ID do killer (0 se mob)
    .@killer_name$ = rid2name(killerrid);  // Nome do killer
    
    // Tipo de morte
    if (killerrid) {
        // Foi morto por player (PvP)
    } else {
        // Foi morto por mob (PvM)
    }
    
    end;
```

---

## 📝 Diferença: OnPCDieEvent vs OnPCKillEvent

É crucial entender a diferença:

```
OnPCDieEvent:
• Dispara para quem MORREU
• Contexto: vítima
• Usado para: penalidades, tracking de mortes

OnPCKillEvent:
• Dispara para quem MATOU outro player
• Contexto: assassino (PvP only)
• Usado para: recompensas, kill tracking

EXEMPLO:
Player A mata Player B em PvP

Player B executa: OnPCDieEvent (morreu)
Player A executa: OnPCKillEvent (matou)
```

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Básico - Contador de Mortes

**Objetivo:** Registrar e informar mortes do jogador.

```javascript
-	script	DeathCounter	-1,{
end;

OnPCDieEvent:
	// ═══════════════════════════════════════
	// CONTADORES
	// ═══════════════════════════════════════
	
	#total_deaths++;        // Total de mortes (permanente)
	@session_deaths++;      // Mortes nesta sessão (temporário)
	
	// ═══════════════════════════════════════
	// NOTIFICAÇÃO
	// ═══════════════════════════════════════
	
	announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_red;
	announce "  ☠️ VOCÊ MORREU!", bc_self | bc_red;
	announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_red;
	
	sleep2 1000;
	
	// Informações
	dispbottom "Mortes nesta sessão: " + @session_deaths;
	dispbottom "Total de mortes: " + #total_deaths;
	
	// Localização da morte
	.@map$ = strcharinfo(3);
	dispbottom "Local: " + .@map$;
	
	// Log no console
	debugmes "[DEATH] " + strcharinfo(0) + " morreu";
	debugmes "[DEATH] Local: " + .@map$;
	debugmes "[DEATH] Total: " + #total_deaths;
	
	end;
}
```

**Teste:** Morra propositalmente e veja as mensagens!

---

### Exemplo 2: Intermediário - Sistema de Penalidades

**Objetivo:** Penalidades diferentes baseadas no tipo de morte.

```javascript
-	script	DeathPenaltySystem	-1,{
end;

OnPCDieEvent:
	// ═══════════════════════════════════════
	// AGUARDAR PROCESSAMENTO
	// ═══════════════════════════════════════
	
	sleep2 500;
	
	// ═══════════════════════════════════════
	// INFORMAÇÕES DA MORTE
	// ═══════════════════════════════════════
	
	.@map$ = strcharinfo(3);
	.@killer_rid = killerrid;  // 0 se mob, >0 se player
	
	// Contador
	#total_deaths++;
	
	// ═══════════════════════════════════════
	// DETERMINAR TIPO DE MORTE
	// ═══════════════════════════════════════
	
	.@death_type = 0;  // 0=PvM, 1=PvP, 2=GvG
	
	if (.@killer_rid > 0) {
		// Morreu para player
		if (getmapflag(.@map$, mf_gvg)) {
			.@death_type = 2;  // GvG
		} else {
			.@death_type = 1;  // PvP
		}
	} else {
		// Morreu para mob
		.@death_type = 0;  // PvM
	}
	
	// ═══════════════════════════════════════
	// APLICAR PENALIDADES
	// ═══════════════════════════════════════
	
	announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_red;
	announce "  ☠️ VOCÊ MORREU!", bc_self | bc_red;
	announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_red;
	
	sleep2 1000;
	
	if (.@death_type == 0) {
		// ─────────────────────────────────
		// PvM (Monstro)
		// ─────────────────────────────────
		
		dispbottom "Morte em PvM";
		
		// Penalidade leve: perder itens consumíveis
		.@potion_count = countitem(512);  // Red Potion
		if (.@potion_count > 0) {
			.@lost = (.@potion_count * 10) / 100;  // 10% das potions
			if (.@lost > 0) {
				delitem 512, .@lost;
				dispbottom "Perdido: " + .@lost + " Red Potions";
			}
		}
		
		// Sem perda de EXP em PvM (servidor friendly)
		dispbottom "Sem perda de EXP";
		
	} else if (.@death_type == 1) {
		// ─────────────────────────────────
		// PvP (Player)
		// ─────────────────────────────────
		
		.@killer_name$ = rid2name(.@killer_rid);
		
		dispbottom "Morte em PvP";
		dispbottom "Matador: " + .@killer_name$;
		
		// Penalidade moderada: perder EXP
		.@current_exp = readparam(bBaseExp);
		.@lost_exp = (.@current_exp * 5) / 100;  // 5% da EXP atual
		
		set BaseExp, BaseExp - .@lost_exp;
		
		dispbottom "Perdido: 5% EXP (" + .@lost_exp + ")";
		
		// Perder Zeny
		.@lost_zeny = (Zeny * 3) / 100;  // 3% do Zeny
		if (.@lost_zeny > 50000) .@lost_zeny = 50000;  // Max 50k
		
		Zeny -= .@lost_zeny;
		dispbottom "Perdido: " + .@lost_zeny + " Zeny";
		
	} else if (.@death_type == 2) {
		// ─────────────────────────────────
		// GvG (Guerra)
		// ─────────────────────────────────
		
		dispbottom "Morte em GvG";
		
		// Penalidade mínima em GvG (para não desencorajar participação)
		dispbottom "Sem penalidades em GvG";
		
		// Apenas contadores
		#gvg_deaths++;
	}
	
	// ═══════════════════════════════════════
	// QUEBRAR STREAKS
	// ═══════════════════════════════════════
	
	// Streak sem mortes
	if (#no_death_streak > 0) {
		announce "Streak sem mortes quebrado!", bc_self | bc_yellow;
		dispbottom "Seu streak era: " + #no_death_streak + " dias";
		
		#no_death_streak = 0;
	}
	
	// Streak de kills (PvP)
	if (@kill_streak > 0) {
		announce "Kill streak perdido: " + @kill_streak, bc_self | bc_yellow;
		@kill_streak = 0;
	}
	
	// ═══════════════════════════════════════
	// SALVAR LOCALIZAÇÃO DA MORTE
	// ═══════════════════════════════════════
	
	getmapxy(.@map$, .@x, .@y, 0);
	
	#last_death_map$ = .@map$;
	#last_death_x = .@x;
	#last_death_y = .@y;
	#last_death_time = gettimetick(2);
	
	// ═══════════════════════════════════════
	// LOG DETALHADO
	// ═══════════════════════════════════════
	
	debugmes "═══════════════════════════════════";
	debugmes "[DEATH] Player: " + strcharinfo(0);
	debugmes "[DEATH] Tipo: " + (.@death_type == 0 ? "PvM" : (.@death_type == 1 ? "PvP" : "GvG"));
	debugmes "[DEATH] Local: " + .@map$ + " (" + .@x + "," + .@y + ")";
	if (.@killer_rid > 0) {
		debugmes "[DEATH] Killer: " + rid2name(.@killer_rid);
	}
	debugmes "[DEATH] Total Deaths: " + #total_deaths;
	debugmes "═══════════════════════════════════";
	
	end;
}
```

**Recursos:**
- Penalidades diferentes por tipo de morte
- PvM: perde itens consumíveis
- PvP: perde EXP e Zeny
- GvG: sem penalidades
- Quebra de streaks automática
- Tracking de localização

---

### Exemplo 3: Avançado - Sistema Completo com Proteções

**Objetivo:** Sistema robusto com proteções, cooldowns e achievements.

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA AVANÇADO DE MORTE
//═══════════════════════════════════════════════════════════

-	script	AdvancedDeathSystem	-1,{
end;

OnPCDieEvent:
	// ═══════════════════════════════════════
	// DELAY DE PROCESSAMENTO
	// ═══════════════════════════════════════
	
	sleep2 800;
	
	// ═══════════════════════════════════════
	// COLETAR INFORMAÇÕES
	// ═══════════════════════════════════════
	
	.@name$ = strcharinfo(0);
	.@level = BaseLevel;
	.@map$ = strcharinfo(3);
	getmapxy(.@map$, .@x, .@y, 0);
	
	.@killer_rid = killerrid;
	.@now = gettimetick(2);
	
	// ═══════════════════════════════════════
	// CONTADORES
	// ═══════════════════════════════════════
	
	#total_deaths++;
	@session_deaths++;
	
	// Contador por mapa
	#deaths_per_map$[.@map$]++;
	
	// ═══════════════════════════════════════
	// PROTEÇÃO: MORTE RECENTE
	// ═══════════════════════════════════════
	
	// Verificar se morreu há pouco tempo (proteção anti-grief)
	.@time_since_death = .@now - #last_death_time;
	
	if (.@time_since_death < 30) {  // Menos de 30 segundos
		// Morte recente - proteção ativa
		
		announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_blue;
		announce "  🛡️ PROTEÇÃO ATIVA!", bc_self | bc_blue;
		announce "  Sem penalidades", bc_self | bc_blue;
		announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_blue;
		
		dispbottom "Você morreu novamente muito rápido.";
		dispbottom "Proteção anti-grief ativada!";
		
		#protected_deaths++;
		
		debugmes "[DEATH] Proteção ativada para " + .@name$;
		
		end;  // Não aplicar penalidades
	}
	
	// ═══════════════════════════════════════
	// DETERMINAR CONTEXTO DA MORTE
	// ═══════════════════════════════════════
	
	.@is_pvp = 0;
	.@is_gvg = 0;
	.@is_safe_zone = 0;
	
	// Verificar flags do mapa
	if (getmapflag(.@map$, mf_gvg)) {
		.@is_gvg = 1;
	} else if (getmapflag(.@map$, mf_pvp)) {
		.@is_pvp = 1;
	}
	
	// Verificar se é cidade (zona segura)
	if (.@map$ == "prontera" || .@map$ == "geffen" || 
	    .@map$ == "payon" || .@map$ == "alberta" ||
	    .@map$ == "izlude" || .@map$ == "morocc") {
		.@is_safe_zone = 1;
	}
	
	// ═══════════════════════════════════════
	// ANÚNCIO PERSONALIZADO
	// ═══════════════════════════════════════
	
	announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_red;
	announce "  ☠️ VOCÊ MORREU!", bc_self | bc_red;
	
	if (.@killer_rid > 0) {
		.@killer_name$ = rid2name(.@killer_rid);
		announce "  Matador: " + .@killer_name$, bc_self | bc_red;
	}
	
	announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_red;
	
	sleep2 1200;
	
	// ═══════════════════════════════════════
	// APLICAR PENALIDADES GRADUAIS
	// ═══════════════════════════════════════
	
	.@penalty_multiplier = 100;  // 100% = penalidade completa
	
	// Reduzir penalidade para níveis baixos
	if (.@level < 20) {
		.@penalty_multiplier = 20;  // 20% da penalidade
		dispbottom "Proteção de novato: Penalidade reduzida";
	} else if (.@level < 40) {
		.@penalty_multiplier = 50;  // 50% da penalidade
	} else if (.@level < 60) {
		.@penalty_multiplier = 75;  // 75% da penalidade
	}
	
	// ═══════════════════════════════════════
	// PENALIDADE: EXPERIÊNCIA
	// ═══════════════════════════════════════
	
	if (!.@is_safe_zone && !.@is_gvg) {
		.@current_exp = readparam(bBaseExp);
		.@exp_to_next = readparam(bNextBaseExp);
		
		// Calcular perda (2-5% dependendo do contexto)
		.@base_penalty = .@is_pvp ? 5 : 2;  // 5% PvP, 2% PvM
		
		.@lost_percent = (.@base_penalty * .@penalty_multiplier) / 100;
		.@lost_exp = (.@current_exp * .@lost_percent) / 100;
		
		// Aplicar perda
		if (.@lost_exp > 0) {
			set BaseExp, BaseExp - .@lost_exp;
			
			dispbottom "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
			dispbottom "Penalidade de EXP: " + .@lost_percent + "%";
			dispbottom "Perdido: " + .@lost_exp + " EXP";
			dispbottom "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
		}
	}
	
	// ═══════════════════════════════════════
	// PENALIDADE: ZENY
	// ═══════════════════════════════════════
	
	if (.@is_pvp && !.@is_safe_zone) {
		.@lost_zeny = (Zeny * 2) / 100;  // 2% do Zeny
		
		// Limites
		if (.@lost_zeny > 100000) .@lost_zeny = 100000;  // Max 100k
		if (.@lost_zeny < 1000) .@lost_zeny = 1000;      // Min 1k
		
		// Aplicar multiplicador
		.@lost_zeny = (.@lost_zeny * .@penalty_multiplier) / 100;
		
		Zeny -= .@lost_zeny;
		
		dispbottom "Penalidade de Zeny: " + .@lost_zeny;
	}
	
	// ═══════════════════════════════════════
	// QUEBRAR STREAKS E BÔNUS
	// ═══════════════════════════════════════
	
	if (#no_death_streak > 0) {
		.@lost_streak = #no_death_streak;
		#no_death_streak = 0;
		
		announce "Streak sem mortes perdido: " + .@lost_streak + " dias", bc_self | bc_yellow;
		
		// Salvar melhor streak
		if (.@lost_streak > #best_no_death_streak) {
			#best_no_death_streak = .@lost_streak;
		}
	}
	
	// Streak de kills (sessão)
	if (@kill_streak > 0) {
		announce "Kill streak perdido: " + @kill_streak, bc_self | bc_yellow;
		@kill_streak = 0;
	}
	
	// ═══════════════════════════════════════
	// ACHIEVEMENTS RELACIONADOS A MORTES
	// ═══════════════════════════════════════
	
	// Achievement: Primeira morte
	if (#total_deaths == 1 && !#achievement_first_death) {
		#achievement_first_death = 1;
		announce "Achievement: Primeira Morte", bc_self | bc_blue;
	}
	
	// Achievement: 100 mortes
	if (#total_deaths == 100 && !#achievement_die_hard) {
		#achievement_die_hard = 1;
		announce "★ Achievement: Die Hard (100 mortes)", bc_self | bc_blue;
		getexp 50000, 25000;
	}
	
	// Achievement: Morreu 10x no mesmo mapa
	if (#deaths_per_map$[.@map$] == 10) {
		announce "Achievement: Assombrado (" + .@map$ + ")", bc_self | bc_blue;
	}
	
	// ═══════════════════════════════════════
	// OFERECER RESSURREIÇÃO PREMIUM
	// ═══════════════════════════════════════
	
	if (#premium_revives > 0) {
		sleep2 2000;
		
		dispbottom "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
		dispbottom "Você tem " + #premium_revives + " ressurreições premium!";
		dispbottom "Use @revive para reviver no local!";
		dispbottom "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	}
	
	// ═══════════════════════════════════════
	// SALVAR DADOS DA MORTE
	// ═══════════════════════════════════════
	
	#last_death_map$ = .@map$;
	#last_death_x = .@x;
	#last_death_y = .@y;
	#last_death_time = .@now;
	
	if (.@killer_rid > 0) {
		#last_killer_rid = .@killer_rid;
		#last_killer_name$ = rid2name(.@killer_rid);
	} else {
		#last_killer_rid = 0;
		#last_killer_name$ = "Monster";
	}
	
	// ═══════════════════════════════════════
	// LOG COMPLETO
	// ═══════════════════════════════════════
	
	debugmes "═══════════════════════════════════";
	debugmes "[DEATH SYSTEM] Advanced Death Processed";
	debugmes "[DEATH] Player: " + .@name$ + " (Lv " + .@level + ")";
	debugmes "[DEATH] Location: " + .@map$ + " (" + .@x + "," + .@y + ")";
	debugmes "[DEATH] Context: " + (.@is_gvg ? "GvG" : (.@is_pvp ? "PvP" : "PvM"));
	
	if (.@killer_rid > 0) {
		debugmes "[DEATH] Killer: " + rid2name(.@killer_rid) + " (RID: " + .@killer_rid + ")";
	}
	
	debugmes "[DEATH] Total Deaths: " + #total_deaths;
	debugmes "[DEATH] Session Deaths: " + @session_deaths;
	debugmes "[DEATH] Penalty Multiplier: " + .@penalty_multiplier + "%";
	debugmes "═══════════════════════════════════";
	
	end;
}

// ═══════════════════════════════════════
// NPC DE ESTATÍSTICAS DE MORTE
// ═══════════════════════════════════════

prontera,160,150,4	script	Death Statistics	4_M_SAGE_C	{
	mes "[Estatísticas de Morte]";
	mes "Ver suas estatísticas?";
	next;
	
	mes "[Suas Mortes]";
	mes " ";
	mes "^FFD700Geral:^000000";
	mes "• Total de Mortes: ^FF0000" + #total_deaths + "^000000";
	mes "• Mortes Protegidas: ^0000FF" + #protected_deaths + "^000000";
	mes "• Mortes em GvG: " + #gvg_deaths;
	mes " ";
	
	mes "^FFD700Última Morte:^000000";
	mes "• Local: " + #last_death_map$;
	
	if (#last_death_time > 0) {
		.@time_ago = gettimetick(2) - #last_death_time;
		.@hours = .@time_ago / 3600;
		.@mins = (.@time_ago % 3600) / 60;
		
		mes "• Há: " + .@hours + "h " + .@mins + "min";
	}
	
	if (#last_killer_name$ != "") {
		mes "• Matador: " + #last_killer_name$;
	}
	
	next;
	
	mes "[Streaks]";
	mes " ";
	mes "• Melhor Streak Sem Mortes:";
	mes "  ^00FF00" + #best_no_death_streak + " dias^000000";
	mes " ";
	mes "• Streak Atual:";
	
	if (#no_death_streak > 0) {
		mes "  ^00FF00" + #no_death_streak + " dias (ativo!)^000000";
	} else {
		mes "  ^FF0000Quebrado^000000";
	}
	
	close;
}
```

---

## 🔍 Análise Linha por Linha (Proteção Anti-Grief)

```javascript
.@time_since_death = .@now - #last_death_time;
```
**→** Calcula quantos segundos desde última morte  
**→** Timestamp atual menos timestamp da morte anterior

```javascript
if (.@time_since_death < 30) {
```
**→** Se morreu há menos de 30 segundos  
**→** Indica possível grief/spawn kill

```javascript
	#protected_deaths++;
	end;
```
**→** Incrementa contador de mortes protegidas  
**→** `end;` = sai SEM aplicar penalidades  
**→** Proteção ativa!

```javascript
.@penalty_multiplier = 100;
```
**→** Base 100% = penalidade completa

```javascript
if (.@level < 20) {
	.@penalty_multiplier = 20;
}
```
**→** Novatos (level <20) têm apenas 20% da penalidade  
**→** Proteção para jogadores iniciantes

```javascript
.@lost_percent = (.@base_penalty * .@penalty_multiplier) / 100;
```
**→** Matemática: base (2-5%) × multiplicador ÷ 100  
**→** Ex: 5% × 50% = 2.5% de penalidade final

---

## 🎯 Casos de Uso Reais

### Quando Usar OnPCDieEvent?

✅ **Death Penalties**
```javascript
// Perder EXP, Zeny, itens
```

✅ **Death Tracking**
```javascript
// Estatísticas, achievements
```

✅ **Quebrar Streaks**
```javascript
// No-death streaks, kill streaks
```

✅ **Proteção Anti-Grief**
```javascript
// Detectar morte rápida
```

✅ **Salvamento de Localização**
```javascript
// Permitir teleporte de volta
```

### Quando NÃO Usar?

❌ **Para Recompensar Killer**
```javascript
// Use OnPCKillEvent no lugar!
```

❌ **Penalidades Muito Pesadas**
```javascript
// Jogadores param de jogar
```

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Penalidade Excessiva

```javascript
// ✗ RUIM:
OnPCDieEvent:
	set BaseExp, 0;  // PERDEU TUDO!
	// Jogadores desistem do servidor
```

```javascript
// ✓ EQUILIBRADO:
OnPCDieEvent:
	.@lost = readparam(bBaseExp) * 2 / 100;  // 2%
	set BaseExp, BaseExp - .@lost;
	// Penalidade justa
```

---

### Erro 2: Não Diferenciar PvM de PvP

```javascript
// ✗ PROBLEMA:
OnPCDieEvent:
	// Mesma penalidade sempre
	Zeny -= 50000;
	// PvM fica injusto!
```

```javascript
// ✓ CORRETO:
OnPCDieEvent:
	if (killerrid > 0) {
		// PvP - penalidade maior
		Zeny -= 50000;
	} else {
		// PvM - penalidade menor
		Zeny -= 10000;
	}
```

---

### Erro 3: Esquecer Proteção de Novatos

```javascript
// ✗ RUIM:
OnPCDieEvent:
	// Level 5 perde igual level 99!
```

```javascript
// ✓ MELHOR:
OnPCDieEvent:
	if (BaseLevel < 30) {
		// Sem penalidade para novatos
		dispbottom "Proteção de novato ativa!";
		end;
	}
	// Penalidades normais...
```

---

## 🎮 Exercícios Práticos

### Desafio 1: Básico - Sistema de Lives

**Objetivo:** Player tem 3 vidas, depois penalidade maior

**Requisitos:**
- Variável @lives = 3
- Cada morte decrementa
- Se lives = 0, penalidade grande
- Reset de lives a cada hora

---

### Desafio 2: Intermediário - Mapa de Cemitério

**Objetivo:** Criar mapa "cemetery" onde almas aparecem

**Requisitos:**
- Ao morrer, spawnar "fantasma" no cemetery
- Fantasma com nome do morto
- Desaparece após 5 minutos
- Outros players podem ver

---

### Desafio 3: Avançado - Sistema de Vingança

**Objetivo:** Permitir vingança contra killer

**Requisitos:**
- Salvar último killer
- Comando @revenge para teleportar
- Cooldown de 10 minutos
- Custo de 50k Zeny
- Buff temporário de +20% dano

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **OnPCDieEvent** = disparado ao morrer  
✅ Executa ANTES do respawn  
✅ `killerrid` = 0 para mob, >0 para player  
✅ Penalidades diferentes: PvM vs PvP vs GvG  
✅ Proteção anti-grief (morte rápida)  
✅ Proteção para novatos (level baixo)  
✅ Penalty multiplier para balanceamento  
✅ Quebrar streaks automaticamente  
✅ Salvar localização e killer  
✅ Achievements relacionados a mortes  

### Checklist de Verificação

- [ ] Sei criar OnPCDieEvent básico?
- [ ] Entendo diferença entre killerrid 0 e >0?
- [ ] Sei diferenciar PvM, PvP e GvG?
- [ ] Posso aplicar penalidades equilibradas?
- [ ] Sei proteger novatos?
- [ ] Entendo proteção anti-grief?
- [ ] Posso quebrar streaks na morte?

---

## 🔗 Próximos Passos

**Próxima Aula:** [OnPCLoadMapEvent - Eventos de Troca de Mapa](aula-05-onpcloadmap.md)

Na próxima aula você aprenderá:
- OnPCLoadMapEvent ao trocar de mapa
- Mensagens de boas-vindas por localização
- Restrições de mapa por level
- Sistema de exploração e descoberta
- Map tracking e achievements

**Prepare-se para:** Criar experiências únicas por localização!

---

**[→ Próxima Aula: OnPCLoadMapEvent](aula-05-onpcloadmap.md)**

[← Aula Anterior: OnPCLoginEvent](aula-03-onpcloginevent.md) | [Voltar ao Módulo 6](README.md) | [📚 Índice Geral](../README.md)
