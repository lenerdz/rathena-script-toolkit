# Lesson 12: Custom Logs and Tracking System

## 🎯 Objective
Create complete custom logging system for activity tracking, anti-cheat, auditing and analytics.

**Duration:** 2 hours | **Level:** Advanced

---

## 📖 Why Custom Logs?

**Standard rAthena logs:** Text files (hard to analyze, no complex queries, no dashboards)

**Custom SQL logs:** Powerful queries ✓ Real-time analysis ✓ Automatic dashboards ✓ Pattern detection ✓ Advanced anti-cheat ✓

---

## 💡 Useful Log Types

1. **Login/Logout:** Peak hours, retention rate, multi-login detection
2. **Economy:** Zeny inflation, item trades, RMT detection
3. **Combat:** MVP kills, PvP stats, bot detection
4. **Items:** Rare item tracking, duplication detection
5. **Commands:** GM audit, abuse detection

---

## 🎨 SQL Schema

```sql
-- LOGIN/LOGOUT LOG
CREATE TABLE `login_log` (
  `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
  `account_id` INT NOT NULL,
  `char_id` INT NOT NULL,
  `char_name` VARCHAR(30),
  `action` ENUM('LOGIN', 'LOGOUT'),
  `ip` VARCHAR(45),
  `timestamp` INT NOT NULL,
  `session_time` INT DEFAULT 0,
  INDEX (`char_id`), INDEX (`timestamp`), INDEX (`ip`)
) ENGINE=MyISAM;

-- ZENY TRACKING
CREATE TABLE `zeny_log` (
  `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
  `char_id` INT NOT NULL,
  `char_name` VARCHAR(30),
  `amount` INT NOT NULL,
  `type` VARCHAR(20),  -- GAIN, LOSS, TRADE, SHOP
  `source` VARCHAR(50),
  `before_amount` BIGINT,
  `after_amount` BIGINT,
  `timestamp` INT NOT NULL,
  INDEX (`char_id`), INDEX (`type`)
) ENGINE=MyISAM;

-- ITEM TRACKING
CREATE TABLE `item_log` (
  `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
  `char_id` INT NOT NULL,
  `item_id` INT NOT NULL,
  `item_name` VARCHAR(50),
  `amount` INT,
  `action` VARCHAR(20),  -- GET, LOSE, DROP, TRADE
  `source` VARCHAR(50),
  `refine` TINYINT DEFAULT 0,
  `timestamp` INT NOT NULL,
  INDEX (`char_id`), INDEX (`item_id`), INDEX (`action`)
) ENGINE=MyISAM;

