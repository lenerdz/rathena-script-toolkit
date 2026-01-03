# Lesson 04: Development Tools and Debugging

## 🎯 Lesson Objective

Configure a professional development environment with the best tools to write, test and debug rAthena scripts.

**Estimated duration:** 1 hour  
**Level:** Beginner  
**Type:** Practical

---

## 📖 Why Does This Matter?

Imagine trying to build a house with just your bare hands. Technically possible? Maybe. Efficient? No way! 

**Right tools** = Work 10x faster + fewer errors

### Real World Analogy

```
CARPENTER:                SCRIPTER:
├─ Hammer                 ├─ Code editor
├─ Saw                    ├─ Syntax highlighting
├─ Measuring tape         ├─ Auto-complete
├─ Level                  ├─ Error console
└─ Square                 └─ Git
```

You **can** use basic Notepad, but it's like cutting wood with a butter knife!

---

## 💡 Code Editors

### 1. Visual Studio Code (RECOMMENDED) ⭐

```
✓ Free and open-source
✓ Powerful extensions
✓ Syntax highlighting
✓ Intelligent auto-complete
✓ Integrated Git
✓ Built-in terminal
✓ Multi-cursor
✓ Light and fast

DOWNLOAD: https://code.visualstudio.com/
```

**Why is VS Code the best?**

```
NOTEPAD:                  VS CODE:
├─ Plain text             ├─ Colors = easy to read
├─ No auto-complete       ├─ Auto-complete
├─ No error indication    ├─ Shows errors
├─ Search = Ctrl+F        ├─ Advanced search
└─ 1 file at a time       └─ Entire workspace
```

### 2. Sublime Text

```
✓ Very fast
✓ Clean interface
✓ Extensions via Package Control
✗ Paid ($99, unlimited trial)

DOWNLOAD: https://www.sublimetext.com/
```

### 3. Notepad++

```
✓ Free
✓ Lightweight
✓ Basic syntax highlighting
✗ Fewer features than VS Code
✗ Windows only

DOWNLOAD: https://notepad-plus-plus.org/
```

### 4. Atom (discontinued)

```
✗ Project discontinued in 2022
✗ Use VS Code (same creator)
```

---

## 🔧 Configuring VS Code for rAthena

### Step 1: Install VS Code

```
1. Download: https://code.visualstudio.com/
2. Run the installer
3. Check all options:
   ✓ Add "Open with Code" to context menu
   ✓ Add to PATH
   ✓ Register Code as editor for supported files
4. Install
```

### Step 2: Open Workspace

```
1. Open VS Code
2. File → Open Folder
3. Select: C:\rathena (or ~/rathena)
4. Click "Select Folder"
```

Now you see the entire rAthena structure in the sidebar!

### Step 3: Essential Extensions

**Installing extensions:**

```
1. Click the extensions icon (squares)
   Or press: Ctrl+Shift+X

2. Search and install each one:
```

#### 3.1 - C/C++ (Microsoft)

```
ID: ms-vscode.cpptools

WHY: rAthena is written in C++
BENEFITS: 
- Syntax highlighting for .cpp/.h
- C code auto-complete
```

#### 3.2 - Better Comments

```
ID: aaron-bond.better-comments

WHY: Colored comments
BENEFITS:
// Normal comment
// ! Red alert
// ? Blue question
// TODO: Yellow task
// * Green highlight
```

#### 3.3 - Bracket Pair Colorizer 2

```
ID: CoenraadS.bracket-pair-colorizer-2

WHY: See pairs of { } [ ] ( )
BENEFITS: Each pair has different color
```

#### 3.4 - GitLens

```
ID: eamodio.gitlens

WHY: Git superpowers
BENEFITS:
- View change history
- Who edited each line
- Compare versions
```

#### 3.5 - Code Spell Checker

```
ID: streetsidesoftware.code-spell-checker

WHY: Check spelling
BENEFITS: Underlines typing errors
```

### Step 4: VS Code Settings

**Open settings:** Ctrl+, (comma)

**Recommended settings:**

