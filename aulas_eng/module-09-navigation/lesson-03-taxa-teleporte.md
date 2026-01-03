# Lesson 03: Teleport Fees and Restrictions

## 🎯 Lesson Objective

Learn to implement teleport billing systems, access restrictions, and VIP systems, creating economy in the server.

**Estimated duration:** 1 hour and 15 minutes  
**Level:** Intermediate

---

## 📖 Why Charge for Teleport?

Free teleport is convenient, but can have negative impacts:

### Problems of Unlimited Free Teleport:

**1. Weak Economy:**
- Players don't spend Zeny on anything
- Transport items have no value (Fly Wing, Butterfly Wing)
- Lack of "money sink" (way to spend money)

**2. World Without Scale:**
- Everything seems close
- Loses sense of distance
- World seems smaller than it is

**3. Lack of Progression:**
- Newbie and veteran have same mobility
- No reward for evolving

### Benefits of Teleport Fee:

✅ **Healthy Economy**: Money circulates  
✅ **Sense of Progression**: VIP/premium has advantages  
✅ **Tactical Decisions**: "Is it worth teleporting or walking?"  
✅ **Value to Items**: Fly Wing becomes useful again  

---

## 💰 Basic System: Charging Zeny

Let's start simple: charging for travel.

### Concept: `Zeny` Variable

```javascript
Zeny  // Player's current money (read and write only)
```

**Examples:**
```javascript
// See how much player has
mes "You have: " + Zeny + " Zeny";

// Charge 1000 Zeny
Zeny -= 1000;  // Subtract 1000

// Give 500 Zeny
Zeny += 500;   // Add 500

// Check if has enough money
if (Zeny >= 1000) {
	mes "You can pay!";
} else {
	mes "Insufficient funds!";
}
```

### Practical Example: Paid Warper

```javascript
prontera,150,150,4	script	Paid Warper	4_M_SAGE_C	{
	mes "[Paid Warper]";
	mes "Express teleport to Geffen!";
	mes " ";
	mes "Fee: ^FF00001000 Zeny^000000";
	next;
	
	// Check if has money
	if (Zeny < 1000) {
		mes "[Paid Warper]";
		mes "Sorry, you don't have";
		mes "enough money.";
		mes " ";
		mes "You have: ^0000FF" + Zeny + "^000000 Zeny";
		mes "Required: ^FF00001000^000000 Zeny";
		close;
	}
	
	// Confirm payment
	mes "[Paid Warper]";
	mes "Do you want to pay 1000 Zeny";
	mes "to go to Geffen?";
	next;
	
	if (select("Yes:No") == 2) {
		mes "[Paid Warper]";
		mes "No problem!";
		close;
	}
	
	// Charge and teleport
	Zeny -= 1000;
	
	mes "[Paid Warper]";
	mes "Payment received!";
	mes "Teleporting...";
	close2;
	
	warp "geffen", 120, 100;
	end;
}
```

**Analysis:**
1. Check if has money BEFORE asking
2. Show how much is missing if doesn't have
3. Ask for confirmation
4. Charge BEFORE teleporting
5. Give clear feedback

---

## 🎓 Dynamic Fee: Price by Distance

What if price varies by distance?

### Concept: Price Table

```javascript
// Inside NPC
OnInit:
	// Configure prices
	.price_prontera = 0;      // Free (already here)
	.price_geffen = 1000;     // Close
	.price_payon = 1500;      // Medium
	.price_alberta = 2000;    // Far
	.price_morocc = 2500;     // Very far
	end;
```

### Complete Example:

```javascript
prontera,150,150,4	script	Dynamic Warper	4_M_SAGE_C	{
	
	mes "[Dynamic Warper]";
	mes "Teleport to cities!";
	mes "Price varies by distance.";
	next;
	
	while (1) {
		mes "[Dynamic Warper]";
		mes "Your money: ^0000FF" + Zeny + "^000000 Zeny";
		mes " ";
		mes "Choose your destination:";
		next;
		
		switch(select(
			"Prontera (Free):"+
			"Geffen (1000z):"+
			"Payon (1500z):"+
			"Alberta (2000z):"+
			"Morocc (2500z):"+
			"Exit"
		)) {
			case 1:  // Prontera
				callsub(L_Warp, "prontera", 150, 150, 0, "Prontera");
				break;
				
			case 2:  // Geffen
				callsub(L_Warp, "geffen", 120, 100, 1000, "Geffen");
				break;
				
			case 3:  // Payon
				callsub(L_Warp, "payon", 152, 75, 1500, "Payon");
				break;
				
			case 4:  // Alberta
				callsub(L_Warp, "alberta", 117, 56, 2000, "Alberta");
				break;
				
			case 5:  // Morocc
				callsub(L_Warp, "morocc", 159, 93, 2500, "Morocc");
				break;
				
			case 6:  // Exit
				mes "[Dynamic Warper]";
				mes "See you!";
				close;
		}
	}
	
	// Subroutine that processes warp
	L_Warp:
		// getarg(0) = map
		// getarg(1) = x
		// getarg(2) = y
		// getarg(3) = price
		// getarg(4) = location name
		
		.@map$ = getarg(0);
		.@x = getarg(1);
		.@y = getarg(2);
		.@price = getarg(3);
		.@name$ = getarg(4);
		
		// If free
		if (.@price == 0) {
			mes "[Dynamic Warper]";
			mes "Free teleport!";
			close2;
			warp .@map$, .@x, .@y;
			end;
		}
		
		// Check money
		if (Zeny < .@price) {
			mes "[Dynamic Warper]";
			mes "^FF0000Insufficient funds!^000000";
			mes " ";
			mes "Required: " + .@price + " Zeny";
			mes "You have: " + Zeny + " Zeny";
			mes "Missing: ^FF0000" + (.@price - Zeny) + "^000000 Zeny";
			next;
			return;
		}
		
		// Confirm
		mes "[Dynamic Warper]";
		mes "Destination: ^0000FF" + .@name$ + "^000000";
		mes "Fee: ^FF0000" + .@price + " Zeny^000000";
		mes " ";
		mes "Confirm teleport?";
		next;
		
		if (select("Yes:No") == 2) {
			mes "[Dynamic Warper]";
			mes "Cancelled!";
			next;
			return;
		}
		
		// Charge and teleport
		Zeny -= .@price;
		
		mes "[Dynamic Warper]";
		mes "Payment received!";
		mes "Teleporting to " + .@name$ + "...";
		close2;
		
		warp .@map$, .@x, .@y;
		end;
}
```

**Why use subroutine?**
- Avoids repeating code
- Easy to maintain (change price = edit 1 line)
- Cleaner code

---

## 🔒 Restrictions: Access Control

Besides charging, you can restrict who can use the warper.

### Restriction by Level

```javascript
prontera,150,150,4	script	VIP Warper	4_M_SAGE_C	{
	mes "[VIP Warper]";
	mes "Teleport to advanced dungeons!";
	next;
	
	// Check level
	if (BaseLevel < 50) {
		mes "[VIP Warper]";
		mes "^FF0000Access Denied!^000000";
		mes " ";
		mes "Minimum level: ^0000FF50^000000";
		mes "Your level: ^FF0000" + BaseLevel + "^000000";
		mes " ";
		mes "Come back when you're stronger!";
		close;
	}
	
	mes "[VIP Warper]";
	mes "Welcome, experienced adventurer!";
	// ... rest of code
	close;
}
```

### Restriction by Item

```javascript
prontera,150,150,4	script	Special Warper	4_M_SAGE_C	{
	mes "[Special Warper]";
	mes "Premium teleport!";
	next;
	
	// Check if has "Teleport Ticket" item (ID 7059)
	if (countitem(7059) == 0) {
		mes "[Special Warper]";
		mes "You need a ^0000FFTeleport Ticket^000000!";
		mes " ";
		mes "Buy at special item shop.";
		close;
	}
	
	mes "[Special Warper]";
	mes "Ticket detected!";
	mes "Where do you want to go?";
	next;
	
	// ... destination menu ...
	
	// When teleporting, consume ticket
	delitem 7059, 1;
	
	mes "Consuming ticket...";
	close2;
	warp "destination", x, y;
	end;
}
```

### Restriction by Permanent Variable

Imagine a VIP subscription system:

```javascript
prontera,150,150,4	script	Premium Warper	4_M_SAGE_C	{
	mes "[Premium Warper]";
	mes "Exclusive service for VIP members!";
	next;
	
	// Check if is VIP (permanent account variable)
	if (#vip_status == 0) {
		mes "[Premium Warper]";
		mes "^FF0000Exclusive Access for VIPs!^000000";
		mes " ";
		mes "Acquire VIP status to";
		mes "have access to unlimited teleport!";
		mes " ";
		mes "VIP Benefits:";
		mes "• Free teleport";
		mes "• No restrictions";
		mes "• Access to exclusive locations";
		close;
	}
	
	mes "[Premium Warper]";
	mes "Welcome back, ^FF0000VIP^000000!";
	mes "Unlimited and free teleport!";
	next;
	
	// ... complete menu without costs ...
	
	close;
}
```

