# Aula 17: PROJETO - Guild Instance

## 🎯 Objetivo

Criar uma instância para guild inteira com território, conquista e recompensas de guild.

**Duração:** 2 horas  
**Complexidade:** ⭐⭐⭐⭐⭐

---

## 📖 Especificações

**Nome:** "Guild Fortress Siege"

- Guild vs Monstros
- 20+ membros
- Conquista de território
- Guild rewards
- Tempo: 2 horas

---

## 🎨 Código (Resumido)

```javascript
//═══════════════════════════════════════════════════════════
// GUILD FORTRESS SIEGE
//═══════════════════════════════════════════════════════════

prontera,160,180,4	script	Guild Fortress	4_M_GUILLOTINE	{
	
	.@guild_id = getcharid(2);
	
	if (.@guild_id == 0) {
		mes "Apenas membros de guild!";
		close;
	}
	
	// Verificar permissão
	if (!guild_has_permission(.@guild_id, 0x01)) {
		mes "Apenas Guild Master ou com permissão!";
		close;
	}
	
	mes "[Fortress Master]";
	mes "Guild Fortress Siege!";
	mes "Mínimo 20 membros online.";
	next;
	
	// Contar membros online
	.@online = 0;
	.@members = getguildmember(.@guild_id, 0);
	
	for (.@i = 0; .@i < .@members; .@i++) {
		.@aid = getguildmember(.@guild_id, 1, .@i);
		if (isloggedin(.@aid)) .@online++;
	}
	
	if (.@online < 20) {
		mes "Apenas " + .@online + "/20 online!";
		close;
	}
	
	mes "Membros online: " + .@online;
	mes "Criar instância?";
	next;
	
	if (select("Sim:Não") == 2) close;
	
	// Criar
	.@id = instance_create("Guild Fortress", .@guild_id);
	instance_attachmap("1@tower", .@id);
	instance_set_timeout(7200, 600, .@id);
	
	setinstancevar("guild_id", .@guild_id, .@id);
	setinstancevar("guild_online", .@online, .@id);
	
	mes "Criado! Todos podem entrar!";
	
	announce "Guild Fortress criada! Guild " + getguildname(.@guild_id) + " - Entrem!", bc_all | bc_blue;
	
	close2;
	instance_enter("1@tower");
	end;
}

1@tower,1,1,0	script	GuildController	FAKE_NPC,{
end;

OnInstanceInit:
	.@map$ = instance_mapname("1@tower");
	.@guild_id = getinstancevar("guild_id");
	.@online = getinstancevar("guild_online");
	
	mapannounce .@map$, "=== GUILD FORTRESS SIEGE ===", bc_map | bc_blue;
	sleep 2000;
	mapannounce .@map$, "Guild: " + getguildname(.@guild_id), bc_map | bc_cyan;
	mapannounce .@map$, "Membros: " + .@online, bc_map | bc_cyan;
	
	sleep 5000;
	
	// OBJETIVO 1: Conquistar 3 torres
	donpcevent instance_npcname("GuildController") + "::OnPhase1";
	
	end;

OnPhase1:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "FASE 1: Conquistem as 3 Torres!", bc_map | bc_yellow;
	
	// Torre 1: Sul
	monster .@map$, 50, 50, "Torre Guardian 1", 1046, 20,
	        instance_npcname("GuildController") + "::OnTower1";
	
	// Torre 2: Norte
	monster .@map$, 50, 150, "Torre Guardian 2", 1046, 20,
	        instance_npcname("GuildController") + "::OnTower2";
	
	// Torre 3: Centro
	monster .@map$, 100, 100, "Torre Guardian 3", 1046, 20,
	        instance_npcname("GuildController") + "::OnTower3";
	
	setinstancevar("towers_conquered", 0);
	
	end;

OnTower1:
	.@towers = getinstancevar("towers_conquered") + 1;
	setinstancevar("towers_conquered", .@towers);
	
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "TORRE 1 CONQUISTADA! (" + .@towers + "/3)", bc_map | bc_green;
	
	if (.@towers >= 3) {
		sleep 5000;
		donpcevent instance_npcname("GuildController") + "::OnPhase2";
	}
	end;

OnTower2:
	// Similar
	end;

OnTower3:
	// Similar
	end;

OnPhase2:
	// BOSS FINAL: Fortress Lord
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "FASE 2: FORTRESS LORD!", bc_map | bc_red;
	
	// Boss escalado por membros
	.@online = getinstancevar("guild_online");
	.@boss_gid = monster(.@map$, 100, 100, "Fortress Lord", 1039, 1,
	                     instance_npcname("GuildController") + "::OnBossDead");
	
	// HP scaling
	.@base_hp = getunitdata(.@boss_gid, UMOB_MAXHP);
	.@scaled_hp = .@base_hp * .@online / 10;  // 10 = base
	
	setunitdata .@boss_gid, UMOB_MAXHP, .@scaled_hp;
	setunitdata .@boss_gid, UMOB_HP, .@scaled_hp;
	
	end;

OnBossDead:
	.@map$ = instance_mapname("1@tower");
	.@guild_id = getinstancevar("guild_id");
	
	mapannounce .@map$, "════════════════════════", bc_map | bc_blue;
	mapannounce .@map$, "  FORTALEZA CONQUISTADA! ", bc_map | bc_blue;
	mapannounce .@map$, "════════════════════════", bc_map | bc_blue;
	
	// Dar Guild EXP
	.@guild_exp = 100000;
	guildgetexp .@guild_exp;
	
	sleep 3000;
	mapannounce .@map$, "Guild EXP: +" + .@guild_exp, bc_map | bc_green;
	
	// Recompensas individuais
	getexp 1000000, 500000;
	getitem 512, 1000;
	
	// Fechar
	sleep 30000;
	mapwarp .@map$, "SavePoint", 0, 0;
	sleep 2000;
	instance_destroy(instance_id());
	
	end;
}
```

---

## 📚 Resumo

✅ Guild instance (20+ membros)  
✅ Conquista de território  
✅ Guild rewards  
✅ Scaling massivo  

---

**[→ Próxima Aula: PROJETO Raid Boss](aula-18-projeto-raid-boss.md)**

[← Aula Anterior](aula-16-projeto-party-dungeon.md) | [Voltar ao Módulo](README.md)

