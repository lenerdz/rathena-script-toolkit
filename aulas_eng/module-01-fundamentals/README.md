# Module 1: Fundamentals & First NPC

## Overview

Welcome to the first module of the course! Here you'll learn the essential fundamentals of rAthena and create your first functional NPCs. This module is designed for absolute beginners - we assume no prior knowledge of programming or scripting.

## Module Objectives

Upon completing this module, you will be able to:

- ✅ Set up a rAthena development environment
- ✅ Understand script and file structure
- ✅ Create basic NPCs with dialog
- ✅ Use variables with different scopes
- ✅ Implement simple conditional logic
- ✅ Create a complete functional Healer NPC

## Module Structure

### Block 1: Introduction to rAthena (Lessons 1-4)
Theoretical fundamentals and environment setup.

### Block 2: Basic Syntax and Simple NPCs (Lessons 5-8)
First contact with code, creating basic NPCs.

### Block 3: Essential Variables (Lessons 9-11)
Learning to store and manipulate data.

### Block 4: Final Project (Lesson 12)
Integrate everything into a professional Healer NPC.

## Module Lessons

| # | Title | Duration | Type |
|---|--------|---------|------|
| 01 | [Introduction to rAthena and Ragnarok Online](lesson-01-introduction.md) | 1h 30min | Theoretical |
| 02 | [Environment Installation and Configuration](lesson-02-installation.md) | 2h | Practical |
| 03 | [File Structure and Script Loading](lesson-03-file-structure.md) | 1h 30min | Theoretical/Practical |
| 04 | [Development Tools and Debugging](lesson-04-tools.md) | 1h | Practical |
| 05 | [Anatomy of a Script - Top-Level Syntax](lesson-05-script-anatomy.md) | 2h | Theoretical/Practical |
| 06 | [First NPC - Simple Dialog](lesson-06-first-npc.md) | 1h 30min | Project |
| 07 | [Runtime Syntax and Basic Commands](lesson-07-syntax-runtime.md) | 2h | Theoretical/Practical |
| 08 | [Sprites, Location and Orientation](lesson-08-sprites-location.md) | 1h 30min | Practical |
| 09 | [Variables - Types and Scopes](lesson-09-variables.md) | 2h | Theoretical/Practical |
| 10 | [Built-in System Variables](lesson-10-builtin-variables.md) | 1h 30min | Practical |
| 11 | [Debug and Troubleshooting](lesson-11-debug.md) | 2h | Project |
| 12 | [**Final Project: Custom Healer NPC**](lesson-12-final-project.md) | 3h | Project |

**Total**: ~21 hours | **12 lessons**

## Commands Learned

By the end of this module, you'll master:

### Dialog Commands
- `mes` - Display messages
- `next` - Advance dialog
- `close` - Close window
- `close2` - Close without camera
- `end` - End script

### Logic Commands
- `if` - Basic conditional
- `else` - Alternative
- `set` - Assign values (old syntax)
- `=` - Assign values (modern syntax)

### Heal/Buff Commands
- `percentheal` - Heal HP/SP
- `sc_start` - Apply status
- `specialeffect2` - Visual effect

### Time Commands
- `gettimetick` - Get timestamp
- `gettimestr` - Format time

### Information Commands
- `strcharinfo` - Get character information
- `getitemname` - Item name

## Module Projects

### Mini-Projects
1. **Greeter NPC** (Lesson 6): NPC that greets by name
2. **Counter NPC** (Lesson 11): Tracks how many times it was talked to

### Final Project
**Professional Healer NPC** (Lesson 12):
- Menu interface
- Free or paid healing option
- Delay/cooldown system
- Optional buffs (AGI, Bless)
- Visual effects
- Zeny validation
- Contextual messages

**Expected code**: ~80 lines  
**Reference**: Similar to [`npc/custom/healer.txt`](../../npc/custom/healer.txt)

## Prerequisites

- **Knowledge**: None! We start from absolute zero
- **Hardware**: PC capable of running RO (low requirement)
- **Software**: Will be installed in Lesson 2
- **Time**: ~2-3 hours per week for 4 weeks

## Study Tips

### For This Module

1. **Don't skip theoretical lessons** (1-4)
   - They build the necessary foundation
   - Time invested here saves hours later

2. **Type the code, don't copy**
   - Muscle memory helps retention
   - You'll learn from typing errors

3. **Always test in-game**
   - Seeing the NPC working motivates
   - Errors become more obvious

4. **Take notes**
   - Create your own "cheat sheet"
   - Record mistakes you made

5. **Don't rush**
   - This module is the foundation of everything
   - Solidity here = speed later

### Signs You're Ready for Module 2

✅ Can create a dialog NPC from scratch  
✅ Understand the difference between `.@`, `@`, `#` variables  
✅ Know how to use basic `if/else`  
✅ Successfully completed the Healer project  
✅ Debugged at least 3 errors on your own  

## Additional Resources

### Documentation
- `doc/script_commands.txt` - Official reference
- GitHub Wiki rAthena - Official tutorials

### Community
- rAthena Discord - Ask questions in real-time
- rAthena Forum - Search old topics

### Useful Tools
- **VS Code** - Recommended editor
- **Git** - Version control (lesson 3)
- **FileZilla** - If using remote server

## Common Troubleshooting

### "My NPC doesn't appear in game"
- Check if file is being loaded in `scripts_main.conf`
- Use `@reloadscript` in game
- Check map coordinates

### "Parse error on line X"
- Check TABs vs spaces (use TABs in top-level definitions)
- See if you closed all braces `{}`
- Check semicolon `;` at end of lines

### "Script command not found"
- Command name might be wrong (check `script_commands.txt`)
- rAthena version might not support it (check compatibility)

### "Server crashes on load"
- Severe syntax error in script
- Check map-server console for details
- Comment out problematic script and test in parts

## Next Steps

After completing this module:

1. **Review the Healer Project**
   - It's the basis for many future NPCs
   - Try adding functionality

2. **Go to Module 2**
   - You're ready if you completed everything here
   - Module 2 deepens dialogs and menus

3. **Create Simple NPCs for Practice**
   - NPC that gives server information
   - NPC that tells jokes
   - NPC that explains server rules

## Start Now!

Ready to begin your journey?

**[👉 Go to Lesson 1: Introduction to rAthena](lesson-01-introduction.md)**

Or jump to a specific lesson:
- [Lesson 2: Installation](lesson-02-installation.md)
- [Lesson 6: First NPC](lesson-06-first-npc.md)
- [Lesson 12: Healer Project](lesson-12-final-project.md)

---

**Good luck and have fun learning!** 🚀

[← Back to Main Index](../README.md) | [Next Module: Dialogs →](../module-02-dialogs/)

