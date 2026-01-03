# Lesson 16: Event Synchronization - Advanced Synchronization

## 🎯 Lesson Objective

Master advanced synchronization techniques to prevent race conditions, create locks/mutexes, semaphores, barriers, and safe concurrent systems.

**Estimated duration:** 2h  
**Level:** Advanced  
**Prerequisite:** Lessons 01-15 complete

---

## 📖 Why Does This Matter?

Synchronization is **critical in concurrent systems**! It prevents subtle and hard-to-reproduce bugs:

**Without synchronization:**
- ❌ Race conditions
- ❌ Inconsistent data
- ❌ Random bugs
- ❌ Hard to debug

**With proper synchronization:**
- ✅ Ordered resource access
- ✅ Always consistent data
- ✅ Predictable behavior
- ✅ Robust systems
- ✅ Zero concurrency bugs!

### Real World Analogy

```
WITHOUT SYNCHRONIZATION:     WITH SYNCHRONIZATION:
┌────────────────────┐      ┌──────────────────────────┐
│ Public bathroom    │      │ Bathroom with lock       │
│ without lock       │  VS  │ • Only 1 person at time  │
│ Multiple people    │      │ • Ordered queue          │
│ enter at same      │      │ • No conflicts           │
│ time = CHAOS!      │      │ • Controlled access      │
└────────────────────┘      └──────────────────────────┘
```

**Synchronization** = Access control to shared resources!

---

## 💡 Concurrency Problems

### Race Condition
```
RACE CONDITION EXAMPLE:
═══════════════════════

$counter = 0;

NPC_A:                  NPC_B:
  read $counter (0)       read $counter (0)
  add 1                   add 1
  write $counter (1)      write $counter (1)

RESULT: $counter = 1 (WRONG!)
EXPECTED: $counter = 2
```

### Solution: Lock/Mutex
```
WITH LOCK:
═════════

NPC_A:                  NPC_B:
  acquire lock ✓          acquire lock ✗ (waits)
  read $counter (0)       ...
  add 1                   ...
  write $counter (1)      acquire lock ✓
  release lock            read $counter (1)
                          add 1
                          write $counter (2)
                          release lock

RESULT: $counter = 2 (CORRECT!)
```

---

## 🎓 Progressive Examples

### Example 1: Intermediate - Lock/Mutex System

**Objective:** Create basic lock to protect critical section.

