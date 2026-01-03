# Aula 18: Projeto - Boss Spawn Schedule Avançado

## 🎯 Objetivo da Aula

Criar sistema de spawn programado de bosses com respawn automático, tracking completo, histórico de kills e notificações inteligentes.

**Duração estimada:** 2h  
**Nível:** Avançado - Projeto Prático  
**Pré-requisito:** Aulas 01-17 completas

---

## 📖 Por Que Este Projeto Importa?

Boss spawn schedule é **fundamental para economia e progressão**! Cria ritmo e antecipação:

**Bosses sem schedule:**
- ❌ Spawn aleatório confuso
- ❌ Players não sabem quando caçar
- ❌ MVP hunters frustrados
- ❌ Economia desbalanceada

**Bosses com schedule profissional:**
- ✅ Spawn previsível
- ✅ Players se preparam
- ✅ Competição saudável
- ✅ Economia balanceada
- ✅ Tracking completo!

### Analogia do Mundo Real

```
SEM SCHEDULE:                COM SCHEDULE:
┌────────────────────┐      ┌──────────────────────────┐
│ Ônibus sem horário │      │ Ônibus com horário       │
│ Ninguém sabe       │  VS  │ • Tabela de horários     │
│ quando vai passar  │      │ • Todos se preparam      │
│ Frustração total   │      │ • Sistema previsível     │
└────────────────────┘      │ • Tracking em tempo real │
                            └──────────────────────────┘
```

---

## 🏗️ Arquitetura do Sistema

```
BOSS SPAWN SCHEDULE:
════════════════════

DATABASE:
├─ Boss Names
├─ Mob IDs
├─ Maps & Coords
├─ Respawn Times
└─ Drop Tables

TRACKING:
├─ Alive/Dead Status
├─ Last Spawn Time
├─ Last Kill Time
├─ Last Killer
└─ Total Kills

SYSTEMS:
├─ Auto Respawn
├─ Manual Spawn/Kill
├─ Notifications
├─ History Log
└─ GM Control

FLUXO:
OnInit → Spawn All → Track Status → Auto Respawn → 
Notify Players → Update History → Repeat
```

---

## 💻 Implementação Completa

