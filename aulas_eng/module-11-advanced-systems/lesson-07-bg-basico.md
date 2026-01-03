# Lesson 07: Basic Battleground (BG System)

## 🎯 Objective
Understand rAthena's Battleground system, create team battle arenas and implement conquest objectives.

**Duration:** 2 hours | **Level:** Advanced

---

## 📖 What Is Battleground?
**Battleground (BG)** = TEAM battles with specific objectives.

### BG vs GvG:
```
GVG: Guild vs Guild | Must be in guild | Guild rivalry
BATTLEGROUND: Player vs Player | No guild needed | Auto-formed teams
```

---

## 💡 Official BG Modes:
```
CONQUEST: Break enemy emperium
TEAM DEATHMATCH: 99 kills first
CAPTURE THE FLAG: Capture enemy flag
DOMINATION: Control capture points
```

---

## 🎨 BG Commands

```javascript
// Create BG team
.@bg_id = bg_create("map", x, y, "OnQuitEvent", "OnDeathEvent");

// Add players
bg_join .@bg_id;

// Manage team
bg_team_setxy .@bg_id, x, y;
bg_warp .@bg_id, "map", x, y;
bg_leave;
bg_destroy .@bg_id;

// BG monsters
bg_monster .@bg_id, "map", x, y, "name", mob_id, "OnDeathEvent";

// Information
bg_get_data .@bg_id, type;  // 0=name, 1=members
bg_updatescore "map", score1, score2;
```

---

## 🏟️ Basic BG System - Conquest Mode (Summary)

```javascript
// REGISTRATION NPC
prontera,155,180,5	script	BG Conquest	4_M_KNIGHT_RED	{
	mes "[BG Conquest]";
	mes "Conquest Mode: Break enemy Emperium";
	mes "Teams: 2 (Blue vs Red)";
	mes "Players: 5v5 to 10v10";
	next;
	
	// Check waiting players
	.@waiting_blue = getwaitingroomstate(0, "BG_Conquest_Blue");
	.@waiting_red = getwaitingroomstate(0, "BG_Conquest_Red");
	
	mes "Blue Team: " + .@waiting_blue + "/10";
	mes "Red Team: " + .@waiting_red + "/10";
	next;
	
	switch (select("Join Blue:Join Red:Rules:Exit")) {
		case 1:
			if (.@waiting_blue >= 10) { mes "Team full!"; close; }
			donpcevent "BG_Conquest_Blue::OnJoin";
			end;
		case 2:
			if (.@waiting_red >= 10) { mes "Team full!"; close; }
			donpcevent "BG_Conquest_Red::OnJoin";
			end;
		case 3:
			mes "1. Each team has EMPERIUM";
			mes "2. Break enemy emperium = WIN";
			mes "3. On death, respawn at base";
			mes "4. Time limit: 30 minutes";
			close;
		case 4: close;
	}
}

// WAITING ROOMS
-	script	BG_Conquest_Blue	-1,{
end;
OnInit:
	waitingroom "Blue Team [0/10]", 10, "BG_Conquest_Control::OnStartBlue", 10;
	end;
OnJoin:
	warpwaitingpc "bat_room", 50, 50;
	end;
}

-	script	BG_Conquest_Red	-1,{
end;
OnInit:
	waitingroom "Red Team [0/10]", 10, "BG_Conquest_Control::OnStartRed", 10;
	end;
OnJoin:
	warpwaitingpc "bat_room", 150, 50;
	end;
}

// MAIN CONTROL
-	script	BG_Conquest_Control	-1,{
end;

OnStartBlue:
OnStartRed:
	.@blue_ready = getwaitingroomstate(0, "BG_Conquest_Blue");
	.@red_ready = getwaitingroomstate(0, "BG_Conquest_Red");
	
	if (.@blue_ready >= 10 && .@red_ready >= 10) {
		donpcevent "BG_Conquest_Control::OnStart";
	}
	end;

OnStart:
	// Create BG teams
	$@bg_blue = waitingroom2bg("bat_c01", 50, 50, 
	                            "BG_Conquest_Control::OnQuitBlue",
	                            "BG_Conquest_Control::OnDeathBlue",
	                            "BG_Conquest_Blue");
	
	$@bg_red = waitingroom2bg("bat_c01", 350, 50,
	                           "BG_Conquest_Control::OnQuitRed",
	                           "BG_Conquest_Control::OnDeathRed",
	                           "BG_Conquest_Red");
	
	// Set respawn points
	bg_team_setxy $@bg_blue, 50, 50;
	bg_team_setxy $@bg_red, 350, 50;
	
	// Spawn Emperiums
	$@blue_emp = bg_monster($@bg_blue, "bat_c01", 50, 100, "Blue Emperium", 1288,
	                         "BG_Conquest_Control::OnBlueEmpDead");
	$@red_emp = bg_monster($@bg_red, "bat_c01", 350, 100, "Red Emperium", 1288,
	                        "BG_Conquest_Control::OnRedEmpDead");
	
	// Set mapflags
	setmapflag "bat_c01", mf_battleground, 2;
	setmapflag "bat_c01", mf_nosave;
	setmapflag "bat_c01", mf_noteleport;
	
	mapannounce "bat_c01", "Battleground: Conquest STARTED!", bc_map | bc_WoE;
	
	// 30 min timer
	$@bg_timer = 1800;
	initnpctimer;
	end;

OnBlueEmpDead:
	mapannounce "bat_c01", "RED TEAM WON!", bc_map | bc_WoE;
	$@bg_winner = $@bg_red;
	donpcevent "BG_Conquest_Control::OnEnd";
	end;

OnRedEmpDead:
	mapannounce "bat_c01", "BLUE TEAM WON!", bc_map | bc_WoE;
	$@bg_winner = $@bg_blue;
	donpcevent "BG_Conquest_Control::OnEnd";
	end;

OnEnd:
	stopnpctimer;
	// Give rewards
	sleep 5000;
	mapwarp "bat_c01", "prontera", 155, 180;
	// Clean up
	bg_destroy $@bg_blue;
	bg_destroy $@bg_red;
	end;

OnDeathBlue:
	sleep2 2000;
	bg_warp $@bg_blue, "bat_c01", 50, 50;
	end;

OnDeathRed:
	sleep2 2000;
	bg_warp $@bg_red, "bat_c01", 350, 50;
	end;
}
```

---

## 📚 Summary
✅ Battleground basics ✅ BG vs GvG differences ✅ bg_create, bg_join commands ✅ waitingroom2bg ✅ Conquest system ✅ Mapflags ✅ Auto-timer

**[→ Next: BG Teams and Balance](lesson-08-bg-teams.md)**
[← Previous](lesson-06-guild-manager.md) | [Module](README.md)
