# Complete rAthena Scripting Course - Version 2.0

## Welcome to the Practical and Project-Focused Course!

This is a **completely reorganized** scripting course for rAthena, focused on **learning through practical projects**. Instead of hundreds of theoretical lessons, you'll have about **190 dense lessons** where you'll learn by building real and functional systems.

---

## About This Version

### What has changed?
- **-35% fewer lessons**: From 293 to ~190 more substantial lessons
- **+300% practical focus**: Each lesson teaches commands through real projects
- **Better progression**: 10 well-structured modules from basic to advanced
- **Based on real usage**: Content focused on the most used commands in real NPCs

### Methodology
Each lesson follows the format:
1. **Context & Objective**: Real problem to solve
2. **Necessary Commands**: Tools you'll use
3. **Guided Development**: Step-by-step construction
4. **Complete Code**: Commented functional script
5. **Extension Challenges**: Ideas to practice more
6. **Troubleshooting**: Common errors and solutions

---

## Course Structure

### Distribution by Level
- **40% Basic** (Modules 1-4): 65 lessons
- **35% Intermediate** (Modules 5-7): 62 lessons  
- **25% Advanced** (Modules 8-10): 63 lessons

### Estimated Time
- **Beginner**: 8-12 months (consistent study)
- **With programming experience**: 4-6 months
- **Intensive focus**: 2-3 months (full dedication)

---

## The 10 Modules

### 📘 Basic Level

#### [Module 1: Fundamentals & First NPC](module-01-fundamentals/)
**12 lessons** | **Duration**: 3-4 weeks

Learn the essential concepts of rAthena and create your first functional NPCs.

**Main projects:**
- Simple dialog NPC
- Counter NPC with persistence
- **Final Project**: Complete custom Healer

**Key commands**: `mes`, `close`, `next`, `set`, `if`, `percentheal`, `sc_start`

---

#### [Module 2: Dialogs & Interaction](module-02-dialogs/)
**15 lessons** | **Duration**: 4-5 weeks

Master rAthena's dialog system and create user-friendly interfaces for your players.

**Main projects:**
- Informative NPC with formatted text
- Multi-level menu system
- Interactive quiz NPC
- **Final Project**: Complete service NPC (Buffer/Healer/Storage/Stylist)

**Key commands**: `mes`, `next`, `close`, `select`, `menu`, `input`, `emotion`, `specialeffect`

---

#### [Module 3: Logic & Control Flow](module-03-logic/)
**18 lessons** | **Duration**: 5-6 weeks

Learn control structures and functional programming applied to real scripts.

**Main projects:**
- Access system with multiple validations
- Monster waves generator
- Utility functions library
- **Final Project**: Gamified quiz system with ranking

**Key commands**: `if`, `else`, `switch`, `for`, `while`, `callfunc`, `callsub`, `getarg`, `return`

---

#### [Module 4: Item System & Inventory](module-04-items/)
**20 lessons** | **Duration**: 6-7 weeks

Manipulate items, inventory, equipment and create complex economy systems.

**Main projects:**
- Item exchange system
- Equipment analyzer NPC
- Custom refinement system
- **Final Project**: Complete crafting system

**Key commands**: `getitem`, `delitem`, `countitem`, `checkweight`, `getinventorylist`, `getequip*`, `successrefitem`

---

### 📗 Intermediate Level

#### [Module 5: Quests & Progression](module-05-quests/)
**22 lessons** | **Duration**: 7-8 weeks

Create engaging quest systems with progression and rewards.

**Main projects:**
- Collection quest + hunting quest
- Questline with multiple stages
- Daily quests system
- **Final Project**: Epic questline with 5+ interconnected quests

**Key commands**: `setquest`, `completequest`, `erasequest`, `checkquest`, `questinfo`, `changequest`

---

#### [Module 6: Events & Automation](module-06-events/)
**20 lessons** | **Duration**: 6-7 weeks

Automate your server with scheduled events and reactive systems.

**Main projects:**
- Login rewards system
- Automatic event with schedule
- Global notifications system
- **Final Project**: Complete automatic event with bosses and ranking

**Key commands**: `OnInit`, `OnPCLoginEvent`, `OnClock`, `OnTimer*`, `addtimer`, `initnpctimer`, `announce`, `doevent`

---

#### [Module 7: Monsters & Combat](module-07-monsters/)
**20 lessons** | **Duration**: 6-7 weeks

Control spawns, program bosses and create unique combat mechanics.

**Main projects:**
- Spawn system by player density
- Wave defense system
- Boss with multiple phases
- **Final Project**: Complex boss raid

**Key commands**: `monster`, `killmonster`, `mobcount`, `agilement`, `unitwalk`, `unitattack`, `clone`, `getmobdata`

---

### 📙 Advanced Level

#### [Module 8: Maps & Navigation](module-08-navigation/)
**18 lessons** | **Duration**: 5-6 weeks

Create transport systems and configure maps with special rules.

**Main projects:**
- Simple transport system
- Custom map with special rules
- **Final Project**: Complete warper system (official style)

**Key commands**: `warp`, `areawarp`, `warpparty`, `warpguild`, `setmapflag`, `getmapxy`, `getmapusers`, `savepoint`

---

#### [Module 9: Instances & Dungeons](module-09-instances/)
**20 lessons** | **Duration**: 6-7 weeks

Create private instanced dungeons for parties with progression and bosses.

**Main projects:**
- Simple single-room instance
- 3-room dungeon
- **Final Project**: Complete instanced dungeon (official style)

**Key commands**: `instance_create`, `instance_enter`, `instance_announce`, `instance_warpall`, `instance_mapname`, `has_instance`

---

#### [Module 10: Advanced Systems & SQL](module-10-advanced-systems/)
**25 lessons** | **Duration**: 8-10 weeks

