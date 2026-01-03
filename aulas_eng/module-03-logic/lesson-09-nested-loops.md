# Lesson 09: Nested Loops - Multidimensional Structures

## 🎯 Lesson Objective

Master nested loops to process two-dimensional structures, create complex patterns, manipulate matrices, and implement algorithms that require multiple simultaneous iterations.

**Estimated duration:** 2h  
**Level:** Advanced  
**Prerequisite:** Lessons 01-08

---

## 📖 What Are Nested Loops?

Nested loops are **loops within loops** - when each iteration of the outer loop executes the ENTIRE inner loop!

### Real World Analogy

```
SWEEPING A ROOM WITH GRID:

WITHOUT NESTING:             WITH NESTING:
═══════════════              ═══════════════

Sweep row 1                  For each ROW:
Sweep row 2                      For each COLUMN:
Sweep row 3                          Sweep cell
...                           
Sweep row 10                 ↑ 3 lines vs 10+

PROBLEM: What if rows        ADVANTAGE: Automatic
change?                      for any size!
```

---

## 💡 Basic Structure

### Double Loop (2D)

```javascript
for (.@row = 0; .@row < ROWS; .@row++) {
    for (.@col = 0; .@col < COLS; .@col++) {
        // Code executes ROWS × COLS times
    }
}
```

### Execution Visualization

```
GRID 3x3:

Outer(.@i)  Inner(.@j)   Cell
══════════  ═══════════  ═════
    0            0       [0,0]
    0            1       [0,1]
    0            2       [0,2]
    ↓ increments .@i
    1            0       [1,0]
    1            1       [1,1]
    1            2       [1,2]
    ↓ increments .@i
    2            0       [2,0]
    2            1       [2,1]
    2            2       [2,2]

Total: 3 × 3 = 9 iterations
```

### Execution Flow

```
    START
      ↓
  ┌─────────┐
  │i < MAX? │←──────────────┐
  └────┬────┘               │
       │                    │
     TRUE                   │
       ↓                    │
   ┌─────────┐              │
   │j < MAX? │←────────┐    │
   └────┬────┘         │    │
        │              │    │
      TRUE           FALSE  │
        ↓              │    │
    PROCESS        ┌───┘    │
     [i,j]         │        │
        │          │        │
        ↓          ↓        │
      j++         i++       │
        │          └────────┘
        └──────────┘
     (test j again)
```

---

## 📊 Example 1: Simple Grid

```javascript
prontera,150,150,4	script	Grid Maker	4_M_SAGE_C	{
	
	mes "[Grid Maker]";
	mes "I'll create a 5x5 grid!";
	next;
	
	// ══════════════════════════════════════════════════════
	// NESTED LOOPS - 5x5 GRID
	// ══════════════════════════════════════════════════════
	
	mes "[Grid Maker]";
	mes "^00FF005x5 Grid:^000000";
	
	for (.@row = 0; .@row < 5; .@row++) {
		.@text$ = "";
		
		for (.@col = 0; .@col < 5; .@col++) {
			.@number = (.@row * 5) + .@col + 1;
			
			// Formatting: 01, 02, ..., 10, 11, ...
			if (.@number < 10) {
				.@text$ += "0" + .@number + " ";
			} else {
				.@text$ += .@number + " ";
			}
		}
		
		mes .@text$;
	}
	
	next;
	
	mes "[Grid Maker]";
	mes "25 cells (5×5) filled!";
	
	close;
}
```

**Output:**

```
01 02 03 04 05
06 07 08 09 10
11 12 13 14 15
16 17 18 19 20
21 22 23 24 25
```

---

## 🎮 Example 2: Complete Multiplication Table

