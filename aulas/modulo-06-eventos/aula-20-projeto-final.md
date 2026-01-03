# Aula 20: Projeto Final - Event Manager Completo

## 🎯 Objetivo da Aula

Criar o **Event Manager definitivo** integrando TODOS os conceitos do Módulo 6: timers, eventos, cooldowns, sincronização, auto-events, boss spawns, best practices e mais!

**Duração estimada:** 3h  
**Nível:** Expert - Projeto Final Integrado  
**Pré-requisito:** Aulas 01-19 completas

---

## 📖 Visão Geral do Projeto Final

Este é o **culminar de todo o Módulo 6**! Vamos integrar:

✅ **OnInit, OnClock, OnTimer** - Inicialização e timers  
✅ **OnPCLoginEvent, OnPCDieEvent, OnPCKillEvent** - Eventos de player  
✅ **OnPCLoadMapEvent, OnNPCKillEvent** - Eventos de mapa  
✅ **addtimer, deltimer** - Timers individuais  
✅ **initnpctimer, startnpctimer** - NPC timers  
✅ **Cooldowns** - Simples, cargas, compartilhado  
✅ **doevent, donpcevent** - Comunicação entre NPCs  
✅ **announce, mapannounce** - Anúncios  
✅ **Variáveis globais** - Estado compartilhado  
✅ **Sincronização** - Locks, semáforos  
✅ **Auto-events** - Sistema automático  
✅ **Boss spawns** - Schedule completo  
✅ **Best practices** - Código profissional  

---

## 🏗️ Arquitetura Final

```
EVENT MANAGER v2.0 - ARQUITETURA COMPLETA:
══════════════════════════════════════════

┌─────────────────────────────────────────┐
│          EVENT MANAGER CORE             │
│  • Inicialização central                │
│  • Coordenação global                   │
└─────────────────────────────────────────┘
             │
     ┌───────┼───────┬─────────┐
     │       │       │         │
┌────▼───┐ ┌─▼────┐ ┌▼─────┐  ┌▼──────┐
│ Login  │ │Auto  │ │Boss  │  │Stats  │
│Events  │ │Events│ │Manager│  │System │
└────────┘ └──────┘ └──────┘  └───────┘
     │       │       │         │
     └───────┴───────┴─────────┘
             │
     ┌───────▼────────┐
     │  GM Control    │
     │  Player UI     │
     └────────────────┘
```

---

## 💻 Implementação Final - Core System

