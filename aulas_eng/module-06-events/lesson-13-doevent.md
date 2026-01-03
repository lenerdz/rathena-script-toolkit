# Lesson 13: doevent and donpcevent - Communication Between NPCs

## 🎯 Lesson Objective

Master `doevent` and `donpcevent` to create communication between NPCs, broadcast systems, chain events, and complex modular architectures.

**Estimated duration:** 2h  
**Level:** Advanced  
**Prerequisite:** Lesson 07 (Custom Labels) reviewed

---

## 📖 Why Does This Matter?

Communication between NPCs is the **foundation of complex systems**! It allows creating modular architectures:

**Isolated NPCs:**
- ❌ Each NPC does everything alone
- ❌ Duplicated code
- ❌ Difficult maintenance
- ❌ No coordination

**Communicating NPCs:**
- ✅ Modular systems
- ✅ Reusable code
- ✅ Easy maintenance
- ✅ Perfect coordination
- ✅ Professional architecture!

### Real World Analogy

```
ISOLATED SYSTEM:             INTEGRATED SYSTEM:
┌────────────────┐           ┌──────────────────────┐
│ Each store has │           │ Central system:      │
│ its own        │     VS    │ • Unified inventory  │
│ inventory      │           │ • Synced sales       │
│ No communication│          │ • Real-time data     │
└────────────────┘           └──────────────────────┘
```

**doevent/donpcevent** = Internal API between systems!

---

## 💡 doevent vs donpcevent

Two similar commands but with **crucial difference**:

### Visual Comparison

```
doevent:
════════
Executes label IN THE SAME NPC
    ↓
prontera,150,150,4  script  NPC  {
    doevent "OnMyLabel";
         ↓
    OnMyLabel:  ← Executes here (same NPC)
        // code
        end;
}

donpcevent:
═══════════
Executes label IN ANOTHER NPC
    ↓
NPC_A:
    donpcevent "NPC_B::OnLabel";
         ↓
NPC_B:
    OnLabel:  ← Executes here (another NPC)
        // code
        end;
```

### Important Differences

| Feature | doevent | donpcevent |
|---------|---------|------------|
| **Scope** | Same NPC | Another NPC |
| **Syntax** | `doevent "Label"` | `donpcevent "NPC::Label"` |
| **Player Context** | Keeps RID | Loses RID* |
| **Usage** | Internal organization | External communication |

*With attachrid() can recover context

---

## 🎓 Progressive Examples

### Example 1: Basic - Broadcast to Listeners

**Objective:** System that sends event to multiple NPCs.

```javascript
//═══════════════════════════════════════════════════════════
// BROADCAST SYSTEM
//═══════════════════════════════════════════════════════════

-	script	EventBroadcaster	-1,{
end;

OnInit:
	// ═══════════════════════════════════════
	// REGISTER LISTENERS
	// ═══════════════════════════════════════
	
	setarray .listeners$[0],
		"Listener1",
		"Listener2",
		"Listener3",
		"Listener4";
	
	.listener_count = getarraysize(.listeners$);
	
	debugmes "[BROADCAST] System initialized";
	debugmes "[BROADCAST] " + .listener_count + " listeners registered";
	
	end;

OnBroadcast:
	// Send event to ALL listeners
	
	debugmes "[BROADCAST] Sending to " + .listener_count + " listeners";
	
	for (.@i = 0; .@i < .listener_count; .@i++) {
		donpcevent .listeners$[.@i] + "::OnEvent";
	}
	
	announce "Broadcast sent to " + .listener_count + " systems!", bc_all | bc_blue;
	
	end;

OnBroadcastWithData:
	// Broadcast with data via global variable
	// Receives: $@broadcast_data$
	
	debugmes "[BROADCAST] Sending data: " + $@broadcast_data$;
	
	for (.@i = 0; .@i < .listener_count; .@i++) {
		donpcevent .listeners$[.@i] + "::OnDataEvent";
	}
	
	end;
}

// ═══════════════════════════════════════
// LISTENERS
// ═══════════════════════════════════════

-	script	Listener1	-1,{
end;

OnEvent:
	announce "🔵 Listener1 received event!", bc_all | bc_blue;
	debugmes "[LISTENER1] Event received";
	end;

OnDataEvent:
	announce "🔵 Listener1: " + $@broadcast_data$, bc_all | bc_blue;
	debugmes "[LISTENER1] Data: " + $@broadcast_data$;
	end;
}

-	script	Listener2	-1,{
end;

OnEvent:
	announce "🟢 Listener2 received event!", bc_all | bc_green;
	debugmes "[LISTENER2] Event received";
	end;

OnDataEvent:
	announce "🟢 Listener2: " + $@broadcast_data$, bc_all | bc_green;
	debugmes "[LISTENER2] Data: " + $@broadcast_data$;
	end;
}

-	script	Listener3	-1,{
end;

OnEvent:
	announce "🟡 Listener3 received event!", bc_all | bc_yellow;
	end;

OnDataEvent:
	announce "🟡 Listener3: " + $@broadcast_data$, bc_all | bc_yellow;
	end;
}

-	script	Listener4	-1,{
end;

OnEvent:
	announce "🔴 Listener4 received event!", bc_all | bc_red;
	end;

OnDataEvent:
	announce "🔴 Listener4: " + $@broadcast_data$, bc_all | bc_red;
	end;
}

// ═══════════════════════════════════════
// CONTROL NPC
// ═══════════════════════════════════════

prontera,150,150,4	script	Broadcast Control	4_M_SAGE_C	{
	if (getgmlevel() < 90) {
		mes "Access restricted to GMs!";
		close;
	}
	
	mes "[Broadcast Control]";
	mes "Send events!";
	next;
	
	mes "[Broadcast Type]";
	next;
	
	switch (select("Simple Broadcast:Broadcast with Data:Exit")) {
	case 1:
		mes "Sending simple broadcast...";
		close2;
		
		donpcevent "EventBroadcaster::OnBroadcast";
		
		end;
		
	case 2:
		mes "Enter message:";
		next;
		
		input .@msg$;
		
		if (.@msg$ == "") {
			mes "Empty message!";
			close;
		}
		
		mes "Sending: " + .@msg$;
		close2;
		
		$@broadcast_data$ = .@msg$;
		donpcevent "EventBroadcaster::OnBroadcastWithData";
		
		end;
		
	case 3:
		mes "See you!";
		close;
	}
}
```

