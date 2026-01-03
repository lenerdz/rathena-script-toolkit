# Aula 07: Boss Spawn - Sistemas Avançados de Boss

## 🎯 Objetivo da Aula

Dominar sistemas avançados de boss spawn com múltiplos bosses, respawn automático, timers e database organizado.

**Duração estimada:** 2h  
**Nível:** Avançado  
**Pré-requisito:** Aulas 01-06 completas

---

## 📖 Por Que Isso Importa?

Boss systems profissionais = **End-game content** e **player retention**!

**Boss system amador:**
- ❌ Spawn manual
- ❌ Sem respawn automático
- ❌ Desorganizado
- ❌ **Gameplay pobre!**

**Boss system profissional:**
- ✅ Spawn automático
- ✅ Múltiplos bosses
- ✅ Timers precisos
- ✅ Database organizado
- ✅ **End-game épico!**

### Analogia do Mundo Real

```
EVENTO SIMPLES:             FESTIVAL ORGANIZADO:
┌──────────────────┐       ┌───────────────────────┐
│ 1 palco          │       │ Múltiplos palcos      │
│ 1 banda          │  VS   │ Bandas diferentes     │
│ Sem agenda       │       │ Agenda sincronizada   │
│                  │       │ Horários precisos     │
│ Desorganizado    │       │ → PROFISSIONAL!       │
└──────────────────┘       └───────────────────────┘
```

**Boss system** = Festival de bosses bem organizado!

---

## 💡 Componentes de Boss System

### Estrutura Completa

```
BOSS SYSTEM ARCHITECTURE:
═════════════════════════

1. DATABASE
   • Boss names
   • Mob IDs
   • Mapas
   • Respawn times
   • Rewards

2. STATE TRACKING
   • Boss vivo/morto
   • Último kill
   • Killer name
   • Kill time

3. SPAWN MANAGEMENT
   • Auto-spawn
   • Timer checks
   • Pre-announcements

4. REWARDS
   • Custom rewards
   • Ranks por tempo
   • Party rewards

5. UI/FEEDBACK
   • Anúncios épicos
   • Status dashboard
   • Countdown timers
```

---

## 🎓 Exemplo Completo: Multi-Boss System

**Objetivo:** Sistema com 3 bosses gerenciados automaticamente.

