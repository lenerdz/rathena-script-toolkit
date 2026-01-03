# Module 10: Instances and Dungeons

## 📚 Overview

Master rAthena's instance system, creating private dungeons, party systems, time management and exclusive rewards.

**Total Duration:** ~35 hours  
**Level:** Advanced  
**Lessons:** 20

---

## 🎯 What You Will Learn

### Fundamentals (Lessons 1-7)
- Instance concept
- Create basic instances
- Manage party instances
- Solo instances
- Instance variables
- Timers and limitations
- Entry cooldown

### Systems (Lessons 8-14)
- Checkpoints and save points
- Wave/mob system
- Boss spawn in instances
- Progressive rewards
- Clear time ranking
- Instance difficulty scaling
- Multi-floor dungeons

### Projects (Lessons 15-20)
- PROJECT: Complete Solo Dungeon
- PROJECT: Party Dungeon
- PROJECT: Guild Instance
- PROJECT: Raid Boss Instance
- PROJECT: Tower Challenge
- PROJECT FINAL: Instance Manager System

---

## 📖 Lesson Structure

### Block 1: Fundamentals (Lessons 1-7)

**Lesson 01:** [Introduction to Instances](lesson-01-introducao-instancias.md)
- What are instances
- Why use instances
- Difference between normal maps and instances
- Practical use cases

**Lesson 02:** [Create First Instance](lesson-02-primeira-instancia.md)
- instance_create
- instance_enter
- instance_destroy
- Basic structure

**Lesson 03:** [Party Instances](lesson-03-party-instances.md)
- Group instances
- instance_check_party
- Access control
- Synchronization

**Lesson 04:** [Solo Instances](lesson-04-solo-instances.md)
- Individual instances
- Personal progression
- Save points
- Re-entry

**Lesson 05:** [Instance Variables](lesson-05-instance-variables.md)
- getinstancevar
- setinstancevar
- Variable scope
- Persistence

**Lesson 06:** [Timers and Limitations](lesson-06-timers-limitacoes.md)
- Time limit
- Entry cooldown
- Daily/weekly limit
- Time warnings

**Lesson 07:** [Instance NPCs and Maps](lesson-07-instance-npcs.md)
- instance_npcname
- instance_mapname
- NPCs inside instances
- Communication between instances

### Block 2: Systems (Lessons 8-14)

**Lesson 08:** [Checkpoints and Progress](lesson-08-checkpoints.md)
- Checkpoint system
- Save progress
- Respawn points
- Continue system

**Lesson 09:** [Wave System](lesson-09-sistema-waves.md)
- Monster waves
- Difficulty progression
- Rewards per wave
- Boss waves

**Lesson 10:** [Dynamic Boss Spawn](lesson-10-boss-spawn.md)
- Progress-based spawn
- Boss phases
- Minions
- Special mechanics

**Lesson 11:** [Progressive Rewards](lesson-11-recompensas.md)
- Loot system
- Objective rewards
- Time bonus
- Rare drops

**Lesson 12:** [Ranking and Clear Time](lesson-12-ranking.md)
- Ranking system
- Best times
- Leaderboards
- Titles and achievements

**Lesson 13:** [Difficulty Scaling](lesson-13-difficulty-scaling.md)
- Difficulty by party size
- Modes (Normal/Hard/Hell)
- HP/Damage scaling
- Difficulty rewards

**Lesson 14:** [Multi-Floor Dungeons](lesson-14-multi-floor.md)
- Multi-floor dungeons
- Vertical progression
- Portals between floors
- Save between floors

### Block 3: Projects (Lessons 15-20)

**Lesson 15:** [PROJECT: Solo Dungeon](lesson-15-projeto-solo-dungeon.md)
- Complete dungeon for one player
- Linear progression
- Final boss
- Reward system

**Lesson 16:** [PROJECT: Party Dungeon](lesson-16-projeto-party-dungeon.md)
- Dungeon for group (3-12 players)
- Cooperative mechanics
- Roles (Tank/DPS/Support)
- Loot distribution

**Lesson 17:** [PROJECT: Guild Instance](lesson-17-projeto-guild-instance.md)
- Instance for entire guild
- Guild vs Mobs
- Territory control
- Guild rewards

**Lesson 18:** [PROJECT: Raid Boss](lesson-18-projeto-raid-boss.md)
- Epic boss raid
- Complex mechanics
- Multiple phases
- Exclusive rewards

**Lesson 19:** [PROJECT: Tower Challenge](lesson-19-projeto-tower.md)
- Tower with 100 floors
- Increasing difficulty
- Checkpoints every 10 floors
- Global leaderboard

**Lesson 20:** [FINAL PROJECT: Instance Manager](lesson-20-projeto-final.md)
- Complete management system
- Unified interface
- Admin tools
- Statistics dashboard

---

## 🎯 Learning Objectives

By the end of this module, you will be able to:

✅ Create basic and advanced instances  
✅ Manage party and solo instances  
✅ Implement timers and cooldowns  
✅ Create checkpoint systems  
✅ Develop multi-floor dungeons  
✅ Implement difficulty scaling  
✅ Create ranking systems  
✅ Design balanced rewards  
✅ Manage multiple simultaneous instances  
✅ Create complete high-quality projects  

---

## 💡 Required Resources

### Prior Knowledge:
- Modules 1-9 complete
- Familiarity with NPCs and events
- Knowledge of monster spawning
- Experience with quest systems

### Main Commands:
- instance_create
- instance_enter
- instance_destroy
- instance_check_party
- getinstancevar / setinstancevar
- instance_npcname
- instance_mapname
- instance_id
- instance_warpall
- instance_announce

---

## 🔥 Featured Projects

1. **Solo Dungeon** - Complete dungeon with boss and loot
2. **Party Dungeon** - Cooperative mechanics
3. **Guild Instance** - Guild content
4. **Raid Boss** - Epic boss with phases
5. **Tower Challenge** - Progressive infinite tower
6. **Instance Manager** - Complete management system

---

## 📊 Module Metrics

- **Lessons:** 20
- **Practical Projects:** 6
- **Lines of Code:** ~15,000+
- **Estimated Time:** 35-40 hours
- **Difficulty:** ⭐⭐⭐⭐⭐

---

## 🚀 How to Study

1. **Follow the order**: Lessons are progressive
2. **Practice a lot**: Test each example
3. **Customize**: Adapt for your server
4. **Experiment**: Create project variations
5. **Document**: Note discoveries and tips

---

## 📚 Additional Resources

- [rAthena Wiki - Instances](https://github.com/rathena/rathena/wiki/Instance)
- [Sample Scripts](../../npc/)
- [Script Commands Reference](../../script_commands.txt)
- Previous modules (1-9)

---

**Start now:** [Lesson 01 - Introduction to Instances →](lesson-01-introducao-instancias.md)

[← Back to General Index](../README.md)