```javascript
//═══════════════════════════════════════════════════════════
// BOSS SPAWN SCHEDULE SYSTEM
//═══════════════════════════════════════════════════════════

-	script	BossSpawnSystem	-1,{
end;

OnInit:
	// ═══════════════════════════════════════
	// DATABASE DE BOSSES
	// ═══════════════════════════════════════
	
	setarray .boss_names$[0],
		"Golden Poring",
		"Dark Lord",
		"Doppelganger",
		"Baphomet",
		"Pharaoh";
	
	setarray .boss_mobids[0],
		1002,  // Golden Poring (exemplo)
		1046,  // Dark Lord
		1046,  // Doppelganger
		1039,  // Baphomet
		1046;  // Pharaoh
	
	setarray .boss_maps$[0],
		"prontera",
		"geffen",
		"payon",
		"alberta",
		"izlude";
	
	setarray .boss_x[0], 150, 120, 152, 100, 100;
	setarray .boss_y[0], 150, 100, 75, 100, 100;
	
	// Intervalo de respawn (segundos)
	setarray .boss_respawn[0],
		3600,    // 1 hora
		7200,    // 2 horas
		10800,   // 3 horas
		14400,   // 4 horas
		21600;   // 6 horas
	
	// Estado dos bosses
	setarray .boss_alive[0], 0, 0, 0, 0, 0;
	setarray .boss_last_spawn[0], 0, 0, 0, 0, 0;
	setarray .boss_last_kill[0], 0, 0, 0, 0, 0;
	setarray .boss_last_killer$[0], "", "", "", "", "";
	setarray .boss_total_kills[0], 0, 0, 0, 0, 0;
	
	debugmes "═══════════════════════════════════════";
	debugmes "   BOSS SPAWN SYSTEM ONLINE";
	debugmes "═══════════════════════════════════════";
	debugmes "Total Bosses: " + getarraysize(.boss_names$);
	
	// Spawn inicial de todos os bosses
	for (.@i = 0; .@i < getarraysize(.boss_names$); .@i++) {
		debugmes "[BOSS] Spawning inicial: " + .boss_names$[.@i];
		donpcevent "BossSpawnSystem::OnSpawnBoss_" + .@i;
	}
	
	debugmes "═══════════════════════════════════════";
	
	// Iniciar timer de verificação
	initnpctimer;
	
	end;

// ═══════════════════════════════════════
// TIMER DE VERIFICAÇÃO
// ═══════════════════════════════════════

OnTimer60000:  // A cada 1 minuto
	.@now = gettimetick(2);
	.@respawned = 0;
	.@warned = 0;
	
	for (.@i = 0; .@i < getarraysize(.boss_names$); .@i++) {
		if (.boss_alive[.@i] == 0) {
			// Boss morto - verificar respawn
			.@time_since_kill = .@now - .boss_last_kill[.@i];
			
			if (.@time_since_kill >= .boss_respawn[.@i]) {
				// RESPAWN!
				donpcevent "BossSpawnSystem::OnSpawnBoss_" + .@i;
				.@respawned++;
				
			} else {
				// Avisos periódicos
				.@remaining = .boss_respawn[.@i] - .@time_since_kill;
				
				// Avisar em: 30min, 15min, 10min, 5min, 1min
				if (.@remaining == 1800 || .@remaining == 900 || 
				    .@remaining == 600 || .@remaining == 300 || 
				    .@remaining == 60) {
					
					.@mins = .@remaining / 60;
					
					if (.@mins >= 1) {
						announce .boss_names$[.@i] + " respawn em " + .@mins + " minutos!", bc_all | bc_blue;
					} else {
						announce .boss_names$[.@i] + " respawn em 1 minuto!", bc_all | bc_yellow;
					}
					
					.@warned++;
				}
			}
		}
	}
	
	if (.@respawned > 0) {
		debugmes "[BOSS] Timer: " + .@respawned + " bosses respawnados";
	}
	
	// Reiniciar timer
	initnpctimer;
	end;

// ═══════════════════════════════════════
// SPAWN DE BOSSES
// ═══════════════════════════════════════

OnSpawnBoss_0:
OnSpawnBoss_1:
OnSpawnBoss_2:
OnSpawnBoss_3:
OnSpawnBoss_4:
	// Extrair ID do label
	.@label$ = strnpcinfo(4);
	.@id = atoi(substr(.@label$, 12, getstrlen(.@label$)));
	
	// Spawnar boss
	monster .boss_maps$[.@id], 
	        .boss_x[.@id], 
	        .boss_y[.@id], 
	        .boss_names$[.@id], 
	        .boss_mobids[.@id], 
	        1, 
	        "BossSpawnSystem::OnBossKilled_" + .@id;
	
	// Atualizar estado
	.boss_alive[.@id] = 1;
	.boss_last_spawn[.@id] = gettimetick(2);
	
	// Anunciar
	announce "╔════════════════════════════════╗", bc_all | bc_yellow;
	announce "║  👹 BOSS SPAWNED!", bc_all | bc_yellow;
	announce "║  Nome: " + .boss_names$[.@id], bc_all | bc_yellow;
	announce "║  Mapa: " + .boss_maps$[.@id], bc_all | bc_yellow;
	announce "║  Coords: " + .boss_x[.@id] + ", " + .boss_y[.@id], bc_all | bc_yellow;
	announce "╚════════════════════════════════╝", bc_all | bc_yellow;
	
	debugmes "[BOSS] Spawned: " + .boss_names$[.@id] + " @ " + .boss_maps$[.@id] + 
	         " (" + .boss_x[.@id] + "," + .boss_y[.@id] + ")";
	
	end;

// ═══════════════════════════════════════
// KILL DE BOSSES
// ═══════════════════════════════════════

OnBossKilled_0:
OnBossKilled_1:
OnBossKilled_2:
OnBossKilled_3:
OnBossKilled_4:
	// Extrair ID
	.@label$ = strnpcinfo(4);
	.@id = atoi(substr(.@label$, 12, getstrlen(.@label$)));
	
	.@killer$ = strcharinfo(0);
	.@now = gettimetick(2);
	
	// Atualizar estado
	.boss_alive[.@id] = 0;
	.boss_last_kill[.@id] = .@now;
	.boss_last_killer$[.@id] = .@killer$;
	.boss_total_kills[.@id]++;
	
	// Calcular tempo de vida
	.@lifetime = .@now - .boss_last_spawn[.@id];
	.@mins = .@lifetime / 60;
	.@secs = .@lifetime % 60;
	
	// Anunciar
	announce "╔════════════════════════════════╗", bc_all | bc_red;
	announce "║  ⚔️ BOSS DEFEATED!", bc_all | bc_red;
	announce "║  Boss: " + .boss_names$[.@id], bc_all | bc_red;
	announce "║  Killer: " + .@killer$, bc_all | bc_red;
	announce "║  Tempo vivo: " + .@mins + "m " + .@secs + "s", bc_all | bc_red;
	announce "╚════════════════════════════════╝", bc_all | bc_red;
	
	// Tempo de respawn
	.@respawn_hours = .boss_respawn[.@id] / 3600;
	.@respawn_mins = (.boss_respawn[.@id] % 3600) / 60;
	
	if (.@respawn_hours >= 1) {
		announce "⏰ Respawn: " + .@respawn_hours + "h " + .@respawn_mins + "m", bc_all | bc_blue;
	} else {
		announce "⏰ Respawn: " + .@respawn_mins + " minutos", bc_all | bc_blue;
	}
	
	// Recompensa
	getexp 100000, 50000;
	getitem 512, 100;
	Zeny += 100000;
	
	announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_green;
	announce "  ✓ RECOMPENSA RECEBIDA!", bc_self | bc_green;
	announce "  +100,000 EXP", bc_self | bc_green;
	announce "  +100 Apple", bc_self | bc_green;
	announce "  +100,000 Zeny", bc_self | bc_green;
	announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_green;
	
	debugmes "[BOSS] Killed: " + .boss_names$[.@id] + " by " + .@killer$ + 
	         " (Lifetime: " + .@lifetime + "s)";
	
	// Salvar no histórico
	$@history_boss_id = .@id;
	$@history_killer$ = .@killer$;
	$@history_time = .@now;
	donpcevent "BossHistory::OnAddKill";
	
	// Incrementar stats globais
	$em_stat_boss_kills++;
	
	end;

// ═══════════════════════════════════════
// COMANDOS ADMIN
// ═══════════════════════════════════════

OnForceSpawn:
	// Recebe: $@boss_id
	
	if ($@boss_id < 0 || $@boss_id >= getarraysize(.boss_names$)) {
		debugmes "[BOSS] Erro: ID inválido: " + $@boss_id;
		end;
	}
	
	// Matar existente se vivo
	if (.boss_alive[$@boss_id]) {
		killmonster .boss_maps$[$@boss_id], "BossSpawnSystem::OnBossKilled_" + $@boss_id;
		sleep 1000;
	}
	
	// Forçar spawn
	donpcevent "BossSpawnSystem::OnSpawnBoss_" + $@boss_id;
	
	announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_yellow;
	announce "  Boss " + .boss_names$[$@boss_id] + " forçado a spawnar!", bc_all | bc_yellow;
	announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_yellow;
	
	debugmes "[BOSS] Force spawn: " + .boss_names$[$@boss_id];
	
	end;

OnForceKill:
	// Recebe: $@boss_id
	
	if ($@boss_id < 0 || $@boss_id >= getarraysize(.boss_names$)) {
		debugmes "[BOSS] Erro: ID inválido: " + $@boss_id;
		end;
	}
	
	if (!.boss_alive[$@boss_id]) {
		announce "Boss já está morto!", bc_all | bc_red;
		end;
	}
	
	// Matar
	killmonster .boss_maps$[$@boss_id], "BossSpawnSystem::OnBossKilled_" + $@boss_id;
	
	// Atualizar manualmente (pois killmonster não trigger OnBossKilled)
	.boss_alive[$@boss_id] = 0;
	.boss_last_kill[$@boss_id] = gettimetick(2);
	.boss_last_killer$[$@boss_id] = "GM Force";
	
	announce "Boss " + .boss_names$[$@boss_id] + " foi morto forçadamente!", bc_all | bc_yellow;
	
	debugmes "[BOSS] Force kill: " + .boss_names$[$@boss_id];
	
	end;
}

// ═══════════════════════════════════════
// HISTÓRICO DE KILLS
// ═══════════════════════════════════════

-	script	BossHistory	-1,{
end;

OnInit:
	.history_size = 0;
	.history_max = 100;
	
	debugmes "[HISTORY] Sistema inicializado (Max: " + .history_max + ")";
	end;

OnAddKill:
	// Recebe: $@history_boss_id, $@history_killer$, $@history_time
	
	.@boss_name$ = getvariableofnpc(.boss_names$[$@history_boss_id], "BossSpawnSystem");
	
	// Adicionar ao histórico
	if (.history_size >= .history_max) {
		// Remover mais antigo
		deletearray .history_boss$[0], 1;
		deletearray .history_killer$[0], 1;
		deletearray .history_time[0], 1;
		.history_size--;
	}
	
	.history_boss$[.history_size] = .@boss_name$;
	.history_killer$[.history_size] = $@history_killer$;
	.history_time[.history_size] = $@history_time;
	.history_size++;
	
	debugmes "[HISTORY] Added: " + .@boss_name$ + " by " + $@history_killer$ + 
	         " (Total: " + .history_size + ")";
	
	end;

OnGetRecent:
	// Retorna últimos N kills via arrays temporários
	// (para uso em NPCs de consulta)
	end;
}
```

