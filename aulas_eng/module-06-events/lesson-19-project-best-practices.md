# Lesson 19: Best Practices - Professional Code

## 🎯 Lesson Objective

Consolidate all event best practices in concrete examples: modular architecture, documentation, validation, logging, and maintainability.

**Estimated duration:** 1h 45min  
**Level:** Advanced - Best Practices  
**Prerequisite:** Lessons 01-18 complete

---

## 📖 Why Best Practices Matter?

Professional code isn't just code that works, it's **sustainable** code:

**Code without practices:**
- ❌ Hard to understand
- ❌ Hidden bugs
- ❌ Impossible to maintain
- ❌ Expensive refactoring
- ❌ Frustrated team

**Code with best practices:**
- ✅ Easy to understand
- ✅ Bugs prevented
- ✅ Simple maintenance
- ✅ Cheap refactoring
- ✅ Happy team!
- ✅ Scalable and robust

### Real World Analogy

```
CODE WITHOUT PRACTICES:      CODE WITH PRACTICES:
┌────────────────────┐      ┌──────────────────────────┐
│ House without plan │      │ House with blueprint     │
│ • No foundation    │  VS  │ • Solid foundation       │
│ • Workarounds      │      │ • Everything documented  │
│ • Hard maintenance │      │ • Easy maintenance       │
│ • Collapses easily │      │ • Durable and safe       │
└────────────────────┘      └──────────────────────────┘
```

---

## 🏗️ Best Practices Pillars

```
5 FUNDAMENTAL PILLARS:
═══════════════════════

1. ARCHITECTURE
   ├─ Modularization
   ├─ Separation of responsibilities
   └─ Low coupling

2. DOCUMENTATION
   ├─ Clear comments
   ├─ File headers
   └─ API documentation

3. VALIDATION
   ├─ Input validation
   ├─ State validation
   └─ Error handling

4. LOGGING
   ├─ Important events
   ├─ Errors and warnings
   └─ Debug mode

5. PERFORMANCE
   ├─ Loop optimization
   ├─ Cache when possible
   └─ Avoid heavy operations
```

---

## 💻 Complete Example with Best Practices

