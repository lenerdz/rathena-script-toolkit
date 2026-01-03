# Lesson 24: Script Optimization

## 🎯 Objective
Optimize scripts for maximum performance: best practices, profiling and advanced techniques.

**Duration:** 2 hours | **Level:** Expert

---

## 📖 Why Optimize?

**Slow Script:** 10,000 online players → Each executes heavy script → Server lags ❌

**Optimized Script:** 10,000 players → Efficient scripts → Server runs smooth ✅

---

## 💡 Optimization Techniques

### 1. Data Caching

```javascript
// BAD: Query every time
prontera,150,150,4	script	Test	1_M_01	{
	.@query$ = "SELECT COUNT(*) FROM char";
	query_sql(.@query$, .@count);
	mes "Total: " + .@count;
	close;
}

// GOOD: Cache with periodic refresh
-	script	CachedData	-1,{
end;

OnInit:
	callsub OnRefresh;
	initnpctimer;
	end;

OnTimer300000:  // Refresh every 5 min
	callsub OnRefresh;
	end;

OnRefresh:
	query_sql("SELECT COUNT(*) FROM char", $cached_player_count);
	return;
}

prontera,150,150,4	script	Test2	1_M_01	{
	mes "Total: " + $cached_player_count;
	close;
}
```

### 2. Avoid Unnecessary Loops

```javascript
// BAD
for (.@i = 0; .@i < 1000; .@i++) {
	if (countitem(501) >= 10) {
		mes "You have potions!";
	}
}

// GOOD
if (countitem(501) >= 10) {
	mes "You have potions!";
}
```

### 3. Arrays vs Multiple Variables

```javascript
// BAD
.@player1$ = "John";
.@player2$ = "Mary";
.@player3$ = "Bob";

// GOOD
setarray .@players$[0], "John", "Mary", "Bob";
```

---

## ⚡ Performance Tips

### Use Local Variables

```javascript
// SLOWER: Global variables
$temp_value = 100;

// FASTER: Local variables
.@temp_value = 100;
```

### Early Returns

```javascript
// BAD
if (condition1) {
	if (condition2) {
		if (condition3) {
			// code
		}
	}
}

// GOOD
if (!condition1) end;
if (!condition2) end;
if (!condition3) end;
// code
```

### Avoid Repeated Function Calls

```javascript
// BAD
for (.@i = 0; .@i < getarraysize(.@array); .@i++) {
	// getarraysize() called every iteration
}

// GOOD
.@size = getarraysize(.@array);
for (.@i = 0; .@i < .@size; .@i++) {
	// getarraysize() called once
}
```

---

## 🎯 SQL Optimization

### Use Indexes

```sql
-- SLOW
SELECT * FROM char WHERE name = 'Player';

-- FAST
CREATE INDEX idx_name ON char(name);
SELECT * FROM char WHERE name = 'Player';
```

### Limit Results

```sql
-- BAD
SELECT * FROM char ORDER BY base_level DESC;

-- GOOD
SELECT * FROM char ORDER BY base_level DESC LIMIT 10;
```

### Avoid SELECT *

```sql
-- BAD
SELECT * FROM char WHERE char_id = 1;

-- GOOD
SELECT name, base_level FROM char WHERE char_id = 1;
```

---

## 📊 Profiling Scripts

```javascript
// Measure execution time
.@start = gettimetick(0);

// Your code here
for (.@i = 0; .@i < 10000; .@i++) {
	// ...
}

.@end = gettimetick(0);
.@elapsed = .@end - .@start;

debugmes "Execution time: " + .@elapsed + "ms";
```

---

## 📚 Summary
✅ Data caching ✅ Avoid unnecessary loops ✅ Use arrays efficiently ✅ Local vs global variables ✅ Early returns ✅ SQL optimization (indexes, limits, specific fields) ✅ Script profiling ✅ Performance best practices

**[→ Next: Security Best Practices](lesson-25-security.md)**
[← Previous](lesson-23-custom-commands.md) | [Module](README.md)
