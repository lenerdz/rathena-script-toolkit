# Aula 16: PROJETO - Party Dungeon

## 🎯 Objetivo do Projeto

Criar uma dungeon cooperativa para grupos de 3-12 jogadores com mecânicas de teamwork.

**Duração estimada:** 3 horas  
**Nível:** Projeto Prático  
**Complexidade:** ⭐⭐⭐⭐⭐

---

## 📖 Especificações

### **Nome:** "Dragon's Lair" (Covil do Dragão)

**Features:**
- Party de 3-12 jogadores
- Mecânicas cooperativas
- Boss com fases
- Roles (Tank/DPS/Support)
- Loot compartilhado
- Party size scaling
- Tempo limite: 1 hora

---

## 🎨 Código Completo

```javascript
//═══════════════════════════════════════════════════════════
// PROJETO: DRAGON'S LAIR - PARTY DUNGEON
//═══════════════════════════════════════════════════════════

prontera,155,180,4	script	Dragon's Lair	4_M_DRGMASTER	{
	
	.@party_id = getcharid(1);
	
	if (.@party_id == 0) {
		mes "[Dragon Master]";
		mes "^FF0000Você precisa estar em uma party!^000000";
		close;
	}
	
	// Apenas líder
	if (getpartyleader(.@party_id, 2) != getcharid(0)) {
		mes "[Dragon Master]";
		mes "Apenas o ^0000FFlíder^000000 pode criar!";
		close;
	}
	
	mes "[Dragon Master]";
	mes "Bem-vindo ao Dragon's Lair!";
	mes "Dungeon cooperativa para 3-12 jogadores.";
	next;
	
	// Verificar party
	if (!instance_check_party(.@party_id, 3, 99, 150)) {
		mes "[Dragon Master]";
		mes "^FF0000Requisitos:^000000";
		mes "- Mínimo 3 membros";
		mes "- Level 99-150";
		mes "- Todos no mesmo mapa";
		close;
	}
	
	mes "[Dragon Master]";
	mes "Party OK!";
	mes "Membros: " + getpartymember(.@party_id, 0);
	next;
	
	mes "[Dragon Master]";
	mes "Criar dungeon?";
	next;
	
	if (select("Sim!:Não") == 2) close;
	
	// Criar
	.@id = instance_create("Dragon's Lair", .@party_id);
	
	if (.@id < 0) {
		mes "Erro!";
		close;
	}
	
	instance_attachmap("1@tower", .@id);
	instance_set_timeout(3600, 300, .@id);
	
	// Salvar party size para scaling
	setinstancevar("party_size", getpartymember(.@party_id, 0), .@id);
	setinstancevar("start_time", gettimetick(2), .@id);
	
	mes "Criado! Todos podem entrar!";
	
	announce "Dragon's Lair criada! Entrem agora!", bc_party | bc_blue;
	
	close2;
	instance_enter("1@tower");
	end;
}

// ═══════════════════════════════════════
// CONTROLADOR
// ═══════════════════════════════════════

1@tower,1,1,0	script	DragonController	FAKE_NPC,{
end;

OnInstanceInit:
	.@map$ = instance_mapname("1@tower");
	.@party_size = getinstancevar("party_size");
	
	mapannounce .@map$, "=== DRAGON'S LAIR ===", bc_map | bc_blue;
	sleep 2000;
	mapannounce .@map$, "Party: " + .@party_size + " jogadores", bc_map | bc_cyan;
	sleep 2000;
	mapannounce .@map$, "Trabalhem juntos!", bc_map | bc_blue;
	
	sleep 5000;
	
	// FASE 1: Limpar área
	donpcevent instance_npcname("DragonController") + "::OnPhase1";
	
	end;

// ────────────────────────────────────
// FASE 1: LIMPEZA
// ────────────────────────────────────

OnPhase1:
	.@map$ = instance_mapname("1@tower");
	.@party_size = getinstancevar("party_size");
	
	mapannounce .@map$, "FASE 1: Eliminem os guardas!", bc_map | bc_yellow;
	
	// Scaling: 10 por jogador
	.@count = 10 * .@party_size;
	
	monster .@map$, 0, 0, "Dragon Guard", 1046, .@count,
	        instance_npcname("DragonController") + "::OnPhase1Clear";
	
	.phase1_count = .@count;
	end;

OnPhase1Clear:
	.phase1_count--;
	if (.phase1_count > 0) end;
	
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "FASE 1 completa!", bc_map | bc_green;
	
	sleep 5000;
	
	// FASE 2: Puzzle cooperativo
	donpcevent instance_npcname("DragonController") + "::OnPhase2";
	
	end;

// ────────────────────────────────────
// FASE 2: PUZZLE DE 4 SWITCHES
// ────────────────────────────────────

OnPhase2:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "FASE 2: Ativem os 4 switches SIMULTANEAMENTE!", bc_map | bc_yellow;
	sleep 2000;
	mapannounce .@map$, "Você tem 10 segundos após o primeiro!", bc_map | bc_red;
	
	// Habilitar switches
	enablenpc instance_npcname("Switch1#dragon");
	enablenpc instance_npcname("Switch2#dragon");
	enablenpc instance_npcname("Switch3#dragon");
	enablenpc instance_npcname("Switch4#dragon");
	
	setinstancevar("switches_activated", 0);
	setinstancevar("first_switch_time", 0);
	
	end;

OnSwitchActivated:
	.@switches = getinstancevar("switches_activated") + 1;
	setinstancevar("switches_activated", .@switches);
	
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "Switch " + .@switches + "/4 ativado!", bc_map | bc_cyan;
	
	// Primeiro switch?
	if (.@switches == 1) {
		setinstancevar("first_switch_time", gettimetick(2));
		
		// Timer de 10 segundos
		sleep 10000;
		
		if (getinstancevar("switches_activated") < 4) {
			// Falhou!
			mapannounce .@map$, "Tempo esgotado! Resetando...", bc_map | bc_red;
			
			// Reset
			setinstancevar("switches_activated", 0);
			setinstancevar("first_switch_time", 0);
			
			// Desabilitar e reabilitar switches
			disablenpc instance_npcname("Switch1#dragon");
			disablenpc instance_npcname("Switch2#dragon");
			disablenpc instance_npcname("Switch3#dragon");
			disablenpc instance_npcname("Switch4#dragon");
			
			sleep 3000;
			
			enablenpc instance_npcname("Switch1#dragon");
			enablenpc instance_npcname("Switch2#dragon");
			enablenpc instance_npcname("Switch3#dragon");
			enablenpc instance_npcname("Switch4#dragon");
		}
	}
	
	// Todos ativados?
	if (.@switches >= 4) {
		mapannounce .@map$, "PUZZLE RESOLVIDO!", bc_map | bc_green;
		
		sleep 5000;
		
		// Boss fight
		donpcevent instance_npcname("DragonController") + "::OnBossFight";
	}
	
	end;

// ────────────────────────────────────
// FASE 3: BOSS FIGHT
// ────────────────────────────────────

OnBossFight:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "════════════════════════", bc_map | bc_red;
	mapannounce .@map$, "   O DRAGÃO DESPERTOU!  ", bc_map | bc_red;
	mapannounce .@map$, "════════════════════════", bc_map | bc_red;
	
	sleep 5000;
	
	// Spawnar dragão
	.@boss_gid = monster(.@map$, 100, 100, "Ancient Dragon", 1039, 1,
	                     instance_npcname("DragonController") + "::OnBossDead");
	
	setinstancevar("boss_gid", .@boss_gid);
	setinstancevar("boss_phase", 1);
	
	// Scaling HP por party size
	.@party_size = getinstancevar("party_size");
	.@base_hp = getunitdata(.@boss_gid, UMOB_MAXHP);
	.@scaled_hp = .@base_hp * (100 + (.@party_size - 1) * 30) / 100;
	
	setunitdata .@boss_gid, UMOB_MAXHP, .@scaled_hp;
	setunitdata .@boss_gid, UMOB_HP, .@scaled_hp;
	
	// Iniciar monitoramento
	initnpctimer;
	
	end;

// Monitorar HP do boss
OnTimer3000:
	.@boss_gid = getinstancevar("boss_gid");
	
	if (!unitexists(.@boss_gid)) {
		stopnpctimer;
		end;
	}
	
	.@max_hp = getunitdata(.@boss_gid, UMOB_MAXHP);
	.@cur_hp = getunitdata(.@boss_gid, UMOB_HP);
	.@hp_pct = (.@cur_hp * 100) / .@max_hp;
	
	.@phase = getinstancevar("boss_phase");
	
	// Fases do boss
	if (.@hp_pct <= 75 && .@phase == 1) {
		setinstancevar("boss_phase", 2);
		donpcevent instance_npcname("DragonController") + "::OnBossPhase2";
	}
	else if (.@hp_pct <= 50 && .@phase == 2) {
		setinstancevar("boss_phase", 3);
		donpcevent instance_npcname("DragonController") + "::OnBossPhase3";
	}
	else if (.@hp_pct <= 25 && .@phase == 3) {
		setinstancevar("boss_phase", 4);
		donpcevent instance_npcname("DragonController") + "::OnBossPhase4";
	}
	
	initnpctimer;
	end;

OnBossPhase2:
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "Dragon: FOOLISH MORTALS!", bc_map | bc_red;
	
	// Spawnar minions
	.@party_size = getinstancevar("party_size");
	monster .@map$, 0, 0, "Whelp", 1002, 5 * .@party_size;
	
	end;

OnBossPhase3:
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "Dragon: FEEL MY WRATH!", bc_map | bc_red;
	
	.@party_size = getinstancevar("party_size");
	monster .@map$, 0, 0, "Drake", 1031, 5 * .@party_size;
	
	end;

OnBossPhase4:
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "Dragon: THIS ISN'T OVER!", bc_map | bc_red;
	
	.@party_size = getinstancevar("party_size");
	monster .@map$, 0, 0, "Dragon Elite", 1046, 10 * .@party_size;
	
	end;

OnBossDead:
	stopnpctimer;
	
	.@map$ = instance_mapname("1@tower");
	
	killmonster .@map$, "All";
	
	mapannounce .@map$, "════════════════════════", bc_map | bc_blue;
	mapannounce .@map$, "   DRAGÃO DERROTADO!    ", bc_map | bc_blue;
	mapannounce .@map$, "════════════════════════", bc_map | bc_blue;
	
	// Calcular tempo
	.@time = gettimetick(2) - getinstancevar("start_time");
	.@mins = .@time / 60;
	.@secs = .@time % 60;
	
	sleep 2000;
	mapannounce .@map$, "Tempo: " + .@mins + "m " + .@secs + "s", bc_map | bc_cyan;
	
	// Recompensas para TODOS
	.@party_size = getinstancevar("party_size");
	.@base_exp = 500000;
	
	// Bonus por party size
	.@exp_per_player = .@base_exp + ((.@party_size - 1) * 50000);
	
	sleep 3000;
	mapannounce .@map$, "Distribuindo recompensas...", bc_map | bc_green;
	
	// Dar para todos no mapa
	getexp .@exp_per_player, .@exp_per_player / 2;
	getitem 512, 500;
	getitem 607, 50;
	
	// Fechar
	sleep 30000;
	mapwarp .@map$, "SavePoint", 0, 0;
	sleep 2000;
	instance_destroy(instance_id());
	
	end;
}

// ═══════════════════════════════════════
// SWITCHES (4 NPCS)
// ═══════════════════════════════════════

1@tower,80,80,4	script	Switch1#dragon	CLEAR_NPC,{
	mes "Switch 1 ativado!";
	close2;
	
	disablenpc instance_npcname("Switch1#dragon");
	donpcevent instance_npcname("DragonController") + "::OnSwitchActivated";
	end;

OnInstanceInit:
	disablenpc instance_npcname("Switch1#dragon");
	end;
}

1@tower,120,80,4	duplicate(Switch1#dragon)	Switch2#dragon	CLEAR_NPC
1@tower,80,120,4	duplicate(Switch1#dragon)	Switch3#dragon	CLEAR_NPC
1@tower,120,120,4	duplicate(Switch1#dragon)	Switch4#dragon	CLEAR_NPC
```

---

## 📚 Resumo

✅ Party dungeon 3-12 jogadores  
✅ Party size scaling  
✅ Mecânicas cooperativas  
✅ Puzzle de teamwork  
✅ Boss com 4 fases  
✅ Minions escaláveis  
✅ Recompensas compartilhadas  

---

**[→ Próxima Aula: PROJETO Guild Instance](aula-17-projeto-guild-instance.md)**

[← Aula Anterior](aula-15-projeto-solo-dungeon.md) | [Voltar ao Módulo](README.md)