```javascript
//═══════════════════════════════════════════════════════════
// LOCK/MUTEX SYSTEM
//═══════════════════════════════════════════════════════════

-	script	LockSystem	-1,{
end;

OnInit:
	// ═══════════════════════════════════════
	// LOCK STATE
	// ═══════════════════════════════════════
	
	$lock_resource = 0;  // 0 = free, 1 = locked
	$lock_owner$ = "";
	$lock_acquired_time = 0;
	
	debugmes "[LOCK] System initialized";
	
	end;

// ═══════════════════════════════════════
// ACQUIRE LOCK
// ═══════════════════════════════════════

OnAcquireLock:
	// Receives: $@lock_requester$ (requester name)
	// Returns: $@lock_acquired (0 = failed, 1 = success)
	
	if ($lock_resource == 0) {
		// Lock free - acquire!
		$lock_resource = 1;
		$lock_owner$ = $@lock_requester$;
		$lock_acquired_time = gettimetick(2);
		
		$@lock_acquired = 1;
		
		debugmes "[LOCK] Acquired by: " + $lock_owner$;
		
	} else {
		// Lock busy - denied
		$@lock_acquired = 0;
		
		debugmes "[LOCK] Denied for: " + $@lock_requester$ + " (Owner: " + $lock_owner$ + ")";
	}
	
	end;

// ═══════════════════════════════════════
// RELEASE LOCK
// ═══════════════════════════════════════

OnReleaseLock:
	if ($lock_resource == 1) {
		.@old_owner$ = $lock_owner$;
		
		$lock_resource = 0;
		$lock_owner$ = "";
		$lock_acquired_time = 0;
		
		debugmes "[LOCK] Released by: " + .@old_owner$;
	} else {
		debugmes "[LOCK] Attempt to release unacquired lock";
	}
	
	end;

// ═══════════════════════════════════════
// CHECK STATE
// ═══════════════════════════════════════

OnCheckLock:
	// Returns: $@lock_status, $@lock_owner$
	$@lock_status = $lock_resource;
	$@lock_owner$ = $lock_owner$;
	end;

// ═══════════════════════════════════════
// AUTO-RELEASE (60s timeout)
// ═══════════════════════════════════════

OnTimer60000:
	if ($lock_resource == 1) {
		.@now = gettimetick(2);
		.@elapsed = .@now - $lock_acquired_time;
		
		if (.@elapsed >= 60) {
			// Lock stuck for more than 60s - force release
			debugmes "[LOCK] TIMEOUT! Force release from: " + $lock_owner$;
			
			announce "⚠️ Lock timeout! Forced release.", bc_all | bc_yellow;
			
			$lock_resource = 0;
			$lock_owner$ = "";
		}
	}
	
	initnpctimer;
	end;
}

// ═══════════════════════════════════════
// TESTER NPC
// ═══════════════════════════════════════

prontera,150,150,4	script	Lock Tester	4_M_SAGE_C	{
	if (getgmlevel() < 90) {
		mes "Access restricted!";
		close;
	}
	
	mes "[Lock System Tester]";
	mes "Test synchronization!";
	next;
	
	// Check state
	donpcevent "LockSystem::OnCheckLock";
	
	mes "[Current State]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	if ($@lock_status) {
		mes "Status: ^FF0000LOCKED^000000";
		mes "Owner: " + $@lock_owner$;
	} else {
		mes "Status: ^00FF00FREE^000000";
	}
	
	next;
	
	mes "What to do?";
	next;
	
	switch (select("Acquire Lock:Release Lock:Test Critical Section:Exit")) {
	case 1:
		$@lock_requester$ = strcharinfo(0);
		donpcevent "LockSystem::OnAcquireLock";
		
		if ($@lock_acquired) {
			mes "✓ Lock acquired!";
		} else {
			mes "✗ Lock denied!";
			mes "Already in use.";
		}
		break;
		
	case 2:
		donpcevent "LockSystem::OnReleaseLock";
		mes "Lock released!";
		break;
		
	case 3:
		mes "Simulating critical section...";
		close2;
		
		// Try to acquire lock
		$@lock_requester$ = strcharinfo(0);
		donpcevent "LockSystem::OnAcquireLock";
		
		if (!$@lock_acquired) {
			dispbottom "✗ Could not acquire lock!";
			end;
		}
		
		// CRITICAL SECTION
		dispbottom "━━ Entering critical section...";
		
		$global_counter++;
		
		sleep 3000;  // Simulate slow operation
		
		dispbottom "━━ Counter incremented: " + $global_counter;
		
		// Release lock
		donpcevent "LockSystem::OnReleaseLock";
		
		dispbottom "✓ Lock released!";
		
		end;
		
	case 4:
		mes "See you!";
		close;
	}
	
	close;
}
```

---

### Example 2: Advanced - Semaphore System

**Objective:** Limit number of simultaneous accesses to a resource.

