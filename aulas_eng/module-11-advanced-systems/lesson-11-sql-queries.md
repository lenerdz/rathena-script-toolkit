# Lesson 11: Advanced SQL Queries

## 🎯 Objective
Master complex SQL queries, JOINs, subqueries, aggregations and performance optimization for rAthena systems.

**Duration:** 2.5 hours | **Level:** Advanced/Expert

---

## 📖 Fundamental Concepts

### 1. JOINs
```sql
-- INNER JOIN: Only matching records
SELECT c.name, g.guild_name
FROM char c INNER JOIN guild g ON c.guild_id = g.guild_id;

-- LEFT JOIN: All from left + matches from right
SELECT c.name, g.guild_name
FROM char c LEFT JOIN guild g ON c.guild_id = g.guild_id;
-- Result: Players WITHOUT guild show guild_name = NULL
```

### 2. Aggregations
```sql
COUNT(*), SUM(zeny), AVG(base_level), MIN(), MAX()

-- GROUP BY example:
SELECT class, COUNT(*) as total, AVG(base_level) as avg_level
FROM char GROUP BY class;
```

### 3. Subqueries
```sql
-- In SELECT
SELECT name, (SELECT COUNT(*) FROM kills WHERE killer_id = char.char_id) as kills FROM char;

-- In WHERE
SELECT name FROM char WHERE base_level > (SELECT AVG(base_level) FROM char);
```

---

## 🎨 Useful Queries for rAthena

### Top 10 by Zeny
```sql
SELECT name, zeny, base_level FROM char ORDER BY zeny DESC LIMIT 10;
```

### Richest Guilds
```sql
SELECT 
  g.name as guild_name,
  SUM(c.zeny) as total_zeny,
  COUNT(c.char_id) as members,
  AVG(c.zeny) as avg_zeny_per_member
FROM guild g
INNER JOIN char c ON g.guild_id = c.guild_id
GROUP BY g.guild_id
ORDER BY total_zeny DESC LIMIT 10;
```

### Retention Rate (Active Players)
```sql
SELECT 
  DATE(FROM_UNIXTIME(last_login)) as day,
  COUNT(*) as active_players
FROM char
WHERE last_login >= UNIX_TIMESTAMP(DATE_SUB(NOW(), INTERVAL 30 DAY))
GROUP BY day ORDER BY day DESC;
```

### Class Distribution
```sql
SELECT 
  CASE 
    WHEN class BETWEEN 0 AND 6 THEN 'Novice/1st'
    WHEN class BETWEEN 7 AND 21 THEN '2nd Class'
    WHEN class BETWEEN 4001 AND 4022 THEN 'Trans'
    ELSE 'Other'
  END as class_tier,
  COUNT(*) as total,
  ROUND(COUNT(*) * 100.0 / (SELECT COUNT(*) FROM char), 2) as percentage
FROM char GROUP BY class_tier ORDER BY total DESC;
```

### MVP Ranking
```sql
-- Create MVP log table
CREATE TABLE `mvp_log` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `char_id` INT NOT NULL,
  `char_name` VARCHAR(30),
  `mvp_id` INT NOT NULL,
  `mvp_name` VARCHAR(50),
  `timestamp` INT NOT NULL,
  INDEX (`char_id`), INDEX (`mvp_id`)
) ENGINE=MyISAM;

-- Top MVP Hunters
SELECT char_name, COUNT(*) as total_mvps, COUNT(DISTINCT mvp_id) as unique_mvps
FROM mvp_log GROUP BY char_id ORDER BY total_mvps DESC LIMIT 10;
```

---

## ⚡ Performance Optimization

### Indexes
```sql
-- Speed up searches!
CREATE INDEX idx_name ON char(name);
CREATE INDEX idx_level ON char(base_level);
CREATE INDEX idx_guild ON char(guild_id);

-- Composite indexes
CREATE INDEX idx_class_level ON char(class, base_level);
```

**When to use:**
- Columns in WHERE, JOIN, ORDER BY
- NOT for small tables (< 1000 rows) or low cardinality columns

### EXPLAIN
```sql
EXPLAIN SELECT * FROM char WHERE base_level > 90;
-- Shows: scan type, rows examined, key used
```

### Avoid SELECT *
```sql
-- Bad: SELECT * FROM char WHERE char_id = 1;
-- Good: SELECT name, base_level, job_level FROM char WHERE char_id = 1;
```

---

## 🎯 rAthena Script Integration

### Query Helper Functions
```javascript
function	script	GetTopPlayers	{
	.@type$ = getarg(0);  // "ZENY", "LEVEL", "KILLS"
	.@limit = getarg(1, 10);
	
	switch (.@type$) {
		case "ZENY":
			.@query$ = "SELECT name, zeny FROM char ORDER BY zeny DESC LIMIT " + .@limit;
			break;
		case "LEVEL":
			.@query$ = "SELECT name, base_level FROM char ORDER BY base_level DESC LIMIT " + .@limit;
			break;
	}
	
	.@rows = query_sql(.@query$, .@names$, .@values);
	copyarray $@query_names$[0], .@names$[0], .@rows;
	copyarray $@query_values[0], .@values[0], .@rows;
	
	return .@rows;
}

function	script	GetServerStats	{
	query_sql("SELECT COUNT(*) FROM char", $@stats_total_chars);
	query_sql("SELECT COUNT(*) FROM char WHERE online = 1", $@stats_online);
	query_sql("SELECT AVG(base_level) FROM char", $@stats_avg_level);
	query_sql("SELECT SUM(zeny) FROM char", $@stats_total_zeny);
	return 1;
}
```

---

## 📚 Summary
✅ JOINs (INNER, LEFT, RIGHT) ✅ Aggregations (COUNT, SUM, AVG) ✅ Subqueries ✅ GROUP BY and HAVING ✅ Complex queries for rAthena ✅ Optimization (indexes, EXPLAIN) ✅ Script integration

**[→ Next: Custom Logs](lesson-12-custom-logs.md)**
[← Previous](lesson-10-bg-recompensas.md) | [Module](README.md)
