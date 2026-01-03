# Lesson 12: FINAL PROJECT - Complete Professional Healer NPC

## 🎯 Lesson Objective

Create a complete professional Healer system integrating **ALL** concepts learned in Module 1: variables, flow control, validation, debugging, best practices and organized code.

**Estimated duration:** 3 hours  
**Level:** Beginner/Intermediate  
**Type:** INTEGRATING PROJECT

---

## 📖 Why This Project Matters?

This is the **moment of truth** - you'll apply EVERYTHING you learned in 11 lessons to create a **professional** NPC that could be in a real server!

### What We'll Create

```
PROFESSIONAL HEALER:
├─ Free Healing (with cooldown)
├─ Premium Healing (paid, no cooldown, with buffs)
├─ VIP System (special benefits)
├─ Statistics (personal and global)
├─ Polished and intuitive interface
├─ Multiple cities (duplicate)
├─ Debug logging
└─ Clean and well-organized code
```

**This NPC uses:**
- ✅ Variables (all scopes)
- ✅ Conditionals (if/else, switch)
- ✅ Input validation
- ✅ Built-ins (Zeny, BaseLevel, etc)
- ✅ Subroutines
- ✅ Comments
- ✅ Debug
- ✅ Visual effects
- ✅ Best practices

---

## 💡 Complete Specification

### Functional Requirements

**1. Free Healing:**
```
✓ Restores 100% HP/SP
✓ 30 second cooldown
✓ VIPs have no cooldown
✓ Visual healing effect
✓ Confirmation message
```

**2. Premium Healing:**
```
✓ Restores 100% HP/SP
✓ Applies 3 buffs (5 minutes)
  - Blessing
  - Increase AGI
  - Magnificat
✓ Removes negative status
✓ No cooldown
✓ Cost: BaseLevel × 100z
✓ VIPs get 50% discount
```

**3. VIP System:**
```
✓ Free healing without cooldown
✓ 50% discount on premium
✓ Visual indicator of VIP status
```

**4. Statistics:**
```
✓ Personal usage counter
✓ Server global counter
✓ Total Zeny collected
✓ Formatted display
```

---

## 🔨 Step-by-Step Development

### STEP 1: Header and Base Structure

