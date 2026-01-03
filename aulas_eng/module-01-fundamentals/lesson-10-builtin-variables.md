# Lesson 10: System Built-in Variables

## 🎯 Lesson Objective

Master all rAthena built-in (integrated) variables that provide information about players, server and game environment.

**Estimated duration:** 1h 30min  
**Level:** Intermediate  
**Type:** Theoretical/Practical

---

## 📖 Why Built-ins Matter?

**Built-in Variables** = Variables that **already exist** in the system. You don't create them, only **read**.

### Real World Analogy

```
ID DOCUMENT:                 BUILT-IN VARIABLES:
├─ Name (already exists)     ├─ strcharinfo(0)
├─ SSN (already defined)     ├─ getcharid(0)
├─ Age (calculated)          ├─ BaseLevel
├─ Current address           ├─ getmap()
└─ Bank balance              └─ Zeny
```

You **don't invent** your SSN - it **already exists** and you just **query** it. Same with built-ins!

---

## 💡 Built-in Categories

### 1. Basic Character Information

#### `strcharinfo(type)`

**Returns char information as STRING:**

```javascript
strcharinfo(0)  // Character name
strcharinfo(1)  // Party name
strcharinfo(2)  // Guild name
strcharinfo(3)  // Current map

// Examples:
mes "Your name: " + strcharinfo(0);
// Result: "Your name: Warrior123"

mes "Your map: " + strcharinfo(3);
// Result: "Your map: prontera"

if (strcharinfo(1) == "") {
	mes "You're not in a party!";
} else {
	mes "Party: " + strcharinfo(1);
}
```

**Complete table:**

| Type | Returns | Example |
|------|---------|---------|
| 0 | Char name | "Warrior" |
| 1 | Party name | "Heroes" |
| 2 | Guild name | "Empire" |
| 3 | Map name | "prontera" |

#### `getcharid(type)`

**Returns IDs as NUMBER:**

```javascript
getcharid(0)  // Character ID
getcharid(1)  // Party ID
getcharid(2)  // Guild ID
getcharid(3)  // Account ID

// Examples:
.@char_id = getcharid(0);
mes "Your ID: " + .@char_id;
// Result: "Your ID: 150000"

.@guild_id = getcharid(2);
if (.@guild_id == 0) {
	mes "You don't have a guild!";
} else {
	mes "Guild ID: " + .@guild_id;
}
```

**Practical use:**

```javascript
// Check if in party
if (getcharid(1) > 0) {
	mes "You are in a party!";
	mes "Party: " + strcharinfo(1);
} else {
	mes "Join a party first!";
	close;
}

// Save log with char_id
.@query$ = "INSERT INTO logs (char_id, action) VALUES (" + getcharid(0) + ", 'healed')";
query_sql(.@query$);
```

---

### 2. Levels and Experience

#### Level Variables

```javascript
BaseLevel    // Base level (1-99 or 150+)
JobLevel     // Job level (1-50 or 70)
BaseExp      // Current base exp
JobExp       // Current job exp
NextBaseExp  // Exp needed for next base level
NextJobExp   // Exp needed for next job level
```

**Examples:**

```javascript
// Check level requirement
if (BaseLevel < 50) {
	mes "You need to be level 50+!";
	mes "Your level: " + BaseLevel;
	close;
}

// Show exp progress
.@percent_base = (BaseExp * 100) / NextBaseExp;
.@percent_job = (JobExp * 100) / NextJobExp;

mes "Base Progress: " + .@percent_base + "%";
mes "Job Progress: " + .@percent_job + "%";

// Give exp as reward
if (BaseLevel < 99) {
	getexp 1000000, 0;  // 1M base exp
	mes "You gained 1M exp!";
}
```

---

### 3. Player Resources

#### Zeny (Money)

```javascript
Zeny  // Amount of Zeny

// Check and charge
.@cost = 5000;
if (Zeny < .@cost) {
	mes "You need " + .@cost + "z!";
	mes "You have: " + Zeny + "z";
	close;
}

Zeny -= .@cost;
mes "Payment of " + .@cost + "z received!";
mes "Current balance: " + Zeny + "z";

// Give Zeny as reward
Zeny += 10000;
mes "You received 10,000 Zeny!";
```

#### Weight (Inventory Weight)

```javascript
Weight      // Current weight
MaxWeight   // Maximum weight

// Check capacity
.@percent_weight = (Weight * 100) / MaxWeight;

if (.@percent_weight >= 90) {
	mes "^FF0000Inventory almost full!^000000";
	mes "Weight: " + Weight + "/" + MaxWeight;
	mes "(" + .@percent_weight + "%)";
	close;
}

// Warn if heavy
if (Weight > (MaxWeight * 50 / 100)) {
	mes "^FFD700Warning:^000000 You have 50%+ weight!";
}
```

---

### 4. Combat Status

#### HP and SP