```json
{
  // Tabs vs Spaces
  "editor.insertSpaces": false,
  "editor.detectIndentation": true,
  
  // Visual
  "editor.fontSize": 14,
  "editor.lineNumbers": "on",
  "editor.minimap.enabled": true,
  
  // Auto-save
  "files.autoSave": "afterDelay",
  "files.autoSaveDelay": 1000,
  
  // Encoding (important!)
  "files.encoding": "utf8",
  
  // Terminal
  "terminal.integrated.fontSize": 12,
  
  // Git
  "git.enableSmartCommit": true,
  "git.confirmSync": false
}
```

**How to apply:**

```
1. Ctrl+Shift+P
2. Type: "Open Settings (JSON)"
3. Paste the settings above
4. Save (Ctrl+S)
```

### Step 5: Syntax Highlighting for Scripts

VS Code doesn't recognize `.txt` as code by default. Let's configure:

**Method 1: Global Association**

```
1. Ctrl+Shift+P
2. Type: "Change Language Mode"
3. Select: "JavaScript"
4. Click: "Configure File Association for '.txt'"
5. Select: "JavaScript"
```

Now all `.txt` in `npc/` will have JavaScript syntax highlighting (similar to rAthena script)!

**Method 2: Per File**

```
1. Open a .txt script
2. Bottom right corner click "Plain Text"
3. Select "JavaScript"
```

---

## 🐛 Debugging: Map-Server Console

### What is the Console?

```
When map-server.exe is running, the window
shows EVERYTHING that happens:

- Loaded scripts
- Parse errors
- Executed commands
- Warnings
- Custom logs
```

### How to Read the Console

**Common messages:**

```
[Status]: Server is ready and listening on port 5121.
→ Server started successfully!

[Info]: Loading NPC file: npc/custom/test.txt
→ Loading your script

[Warning]: NPC 'MyNPC' is overriding another NPC.
→ Warning: Duplicate NPC

[Error]: script error in file 'npc/custom/test.txt'
→ ERROR in your script!

[Debug]: mes: Hello world
→ Command executed (if debug active)
```

### Log Levels

**File:** `conf/map_athena.conf` (or import)

```ini
// Console level
console_silent: 0

// 0 = Show everything
// 1 = Hide [Info]
// 2 = Hide [Info] and [Status]
// 3 = Only [Error]
```

**For development:** Use `0` (see everything)  
**For production:** Use `1` or `2` (less cluttered)

---

## 🔍 Debugging Techniques

### 1. debugmes - Your Best Friend

```javascript
// Use debugmes to see variable values

.@hp = 100;
.@sp = 50;

debugmes "HP: " + .@hp;  // Appears in console!
debugmes "SP: " + .@sp;

debugmes "Checkpoint 1";  // Know where code reached
// code...
debugmes "Checkpoint 2";
```

**Console output:**

```
[Debug]: HP: 100
[Debug]: SP: 50
[Debug]: Checkpoint 1
[Debug]: Checkpoint 2
```

### 2. dispbottom - In-Game Debug

```javascript
// Shows message on player's screen

.@count = 10;
dispbottom "Count value: " + .@count;

// Appears at bottom of screen (yellow)
```

### 3. Strategic Comments

```javascript
// ✓ GOOD: Comment blocks during testing

mes "Hello!";
next;

// TEMPORARILY DISABLED FOR TESTING
/*
if (.@error) {
	mes "Error happened!";
	close;
}
*/

mes "Continuing...";
close;
```

### 4. Test Incrementally

```
❌ BAD:
Write 200 lines → test
   (50 errors, don't know where!)

✓ GOOD:
Write 10 lines → test → OK
Write 10 more → test → OK
Write 10 more → test → OK
```

### 5. Parse Errors - How to Understand

**Error example:**

```
[Error]: script error in file 'npc/custom/test.txt' line 5
    mes "Hello
        ^
```

**Translating:**

```
- File: npc/custom/test.txt
- Line: 5
- Problem: ^ indicates where
- Cause: Unclosed string (missing ")
```

**Common errors:**

```
ERROR: Missing ';'
CAUSE: Forgot semicolon
SOLUTION: Add ; at end of line

ERROR: Unexpected '}'
CAUSE: Extra brace or missing opening {
SOLUTION: Count {}: must be equal

ERROR: Undefined function
CAUSE: Wrong command name
SOLUTION: Check script_commands.txt

ERROR: Label not found
CAUSE: goto to non-existent label
SOLUTION: Define label with L_Name:
```