```javascript
prontera,155,155,4	script	Table Master	4_M_SAGE_A	{
	
	mes "[Table Master]";
	mes "Multiplication tables 1 to 10!";
	next;
	
	// ══════════════════════════════════════════════════════
	// NESTED LOOPS - ALL TABLES
	// ══════════════════════════════════════════════════════
	
	for (.@num = 1; .@num <= 10; .@num++) {
		mes "[Table Master]";
		mes "^FFD700Table of " + .@num + ":^000000";
		mes "════════════";
		
		for (.@mult = 1; .@mult <= 10; .@mult++) {
			.@result = .@num * .@mult;
			mes .@num + " × " + .@mult + " = ^00FF00" + .@result + "^000000";
		}
		
		next;
	}
	
	mes "[Table Master]";
	mes "100 multiplications complete!";
	mes "(10 tables × 10 operations each)";
	
	close;
}
```

**Iterations:**

```
num=1: mult=1,2,3...10  (10 ops)
num=2: mult=1,2,3...10  (10 ops)
num=3: mult=1,2,3...10  (10 ops)
...
num=10: mult=1,2,3...10 (10 ops)

Total: 10 × 10 = 100 operations
```

---

## 🎯 Example 3: Patterns with Nested Loops

```javascript
//═══════════════════════════════════════════════════════════
// VISUAL PATTERN CREATOR
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Pattern Maker	4_M_SAGE_B	{
	
	mes "[Pattern Maker]";
	mes "Choose a pattern:";
	next;
	
	.@type = select(
		"Growing Triangle:" +
		"Shrinking Triangle:" +
		"Pyramid:" +
		"Checkerboard"
	);
	
	switch (.@type) {
		case 1:  // ═══ GROWING TRIANGLE ═══
			mes "[Pattern Maker]";
			mes "^00FF00Growing Triangle:^000000";
			
			for (.@i = 1; .@i <= 5; .@i++) {
				.@line$ = "";
				
				for (.@j = 1; .@j <= .@i; .@j++) {
					.@line$ += "★ ";
				}
				
				mes .@line$;
			}
			/*
			★
			★ ★
			★ ★ ★
			★ ★ ★ ★
			★ ★ ★ ★ ★
			*/
			break;
		
		case 2:  // ═══ SHRINKING TRIANGLE ═══
			mes "[Pattern Maker]";
			mes "^00FF00Shrinking Triangle:^000000";
			
			for (.@i = 5; .@i >= 1; .@i--) {
				.@line$ = "";
				
				for (.@j = 1; .@j <= .@i; .@j++) {
					.@line$ += "★ ";
				}
				
				mes .@line$;
			}
			/*
			★ ★ ★ ★ ★
			★ ★ ★ ★
			★ ★ ★
			★ ★
			★
			*/
			break;
		
		case 3:  // ═══ PYRAMID ═══
			mes "[Pattern Maker]";
			mes "^00FF00Pyramid:^000000";
			
			.@height = 5;
			
			for (.@i = 1; .@i <= .@height; .@i++) {
				.@line$ = "";
				
				// Spaces before
				for (.@s = 0; .@s < (.@height - .@i); .@s++) {
					.@line$ += "  ";
				}
				
				// Stars
				for (.@j = 0; .@j < (2 * .@i - 1); .@j++) {
					.@line$ += "★ ";
				}
				
				mes .@line$;
			}
			/*
			        ★
			      ★ ★ ★
			    ★ ★ ★ ★ ★
			  ★ ★ ★ ★ ★ ★ ★
			★ ★ ★ ★ ★ ★ ★ ★ ★
			*/
			break;
		
		case 4:  // ═══ CHECKERBOARD ═══
			mes "[Pattern Maker]";
			mes "^00FF00Checkerboard Pattern 8x8:^000000";
			
			for (.@i = 0; .@i < 8; .@i++) {
				.@line$ = "";
				
				for (.@j = 0; .@j < 8; .@j++) {
					// Alternate between ■ and □
					if ((.@i + .@j) % 2 == 0) {
						.@line$ += "■ ";
					} else {
						.@line$ += "□ ";
					}
				}
				
				mes .@line$;
			}
			/*
			■ □ ■ □ ■ □ ■ □
			□ ■ □ ■ □ ■ □ ■
			■ □ ■ □ ■ □ ■ □
			□ ■ □ ■ □ ■ □ ■
			■ □ ■ □ ■ □ ■ □
			□ ■ □ ■ □ ■ □ ■
			■ □ ■ □ ■ □ ■ □
			□ ■ □ ■ □ ■ □ ■
			*/
			break;
	}
	
	next;
	
	mes "[Pattern Maker]";
	mes "Pattern complete!";
	
	close;
}
```

