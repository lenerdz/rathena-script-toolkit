# Lesson 06: Guild Manager System (Complete Project)

## 🎯 Lesson Objective

Create a complete guild management system that integrates ALL learned concepts: storage, skills, ranking, GvG and benefits.

**Estimated Duration:** 3 hours  
**Level:** Advanced/Expert

---

## 📖 What Is a Guild Manager?

**Guild Manager** = Single hub that manages EVERYTHING related to guild.

### Analogy:

```
CONTROL PANEL:
┌──────────────────────────────┐
│    GUILD MANAGER SYSTEM      │
├──────────────────────────────┤
│  Storage   Skills   Ranking  │
│  GvG      Benefits   Members │
│  Stats    History    Config  │
└──────────────────────────────┘

One place for EVERYTHING!
```

---

## 💡 Manager Features

### For Regular Members:
```
✓ View guild information
✓ Access guild storage (if permission)
✓ View ranking
✓ View personal statistics
✓ View active benefits
✓ Event history
✓ WoE/GvG calendar
```

### For Vice/Officers:
```
✓ All above +
✓ View storage logs
✓ Manage members
✓ Accept/Refuse GvG challenges
✓ Configure events
```

### For Guild Master:
```
✓ All above +
✓ Learn guild skills
✓ Activate buffs
✓ Manage permissions
✓ Advanced settings
✓ Disband guild
```

---

## 🎨 Complete Guild Manager NPC (Optimized)