```javascript
Hp        // Current HP
MaxHp     // Maximum HP
Sp        // Current SP
MaxSp     // Maximum SP

// Check critical HP
.@hp_percent = (Hp * 100) / MaxHp;

if (.@hp_percent < 30) {
	mes "^FF0000Critical HP!^000000";
	mes "HP: " + Hp + "/" + MaxHp;
	
	mes "Want emergency healing?";
	if (select("Yes:No") == 1) {
		percentheal 100, 100;
		mes "^00FF00HP/SP restored!^000000";
	}
}

// Heal only if needed
if (Hp < MaxHp || Sp < MaxSp) {
	percentheal 100, 100;
	mes "Healed!";
} else {
	mes "You already have full HP/SP!";
}
```

---

### 5. Class and Job

#### Class

```javascript
Class  // Current class ID

// Class constants
Job_Novice
Job_Swordman, Job_Mage, Job_Archer,
Job_Acolyte, Job_Merchant, Job_Thief

Job_Knight, Job_Priest, Job_Wizard,
Job_Blacksmith, Job_Hunter, Job_Assassin

// Examples:
mes "Your class: " + jobname(Class);

// Restrict by class
if (Class == Job_Novice) {
	mes "For beginners only!";
} else {
	mes "You already have advanced class.";
	close;
}

// Check if Alchemist
if (Class == Job_Alchemist || Class == Job_Creator) {
	mes "Welcome, Alchemist!";
	// Give special item
} else {
	mes "Only Alchemists can use!";
	close;
}

// List allowed classes
if (Class != Job_Priest && Class != Job_High_Priest) {
	mes "Priests only!";
	close;
}
```

#### `jobname(class)`

```javascript
jobname(Class)           // Current class name
jobname(Job_Knight)      // "Knight"
jobname(Job_Priest)      // "Priest"

mes "You are a " + jobname(Class) + "!";
```

---

### 6. Attributes (Stats)

#### `readparam(type)`

```javascript
readparam(bStr)     // Strength
readparam(bAgi)     // Agility
readparam(bVit)     // Vitality
readparam(bInt)     // Intelligence
readparam(bDex)     // Dexterity
readparam(bLuk)     // Luck

// Example:
.@str = readparam(bStr);
.@int = readparam(bInt);

mes "Your Attributes:";
mes "STR: " + .@str;
mes "INT: " + .@int;

// Stat requirement
if (readparam(bStr) < 50) {
	mes "You need 50 STR!";
	mes "Your STR: " + readparam(bStr);
	close;
}

// Check build
if (readparam(bStr) > readparam(bInt)) {
	mes "You're strength-focused!";
} else {
	mes "You're magic-focused!";
}
```

**All parameters:**

```javascript
bStr, bAgi, bVit, bInt, bDex, bLuk  // Stats
bAtk, bMatk                          // Attack
bDef, bMdef                          // Defense
bHit, bFlee, bCritical              // Accuracy/Evasion
bAspd                                // Attack speed
```

---

### 7. Social and Guild

#### Guild

```javascript
// Check if has guild
if (getcharid(2) == 0) {
	mes "You're not in a guild!";
	close;
}

// Guild name
.@guild_id = getcharid(2);
.@guild_name$ = getguildname(.@guild_id);
mes "Guild: " + .@guild_name$;

// Guild information
getguildinfo(0, .@guild_id)  // Guild level
getguildinfo(1, .@guild_id)  // Guild exp
getguildinfo(2, .@guild_id)  // Number of members
getguildinfo(3, .@guild_id)  // Skill points

mes "Guild Level: " + getguildinfo(0, getcharid(2));
mes "Members: " + getguildinfo(2, getcharid(2));
```

#### Party

```javascript
// Check if has party
if (getcharid(1) == 0) {
	mes "You're not in a party!";
	close;
}

mes "Party: " + strcharinfo(1);

// Count online members
.@party_id = getcharid(1);
.@count = getpartymember(.@party_id, 2);  // 2 = online
mes "Online members: " + .@count;
```

---

### 8. Location and Maps

#### Current Map

```javascript
// Map name
.@map$ = strcharinfo(3);
mes "You are in: " + .@map$;

// Check specific map
if (strcharinfo(3) == "prontera") {
	mes "Welcome to Prontera!";
}

// Block in certain maps
if (strcharinfo(3) == "pvp_y_1-1") {
	mes "Not available in PvP!";
	close;
}
```

---

## 📊 Complete Example: Analysis NPC

