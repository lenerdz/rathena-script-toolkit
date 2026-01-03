# Lesson 14: Web Integration and API

## 🎯 Objective
Integrate rAthena with web systems: REST API, control panels, ranking websites and data synchronization.

**Duration:** 2 hours | **Level:** Advanced/Expert

---

## 📖 Why Web Integration?

**Without web:** Players must log in-game, open NPC, navigate menus → Slow, inconvenient ❌

**With web:** Access website, see real-time rankings without logging in → Fast, modern UI ✅

---

## 💡 Integration Architecture

```
┌─────────────────┐
│  rAthena Server │
│  (MySQL DB)     │
└────────┬────────┘
         │ MySQL Connection
┌────────▼────────┐
│  PHP/Node.js    │ ← API Layer
│  REST API       │
└────────┬────────┘
         │ HTTP/JSON
┌────────▼────────┐
│  Frontend       │
│  HTML/CSS/JS    │
└─────────────────┘
```

---

## 🎨 PHP REST API

### 1. Database Connection
```php
<?php
// db.php
class Database {
    private $host = "localhost";
    private $db_name = "ragnarok";
    private $username = "ragnarok";
    private $password = "secure_password";
    private $conn;
    
    public function getConnection() {
        $this->conn = null;
        try {
            $this->conn = new PDO(
                "mysql:host=" . $this->host . ";dbname=" . $this->db_name,
                $this->username, $this->password
            );
            $this->conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
            $this->conn->exec("set names utf8");
        } catch(PDOException $e) {
            echo "Connection error: " . $e->getMessage();
        }
        return $this->conn;
    }
}
?>
```

### 2. Rankings API
```php
<?php
// api/rankings.php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

include_once '../db.php';
$database = new Database();
$db = $database->getConnection();

$ranking_type = isset($_GET['type']) ? $_GET['type'] : 'PVP';
$limit = isset($_GET['limit']) ? (int)$_GET['limit'] : 10;
$season = isset($_GET['season']) ? $_GET['season'] : 'current';

$query = "SELECT char_name, score, rank, previous_rank, last_update
          FROM rankings
          WHERE ranking_type = :type AND season = :season
          ORDER BY rank ASC LIMIT :limit";

$stmt = $db->prepare($query);
$stmt->bindParam(":type", $ranking_type);
$stmt->bindParam(":season", $season);
$stmt->bindParam(":limit", $limit, PDO::PARAM_INT);
$stmt->execute();

if($stmt->rowCount() > 0) {
    $rankings_arr = array("records" => array());
    
    while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
        $item = array(
            "name" => $row['char_name'],
            "score" => $row['score'],
            "rank" => $row['rank'],
            "change" => $row['previous_rank'] - $row['rank'],
            "last_update" => date('Y-m-d H:i:s', $row['last_update'])
        );
        array_push($rankings_arr["records"], $item);
    }
    
    http_response_code(200);
    echo json_encode($rankings_arr);
} else {
    http_response_code(404);
    echo json_encode(array("message" => "No rankings found."));
}
?>
```

### 3. Server Stats API
```php
<?php
// api/server_stats.php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

include_once '../db.php';
$database = new Database();
$db = $database->getConnection();

// Online now
$stmt = $db->prepare("SELECT COUNT(*) as count FROM `char` WHERE online = 1");
$stmt->execute();
$online = $stmt->fetch(PDO::FETCH_ASSOC)['count'];

// Total accounts
$stmt = $db->prepare("SELECT COUNT(*) as count FROM `login`");
$stmt->execute();
$total_accounts = $stmt->fetch(PDO::FETCH_ASSOC)['count'];

// Total characters
$stmt = $db->prepare("SELECT COUNT(*) as count FROM `char`");
$stmt->execute();
$total_chars = $stmt->fetch(PDO::FETCH_ASSOC)['count'];

// Total zeny
$stmt = $db->prepare("SELECT SUM(zeny) as total FROM `char`");
$stmt->execute();
$total_zeny = $stmt->fetch(PDO::FETCH_ASSOC)['total'];

$stats = array(
    "online" => (int)$online,
    "total_accounts" => (int)$total_accounts,
    "total_characters" => (int)$total_chars,
    "total_zeny" => (int)$total_zeny,
    "timestamp" => time()
);

http_response_code(200);
echo json_encode($stats);
?>
```

