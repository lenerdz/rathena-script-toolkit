# Lesson 17: Error Handling and Validations

## Context & Objective

Validating inputs and handling errors prevents bugs and improves user experience.

**Duration**: 1h 30min

---

## Why Validate?

### ❌ WITHOUT validation

```javascript
mes "Enter your age:";
input .@age;

// What if they type 999? Or -5?
if (.@age >= 18) {
    mes "Adult";
}
```

### ✅ WITH validation

```javascript
mes "Enter your age (1-150):";
input .@age, 1, 150;  // Limits input!

if (.@age >= 18) {
    mes "Adult";
}
```

---

## Input Validation

### Numbers

```javascript
// Input with limits
mes "Quantity (1-100):";
input .@amount, 1, 100;

// Check if even
if (.@amount % 2 != 0) {
    mes "^FF0000Must be even number!^000000";
    close;
}
```

### Strings

```javascript
mes "Enter your name:";
input .@name$;

// Check length
if (getstrlen(.@name$) < 3) {
    mes "^FF0000Name too short!^000000";
    close;
}

if (getstrlen(.@name$) > 20) {
    mes "^FF0000Name too long!^000000";
    close;
}

// Check allowed characters
if (!callfunc("F_IsAlphanumeric", .@name$)) {
    mes "^FF0000Use only letters and numbers!^000000";
    close;
}
```

---

## Robust Validation System

```javascript
//===== Validation Library =====

function	script	F_ValidateZeny	{
    // getarg(0) = required amount
    // getarg(1) = show error? (optional, default = 1)
    
    .@required = getarg(0);
    .@show_error = getarg(1, 1);
    
    if (Zeny < .@required) {
        if (.@show_error) {
            mes "^FF0000Insufficient Zeny!^000000";
            mes "Required: ^FFD700" + callfunc("F_FormatNumber", .@required) + "z^000000";
            mes "You have: ^777777" + callfunc("F_FormatNumber", Zeny) + "z^000000";
        }
        return 0;
    }
    
    return 1;
}

function	script	F_ValidateWeight	{
    // getarg(0) = weight to add
    // getarg(1) = show error? (optional)
    
    .@weight = getarg(0);
    .@show_error = getarg(1, 1);
    
    if ((Weight + .@weight) > MaxWeight) {
        if (.@show_error) {
            mes "^FF0000Insufficient weight!^000000";
            mes "Current weight: " + Weight + "/" + MaxWeight;
            mes "Trying to add: " + .@weight;
        }
        return 0;
    }
    
    return 1;
}

function	script	F_ValidateInventorySpace	{
    .@show_error = getarg(0, 1);
    
    getinventorylist;
    
    if (@inventorylist_count >= 100) {
        if (.@show_error) {
            mes "^FF0000Inventory full!^000000";
            mes "(" + @inventorylist_count + "/100 slots)";
        }
        return 0;
    }
    
    return 1;
}

function	script	F_ValidateLevel	{
    // getarg(0) = minimum level
    // getarg(1) = maximum level (optional, 0 = no maximum)
    // getarg(2) = show error? (optional)
    
    .@min = getarg(0);
    .@max = getarg(1, 0);
    .@show_error = getarg(2, 1);
    
    if (BaseLevel < .@min) {
        if (.@show_error) {
            mes "^FF0000Level too low!^000000";
            mes "Required: Level " + .@min;
            mes "You: Level " + BaseLevel;
        }
        return 0;
    }
    
    if (.@max > 0 && BaseLevel > .@max) {
        if (.@show_error) {
            mes "^FF0000Level too high!^000000";
            mes "Maximum: Level " + .@max;
            mes "You: Level " + BaseLevel;
        }
        return 0;
    }
    
    return 1;
}

function	script	F_ValidateItem	{
    // getarg(0) = item ID
    // getarg(1) = required amount
    // getarg(2) = remove if has? (optional, default = 0)
    // getarg(3) = show error? (optional)
    
    .@item_id = getarg(0);
    .@amount = getarg(1);
    .@remove = getarg(2, 0);
    .@show_error = getarg(3, 1);
    
    .@count = countitem(.@item_id);
    
    if (.@count < .@amount) {
        if (.@show_error) {
            mes "^FF0000Insufficient item!^000000";
            mes "Required: " + getitemname(.@item_id) + " x" + .@amount;
            mes "You have: x" + .@count;
        }
        return 0;
    }
    
    if (.@remove) {
        delitem .@item_id, .@amount;
    }
    
    return 1;
}

function	script	F_ValidateClass	{
    // getarg(0) = array of allowed classes (use global variable)
    // getarg(1) = array size
    // getarg(2) = show error? (optional)
    
    .@size = getarg(1);
    .@show_error = getarg(2, 1);
    
    .@allowed = 0;
    
    for (.@i = 0; .@i < .@size; .@i++) {
        if (Class == $@temp_classes[.@i]) {
            .@allowed = 1;
            break;
        }
    }
    
    if (!.@allowed && .@show_error) {
        mes "^FF0000Class not allowed!^000000";
    }
    
    return .@allowed;
}

function	script	F_ValidateCooldown	{
    // getarg(0) = cooldown name (variable)
    // getarg(1) = cooldown time (seconds)
    // getarg(2) = show error? (optional)
    
    .@var_name$ = getarg(0);
    .@cooldown = getarg(1);
    .@show_error = getarg(2, 1);
    
    // Use account variables for cooldowns
    // (this is simplified; in production use dynamic variables)
    .@last_use = getd("#" + .@var_name$);
    .@current_time = gettimetick(2);
    .@time_left = (.@last_use + .@cooldown) - .@current_time;
    
    if (.@time_left > 0) {
        if (.@show_error) {
            mes "^FF0000Cooldown active!^000000";
            mes "Wait: " + callfunc("F_FormatTime", .@time_left);
        }
        return 0;
    }
    
    // Update last use
    setd "#" + .@var_name$, .@current_time;
    
    return 1;
}
```