---

## 🎮 Painéis de Interface

### Painel GM

```javascript
prontera,150,150,4	script	Boss Control	4_M_SAGE_C	{
	if (getgmlevel() < 99) {
		mes "Acesso restrito!";
		close;
	}
	
	while (1) {
		mes "[Boss Control Panel]";
		mes "Gerenciamento completo!";
		next;
		
		mes "[Menu Principal]";
		next;
		
		switch (select("Ver Status:Forçar Spawn:Forçar Kill:Ver Histórico:Sair")) {
		case 1:
			callsub(L_ViewStatus);
			continue;
		case 2:
			callsub(L_ForceSpawn);
			continue;
		case 3:
			callsub(L_ForceKill);
			continue;
		case 4:
			callsub(L_ViewHistory);
			continue;
		case 5:
			mes "Até mais!";
			close;
		}
	}
	end;

L_ViewStatus:
	mes "[Status de Bosses]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	for (.@i = 0; .@i < 5; .@i++) {
		.@name$ = getvariableofnpc(.boss_names$[.@i], "BossSpawnSystem");
		.@alive = getvariableofnpc(.boss_alive[.@i], "BossSpawnSystem");
		
		if (.@alive) {
			mes "^00FF00●^000000 " + .@name$ + " (VIVO)";
		} else {
			.@last_kill = getvariableofnpc(.boss_last_kill[.@i], "BossSpawnSystem");
			.@respawn = getvariableofnpc(.boss_respawn[.@i], "BossSpawnSystem");
			.@now = gettimetick(2);
			
			.@remaining = .@respawn - (.@now - .@last_kill);
			.@hours = .@remaining / 3600;
			.@mins = (.@remaining % 3600) / 60;
			
			mes "^FF0000○^000000 " + .@name$ + " (" + .@hours + "h " + .@mins + "m)";
		}
	}
	
	next;
	return;

L_ForceSpawn:
	mes "Escolha o boss:";
	next;
	
	.@choice = select(
		getvariableofnpc(.boss_names$[0], "BossSpawnSystem") + ":" +
		getvariableofnpc(.boss_names$[1], "BossSpawnSystem") + ":" +
		getvariableofnpc(.boss_names$[2], "BossSpawnSystem") + ":" +
		getvariableofnpc(.boss_names$[3], "BossSpawnSystem") + ":" +
		getvariableofnpc(.boss_names$[4], "BossSpawnSystem")
	) - 1;
	
	$@boss_id = .@choice;
	donpcevent "BossSpawnSystem::OnForceSpawn";
	
	mes "✓ Boss spawnado!";
	next;
	return;

L_ForceKill:
	mes "Escolha o boss para matar:";
	next;
	
	.@choice = select(
		getvariableofnpc(.boss_names$[0], "BossSpawnSystem") + ":" +
		getvariableofnpc(.boss_names$[1], "BossSpawnSystem") + ":" +
		getvariableofnpc(.boss_names$[2], "BossSpawnSystem") + ":" +
		getvariableofnpc(.boss_names$[3], "BossSpawnSystem") + ":" +
		getvariableofnpc(.boss_names$[4], "BossSpawnSystem")
	) - 1;
	
	$@boss_id = .@choice;
	donpcevent "BossSpawnSystem::OnForceKill";
	
	mes "✓ Boss morto!";
	next;
	return;

L_ViewHistory:
	.@size = getvariableofnpc(.history_size, "BossHistory");
	
	mes "[Histórico de Kills]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	if (.@size == 0) {
		mes "Nenhum kill registrado!";
	} else {
		.@start = max(0, .@size - 10);
		
		for (.@i = .@size - 1; .@i >= .@start; .@i--) {
			.@boss$ = getvariableofnpc(.history_boss$[.@i], "BossHistory");
			.@killer$ = getvariableofnpc(.history_killer$[.@i], "BossHistory");
			
			mes "#" + (.@i + 1) + ". " + .@boss$ + " - " + .@killer$;
		}
	}
	
	next;
	return;
}
```

---

## ✅ Checklist de Conclusão

- [ ] Database de bosses configurada?
- [ ] Spawn inicial funciona?
- [ ] Auto-respawn ativo?
- [ ] Notificações em tempo real?
- [ ] Histórico salvando?
- [ ] Painel GM completo?
- [ ] Force spawn/kill funcionando?
- [ ] Tracking preciso?

---

## 📚 Resumo do Projeto

Você criou:

✅ **Database completo** de bosses  
✅ **Auto-respawn** com timers  
✅ **Tracking** de status em tempo real  
✅ **Notificações** inteligentes  
✅ **Histórico** de kills  
✅ **Painel GM** com controles  
✅ **Force spawn/kill** manual  
✅ **Estatísticas** detalhadas  

---

**[→ Próxima Aula: Best Practices](aula-19-projeto-best-practices.md)**

[← Aula Anterior: Projeto Auto-Events](aula-17-projeto-auto-events.md) | [Voltar ao Módulo 6](README.md) | [📚 Índice Geral](../README.md)
