# Lesson 02: Environment Installation and Configuration

## 🎯 Lesson Objective

Transform your computer into a complete rAthena development environment, with a functional server ready to test your scripts.

**Estimated duration:** 2 hours  
**Level:** Beginner  
**Type:** Practical (hands-on)

---

## 📖 Why Does This Matter?

Imagine you want to learn to cook. You can read recipes all day, but until you set up your kitchen (stove, pans, ingredients), **you don't really cook**.

This lesson is **setting up your development kitchen**:
- Server = Your "stove"
- Database = Your "fridge" (stores ingredients)
- Client = Your "plate" (where you see the result)
- Scripts = Your "recipes"

### Real World Analogy

Think of a **science laboratory**:

```
LABORATORY:                 RATHENA DEVELOPMENT:
├─ Workbench                ├─ rAthena Server
├─ Equipment                ├─ MySQL Database
├─ Microscope               ├─ RO Client
├─ Reagents                 ├─ Code editor
└─ Notebook                 └─ Git (versioning)
```

Without the lab set up, you don't experiment. Without the environment configured, you don't program!

---

## 💡 Process Overview

### Complete Roadmap

```
┌────────────────────────────────────────┐
│  STEP 1: Prerequisites                 │
│  ├─ Git                                │
│  ├─ Visual Studio (Windows) or GCC    │
│  └─ MySQL                              │
└────────────────────────────────────────┘
           ↓
┌────────────────────────────────────────┐
│  STEP 2: Download rAthena              │
│  └─ Clone from GitHub                  │
└────────────────────────────────────────┘
           ↓
┌────────────────────────────────────────┐
│  STEP 3: Configure MySQL               │
│  ├─ Create database                    │
│  ├─ Create user                        │
│  └─ Import SQL structure               │
└────────────────────────────────────────┘
           ↓
┌────────────────────────────────────────┐
│  STEP 4: Configure rAthena             │
│  ├─ Database connection                │
│  ├─ Server name                        │
│  └─ Communication ports                │
└────────────────────────────────────────┘
           ↓
┌────────────────────────────────────────┐
│  STEP 5: Compile                       │
│  └─ Generate executables               │
└────────────────────────────────────────┘
           ↓
┌────────────────────────────────────────┐
│  STEP 6: Run Servers                   │
│  ├─ login-server                       │
│  ├─ char-server                        │
│  └─ map-server                         │
└────────────────────────────────────────┘
           ↓
┌────────────────────────────────────────┐
│  STEP 7: Configure Client              │
│  └─ Connect to local server            │
└────────────────────────────────────────┘
           ↓
┌────────────────────────────────────────┐
│  STEP 8: Create GM Account             │
│  └─ Administrative access              │
└────────────────────────────────────────┘
           ↓
┌────────────────────────────────────────┐
│  STEP 9: First Test NPC                │
│  └─ Validate everything works!         │
└────────────────────────────────────────┘
           ↓
        ✅ READY!
```

Seems like a lot? We'll go step by step, with screenshots and troubleshooting!

---

## 🔧 STEP 1: Install Prerequisites

### For Windows

**1.1 - Git for Windows**

```
WHAT IS IT: Version control system
WHY YOU NEED IT: Download and update rAthena

DOWNLOAD: https://git-scm.com/download/win

INSTALLATION:
1. Run the installer
2. Leave default options
3. Click "Next" until finished

TEST:
Open cmd and type: git --version
Expected output: git version 2.43.0 (or similar)
```

**1.2 - Visual Studio 2022 Community**

```
WHAT IS IT: C++ IDE and compiler
WHY YOU NEED IT: Compile rAthena source code

DOWNLOAD: https://visualstudio.microsoft.com/downloads/

INSTALLATION:
1. Run the installer
2. Select "Desktop development with C++"
3. On the right, check:
   ✓ MSVC v143
   ✓ Windows 10 SDK
   ✓ C++ CMake tools
4. Click "Install" (~4GB download)

TIME: 15-30 minutes
```

**1.3 - MySQL Server 8.0**

```
WHAT IS IT: Database management system
WHY YOU NEED IT: Store accounts, characters, items

DOWNLOAD: https://dev.mysql.com/downloads/installer/

INSTALLATION:
1. Download "mysql-installer-community-8.0.XX.X.msi"
2. Run the installer
3. Choose "Developer Default"
4. Next → Next → Execute (downloads components)
5. On "Accounts and Roles" screen:
   Root Password: ragnarok
   (WRITE THIS DOWN!)
6. Next → Execute → Finish

INSTALLED COMPONENTS:
✓ MySQL Server
✓ MySQL Workbench (GUI)
✓ MySQL Shell
```

### For Linux (Ubuntu/Debian)