```javascript
//═══════════════════════════════════════════════════════════
// EVENT SYSTEM - BEST PRACTICES EXAMPLE
//═══════════════════════════════════════════════════════════

/*
╔════════════════════════════════════════════════════════════╗
║                    EVENT MANAGER SYSTEM                    ║
║                                                            ║
║  Author: Your Name                                        ║
║  Version: 1.0.0                                           ║
║  Date: 2025-01-01                                         ║
║  License: MIT                                             ║
║                                                            ║
║  Description:                                             ║
║  Modular event management system with professional       ║
║  architecture, robust validation and complete            ║
║  documentation.                                           ║
║                                                            ║
║  Features:                                                ║
║  • Modular architecture (Config, Validator, Stats)      ║
║  • Centralized logging with levels                       ║
║  • Complete input validation                             ║
║  • Robust error handling                                 ║
║  • Optimized performance                                 ║
║  • Easy maintenance and extension                        ║
║                                                            ║
║  Dependencies:                                            ║
║  • None (standalone system)                              ║
║                                                            ║
║  Changelog:                                               ║
║  v1.0.0 (2025-01-01) - Initial release                   ║
╚════════════════════════════════════════════════════════════╝
*/

// ═══════════════════════════════════════
// MODULE: CONFIGURATION
// Responsible for: centralized settings
// ═══════════════════════════════════════

-	script	EventConfig	-1,{
end;

OnInit:
	// ───────────────────────────────────
	// SYSTEM
	// ───────────────────────────────────
	
	.system_name$ = "Event Manager";
	.system_version$ = "1.0.0";
	.system_author$ = "Your Name";
	.system_enabled = 1;
	.debug_mode = 0;  // 0 = OFF, 1 = ON
	
	// ───────────────────────────────────
	// EVENTS
	// ───────────────────────────────────
	
	.event_min_players = 3;
	.event_max_players = 20;
	.event_min_duration = 300;   // 5 min
	.event_max_duration = 1800;  // 30 min
	.event_min_level = 10;
	.event_max_level = 999;
	
	// ───────────────────────────────────
	// REWARDS
	// ───────────────────────────────────
	
	.reward_base_exp = 10000;
	.reward_base_job_exp = 5000;
	.reward_base_zeny = 5000;
	.reward_multiplier = 150;  // 150% = +50% bonus
	
	// ───────────────────────────────────
	// SECURITY
	// ───────────────────────────────────
	
	.cooldown_event_join = 300;  // 5 minutes between events
	.max_events_per_day = 10;
	
	// Initialization log
	callsub(L_Log, "INFO", "System initialized");
	callsub(L_Log, "INFO", "Name: " + .system_name$);
	callsub(L_Log, "INFO", "Version: " + .system_version$);
	callsub(L_Log, "INFO", "Status: " + (.system_enabled ? "ENABLED" : "DISABLED"));
	callsub(L_Log, "INFO", "Debug: " + (.debug_mode ? "ON" : "OFF"));
	
	end;

// ───────────────────────────────────────
// SUB: CENTRALIZED LOGGING
// Parameters: type, message
// Return: none
// ───────────────────────────────────────

L_Log:
	.@type$ = getarg(0);  // "INFO", "WARN", "ERROR", "DEBUG"
	.@msg$ = getarg(1);
	
	// Skip debug if not in debug mode
	if (.@type$ == "DEBUG" && !.debug_mode) {
		return;
	}
	
	// Timestamp
	.@time$ = gettime(DT_YEAR) + "-" + 
	          sprintf("%02d", gettime(DT_MONTH)) + "-" + 
	          sprintf("%02d", gettime(DT_DAYOFMONTH)) + " " +
	          sprintf("%02d", gettime(DT_HOUR)) + ":" + 
	          sprintf("%02d", gettime(DT_MINUTE)) + ":" + 
	          sprintf("%02d", gettime(DT_SECOND));
	
	// Format and log
	.@log$ = "[" + .@time$ + "] [EventConfig] [" + .@type$ + "] " + .@msg$;
	debugmes .@log$;
	
	// In production, can save to SQL here
	
	return;

// ───────────────────────────────────────
// API: CONFIGURATION GETTER
// Parameters: $@config_key$ (via global variable)
// Return: $@config_value
// ───────────────────────────────────────

OnGetConfig:
	switch ($@config_key$) {
		case "min_players":
			$@config_value = .event_min_players;
			break;
		case "max_players":
			$@config_value = .event_max_players;
			break;
		case "min_level":
			$@config_value = .event_min_level;
			break;
		case "reward_base_exp":
			$@config_value = .reward_base_exp;
			break;
		default:
			callsub(L_Log, "WARN", "Unknown config: " + $@config_key$);
			$@config_value = 0;
			break;
	}
	
	callsub(L_Log, "DEBUG", "Get config: " + $@config_key$ + " = " + $@config_value);
	
	return;

// ───────────────────────────────────────
// API: CONFIGURATION SETTER
// Parameters: $@config_key$, $@config_value (via global variables)
// Return: none
// ───────────────────────────────────────

OnSetConfig:
	.@old_value = 0;
	
	switch ($@config_key$) {
		case "min_players":
			.@old_value = .event_min_players;
			.event_min_players = $@config_value;
			break;
		case "max_players":
			.@old_value = .event_max_players;
			.event_max_players = $@config_value;
			break;
		case "min_level":
			.@old_value = .event_min_level;
			.event_min_level = $@config_value;
			break;
		case "reward_base_exp":
			.@old_value = .reward_base_exp;
			.reward_base_exp = $@config_value;
			break;
		default:
			callsub(L_Log, "WARN", "Unknown config: " + $@config_key$);
			return;
	}
	
	callsub(L_Log, "INFO", "Config changed: " + $@config_key$ + 
	       " (" + .@old_value + " → " + $@config_value + ")");
	
	return;
}

// ═══════════════════════════════════════
// MODULE: VALIDATOR
// Responsible for: data and state validation
// ═══════════════════════════════════════

-	script	EventValidator	-1,{
end;

// ───────────────────────────────────────
// API: VALIDATE PLAYER
// Parameters: none (uses current RID)
// Return: $@validation_result (0/1), $@validation_error$
// ───────────────────────────────────────

OnValidatePlayer:
	// Reset
	$@validation_result = 0;
	$@validation_error$ = "";
	
	// 1. Check if online
	if (!isloggedin()) {
		$@validation_error$ = "Player is not online";
		callsub(L_Log, "WARN", "Validation failed: " + $@validation_error$);
		return;
	}
	
	// 2. Check minimum level
	.@min_level = getvariableofnpc(.event_min_level, "EventConfig");
	
	if (BaseLevel < .@min_level) {
		$@validation_error$ = "Minimum level: " + .@min_level + " (Current: " + BaseLevel + ")";
		callsub(L_Log, "WARN", "Validation failed: " + $@validation_error$);
		return;
	}
	
	// 3. Check if already in event
	if (@in_event) {
		$@validation_error$ = "Already participating in an event";
		callsub(L_Log, "WARN", "Validation failed: " + $@validation_error$);
		return;
	}
	
	// 4. Check cooldown
	.@cooldown = getvariableofnpc(.cooldown_event_join, "EventConfig");
	.@last_join = #last_event_join_time;
	.@now = gettimetick(2);
	
	if (.@last_join > 0 && (.@now - .@last_join) < .@cooldown) {
		.@remaining = .@cooldown - (.@now - .@last_join);
		$@validation_error$ = "Cooldown active (" + .@remaining + "s remaining)";
		callsub(L_Log, "WARN", "Validation failed: " + $@validation_error$);
		return;
	}
	
	// 5. Check daily limit
	.@today = gettime(DT_DAYOFYEAR);
	.@max_per_day = getvariableofnpc(.max_events_per_day, "EventConfig");
	
	if (#last_event_day != .@today) {
		#last_event_day = .@today;
		#events_today = 0;
	}
	
	if (#events_today >= .@max_per_day) {
		$@validation_error$ = "Daily limit reached (" + .@max_per_day + "/" + .@max_per_day + ")";
		callsub(L_Log, "WARN", "Validation failed: " + $@validation_error$);
		return;
	}
	
	// ✓ ALL VALIDATIONS PASSED
	$@validation_result = 1;
	$@validation_error$ = "";
	
	callsub(L_Log, "DEBUG", "Validation passed: " + strcharinfo(0));
	
	return;

// ───────────────────────────────────────
// API: VALIDATE EVENT
// Parameters: $@event_id (via global variable)
// Return: $@validation_result (0/1), $@validation_error$
// ───────────────────────────────────────

OnValidateEvent:
	$@validation_result = 0;
	$@validation_error$ = "";
	
	// 1. Check valid ID
	if ($@event_id < 0 || $@event_id >= 10) {
		$@validation_error$ = "Invalid event ID: " + $@event_id;
		callsub(L_Log, "ERROR", $@validation_error$);
		return;
	}
	
	// 2. Check if system is active
	.@enabled = getvariableofnpc(.system_enabled, "EventConfig");
	
	if (!.@enabled) {
		$@validation_error$ = "Event system disabled";
		callsub(L_Log, "WARN", $@validation_error$);
		return;
	}
	
	// ✓ VALIDATION PASSED
	$@validation_result = 1;
	$@validation_error$ = "";
	
	callsub(L_Log, "DEBUG", "Event validated: " + $@event_id);
	
	return;

L_Log:
	.@type$ = getarg(0);
	.@msg$ = getarg(1);
	debugmes "[EventValidator] [" + .@type$ + "] " + .@msg$;
	return;
}

// ═══════════════════════════════════════
// MODULE: STATISTICS
// Responsible for: tracking and metrics
// ═══════════════════════════════════════

-	script	EventStats	-1,{
end;

OnInit:
	// Global counters
	$em_stat_total_events = 0;
	$em_stat_total_participants = 0;
	$em_stat_total_rewards_exp = 0;
	$em_stat_total_rewards_zeny = 0;
	
	callsub(L_Log, "INFO", "Statistics initialized");
	
	end;

// ───────────────────────────────────────
// API: INCREMENT STATISTIC
// Parameters: $@stat_name$, $@stat_value (via global variables)
// Return: none
// ───────────────────────────────────────

OnIncrement:
	switch ($@stat_name$) {
		case "events":
			$em_stat_total_events += $@stat_value;
			break;
		case "participants":
			$em_stat_total_participants += $@stat_value;
			break;
		case "exp":
			$em_stat_total_rewards_exp += $@stat_value;
			break;
		case "zeny":
			$em_stat_total_rewards_zeny += $@stat_value;
			break;
		default:
			callsub(L_Log, "WARN", "Unknown stat: " + $@stat_name$);
			return;
	}
	
	callsub(L_Log, "DEBUG", "Stat incremented: " + $@stat_name$ + " += " + $@stat_value);
	
	return;

// ───────────────────────────────────────
// API: GET STATISTIC
// Parameters: $@stat_name$ (via global variable)
// Return: $@stat_value
// ───────────────────────────────────────

OnGetStat:
	switch ($@stat_name$) {
		case "events":
			$@stat_value = $em_stat_total_events;
			break;
		case "participants":
			$@stat_value = $em_stat_total_participants;
			break;
		case "exp":
			$@stat_value = $em_stat_total_rewards_exp;
			break;
		case "zeny":
			$@stat_value = $em_stat_total_rewards_zeny;
			break;
		default:
			$@stat_value = 0;
			callsub(L_Log, "WARN", "Unknown stat: " + $@stat_name$);
			break;
	}
	
	return;

L_Log:
	.@type$ = getarg(0);
	.@msg$ = getarg(1);
	debugmes "[EventStats] [" + .@type$ + "] " + .@msg$;
	return;
}
```

