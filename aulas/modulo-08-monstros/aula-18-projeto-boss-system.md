# Aula 18: PROJETO - Boss System Completo

## 🎯 Objetivo do Projeto

Criar um **Boss System profissional e completo** integrando todos os conceitos aprendidos: spawn, events, drops, ranking, UI e mechanics.

**Duração estimada:** 4h  
**Nível:** Avançado  
**Pré-requisito:** Aulas 01-17 completas

---

## 📖 Escopo do Projeto

### Features Obrigatórias

```
BOSS SYSTEM v1.0:
═════════════════

✅ BOSS DATABASE
   • 5+ bosses diferentes
   • Respawn times
   • Maps configuráveis

✅ AUTO-SPAWN
   • Spawn inicial
   • Auto-respawn
   • Pre-announcements

✅ EVENT TRACKING
   • OnMobDead labels
   • Killer tracking
   • Kill times

✅ REWARDS
   • Tiered rewards
   • Performance-based
   • Custom drops

✅ RANKING
   • Top 10 killers
   • Fastest kills
   • Boss-specific

✅ UI/DASHBOARD
   • Status de todos
   • Countdowns
   • Rankings

✅ ADMIN TOOLS
   • Force spawn
   • Clear all
   • Reset rankings
```

---

## 🎓 Implementação Completa