**Features:**
- 1-to-N broadcast
- Listener list
- Broadcast with and without data
- Detailed logs

---

## 🔍 Line-by-Line Analysis (Broadcast)

```javascript
for (.@i = 0; .@i < .listener_count; .@i++) {
```
**→** Loop through all registered listeners

```javascript
	donpcevent .listeners$[.@i] + "::OnEvent";
```
**→** Calls "OnEvent" label in each listener  
**→** Concatenates NPC name + "::" + label

```javascript
$@broadcast_data$ = .@msg$;
```
**→** Stores data in temporary global variable  
**→** All listeners can access

```javascript
donpcevent .listeners$[.@i] + "::OnDataEvent";
```
**→** Calls different label when has data  
**→** Listener reads `$@broadcast_data$` inside label

---

## 🎯 Communication Patterns

### 1. Broadcast (1 to N)
```javascript
for (.@i = 0; .@i < .@count; .@i++) {
	donpcevent .npcs$[.@i] + "::OnEvent";
}
```

### 2. Request-Response (question and answer)
```javascript
// Request
$@request_from$ = strnpcinfo(3);
donpcevent "Service::OnRequest";

// Response
OnResponse:
	// $@response contains response
	end;
```

### 3. Chain Events (sequential)
```javascript
OnStep1:
	// Do something
	donpcevent "System::OnStep2";
	end;
```

---

## ⚠️ Common Errors and Solutions

### Error 1: Incorrect Label Name

```javascript
// ✗ ERROR:
donpcevent "MyNPC::onLabel";  // Lowercase!
// Labels are case-sensitive!
```

```javascript
// ✓ CORRECT:
donpcevent "MyNPC::OnLabel";  // Exact!
```

---

### Error 2: Losing Player Context

```javascript
// ✗ PROBLEM:
donpcevent "BuffSystem::OnApply";

OnApply:
	mes "Buff!";  // Error! No RID
	close;
```

```javascript
// ✓ CORRECT:
// Save RID before
.@player_rid = getcharid(3);

donpcevent "BuffSystem::OnApply";

OnApply:
	if (attachrid(.@player_rid)) {
		mes "Buff!";  // Works!
		close;
	}
	end;
```

---

## 🎮 Practical Exercises

### Challenge 1: Basic - Notification System

**Objective:** Notify multiple systems

**Requirements:**
- 3 listener systems
- Broadcast when player kills boss
- Each listener reacts differently

---

### Challenge 2: Intermediate - Request-Response

**Objective:** System that queries data

**Requirements:**
- NPC requests information
- System processes and responds
- Types: player count, server time, event status

---

### Challenge 3: Advanced - Event Pipeline

**Objective:** Processing pipeline

**Requirements:**
- 5 sequential stages
- Each stage processes and passes forward
- Failure in any stage = abort
- Success = final reward

---

## 📚 Lesson Summary

You learned:

✅ **doevent** = label in same NPC  
✅ **donpcevent** = label in another NPC  
✅ Context difference (RID)  
✅ **Broadcast pattern** (1 to N)  
✅ **Request-response pattern**  
✅ **Sequential chain events**  
✅ Pass data via global variables  
✅ Modular and scalable systems  

### Verification Checklist

- [ ] Do I know difference between doevent and donpcevent?
- [ ] Do I understand losing RID problem?
- [ ] Can I create broadcast system?
- [ ] Can I implement request-response?
- [ ] Can I create chain events?

---

## 🔗 Next Steps

**Next Lesson:** [announce and mapannounce - Announcement System](lesson-14-announce.md)

In the next lesson you will learn:
- Announce types and flags
- mapannounce for specific maps
- Formatted notifications
- Ticker system
- Priority announcements

**Get ready to:** Create visual communication systems!

---

**[→ Next Lesson: announce and mapannounce](lesson-14-announce.md)**

[← Previous Lesson: Cooldown Systems](lesson-12-cooldown.md) | [Back to Module 6](README.md) | [📚 General Index](../README.md)
