# Lesson 03: File Structure and Script Loading

## 🎯 Lesson Objective

Master rAthena's internal organization and understand how scripts are loaded, enabling professional and organized work.

**Estimated duration:** 1h 30min  
**Level:** Beginner  
**Type:** Theoretical/Practical

---

## 📖 Why Does This Matter?

Imagine you arrived at a giant library without knowing where the books are. You might find what you need... eventually. But if you understand the organization system (fiction in A, history in B, etc.), **you navigate 10x faster**.

rAthena has **hundreds of files**. Understanding the structure is the difference between:
- ❌ "Where the heck do I put my script??"
- ✅ "Ah, custom scripts go in `npc/custom/`, register in `scripts_custom.conf`!"

### Real World Analogy

Think of rAthena as a **city**:

```
🏢 conf/ = City Hall (regulations and laws)
📚 db/ = Library (reference information)
🏘️ npc/ = Residential neighborhoods (where NPCs live)
💾 sql-files/ = Registry Office (permanent records)
🏗️ src/ = City foundation (base structure)
```

You don't build houses (scripts) in city hall! Go to the right neighborhood (`npc/custom/`).

---

## 💡 Complete Directory Structure

### Overview

```
rathena/
├── conf/           📋 Configurations
├── db/             📚 Databases
├── npc/            🎭 Scripts (OUR FOCUS!)
├── sql-files/      💾 SQL structures
├── src/            ⚙️ C++ code
├── tools/          🔧 Auxiliary tools
└── 3rdparty/       📦 External libraries
```

### conf/ - Server Configurations

```
conf/
├── import/                    ← YOUR customizations!
│   ├── inter_conf.txt        ← MySQL connection
│   ├── char_conf.txt         ← Char Server config
│   └── map_conf.txt          ← Map Server config
│
├── battle/                    ← Combat rules
│   ├── battle.conf           ← Damage, HP, SP
│   ├── skill.conf            ← Skills
│   ├── items.conf            ← Items
│   └── ... (40+ files!)
│
├── login_athena.conf          ← Login Server
├── char_athena.conf           ← Char Server
└── map_athena.conf            ← Map Server
```

**GOLDEN RULE:**

```
❌ NEVER edit files in conf/ root
✅ ALWAYS edit in conf/import/

WHY?
- Makes updating rAthena easier (git pull)
- Your changes won't be overwritten
- import/ has priority over default configs
```

**How it works:**

```
1. Server reads battle/battle.conf
   base_exp_rate: 100

2. Then reads import/battle_conf.txt
   base_exp_rate: 1000

3. Final result: 1000 (import wins!)
```

### db/ - Databases

```
db/
├── import/              ← Your custom items/mobs
│   ├── item_db.yml
│   └── mob_db.yml
│
├── item_db.yml          ← 10,000+ items
├── item_db2.yml         ← Additional items
├── mob_db.yml           ← All monsters
├── skill_db.yml         ← All skills
├── quest_db.yml         ← Quest log
└── ... (100+ files)
```

**Format:** YAML (easy to read)

```yaml
# Item example
- Id: 501
  AegisName: Red_Potion
  Name: Red Potion
  Type: Healing
  Buy: 50
  Weight: 70
  Script: |
    itemheal rand(45,65),0;
```

### npc/ - Scripts (⭐ OUR TERRITORY)

```
npc/
├── scripts_main.conf          ← Loads official scripts
├── scripts_custom.conf        ← LOADS YOUR SCRIPTS!
│
├── custom/                    ← YOUR NPCs HERE!
│   ├── healer.txt
│   ├── warper.txt
│   └── events/
│
├── pre-re/                    ← Pre-Renewal scripts
│   ├── cities/
│   ├── quests/
│   └── merchants/
│
├── re/                        ← Renewal scripts
│   └── (same structure)
│
├── warps/                     ← Portals between maps
├── merchants/                 ← Shops
├── quests/                    ← Official quests
├── events/                    ← Events
├── guild/                     ← WoE, Guilds
└── ... (20+ categories)
```

**Recommended structure for custom/:**

```
npc/custom/
├── npcs/
│   ├── healer.txt
│   ├── warper.txt
│   └── buffer.txt
├── quests/
│   ├── beginner_quest.txt
│   └── advanced_quest.txt
├── events/
│   ├── auto_pvp.txt
│   └── boss_spawn.txt
└── systems/
    ├── points_system.txt
    └── ranking.txt
```

