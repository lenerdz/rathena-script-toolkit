# Lesson 23: Custom Commands and @commands

## 🎯 Objective
Create custom @commands for players and GMs with different access levels.

**Duration:** 2 hours | **Level:** Expert

---

## 📖 @commands System

**@commands** = Special commands accessed with `@` in chat.

**Official Examples:**
```
@warp mapname x y
@item item_id amount
@level amount
@heal
@die
```

---

## 💡 Create Custom @commands

### Using bindatcmd:

```javascript
-	script	CustomCommands	-1,{
end;

OnInit:
	// Bind @buffs command
	bindatcmd "buffs", "CustomCommands::OnBuffs", 0, 99;
	// Parameters: command, label, min_gm_level, max_gm_level
	end;

OnBuffs:
	// Apply buffs to player
	sc_start SC_INCREASEAGI, 300000, 10;
	sc_start SC_BLESSING, 300000, 10;
	sc_start SC_IMPOSITIO, 300000, 5;
	
	dispbottom "Buffs applied!";
	end;
}
```

**Usage:** Player types `@buffs` in chat → System executes `OnBuffs`

---

## 🎨 Useful Custom Commands

### 1. @autobuff (Toggle auto-buff)

```javascript
OnInit:
	bindatcmd "autobuff", "CustomCommands::OnAutoBuff";
	end;

OnAutoBuff:
	if (@autobuff_enabled) {
		@autobuff_enabled = 0;
		dispbottom "Auto-buff disabled!";
	}
	else {
		@autobuff_enabled = 1;
		dispbottom "Auto-buff enabled!";
		donpcevent "CustomCommands::OnApplyBuffs";
	}
	end;

OnApplyBuffs:
	if (!@autobuff_enabled) end;
	sc_start SC_INCREASEAGI, 60000, 10;
	sc_start SC_BLESSING, 60000, 10;
	sleep 50000;
	donpcevent "CustomCommands::OnApplyBuffs";
	end;
}
```

### 2. @whereis (Locate NPC)

```javascript
OnInit:
	bindatcmd "whereis", "CustomCommands::OnWhereIs";
	end;

OnWhereIs:
	.@npc$ = implode(.@atcmd_parameters$, " ");
	
	// Search NPC in database
	.@map$ = "prontera";  // Example
	.@x = 150;
	.@y = 150;
	
	dispbottom "NPC '" + .@npc$ + "' is at: " + .@map$ + " (" + .@x + "," + .@y + ")";
	viewpoint 1, .@x, .@y, 1, 0xFFFF00;
	end;
}
```

### 3. @showstats (Player statistics)

```javascript
OnInit:
	bindatcmd "showstats", "CustomCommands::OnShowStats";
	end;

OnShowStats:
	dispbottom "═══════ Your Stats ═══════";
	dispbottom "HP: " + Hp + "/" + MaxHp;
	dispbottom "SP: " + Sp + "/" + MaxSp;
	dispbottom "ATK: " + readparam(bAtk);
	dispbottom "DEF: " + readparam(bDef);
	dispbottom "FLEE: " + readparam(bFlee);
	dispbottom "HIT: " + readparam(bHit);
	end;
}
```

### 4. @Daily (Daily rewards)

```javascript
OnInit:
	bindatcmd "daily", "CustomCommands::OnDaily";
	end;

OnDaily:
	if (#last_daily >= gettimetick(2) - 86400) {
		.@time_left = (#last_daily + 86400) - gettimetick(2);
		dispbottom "Daily reward available in " + (.@time_left / 3600) + " hours!";
		end;
	}
	
	#last_daily = gettimetick(2);
	getitem 7227, 1;  // TCG Card
	Zeny += 10000;
	
	announce "Daily reward claimed!", bc_self | bc_blue;
	end;
}
```

---

## 🔐 GM-Only Commands

```javascript
OnInit:
	bindatcmd "giveitem", "AdminCommands::OnGiveItem", 80, 99;  // GM Level 80+
	bindatcmd "serverstats", "AdminCommands::OnServerStats", 60, 99;  // GM Level 60+
	end;

OnGiveItem:
	// Usage: @giveitem <player> <item_id> <amount>
	.@player$ = .@atcmd_parameters$[0];
	.@item_id = atoi(.@atcmd_parameters$[1]);
	.@amount = atoi(.@atcmd_parameters$[2]);
	
	if (getcharid(3, .@player$) == 0) {
		dispbottom "Player not found!";
		end;
	}
	
	attachrid(getcharid(3, .@player$));
	getitem .@item_id, .@amount;
	detachrid();
	
	dispbottom "Item given to " + .@player$ + "!";
	end;

OnServerStats:
	query_sql("SELECT COUNT(*) FROM char WHERE online = 1", .@online);
	query_sql("SELECT COUNT(*) FROM char", .@total);
	query_sql("SELECT SUM(zeny) FROM char", .@zeny);
	
	dispbottom "═══════ Server Stats ═══════";
	dispbottom "Online: " + .@online;
	dispbottom "Total chars: " + .@total;
	dispbottom "Total zeny: " + .@zeny;
	end;
}
```

---

## 📚 Summary
✅ @commands system ✅ bindatcmd usage ✅ Custom player commands (@buffs, @autobuff, @whereis, @daily) ✅ GM-only commands ✅ Access level control ✅ Parameter handling ✅ Integration with game systems

**[→ Next: Script Optimization](lesson-24-optimization.md)**
[← Previous](lesson-22-achievement-rewards.md) | [Module](README.md)
