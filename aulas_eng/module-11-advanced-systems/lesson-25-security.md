# Lesson 25: Security Best Practices

## 🎯 Objective
Implement security practices in scripts: input validation, exploit prevention and data protection.

**Duration:** 1.5 hours | **Level:** Expert

---

## 📖 Main Threats

1. **SQL INJECTION**
2. **ITEM DUPLICATION**
3. **ZENY EXPLOITS**
4. **GM ABUSE**
5. **CLIENT HACKS**

---

## 💡 SQL Injection Prevention

### BAD (Vulnerable):

```javascript
input .@name$;
.@query$ = "SELECT * FROM char WHERE name = '" + .@name$ + "'";
query_sql(.@query$);
```

**Attack:** Player types: `'; DROP TABLE char; --`
**Query executed:** `SELECT * FROM char WHERE name = ''; DROP TABLE char; --'`

### GOOD (Secure):

```javascript
input .@name$;
.@safe_name$ = escape_sql(.@name$);
.@query$ = "SELECT * FROM char WHERE name = '" + .@safe_name$ + "'";
query_sql(.@query$);
```

**Always use `escape_sql()`!**

---

## 🔐 Input Validation

```javascript
// Validate amount
input .@amount;
if (.@amount < 1 || .@amount > 1000) {
	mes "Invalid amount!";
	close;
}

// Validate name
input .@name$;
if (getstrlen(.@name$) < 3 || getstrlen(.@name$) > 24) {
	mes "Invalid name!";
	close;
}

// Sanitize special characters
if (compare(.@name$, "[^a-zA-Z0-9 ]")) {
	mes "Only letters and numbers!";
	close;
}
```

---

## 🛡️ Item Duplication Prevention

```javascript
// BAD: Doesn't check if already received
getitem 1545, 1;  // Ice Pick

// GOOD: Check conditions
if (#Quest_IcePick) {
	mes "You already received this item!";
	close;
}

getitem 1545, 1;
#Quest_IcePick = 1;  // Permanent flag
```

---

## 💰 Zeny Exploit Prevention

```javascript
// BAD: No overflow check
input .@amount;
Zeny += .@amount;

// GOOD: Check for overflow
input .@amount;
if (.@amount < 0 || .@amount > 1000000000) {
	mes "Invalid amount!";
	close;
}

// Check for MAX_ZENY
if (Zeny + .@amount > 1000000000) {
	mes "Zeny limit reached!";
	close;
}

Zeny += .@amount;
```

---

## 👮 GM Abuse Prevention

```javascript
// Log GM commands
function	script	LogGMCommand	{
	.@command$ = getarg(0);
	.@target$ = getarg(1, "");
	
	.@query$ = "INSERT INTO gm_log (gm_id, gm_name, command, target, timestamp) VALUES (" + getcharid(0) + ", '" + escape_sql(strcharinfo(0)) + "', '" + escape_sql(.@command$) + "', '" + escape_sql(.@target$) + "', " + gettimetick(2) + ")";
	
	query_sql(.@query$);
	return 1;
}

// Usage:
if (getgmlevel() >= 80) {
	callfunc "LogGMCommand", "@item 1545 1", strcharinfo(0);
	getitem 1545, 1;
}
```

---

## 🔒 Trade Security

```javascript
// Prevent trade scams
-	script	TradeLogger	-1,{
end;

OnPCTradeStart:
	@trade_partner$ = rid2name(@trade_partner_id);
	@trade_start = gettimetick(2);
	end;

OnPCTradeComplete:
	// Log trade
	.@query$ = "INSERT INTO trade_log (char1_id, char1_name, char2_id, char2_name, timestamp) VALUES (" + getcharid(0) + ", '" + escape_sql(strcharinfo(0)) + "', " + @trade_partner_id + ", '" + escape_sql(@trade_partner$) + "', " + gettimetick(2) + ")";
	
	query_sql(.@query$);
	end;
}
```

---

## 📚 Summary
✅ SQL injection prevention (escape_sql) ✅ Input validation (length, range, characters) ✅ Item duplication prevention (flags) ✅ Zeny exploit prevention (overflow checks) ✅ GM command logging ✅ Trade security ✅ Sanitization best practices

**[→ Next: Multi-language Support](lesson-26-multi-language.md)**
[← Previous](lesson-24-optimization.md) | [Module](README.md)
