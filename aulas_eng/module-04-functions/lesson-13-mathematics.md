# Lesson 13: Mathematics and Calculations - Advanced Numerical Operations

## 🎯 Lesson Objective

Master advanced mathematical operations, implement complex formulas, create damage calculation systems, develop balanced economy, build progression systems, and apply mathematics in game design.

**Estimated duration:** 2h30  
**Level:** Advanced  
**Prerequisite:** Lessons 01-12

---

## 📖 Mathematical Operators

### Basic Operators

```javascript
//═══════════════════════════════════════════════════════════
// MATHEMATICAL OPERATORS
//═══════════════════════════════════════════════════════════

// ══════════════════════════════════════════════════════
// ARITHMETIC
// ══════════════════════════════════════════════════════

.@sum = 10 + 5;        // 15
.@sub = 10 - 5;        // 5
.@mult = 10 * 5;       // 50
.@div = 10 / 5;        // 2 (integer division!)
.@mod = 10 % 3;        // 1 (remainder)

// ══════════════════════════════════════════════════════
// INCREMENT/DECREMENT
// ══════════════════════════════════════════════════════

.@i++;                 // .@i = .@i + 1
.@i--;                 // .@i = .@i - 1
.@i += 5;              // .@i = .@i + 5
.@i -= 3;              // .@i = .@i - 3
.@i *= 2;              // .@i = .@i * 2
.@i /= 2;              // .@i = .@i / 2

// ══════════════════════════════════════════════════════
// MATHEMATICAL FUNCTIONS (simulated)
// ══════════════════════════════════════════════════════

// rAthena doesn't have sqrt, pow, etc natively
// We implement them manually!
```

### Real World Analogy

```
CALCULATOR:

Without Functions:      With Functions:
════════════           ═════════════

x² = x * x             .@square = callsub(L_Pow, x, 2)
√x = ?                 .@root = callsub(L_Sqrt, x)
x³ = x * x * x         .@cube = callsub(L_Pow, x, 3)

Repetitive             Reusable
```

---

## 💡 Mathematical Library

```javascript
//═══════════════════════════════════════════════════════════
// COMPLETE MATHEMATICAL LIBRARY
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNCTION: POW (Power)
// x^y
// ═══════════════════════════════════════════════════════════
function	script	Pow	{
	.@base = getarg(0);
	.@exp = getarg(1);
	
	if (.@exp == 0) return 1;
	if (.@exp == 1) return .@base;
	
	.@result = 1;
	for (.@i = 0; .@i < .@exp; .@i++) {
		.@result *= .@base;
	}
	
	return .@result;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: SQRT (Square Root - Newton's Method)
// ═══════════════════════════════════════════════════════════
function	script	Sqrt	{
	.@n = getarg(0);
	
	if (.@n == 0) return 0;
	if (.@n == 1) return 1;
	if (.@n < 0) return -1;  // Error: negative number
	
	// Newton's method
	.@x = .@n / 2;
	
	for (.@i = 0; .@i < 10; .@i++) {  // 10 iterations
		.@x = (.@x + (.@n / .@x)) / 2;
	}
	
	return .@x;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: ABS (Absolute Value)
// ═══════════════════════════════════════════════════════════
function	script	Abs	{
	.@n = getarg(0);
	return (.@n < 0) ? -.@n : .@n;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: MIN/MAX
// ═══════════════════════════════════════════════════════════
function	script	Min	{
	.@a = getarg(0);
	.@b = getarg(1);
	return (.@a < .@b) ? .@a : .@b;
}

function	script	Max	{
	.@a = getarg(0);
	.@b = getarg(1);
	return (.@a > .@b) ? .@a : .@b;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: CLAMP (Limit between min and max)
// ═══════════════════════════════════════════════════════════
function	script	Clamp	{
	.@value = getarg(0);
	.@min = getarg(1);
	.@max = getarg(2);
	
	if (.@value < .@min) return .@min;
	if (.@value > .@max) return .@max;
	return .@value;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: LERP (Linear Interpolation)
// lerp(a, b, t) = a + (b - a) * t
// t = 0: returns a
// t = 1: returns b
// t = 0.5: halfway
// ═══════════════════════════════════════════════════════════
function	script	Lerp	{
	.@a = getarg(0);
	.@b = getarg(1);
	.@t = getarg(2);  // 0-100 (percentage)
	
	.@diff = .@b - .@a;
	.@result = .@a + ((.@diff * .@t) / 100);
	
	return .@result;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: PERCENT (Calculate X% of Y)
// ═══════════════════════════════════════════════════════════
function	script	PercentOf	{
	.@percent = getarg(0);
	.@value = getarg(1);
	
	return (.@value * .@percent) / 100;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: PERCENTAGE (Y is X% of what value?)
// ═══════════════════════════════════════════════════════════
function	script	Percentage	{
	.@current = getarg(0);
	.@max = getarg(1);
	
	if (.@max == 0) return 0;
	
	return (.@current * 100) / .@max;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: DISTANCE (Euclidean distance)
// d = √((x2-x1)² + (y2-y1)²)
// ═══════════════════════════════════════════════════════════
function	script	Distance	{
	.@x1 = getarg(0);
	.@y1 = getarg(1);
	.@x2 = getarg(2);
	.@y2 = getarg(3);
	
	.@dx = .@x2 - .@x1;
	.@dy = .@y2 - .@y1;
	
	.@sq = (.@dx * .@dx) + (.@dy * .@dy);
	.@dist = callfunc("Sqrt", .@sq);
	
	return .@dist;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: FACTORIAL
// n! = n * (n-1) * (n-2) * ... * 1
// ═══════════════════════════════════════════════════════════
function	script	Factorial	{
	.@n = getarg(0);
	
	if (.@n == 0 || .@n == 1) return 1;
	
	.@result = 1;
	for (.@i = 2; .@i <= .@n; .@i++) {
		.@result *= .@i;
	}
	
	return .@result;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: GCD (Greatest Common Divisor - Euclid's Algorithm)
// ═══════════════════════════════════════════════════════════
function	script	GCD	{
	.@a = getarg(0);
	.@b = getarg(1);
	
	while (.@b != 0) {
		.@temp = .@b;
		.@b = .@a % .@b;
		.@a = .@temp;
	}
	
	return .@a;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: LCM (Least Common Multiple)
// lcm(a, b) = (a * b) / gcd(a, b)
// ═══════════════════════════════════════════════════════════
function	script	LCM	{
	.@a = getarg(0);
	.@b = getarg(1);
	
	.@gcd = callfunc("GCD", .@a, .@b);
	.@lcm = (.@a * .@b) / .@gcd;
	
	return .@lcm;
}
```

