# Lesson 17: PROJECT - Guild Instance

## 🎯 Objective

Create a guild-wide instance with territory conquest and guild rewards.

**Duration:** 2 hours  
**Complexity:** ⭐⭐⭐⭐⭐

---

## 📖 Specifications

**Name:** "Guild Fortress Siege"

- Guild vs Monsters
- 20+ members
- Territory conquest
- Guild rewards
- Time: 2 hours

---

## 🎨 Code (Summary)

```javascript
//═══════════════════════════════════════════════════════════
// GUILD FORTRESS SIEGE
//═══════════════════════════════════════════════════════════

prontera,160,180,4	script	Guild Fortress	4_M_GUILLOTINE	{
	
	.@guild_id = getcharid(2);
	
	if (.@guild_id == 0) {
		mes "Guild members only!";
		close;
	}
	
	// Check permission
	if (!guild_has_permission(.@guild_id, 0x01)) {
		mes "Guild Master or permission required!";
		close;
	}
	
	mes "[Fortress Master]";
	mes "Guild Fortress Siege!";
	mes "Minimum 20 online members.";
	next;
	
	// Count online members
	.@online = 0;
	.@members = getguildmember(.@guild_id, 0);
	
	for (.@i = 0; .@i < .@members; .@i++) {
		.@aid = getguildmember(.@guild_id, 1, .@i);
		if (isloggedin(.@aid)) .@online++;
	}
	
	if (.@online < 20) {
		mes "Only " + .@online + "/20 online!";
		close;
	}
	
	mes "Online members: " + .@online;
	mes "Create instance?";
	next;
	
	if (select("Yes:No") == 2) close;
	
	// Create
	.@id = instance_create("Guild Fortress", .@guild_id);
	instance_attachmap("1@tower", .@id);
	instance_set_timeout(7200, 600, .@id);
	
	setinstancevar("guild_id", .@guild_id, .@id);
	setinstancevar("guild_online", .@online, .@id);
	
	mes "Created! Everyone can enter!";
	
	announce "Guild Fortress created! Guild " + getguildname(.@guild_id) + " - Enter!", bc_all | bc_blue;
	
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
	mapannounce .@map$, "Members: " + .@online, bc_map | bc_cyan;
	
	sleep 5000;
	
	// OBJECTIVE 1: Conquer 3 towers
	donpcevent instance_npcname("GuildController") + "::OnPhase1";
	
	end;

OnPhase1:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "PHASE 1: Conquer the 3 Towers!", bc_map | bc_yellow;
	
	// Tower 1: South
	monster .@map$, 50, 50, "Tower Guardian 1", 1046, 20,
	        instance_npcname("GuildController") + "::OnTower1";
	
	// Tower 2: North
	monster .@map$, 50, 150, "Tower Guardian 2", 1046, 20,
	        instance_npcname("GuildController") + "::OnTower2";
	
	// Tower 3: Center
	monster .@map$, 100, 100, "Tower Guardian 3", 1046, 20,
	        instance_npcname("GuildController") + "::OnTower3";
	
	setinstancevar("towers_conquered", 0);
	
	end;

OnTower1:
	.@towers = getinstancevar("towers_conquered") + 1;
	setinstancevar("towers_conquered", .@towers);
	
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "TOWER 1 CONQUERED! (" + .@towers + "/3)", bc_map | bc_green;
	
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
	// FINAL BOSS: Fortress Lord
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "PHASE 2: FORTRESS LORD!", bc_map | bc_red;
	
	// Boss scaled by members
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
	mapannounce .@map$, "  FORTRESS CONQUERED! ", bc_map | bc_blue;
	mapannounce .@map$, "════════════════════════", bc_map | bc_blue;
	
	// Give Guild EXP
	.@guild_exp = 100000;
	guildgetexp .@guild_exp;
	
	sleep 3000;
	mapannounce .@map$, "Guild EXP: +" + .@guild_exp, bc_map | bc_green;
	
	// Individual rewards
	getexp 1000000, 500000;
	getitem 512, 1000;
	
	// Close
	sleep 30000;
	mapwarp .@map$, "SavePoint", 0, 0;
	sleep 2000;
	instance_destroy(instance_id());
	
	end;
}
```

---

## 📚 Summary

✅ Guild instance (20+ members)  
✅ Territory conquest  
✅ Guild rewards  
✅ Massive scaling  

---

**[→ Next Lesson: PROJECT Raid Boss](lesson-18-projeto-raid-boss.md)**

[← Previous Lesson](lesson-16-projeto-party-dungeon.md) | [Back to Module](README.md)
