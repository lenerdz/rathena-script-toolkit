# Lesson 09: BG Objectives and Game Modes

## 🎯 Objective
Implement various BG game modes: Capture the Flag, Domination, King of the Hill and scoring systems.

**Duration:** 2.5 hours | **Level:** Advanced

---

## 📖 Types of BG Objectives

### Game Modes:
```
1. CONQUEST: Break Emperium | First to break wins
2. CAPTURE THE FLAG: Capture enemy flag | First to X captures
3. DOMINATION: Control capture points | First to 1000 points
4. KING OF THE HILL: Control central area | Control for total time
5. TEAM DEATHMATCH: Kill enemies | First to 100 kills
```

---

## 💡 Capture the Flag - Implementation

### How It Works:
```
1. Each team has FLAG at base
2. Player gets enemy flag
3. Brings to YOUR base
4. Capture = +1 point
5. First to 3 captures wins
```

### CTF Code (Optimized):
```javascript
// BLUE FLAG
bat_ctf,50,50,4	script	Blue Flag	1_FLAG_LION	{
	if (getd("@bg_team") != $@bg_red) {
		mes "This is YOUR flag!";
		close;
	}
	
	if ($@blue_flag_carrier > 0) {
		mes "Flag already captured!";
		mes "Kill carrier: " + rid2name($@blue_flag_carrier);
		close;
	}
	
	// GET FLAG!
	$@blue_flag_carrier = getcharid(3);
	@carrying_flag$ = "BLUE";
	
	announce strcharinfo(0) + " got the BLUE FLAG!", bc_map | bc_WoE;
	
	disablenpc "Blue Flag";
	specialeffect EF_BEGINSPELL;
	@no_teleport = 1;
	
	mes "You got the BLUE FLAG!";
	mes "Bring to your base!";
	close;
}

// RED FLAG
bat_ctf,350,50,4	script	Red Flag	1_FLAG_EAGLE	{
	if (getd("@bg_team") != $@bg_blue) {
		mes "This is YOUR flag!";
		close;
	}
	
	if ($@red_flag_carrier > 0) {
		mes "Flag already captured!";
		close;
	}
	
	$@red_flag_carrier = getcharid(3);
	@carrying_flag$ = "RED";
	
	announce strcharinfo(0) + " got the RED FLAG!", bc_map | bc_WoE;
	
	disablenpc "Red Flag";
	specialeffect EF_BEGINSPELL;
	@no_teleport = 1;
	
	mes "You got the RED FLAG!";
	close;
}

// BLUE CAPTURE ZONE
bat_ctf,50,50,0	script	#BlueCaptureZone	FAKE_NPC,5,5,{
end;

OnTouch:
	if (@carrying_flag$ != "RED") end;
	if (getd("@bg_team") != $@bg_blue) end;
	
	// Check if blue flag is at base
	if ($@blue_flag_carrier > 0) {
		dispbottom "Your flag must be at base to capture!";
		end;
	}
	
	// CAPTURE!
	$@blue_score++;
	
	announce strcharinfo(0) + " CAPTURED for BLUE TEAM! (" + $@blue_score + "/3)", bc_map | bc_WoE;
	
	// Reset red flag
	$@red_flag_carrier = 0;
	enablenpc "Red Flag";
	
	@carrying_flag$ = "";
	@no_teleport = 0;
	
	specialeffect EF_MVP;
	getitem 7829, 1;  // Badge
	
	// Check victory
	if ($@blue_score >= 3) {
		donpcevent "CTF_Control::OnBlueWin";
	}
	
	end;
}

// RED CAPTURE ZONE (similar)
bat_ctf,350,50,0	script	#RedCaptureZone	FAKE_NPC,5,5,{
end;

OnTouch:
	if (@carrying_flag$ != "BLUE") end;
	if (getd("@bg_team") != $@bg_red) end;
	if ($@red_flag_carrier > 0) {
		dispbottom "Your flag must be at base to capture!";
		end;
	}
	
	$@red_score++;
	announce strcharinfo(0) + " CAPTURED for RED TEAM! (" + $@red_score + "/3)", bc_map | bc_WoE;
	
	$@blue_flag_carrier = 0;
	enablenpc "Blue Flag";
	
	@carrying_flag$ = "";
	@no_teleport = 0;
	
	specialeffect EF_MVP;
	
	if ($@red_score >= 3) {
		donpcevent "CTF_Control::OnRedWin";
	}
	
	end;
}

// ON DEATH WITH FLAG
-	script	CTF_FlagDrop	-1,{
end;

OnPCDieEvent:
	if (strcharinfo(3) != "bat_ctf") end;
	if (@carrying_flag$ == "") end;
	
	// DROP FLAG!
	.@x = getcharvar("@death_x");
	.@y = getcharvar("@death_y");
	
	if (@carrying_flag$ == "BLUE") {
		announce strcharinfo(0) + " dropped the BLUE FLAG at (" + .@x + "," + .@y + ")!", bc_map | bc_blue;
		
		// After 30 seconds, return to base
		sleep 30000;
		if ($@blue_flag_carrier == 0) {
			enablenpc "Blue Flag";
			announce "Blue Flag returned to base!", bc_map | bc_blue;
		}
	}
	else {
		announce strcharinfo(0) + " dropped the RED FLAG at (" + .@x + "," + .@y + ")!", bc_map | bc_blue;
		
		sleep 30000;
		if ($@red_flag_carrier == 0) {
			enablenpc "Red Flag";
			announce "Red Flag returned to base!", bc_map | bc_blue;
		}
	}
	
	@carrying_flag$ = "";
	@no_teleport = 0;
	
	end;
}

// CTF CONTROL
-	script	CTF_Control	-1,{
end;

OnStart:
	$@blue_score = 0;
	$@red_score = 0;
	$@blue_flag_carrier = 0;
	$@red_flag_carrier = 0;
	
	enablenpc "Blue Flag";
	enablenpc "Red Flag";
	
	$@ctf_time = 1200;  // 20 minutes
	
	mapannounce "bat_ctf", "CAPTURE THE FLAG started!", bc_map | bc_WoE;
	mapannounce "bat_ctf", "First to 3 captures wins!", bc_map | bc_blue;
	
	initnpctimer;
	end;

OnTimer60000:
	$@ctf_time -= 60;
	
	if ($@ctf_time <= 0) {
		if ($@blue_score > $@red_score) {
			donpcevent "CTF_Control::OnBlueWin";
		}
		else if ($@red_score > $@blue_score) {
			donpcevent "CTF_Control::OnRedWin";
		}
		else {
			mapannounce "bat_ctf", "DRAW!", bc_map | bc_blue;
			donpcevent "CTF_Control::OnEnd";
		}
	}
	end;

OnBlueWin:
	mapannounce "bat_ctf", "BLUE TEAM WON!", bc_map | bc_WoE;
	mapannounce "bat_ctf", "Score: " + $@blue_score + " x " + $@red_score, bc_map | bc_blue;
	donpcevent "CTF_Control::OnEnd";
	end;

OnRedWin:
	mapannounce "bat_ctf", "RED TEAM WON!", bc_map | bc_WoE;
	mapannounce "bat_ctf", "Score: " + $@blue_score + " x " + $@red_score, bc_map | bc_blue;
	donpcevent "CTF_Control::OnEnd";
	end;

OnEnd:
	stopnpctimer;
	// Give rewards, cleanup, teleport
	end;
}
```