### 4. Player Search API
```php
<?php
// api/player_search.php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

include_once '../db.php';
$database = new Database();
$db = $database->getConnection();

$player_name = isset($_GET['name']) ? $_GET['name'] : '';

if(empty($player_name)) {
    http_response_code(400);
    echo json_encode(array("message" => "Player name required."));
    exit();
}

$query = "SELECT c.char_id, c.name, c.base_level, c.job_level, c.class, c.zeny, c.online, g.name as guild_name
          FROM `char` c
          LEFT JOIN `guild` g ON c.guild_id = g.guild_id
          WHERE c.name LIKE :name LIMIT 10";

$stmt = $db->prepare($query);
$search = "%{$player_name}%";
$stmt->bindParam(":name", $search);
$stmt->execute();

if($stmt->rowCount() > 0) {
    $players_arr = array("records" => array());
    
    while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
        $item = array(
            "char_id" => $row['char_id'],
            "name" => $row['name'],
            "base_level" => $row['base_level'],
            "online" => (bool)$row['online'],
            "guild" => $row['guild_name']
        );
        array_push($players_arr["records"], $item);
    }
    
    http_response_code(200);
    echo json_encode($players_arr);
} else {
    http_response_code(404);
    echo json_encode(array("message" => "No players found."));
}
?>
```

---

## 🌐 Frontend HTML/JavaScript (Very Optimized)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Rankings - rAthena Server</title>
    <style>
        body { font-family: Arial; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 20px; }
        .container { max-width: 1200px; margin: 0 auto; }
        .header { text-align: center; color: white; margin-bottom: 40px; }
        .header h1 { font-size: 48px; text-shadow: 2px 2px 4px rgba(0,0,0,0.3); }
        .stats-bar { display: flex; justify-content: space-around; background: rgba(255,255,255,0.1); padding: 20px; border-radius: 15px; margin-bottom: 30px; }
        .stat-item { text-align: center; color: white; }
        .stat-value { font-size: 32px; font-weight: bold; color: #ffd700; }
        .ranking-table { background: white; border-radius: 15px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.3); }
        table { width: 100%; border-collapse: collapse; }
        thead { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; }
        th, td { padding: 15px; text-align: left; }
        tbody tr:nth-child(even) { background: #f8f9fa; }
        .rank-medal { font-size: 24px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🏆 Server Rankings</h1>
        </div>
        
        <div class="stats-bar">
            <div class="stat-item">
                <div class="stat-value" id="stat-online">-</div>
                <div>Online Now</div>
            </div>
            <div class="stat-item">
                <div class="stat-value" id="stat-accounts">-</div>
                <div>Accounts</div>
            </div>
            <div class="stat-item">
                <div class="stat-value" id="stat-chars">-</div>
                <div>Characters</div>
            </div>
        </div>
        
        <div class="ranking-table">
            <table>
                <thead>
                    <tr><th>Rank</th><th>Player</th><th>Score</th><th>Last Update</th></tr>
                </thead>
                <tbody id="ranking-body">
                    <tr><td colspan="4" style="text-align:center;">Loading...</td></tr>
                </tbody>
            </table>
        </div>
    </div>
    
    <script>
        const API_BASE = 'http://localhost/ragnarok_api/api';
        
        async function loadServerStats() {
            const res = await fetch(`${API_BASE}/server_stats.php`);
            const data = await res.json();
            document.getElementById('stat-online').textContent = data.online;
            document.getElementById('stat-accounts').textContent = data.total_accounts.toLocaleString();
            document.getElementById('stat-chars').textContent = data.total_characters.toLocaleString();
        }
        
        async function loadRanking() {
            const res = await fetch(`${API_BASE}/rankings.php?type=PVP&limit=10`);
            const data = await res.json();
            
            let html = '';
            data.records.forEach((p, i) => {
                let medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${p.rank}`;
                html += `<tr><td><span class="rank-medal">${medal}</span></td><td><strong>${p.name}</strong></td><td>${p.score.toLocaleString()}</td><td>${p.last_update}</td></tr>`;
            });
            
            document.getElementById('ranking-body').innerHTML = html;
        }
        
        loadServerStats();
        loadRanking();
        setInterval(() => { loadServerStats(); loadRanking(); }, 30000);  // Refresh every 30s
    </script>
</body>
</html>
```

---

## 📚 Summary
✅ Web integration architecture ✅ PHP REST API with MySQL ✅ Rankings endpoints ✅ Server stats endpoints ✅ Player search API ✅ Modern frontend HTML/CSS/JS ✅ Fetch API and async/await ✅ Auto-refresh data

**Congratulations! You completed the SQL Integration block!** 🎉

**[→ Next: Pet System](lesson-15-pet-system.md)**
[← Previous](lesson-13-rankings-dinamicos.md) | [Module](README.md)