**How to activate VIP (in another NPC):**
```javascript
// VIP seller NPC
#vip_status = 1;  // Activate VIP
#vip_expire = gettimetick(2) + (30 * 24 * 3600);  // 30 days
```

---

## 🎨 Hybrid System: Charge OR Be VIP

Best of both worlds:

```javascript
prontera,150,150,4	script	Smart Warper	4_M_SAGE_C	{
	
	mes "[Smart Warper]";
	
	// Check VIP status
	if (#vip_status == 1) {
		// Is VIP
		mes "Welcome, ^FF0000VIP^000000!";
		mes "^00FF00FREE^000000 teleport!";
		.@is_vip = 1;
	} else {
		// Not VIP
		mes "Paid teleport available!";
		.@is_vip = 0;
	}
	next;
	
	while (1) {
		mes "[Smart Warper]";
		
		if (.@is_vip) {
			mes "Status: ^00FF00VIP^000000";
			mes "Cost: ^00FF00FREE^000000";
		} else {
			mes "Status: ^808080Normal^000000";
			mes "Money: " + Zeny + " Zeny";
		}
		
		mes " ";
		mes "Choose your destination:";
		next;
		
		// Example: Geffen
		switch(select("Geffen:Exit")) {
			case 1:
				if (.@is_vip) {
					// VIP = free
					mes "[Smart Warper]";
					mes "VIP teleport to Geffen!";
					close2;
					warp "geffen", 120, 100;
					end;
				} else {
					// Normal = pay
					.@price = 1000;
					
					if (Zeny < .@price) {
						mes "[Smart Warper]";
						mes "Insufficient funds!";
						mes "Required: " + .@price + " Zeny";
						next;
						break;
					}
					
					mes "[Smart Warper]";
					mes "Fee: " + .@price + " Zeny";
					mes "Confirm?";
					next;
					
					if (select("Yes:No") == 1) {
						Zeny -= .@price;
						mes "Teleporting...";
						close2;
						warp "geffen", 120, 100;
						end;
					}
					
					break;
				}
				
			case 2:
				mes "[Smart Warper]";
				mes "See you!";
				close;
		}
	}
}
```

---

## 💡 Design Tips

### 1. Show Value

Always clearly show:
- How much it costs
- How much player has
- How much is missing (if doesn't have)

### 2. Offer Alternatives

```javascript
mes "Insufficient funds!";
mes " ";
mes "Alternatives:";
mes "• Use Fly Wing (item)";
mes "• Walk there";
mes "• Buy VIP status";
```

### 3. Balance Prices

```
Close city: 500-1000z
Medium city: 1500-2000z
Far city: 2500-3000z
Dungeon: 1000-2000z
Special field: 500z
```

### 4. Consider Economy

If players earn 10k Zeny/hour:
- 1000z = 6 minutes of farming
- Reasonable for convenience

---

## ⚠️ Common Errors

### Error 1: Charging AFTER Warp

```javascript
// WRONG:
warp "geffen", 120, 100;
Zeny -= 1000;  // ❌ Player already left!
```

### Error 2: Not Checking Money

```javascript
// WRONG:
Zeny -= 1000;  // ❌ What if doesn't have 1000?
```

### Error 3: Unbalanced Prices

```javascript
// BAD:
.price_geffen = 100000;  // ❌ Too expensive!
// or
.price_geffen = 1;       // ❌ Too cheap!
```

---

## 📚 Lesson Summary

You learned:

✅ Why charge for teleport  
✅ How to check and charge Zeny  
✅ Dynamic pricing system  
✅ Restrictions by level, item, and variable  
✅ VIP vs Normal system  
✅ Pricing best practices  
✅ Clear feedback to player  

---

## 🔜 Next Lesson

In the next lesson we'll learn about **Warp NPCs and Portals**, including invisible portals, automatic warps, and visual warp portals!

---

**[→ Next Lesson: Warp NPCs and Portals](lesson-04-warp-portals.md)**

[← Previous Lesson](lesson-02-warper-menu.md) | [Back to Module](README.md)