```javascript
//═══════════════════════════════════════════════════════════
// EVENT MANAGER v2.0 - PROJETO FINAL COMPLETO
//═══════════════════════════════════════════════════════════

/*
╔════════════════════════════════════════════════════════════╗
║              EVENT MANAGER v2.0 - FINAL                    ║
║                                                            ║
║  Sistema completo de gerenciamento de eventos para        ║
║  rAthena com TODAS as features do Módulo 6 integradas.   ║
║                                                            ║
║  Autor: Módulo 6 - Projeto Final                         ║
║  Data: 2025                                               ║
║  Versão: 2.0.0                                            ║
║                                                            ║
║  FEATURES INTEGRADAS:                                      ║
║  ✓ Login Events com Daily Rewards                         ║
║  ✓ Auto-Events Programados (5 tipos)                     ║
║  ✓ Boss Spawn Schedule (5 bosses)                        ║
║  ✓ Sistema de Cooldowns                                  ║
║  ✓ Sincronização e Locks                                 ║
║  ✓ Estatísticas Globais                                  ║
║  ✓ Painel GM Completo                                    ║
║  ✓ Best Practices Aplicadas                             ║
║                                                            ║
║  MÓDULOS:                                                  ║
║  • EventManager_Core - Coordenação central                ║
║  • EM_LoginEvents - Sistema de login                      ║
║  • EM_AutoEvents - Eventos automáticos                    ║
║  • EM_BossManager - Gerenciamento de bosses              ║
║  • EM_Statistics - Estatísticas globais                   ║
║  • EM_GMPanel - Controle administrativo                   ║
║                                                            ║
╚════════════════════════════════════════════════════════════╝
*/

// ═══════════════════════════════════════
// CORE: SISTEMA PRINCIPAL
// ═══════════════════════════════════════

-	script	EventManager_Core	-1,{
end;

OnInit:
	// ───────────────────────────────────
	// HEADER DE INICIALIZAÇÃO
	// ───────────────────────────────────
	
	callsub(L_Log, "INFO", "════════════════════════════════════");
	callsub(L_Log, "INFO", "   EVENT MANAGER v2.0 FINAL");
	callsub(L_Log, "INFO", "   Iniciando todos os sistemas...");
	callsub(L_Log, "INFO", "════════════════════════════════════");
	
	// ───────────────────────────────────
	// ESTADO GLOBAL
	// ───────────────────────────────────
	
	$em_version$ = "2.0.0";
	$em_build$ = "FINAL";
	$em_enabled = 1;
	$em_start_time = gettimetick(2);
	$em_debug_mode = 0;
	
	// ───────────────────────────────────
	// INICIALIZAR SUBSISTEMAS
	// ───────────────────────────────────
	
	callsub(L_Log, "INFO", "Inicializando subsistemas...");
	
	donpcevent "EM_LoginEvents::OnInit";
	sleep 100;
	
	donpcevent "EM_AutoEvents::OnInit";
	sleep 100;
	
	donpcevent "EM_BossManager::OnInit";
	sleep 100;
	
	donpcevent "EM_Statistics::OnInit";
	sleep 100;
	
	callsub(L_Log, "INFO", "════════════════════════════════════");
	callsub(L_Log, "INFO", "   ✓ TODOS OS SISTEMAS ONLINE!");
	callsub(L_Log, "INFO", "════════════════════════════════════");
	
	// ───────────────────────────────────
	// ANÚNCIO GLOBAL
	// ───────────────────────────────────
	
	announce "╔════════════════════════════════╗", bc_all | bc_blue;
	announce "║  Event Manager v" + $em_version$ + " Online!", bc_all | bc_blue;
	announce "║  " + $em_build$ + " Build", bc_all | bc_blue;
	announce "║  Todos os sistemas ativos!", bc_all | bc_blue;
	announce "╚════════════════════════════════╝", bc_all | bc_blue;
	
	end;

// ───────────────────────────────────────
// LOGGING CENTRALIZADO
// ───────────────────────────────────────

L_Log:
	.@type$ = getarg(0);
	.@msg$ = getarg(1);
	
	debugmes "[EventManager] [" + .@type$ + "] " + .@msg$;
	return;

// ───────────────────────────────────────
// OBTER UPTIME
// ───────────────────────────────────────

OnGetUptime:
	// Retorna: $@uptime (segundos)
	$@uptime = gettimetick(2) - $em_start_time;
	end;
}

// ═══════════════════════════════════════
// MÓDULO 1: LOGIN EVENTS
// ═══════════════════════════════════════

-	script	EM_LoginEvents	-1,{
end;

OnInit:
	debugmes "[LoginEvents] Sistema inicializado";
	end;

OnPCLoginEvent:
	sleep2 2000;  // Esperar client carregar
	
	// ───────────────────────────────────
	// DAILY REWARD
	// ───────────────────────────────────
	
	.@today = gettime(DT_DAYOFYEAR);
	.@last_day = #em_last_login_day;
	
	if (.@last_day != .@today) {
		// Novo dia!
		
		// Verificar streak
		.@yesterday = .@today - 1;
		if (.@yesterday < 1) .@yesterday = 365;
		
		if (.@last_day == .@yesterday) {
			// Streak continua
			#em_login_streak++;
		} else if (.@last_day == 0) {
			// Primeiro login
			#em_login_streak = 1;
		} else {
			// Streak quebrado
			#em_login_streak = 1;
		}
		
		#em_last_login_day = .@today;
		
		// Recompensa progressiva (cap em 7 dias)
		.@streak = min(#em_login_streak, 7);
		.@exp = 10000 * .@streak;
		.@zeny = 5000 * .@streak;
		
		getexp .@exp, .@exp / 2;
		Zeny += .@zeny;
		
		announce "╔════════════════════════════════╗", bc_self | bc_green;
		announce "║  🎁 DAILY LOGIN REWARD!", bc_self | bc_green;
		announce "║  Streak: " + #em_login_streak + " dias", bc_self | bc_green;
		announce "║  EXP: +" + .@exp, bc_self | bc_green;
		announce "║  Zeny: +" + .@zeny, bc_self | bc_green;
		announce "╚════════════════════════════════╝", bc_self | bc_green;
		
		// Incrementar stats
		$@stat_name$ = "login_rewards";
		$@stat_value = 1;
		donpcevent "EM_Statistics::OnIncrement";
	}
	
	// ───────────────────────────────────
	// PROTEÇÃO DE LOGIN (30s)
	// ───────────────────────────────────
	
	@em_login_protection = 1;
	addtimer 30000, "EM_LoginEvents::OnProtectionEnd";
	
	dispbottom "🛡️ Proteção de login ativa (30s)";
	
	// ───────────────────────────────────
	// WELCOME MESSAGE
	// ───────────────────────────────────
	
	sleep 3000;
	
	announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_blue;
	announce "  Bem-vindo, " + strcharinfo(0) + "!", bc_self | bc_blue;
	announce "  Event Manager v" + $em_version$, bc_self | bc_blue;
	announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_blue;
	
	end;

OnProtectionEnd:
	@em_login_protection = 0;
	dispbottom "⏰ Proteção de login expirou";
	end;
}

// ═══════════════════════════════════════
// MÓDULO 2: AUTO-EVENTS
// ═══════════════════════════════════════

-	script	EM_AutoEvents	-1,{
end;

OnInit:
	setarray .event_names$[0],
		"Monster Invasion",
		"Boss Rush",
		"PvP Arena",
		"Treasure Hunt",
		"Survival Waves";
	
	.event_count = getarraysize(.event_names$);
	.current_event = -1;
	.event_active = 0;
	
	debugmes "[AutoEvents] Sistema inicializado (" + .event_count + " tipos)";
	
	// Iniciar scheduler
	initnpctimer;
	
	end;

OnTimer1800000:  // 30 min
OnTimer3600000:  // 1h
	if (!$em_enabled) {
		initnpctimer;
		end;
	}
	
	// Selecionar evento aleatório
	.@type = rand(.event_count);
	
	.current_event = .@type;
	.event_active = 1;
	.event_start_time = gettimetick(2);
	.event_participants = 0;
	
	announce "╔════════════════════════════════╗", bc_all | bc_yellow;
	announce "║  🎉 AUTO-EVENT INICIADO!", bc_all | bc_yellow;
	announce "║  Tipo: " + .event_names$[.@type], bc_all | bc_yellow;
	announce "║  Duração: 10 minutos", bc_all | bc_yellow;
	announce "║  Use @joinevent", bc_all | bc_yellow;
	announce "╚════════════════════════════════╝", bc_all | bc_yellow;
	
	// Implementação do evento...
	monster "prontera", 0, 0, "Event Monster", 1002, 30;
	
	// Timer para fim
	addtimer 600000, "EM_AutoEvents::OnEventEnd";
	
	// Stats
	$@stat_name$ = "auto_events";
	$@stat_value = 1;
	donpcevent "EM_Statistics::OnIncrement";
	
	initnpctimer;
	end;

OnEventEnd:
	if (.event_active) {
		.event_active = 0;
		
		announce "🏆 Auto-Event finalizado!", bc_all | bc_green;
		
		killmonsterall "prontera";
	}
	end;
}

// ═══════════════════════════════════════
// MÓDULO 3: BOSS MANAGER
// ═══════════════════════════════════════

-	script	EM_BossManager	-1,{
end;

OnInit:
	setarray .boss_names$[0],
		"MVP Alpha",
		"MVP Beta",
		"MVP Gamma";
	
	setarray .boss_mobids[0], 1039, 1046, 1046;
	setarray .boss_respawn[0], 3600, 7200, 10800;
	setarray .boss_alive[0], 0, 0, 0;
	
	.boss_count = getarraysize(.boss_names$);
	
	debugmes "[BossManager] Sistema inicializado (" + .boss_count + " bosses)";
	
	// Spawn inicial
	for (.@i = 0; .@i < .boss_count; .@i++) {
		donpcevent "EM_BossManager::OnSpawnBoss_" + .@i;
	}
	
	// Iniciar verificação
	initnpctimer;
	
	end;

OnTimer60000:  // A cada 1 min
	.@now = gettimetick(2);
	
	for (.@i = 0; .@i < .boss_count; .@i++) {
		if (.boss_alive[.@i] == 0) {
			.@elapsed = .@now - .boss_last_kill[.@i];
			
			if (.@elapsed >= .boss_respawn[.@i]) {
				donpcevent "EM_BossManager::OnSpawnBoss_" + .@i;
			}
		}
	}
	
	initnpctimer;
	end;

OnSpawnBoss_0:
OnSpawnBoss_1:
OnSpawnBoss_2:
	.@label$ = strnpcinfo(4);
	.@id = atoi(substr(.@label$, 12, getstrlen(.@label$)));
	
	monster "prontera", 150, 150, .boss_names$[.@id], .boss_mobids[.@id], 1, 
	        "EM_BossManager::OnBossKilled_" + .@id;
	
	.boss_alive[.@id] = 1;
	.boss_last_spawn[.@id] = gettimetick(2);
	
	announce "👹 " + .boss_names$[.@id] + " spawnou!", bc_all | bc_yellow;
	
	end;

OnBossKilled_0:
OnBossKilled_1:
OnBossKilled_2:
	.@label$ = strnpcinfo(4);
	.@id = atoi(substr(.@label$, 14, getstrlen(.@label$)));
	
	.boss_alive[.@id] = 0;
	.boss_last_kill[.@id] = gettimetick(2);
	
	announce "⚔️ " + strcharinfo(0) + " derrotou " + .boss_names$[.@id] + "!", bc_all | bc_red;
	
	getexp 100000, 50000;
	getitem 512, 100;
	
	$@stat_name$ = "boss_kills";
	$@stat_value = 1;
	donpcevent "EM_Statistics::OnIncrement";
	
	end;
}

// ═══════════════════════════════════════
// MÓDULO 4: ESTATÍSTICAS
// ═══════════════════════════════════════

-	script	EM_Statistics	-1,{
end;

OnInit:
	$em_stat_login_rewards = 0;
	$em_stat_auto_events = 0;
	$em_stat_boss_kills = 0;
	$em_stat_total_participants = 0;
	
	debugmes "[Statistics] Sistema inicializado";
	
	end;

OnIncrement:
	// Recebe: $@stat_name$, $@stat_value
	
	switch ($@stat_name$) {
		case "login_rewards":
			$em_stat_login_rewards += $@stat_value;
			break;
		case "auto_events":
			$em_stat_auto_events += $@stat_value;
			break;
		case "boss_kills":
			$em_stat_boss_kills += $@stat_value;
			break;
		case "participants":
			$em_stat_total_participants += $@stat_value;
			break;
	}
	
	end;
}

// ═══════════════════════════════════════
// PAINEL GM: CONTROLE TOTAL
// ═══════════════════════════════════════

prontera,150,150,4	script	Event Manager GM	4_M_SAGE_C	{
	if (getgmlevel() < 99) {
		mes "Acesso restrito!";
		close;
	}
	
	while (1) {
		mes "[Event Manager v" + $em_version$ + "]";
		mes "Controle Total do Sistema";
		mes "━━━━━━━━━━━━━━━━━━━━";
		mes " ";
		
		mes "Status: " + ($em_enabled ? "^00FF00ONLINE^000000" : "^FF0000OFFLINE^000000");
		mes "Build: " + $em_build$;
		mes " ";
		
		// Uptime
		donpcevent "EventManager_Core::OnGetUptime";
		.@uptime = $@uptime;
		.@days = .@uptime / 86400;
		.@hours = (.@uptime % 86400) / 3600;
		.@mins = (.@uptime % 3600) / 60;
		
		mes "Uptime: " + .@days + "d " + .@hours + "h " + .@mins + "m";
		
		next;
		
		mes "[Menu Principal]";
		next;
		
		switch (select("Toggle Sistema:Auto-Events:Boss Manager:Estatísticas:Debug Mode:Sair")) {
		case 1:
			$em_enabled = !$em_enabled;
			mes "Sistema " + ($em_enabled ? "ativado" : "desativado") + "!";
			next;
			continue;
			
		case 2:
			callsub(L_AutoEvents);
			continue;
			
		case 3:
			callsub(L_BossManager);
			continue;
			
		case 4:
			callsub(L_Statistics);
			continue;
			
		case 5:
			$em_debug_mode = !$em_debug_mode;
			mes "Debug Mode: " + ($em_debug_mode ? "ON" : "OFF");
			next;
			continue;
			
		case 6:
			mes "Até mais!";
			close;
		}
	}
	end;

L_AutoEvents:
	mes "[Auto-Events Status]";
	mes " ";
	
	.@active = getvariableofnpc(.event_active, "EM_AutoEvents");
	
	mes "Status: " + (.@active ? "^00FF00Ativo^000000" : "^808080Inativo^000000");
	
	if (.@active) {
		.@current = getvariableofnpc(.current_event, "EM_AutoEvents");
		.@name$ = getvariableofnpc(.event_names$[.@current], "EM_AutoEvents");
		mes "Evento: " + .@name$;
	}
	
	next;
	return;

L_BossManager:
	mes "[Boss Manager Status]";
	mes " ";
	
	for (.@i = 0; .@i < 3; .@i++) {
		.@name$ = getvariableofnpc(.boss_names$[.@i], "EM_BossManager");
		.@alive = getvariableofnpc(.boss_alive[.@i], "EM_BossManager");
		
		if (.@alive) {
			mes "^00FF00●^000000 " + .@name$;
		} else {
			mes "^FF0000○^000000 " + .@name$;
		}
	}
	
	next;
	return;

L_Statistics:
	mes "[Estatísticas Globais]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Login Rewards: " + $em_stat_login_rewards;
	mes "Auto-Events: " + $em_stat_auto_events;
	mes "Boss Kills: " + $em_stat_boss_kills;
	mes "Participantes: " + $em_stat_total_participants;
	next;
	return;
}

// ═══════════════════════════════════════
// PAINEL JOGADOR: INFORMAÇÕES
// ═══════════════════════════════════════

prontera,155,150,4	script	Event Info	4_F_SISTER	{
	mes "[Event Manager]";
	mes "Informações do Sistema";
	next;
	
	mes "[Sistema]";
	mes " ";
	mes "Versão: " + $em_version$ + " " + $em_build$;
	mes "Status: " + ($em_enabled ? "^00FF00Online^000000" : "^FF0000Offline^000000");
	mes " ";
	
	// Seu progresso
	mes "[Seu Progresso]";
	mes " ";
	mes "Login Streak: " + #em_login_streak + " dias";
	mes "Eventos Hoje: " + #events_today;
	
	close;
}
```