```javascript
//═══════════════════════════════════════════════════════════
// PROFESSIONAL BOSS SYSTEM v1.0
//═══════════════════════════════════════════════════════════

-	script	ProfessionalBossSystem	-1,{
end;

OnInit:
	// ═══════════════════════════════════════
	// BOSS DATABASE
	// ═══════════════════════════════════════
	
	setarray .boss_names$[0],
		"[T1] Golden Poring",
		"[T2] Shadow Knight",
		"[T3] Ice Witch",
		"[T4] Fire Dragon",
		"[MVP] Ancient Demon";
	
	setarray .boss_mobids[0], 1002, 1046, 1113, 1031, 1039;
	
	setarray .boss_maps$[0],
		"prontera",
		"geffen",
		"payon",
		"morocc",
		"alberta";
	
	setarray .boss_respawn[0],
		1800,   // 30min
		3600,   // 1h
		7200,   // 2h
		14400,  // 4h
		28800;  // 8h
	
	// ═══════════════════════════════════════
	// STATE TRACKING
	// ═══════════════════════════════════════
	
	.total_bosses = getarraysize(.boss_names$);
	
	setarray .boss_alive[0], 0, 0, 0, 0, 0;
	setarray .boss_spawn_time[0], 0, 0, 0, 0, 0;
	setarray .boss_last_kill[0], 0, 0, 0, 0, 0;
	setarray .boss_killer$[0], "", "", "", "", "";
	setarray .boss_gid[0], 0, 0, 0, 0, 0;
	
	// ═══════════════════════════════════════
	// RANKING DATABASE (Top 10 per boss)
	// ═══════════════════════════════════════
	
	for (.@i = 0; .@i < .total_bosses; .@i++) {
		setarray .ranking_size[.@i], 0;
	}
	
	debugmes "[BOSS SYSTEM] Inicializado com " + .total_bosses + " bosses";
	
	// ═══════════════════════════════════════
	// SPAWN INICIAL
	// ═══════════════════════════════════════
	
	for (.@i = 0; .@i < .total_bosses; .@i++) {
		donpcevent "ProfessionalBossSystem::OnSpawnBoss_" + .@i;
	}
	
	// Timer de verificação
	initnpctimer;
	end;

OnTimer60000:  // A cada minuto
	// ═══════════════════════════════════════
	// CHECK RESPAWN TIMERS
	// ═══════════════════════════════════════
	
	.@now = gettimetick(2);
	
	for (.@i = 0; .@i < .total_bosses; .@i++) {
		if (!.boss_alive[.@i] && .boss_last_kill[.@i] > 0) {
			.@elapsed = .@now - .boss_last_kill[.@i];
			.@remaining = .boss_respawn[.@i] - .@elapsed;
			
			// ═══════════════════════════════════════
			// RESPAWN
			// ═══════════════════════════════════════
			
			if (.@remaining <= 0) {
				donpcevent "ProfessionalBossSystem::OnSpawnBoss_" + .@i;
				
			// ═══════════════════════════════════════
			// PRE-ANNOUNCEMENTS
			// ═══════════════════════════════════════
			
			} else if (.@remaining == 300) {
				announce "━━ " + .boss_names$[.@i] + " respawn em 5 minutos! ━━", bc_all | bc_yellow;
				
			} else if (.@remaining == 60) {
				announce "━━ " + .boss_names$[.@i] + " respawn em 1 minuto! ━━", bc_all | bc_yellow;
			}
		}
	}
	
	initnpctimer;
	end;

// ═══════════════════════════════════════════════════════════
// DYNAMIC SPAWN LABELS
// ═══════════════════════════════════════════════════════════

OnSpawnBoss_0:
OnSpawnBoss_1:
OnSpawnBoss_2:
OnSpawnBoss_3:
OnSpawnBoss_4:
	.@label$ = strnpcinfo(4);
	.@id = atoi(substr(.@label$, 12, getstrlen(.@label$)));
	
	if (.boss_alive[.@id]) end;
	
	// ═══════════════════════════════════════
	// SPAWNAR BOSS
	// ═══════════════════════════════════════
	
	.@gid = monster(.boss_maps$[.@id], 0, 0,
		.boss_names$[.@id],
		.boss_mobids[.@id],
		1,
		"ProfessionalBossSystem::OnBossKilled_" + .@id);
	
	.boss_alive[.@id] = 1;
	.boss_spawn_time[.@id] = gettimetick(2);
	.boss_gid[.@id] = .@gid;
	
	// ═══════════════════════════════════════
	// ANÚNCIO ÉPICO
	// ═══════════════════════════════════════
	
	announce "╔════════════════════════════════╗", bc_all | bc_red;
	announce "║  ☠️ BOSS SPAWN!                ║", bc_all | bc_red;
	announce "║  " + .boss_names$[.@id], bc_all | bc_red;
	announce "║  Map: " + .boss_maps$[.@id], bc_all | bc_red;
	announce "╚════════════════════════════════╝", bc_all | bc_red;
	
	debugmes "[BOSS] " + .boss_names$[.@id] + " spawnado (GID: " + .@gid + ")";
	
	end;

// ═══════════════════════════════════════════════════════════
// DYNAMIC KILL LABELS
// ═══════════════════════════════════════════════════════════

OnBossKilled_0:
OnBossKilled_1:
OnBossKilled_2:
OnBossKilled_3:
OnBossKilled_4:
	.@label$ = strnpcinfo(4);
	.@id = atoi(substr(.@label$, 13, getstrlen(.@label$)));
	
	// ═══════════════════════════════════════
	// UPDATE STATE
	// ═══════════════════════════════════════
	
	.boss_alive[.@id] = 0;
	.boss_last_kill[.@id] = gettimetick(2);
	
	.@killer$ = rid2name(killerrid);
	.boss_killer$[.@id] = .@killer$;
	
	.@kill_time = .boss_last_kill[.@id] - .boss_spawn_time[.@id];
	
	// ═══════════════════════════════════════
	// ANÚNCIO DE MORTE
	// ═══════════════════════════════════════
	
	announce "╔════════════════════════════════╗", bc_all | bc_green;
	announce "║  ✓ BOSS DEFEATED!              ║", bc_all | bc_green;
	announce "║  " + .boss_names$[.@id], bc_all | bc_green;
	announce "║  Killer: " + .@killer$, bc_all | bc_green;
	announce "║  Time: " + (.@kill_time / 60) + "m " + (.@kill_time % 60) + "s", bc_all | bc_green;
	announce "╚════════════════════════════════╝", bc_all | bc_green;
	
	// ═══════════════════════════════════════
	// REWARDS POR TIER
	// ═══════════════════════════════════════
	
	if (!attachrid(killerrid)) end;
	
	.@tier = .@id + 1;
	.@exp = 200000 * .@tier;
	.@zeny = 50000 * .@tier;
	
	getexp .@exp, .@exp / 2;
	Zeny += .@zeny;
	getitem 512, 50 * .@tier;
	
	// Rewards especiais para MVPs
	if (.@id == 4) {
		getitem 607, 3;  // 3 Yggdrasil Berry
	}
	
	// ═══════════════════════════════════════
	// RANKS POR TEMPO
	// ═══════════════════════════════════════
	
	if (.@kill_time <= 60) {
		mes "╔════════════════════════════════╗";
		mes "║  ★★★ RANK S! ★★★               ║";
		mes "║  Bonus: +100k EXP              ║";
		mes "╚════════════════════════════════╝";
		next;
		
		getexp 100000, 50000;
		announce "━━ " + .@killer$ + " ganhou RANK S em " + .boss_names$[.@id] + "! ━━", bc_all | bc_red;
		
	} else if (.@kill_time <= 180) {
		mes "╔════════════════════════════════╗";
		mes "║  ★★ RANK A! ★★                 ║";
		mes "║  Bonus: +50k EXP               ║";
		mes "╚════════════════════════════════╝";
		next;
		
		getexp 50000, 25000;
	}
	
	// ═══════════════════════════════════════
	// UPDATE RANKING
	// ═══════════════════════════════════════
	
	setd ".ranking_" + .@id + "_player$[" + .ranking_size[.@id] + "]", .@killer$;
	setd ".ranking_" + .@id + "_time[" + .ranking_size[.@id] + "]", .@kill_time;
	.ranking_size[.@id]++;
	
	// TODO: Ordenar ranking
	
	detachrid();
	
	// ═══════════════════════════════════════
	// ANÚNCIO DE RESPAWN
	// ═══════════════════════════════════════
	
	.@hours = .boss_respawn[.@id] / 3600;
	.@minutes = (.boss_respawn[.@id] % 3600) / 60;
	
	if (.@hours > 0) {
		announce "━━ Próximo " + .boss_names$[.@id] + " em " + .@hours + "h ━━", bc_all | bc_yellow;
	} else {
		announce "━━ Próximo " + .boss_names$[.@id] + " em " + .@minutes + "min ━━", bc_all | bc_yellow;
	}
	
	debugmes "[BOSS] " + .boss_names$[.@id] + " morto por " + .@killer$ + " (" + .@kill_time + "s)";
	
	end;

// ═══════════════════════════════════════════════════════════
// ADMIN COMMANDS
// ═══════════════════════════════════════════════════════════

OnAdminForceSpawn:
	.@id = getarg(0);
	
	if (.boss_alive[.@id]) {
		killmonster .boss_maps$[.@id], "ProfessionalBossSystem::OnBossKilled_" + .@id;
		.boss_alive[.@id] = 0;
	}
	
	donpcevent "ProfessionalBossSystem::OnSpawnBoss_" + .@id;
	
	end;

OnAdminClearAll:
	for (.@i = 0; .@i < .total_bosses; .@i++) {
		if (.boss_alive[.@i]) {
			killmonster .boss_maps$[.@i], "ProfessionalBossSystem::OnBossKilled_" + .@i;
			.boss_alive[.@i] = 0;
		}
	}
	
	announce "━━ Todos os bosses foram removidos! ━━", bc_all | bc_blue;
	end;
}
```

---

## 📚 Resumo do Projeto

Você criou:

✅ **Boss Database** com 5 bosses  
✅ **Auto-spawn** e auto-respawn  
✅ **Pre-announcements** (5min/1min)  
✅ **Tiered rewards** por boss tier  
✅ **Performance ranks** (S/A)  
✅ **State tracking** completo  
✅ **Admin tools**  

### Próximos Passos

- Implementar UI dashboard completa
- Sistema de ranking ordenado
- Boss phases por HP
- Party rewards

---

## 🔗 Próximos Passos

**Próxima Aula:** [Projeto: Wave Defense](aula-19-projeto-wave-defense.md)

Na próxima aula você criará:
- Sistema de waves completo
- Padrões de spawn
- Dificuldade progressiva

**Prepare-se para:** Outro projeto épico!

---

**[→ Próxima Aula: Wave Defense](aula-19-projeto-wave-defense.md)**

[← Aula Anterior: Spawn Patterns](aula-17-spawn-patterns.md) | [Voltar ao Módulo 8](README.md) | [📚 Índice Geral](../README.md)