```javascript
//═══════════════════════════════════════════════════════════
// GUILD MANAGER SYSTEM - COMPLETE HUB
//═══════════════════════════════════════════════════════════

prontera,150,200,4	script	Guild Manager	4_M_MANAGER	{
	
	.@guild_id = getcharid(2);
	
	// INITIAL CHECK
	if (.@guild_id == 0) {
		mes "[Guild Manager]";
		mes "You need to be in a";
		mes "^0000FFguild^000000 to use this system!";
		next;
		
		mes "[Guild Manager]";
		mes "Want to create a guild?";
		mes " ";
		mes "Requirements:";
		mes "• Level 50+";
		mes "• 50,000 Zeny";
		mes "• Emperium (item)";
		next;
		
		if (select("Maybe later:View Tutorial") == 1) {
			close;
		}
		
		// Tutorial (implement)
		goto L_Tutorial;
	}
	
	// GET GUILD INFORMATION
	.@guild_name$ = getguildname(.@guild_id);
	.@guild_master$ = getguildinfo(1, .@guild_id);
	.@guild_level = getguildinfo(2, .@guild_id);
	.@max_members = getguildinfo(4, .@guild_id);
	
	// Check player permissions
	.@is_gm = guild_has_permission(.@guild_id, 0x01);
	.@can_storage = guild_has_permission(.@guild_id, 0x02);
	
	// Get guild rank
	callfunc "GetGuildRank", .@guild_id;
	.@rank = $@guild_rank;
	.@points = $@guild_points;
	.@reputation$ = $@guild_reputation$;
	
	// INITIAL SCREEN
	mes "[Guild Manager]";
	mes "^0000FF╔════════════════════════╗^000000";
	mes "^0000FF║   GUILD MANAGER SYSTEM   ║^000000";
	mes "^0000FF╚════════════════════════╝^000000";
	mes " ";
	mes "^FFD700" + .@guild_name$ + "^000000";
	mes "Guild Master: " + .@guild_master$;
	mes "Level: " + .@guild_level + " | Rank: ^00FF00#" + .@rank + "^000000";
	mes "Reputation: ^FF00FF" + .@reputation$ + "^000000";
	next;
	
	// MAIN MENU (dynamic based on permissions)
	mes "[Guild Manager]";
	mes "What would you like to access?";
	next;
	
	if (.@is_gm) {
		// Guild Master - full menu
		.@menu$ = "General Info:Guild Storage:Guild Skills:Temporary Buffs:Ranking & Stats:Manage Members:GvG System:Settings:Exit";
	}
	else if (.@can_storage) {
		// Member with storage
		.@menu$ = "General Info:Guild Storage:View Skills:View Buffs:Ranking & Stats:My Stats:GvG System:Exit";
	}
	else {
		// Basic member
		.@menu$ = "General Info:View Skills:View Buffs:Ranking & Stats:My Stats:GvG System:Exit";
	}
	
	.@choice = select(.@menu$);
	
	// CHOICE ROUTER
	switch (.@choice) {
		case 1: goto L_Info;
		case 2: 
			if (.@is_gm || .@can_storage) goto L_Storage;
			else goto L_ViewSkills;
		case 3:
			if (.@is_gm) goto L_GuildSkills;
			else goto L_ViewSkills;
		case 4:
			if (.@is_gm) goto L_Buffs;
			else goto L_ViewBuffs;
		case 5: goto L_Ranking;
		case 6:
			if (.@is_gm) goto L_ManageMembers;
			else goto L_MyStats;
		case 7: goto L_GvG;
		case 8:
			if (.@is_gm) goto L_Config;
			else close;
		case 9: close;
	}

L_Info:
	mes "[Guild Info]";
	mes "^0000FF" + .@guild_name$ + "^000000";
	mes "═══════════════════════";
	mes " ";
	mes "^FFD700Guild Master:^000000 " + .@guild_master$;
	mes "^FFD700Level:^000000 " + .@guild_level;
	mes "^FFD700Members:^000000 " + getpartymember(.@guild_id, 0) + "/" + .@max_members;
	mes " ";
	mes "^FFD700Ranking:^000000 #" + .@rank;
	mes "^FFD700Points:^000000 " + .@points;
	mes "^FFD700Reputation:^000000 " + .@reputation$;
	next;
	
	// Get statistics
	.@query$ = "SELECT woe_wins, woe_losses, gvg_wins, gvg_losses, mvp_kills " +
	            "FROM guild_ranking WHERE guild_id = " + .@guild_id;
	
	if (query_sql(.@query$, .@woe_w, .@woe_l, .@gvg_w, .@gvg_l, .@mvps) > 0) {
		mes "[Guild Info]";
		mes "^FF0000War Statistics^000000";
		mes " ";
		mes "WoE: ^00FF00" + .@woe_w + "W^000000 / ^FF0000" + .@woe_l + "L^000000";
		mes "GvG: ^00FF00" + .@gvg_w + "W^000000 / ^FF0000" + .@gvg_l + "L^000000";
		mes "MVPs: " + .@mvps;
		next;
	}
	
	// Check WoE castles
	mes "[Guild Info]";
	mes "^FFD700Conquered Castles:^000000";
	mes " ";
	
	setarray .@castles$[0],
		"prtg_cas01", "prtg_cas02", "prtg_cas03", "prtg_cas04", "prtg_cas05",
		"gefg_cas01", "gefg_cas02", "gefg_cas03", "gefg_cas04", "gefg_cas05";
	
	.@castle_count = 0;
	
	for (.@i = 0; .@i < getarraysize(.@castles$); .@i++) {
		if (getcastledata(.@castles$[.@i], 1) == .@guild_id) {
			.@castle_count++;
			mes "• ^00FF00" + .@castles$[.@i] + "^000000";
		}
	}
	
	if (.@castle_count == 0) {
		mes "^FF0000No castles^000000";
	}
	
	next;
	goto L_Start;

L_Storage:
	mes "[Guild Storage]";
	mes "Opening guild storage...";
	mes " ";
	mes "^FFD700Remember:^000000";
	mes "• Items are shared";
	mes "• Your actions are logged";
	mes "• Organize after using";
	close2;
	
	// Log
	.@log_query$ = "INSERT INTO guild_storage_log " +
	                "(guild_id, char_id, char_name, action, timestamp) " +
	                "VALUES (" + .@guild_id + ", " + getcharid(0) + ", '" +
	                escape_sql(strcharinfo(0)) + "', 'OPEN', " + gettimetick(2) + ")";
	query_sql(.@log_query$);
	
	// Open
	if (guildopenstorage() == 0) {
		dispbottom "Error opening guild storage!";
	}
	
	end;

L_GuildSkills:
	mes "[Guild Skills]";
	mes "Guild Skills System";
	mes " ";
	mes "Guild Level: " + .@guild_level;
	mes " ";
	mes "Available skills:";
	next;
	
	switch (select("Extension:Glory Guild:Leadership:Soul Cold:Hawk Eyes:Back")) {
		case 1:
			// Extension
			mes "[Guild Skills]";
			mes "^0000FFExtension^000000";
			mes " ";
			mes "Increases number of members.";
			mes "+6 members per level (Max 10)";
			mes " ";
			mes "Cost: 50,000 Zeny/level";
			next;
			
			mes "Which level? (1-10)";
			next;
			input .@level, 1, 10;
			
			.@cost = 50000 * .@level;
			
			if (Zeny < .@cost) {
				mes "Insufficient Zeny!";
				close;
			}
			
			mes "Confirm for " + .@cost + " Zeny?";
			next;
			
			if (select("Yes:No") == 2) {
				mes "Cancelled.";
				close;
			}
			
			Zeny -= .@cost;
			guildskill 10001, .@level;
			
			mes "^00FF00Extension Lv " + .@level + " learned!^000000";
			
			// Give points to guild
			callfunc "GuildAddPoints", .@guild_id, 50, "Learned Guild Skill";
			
			close;
			
		case 2:
		case 3:
		case 4:
		case 5:
			// Similar implementation
			mes "Under development!";
			close;
			
		case 6:
			goto L_Start;
	}

L_Buffs:
	mes "[Guild Buffs]";
	mes "Activate buff for entire guild!";
	next;
	
	// Check if already has buff
	.@buff_expire = getd("$guild_" + .@guild_id + "_buff_expire");
	
	if (.@buff_expire > gettimetick(2)) {
		.@remaining = (.@buff_expire - gettimetick(2)) / 60;
		mes "Buff already active!";
		mes "Remaining time: " + .@remaining + " min";
		close;
	}
	
	mes "Choose a buff:";
	mes "1. ATK +10% (1h) - 100k";
	mes "2. DEF +20% (1h) - 100k";
	mes "3. EXP +50% (30min) - 200k";
	next;
	
	.@choice = select("ATK:DEF:EXP:Cancel");
	
	if (.@choice == 4) close;
	
	// Define data
	switch (.@choice) {
		case 1: .@name$ = "ATK +10%"; .@cost = 100000; .@duration = 3600; break;
		case 2: .@name$ = "DEF +20%"; .@cost = 100000; .@duration = 3600; break;
		case 3: .@name$ = "EXP +50%"; .@cost = 200000; .@duration = 1800; break;
	}
	
	if (Zeny < .@cost) {
		mes "Insufficient Zeny!";
		close;
	}
	
	Zeny -= .@cost;
	
	// Activate buff
	setd "$guild_" + .@guild_id + "_buff_expire", gettimetick(2) + .@duration;
	setd "$guild_" + .@guild_id + "_buff_name$", .@name$;
	
	announce "Guild Buff: " + .@name$ + " activated!", bc_guild | bc_blue;
	
	mes "^00FF00Buff activated!^000000";
	close;

L_ViewSkills:
	mes "[Guild Skills]";
	mes "Guild skills:";
	mes " ";
	mes "Open Guild window (Alt+G)";
	mes "and go to Skills tab to view";
	mes "all learned skills.";
	close;

L_ViewBuffs:
	.@buff_expire = getd("$guild_" + .@guild_id + "_buff_expire");
	
	mes "[Guild Buffs]";
	
	if (.@buff_expire <= gettimetick(2)) {
		mes "No active buff at the moment.";
	}
	else {
		.@buff_name$ = getd("$guild_" + .@guild_id + "_buff_name$");
		.@remaining = (.@buff_expire - gettimetick(2)) / 60;
		
		mes "Active buff: ^00FF00" + .@buff_name$ + "^000000";
		mes "Remaining time: ^0000FF" + .@remaining + " minutes^000000";
	}
	
	close;

L_Ranking:
	mes "[Ranking]";
	mes "View guild rankings?";
	next;
	
	// Redirect to ranking NPC
	mes "Use the ^0000FFGuild Ranking^000000 NPC";
	mes "in Prontera (185,190) to";
	mes "view complete ranking!";
	close;

L_MyStats:
	mes "[My Stats]";
	mes "^0000FF" + strcharinfo(0) + "^000000";
	mes " ";
	
	// Get GvG stats
	.@query$ = "SELECT kills, deaths, assists, mvp_count " +
	            "FROM gvg_player_stats WHERE char_id = " + getcharid(0);
	
	if (query_sql(.@query$, .@k, .@d, .@a, .@mvp) > 0) {
		mes "^FFD700GvG Stats:^000000";
		mes "Kills: " + .@k;
		mes "Deaths: " + .@d;
		mes "Assists: " + .@a;
		mes "MVPs: " + .@mvp;
	}
	else {
		mes "You haven't participated";
		mes "in any GvG yet!";
	}
	
	close;

L_GvG:
	mes "[GvG System]";
	mes "Guild vs Guild System";
	next;
	
	if (.@is_gm) {
		mes "Use the ^0000FFGvG Arena^000000 NPC";
		mes "to challenge other guilds!";
	}
	else {
		mes "View stats and GvG history.";
		// Implement
	}
	
	close;

L_ManageMembers:
	mes "[Manage Members]";
	mes "Member management";
	mes " ";
	mes "Use Guild window (Alt+G)";
	mes "to manage members, positions";
	mes "and permissions.";
	next;
	
	mes "[Manage Members]";
	mes "Available functions:";
	mes "• Invite/Expel";
	mes "• Change positions";
	mes "• Adjust permissions";
	mes "• View offline members";
	close;

L_Config:
	mes "[Settings]";
	mes "^FF0000Restricted Area - Guild Master^000000";
	next;
	
	mes "[Settings]";
	mes "What would you like to configure?";
	next;
	
	switch (select("Message of the Day:Emblem:Notice:Disband Guild:Back")) {
		case 1:
			mes "Message of the day system";
			mes "under development!";
			close;
		case 2:
			mes "Emblem can be changed";
			mes "in Guild window (Alt+G).";
			close;
		case 3:
			mes "Notice system under development!";
			close;
		case 4:
			mes "^FF0000WARNING!^000000";
			mes "Disbanding guild is PERMANENT!";
			mes "All data will be lost!";
			next;
			mes "Confirm disbandment?";
			next;
			if (select("NO:YES, disband") == 1) {
				mes "Cancelled.";
				close;
			}
			mes "Enter guild name";
			mes "to confirm:";
			next;
			input .@confirm$;
			if (.@confirm$ != .@guild_name$) {
				mes "Incorrect name!";
				close;
			}
			// Implement disbandment
			mes "Feature under development!";
			close;
		case 5:
			goto L_Start;
	}

L_Tutorial:
	mes "[Guild Tutorial]";
	mes "Complete tutorial about guilds!";
	// Implement tutorial
	close;
}
```

---

## 📚 Lesson Summary

You learned:

✅ Create centralized Guild Manager  
✅ Dynamic menus by permission  
✅ Integrate storage, skills, buffs  
✅ Integrated ranking system  
✅ Member management  
✅ Advanced settings  
✅ Organized interface  
✅ Optimized UX/UI  

---

**Congratulations! You completed the Guild Systems block!** 🎉

---

**[→ Next Lesson: Basic Battleground](lesson-07-bg-basico.md)**

[← Previous Lesson](lesson-05-guild-ranking.md) | [Back to Module](README.md)