```javascript
//═══════════════════════════════════════════════════════════
// PROFESSIONAL HEALER - MODULE 1 FINAL PROJECT
//═══════════════════════════════════════════════════════════
// Description: Complete Healer system with multiple 
//              functionalities: free/premium healing, VIP,
//              cooldowns, buffs and statistics
//
// Author: [Your Name]
// Version: 1.0
// Date: 12/28/2025
//
// Features:
// - Free healing with 30s cooldown
// - Premium healing (paid) with buffs
// - VIP system (no cooldown, 50% discount)
// - Personal and global statistics
// - Complete input validation
// - Debug logging
//
// Changelog:
// 1.0 - Initial release (12/28/2025)
//═══════════════════════════════════════════════════════════

-	script	Healer#base	-1,{
	
	// ══════════════════════════════════════════════════════
	// INITIALIZATION
	// ══════════════════════════════════════════════════════
	
	// Debug: mark execution start
	debugmes "═══ HEALER: Player " + strcharinfo(0) + " started dialog";
	
	// Check VIP status
	// (You can use another variable for VIP on your server)
	.@is_vip = (#account_vip >= 1);
	
	// Get current time (for cooldown)
	.@current_time = gettimetick(2);
	
	// ══════════════════════════════════════════════════════
	// INITIAL GREETING
	// ══════════════════════════════════════════════════════
	
	mes "[Healer]";
	mes "Hello, ^0000FF" + strcharinfo(0) + "^000000!";
	
	// Special greeting for VIPs
	if (.@is_vip) {
		mes " ";
		mes "^FFD700★ VIP Status Active ★^000000";
	}
	
	mes "I can heal your wounds.";
	next;
	
	// ══════════════════════════════════════════════════════
	// MAIN MENU (LOOP)
	// ══════════════════════════════════════════════════════
	
	while (1) {
		mes "[Healer]";
		mes "What would you like to do?";
		next;
		
		// Build menu dynamically
		// Show cooldown time if active
		.@menu$ = "Free Healing";
		
		if (@healer_cooldown > .@current_time && !.@is_vip) {
			.@time_left = @healer_cooldown - .@current_time;
			.@menu$ += " ^777777(" + .@time_left + "s)^000000";
		}
		
		// Calculate premium healing price
		.@premium_price = BaseLevel * .price_per_level;
		if (.@is_vip) {
			.@premium_price = .@premium_price / 2;
		}
		
		.@menu$ += ":Premium Healing (" + .@premium_price + "z)";
		.@menu$ += ":Information:Statistics:Exit";
		
		// Show menu and process choice
		switch (select(.@menu$)) {
			case 1:  // Free Healing
				callsub(S_FreeHeal);
				break;
			
			case 2:  // Premium Healing
				callsub(S_PremiumHeal);
				break;
			
			case 3:  // Information
				callsub(S_Info);
				break;
			
			case 4:  // Statistics
				callsub(S_Stats);
				break;
			
			case 5:  // Exit
				mes "[Healer]";
				mes "Come back whenever you need!";
				debugmes "═══ HEALER: " + strcharinfo(0) + " exited";
				close;
		}
		
		// Update current time for next iteration
		.@current_time = gettimetick(2);
	}
	
	end;

// ══════════════════════════════════════════════════════════
// SUBROUTINE: FREE HEALING
// ══════════════════════════════════════════════════════════

S_FreeHeal:
	debugmes "HEALER: " + strcharinfo(0) + " chose free healing";
	
	mes "[Healer]";
	
	// Check cooldown (if not VIP)
	if (!.@is_vip && @healer_cooldown > gettimetick(2)) {
		.@time_left = @healer_cooldown - gettimetick(2);
		
		mes "^FF0000You need to wait!^000000";
		mes " ";
		mes "Time remaining: ^FF0000" + .@time_left + " seconds^000000";
		
		debugmes "HEALER: Cooldown active (" + .@time_left + "s)";
		next;
		return;
	}
	
	// Check if needs healing
	if (Hp >= MaxHp && Sp >= MaxSp) {
		mes "You already have full HP/SP!";
		debugmes "HEALER: HP/SP already full";
		next;
		return;
	}
	
	// EXECUTE HEALING
	specialeffect2 EF_HEAL;  // Visual effect
	percentheal 100, 100;     // Heal 100%
	
	// Apply cooldown (only for non-VIPs)
	if (!.@is_vip) {
		@healer_cooldown = gettimetick(2) + .cooldown_seconds;
	}
	
	// Update statistics
	#healer_free_uses++;      // Personal
	$healer_total_uses++;     // Global
	
	// Success message
	mes "^00FF00You've been healed!^000000";
	mes " ";
	mes "HP/SP restored to 100%!";
	
	if (!.@is_vip) {
		mes " ";
		mes "^777777Next free healing in " + .cooldown_seconds + " seconds.^000000";
	}
	
	debugmes "HEALER: Free healing completed";
	next;
	return;

// ══════════════════════════════════════════════════════════
// SUBROUTINE: PREMIUM HEALING
// ══════════════════════════════════════════════════════════

S_PremiumHeal:
	debugmes "HEALER: " + strcharinfo(0) + " chose premium healing";
	
	mes "[Healer]";
	mes "^FFD700Premium Healing^000000";
	mes "════════════════";
	mes " ";
	
	// Calculate price
	.@price = BaseLevel * .price_per_level;
	
	// Apply VIP discount
	if (.@is_vip) {
		.@original_price = .@price;
		.@price = .@price / 2;
		
		mes "^FFD700VIP Discount: 50%^000000";
		mes "From: ^777777" + .@original_price + "z^000000";
		mes "To: ^00FF00" + .@price + "z^000000";
		mes " ";
	}
	
	// List benefits
	mes "^00FF00Benefits:^000000";
	mes "• HP/SP 100%";
	mes "• Blessing (5 min)";
	mes "• Increase AGI (5 min)";
	mes "• Magnificat (5 min)";
	mes "• Remove negative status";
	mes "• No cooldown";
	mes " ";
	mes "^FFD700Cost: " + .@price + "z^000000";
	next;
	
	// Confirmation
	mes "[Healer]";
	mes "Confirm premium healing?";
	next;
	
	if (select("Confirm:Cancel") == 2) {
		mes "[Healer]";
		mes "Operation cancelled.";
		debugmes "HEALER: Premium cancelled";
		next;
		return;
	}
	
	// Validate Zeny
	if (Zeny < .@price) {
		mes "[Healer]";
		mes "^FF0000Insufficient Zeny!^000000";
		mes " ";
		mes "Required: ^FFD700" + .@price + "z^000000";
		mes "You have: ^FF0000" + Zeny + "z^000000";
		mes "Missing: ^FF0000" + (.@price - Zeny) + "z^000000";
		
		debugmes "HEALER: Insufficient Zeny (" + Zeny + "/" + .@price + ")";
		next;
		return;
	}
	
	// EXECUTE PREMIUM HEALING
	
	// Charge
	Zeny -= .@price;
	$healer_total_zeny += .@price;
	
	// Heal
	specialeffect2 EF_HEAL;
	percentheal 100, 100;
	
	// Apply buffs
	specialeffect2 EF_BLESSING;
	sc_start SC_BLESSING, 300000, 10;  // 5 minutes, level 10
	
	specialeffect2 EF_INCAGILITY;
	sc_start SC_INC_AGI, 300000, 10;
	
	specialeffect2 EF_GLORIA;
	sc_start SC_MAGNIFICAT, 300000, 5;
	
	// Remove negative status
	sc_end SC_POISON;
	sc_end SC_CURSE;
	sc_end SC_SILENCE;
	sc_end SC_BLIND;
	sc_end SC_BLEEDING;
	sc_end SC_STONE;
	sc_end SC_FREEZE;
	sc_end SC_STUN;
	sc_end SC_SLEEP;
	
	// Statistics
	#healer_premium_uses++;
	$healer_total_uses++;
	
	// Success message
	mes "[Healer]";
	mes "^00FF00Premium Healing complete!^000000";
	mes " ";
	mes "✓ HP/SP restored";
	mes "✓ Buffs applied (5 minutes)";
	mes "✓ Negative status removed";
	
	debugmes "HEALER: Premium completed (" + .@price + "z)";
	next;
	return;

// ══════════════════════════════════════════════════════════
// SUBROUTINE: INFORMATION
// ══════════════════════════════════════════════════════════

S_Info:
	mes "[Healer]";
	mes "^0000FF═══ Information ═══^000000";
	next;
	
	// Free Healing
	mes "[Healer]";
	mes "^00FF00Free Healing:^000000";
	mes "• HP/SP restored";
	mes "• Cooldown: " + .cooldown_seconds + " seconds";
	mes "• Cost: Free";
	next;
	
	// Premium Healing
	mes "[Healer]";
	mes "^FFD700Premium Healing:^000000";
	mes "• HP/SP restored";
	mes "• 3 Buffs (5 minutes)";
	mes "• Removes negative status";
	mes "• No cooldown";
	mes "• Cost: Level × " + .price_per_level + "z";
	next;
	
	// VIP System
	mes "[Healer]";
	mes "^FF00FFVIP System:^000000";
	mes "• Free healing without cooldown";
	mes "• 50% discount on premium";
	mes " ";
	
	if (.@is_vip) {
		mes "Your status: ^FFD700VIP ACTIVE ★^000000";
	} else {
		mes "Your status: ^777777Non-VIP^000000";
	}
	
	next;
	return;

// ══════════════════════════════════════════════════════════
// SUBROUTINE: STATISTICS
// ══════════════════════════════════════════════════════════

S_Stats:
	mes "[Healer]";
	mes "^0000FF═══ Your Statistics ═══^000000";
	mes " ";
	
	.@total_personal = #healer_free_uses + #healer_premium_uses;
	
	mes "Free healings: ^00FF00" + #healer_free_uses + "^000000";
	mes "Premium healings: ^FFD700" + #healer_premium_uses + "^000000";
	mes "Total: " + .@total_personal;
	next;
	
	mes "[Healer]";
	mes "^00FF00═══ Global Statistics ═══^000000";
	mes " ";
	mes "Total healings: ^00FF00" + $healer_total_uses + "^000000";
	mes "Zeny collected: ^FFD700" + $healer_total_zeny + "z^000000";
	next;
	return;

// ══════════════════════════════════════════════════════════
// EVENT: INITIALIZATION
// ══════════════════════════════════════════════════════════

OnInit:
	// ══════ CONFIGURATION ══════
	
	.cooldown_seconds = 30;      // Free healing cooldown
	.price_per_level = 100;       // Base cost: Level × 100
	
	// Initialize global variables
	if ($healer_initialized == 0) {
		$healer_total_uses = 0;
		$healer_total_zeny = 0;
		$healer_initialized = 1;
		
		debugmes "═══ HEALER SYSTEM: Initialized";
	}
	
	end;
}
```

