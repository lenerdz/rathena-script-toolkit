# Module 07: Quest System

## Overview

Master the rAthena quest system, from simple quests to complex chains with multiple stages and rewards.

**Total Duration**: 28-32 hours  
**Level**: Intermediate-Advanced  
**Prerequisite**: Modules 1, 2, 3, and 4 complete

---

## Objectives

- Create quests with multiple stages
- Use questinfo and quest log
- Implement quest chains
- Create tracking systems
- Work with quest timers
- Integrate quests with other systems
- Create complex epic quests

---

## Module Structure (22 Lessons)

### Block 1: Quest Fundamentals (Lessons 1-6)
1. [Introduction to Quests](lesson-01-introducao-quests.md) - Basic concepts
2. [Quest Variables](lesson-02-variaveis-quest.md) - Progress storage
3. [Basic Quest Log](lesson-03-quest-log.md) - setquest, completequest
4. [questinfo and Indicators](lesson-04-questinfo.md) - Visual markers
5. [Advanced checkquest](lesson-05-checkquest.md) - Complex checks
6. [First Complete Quest](lesson-06-primeira-quest.md) - Practical project

### Block 2: Multi-Stage Quests (Lessons 7-12)
7. [Quests with Stages](lesson-07-multi-etapas.md) - Linear progression
8. [Branching Quests](lesson-08-ramificadas.md) - Multiple paths
9. [Quest Chains](lesson-09-quest-chains.md) - Quest series
10. [Complex Requirements](lesson-10-requisitos.md) - Advanced conditions
11. [Dynamic Rewards](lesson-11-recompensas.md) - Varied rewards
12. [Project: Quest Chain](lesson-12-projeto-chain.md) - Complete chain

### Block 3: Advanced Systems (Lessons 13-17)
13. [Quest Timers](lesson-13-timers.md) - Time limits
14. [Daily/Weekly Quests](lesson-14-daily-weekly.md) - Repeatable quests
15. [Quest Tracking System](lesson-15-tracking.md) - Progress tracking
16. [Quest Achievements](lesson-16-achievements.md) - Achievements
17. [Quest Database](lesson-17-database.md) - Organization

### Block 4: Integration and Project (Lessons 18-22)
18. [Quests + Events](lesson-18-quests-eventos.md) - Event integration
19. [Quests + Instances](lesson-19-quests-instances.md) - Instance quests
20. [Reputation System](lesson-20-reputacao.md) - Factions and reputation
21. [Quest Editor/Manager](lesson-21-manager.md) - Management tools
22. [Final Project](lesson-22-projeto-final.md) - Complete epic quest

---

## Integrated Project

**"The Saga of Five Kingdoms"** - Epic quest including:
- 5 main quest chains
- 20+ individual quests
- Reputation system with 3 factions
- Progressive rewards
- Multiple endings
- Achievement system
- Daily/Weekly repeatables
- Instance integration

---

## Key Concepts

### Quest Variables
```javascript
#quest_status = 0;  // Not started
#quest_status = 1;  // In progress
#quest_status = 2;  // Complete
```

### Quest Log
```javascript
setquest <quest_id>;           // Add quest
completequest <quest_id>;      // Complete quest
erasequest <quest_id>;         // Remove quest
checkquest(<quest_id>);        // Check status
```

### Quest Info
```javascript
questinfo <quest_id>, <icon>;
questinfo_refresh;
```

---

[→ Start: Lesson 1](lesson-01-introducao-quests.md) | [← Back](../README.md)