---

## 🔢 Example 4: Matrix Processing

```javascript
//═══════════════════════════════════════════════════════════
// MATRIX OPERATIONS
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Matrix Ops	4_M_SAGE_C	{
	
	mes "[Matrix Ops]";
	mes "Operations with 3x3 matrix!";
	next;
	
	// ══════════════════════════════════════════════════════
	// CREATE 3x3 MATRIX
	// ══════════════════════════════════════════════════════
	
	setarray .@matrix[0],
		1, 2, 3,
		4, 5, 6,
		7, 8, 9;
	
	// ══════════════════════════════════════════════════════
	// SHOW MATRIX
	// ══════════════════════════════════════════════════════
	
	mes "[Matrix Ops]";
	mes "^00FF00Original Matrix:^000000";
	
	for (.@i = 0; .@i < 3; .@i++) {
		.@line$ = "";
		for (.@j = 0; .@j < 3; .@j++) {
			.@index = .@i * 3 + .@j;
			.@line$ += .@matrix[.@index] + " ";
		}
		mes .@line$;
	}
	
	next;
	
	// ══════════════════════════════════════════════════════
	// OPERATIONS
	// ══════════════════════════════════════════════════════
	
	.@choice = select(
		"Sum all:" +
		"Multiply all by 2:" +
		"Transpose matrix:" +
		"Main diagonal"
	);
	
	switch (.@choice) {
		case 1:  // ═══ SUM ALL ═══
			.@sum = 0;
			
			for (.@i = 0; .@i < 3; .@i++) {
				for (.@j = 0; .@j < 3; .@j++) {
					.@index = .@i * 3 + .@j;
					.@sum += .@matrix[.@index];
				}
			}
			
			mes "[Matrix Ops]";
			mes "^00FF00Sum of all:^000000 " + .@sum;
			break;
		
		case 2:  // ═══ MULTIPLY ×2 ═══
			mes "[Matrix Ops]";
			mes "^00FF00Matrix × 2:^000000";
			
			for (.@i = 0; .@i < 3; .@i++) {
				.@line$ = "";
				for (.@j = 0; .@j < 3; .@j++) {
					.@index = .@i * 3 + .@j;
					.@value = .@matrix[.@index] * 2;
					.@line$ += .@value + " ";
				}
				mes .@line$;
			}
			break;
		
		case 3:  // ═══ TRANSPOSE ═══
			mes "[Matrix Ops]";
			mes "^00FF00Transposed Matrix:^000000";
			mes "(rows ↔ columns)";
			
			for (.@i = 0; .@i < 3; .@i++) {
				.@line$ = "";
				for (.@j = 0; .@j < 3; .@j++) {
					// Swap i and j
					.@index = .@j * 3 + .@i;
					.@line$ += .@matrix[.@index] + " ";
				}
				mes .@line$;
			}
			/*
			Original:    Transposed:
			1 2 3        1 4 7
			4 5 6   →    2 5 8
			7 8 9        3 6 9
			*/
			break;
		
		case 4:  // ═══ DIAGONAL ═══
			mes "[Matrix Ops]";
			mes "^00FF00Main Diagonal:^000000";
			
			.@diagonal$ = "";
			for (.@i = 0; .@i < 3; .@i++) {
				.@index = .@i * 3 + .@i;  // [0,0], [1,1], [2,2]
				.@diagonal$ += .@matrix[.@index] + " ";
			}
			
			mes .@diagonal$;
			mes "(1, 5, 9)";
			break;
	}
	
	close;
}
```