---

## 📊 Example 1: Damage Calculation System

```javascript
//═══════════════════════════════════════════════════════════
// DAMAGE CALCULATION SYSTEM
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Damage Calculator	4_M_SAGE_C	{
	
	mes "[Damage Calculator]";
	mes "Calculate attack damage!";
	next;
	
	// ══════════════════════════════════════════════════════
	// ATTACKER STATS
	// ══════════════════════════════════════════════════════
	
	mes "[Damage Calculator]";
	mes "^00FF00ATTACKER^000000";
	mes " ";
	mes "ATK: ^FFD700100^000000";
	mes "Strength: ^FFD70050^000000";
	mes "Level: ^FFD700" + BaseLevel + "^000000";
	next;
	
	.@atk = 100;
	.@str = 50;
	.@atk_level = BaseLevel;
	
	// ══════════════════════════════════════════════════════
	// DEFENDER STATS
	// ══════════════════════════════════════════════════════
	
	mes "[Damage Calculator]";
	mes "^FF0000DEFENDER^000000";
	mes " ";
	mes "DEF: ^FFD70050^000000";
	mes "VIT: ^FFD70030^000000";
	mes "Level: ^FFD70070^000000";
	next;
	
	.@def = 50;
	.@vit = 30;
	.@def_level = 70;
	
	// ══════════════════════════════════════════════════════
	// DAMAGE FORMULA (inspired by RO)
	// ══════════════════════════════════════════════════════
	// BaseDamage = ATK + (STR * 2)
	// LevelBonus = ATK_Level / 5
	// Defense = DEF + (VIT / 2)
	// 
	// FinalDamage = (BaseDamage + LevelBonus - Defense) * Variance
	// Variance = 95% to 105% (rand)
	// ══════════════════════════════════════════════════════
	
	.@base_damage = .@atk + (.@str * 2);
	.@level_bonus = .@atk_level / 5;
	.@defense = .@def + (.@vit / 2);
	
	.@raw_damage = .@base_damage + .@level_bonus - .@defense;
	
	// Ensure minimum
	if (.@raw_damage < 1) {
		.@raw_damage = 1;
	}
	
	// Variance (95% to 105%)
	.@variance = rand(95, 105);
	.@final_damage = (.@raw_damage * .@variance) / 100;
	
	// ══════════════════════════════════════════════════════
	// SHOW BREAKDOWN
	// ══════════════════════════════════════════════════════
	
	mes "[Damage Calculator]";
	mes "^FFD700═══ DAMAGE CALCULATION ═══^000000";
	mes " ";
	mes "Base Damage:";
	mes "  ATK: " + .@atk;
	mes "  STR bonus: " + (.@str * 2);
	mes "  = ^00FF00" + .@base_damage + "^000000";
	mes " ";
	mes "Level Bonus: ^00FF00" + .@level_bonus + "^000000";
	mes " ";
	mes "Defense:";
	mes "  DEF: " + .@def;
	mes "  VIT bonus: " + (.@vit / 2);
	mes "  = ^FF0000" + .@defense + "^000000";
	mes " ";
	mes "Raw Damage: ^FFD700" + .@raw_damage + "^000000";
	mes "Variance: " + .@variance + "%";
	mes " ";
	mes "^FFD700╔════════════════════╗^000000";
	mes "^FFD700║ FINAL DAMAGE: " + callfunc("PadLeft", .@final_damage + "", 6) + " ║^000000";
	mes "^FFD700╚════════════════════╝^000000";
	
	next;
	
	// ══════════════════════════════════════════════════════
	// CRITICAL (x2 chance)
	// ══════════════════════════════════════════════════════
	
	.@crit_chance = 10;  // 10%
	
	if (rand(100) < .@crit_chance) {
		.@crit_damage = .@final_damage * 2;
		
		mes "[Damage Calculator]";
		mes "^FFD700★★★★★★★★★★★★★★★^000000";
		mes "^FFD700   CRITICAL!   ^000000";
		mes "^FFD700★★★★★★★★★★★★★★★^000000";
		mes " ";
		mes "Damage: ^FF0000" + .@crit_damage + "^000000 (x2)";
		
		specialeffect2 EF_MAGICALATTHIT;
	}
	
	close;
}
```