---

## 📝 Best Practices Checklist

### Architecture
- [ ] Modular code (separated into logical modules)?
- [ ] Low coupling between modules?
- [ ] High cohesion within modules?
- [ ] Functions with single responsibility?

### Documentation
- [ ] File header with information?
- [ ] Comments in complex sections?
- [ ] Parameters and returns documented?
- [ ] Changelog maintained?

### Validation
- [ ] All inputs validated?
- [ ] States checked before operations?
- [ ] Error handling in critical operations?
- [ ] Clear error messages?

### Logging
- [ ] Important events logged?
- [ ] Log levels (INFO, WARN, ERROR, DEBUG)?
- [ ] Timestamps in logs?
- [ ] Debug mode available?

### Performance
- [ ] Loops optimized?
- [ ] Heavy operations avoided?
- [ ] Cache used when possible?
- [ ] Temporary variables cleaned?

### Maintenance
- [ ] Descriptive names?
- [ ] Consistent indentation?
- [ ] Magic numbers avoided (named constants)?
- [ ] DRY code (Don't Repeat Yourself)?

---

## 🎯 Golden Rules

1. **"If it's not documented, it doesn't exist"**
2. **"Validate everything, trust nothing"**
3. **"Log important events"**
4. **"Code is read 10x more than written"**
5. **"Simplicity > Complexity"**

---

## 📚 Lesson Summary

You learned:

✅ **Professional modular architecture**  
✅ **Complete code documentation**  
✅ **Robust input validation**  
✅ **Centralized logging** with levels  
✅ **Appropriate error handling**  
✅ **Optimized performance**  
✅ **Guaranteed maintainability**  
✅ **Scalable and clean code**  

### Verification Checklist

- [ ] Do I understand importance of modularization?
- [ ] Can I document code appropriately?
- [ ] Can I implement complete validation?
- [ ] Can I create centralized logging?
- [ ] Do I understand performance trade-offs?

---

**[→ Next Lesson: Final Project](lesson-20-project-final.md)**

[← Previous Lesson: Project Boss Schedule](lesson-18-project-boss-schedule.md) | [Back to Module 6](README.md) | [📚 General Index](../README.md)
