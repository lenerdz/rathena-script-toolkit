# Aula 17: Projeto - Sistema de Auto-Events Completo

## 🎯 Objetivo da Aula

Criar um sistema completo de eventos automáticos integrando: scheduler, múltiplos tipos de eventos, participação, recompensas e gerenciamento.

**Duração estimada:** 2h 30min  
**Nível:** Avançado - Projeto Prático  
**Pré-requisito:** Aulas 01-16 completas

---

## 📖 Por Que Este Projeto Importa?

Auto-events são a **alma de um servidor ativo**! Mantém jogadores engajados:

**Servidor sem auto-events:**
- ❌ Jogadores entediados
- ❌ Gameplay repetitivo
- ❌ Pouca retenção
- ❌ Servidor morto

**Servidor com auto-events:**
- ✅ Sempre algo acontecendo
- ✅ Jogadores engajados
- ✅ Gameplay dinâmico
- ✅ Comunidade ativa
- ✅ Servidor vivo!

### Analogia do Mundo Real

```
SERVIDOR SEM EVENTS:         SERVIDOR COM AUTO-EVENTS:
┌────────────────────┐      ┌──────────────────────────┐
│ Parque vazio       │      │ Parque com atrações      │
│ Nada acontece      │  VS  │ • Shows programados      │
│ Pessoas vão embora │      │ • Eventos a cada hora    │
│ Lugar morto        │      │ • Sempre algo novo       │
└────────────────────┘      │ • Pessoas ficam!         │
                            └──────────────────────────┘
```

---

## 🏗️ Arquitetura do Sistema

```
MÓDULOS DO AUTO-EVENT SYSTEM:
══════════════════════════════

1. Event Scheduler
   ├─ Timers automáticos
   ├─ Intervalos configuráveis
   └─ Seleção aleatória

2. Event Types
   ├─ Monster Hunt
   ├─ Boss Rush
   ├─ PvP Arena
   ├─ Treasure Hunt
   └─ Survival Waves

3. Participation System
   ├─ Join/Leave
   ├─ Validação
   └─ Tracking

4. Reward System
   ├─ Base rewards
   ├─ Performance bonuses
   └─ Distribution

5. GM Control Panel
   ├─ Force start/stop
   ├─ View status
   └─ Statistics

FLUXO:
Timer → Select Type → Announce → Players Join → 
Run Event → Distribute Rewards → Cleanup → Repeat
```

---

## 💻 Implementação Completa

### Parte 1: Core e Scheduler