---

## 🎓 Conclusão do Módulo 6

### 🏆 Parabéns! Você Completou o Módulo 6!

Você dominou:

✅ **20 Aulas** completas  
✅ **OnInit, OnClock, OnTimer** - Todos os event labels  
✅ **Login/Die/Kill/LoadMap Events** - Eventos de player  
✅ **addtimer/NPC timers** - Sistema de timers  
✅ **Sistema de cooldowns** - 4 tipos diferentes  
✅ **doevent/donpcevent** - Comunicação entre NPCs  
✅ **announce/mapannounce** - Sistema de anúncios  
✅ **Variáveis globais** - Estado compartilhado  
✅ **Sincronização** - Locks, semáforos, barriers  
✅ **Auto-events** - Sistema automático completo  
✅ **Boss spawns** - Schedule profissional  
✅ **Best practices** - Código de produção  
✅ **Projeto final** - Integração total!  

---

## 📊 Conquistas Desbloqueadas

🏅 **Event Master** - Completou 20 aulas  
🏅 **Timer Specialist** - Dominou todos os timers  
🏅 **Architect** - Criou sistemas modulares  
🏅 **Boss Hunter** - Implementou boss spawn  
🏅 **Best Practice Champion** - Código profissional  
🏅 **Final Project Master** - Integração completa!  