---

## Project: Safe Shopping System

```javascript
//===== Safe Shop System =====

prontera,150,150,4	script	Safe Shop	4_M_MERCHANT	{
    mes "[Safe Shop]";
    mes "Welcome!";
    next;
    
    // Define products
    setarray .@items[0], 501, 502, 503, 505;
    setarray .@names$[0], "Red Potion", "Orange Potion", "Yellow Potion", "Blue Potion";
    setarray .@prices[0], 50, 200, 500, 1000;
    setarray .@weights[0], 7, 10, 13, 15;
    
    while(1) {
        mes "[Shop]";
        mes "What do you want to buy?";
        
        .@menu$ = "";
        for (.@i = 0; .@i < getarraysize(.@items); .@i++) {
            .@menu$ += .@names$[.@i] + " (" + .@prices[.@i] + "z):";
        }
        .@menu$ += "Exit";
        
        .@choice = select(.@menu$) - 1;
        
        if (.@choice >= getarraysize(.@items)) {
            mes "[Shop]";
            mes "Come back soon!";
            close;
        }
        
        // Selected item data
        .@item_id = .@items[.@choice];
        .@item_name$ = .@names$[.@choice];
        .@price = .@prices[.@choice];
        .@weight = .@weights[.@choice];
        
        mes "[Shop]";
        mes "^00FF00" + .@item_name$ + "^000000";
        mes "Price: ^FFD700" + .@price + "z^000000";
        mes "Weight: " + .@weight;
        next;
        
        mes "[Shop]";
        mes "How many do you want? (1-100)";
        input .@amount, 1, 100;
        
        // === VALIDATIONS ===
        
        // 1. Calculate total cost
        .@total_price = .@price * .@amount;
        .@total_weight = .@weight * .@amount;
        
        mes "[Shop]";
        mes "Purchase summary:";
        mes "━━━━━━━━━━━━━━━━━━━━";
        mes "Item: " + .@item_name$;
        mes "Quantity: " + .@amount;
        mes "Total: ^FFD700" + callfunc("F_FormatNumber", .@total_price) + "z^000000";
        mes "Total weight: " + .@total_weight;
        next;
        
        // 2. Validate Zeny
        if (!callfunc("F_ValidateZeny", .@total_price)) {
            next;
            continue;
        }
        
        // 3. Validate Weight
        if (!callfunc("F_ValidateWeight", .@total_weight)) {
            mes " ";
            mes "^777777Tip: Store items in warehouse!^000000";
            next;
            continue;
        }
        
        // 4. Validate Space
        if (!callfunc("F_ValidateInventorySpace")) {
            mes " ";
            mes "^777777Tip: Sell unnecessary items!^000000";
            next;
            continue;
        }
        
        // 5. Final confirmation
        mes "[Shop]";
        mes "Confirm purchase?";
        mes " ";
        mes .@item_name$ + " x" + .@amount;
        mes "Total: ^FFD700" + callfunc("F_FormatNumber", .@total_price) + "z^000000";
        
        if (select("Yes:No") == 2) {
            mes "[Shop]";
            mes "Purchase cancelled.";
            next;
            continue;
        }
        
        // === TRANSACTION ===
        
        Zeny -= .@total_price;
        getitem .@item_id, .@amount;
        
        mes "[Shop]";
        mes "^00FF00Purchase successful!^000000";
        mes " ";
        mes "You received:";
        mes "• " + .@item_name$ + " x" + .@amount;
        
        // Transaction log
        logmes "Bought " + .@item_name$ + " x" + .@amount + " for " + .@total_price + "z";
        
        next;
    }
}
```

**Lines**: ~150  
**Concept**: Complete purchase validation  
**Features**: Multi-validation, error messages, confirmation

---

## Validation Checklist

### ✅ Always Validate

- [ ] User input (numbers, strings)
- [ ] Resources (Zeny, items, weight)
- [ ] Permissions (level, class, quest)
- [ ] Game state (cooldowns, flags)
- [ ] Business logic (prices, limits)

### ✅ Best Practices

- [ ] Clear error messages
- [ ] Solution suggestions
- [ ] Confirmation before important actions
- [ ] Transaction logs
- [ ] Rollback on error

---

## Summary

✅ ALWAYS validate inputs  
✅ Use `input` with limits  
✅ Check resources before using  
✅ Clear error messages  
✅ Confirm important actions  
✅ Create reusable validation functions  

---

**[→ Next Lesson: Advanced Strings](lesson-18-advanced-strings.md)**

[← Previous Lesson](lesson-16-advanced-arrays.md) | [Back to Module](README.md)