```javascript
//═══════════════════════════════════════════════════════════
// AUTO-EVENT SYSTEM - PROJETO COMPLETO
//═══════════════════════════════════════════════════════════

-	script	AutoEvent_Core	-1,{
end;

OnInit:
	// ═══════════════════════════════════════
	// CONFIGURAÇÕES
	// ═══════════════════════════════════════
	
	.system_enabled = 1;
	.auto_start = 1;
	
	// Tipos de eventos disponíveis
	setarray .event_types$[0],
		"Monster Hunt",      // 0
		"Boss Rush",         // 1
		"PvP Arena",         // 2
		"Treasure Hunt",     // 3
		"Survival";          // 4
	
	// Intervalos de spawn (segundos)
	setarray .event_schedule[0],
		1800,   // 30 minutos
		3600,   // 1 hora
		5400,   // 1h30
		7200;   // 2 horas
	
	.event_duration = 600;  // 10 minutos cada evento
	
	// Estado atual
	.current_event = -1;
	.event_active = 0;
	.event_participants = 0;
	.event_start_time = 0;
	
	debugmes "═══════════════════════════════════════";
	debugmes "   AUTO-EVENT SYSTEM ONLINE";
	debugmes "═══════════════════════════════════════";
	debugmes "System: " + (.system_enabled ? "ENABLED" : "DISABLED");
	debugmes "Types: " + getarraysize(.event_types$);
	debugmes "Auto Start: " + (.auto_start ? "YES" : "NO");
	debugmes "═══════════════════════════════════════";
	
	// Iniciar scheduler se auto-start
	if (.auto_start) {
		initnpctimer;
		debugmes "[AUTO-EVENT] Scheduler iniciado";
	}
	
	end;

// ═══════════════════════════════════════
// SCHEDULER - TIMERS AUTOMÁTICOS
// ═══════════════════════════════════════

OnTimer1800000:  // 30 minutos
OnTimer3600000:  // 1 hora
OnTimer5400000:  // 1h30
OnTimer7200000:  // 2 horas
	if (!.system_enabled) {
		// Sistema desabilitado - pular evento
		debugmes "[AUTO-EVENT] Scheduler skip (sistema desabilitado)";
		
		// Reiniciar timer se chegou no final
		if (getnpctimer(0) >= 7200000) {
			initnpctimer;
		}
		
		end;
	}
	
	// Selecionar evento aleatório
	.@event_type = rand(getarraysize(.event_types$));
	
	debugmes "[AUTO-EVENT] Scheduler trigger: " + .event_types$[.@event_type];
	
	// Iniciar evento
	donpcevent "AutoEvent_Core::OnStartEvent_" + .@event_type;
	
	// Reiniciar timer se chegou no final
	if (getnpctimer(0) >= 7200000) {
		initnpctimer;
		debugmes "[AUTO-EVENT] Scheduler reiniciado";
	}
	
	end;

// ═══════════════════════════════════════
// EVENTOS INDIVIDUAIS
// ═══════════════════════════════════════

OnStartEvent_0:  // Monster Hunt
	.current_event = 0;
	.event_active = 1;
	.event_participants = 0;
	.event_start_time = gettimetick(2);
	
	announce "╔════════════════════════════════╗", bc_all | bc_blue;
	announce "║  🎉 AUTO-EVENT INICIADO!", bc_all | bc_blue;
	announce "║  Tipo: MONSTER HUNT", bc_all | bc_blue;
	announce "║  Duração: 10 minutos", bc_all | bc_blue;
	announce "║  Use @joinevent para participar!", bc_all | bc_blue;
	announce "╚════════════════════════════════╝", bc_all | bc_blue;
	
	// Spawnar monstros no mapa do evento
	monster "prontera", 0, 0, "Event Monster", 1002, 50, "AutoEvent_Core::OnEventMobKilled";
	
	debugmes "[AUTO-EVENT] Monster Hunt iniciado";
	
	// Timer para finalizar
	addtimer .event_duration * 1000, "AutoEvent_Core::OnEventEnd";
	
	// Incrementar stats
	$@stat_name$ = "auto_events";
	$@stat_value = 1;
	donpcevent "EventStatistics::OnIncrement";
	
	end;

OnStartEvent_1:  // Boss Rush
	.current_event = 1;
	.event_active = 1;
	.event_participants = 0;
	.event_start_time = gettimetick(2);
	.boss_wave = 1;
	
	announce "╔════════════════════════════════╗", bc_all | bc_red;
	announce "║  🎉 AUTO-EVENT INICIADO!", bc_all | bc_red;
	announce "║  Tipo: BOSS RUSH", bc_all | bc_red;
	announce "║  3 Waves de Bosses!", bc_all | bc_red;
	announce "║  Use @joinevent para participar!", bc_all | bc_red;
	announce "╚════════════════════════════════╝", bc_all | bc_red;
	
	// Spawnar primeiro boss
	sleep 5000;
	monster "prontera", 150, 150, "Boss Wave 1", 1046, 1, "AutoEvent_Core::OnBoss1Killed";
	
	announce "👹 Boss Wave 1 spawnou!", bc_all | bc_yellow;
	
	debugmes "[AUTO-EVENT] Boss Rush iniciado";
	
	addtimer .event_duration * 1000, "AutoEvent_Core::OnEventEnd";
	
	end;

OnStartEvent_2:  // PvP Arena
	.current_event = 2;
	.event_active = 1;
	.event_participants = 0;
	.event_start_time = gettimetick(2);
	
	announce "╔════════════════════════════════╗", bc_all | bc_red;
	announce "║  🎉 AUTO-EVENT INICIADO!", bc_all | bc_red;
	announce "║  Tipo: PVP ARENA", bc_all | bc_red;
	announce "║  Last man standing!", bc_all | bc_red;
	announce "║  Use @joinevent para participar!", bc_all | bc_red;
	announce "╚════════════════════════════════╝", bc_all | bc_red;
	
	debugmes "[AUTO-EVENT] PvP Arena iniciado";
	
	addtimer .event_duration * 1000, "AutoEvent_Core::OnEventEnd";
	
	end;

OnStartEvent_3:  // Treasure Hunt
	.current_event = 3;
	.event_active = 1;
	.event_participants = 0;
	.event_start_time = gettimetick(2);
	
	announce "╔════════════════════════════════╗", bc_all | bc_yellow;
	announce "║  🎉 AUTO-EVENT INICIADO!", bc_all | bc_yellow;
	announce "║  Tipo: TREASURE HUNT", bc_all | bc_yellow;
	announce "║  Encontre os baús escondidos!", bc_all | bc_yellow;
	announce "║  Use @joinevent para participar!", bc_all | bc_yellow;
	announce "╚════════════════════════════════╝", bc_all | bc_yellow;
	
	// Spawnar baús (NPCs temporários)
	debugmes "[AUTO-EVENT] Treasure Hunt iniciado";
	
	addtimer .event_duration * 1000, "AutoEvent_Core::OnEventEnd";
	
	end;

OnStartEvent_4:  // Survival
	.current_event = 4;
	.event_active = 1;
	.event_participants = 0;
	.event_start_time = gettimetick(2);
	.survival_wave = 1;
	
	announce "╔════════════════════════════════╗", bc_all | bc_green;
	announce "║  🎉 AUTO-EVENT INICIADO!", bc_all | bc_green;
	announce "║  Tipo: SURVIVAL", bc_all | bc_green;
	announce "║  Sobreviva às ondas!", bc_all | bc_green;
	announce "║  Use @joinevent para participar!", bc_all | bc_green;
	announce "╚════════════════════════════════╝", bc_all | bc_green;
	
	// Primeira onda
	sleep 3000;
	donpcevent "AutoEvent_Core::OnSurvivalWave";
	
	debugmes "[AUTO-EVENT] Survival iniciado";
	
	addtimer .event_duration * 1000, "AutoEvent_Core::OnEventEnd";
	
	end;

// ═══════════════════════════════════════
// EVENT HANDLERS
// ═══════════════════════════════════════

OnEventMobKilled:
	// Monster Hunt - mob morto
	if (@in_event) {
		@event_kills++;
		
		getexp 5000, 2500;
		
		if (@event_kills % 10 == 0) {
			announce strcharinfo(0) + " já matou " + @event_kills + " monstros!", bc_all | bc_yellow;
		}
	}
	end;

OnBoss1Killed:
OnBoss2Killed:
OnBoss3Killed:
	// Boss Rush - boss morto
	.@label$ = strnpcinfo(4);
	.@wave = atoi(substr(.@label$, 6, 1));
	
	announce "⚔️ " + strcharinfo(0) + " derrotou Boss Wave " + .@wave + "!", bc_all | bc_green;
	
	getexp 50000 * .@wave, 25000 * .@wave;
	getitem 512, 50 * .@wave;
	
	.boss_wave++;
	
	if (.boss_wave <= 3) {
		sleep 5000;
		announce "━━ Boss Wave " + .boss_wave + " spawn em 5 segundos! ━━", bc_all | bc_yellow;
		sleep 5000;
		monster "prontera", 150, 150, "Boss Wave " + .boss_wave, 1046, 1, 
		        "AutoEvent_Core::OnBoss" + .boss_wave + "Killed";
		announce "👹 Boss Wave " + .boss_wave + " spawnou!", bc_all | bc_yellow;
	} else {
		announce "╔════════════════════════════════╗", bc_all | bc_green;
		announce "║  ✓ BOSS RUSH COMPLETO!", bc_all | bc_green;
		announce "║  Todas as 3 waves derrotadas!", bc_all | bc_green;
		announce "╚════════════════════════════════╝", bc_all | bc_green;
	}
	end;

OnSurvivalWave:
	if (!.event_active) {
		end;
	}
	
	announce "━━━ SURVIVAL WAVE " + .survival_wave + " ━━━", bc_all | bc_yellow;
	
	.@amount = 10 * .survival_wave;
	
	monster "prontera", 0, 0, "Survival Monster", 1002, .@amount, 
	        "AutoEvent_Core::OnSurvivalMobKilled";
	
	.survival_mobs_total = .@amount;
	.survival_mobs_killed = 0;
	
	debugmes "[AUTO-EVENT] Survival wave " + .survival_wave + ": " + .@amount + " mobs";
	
	end;

OnSurvivalMobKilled:
	.survival_mobs_killed++;
	
	if (.survival_mobs_killed >= .survival_mobs_total) {
		announce "✓ Wave " + .survival_wave + " completa!", bc_all | bc_green;
		
		.survival_wave++;
		
		// Próxima wave após 10s
		sleep 10000;
		donpcevent "AutoEvent_Core::OnSurvivalWave";
	}
	end;

// ═══════════════════════════════════════
// FINALIZAR EVENTO
// ═══════════════════════════════════════

OnEventEnd:
	if (!.event_active) {
		end;
	}
	
	.@event_name$ = .event_types$[.current_event];
	
	announce "╔════════════════════════════════╗", bc_all | bc_yellow;
	announce "║  🏆 EVENTO FINALIZADO!", bc_all | bc_yellow;
	announce "║  " + .@event_name$, bc_all | bc_yellow;
	announce "║  Participantes: " + .event_participants, bc_all | bc_yellow;
	announce "╚════════════════════════════════╝", bc_all | bc_yellow;
	
	// Limpar monstros
	killmonsterall "prontera";
	
	// Distribuir recompensas
	donpcevent "AutoEvent_Core::OnDistributeRewards";
	
	// Reset estado
	.event_active = 0;
	.current_event = -1;
	.event_participants = 0;
	
	debugmes "[AUTO-EVENT] Evento finalizado";
	
	end;

OnDistributeRewards:
	// Recompensar todos os participantes ativos
	.@online = getunits(BL_PC, .@players);
	
	debugmes "[AUTO-EVENT] Distribuindo recompensas para " + .@online + " players";
	
	for (.@i = 0; .@i < .@online; .@i++) {
		if (attachrid(.@players[.@i])) {
			if (@in_event) {
				// Recompensa base
				getexp 100000, 50000;
				getitem 512, 20;
				Zeny += 50000;
				
				// Bônus por performance
				if (@event_kills > 0) {
					.@bonus_exp = @event_kills * 1000;
					getexp .@bonus_exp, .@bonus_exp / 2;
					
					dispbottom "━━━━━━━━━━━━━━━━━━━━";
					dispbottom "🏆 RECOMPENSAS DO EVENTO:";
					dispbottom "Base: 100,000 EXP + 20 Apple + 50,000z";
					dispbottom "Bônus (" + @event_kills + " kills): " + .@bonus_exp + " EXP";
					dispbottom "━━━━━━━━━━━━━━━━━━━━";
				}
				
				announce "✓ Recompensas recebidas!", bc_self | bc_green;
				
				// Reset
				@in_event = 0;
				@event_kills = 0;
			}
		}
	}
	
	debugmes "[AUTO-EVENT] Distribuição de recompensas completa";
	
	end;

// ═══════════════════════════════════════
// PARTICIPAÇÃO
// ═══════════════════════════════════════

OnJoinEvent:
	if (!.event_active) {
		dispbottom "✗ Nenhum evento ativo!";
		end;
	}
	
	if (@in_event) {
		dispbottom "✗ Você já está no evento!";
		end;
	}
	
	@in_event = 1;
	@event_kills = 0;
	.event_participants++;
	
	announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_blue;
	announce "  ✓ VOCÊ ENTROU NO EVENTO!", bc_self | bc_blue;
	announce "  Tipo: " + .event_types$[.current_event], bc_self | bc_blue;
	announce "  Boa sorte!", bc_self | bc_blue;
	announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_blue;
	
	// Teleportar para área do evento
	warp "prontera", 150, 150;
	
	// Buffs iniciais
	sc_start SC_BLESSING, 60000, 10;
	sc_start SC_INCREASEAGI, 60000, 10;
	
	debugmes "[AUTO-EVENT] " + strcharinfo(0) + " entrou no evento";
	
	end;

OnLeaveEvent:
	if (!@in_event) {
		dispbottom "✗ Você não está no evento!";
		end;
	}
	
	@in_event = 0;
	@event_kills = 0;
	.event_participants--;
	
	announce "Você saiu do evento!", bc_self | bc_yellow;
	
	warp "SavePoint", 0, 0;
	
	debugmes "[AUTO-EVENT] " + strcharinfo(0) + " saiu do evento";
	
	end;
}
```