```javascript
//═══════════════════════════════════════════════════════════
// SEMAPHORE SYSTEM
//═══════════════════════════════════════════════════════════

-	script	SemaphoreSystem	-1,{
end;

OnInit:
	// ═══════════════════════════════════════
	// SEMAPHORE CONFIGURATION
	// ═══════════════════════════════════════
	
	.semaphore_max = 3;      // Maximum 3 simultaneous accesses
	.semaphore_value = 3;    // Currently available
	
	debugmes "[SEMAPHORE] System initialized (Max: " + .semaphore_max + ")";
	
	end;

// ═══════════════════════════════════════
// ACQUIRE RESOURCE
// ═══════════════════════════════════════

OnAcquire:
	// Returns: $@semaphore_acquired (0 = failed, 1 = success)
	
	if (.semaphore_value > 0) {
		// Resource available
		.semaphore_value--;
		
		$@semaphore_acquired = 1;
		
		announce "✓ Resource acquired! (Available: " + .semaphore_value + ")", bc_self | bc_green;
		
		debugmes "[SEMAPHORE] Acquired (" + .semaphore_value + " remaining)";
		
	} else {
		// No resources available
		$@semaphore_acquired = 0;
		
		announce "✗ No resources available!", bc_self | bc_red;
		
		debugmes "[SEMAPHORE] Failed (0 available)";
	}
	
	end;

// ═══════════════════════════════════════
// RELEASE RESOURCE
// ═══════════════════════════════════════

OnRelease:
	if (.semaphore_value < .semaphore_max) {
		.semaphore_value++;
		
		announce "✓ Resource released! (Available: " + .semaphore_value + ")", bc_self | bc_blue;
		
		debugmes "[SEMAPHORE] Released (" + .semaphore_value + " available)";
	} else {
		debugmes "[SEMAPHORE] Warning: Release when full";
	}
	
	end;

// ═══════════════════════════════════════
// GET STATUS
// ═══════════════════════════════════════

OnGetStatus:
	// Returns: $@semaphore_available, $@semaphore_max
	$@semaphore_available = .semaphore_value;
	$@semaphore_max = .semaphore_max;
	end;
}

// ═══════════════════════════════════════
// TESTER NPC
// ═══════════════════════════════════════

prontera,155,150,4	script	Semaphore Tester	4_M_BARBER	{
	mes "[Semaphore Tester]";
	mes "Test access limits!";
	next;
	
	// Get status
	donpcevent "SemaphoreSystem::OnGetStatus";
	
	mes "[Status]";
	mes " ";
	mes "Available: ^00FF00" + $@semaphore_available + "^000000/" + $@semaphore_max;
	next;
	
	mes "What to do?";
	next;
	
	switch (select("Acquire:Release:Use Resource:Exit")) {
	case 1:
		donpcevent "SemaphoreSystem::OnAcquire";
		
		if ($@semaphore_acquired) {
			mes "✓ Resource acquired!";
			
			// Save that acquired
			@has_semaphore = 1;
		} else {
			mes "✗ No resources!";
		}
		break;
		
	case 2:
		if (!@has_semaphore) {
			mes "You don't have resource to release!";
			close;
		}
		
		donpcevent "SemaphoreSystem::OnRelease";
		
		@has_semaphore = 0;
		
		mes "✓ Resource released!";
		break;
		
	case 3:
		mes "Trying to use resource...";
		close2;
		
		// Try to acquire
		donpcevent "SemaphoreSystem::OnAcquire";
		
		if (!$@semaphore_acquired) {
			dispbottom "✗ Resource not available!";
			end;
		}
		
		@has_semaphore = 1;
		
		// Use resource
		dispbottom "━━ Using resource...";
		
		sleep 5000;  // Simulate usage
		
		dispbottom "━━ Usage complete!";
		
		// Release automatically
		donpcevent "SemaphoreSystem::OnRelease";
		
		@has_semaphore = 0;
		
		dispbottom "✓ Resource released automatically!";
		
		end;
		
	case 4:
		mes "See you!";
		close;
	}
	
	close;
}
```

---

### Example 3: Expert - Barrier System

**Objective:** Synchronize group of N participants waiting for all to arrive.