---

## 🎮 Example 5: Tic-Tac-Toe Game

```javascript
//═══════════════════════════════════════════════════════════
// COMPLETE TIC-TAC-TOE GAME
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Tic-Tac-Toe	4_M_04	{
	
	mes "[Tic-Tac-Toe]";
	mes "Let's play!";
	mes "You (X) vs Computer (O)";
	next;
	
	// ══════════════════════════════════════════════════════
	// INITIALIZE 3x3 BOARD
	// ══════════════════════════════════════════════════════
	
	// 0=empty, 1=X (player), 2=O (CPU)
	deletearray @board[0], 9;
	
	.@turn = 1;  // Player starts
	.@moves = 0;
	.@winner = 0;
	
	// ══════════════════════════════════════════════════════
	// GAME LOOP
	// ══════════════════════════════════════════════════════
	
	while (.@moves < 9 && .@winner == 0) {
		// ══════════════════════════════════════════════════
		// SHOW BOARD (NESTED LOOPS)
		// ══════════════════════════════════════════════════
		
		mes "[Tic-Tac-Toe]";
		mes "^00FF00Board:^000000";
		mes "═════════";
		
		for (.@i = 0; .@i < 3; .@i++) {
			.@line$ = "";
			
			for (.@j = 0; .@j < 3; .@j++) {
				.@index = .@i * 3 + .@j;
				
				if (@board[.@index] == 0) {
					.@line$ += (.@index + 1) + " ";  // Show number
				}
				else if (@board[.@index] == 1) {
					.@line$ += "^0000FFX^000000 ";  // Player
				}
				else {
					.@line$ += "^FF0000O^000000 ";  // CPU
				}
				
				if (.@j < 2) .@line$ += "│ ";
			}
			
			mes .@line$;
			if (.@i < 2) mes "─────────";
		}
		
		next;
		
		// ══════════════════════════════════════════════════
		// PLAYER TURN
		// ══════════════════════════════════════════════════
		
		if (.@turn == 1) {
			mes "[Tic-Tac-Toe]";
			mes "Your turn! Choose position (1-9):";
			next;
			
			input .@pos, 1, 9;
			.@index = .@pos - 1;
			
			// Check if position is empty
			if (@board[.@index] != 0) {
				mes "[Tic-Tac-Toe]";
				mes "^FF0000Position occupied!^000000";
				next;
				continue;
			}
			
			@board[.@index] = 1;  // X
			.@turn = 2;
			.@moves++;
		}
		
		// ══════════════════════════════════════════════════
		// COMPUTER TURN
		// ══════════════════════════════════════════════════
		
		else {
			// CPU: Choose random empty position
			.@attempts = 0;
			
			do {
				.@cpu_pos = rand(0, 8);
				.@attempts++;
			} while (@board[.@cpu_pos] != 0 && .@attempts < 100);
			
			if (.@attempts < 100) {
				@board[.@cpu_pos] = 2;  // O
				
				mes "[Tic-Tac-Toe]";
				mes "CPU played at position " + (.@cpu_pos + 1) + "!";
				next;
				
				.@turn = 1;
				.@moves++;
			}
		}
		
		// ══════════════════════════════════════════════════
		// CHECK VICTORY (NESTED LOOPS)
		// ══════════════════════════════════════════════════
		
		// Rows
		for (.@i = 0; .@i < 3; .@i++) {
			.@a = @board[.@i * 3];
			.@b = @board[.@i * 3 + 1];
			.@c = @board[.@i * 3 + 2];
			
			if (.@a != 0 && .@a == .@b && .@b == .@c) {
				.@winner = .@a;
				break;
			}
		}
		
		// Columns
		if (.@winner == 0) {
			for (.@j = 0; .@j < 3; .@j++) {
				.@a = @board[.@j];
				.@b = @board[.@j + 3];
				.@c = @board[.@j + 6];
				
				if (.@a != 0 && .@a == .@b && .@b == .@c) {
					.@winner = .@a;
					break;
				}
			}
		}
		
		// Diagonals
		if (.@winner == 0) {
			// Main
			if (@board[0] != 0 && @board[0] == @board[4] && @board[4] == @board[8]) {
				.@winner = @board[0];
			}
			// Secondary
			else if (@board[2] != 0 && @board[2] == @board[4] && @board[4] == @board[6]) {
				.@winner = @board[2];
			}
		}
	}
	
	// ══════════════════════════════════════════════════════
	// FINAL RESULT
	// ══════════════════════════════════════════════════════
	
	// Show final board
	mes "[Tic-Tac-Toe]";
	mes "^FFD700GAME OVER^000000";
	mes "═════════";
	
	for (.@i = 0; .@i < 3; .@i++) {
		.@line$ = "";
		for (.@j = 0; .@j < 3; .@j++) {
			.@index = .@i * 3 + .@j;
			if (@board[.@index] == 1) .@line$ += "^0000FFX^000000 ";
			else if (@board[.@index] == 2) .@line$ += "^FF0000O^000000 ";
			else .@line$ += "- ";
			if (.@j < 2) .@line$ += "│ ";
		}
		mes .@line$;
		if (.@i < 2) mes "─────────";
	}
	
	next;
	
	if (.@winner == 1) {
		emotion e_no1;
		mes "[Tic-Tac-Toe]";
		mes "^00FF00YOU WON!^000000";
	}
	else if (.@winner == 2) {
		emotion e_sob;
		mes "[Tic-Tac-Toe]";
		mes "^FF0000CPU WON!^000000";
	}
	else {
		mes "[Tic-Tac-Toe]";
		mes "^FFD700DRAW!^000000";
	}
	
	close;
}
```