---

## 🏰 Domination Mode (Summary)

### How It Works:
```
3 CAPTURE POINTS on map: North, Center, South
CAPTURE: Stay at point for 10 seconds
SCORING: Each controlled point = +1 point/second
VICTORY: First team to 1000 points
```

### Simplified Code:
```javascript
// Capture Point
-	script	CapturePoint	-1,{
end;

OnTouch_:
	.@point_id = getarg(0);
	.@team = getd("@bg_team");
	.@current_owner = getd("$@point_" + .@point_id + "_owner");
	
	if (.@current_owner == .@team) end;
	
	dispbottom "Capturing point " + .@point_id + "...";
	progressbar "0xFFFF00", 10;  // 10 seconds
	
	// CAPTURED!
	setd "$@point_" + .@point_id + "_owner", .@team;
	
	if (.@team == $@bg_blue) {
		announce "BLUE TEAM captured Point " + .@point_id + "!", bc_map | bc_blue;
	}
	else {
		announce "RED TEAM captured Point " + .@point_id + "!", bc_map | bc_blue;
	}
	
	specialeffect EF_BOTTOM_BASILICA;
	end;
}

// AUTO SCORING
-	script	Domination_Scoring	-1,{
end;

OnTimer1000:  // Every second
	.@blue_points = 0;
	.@red_points = 0;
	
	for (.@i = 1; .@i <= 3; .@i++) {
		.@owner = getd("$@point_" + .@i + "_owner");
		
		if (.@owner == $@bg_blue) {
			.@blue_points++;
		}
		else if (.@owner == $@bg_red) {
			.@red_points++;
		}
	}
	
	$@blue_score += .@blue_points;
	$@red_score += .@red_points;
	
	bg_updatescore "bat_dom", $@blue_score, $@red_score;
	
	if ($@blue_score >= 1000) {
		mapannounce "bat_dom", "BLUE TEAM WON!", bc_map | bc_WoE;
		donpcevent "Domination_Control::OnEnd";
	}
	else if ($@red_score >= 1000) {
		mapannounce "bat_dom", "RED TEAM WON!", bc_map | bc_WoE;
		donpcevent "Domination_Control::OnEnd";
	}
	
	end;
}
```

---

## 📊 Universal Scoring System

```javascript
function	script	BG_AddScore	{
	.@team = getarg(0);
	.@points = getarg(1);
	.@reason$ = getarg(2, "");
	
	if (.@team == $@bg_blue) {
		$@blue_score += .@points;
		if (.@reason$ != "") {
			mapannounce strcharinfo(3), "BLUE TEAM: +" + .@points + " (" + .@reason$ + ")", bc_map | bc_blue;
		}
	}
	else if (.@team == $@bg_red) {
		$@red_score += .@points;
		if (.@reason$ != "") {
			mapannounce strcharinfo(3), "RED TEAM: +" + .@points + " (" + .@reason$ + ")", bc_map | bc_blue;
		}
	}
	
	bg_updatescore strcharinfo(3), $@blue_score, $@red_score;
	return 1;
}
```

---

## 📚 Summary
✅ Different BG modes ✅ Complete Capture the Flag ✅ Flag drop system ✅ Domination with capture points ✅ Auto scoring ✅ King of the Hill ✅ Generic scoring system ✅ Various victory conditions

**[→ Next: BG Rewards](lesson-10-bg-recompensas.md)**
[← Previous](lesson-08-bg-teams.md) | [Module](README.md)