```javascript
//═══════════════════════════════════════════════════════════
// BARRIER SYSTEM (GROUP SYNCHRONIZATION)
//═══════════════════════════════════════════════════════════

-	script	BarrierSystem	-1,{
end;

OnInit:
	.barrier_threshold = 0;
	.barrier_count = 0;
	
	debugmes "[BARRIER] System initialized";
	
	end;

// ═══════════════════════════════════════
// CREATE BARRIER
// ═══════════════════════════════════════

OnCreateBarrier:
	// Receives: $@barrier_threshold (number of participants needed)
	
	.barrier_threshold = $@barrier_threshold;
	.barrier_count = 0;
	
	cleararray .barrier_waiters$[0], "", 50;
	
	announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_blue;
	announce "  🚧 BARRIER CREATED!", bc_all | bc_blue;
	announce "  Waiting for: " + .barrier_threshold + " participants", bc_all | bc_blue;
	announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_blue;
	
	debugmes "[BARRIER] Created with threshold: " + .barrier_threshold;
	
	end;

// ═══════════════════════════════════════
// WAIT AT BARRIER
// ═══════════════════════════════════════

OnWait:
	// Receives: $@waiter_name$ (participant name)
	
	if (.barrier_threshold == 0) {
		dispbottom "✗ No active barrier!";
		end;
	}
	
	// Add to waiters list
	.barrier_waiters$[.barrier_count] = $@waiter_name$;
	.barrier_count++;
	
	announce $@waiter_name$ + " arrived at barrier! (" + .barrier_count + "/" + .barrier_threshold + ")", bc_all | bc_yellow;
	
	debugmes "[BARRIER] " + $@waiter_name$ + " waiting (" + .barrier_count + "/" + .barrier_threshold + ")";
	
	// Check if reached threshold
	if (.barrier_count >= .barrier_threshold) {
		// EVERYONE ARRIVED!
		donpcevent "BarrierSystem::OnRelease";
	}
	
	end;

// ═══════════════════════════════════════
// RELEASE BARRIER
// ═══════════════════════════════════════

OnRelease:
	announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_green;
	announce "  ✓ BARRIER RELEASED!", bc_all | bc_green;
	announce "  All (" + .barrier_count + ") can proceed!", bc_all | bc_green;
	announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_green;
	
	debugmes "[BARRIER] Released! " + .barrier_count + " waiters";
	
	// Notify all waiters
	for (.@i = 0; .@i < .barrier_count; .@i++) {
		debugmes "[BARRIER] Notifying: " + .barrier_waiters$[.@i];
		
		// In real implementation, use donpcevent for each waiter
	}
	
	// Reset barrier
	.barrier_threshold = 0;
	.barrier_count = 0;
	
	end;
}

// ═══════════════════════════════════════
// TESTER NPC
// ═══════════════════════════════════════

prontera,160,150,4	script	Barrier Tester	4_F_SISTER	{
	mes "[Barrier Tester]";
	mes "Test group synchronization!";
	next;
	
	mes "[Menu]";
	next;
	
	switch (select("Create Barrier:Enter Barrier:Exit")) {
	case 1:
		if (getgmlevel() < 90) {
			mes "Only GMs can create barriers!";
			close;
		}
		
		mes "How many participants?";
		next;
		
		input .@threshold;
		
		if (.@threshold < 2 || .@threshold > 10) {
			mes "Invalid threshold! (2-10)";
			close;
		}
		
		$@barrier_threshold = .@threshold;
		donpcevent "BarrierSystem::OnCreateBarrier";
		
		mes "Barrier created!";
		mes "Waiting for " + .@threshold + " participants.";
		break;
		
	case 2:
		.@threshold = getvariableofnpc(.barrier_threshold, "BarrierSystem");
		
		if (.@threshold == 0) {
			mes "No active barrier!";
			close;
		}
		
		mes "Entering barrier...";
		close2;
		
		$@waiter_name$ = strcharinfo(0);
		donpcevent "BarrierSystem::OnWait";
		
		dispbottom "You entered the barrier!";
		dispbottom "Waiting for other participants...";
		
		end;
		
	case 3:
		mes "See you!";
		close;
	}
	
	close;
}
```

---

## 🔍 Line-by-Line Analysis (Lock System)

```javascript
if ($lock_resource == 0) {
```
**→** Checks if lock is free (0 = free)