---

## 🛠️ Auxiliary Tools

### 1. MySQL Workbench

```
WHAT: Graphical interface for MySQL
USE: View/edit database easily

DOWNLOAD: Already comes with MySQL Installer
```

**How to use:**

```
1. Open MySQL Workbench
2. Connect to local server
3. Database → ragnarok
4. View tables:
   - login (accounts)
   - char (characters)
   - inventory (items)
```

**Useful queries:**

```sql
-- View all accounts
SELECT * FROM login;

-- View characters of an account
SELECT * FROM char WHERE account_id = 2000000;

-- View character inventory
SELECT * FROM inventory WHERE char_id = 150000;

-- Create GM account
INSERT INTO login (userid, user_pass, sex, group_id) 
VALUES ('test', 'test', 'M', 99);
```

### 2. Git for Windows

```
WHAT: Version control
USE: Save change history

DOWNLOAD: https://git-scm.com/
```

**Essential commands:**

```bash
# View changes
git status

# Add files
git add npc/custom/

# Save commit
git commit -m "Added Healer NPC"

# View history
git log

# Revert to previous version
git checkout HEAD~1 npc/custom/test.txt

# Create branch for testing
git checkout -b test-new-feature
```

### 3. NEMO Patcher

```
WHAT: RO client patcher
USE: Modify ragexe

DOWNLOAD: https://github.com/MStr3am/NEMO
```

**Useful patches:**

```
✓ Disable Packet Encryption
✓ Increase Zoom Out Max
✓ Use Custom Window Title
✓ Disable Ragexok/Gravity Logo
✓ Load Custom lua file
```

### 4. GRF Editor

```
WHAT: .grf file editor
USE: Modify client resources

DOWNLOAD: http://www.grf-editor.net/
```

### 5. ROBrowser (Web Client)

```
WHAT: RO client in browser
USE: Test without installing client

GITHUB: https://github.com/vthibault/roBrowser
```

---

## ⌨️ Productivity Shortcuts

### VS Code Essentials

```
Ctrl+P          → Find file quickly
Ctrl+Shift+F    → Search in all files
Ctrl+/          → Comment/uncomment line
Ctrl+D          → Select next occurrence
Alt+↑/↓         → Move line up/down
Ctrl+Shift+K    → Delete line
Ctrl+Space      → Trigger auto-complete
F12             → Go to definition
Alt+F12         → Peek definition
Ctrl+`          → Open integrated terminal
```

### Multi-Cursor (Superpower!)

```
Alt+Click       → Add cursor
Ctrl+Alt+↑/↓    → Cursor above/below
Ctrl+Shift+L    → Cursor on all occurrences

EXAMPLE:
You have:
  mes "Hello";
  mes "World";
  mes "Test";

Want to add next; after each:
1. Select "mes"
2. Ctrl+Shift+L (selects all)
3. End (go to end of line)
4. Type: " next;"

Result:
  mes "Hello"; next;
  mes "World"; next;
  mes "Test"; next;
```

---

## 📚 Lesson Summary

You learned:

✅ **Editors**: VS Code is best for rAthena  
✅ **Extensions**: 5 essential extensions  
✅ **Configuration**: Optimized settings  
✅ **Console**: How to read map-server logs  
✅ **Debug**: debugmes, dispbottom, parse errors  
✅ **Tools**: MySQL Workbench, Git, NEMO  
✅ **Shortcuts**: 10x productivity  

### Environment Checklist

- [ ] VS Code installed and configured?
- [ ] Essential extensions installed?
- [ ] Syntax highlighting working?
- [ ] Map-server console visible?
- [ ] MySQL Workbench working?
- [ ] Know how to use debugmes?

If YES to all → **Professional environment ready!** 🎉

---

## 🔗 Next Steps

**Next Lesson:** Anatomy of a Script

Finally we'll **dissect code**:
- Top-level syntax
- Runtime syntax
- Fundamental commands
- Complete structure of an NPC

**Prepare for:** Writing your first real code!

---

**[→ Next Lesson: Anatomy of a Script](lesson-05-script-anatomy.md)**

[← Previous Lesson](lesson-03-file-structure.md) | [Back to Module](README.md)