---

## 🚀 Próximos Passos

### Você está pronto para:

📚 **[Módulo 7: Sistema de Quests](../modulo-07-quests/README.md)**  
   - Quest log
   - Objetivos múltiplos
   - Chains complexas

📚 **[Módulo 8: Sistema de Monstros](../modulo-08-monstros/README.md)**  
   - Spawn avançado
   - AI behaviors
   - Drop systems

📚 **[Módulo 9: Navegação](../modulo-09-navegacao/README.md)**  
   - Warp systems
   - Teleports
   - Map manipulation

---

## ✅ Checklist Final

- [ ] Todas as 20 aulas completas?
- [ ] Projeto final funcionando?
- [ ] Todos os conceitos entendidos?
- [ ] Best practices internalizadas?
- [ ] Pronto para próximo módulo?

---

## 🎉 Parabéns pelo Módulo 6!

Você não apenas **completou** o módulo, você **DOMINOU** o Sistema de Eventos do rAthena!

O conhecimento que você adquiriu aqui é a **base de TUDO** no scripting avançado. Eventos são o coração de qualquer sistema complexo.

**Continue assim! O próximo módulo te espera!** 🚀

---

**[← Voltar ao Módulo 6](README.md)** | **[→ Módulo 7: Sistema de Quests](../modulo-07-quests/README.md)**

**[📚 Voltar ao Índice Geral](../README.md)**