---

## 📚 Summary

You learned:

✅ **Nested loops** - Loop within loop  
✅ **2D structures** - Matrices and grids  
✅ **Visual patterns** - Triangles, pyramids  
✅ **Multiple iterations** - N × M times  
✅ **Matrix processing** - Sum, transpose  
✅ **Complex games** - Tic-tac-toe  
✅ **Performance** - Beware of O(n²)  

### Mastery Checklist

- [ ] Understand nested loop execution?
- [ ] Can create visual patterns?
- [ ] Process matrices correctly?
- [ ] Use indices [i][j] correctly?
- [ ] Know O(n²) complexity?
- [ ] Can do 3+ nesting levels?

### Computational Complexity

```
Simple loop:         O(n)      - Linear
Double loop:         O(n²)     - Quadratic
Triple loop:         O(n³)     - Cubic

Example with n=10:
O(n)   = 10 iterations
O(n²)  = 100 iterations
O(n³)  = 1000 iterations

⚠️ Beware of deep loops!
```

### Templates

```javascript
// TEMPLATE: Simple grid
for (.@i = 0; .@i < ROWS; .@i++) {
    for (.@j = 0; .@j < COLS; .@j++) {
        // [.@i, .@j]
    }
}

// TEMPLATE: Matrix in 1D array
.@index = .@i * COLS + .@j;
.@value = .@matrix[.@index];

// TEMPLATE: Growing pattern
for (.@i = 1; .@i <= N; .@i++) {
    for (.@j = 1; .@j <= .@i; .@j++) {
        // Prints .@i times
    }
}

// TEMPLATE: 3 levels
for (.@x = 0; .@x < X; .@x++) {
    for (.@y = 0; .@y < Y; .@y++) {
        for (.@z = 0; .@z < Z; .@z++) {
            // [.@x, .@y, .@z]
        }
    }
}
```

---

**[→ Next Lesson: Loop Optimization](lesson-10-loop-optimization.md)**

[← Previous Lesson](lesson-08-break-continue.md) | [Back to Module](README.md)