```javascript
	$lock_resource = 1;
	$lock_owner$ = $@lock_requester$;
```
**→** Acquires lock (1 = locked)  
**→** Records who is the owner

```javascript
	$lock_acquired_time = gettimetick(2);
```
**→** **IMPORTANT:** Timestamp for timeout  
**→** Prevents eternal locks if script crashes

```javascript
	$@lock_acquired = 1;
```
**→** Returns success to caller

---

## 🎯 Real Use Cases

### When to Use Lock?

✅ **Critical Section**
```javascript
// Atomic counter increment
acquire_lock();
$counter++;
release_lock();
```

✅ **Access to Unique Resource**
```javascript
// Only 1 event at a time
acquire_lock();
start_event();
release_lock();
```

### When to Use Semaphore?

✅ **Access Limit**
```javascript
// Max 10 players in dungeon
semaphore_acquire();  // Enter
// ... play ...
semaphore_release();  // Exit
```

### When to Use Barrier?

✅ **Synchronize Group**
```javascript
// Wait for all players to arrive
barrier_wait();
// When all arrived, start together
```

---

## ⚠️ Common Errors and Solutions

### Error 1: Forgetting to Release Lock

```javascript
// ✗ PROBLEM:
acquire_lock();
// ... do something ...
// Forgot to release!
// Lock stuck forever!
```

```javascript
// ✓ CORRECT:
acquire_lock();
// ... do something ...
release_lock();  // ALWAYS release!
```

---

### Error 2: Deadlock (2 locks blocking each other)

```javascript
// ✗ PROBLEM:
// NPC_A:
acquire_lock(resource1);
acquire_lock(resource2);  // Waits for B to release

// NPC_B:
acquire_lock(resource2);
acquire_lock(resource1);  // Waits for A to release
// DEADLOCK!
```

```javascript
// ✓ CORRECT:
// Always acquire locks in SAME ORDER
// NPC_A and NPC_B:
acquire_lock(resource1);  // First 1
acquire_lock(resource2);  // Then 2
// Consistent order = no deadlock
```

---

## 🎮 Practical Exercises

### Challenge 1: Basic - Lock with Auto Timeout

**Objective:** Lock that releases automatically after 30s

**Requirements:**
- Timestamp on acquire
- Timer to check timeout
- Force release if expired

---

### Challenge 2: Intermediate - Queue with Lock

**Objective:** Queue with synchronized access

**Requirements:**
- Enqueue with lock
- Dequeue with lock
- No race conditions

---

### Challenge 3: Advanced - Reader-Writer Lock

**Objective:** Multiple readers, 1 writer

**Requirements:**
- N simultaneous readers
- Only 1 writer at a time
- Writer waits for readers to finish

---

## 📚 Lesson Summary

You learned:

✅ **Lock/Mutex** for critical section  
✅ **Semaphore** to limit accesses  
✅ **Barrier** to synchronize groups  
✅ Prevent **race conditions**  
✅ Automatic lock timeout  
✅ State verification  
✅ Synchronization patterns  
✅ Concurrency debugging  

### Verification Checklist

- [ ] Can I implement basic lock?
- [ ] Do I understand semaphores?
- [ ] Can I create barriers?
- [ ] Can I prevent race conditions?
- [ ] Do I understand deadlocks?
- [ ] Can I debug sync problems?

---

## 🔗 Next Steps

**Next Lesson:** [Project - Auto-Events System](lesson-17-projeto-auto-events.md)

In the next lesson you will learn:
- Integrate all concepts
- Scheduled auto-events
- Participation system
- Automatic rewards
- Complete control panel

**Get ready to:** Big practical project integrating EVERYTHING!

---

**[→ Next Lesson: Project Auto-Events](lesson-17-projeto-auto-events.md)**

[← Previous Lesson: Global Variables](lesson-15-global-vars.md) | [Back to Module 6](README.md) | [📚 General Index](../README.md)