---

## 📍 STEP 2: Duplicates in Multiple Cities

```javascript
//═══════════════════════════════════════════════════════════
// HEALER DUPLICATES IN MAIN CITIES
//═══════════════════════════════════════════════════════════

// Prontera - Center
prontera,150,185,4	duplicate(Healer#base)	Healer#prt	4_F_SISTER

// Geffen - Near Magic Tower
geffen,120,59,4	duplicate(Healer#base)	Healer#gef	4_F_SISTER

// Payon - City center
payon,152,75,4	duplicate(Healer#base)	Healer#pay	4_F_SISTER

// Morocc - Oasis
morocc,156,93,4	duplicate(Healer#base)	Healer#moc	4_F_SISTER

// Alberta - Port
alberta,28,234,4	duplicate(Healer#base)	Healer#alb	4_F_SISTER
```

---

## 🧪 Testing Checklist

### Basic Functional Tests

```
✓ 1. FREE HEALING
   - Does HP/SP restore to 100%?
   - Does visual effect appear?
   - Does cooldown apply correctly?
   - Is confirmation message displayed?

✓ 2. COOLDOWN
   - Does it block use before time?
   - Does it show remaining time?
   - Do VIPs have no cooldown?
   - Does time decrement correctly?

✓ 3. PREMIUM HEALING
   - Does it charge correct amount?
   - Are buffs applied?
   - Are negative status removed?
   - Do visual effects appear?

✓ 4. VIP SYSTEM
   - Does 50% discount work?
   - No cooldown on free?
   - Does visual indicator appear?

✓ 5. VALIDATIONS
   - Does it block if Zeny insufficient?
   - Doesn't heal if HP/SP full?
   - Are error messages clear?

✓ 6. STATISTICS
   - Do personal counters update?
   - Do global counters update?
   - Are values correct?
```