```javascript
//═══════════════════════════════════════════════════════════
// ADVANCED BOSS SYSTEM v1.0
//═══════════════════════════════════════════════════════════

-	script	AdvancedBossSystem	-1,{
end;

OnInit:
	// ═══════════════════════════════════════
	// DATABASE DE BOSSES
	// ═══════════════════════════════════════
	
	setarray .boss_names$[0],
		"[BOSS] Golden Poring",
		"[BOSS] Shadow Lord",
		"[BOSS] Ancient Dragon";
	
	setarray .boss_mobids[0], 1002, 1046, 1039;
	
	setarray .boss_maps$[0], "prontera", "geffen", "payon";
	
	setarray .boss_respawn_time[0],
		3600,   // 1 hora
		7200,   // 2 horas
		14400;  // 4 horas
	
	// ═══════════════════════════════════════
	// STATE TRACKING
	// ═══════════════════════════════════════
	
	setarray .boss_alive[0], 0, 0, 0;
	setarray .boss_last_kill[0], 0, 0, 0;
	setarray .boss_killer_name$[0], "", "", "";
	
	// ═══════════════════════════════════════
	// LOG
	// ═══════════════════════════════════════
	
	debugmes "[BOSS SYSTEM] Inicializado com " + getarraysize(.boss_names$) + " bosses";
	
	// ═══════════════════════════════════════
	// SPAWN INICIAL
	// ═══════════════════════════════════════
	
	for (.@i = 0; .@i < getarraysize(.boss_names$); .@i++) {
		donpcevent "AdvancedBossSystem::OnSpawnBoss_" + .@i;
	}
	
	// Iniciar timer de verificação
	initnpctimer;
	end;

OnTimer60000:  // Verificar a cada 1 minuto
	// ═══════════════════════════════════════
	// CHECK RESPAWN TIMERS
	// ═══════════════════════════════════════
	
	.@now = gettimetick(2);
	
	for (.@i = 0; .@i < getarraysize(.boss_names$); .@i++) {
		if (!.boss_alive[.@i]) {
			.@elapsed = .@now - .boss_last_kill[.@i];
			.@remaining = .boss_respawn_time[.@i] - .@elapsed;
			
			// ═══════════════════════════════════════
			// TEMPO PARA RESPAWN
			// ═══════════════════════════════════════
			
			if (.@remaining <= 0) {
				donpcevent "AdvancedBossSystem::OnSpawnBoss_" + .@i;
				
			// ═══════════════════════════════════════
			// PRE-ANNOUNCEMENTS
			// ═══════════════════════════════════════
			
			} else if (.@remaining == 300) {
				// 5 minutos antes
				announce "━━ " + .boss_names$[.@i] + " respawn em 5 minutos! ━━", bc_all | bc_yellow;
				
			} else if (.@remaining == 60) {
				// 1 minuto antes
				announce "━━ " + .boss_names$[.@i] + " respawn em 1 minuto! ━━", bc_all | bc_yellow;
			}
		}
	}
	
	// Reiniciar timer
	initnpctimer;
	end;

// ═══════════════════════════════════════
// LABELS DE SPAWN (dinâmicos)
// ═══════════════════════════════════════

OnSpawnBoss_0:
OnSpawnBoss_1:
OnSpawnBoss_2:
	// Extrair ID do boss do label
	.@label$ = strnpcinfo(4);
	.@boss_id = atoi(substr(.@label$, 12, getstrlen(.@label$)));
	
	// ═══════════════════════════════════════
	// VERIFICAR SE JÁ ESTÁ VIVO
	// ═══════════════════════════════════════
	
	if (.boss_alive[.@boss_id]) {
		debugmes "[BOSS] " + .boss_names$[.@boss_id] + " já está vivo!";
		end;
	}
	
	// ═══════════════════════════════════════
	// SPAWNAR BOSS
	// ═══════════════════════════════════════
	
	monster .boss_maps$[.@boss_id], 150, 150,
		.boss_names$[.@boss_id],
		.boss_mobids[.@boss_id],
		1,
		"AdvancedBossSystem::OnBossKilled_" + .@boss_id;
	
	.boss_alive[.@boss_id] = 1;
	
	// ═══════════════════════════════════════
	// ANÚNCIO ÉPICO
	// ═══════════════════════════════════════
	
	announce "╔════════════════════════════════╗", bc_all | bc_red;
	announce "║  ☠️ BOSS SPAWN!                ║", bc_all | bc_red;
	announce "║  " + .boss_names$[.@boss_id], bc_all | bc_red;
	announce "║  Map: " + .boss_maps$[.@boss_id], bc_all | bc_red;
	announce "╚════════════════════════════════╝", bc_all | bc_red;
	
	debugmes "[BOSS] " + .boss_names$[.@boss_id] + " spawnado em " + .boss_maps$[.@boss_id];
	
	end;

// ═══════════════════════════════════════
// LABELS DE MORTE (dinâmicos)
// ═══════════════════════════════════════

OnBossKilled_0:
OnBossKilled_1:
OnBossKilled_2:
	// Extrair ID do boss
	.@label$ = strnpcinfo(4);
	.@boss_id = atoi(substr(.@label$, 13, getstrlen(.@label$)));
	
	// ═══════════════════════════════════════
	// UPDATE STATE
	// ═══════════════════════════════════════
	
	.boss_alive[.@boss_id] = 0;
	.boss_last_kill[.@boss_id] = gettimetick(2);
	.boss_killer_name$[.@boss_id] = rid2name(killerrid);
	
	// ═══════════════════════════════════════
	// ANÚNCIO DE MORTE
	// ═══════════════════════════════════════
	
	announce "╔════════════════════════════════╗", bc_all | bc_green;
	announce "║  ✓ BOSS DEFEATED!              ║", bc_all | bc_green;
	announce "║  " + .boss_names$[.@boss_id], bc_all | bc_green;
	announce "║  Killer: " + .boss_killer_name$[.@boss_id], bc_all | bc_green;
	announce "╚════════════════════════════════╝", bc_all | bc_green;
	
	// ═══════════════════════════════════════
	// REWARDS
	// ═══════════════════════════════════════
	
	if (attachrid(killerrid)) {
		// Rewards baseados no boss_id
		.@exp = ((.@boss_id + 1) * 50000);
		.@zeny = ((.@boss_id + 1) * 25000);
		
		getexp .@exp, .@exp / 2;
		getitem 512, ((.@boss_id + 1) * 10);
		Zeny += .@zeny;
		
		mes "╔════════════════════════════════╗";
		mes "║  ★ BOSS REWARD! ★              ║";
		mes "╠════════════════════════════════╣";
		mes "║  EXP: +" + .@exp + "           ║";
		mes "║  Zeny: +" + .@zeny + "         ║";
		mes "╚════════════════════════════════╝";
		next;
		
		detachrid();
	}
	
	// ═══════════════════════════════════════
	// ANÚNCIO DE RESPAWN
	// ═══════════════════════════════════════
	
	.@hours = .boss_respawn_time[.@boss_id] / 3600;
	.@minutes = (.boss_respawn_time[.@boss_id] % 3600) / 60;
	
	if (.@hours > 0) {
		announce "━━ Próximo " + .boss_names$[.@boss_id] + " em " + .@hours + "h ━━", bc_all | bc_yellow;
	} else {
		announce "━━ Próximo " + .boss_names$[.@boss_id] + " em " + .@minutes + "min ━━", bc_all | bc_yellow;
	}
	
	debugmes "[BOSS] " + .boss_names$[.@boss_id] + " morto por " + .boss_killer_name$[.@boss_id];
	
	end;
}

// ═══════════════════════════════════════════════════════════
// DASHBOARD DE STATUS
// ═══════════════════════════════════════════════════════════

prontera,150,155,4	script	Boss Dashboard	4_M_SAGE_C	{
	mes "[Boss Dashboard]";
	mes "^0000FF━━━━━━━━━━━━━━━━━━━━^000000";
	mes "  STATUS DE TODOS OS BOSSES";
	mes "^0000FF━━━━━━━━━━━━━━━━━━━━^000000";
	next;
	
	.@total_bosses = getarraysize(getvariableofnpc(.boss_names$, "AdvancedBossSystem"));
	
	for (.@i = 0; .@i < .@total_bosses; .@i++) {
		mes "[Boss #" + (.@i + 1) + "]";
		mes "━━━━━━━━━━━━━━━━━━━━";
		
		.@name$ = getvariableofnpc(.boss_names$[.@i], "AdvancedBossSystem");
		.@map$ = getvariableofnpc(.boss_maps$[.@i], "AdvancedBossSystem");
		.@alive = getvariableofnpc(.boss_alive[.@i], "AdvancedBossSystem");
		
		mes "Nome: " + .@name$;
		mes "Mapa: " + .@map$;
		
		if (.@alive) {
			mes "Status: ^00FF00VIVO^000000";
			
		} else {
			.@last_kill = getvariableofnpc(.boss_last_kill[.@i], "AdvancedBossSystem");
			.@respawn_time = getvariableofnpc(.boss_respawn_time[.@i], "AdvancedBossSystem");
			.@killer$ = getvariableofnpc(.boss_killer_name$[.@i], "AdvancedBossSystem");
			
			.@elapsed = gettimetick(2) - .@last_kill;
			.@remaining = .@respawn_time - .@elapsed;
			
			.@hours = .@remaining / 3600;
			.@minutes = (.@remaining % 3600) / 60;
			
			mes "Status: ^FF0000MORTO^000000";
			mes "Último killer: " + .@killer$;
			mes "Respawn em: " + .@hours + "h " + .@minutes + "m";
		}
		
		mes " ";
		next;
	}
	
	mes "Fim do relatório!";
	close;
}
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **Database** de bosses organizado  
✅ **Arrays** para múltiplos bosses  
✅ **State tracking** (vivo/morto)  
✅ **Auto-respawn** com timers  
✅ **Pre-announcements** (5min/1min)  
✅ **Labels dinâmicos** com substr()  
✅ **Dashboard** de status  
✅ **Rewards escaláveis**  

### Checklist de Verificação

- [ ] Database organizado?
- [ ] Multiple bosses funcionam?
- [ ] Auto-respawn correto?
- [ ] Pre-announcements?
- [ ] Dashboard implementado?

---

## 🔗 Próximos Passos

**Próxima Aula:** [MVP Mechanics](aula-08-mvp.md)

Na próxima aula você aprenderá:
- MVP rewards especiais
- Títulos e achievements
- MVP tracking
- Leaderboards

**Prepare-se para:** MVPs épicos!

---

**[→ Próxima Aula: MVP Mechanics](aula-08-mvp.md)**

[← Aula Anterior: OnMyMobDead](aula-06-onmymobdead.md) | [Voltar ao Módulo 8](README.md) | [📚 Índice Geral](../README.md)