### sql-files/ - SQL Structures

```
sql-files/
├── main.sql              ← Main tables
├── logs.sql              ← Log tables
├── item_db.sql           ← Items (alternative to YAML)
├── mob_db.sql            ← Mobs (alternative to YAML)
└── upgrades/             ← Schema updates
```

### src/ - C++ Source Code

```
src/
├── char/                 ← Char Server
├── login/                ← Login Server
├── map/                  ← Map Server
│   ├── script.cpp        ← Script engine!
│   ├── npc.cpp           ← NPC system
│   └── ...
├── common/               ← Shared code
└── ...
```

**You rarely touch this**, but good to know it exists!

---

## 🔄 How Scripts Are Loaded

### Loading Flow

```
1. Map Server starts
        ↓
2. Reads map_athena.conf
        ↓
3. map_athena.conf says:
   "import: conf/import/map_conf.txt"
        ↓
4. map_conf.txt says:
   "import: npc/scripts_main.conf"
   "import: npc/scripts_custom.conf"
        ↓
5. scripts_main.conf lists:
   npc: npc/warps/cities/prontera.txt
   npc: npc/merchants/prontera.txt
   ... (hundreds of files)
        ↓
6. scripts_custom.conf lists:
   npc: npc/custom/healer.txt
   npc: npc/custom/warper.txt
   ... (YOUR files!)
        ↓
7. Map Server loads each .txt file
        ↓
8. Scripts compiled and active!
```

### scripts_custom.conf File

**Location:** `npc/scripts_custom.conf`

```javascript
// ════════════════════════════════════════
// CUSTOM SCRIPTS
// ════════════════════════════════════════

// Basic NPCs
npc: npc/custom/healer.txt
npc: npc/custom/warper.txt
npc: npc/custom/buffer.txt

// Quests
npc: npc/custom/quests/beginner_quest.txt
npc: npc/custom/quests/advanced_quest.txt

// Events
npc: npc/custom/events/auto_pvp.txt
npc: npc/custom/events/boss_spawn.txt

// Systems
npc: npc/custom/systems/points_system.txt
npc: npc/custom/systems/ranking.txt
```

**Syntax:**

```
npc: path/to/file.txt

CORRECT:
npc: npc/custom/test.txt

WRONG:
npc npc/custom/test.txt        (missing :)
npc: custom/test.txt            (missing npc/)
npc: npc\custom\test.txt        (use /, not \)
```

### Reload Scripts

**During development**, you'll modify scripts frequently:

```
METHOD 1: In-game command
@reloadscript

METHOD 2: Restart Map Server
Close and open map-server.exe

METHOD 3: Reload specific file
@reloadnpc npc/custom/test.txt
```

**Comparison:**

```
@reloadscript:
✓ Fast (few seconds)
✓ Players don't disconnect
✗ May have bugs in complex scripts
✗ Global variables reset

Restart Map Server:
✓ 100% clean
✓ No reload bugs
✗ Players disconnect
✗ Slower (~30 seconds)
```

**For development:** Use `@reloadscript`  
**For production:** Restart the server

---

## 📝 Creating Your First Organized Script

### Step 1: Create Folder Structure

```bash
# Navigate to rathena/npc/
cd C:/rathena/npc

# Create your structure
mkdir custom/my_npcs
mkdir custom/my_npcs/cities
mkdir custom/my_npcs/quests
mkdir custom/my_npcs/events
```

### Step 2: Create an NPC

**File:** `npc/custom/my_npcs/cities/prontera_guide.txt`

```javascript
//═══════════════════════════════════════════════════════════
// PRONTERA GUIDE
//═══════════════════════════════════════════════════════════
// Description: NPC that provides information about Prontera
// Author: Your Name
// Version: 1.0
// Last update: 12/28/2025
//═══════════════════════════════════════════════════════════

prontera,150,180,4	script	Prontera Guide	4_F_KAFRA1	{
	mes "[Guide]";
	mes "Welcome to ^0000FFProntera^000000,";
	mes "the capital of Rune-Midgard!";
	next;
	
	mes "[Guide]";
	mes "Can I help you with something?";
	next;
	
	switch(select("Where is the bank?:Where is the weapon shop?:Nothing, thanks")) {
		case 1:
			mes "[Guide]";
			mes "The bank is to the north,";
			mes "near the castle!";
			viewpoint 1, 132, 217, 1, 0x0000FF;
			break;
		case 2:
			mes "[Guide]";
			mes "The weapon shop is to the east,";
			mes "in the market!";
			viewpoint 1, 175, 185, 2, 0xFF0000;
			break;
		case 3:
			mes "[Guide]";
			mes "Good luck on your adventures!";
			break;
	}
	
	close;
}
```

