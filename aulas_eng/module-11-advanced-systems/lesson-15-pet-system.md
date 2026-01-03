# Lesson 15: Complete Pet System

## 🎯 Objective
Master rAthena pet system: capture, evolution, intimacy, pet skills and complete customization.

**Duration:** 2 hours | **Level:** Advanced

---

## 📖 Pet System Concepts

**Pets** = Companions that follow the player and provide benefits.

**How it works:**
1. CAPTURE monster with Taming Item
2. Monster becomes EGG
3. HATCH egg → Pet born
4. Pet FOLLOWS player
5. Feed to maintain INTIMACY
6. High intimacy = BONUS

---

## 💡 Pet Commands

```javascript
// Create pet directly
bpet mob_id;  // Example: bpet 1002 (Poring)

// Capture pet
catchpet mob_id;  // Must be near monster

// Hatch egg
birthpet;

// Give egg
makepet mob_id;

// Get pet info
getpetinfo(type)
// 0=Pet ID, 1=Pet Class, 2=Name, 3=Intimacy(0-1000), 4=Hunger(0-100), 5=Rename flag

// Example:
.@intimacy = getpetinfo(3);
if (.@intimacy >= 900) {
    mes "Your pet loves you!";
}
```

---

## 🔧 Pet Tamer NPC (Optimized)

```javascript
prontera,145,175,4	script	Pet Tamer	4_M_YOUNGKNIGHT	{
	mes "[Pet Tamer]";
	mes "Pet System Shop!";
	next;
	
	switch (select("Poring:Drops:Lunatic:Savage Babe:Cancel")) {
		case 1: .@item = 619; .@price = 5000; break;   // Unripe Apple
		case 2: .@item = 620; .@price = 5000; break;   // Orange Juice
		case 3: .@item = 622; .@price = 10000; break;  // Rainbow Carrot
		case 4: .@item = 623; .@price = 15000; break;  // Earthworm
		case 5: close;
	}
	
	mes "Cost: ^FF0000" + .@price + " Zeny^000000";
	next;
	
	if (select("Buy:Cancel") == 2) close;
	
	if (Zeny < .@price) {
		mes "Not enough Zeny!";
		close;
	}
	
	Zeny -= .@price;
	getitem .@item, 1;
	
	mes "^00FF00Purchased!^000000";
	mes "Use near monster to capture!";
	close;
}
```

---

## 📊 Pet Info NPC (Optimized)

```javascript
prontera,150,175,4	script	Pet Info	4_F_TELEPORTER	{
	if (getpetinfo(0) == 0) {
		mes "You don't have an active pet!";
		close;
	}
	
	.@pet_class = getpetinfo(1);
	.@pet_name$ = getpetinfo(2);
	.@intimacy = getpetinfo(3);
	.@hunger = getpetinfo(4);
	
	mes "[Pet Info]";
	mes "Name: ^FFD700" + .@pet_name$ + "^000000";
	mes "Type: " + strmobinfo(1, .@pet_class);
	mes "Intimacy: ^00FF00" + .@intimacy + "/1000^000000";
	mes "Hunger: ^FF0000" + .@hunger + "/100^000000";
	next;
	
	// Status
	if (.@intimacy >= 900) {
		mes "^00FF00❤ VERY FRIENDLY ❤^000000";
		mes "Maximum bonus active!";
	}
	else if (.@intimacy >= 750) {
		mes "^0000FF😊 FRIENDLY^000000";
	}
	else if (.@intimacy >= 500) {
		mes "^FFD700😐 NEUTRAL^000000";
	}
	else {
		mes "^FF0000😟 UNHAPPY^000000";
		mes "Feed your pet!";
	}
	
	next;
	
	switch (select("Feed:Rename:Info:Back")) {
		case 1: mes "Use pet's favorite food!"; close;
		case 2: goto L_Rename;
		case 3: mes "Tips: Feed regularly, High intimacy = better bonus"; close;
		case 4: close;
	}

L_Rename:
	if (getpetinfo(5) == 1) {
		mes "Already renamed!";
		close;
	}
	
	mes "Enter new name:";
	next;
	input .@new_name$;
	
	if (getstrlen(.@new_name$) < 3 || getstrlen(.@new_name$) > 24) {
		mes "Invalid name!";
		close;
	}
	
	mes "Rename to: ^0000FF" + .@new_name$ + "^000000";
	mes "^FF0000Irreversible!^000000";
	next;
	
	if (select("Yes:No") == 2) close;
	
	atcommand "@petren " + .@new_name$;
	mes "^00FF00Pet renamed!^000000";
	close;
}
```

---

## 🎁 Custom Pet Bonus

```javascript
-	script	CustomPetBonus	-1,{
end;

OnPCLoginEvent:
	if (getpetinfo(0) == 0) end;
	
	.@intimacy = getpetinfo(3);
	if (.@intimacy < 900) end;  // Only very high intimacy
	
	.@pet_class = getpetinfo(1);
	
	switch (.@pet_class) {
		case 1002:  // Poring: +1 ALL STATS
			bonus bAllStats, 1;
			dispbottom "Pet Bonus: +1 ALL STATS (Poring)";
			break;
		case 1113:  // Drops: +50 HP
			bonus bMaxHP, 50;
			dispbottom "Pet Bonus: +50 HP (Drops)";
			break;
		case 1063:  // Lunatic: +10 FLEE
			bonus bFlee, 10;
			dispbottom "Pet Bonus: +10 FLEE (Lunatic)";
			break;
	}
	end;
}
```

---

## 🧪 Pet Evolution Quest (Optimized)

```javascript
prontera,155,175,4	script	Pet Evolutionist	4_M_SAGE_A	{
	if (getpetinfo(0) == 0) {
		mes "No pet!";
		close;
	}
	
	.@pet_class = getpetinfo(1);
	.@intimacy = getpetinfo(3);
	
	if (.@intimacy < 1000) {
		mes "Intimacy too low: " + .@intimacy + "/1000";
		close;
	}
	
	// Evolution options
	switch (.@pet_class) {
		case 1002: .@new_pet = 1090; .@item = 969; .@amt = 10; break;  // Poring → Mastering
		case 1113: .@new_pet = 1242; .@item = 991; .@amt = 5; break;   // Drops → Marin
		default: mes "Can't evolve!"; close;
	}
	
	mes "Evolve to: ^00FF00" + strmobinfo(1, .@new_pet) + "^000000";
	mes "Cost: " + .@amt + "x " + getitemname(.@item);
	next;
	
	if (select("Evolve:Cancel") == 2) close;
	
	if (countitem(.@item) < .@amt) {
		mes "Not enough items!";
		close;
	}
	
	delitem .@item, .@amt;
	makepet .@new_pet;
	
	mes "^00FF00Pet evolved!^000000";
	specialeffect2 EF_SPHERE;
	close;
}
```

---

## 📚 Summary
✅ Pet commands (bpet, catchpet, getpetinfo) ✅ Intimacy and hunger system ✅ Taming items NPC ✅ Pet info NPC ✅ Custom pet bonus system ✅ Pet evolution quest ✅ Pet database structure

**[→ Next: Homunculus System](lesson-16-homunculus.md)**
[← Previous](lesson-14-web-integration.md) | [Module](README.md)