```bash
# Update system
sudo apt-get update && sudo apt-get upgrade -y

# Install dependencies
sudo apt-get install -y \
    git \
    make \
    gcc \
    g++ \
    libmysqlclient-dev \
    zlib1g-dev \
    libpcre3-dev \
    mysql-server

# Test installation
git --version
gcc --version
mysql --version
```

---

## 📥 STEP 2: Download rAthena

### Via Git (Recommended)

**Windows:**

```bash
# Open Git Bash (Start → Git Bash)

# Navigate to where you want to install
cd C:/Users/YourUsername/Documents

# Clone the repository
git clone https://github.com/rathena/rathena.git

# Enter the folder
cd rathena
```

**Linux:**

```bash
# Choose a directory
cd ~/

# Clone
git clone https://github.com/rathena/rathena.git
cd rathena
```

### Git Advantages

```
✓ EASY TO UPDATE:
  git pull

✓ VERSION CONTROL:
  Rollback to previous version if something breaks

✓ CONTRIBUTE:
  Submit improvements to the project
```

### Direct Download (Alternative)

If you don't want to use Git:

1. Go to: https://github.com/rathena/rathena
2. Click "Code" → "Download ZIP"
3. Extract to `C:/rathena/`

**Disadvantage:** Updating requires downloading everything again.

---

## 🗄️ STEP 3: Configure MySQL

### 3.1 - Create Database

**Via MySQL Workbench (Windows):**

```
1. Open MySQL Workbench
2. Connect to local server
   (click on "Local instance MySQL80" connection)
3. Enter password: ragnarok
4. In menu: Database → Create Schema
5. Name: ragnarok
6. Click "Apply"
```

**Via Command Line:**

```bash
# Open MySQL Shell or cmd
mysql -u root -p

# Enter password: ragnarok

# At mysql> prompt, execute:
CREATE DATABASE ragnarok;
exit;
```

### 3.2 - Create User

```sql
# Connect to MySQL
mysql -u root -p

# Execute these commands:
CREATE USER 'ragnarok'@'localhost' IDENTIFIED BY 'ragnarok';
GRANT ALL PRIVILEGES ON ragnarok.* TO 'ragnarok'@'localhost';
FLUSH PRIVILEGES;
exit;
```

**What we did:**

```
User: ragnarok
Password: ragnarok
Permissions: Everything on 'ragnarok' database
```

### 3.3 - Import SQL Structure

rAthena comes with SQL files that create all necessary tables.

**Location:** `rathena/sql-files/`

```bash
# Navigate to rAthena folder
cd C:/rathena  # or ~/rathena on Linux

# Import each file
mysql -u ragnarok -p ragnarok < sql-files/main.sql
mysql -u ragnarok -p ragnarok < sql-files/logs.sql
mysql -u ragnarok -p ragnarok < sql-files/item_db.sql
mysql -u ragnarok -p ragnarok < sql-files/item_db_re.sql
mysql -u ragnarok -p ragnarok < sql-files/mob_db.sql
mysql -u ragnarok -p ragnarok < sql-files/mob_db_re.sql

# Password: ragnarok (when prompted)
```

**Via MySQL Workbench:**

```
1. File → Open SQL Script
2. Select sql-files/main.sql
3. Click the lightning bolt (Execute)
4. Repeat for each .sql file
```

### Verify Success

```sql
mysql -u ragnarok -p ragnarok

# At prompt:
SHOW TABLES;

# Expected output (partial):
+----------------------+
| Tables_in_ragnarok   |
+----------------------+
| login                |
| char                 |
| inventory            |
| guild                |
| party                |
... (60+ tables)
+----------------------+
```

✅ If you see tables, success!

---

## ⚙️ STEP 4: Configure rAthena

Now we'll tell rAthena how to connect to MySQL.

### 4.1 - Database Connection

**File:** `conf/import/inter_conf.txt`

```ini
// ════════════════════════════════════════
// DATABASE CONFIGURATION
// ════════════════════════════════════════

// Main connection
sql.db_hostname: 127.0.0.1
sql.db_port: 3306
sql.db_username: ragnarok
sql.db_password: ragnarok
sql.db_database: ragnarok

// Log database (same settings)
log_db_hostname: 127.0.0.1
log_db_port: 3306
log_db_username: ragnarok
log_db_password: ragnarok
log_db_database: ragnarok
```

**Explanation:**

```
127.0.0.1 = localhost (your PC)
3306 = MySQL default port
ragnarok = user we created
ragnarok = password we set
ragnarok = database name
```

### 4.2 - Char Server Configuration

**File:** `conf/import/char_conf.txt`

```ini
// Server name (appears in client)
server_name: MyServer

// Starting position for new characters
start_point: new_1-1,53,111:new_2-1,53,111:new_3-1,53,111

// Allow character creation
max_char_num: 9

// Experience rate
exp_rate: 100
job_exp_rate: 100
```