---

## 🎮 Example 2: Progression System (XP Curve)

```javascript
//═══════════════════════════════════════════════════════════
// EXPERIENCE CURVE
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	XP Curve	4_M_SAGE_A	{
	
	mes "[XP Curve]";
	mes "Experience Calculator!";
	next;
	
	mes "[XP Curve]";
	mes "View curve for which level?";
	next;
	
	input .@level, 1, 200;
	
	// ══════════════════════════════════════════════════════
	// XP FORMULAS
	// ══════════════════════════════════════════════════════
	
	mes "[XP Curve]";
	mes "^FFD700Level " + .@level + "^000000";
	mes " ";
	
	// FORMULA 1: LINEAR
	// XP = BaseXP * Level
	.@linear = 100 * .@level;
	mes "^00FF00Linear:^000000 " + .@linear + " XP";
	mes "  (100 * Level)";
	mes " ";
	
	// FORMULA 2: QUADRATIC
	// XP = BaseXP * Level²
	.@square = 100 * callfunc("Pow", .@level, 2);
	mes "^FFD700Quadratic:^000000 " + .@square + " XP";
	mes "  (100 * Level²)";
	mes " ";
	
	// FORMULA 3: CUBIC
	// XP = BaseXP * Level³
	.@cube = 10 * callfunc("Pow", .@level, 3);
	mes "^FF0000Cubic:^000000 " + .@cube + " XP";
	mes "  (10 * Level³)";
	mes " ";
	
	// FORMULA 4: EXPONENTIAL (simulated)
	// XP = BaseXP * 1.1^Level
	.@exponential = 100;
	for (.@i = 0; .@i < .@level; .@i++) {
		.@exponential = (.@exponential * 11) / 10;  // *1.1
	}
	mes "^00FFFF Exponential:^000000 " + .@exponential + " XP";
	mes "  (100 * 1.1^Level)";
	
	next;
	
	// ══════════════════════════════════════════════════════
	// SHOW ASCII GRAPH
	// ══════════════════════════════════════════════════════
	
	mes "[XP Curve]";
	mes "^FFD700Progression 1-10:^000000";
	mes " ";
	
	for (.@lv = 1; .@lv <= 10; .@lv++) {
		.@xp = 100 * callfunc("Pow", .@lv, 2);
		.@bars = .@xp / 1000;  // Scale
		
		.@bar$ = callfunc("PadLeft", .@lv + "", 2) + " │";
		
		for (.@b = 0; .@b < .@bars; .@b++) {
			.@bar$ += "█";
		}
		
		.@bar$ += " " + .@xp;
		
		mes .@bar$;
	}
	
	close;
}
```

---

## 🔢 Example 3: Economy System (Dynamic Prices)