### Edge Case Tests

```
✓ 1. SPAM
   - Click multiple times quickly
   - Should not freeze

✓ 2. EXTREME VALUES
   - Player level 1
   - Player level 99
   - Zeny = 0
   - Zeny = max

✓ 3. RELOAD
   - Does @reloadscript preserve $vars?
   - Do NPCs continue working?

✓ 4. MULTIPLE PLAYERS
   - Does each have their cooldown?
   - Do global stats sum correctly?
```

---

## 📚 Project Summary

### Applied Concepts

✅ **Variables**:
- `.@` - Local (is_vip, current_time, price)
- `@` - Temporary (healer_cooldown)
- `#` - Permanent (healer_uses, healer_premium_uses)
- `$` - Global (healer_total_uses, healer_total_zeny)
- `.` - NPC (cooldown_seconds, price_per_level)

✅ **Flow Control**:
- `while(1)` - Menu loop
- `switch/case` - Option menu
- `if/else` - Validations
- `callsub` - Subroutines

✅ **Built-ins**:
- `strcharinfo(0)` - Name
- `BaseLevel` - Level
- `Zeny` - Money
- `Hp, MaxHp, Sp, MaxSp` - Status
- `gettimetick(2)` - Time

✅ **Best Practices**:
- Complete header
- Descriptive comments
- Consistent indentation
- Clear variable names
- Input validation
- Debug logging
- Code organized in sections

---

## 🎉 CONGRATULATIONS!

**You completed Module 1!**

### What You Master Now

✅ Complete NPC structure  
✅ Top-level and runtime syntax  
✅ All variable types  
✅ Flow control (if, switch, loops)  
✅ Validation and error handling  
✅ Professional debugging  
✅ Code best practices  
✅ Complete and functional projects  

### You Are Capable Of

- ✅ Creating NPCs from scratch
- ✅ Implementing complex systems
- ✅ Debugging problems efficiently
- ✅ Writing clean and professional code
- ✅ Using duplicate to reuse code
- ✅ Managing state and persistence
- ✅ Creating complete game experiences

---

## 🚀 Next Steps

**Module 2: Advanced Dialogs**

You'll learn:
- Complex and dynamic menus
- Advanced input validation
- Emotions and cutins
- Viewpoints and navigation
- Branching dialogs
- Reputation system in dialogs

**Continue your journey!** 💪

---

**[← Previous Lesson](lesson-11-debug.md) | [Back to Module](README.md) | [→ Module 2](../module-02-dialogs/README.md)**

