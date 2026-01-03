# Lesson 08: NPC Talk and Chat Messages - Diversified Communication

## 🎯 Lesson Objective

Master alternative forms of communication beyond `mes`: `npctalk` (speech bubble), `chatmes` (chat message), `announce` (global announcements) to create richer and more varied dialog experiences.

**Estimated duration:** 1h 30min  
**Level:** Intermediate  
**Prerequisite:** Lessons 01-07

---

## 📖 Why Diversify Communication?

Not all information needs to be a complete dialog! Sometimes, a **quick bubble** or **chat message** is more efficient.

### Real World Analogy

```
REAL COMMUNICATION:           SCRIPTS:
├─ Formal conversation       ├─ mes + next (dialog)
├─ Quick shout               ├─ npctalk (bubble)
├─ Text message              ├─ chatmes (chat)
└─ Radio announcement        └─ announce (global)

Each type has its ideal use!
```

---

## 💡 `npctalk` Command - Speech Bubble

### What Is It?

**npctalk** displays a **speech bubble** above the NPC, visible to nearby players, **without opening a dialog window**.

```
    "Hello!"  ← Speech bubble
     [NPC]
      │││
```

### Syntax

```javascript
npctalk "message";
npctalk "message", "NPC Name";
```

### Characteristics

```
✓ Does NOT open dialog window
✓ Visible only near the NPC
✓ Disappears automatically
✓ Doesn't interrupt the player
✓ Ideal for casual speech
```

### Basic Example

```javascript
prontera,150,150,4	script	Vendor	4_M_BARBER	{
	
	// Casual speech without opening dialog
	npctalk "Psst! We have a sale!";
	
	end;
}
```

### Usage in OnInit (Continuous Speech)

```javascript
prontera,150,150,4	script	Preacher	4_M_PASTOR	{
	
OnInit:
	while(1) {
		npctalk "Salvation is near!";
		sleep 5000;  // 5 seconds
		
		npctalk "Repent!";
		sleep 5000;
		
		npctalk "The end is near!";
		sleep 10000;  // 10 seconds
	}
	end;
}
```

---

## 💬 `chatmes` Command - Chat Message

### What Is It?

Sends message directly to the player's **chat window**.

### Syntax

```javascript
// There's no native chatmes!
// Use dispbottom for on-screen message
dispbottom "message";

// Or unitalk for bubble
unitalk getcharid(3), "message";
```

---

## 📢 `announce` Command - Announcements

### Complete Syntax

```javascript
announce "message", bc_type;
announce "message", bc_type, "color";
mapannounce "map", "message", bc_type;
mapannounce "map", "message", bc_type, "color";
```

### Broadcast Types (bc_)

```javascript
bc_all      // To the ENTIRE server
bc_map      // Only on current map
bc_area     // Nearby area
bc_self     // Only to the player

// Additional flags (combine with |)
bc_yellow   // Yellow text
bc_blue     // Blue text
bc_woe      // WoE style
```

### Practical Examples

```javascript
// Global yellow announcement
announce "Server restarting in 5 minutes!", bc_all | bc_yellow;

// Announcement only on map
mapannounce "prontera", "Event started in this city!", bc_map;

// Blue announcement for everyone
announce "Maintenance completed!", bc_all | bc_blue;
```

---

## 📊 Complete Example: Event System

```javascript
//═══════════════════════════════════════════════════════════
// EVENT SYSTEM WITH DIVERSIFIED COMMUNICATION
//═══════════════════════════════════════════════════════════

-	script	Event_System	HIDDEN_NPC,{

OnInit:
	// Start announcement
	announce "Event System loaded!", bc_all | bc_blue;
	end;

OnClock1200:  // Noon
	// Global announcement
	announce "═══ EVENT OF THE DAY ═══", bc_all | bc_yellow;
	sleep 1000;
	announce "MVP Hunt started!", bc_all;
	sleep 1000;
	announce "Go to Prontera!", bc_all;
	
	// NPCs start talking
	donpcevent "Event_NPC::OnTalk";
	end;

OnClock1300:  // 1h later
	announce "Event finished! Thank you!", bc_all | bc_blue;
	end;
}

// NPC that talks during event
prontera,150,150,4	script	Event_NPC	4_M_MANAGER,{
	
	mes "[Event Master]";
	mes "Join the event!";
	close;

OnTalk:
	npctalk "The event has started!";
	sleep 3000;
	npctalk "Come participate!";
	end;
}
```

---

## 📚 Lesson Summary

You learned:

✅ **npctalk** - Casual speech bubble  
✅ **announce** - Global announcements  
✅ **mapannounce** - Map announcements  
✅ **bc_ Flags** - Broadcast types  
✅ **Strategic use** - When to use each one  

### When to Use Each Type?

```
mes + next:     Important dialogs, quests
npctalk:        Casual speech, atmosphere
dispbottom:     Quick feedback to player
announce:       Events, important notices
mapannounce:    Local events on map
```

---

**[→ Next Lesson: Branching Dialogs](lesson-09-branching-dialogs.md)**

[← Previous Lesson](lesson-07-interactive-guide.md) | [Back to Module](README.md)