```javascript
//═══════════════════════════════════════════════════════════
// DYNAMIC PRICING
//═══════════════════════════════════════════════════════════

-	script	DynamicPricing	-1	{

OnInit:
	// Base item price
	$item_base_price = 1000;
	
	// Initial stock
	$item_stock = 100;
	
	end;
}

prontera,160,160,4	script	Dynamic Shop	4_M_SAGE_B	{
	
	mes "[Dynamic Shop]";
	mes "Shop with dynamic prices!";
	mes " ";
	mes "Price varies with stock.";
	next;
	
	// ══════════════════════════════════════════════════════
	// CALCULATE CURRENT PRICE
	// ══════════════════════════════════════════════════════
	// Lower stock, higher price
	// Formula: Price = BasePrice * (MaxStock / CurrentStock)
	
	.@max_stock = 100;
	.@current_stock = $item_stock;
	
	if (.@current_stock <= 0) {
		mes "[Dynamic Shop]";
		mes "^FF0000Item sold out!^000000";
		mes " ";
		mes "Come back later.";
		close;
	}
	
	// Dynamic price
	.@price = ($item_base_price * .@max_stock) / .@current_stock;
	
	// Limit variation (50% to 200% of base price)
	.@min_price = $item_base_price / 2;
	.@max_price = $item_base_price * 2;
	.@price = callfunc("Clamp", .@price, .@min_price, .@max_price);
	
	// ══════════════════════════════════════════════════════
	// SHOW INFO
	// ══════════════════════════════════════════════════════
	
	mes "[Dynamic Shop]";
	mes "^FFD700Magic Item^000000";
	mes " ";
	mes "Stock: ^00FF00" + .@current_stock + "^000000 / " + .@max_stock;
	mes " ";
	mes "Base price: ^777777" + $item_base_price + "z^000000";
	mes "Current price: ^FFD700" + .@price + "z^000000";
	
	// Trend indicator
	if (.@current_stock < 20) {
		mes " ";
		mes "^FF0000⚠ LOW STOCK!^000000";
		mes "High price!";
	}
	else if (.@current_stock > 80) {
		mes " ";
		mes "^00FF00✓ HIGH STOCK^000000";
		mes "Low price!";
	}
	
	// Visual stock bar
	mes " ";
	.@percent = callfunc("Percentage", .@current_stock, .@max_stock);
	mes callfunc("ProgressBar", .@percent, 100, 15);
	
	next;
	
	// ══════════════════════════════════════════════════════
	// BUY
	// ══════════════════════════════════════════════════════
	
	mes "[Dynamic Shop]";
	mes "Buy for ^FFD700" + .@price + "z^000000?";
	next;
	
	if (select("Yes:No") == 2) {
		close;
	}
	
	if (Zeny < .@price) {
		mes "[Dynamic Shop]";
		mes "^FF0000Insufficient Zeny!^000000";
		close;
	}
	
	Zeny -= .@price;
	$item_stock--;
	
	getitem 501, 1;  // Red Potion (example)
	
	mes "[Dynamic Shop]";
	mes "^00FF00Purchase complete!^000000";
	mes " ";
	mes "Remaining stock: " + $item_stock;
	
	close;
}
```

---

## 📚 Summary

You learned:

✅ **Basic operators** - +, -, *, /, %  
✅ **Mathematical library** - Pow, Sqrt, Abs, Min, Max, Clamp  
✅ **Interpolation** - Lerp for smooth transitions  
✅ **Percentages** - PercentOf, Percentage  
✅ **Geometry** - Distance (Euclidean distance)  
✅ **Damage calculation** - Realistic formula with breakdown  
✅ **Progression curves** - Linear, quadratic, cubic, exponential  
✅ **Dynamic economy** - Stock-based pricing  

### Mastery Checklist

- [ ] Master all mathematical operators?
- [ ] Implement Pow and Sqrt correctly?
- [ ] Understand different progression curves?
- [ ] Damage system is balanced?
- [ ] Dynamic pricing works?
- [ ] Use Clamp to limit values?
- [ ] Apply mathematics in game design?

### Important Formulas

```javascript
// ═══════════════════════════════════════════════════════════
// PERCENTAGE
// ═══════════════════════════════════════════════════════════

X% of Y = (Y * X) / 100

// Example: 25% of 200
.@result = (200 * 25) / 100;  // 50

// ═══════════════════════════════════════════════════════════
// PROGRESSION
// ═══════════════════════════════════════════════════════════

Linear:       y = mx + b
Quadratic:    y = x²
Cubic:        y = x³
Exponential:  y = a * b^x

// ═══════════════════════════════════════════════════════════
// INTERPOLATION
// ═══════════════════════════════════════════════════════════

lerp(a, b, t) = a + (b - a) * t

// Example: halfway between 0 and 100
.@half = callfunc("Lerp", 0, 100, 50);  // 50

// ═══════════════════════════════════════════════════════════
// DISTANCE (2D)
// ═══════════════════════════════════════════════════════════

d = √((x2-x1)² + (y2-y1)²)
```

### Practical Applications

```
✅ Combat system (damage, critical)
✅ Balanced XP curves
✅ Dynamic economy (supply and demand)
✅ Crafting system with success rates
✅ Cooldowns and timers
✅ Distance calculation (range checks)
✅ Value interpolation (transitions)
✅ Randomization with variance
```

---

**[→ Next Lesson: Validation and Sanitization](lesson-14-validation.md)**

[← Previous Lesson](lesson-12-array-functions.md) | [Back to Module](README.md)