### 4.3 - Map Server Configuration

**File:** `conf/import/map_conf.txt`

```ini
// Communication with Char Server
userid: s1
passwd: p1

// Map Server port
map_port: 5121

// Server name (must match char_conf.txt)
server_name: MyServer
```

**Why these settings?**

```
userid/passwd: Security between servers
               (login ↔ char ↔ map)

map_port: Where client connects
          (default 5121)

server_name: MUST be IDENTICAL in char_conf
             and map_conf, or it won't connect!
```

---

## 🔨 STEP 5: Compile

### Windows - Via Visual Studio

```
1. Navigate to rAthena folder
2. Open file: rAthena.sln
   (Visual Studio will open automatically)

3. At top of window:
   Change "Debug" to → "Release"
   Change "x86" to → "x64"

4. Menu: Build → Build Solution
   Or press: Ctrl + Shift + B

5. Wait for compilation (~5-10 minutes)

6. Check in root folder:
   ✓ login-server.exe
   ✓ char-server.exe
   ✓ map-server.exe
```

**During compilation you'll see:**

```
1>------ Build started: Project: login-server ------
2>------ Build started: Project: char-server ------
3>------ Build started: Project: map-server ------

... (many lines) ...

========== Build: 3 succeeded, 0 failed ==========
```

✅ **"3 succeeded"** = Success!

### Linux - Via Make

```bash
cd ~/rathena

# Configure
./configure

# Clean old compilations (if any)
make clean

# Compile everything
make server

# Wait ~5-10 minutes

# Verify generated files
ls -lh login-server char-server map-server
```

**Expected output:**

```
-rwxr-xr-x 1 user user 2.1M login-server
-rwxr-xr-x 1 user user 3.4M char-server
-rwxr-xr-x 1 user user 8.9M map-server
```

---

## 🚀 STEP 6: Run Servers

### Windows

**Method 1: 3 CMD Windows**

```bash
# Window 1 - Login Server
cd C:\rathena
login-server.exe

# Window 2 - Char Server
cd C:\rathena
char-server.exe

# Window 3 - Map Server
cd C:\rathena
map-server.exe
```

**Method 2: .bat File (automated)**

Create `start-server.bat` in rAthena folder:

```batch
@echo off
title Login Server
start "Login Server" login-server.exe
timeout /t 2
start "Char Server" char-server.exe
timeout /t 2
start "Map Server" map-server.exe
```

Now just double-click `start-server.bat`!

### Linux

**Method 1: Separate Terminals**

```bash
# Terminal 1
cd ~/rathena
./login-server

# Terminal 2
cd ~/rathena
./char-server

# Terminal 3
cd ~/rathena
./map-server
```

**Method 2: Screen/Tmux (Background)**

```bash
# With screen
screen -dmS login ./login-server
screen -dmS char ./char-server
screen -dmS map ./map-server

# View logs
screen -r login  # Ctrl+A+D to exit
```

### Expected Outputs

**Login Server:**

```
[Status]: Server is 'ready' and listening on port 6900.
```

**Char Server:**

```
[Status]: The char-server is ready (Server is listening on the port 6121).
```

**Map Server:**

```
[Status]: Server is 'ready' and listening on port 5121.
[Status]: Loaded 1355 maps.
```

✅ If you see these messages, it's working!

---

## 🎮 STEP 7: Configure Client

### Download RO Client

You need a Ragnarok Online client. Options:

```
OPTION 1: kRO (Korean Ragnarok Official)
✓ Compatible with rAthena
✓ Frequent updates
✗ Korean text (irrelevant for testing)

OPTION 2: iRO (International RO)
✓ English text
✓ Stable
✗ May be older

OPTION 3: Custom server client
✓ Already configured
✓ May have extra features
```

**For learning, any will work!**

### Configure clientinfo.xml

**Location:** `data/clientinfo.xml` (inside client folder)

```xml
<?xml version="1.0" encoding="euc-kr"?>
<clientinfo>
    <servicetype>korea</servicetype>
    <servertype>primary</servertype>
    <connection>
        <display>MyServer</display>
        <address>127.0.0.1</address>
        <port>6900</port>
        <version>55</version>
        <langtype>1</langtype>
    </connection>
</clientinfo>
```

**Important fields:**

```
display: Name that appears on screen
address: 127.0.0.1 (local) or server IP
port: 6900 (Login Server)
version: Leave 55 (compatible with most)
```

### Patch Client (if necessary)

Some clients need patches. Use **NEMO Patcher**:

```
DOWNLOAD: https://github.com/MStr3am/NEMO

ESSENTIAL PATCHES:
✓ Disable Packet Encryption
✓ Use Custom Window Title
✓ Ignore Missing Palette Files
✓ Remove Gravity Ads
✓ Extend Chat Box
```