Master guild system, battlegrounds, SQL scripting and integration of complex systems.

**Main projects:**
- Automatic WoE system
- Battleground CTF
- Persistent ranking system with SQL
- **Final Project**: Complete large-scale system (GvG/Tournament/Economy)

**Key commands**: `guild*`, `bg_*`, `query_sql`, `atcommand`, `setd/getd`, `addrid`

---

## Comparative Statistics

| Aspect | Version 1.0 | Version 2.0 | Improvement |
|---------|------------|------------|----------|
| **Modules** | 14 | 10 | -29% (more focused) |
| **Lessons** | 293 | ~190 | -35% (denser) |
| **Theory vs Practice** | 80/20 | 20/80 | +300% practice |
| **Main Projects** | 14 | 30+ | +114% |
| **Code per Lesson** | 20-50 lines | 50-200 lines | +150% |

---

## Learning Roadmap

### For Total Beginners
```
Month 1-2:  Module 1 (Fundamentals)
Month 2-3:  Module 2 (Dialogs)
Month 3-4:  Module 3 (Logic)
Month 4-6:  Module 4 (Items)
Month 6-8:  Module 5 (Quests)
Month 8-10: Module 6 (Events)
Month 10-12: Module 7 (Monsters)
```

Modules 8-10 according to interest and need.

### For Developers
```
Week 1-2:   Modules 1-2 (quick review)
Week 3-4:   Modules 3-4 (logic and items)
Week 5-8:   Modules 5-7 (quests, events, monsters)
Week 9-16:  Modules 8-10 (advanced systems)
```

### For Experienced Scripters
Go directly to the modules you need:
- **Update knowledge**: Modules 5-7
- **Complex systems**: Modules 8-10
- **Quick reference**: Final projects of each module

---

## Prerequisites

### Required Knowledge
- **None** for Modules 1-2 (we start from scratch)
- **Basic logic** useful from Module 3 onwards
- **Programming** helps in Modules 8-10

### Required Tools
1. **rAthena Server** (latest version)
   - Windows: https://github.com/rathena/rathena
   - Linux: source compilation

2. **Text Editor**
   - Recommended: Visual Studio Code
   - Alternatives: Notepad++, Sublime Text

3. **Ragnarok Client**
   - To test your scripts in-game

4. **MySQL/MariaDB** (from Module 10 onwards)
   - For database scripts

---

## How to Use This Course

### 1. Linear Study (Recommended for Beginners)
Follow the modules in order, completing all projects.

### 2. Study by Need (For Experienced)
Go directly to the module that solves your current problem.

### 3. Study by Projects (For Practical Learners)
Do only the final projects of each module.

### Effective Study Template
For each lesson:
1. **Read the context** (5 min)
2. **Study the commands** (10 min)
3. **Follow the guided development** (30-60 min)
4. **Type the complete code** (don't copy/paste!)
5. **Test in-game** (15-30 min)
6. **Do at least 1 extension challenge** (30-60 min)
7. **Document what you learned** (10 min)

**Total per lesson**: 2-4 hours

---

## Additional Resources

### Official Documentation
- **Script Commands**: `doc/script_commands.txt` (in rAthena)
- **rAthena Wiki**: https://github.com/rathena/rathena/wiki
- **Forum**: https://rathena.org/board/

### Community
- **rAthena Discord**: Active community
- **GitHub Issues**: For bugs and technical questions
- **RMS (Ragnarok Mobile Servers)**: Showcase and ideas

### Reference NPCs
During the course, we analyze real NPCs:
- [`npc/custom/healer.txt`](../npc/custom/healer.txt) - Basic example
- [`npc/custom/warper.txt`](../npc/custom/warper.txt) - Intermediate example
- [`npc/sample/instancing.txt`](../npc/sample/instancing.txt) - Advanced example

---

## Course Final Project

After completing the 10 modules, you'll be able to create a **complete themed server** from scratch, including:

- ✅ Custom NPCs of all types
- ✅ Original quest system
- ✅ Scheduled automatic events
- ✅ Unique instanced dungeons
- ✅ Bosses with special mechanics
- ✅ Economy system (crafting, shops)
- ✅ Guild wars and battlegrounds
- ✅ Rankings and achievements
- ✅ SQL integration

---

## Support and Contribution

### Found an Error?
Open an issue describing:
1. Module and lesson
2. What you expected vs what happened
3. Code you tested

### Want to Contribute?
Pull requests are welcome for:
- Bug fixes
- Example improvements
- New challenge projects
- Translations

### Feedback
Your opinion matters! Tell us:
- What worked well
- What was confusing
- What was missing
- Improvement suggestions

---

## License and Credits

### License
This course is **free and open** for educational and personal use.

### Credits
- **rAthena Team**: For the incredible emulation
- **Gravity Corp**: For Ragnarok Online
- **RO Community**: For keeping the game alive for 20+ years

### Original Author
Course created based on rAthena's official documentation and practical experience with hundreds of real scripts.

---

## Start Now!

Ready to start your rAthena scripter journey?

**[👉 Go to Module 1: Fundamentals & First NPC](module-01-fundamentals/)**

Or explore other modules:
- [Module 2: Dialogs](module-02-dialogs/)
- [Module 3: Logic](module-03-logic/)
- [Module 4: Items](module-04-items/)
- [Module 5: Quests](module-05-quests/)
- [Module 6: Events](module-06-events/)
- [Module 7: Monsters](module-07-monsters/)
- [Module 8: Navigation](module-08-navigation/)
- [Module 9: Instances](module-09-instances/)
- [Module 10: Advanced Systems](module-10-advanced-systems/)

---

**Good luck and happy scripting!** 🚀

*Last update: December 2025*
*Version: 2.0 - Complete Reorganization*