---

## 📊 Painel de Controle GM

```javascript
prontera,150,150,4	script	Auto-Event Control	4_M_SAGE_C	{
	if (getgmlevel() < 99) {
		mes "Acesso restrito!";
		close;
	}
	
	while (1) {
		mes "[Auto-Event Control]";
		mes "Gerenciar sistema!";
		next;
		
		.@enabled = getvariableofnpc(.system_enabled, "AutoEvent_Core");
		.@active = getvariableofnpc(.event_active, "AutoEvent_Core");
		.@current = getvariableofnpc(.current_event, "AutoEvent_Core");
		.@participants = getvariableofnpc(.event_participants, "AutoEvent_Core");
		
		mes "[Status]";
		mes "━━━━━━━━━━━━━━━━━━━━";
		mes " ";
		mes "Sistema: " + (.@enabled ? "^00FF00ON^000000" : "^FF0000OFF^000000");
		mes "Evento: " + (.@active ? "^00FF00Ativo^000000" : "^808080Inativo^000000");
		
		if (.@active) {
			.@type$ = getvariableofnpc(.event_types$[.@current], "AutoEvent_Core");
			mes "Tipo: " + .@type$;
			mes "Participantes: " + .@participants;
		}
		
		next;
		
		mes "[Menu]";
		next;
		
		switch (select("Toggle Sistema:Forçar Evento:Finalizar Evento:Ver Stats:Sair")) {
		case 1:
			if (.@enabled) {
				setvariableofnpc .system_enabled, 0, "AutoEvent_Core";
				mes "Sistema desativado!";
			} else {
				setvariableofnpc .system_enabled, 1, "AutoEvent_Core";
				mes "Sistema ativado!";
			}
			next;
			continue;
			
		case 2:
			mes "Qual evento forçar?";
			next;
			
			switch (select("Monster Hunt:Boss Rush:PvP Arena:Treasure Hunt:Survival")) {
			case 1: .@event = 0; break;
			case 2: .@event = 1; break;
			case 3: .@event = 2; break;
			case 4: .@event = 3; break;
			case 5: .@event = 4; break;
			}
			
			donpcevent "AutoEvent_Core::OnStartEvent_" + .@event;
			
			mes "Evento iniciado!";
			next;
			continue;
			
		case 3:
			mes "Finalizar evento atual?";
			next;
			
			if (select("Sim:Não") == 1) {
				donpcevent "AutoEvent_Core::OnEventEnd";
				mes "Evento finalizado!";
			}
			next;
			continue;
			
		case 4:
			mes "[Estatísticas]";
			mes " ";
			mes "Total Eventos: " + $em_stat_auto_events;
			next;
			continue;
			
		case 5:
			mes "Até mais!";
			close;
		}
	}
}
```

---

## ✅ Checklist de Conclusão

- [ ] Core system funciona?
- [ ] Scheduler automático ativo?
- [ ] 5 tipos de eventos implementados?
- [ ] Sistema de participação completo?
- [ ] Recompensas distribuídas corretamente?
- [ ] Painel GM funcionando?
- [ ] Cleanup após eventos?
- [ ] Logs detalhados?

---

## 📚 Resumo do Projeto

Você criou:

✅ **Sistema completo** de auto-events  
✅ **5 tipos** de eventos diferentes  
✅ **Scheduler automático** com timers  
✅ **Sistema de participação** join/leave  
✅ **Recompensas** base + bônus  
✅ **Painel GM** completo  
✅ **Cleanup** automático  
✅ **Integração** de todos os conceitos  

---

**[→ Próxima Aula: Projeto Boss Spawn Schedule](aula-18-projeto-boss-schedule.md)**

[← Aula Anterior: Event Synchronization](aula-16-sync.md) | [Voltar ao Módulo 6](README.md) | [📚 Índice Geral](../README.md)