---

## 👤 STEP 8: Create GM Account

### Via SQL (Recommended)

```sql
# Connect to MySQL
mysql -u ragnarok -p ragnarok

# Create admin account
INSERT INTO login (userid, user_pass, sex, group_id) 
VALUES ('admin', 'admin', 'M', 99);

# Confirm
SELECT * FROM login WHERE userid = 'admin';

exit;
```

**What we created:**

```
Username: admin
Password: admin
Gender: M (Male)
GM Level: 99 (full access)
```

### GM Levels

```
LEVEL 0: Normal player
LEVEL 1-9: Helper (basic commands)
LEVEL 10-49: Moderator (kick, jail)
LEVEL 50-98: GM (spawn, item)
LEVEL 99: Admin (everything!)
```

---

## ✅ STEP 9: Final Test

### 9.1 - Connect to Server

```
1. Run the 3 servers (login, char, map)
2. Run RO client
3. On login screen:
   Username: admin
   Password: admin
4. Click "Connect"
```

If it connects → ✅ Success!

### 9.2 - Create Character

```
1. Click "Create"
2. Choose:
   - Character name
   - Hair style/color
   - Gender
3. Click "OK"
4. Enter the game
```

### 9.3 - Test GM Commands

```
Type in chat (open with Enter):

@go 0           → Go to Prontera
@item 501 10    → 10x Red Potion
@blvl 99        → Level 99
@jlvl 50        → Job level 50
@reloadscript   → Reload scripts
@commands       → See all commands
```

If commands work → ✅ You're a GM!

### 9.4 - Create Test NPC

**File:** `npc/custom/test.txt`

```javascript
prontera,150,150,4	script	MyFirstNPC	1_M_01	{
	mes "[Test]";
	mes "Hello, ^0000FF" + strcharinfo(0) + "^000000!";
	mes " ";
	mes "If you're seeing this,";
	mes "your server is 100% functional!";
	close;
}
```

**Load the script:**

1. Edit `npc/scripts_custom.conf`
2. Add the line:
   ```
   npc: npc/custom/test.txt
   ```
3. Save
4. In game, type: `@reloadscript`
5. Go to Prontera (150,150)
6. Click the NPC

If it appears and talks → 🎉 **EVERYTHING WORKING!**

---

## ⚠️ Troubleshooting

### Error: "Can't connect to MySQL"

**Cause:** MySQL not running or wrong configuration.

**Solution:**

```
1. Check if MySQL is active:
   Windows: Services.msc → MySQL80 → Started
   Linux: sudo systemctl status mysql

2. Test manual connection:
   mysql -u ragnarok -p
   (password: ragnarok)

3. Check inter_conf.txt:
   - Correct IP (127.0.0.1)
   - Correct user/password
```

### Error: "Address already in use"

**Cause:** Port already being used by another process.

**Solution:**

```
Windows:
netstat -ano | findstr :6900
taskkill /PID <number> /F

Linux:
netstat -tulpn | grep 6900
kill -9 <PID>
```

### Error: "Failed to connect to server"

**Cause:** Incorrect clientinfo.xml or server not running.

**Solution:**

```
1. Confirm login-server is active
2. Check clientinfo.xml:
   - IP: 127.0.0.1
   - Port: 6900
3. Firewall may be blocking
```

### Error: "Parse error" when loading NPC

**Cause:** Incorrect syntax in script.

**Solution:**

```
1. Check TABs vs spaces in top-level line
2. Verify balanced {} braces
3. Semicolon ; at end of lines
4. Check map-server console for details
```

### NPC doesn't appear in game

**Cause:** File not loaded or wrong coordinates.

**Checklist:**

```
✓ Is file in scripts_custom.conf?
✓ Did you use @reloadscript?
✓ Are coordinates within the map?
✓ No errors in map-server console?
```

---

## 📚 Lesson Summary

You completed:

✅ Installed all prerequisites  
✅ Downloaded rAthena from GitHub  
✅ Configured MySQL (database, user, tables)  
✅ Edited configuration files  
✅ Compiled the servers  
✅ Ran login/char/map servers  
✅ Configured RO client  
✅ Created GM account  
✅ Tested in-game commands  
✅ Created and loaded first NPC  

**You now have a complete development environment!** 🎉

---

## 🔗 Next Steps

**Next Lesson:** File Structure and Script Loading

You'll learn:
- How rAthena organizes files
- Where to place your scripts
- Advanced configuration system
- Git workflow for scripts

**Prepare for:** Exploring rAthena's internal structure

---

**[→ Next Lesson: File Structure](lesson-03-file-structure.md)**

[← Previous Lesson](lesson-01-introduction.md) | [Back to Module](README.md)