```javascript
//═══════════════════════════════════════════════════════════
// CHARACTER ANALYZER
//═══════════════════════════════════════════════════════════

prontera,160,180,4	script	Analyzer	4_M_SAGE_C	{
	
	mes "[Analyzer]";
	mes "Hello, ^0000FF" + strcharinfo(0) + "^000000!";
	mes "I'll analyze your character.";
	next;
	
	// ═══ BASIC ═══
	mes "[Analyzer]";
	mes "^FF0000═══ Basic Information ═══^000000";
	mes " ";
	mes "^FFD700Name:^000000 " + strcharinfo(0);
	mes "^FFD700Class:^000000 " + jobname(Class);
	mes "^FFD700Level:^000000 " + BaseLevel + "/" + JobLevel;
	mes "^FFD700ID:^000000 " + getcharid(0);
	next;
	
	// ═══ COMBAT ═══
	mes "[Analyzer]";
	mes "^00FF00═══ Combat Status ═══^000000";
	mes " ";
	
	.@hp_percent = (Hp * 100) / MaxHp;
	.@sp_percent = (Sp * 100) / MaxSp;
	
	mes "^FFD700HP:^000000 " + Hp + "/" + MaxHp;
	mes "      (" + .@hp_percent + "%)";
	mes "^FFD700SP:^000000 " + Sp + "/" + MaxSp;
	mes "      (" + .@sp_percent + "%)";
	next;
	
	// ═══ STATS ═══
	mes "[Analyzer]";
	mes "^0000FF═══ Attributes ═══^000000";
	mes " ";
	mes "^FFD700STR:^000000 " + readparam(bStr);
	mes "^FFD700AGI:^000000 " + readparam(bAgi);
	mes "^FFD700VIT:^000000 " + readparam(bVit);
	mes "^FFD700INT:^000000 " + readparam(bInt);
	mes "^FFD700DEX:^000000 " + readparam(bDex);
	mes "^FFD700LUK:^000000 " + readparam(bLuk);
	next;
	
	// ═══ RESOURCES ═══
	mes "[Analyzer]";
	mes "^FFD700═══ Resources ═══^000000";
	mes " ";
	mes "^FFD700Zeny:^000000 " + Zeny + "z";
	
	.@weight_percent = (Weight * 100) / MaxWeight;
	mes "^FFD700Weight:^000000 " + Weight + "/" + MaxWeight;
	mes "           (" + .@weight_percent + "%)";
	next;
	
	// ═══ SOCIAL ═══
	mes "[Analyzer]";
	mes "^FF00FF═══ Social Information ═══^000000";
	mes " ";
	
	// Party
	if (getcharid(1) > 0) {
		mes "^FFD700Party:^000000 " + strcharinfo(1);
	} else {
		mes "^FFD700Party:^000000 ^777777None^000000";
	}
	
	// Guild
	if (getcharid(2) > 0) {
		.@guild$ = getguildname(getcharid(2));
		mes "^FFD700Guild:^000000 " + .@guild$;
		mes "^FFD700Guild Lv:^000000 " + getguildinfo(0, getcharid(2));
	} else {
		mes "^FFD700Guild:^000000 ^777777None^000000";
	}
	next;
	
	// ═══ LOCATION ═══
	mes "[Analyzer]";
	mes "^00FFFF═══ Location ═══^000000";
	mes " ";
	mes "^FFD700Map:^000000 " + strcharinfo(3);
	next;
	
	// ═══ ANALYSIS ═══
	mes "[Analyzer]";
	mes "^FFD700═══ Quick Analysis ═══^000000";
	mes " ";
	
	// Build analysis
	if (readparam(bStr) > 50) {
		mes "• ^FF0000STR^000000-focused build";
	}
	if (readparam(bInt) > 50) {
		mes "• ^0000FFINT^000000-focused build";
	}
	if (readparam(bAgi) > 50) {
		mes "• ^00FF00AGI^000000-focused build";
	}
	
	// Weight status
	if (.@weight_percent > 70) {
		mes "• ^FF0000Heavy inventory!^000000";
	}
	
	// Low HP
	if (.@hp_percent < 50) {
		mes "• ^FF0000Low HP! Healing recommended.^000000";
	}
	
	close;
}
```

---

## 📚 Lesson Summary

You learned:

✅ **strcharinfo()** - Name, party, guild, map  
✅ **getcharid()** - Char, party, guild IDs  
✅ **BaseLevel, JobLevel** - Levels  
✅ **Zeny, Weight** - Resources  
✅ **Hp, Sp, MaxHp, MaxSp** - Combat  
✅ **Class, jobname()** - Class  
✅ **readparam()** - Stats (STR, AGI...)  
✅ **Guild functions** - Guild info  

### When to Use Each One?

```
strcharinfo(0)  → Personalize dialog
BaseLevel       → Level requirements
Zeny            → Charge/pay
Class           → Restrict by class
readparam()     → Check stats
Hp/MaxHp        → Check status
getcharid(2)    → Check guild
```

---

## 🔗 Next Steps

**Next Lesson:** Debug and Best Practices

You'll learn:
- Professional debugging techniques
- debugmes vs dispbottom
- How to track bugs
- Code best practices
- Effective comments
- Code organization

**Prepare for:** Writing professional code!

---

**[→ Next Lesson: Debug and Best Practices](lesson-11-debug.md)**

[← Previous Lesson](lesson-09-variables.md) | [Back to Module](README.md)