-- COMBAT LOG
CREATE TABLE `combat_log` (
  `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
  `killer_id` INT NOT NULL,
  `killer_name` VARCHAR(30),
  `victim_id` INT,
  `victim_name` VARCHAR(30),
  `victim_type` ENUM('PLAYER', 'MOB', 'MVP'),
  `map` VARCHAR(20),
  `timestamp` INT NOT NULL,
  INDEX (`killer_id`), INDEX (`map`)
) ENGINE=MyISAM;
```

---

## 🔧 Logging Scripts

### Login/Logout Tracker
```javascript
-	script	LoginLogger	-1,{
end;

OnPCLoginEvent:
	.@query$ = "INSERT INTO login_log (account_id, char_id, char_name, action, ip, timestamp) " +
	            "VALUES (" + getcharid(3) + ", " + getcharid(0) + ", '" + escape_sql(strcharinfo(0)) + "', 'LOGIN', '" + getcharip() + "', " + gettimetick(2) + ")";
	query_sql(.@query$);
	@login_time = gettimetick(2);
	end;

OnPCLogoutEvent:
	.@session_time = gettimetick(2) - @login_time;
	.@query$ = "INSERT INTO login_log (account_id, char_id, char_name, action, ip, timestamp, session_time) " +
	            "VALUES (" + getcharid(3) + ", " + getcharid(0) + ", '" + escape_sql(strcharinfo(0)) + "', 'LOGOUT', '" + getcharip() + "', " + gettimetick(2) + ", " + .@session_time + ")";
	query_sql(.@query$);
	end;
}
```

### Zeny Logger
```javascript
function	script	LogZeny	{
	.@amount = getarg(0);
	.@type$ = getarg(1);
	.@source$ = getarg(2, "Unknown");
	
	.@before = Zeny - .@amount;
	.@after = Zeny;
	
	.@query$ = "INSERT INTO zeny_log (char_id, char_name, amount, type, source, before_amount, after_amount, timestamp) " +
	            "VALUES (" + getcharid(0) + ", '" + escape_sql(strcharinfo(0)) + "', " + .@amount + ", '" + escape_sql(.@type$) + "', '" + escape_sql(.@source$) + "', " + .@before + ", " + .@after + ", " + gettimetick(2) + ")";
	query_sql(.@query$);
	return 1;
}

// Usage example:
Zeny += 10000;
callfunc "LogZeny", 10000, "QUEST", "Test NPC Reward";
```

### Item Logger
```javascript
function	script	LogItem	{
	.@item_id = getarg(0);
	.@amount = getarg(1);
	.@action$ = getarg(2);
	.@source$ = getarg(3);
	.@refine = getarg(4, 0);
	
	.@item_name$ = getitemname(.@item_id);
	
	.@query$ = "INSERT INTO item_log (char_id, char_name, item_id, item_name, amount, action, source, refine, timestamp) " +
	            "VALUES (" + getcharid(0) + ", '" + escape_sql(strcharinfo(0)) + "', " + .@item_id + ", '" + escape_sql(.@item_name$) + "', " + .@amount + ", '" + escape_sql(.@action$) + "', '" + escape_sql(.@source$) + "', " + .@refine + ", " + gettimetick(2) + ")";
	query_sql(.@query$);
	
	// Alert GMs for rare items
	if (.@item_id == 1545 || .@item_id == 1230) {
		announce "[RARE ITEM] " + strcharinfo(0) + " " + .@action$ + " " + .@item_name$ + "!", bc_all | bc_blue;
	}
	return 1;
}
```

### Combat Logger
```javascript
-	script	CombatLogger	-1,{
end;

OnNPCKillEvent:
	.@mob_id = killedrid;
	.@is_mvp = getmonsterinfo(.@mob_id, MOB_MVPEXP) > 0;
	.@type$ = .@is_mvp ? "MVP" : "MOB";
	
	.@query$ = "INSERT INTO combat_log (killer_id, killer_name, victim_id, victim_name, victim_type, map, timestamp) " +
	            "VALUES (" + getcharid(0) + ", '" + escape_sql(strcharinfo(0)) + "', " + .@mob_id + ", '" + escape_sql(strmobinfo(1, .@mob_id)) + "', '" + .@type$ + "', '" + strcharinfo(3) + "', " + gettimetick(2) + ")";
	query_sql(.@query$);
	end;
}
```

---

## 📊 Analysis Queries

### Average Session Time
```sql
SELECT char_name, COUNT(*) as logins, AVG(session_time) / 60 as avg_minutes
FROM login_log WHERE action = 'LOGOUT' AND timestamp >= UNIX_TIMESTAMP(DATE_SUB(NOW(), INTERVAL 30 DAY))
GROUP BY char_id ORDER BY avg_minutes DESC LIMIT 20;
```

### Multi-Login Detection
```sql
SELECT ip, COUNT(DISTINCT char_id) as unique_chars, GROUP_CONCAT(DISTINCT char_name) as characters
FROM login_log WHERE action = 'LOGIN' AND timestamp >= UNIX_TIMESTAMP(DATE_SUB(NOW(), INTERVAL 1 DAY))
GROUP BY ip HAVING unique_chars > 3 ORDER BY unique_chars DESC;
```

### Zeny Inflation
```sql
SELECT DATE(FROM_UNIXTIME(timestamp)) as day,
  SUM(CASE WHEN amount > 0 THEN amount ELSE 0 END) as created,
  ABS(SUM(CASE WHEN amount < 0 THEN amount ELSE 0 END)) as destroyed,
  SUM(amount) as net_change
FROM zeny_log WHERE timestamp >= UNIX_TIMESTAMP(DATE_SUB(NOW(), INTERVAL 30 DAY))
GROUP BY day ORDER BY day DESC;
```

---

## 🎯 Dashboard NPC (Optimized)

```javascript
prontera,160,170,4	script	Server Stats	4_BOARD3	{
	mes "[Server Statistics]";
	next;
	
	switch (select("Players:Economy:Combat:Cancel")) {
		case 1:
			query_sql("SELECT COUNT(*) FROM char WHERE online = 1", .@online);
			mes "Online: ^00FF00" + .@online + "^000000";
			close;
		case 2:
			query_sql("SELECT SUM(zeny) FROM char", .@total);
			mes "Total Zeny: ^FFD700" + .@total + "^000000";
			close;
		case 3:
			query_sql("SELECT COUNT(*) FROM combat_log WHERE victim_type = 'MVP' AND timestamp >= UNIX_TIMESTAMP(CURDATE())", .@mvps);
			mes "MVPs today: ^FF0000" + .@mvps + "^000000";
			close;
		case 4: close;
	}
}
```

---

## 📚 Summary
✅ SQL schema for custom logs ✅ Login/Logout tracking ✅ Zeny tracking with audit ✅ Item tracking ✅ Combat logging ✅ Analysis queries ✅ Suspicious pattern detection ✅ Statistics dashboard

**[→ Next: Dynamic Rankings](lesson-13-rankings-dinamicos.md)**
[← Previous](lesson-11-sql-queries.md) | [Module](README.md)