**Header anatomy:**

```javascript
//═══════════════════════════════════════════════════════════
// SCRIPT TITLE
//═══════════════════════════════════════════════════════════
// Description: What this script does
// Author: Who created it
// Version: Version number (1.0, 1.1, 2.0...)
// Last update: Date
//═══════════════════════════════════════════════════════════
```

**Why make headers?**

```
✓ You remember what the script does (after 6 months!)
✓ Others understand quickly
✓ Professionalism
✓ Makes maintenance easier
```

### Step 3: Register in scripts_custom.conf

**Edit:** `npc/scripts_custom.conf`

```javascript
// ════════════════════════════════════════
// MY NPCs
// ════════════════════════════════════════

// City guides
npc: npc/custom/my_npcs/cities/prontera_guide.txt
```

### Step 4: Test

```
1. In game, type: @reloadscript
2. Go to Prontera (150, 180)
3. Click the NPC
4. Test all options
```

---

## 🗂️ Organization Best Practices

### 1. File Structure

```
✓ GOOD:
npc/custom/
├── cities/
│   ├── prontera_guide.txt
│   ├── geffen_guide.txt
│   └── payon_guide.txt
├── warpers/
│   ├── warper_cities.txt
│   └── warper_dungeons.txt
└── healers/
    ├── healer_free.txt
    └── healer_premium.txt

✗ BAD:
npc/custom/
├── script1.txt
├── script2.txt
├── test.txt
├── new_npc.txt
└── asdfgh.txt
```

### 2. File Naming

```
✓ GOOD:
beginner_quest_1.txt
city_warper.txt
prontera_healer.txt
auto_pvp_event.txt

✗ BAD:
q1.txt
warp.txt
heal.txt
pvp.txt
```

**Recommended pattern:**

```
<type>_<name>_<variant>.txt

Examples:
npc_guide_prontera.txt
quest_novice_tutorial.txt
event_halloween_2025.txt
system_points_ranking.txt
```

### 3. Code Comments

```javascript
// ✓ GOOD: Descriptive comments
.@cost = 500;  // Healing cost in Zeny
.@delay = 300;  // 5 minute delay (300 seconds)

// ✗ BAD: No comments or obvious ones
.@cost = 500;
.@delay = 300;  // set delay
```

### 4. Versioning

Use Git to control versions:

```bash
# Initialize repository
git init

# Add files
git add npc/custom/

# Commit
git commit -m "Added Prontera Guide v1.0"

# View history
git log
```

---

## 📚 Lesson Summary

You learned:

✅ **Directory structure** of rAthena  
✅ **conf/import/** for customizations  
✅ **npc/custom/** for your scripts  
✅ **How scripts are loaded** (scripts_custom.conf)  
✅ **Reload scripts** with @reloadscript  
✅ **Professional organization** of files  
✅ **Best practices** for naming and comments  
✅ **Informative headers** in scripts  

### Comprehension Checklist

- [ ] Do I know where server configurations are?
- [ ] Do I understand the difference between conf/ and conf/import/?
- [ ] Do I know where to create my scripts?
- [ ] Can I register a script in scripts_custom.conf?
- [ ] Do I know how to reload scripts without restarting the server?

If you answered YES to all → **Next lesson!** 🎉

---

## 🔗 Next Steps

**Next Lesson:** Development Tools and Debugging

You'll learn:
- Code editors (VS Code, Notepad++)
- Useful extensions
- Script debugging
- Map-server console
- Auxiliary tools

**Prepare for:** Install editor and configure dev environment

---

**[→ Next Lesson: Development Tools](lesson-04-tools.md)**

[← Previous Lesson](lesson-02-installation.md) | [Back to Module](README.md)

