# Aula 14: Web Integration e API

## 🎯 Objetivo da Aula

Integrar rAthena com sistemas web: API REST, painéis de controle, ranking websites e sincronização de dados.

**Duração estimada:** 2 horas  
**Nível:** Avançado/Expert

---

## 📖 Por Que Integração Web?

### Limitações In-Game:

```
Jogador quer ver ranking
    ↓
Precisa LOGAR no jogo
    ↓
Abrir NPC
    ↓
Navegar menus
    ↓
Lento e inconveniente ❌
```

### Com Web Integration:

```
Jogador acessa website
    ↓
Vê ranking em TEMPO REAL
    ↓
Sem precisar logar
    ↓
Interface moderna
    ↓
Rápido e conveniente ✅
```

---

## 💡 Arquitetura de Integração

```
┌─────────────────┐
│  rAthena Server │
│  (MySQL DB)     │
└────────┬────────┘
         │
         │ MySQL Connection
         │
┌────────▼────────┐
│  PHP/Node.js    │ ← API Layer
│  REST API       │
└────────┬────────┘
         │
         │ HTTP/JSON
         │
┌────────▼────────┐
│  Frontend       │
│  HTML/CSS/JS    │
└─────────────────┘
```

---

## 🎨 PHP REST API Básica

### 1. Conexão com MySQL

```php
<?php
// db.php - Conexão com banco de dados

class Database {
    private $host = "localhost";
    private $db_name = "ragnarok";
    private $username = "ragnarok";
    private $password = "senha_segura";
    private $conn;
    
    public function getConnection() {
        $this->conn = null;
        
        try {
            $this->conn = new PDO(
                "mysql:host=" . $this->host . ";dbname=" . $this->db_name,
                $this->username,
                $this->password
            );
            $this->conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
            $this->conn->exec("set names utf8");
        } catch(PDOException $exception) {
            echo "Connection error: " . $exception->getMessage();
        }
        
        return $this->conn;
    }
}
?>
```

### 2. API de Rankings

```php
<?php
// api/rankings.php - Endpoint de rankings

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

include_once '../db.php';

$database = new Database();
$db = $database->getConnection();

// Pegar parâmetros
$ranking_type = isset($_GET['type']) ? $_GET['type'] : 'PVP';
$limit = isset($_GET['limit']) ? (int)$_GET['limit'] : 10;
$season = isset($_GET['season']) ? $_GET['season'] : 'current';

// Query
$query = "SELECT 
            char_name,
            score,
            rank,
            previous_rank,
            last_update
          FROM rankings
          WHERE ranking_type = :type
          AND season = :season
          ORDER BY rank ASC
          LIMIT :limit";

$stmt = $db->prepare($query);
$stmt->bindParam(":type", $ranking_type);
$stmt->bindParam(":season", $season);
$stmt->bindParam(":limit", $limit, PDO::PARAM_INT);
$stmt->execute();

$num = $stmt->rowCount();

if($num > 0) {
    $rankings_arr = array();
    $rankings_arr["records"] = array();
    
    while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
        extract($row);
        
        $ranking_item = array(
            "name" => $char_name,
            "score" => $score,
            "rank" => $rank,
            "previous_rank" => $previous_rank,
            "change" => $previous_rank - $rank,  // Negativo = subiu
            "last_update" => date('Y-m-d H:i:s', $last_update)
        );
        
        array_push($rankings_arr["records"], $ranking_item);
    }
    
    http_response_code(200);
    echo json_encode($rankings_arr);
} else {
    http_response_code(404);
    echo json_encode(array("message" => "No rankings found."));
}
?>
```

### 3. API de Server Stats

```php
<?php
// api/server_stats.php - Estatísticas do servidor

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

include_once '../db.php';

$database = new Database();
$db = $database->getConnection();

// Online agora
$query_online = "SELECT COUNT(*) as count FROM `char` WHERE online = 1";
$stmt_online = $db->prepare($query_online);
$stmt_online->execute();
$online = $stmt_online->fetch(PDO::FETCH_ASSOC)['count'];

// Total de contas
$query_total = "SELECT COUNT(*) as count FROM `login`";
$stmt_total = $db->prepare($query_total);
$stmt_total->execute();
$total_accounts = $stmt_total->fetch(PDO::FETCH_ASSOC)['count'];

// Total de personagens
$query_chars = "SELECT COUNT(*) as count FROM `char`";
$stmt_chars = $db->prepare($query_chars);
$stmt_chars->execute();
$total_chars = $stmt_chars->fetch(PDO::FETCH_ASSOC)['count'];

// Total de guilds
$query_guilds = "SELECT COUNT(*) as count FROM `guild`";
$stmt_guilds = $db->prepare($query_guilds);
$stmt_guilds->execute();
$total_guilds = $stmt_guilds->fetch(PDO::FETCH_ASSOC)['count'];

// Zeny em circulação
$query_zeny = "SELECT SUM(zeny) as total FROM `char`";
$stmt_zeny = $db->prepare($query_zeny);
$stmt_zeny->execute();
$total_zeny = $stmt_zeny->fetch(PDO::FETCH_ASSOC)['total'];

// Montar resposta
$stats = array(
    "online" => (int)$online,
    "total_accounts" => (int)$total_accounts,
    "total_characters" => (int)$total_chars,
    "total_guilds" => (int)$total_guilds,
    "total_zeny" => (int)$total_zeny,
    "timestamp" => time()
);

http_response_code(200);
echo json_encode($stats);
?>
```

### 4. API de Player Search

```php
<?php
// api/player_search.php - Buscar jogador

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

// Query
$query = "SELECT 
            c.char_id,
            c.name,
            c.base_level,
            c.job_level,
            c.class,
            c.zeny,
            c.online,
            g.name as guild_name
          FROM `char` c
          LEFT JOIN `guild` g ON c.guild_id = g.guild_id
          WHERE c.name LIKE :name
          LIMIT 10";

$stmt = $db->prepare($query);
$search_term = "%{$player_name}%";
$stmt->bindParam(":name", $search_term);
$stmt->execute();

$num = $stmt->rowCount();

if($num > 0) {
    $players_arr = array();
    $players_arr["records"] = array();
    
    while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
        $player_item = array(
            "char_id" => $row['char_id'],
            "name" => $row['name'],
            "base_level" => $row['base_level'],
            "job_level" => $row['job_level'],
            "class" => $row['class'],
            "zeny" => $row['zeny'],
            "online" => (bool)$row['online'],
            "guild" => $row['guild_name']
        );
        
        array_push($players_arr["records"], $player_item);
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

## 🌐 Frontend HTML/JavaScript

### Página de Rankings:

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Rankings - rAthena Server</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Arial', sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            padding: 20px;
        }
        
        .container {
            max-width: 1200px;
            margin: 0 auto;
        }
        
        .header {
            text-align: center;
            color: white;
            margin-bottom: 40px;
        }
        
        .header h1 {
            font-size: 48px;
            margin-bottom: 10px;
            text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
        }
        
        .stats-bar {
            display: flex;
            justify-content: space-around;
            background: rgba(255,255,255,0.1);
            backdrop-filter: blur(10px);
            padding: 20px;
            border-radius: 15px;
            margin-bottom: 30px;
        }
        
        .stat-item {
            text-align: center;
            color: white;
        }
        
        .stat-value {
            font-size: 32px;
            font-weight: bold;
            color: #ffd700;
        }
        
        .stat-label {
            font-size: 14px;
            opacity: 0.9;
        }
        
        .ranking-tabs {
            display: flex;
            gap: 10px;
            margin-bottom: 20px;
        }
        
        .tab {
            flex: 1;
            padding: 15px;
            background: rgba(255,255,255,0.1);
            border: none;
            color: white;
            cursor: pointer;
            border-radius: 10px;
            transition: all 0.3s;
        }
        
        .tab:hover {
            background: rgba(255,255,255,0.2);
        }
        
        .tab.active {
            background: rgba(255,255,255,0.3);
            font-weight: bold;
        }
        
        .ranking-table {
            background: white;
            border-radius: 15px;
            overflow: hidden;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        }
        
        table {
            width: 100%;
            border-collapse: collapse;
        }
        
        thead {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
        }
        
        th, td {
            padding: 15px;
            text-align: left;
        }
        
        tbody tr:nth-child(even) {
            background: #f8f9fa;
        }
        
        tbody tr:hover {
            background: #e9ecef;
        }
        
        .rank-medal {
            font-size: 24px;
        }
        
        .rank-change {
            display: inline-block;
            padding: 3px 8px;
            border-radius: 5px;
            font-size: 12px;
        }
        
        .rank-up {
            background: #d4edda;
            color: #155724;
        }
        
        .rank-down {
            background: #f8d7da;
            color: #721c24;
        }
        
        .rank-same {
            background: #e2e3e5;
            color: #383d41;
        }
        
        .loading {
            text-align: center;
            padding: 40px;
            color: white;
            font-size: 18px;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🏆 Server Rankings</h1>
            <p>Atualizados em tempo real</p>
        </div>
        
        <div class="stats-bar" id="stats">
            <div class="stat-item">
                <div class="stat-value" id="stat-online">-</div>
                <div class="stat-label">Online Agora</div>
            </div>
            <div class="stat-item">
                <div class="stat-value" id="stat-accounts">-</div>
                <div class="stat-label">Contas Totais</div>
            </div>
            <div class="stat-item">
                <div class="stat-value" id="stat-chars">-</div>
                <div class="stat-label">Personagens</div>
            </div>
            <div class="stat-item">
                <div class="stat-value" id="stat-guilds">-</div>
                <div class="stat-label">Guilds</div>
            </div>
        </div>
        
        <div class="ranking-tabs">
            <button class="tab active" onclick="loadRanking('PVP')">PvP Kills</button>
            <button class="tab" onclick="loadRanking('MVP')">MVP Kills</button>
            <button class="tab" onclick="loadRanking('ZENY')">Richest</button>
            <button class="tab" onclick="loadRanking('LEVEL')">Highest Level</button>
        </div>
        
        <div class="ranking-table">
            <table>
                <thead>
                    <tr>
                        <th>Rank</th>
                        <th>Player</th>
                        <th>Score</th>
                        <th>Change</th>
                        <th>Last Update</th>
                    </tr>
                </thead>
                <tbody id="ranking-body">
                    <tr><td colspan="5" class="loading">Loading...</td></tr>
                </tbody>
            </table>
        </div>
    </div>
    
    <script>
        const API_BASE = 'http://localhost/ragnarok_api/api';
        let currentType = 'PVP';
        
        // Carregar stats do servidor
        async function loadServerStats() {
            try {
                const response = await fetch(`${API_BASE}/server_stats.php`);
                const data = await response.json();
                
                document.getElementById('stat-online').textContent = data.online;
                document.getElementById('stat-accounts').textContent = data.total_accounts.toLocaleString();
                document.getElementById('stat-chars').textContent = data.total_characters.toLocaleString();
                document.getElementById('stat-guilds').textContent = data.total_guilds;
            } catch (error) {
                console.error('Error loading stats:', error);
            }
        }
        
        // Carregar ranking
        async function loadRanking(type) {
            currentType = type;
            
            // Atualizar tabs
            document.querySelectorAll('.tab').forEach(tab => {
                tab.classList.remove('active');
            });
            event.target.classList.add('active');
            
            // Mostrar loading
            document.getElementById('ranking-body').innerHTML = 
                '<tr><td colspan="5" class="loading">Loading...</td></tr>';
            
            try {
                const response = await fetch(`${API_BASE}/rankings.php?type=${type}&limit=10`);
                const data = await response.json();
                
                if (data.records && data.records.length > 0) {
                    let html = '';
                    
                    data.records.forEach((player, index) => {
                        let medal = '';
                        if (index === 0) medal = '<span class="rank-medal">🥇</span>';
                        else if (index === 1) medal = '<span class="rank-medal">🥈</span>';
                        else if (index === 2) medal = '<span class="rank-medal">🥉</span>';
                        else medal = `<strong>#${player.rank}</strong>`;
                        
                        let changeHtml = '';
                        if (player.change > 0) {
                            changeHtml = `<span class="rank-change rank-up">▲ ${player.change}</span>`;
                        } else if (player.change < 0) {
                            changeHtml = `<span class="rank-change rank-down">▼ ${Math.abs(player.change)}</span>`;
                        } else {
                            changeHtml = `<span class="rank-change rank-same">-</span>`;
                        }
                        
                        html += `
                            <tr>
                                <td>${medal}</td>
                                <td><strong>${player.name}</strong></td>
                                <td>${player.score.toLocaleString()}</td>
                                <td>${changeHtml}</td>
                                <td>${player.last_update}</td>
                            </tr>
                        `;
                    });
                    
                    document.getElementById('ranking-body').innerHTML = html;
                } else {
                    document.getElementById('ranking-body').innerHTML = 
                        '<tr><td colspan="5" style="text-align:center; padding:40px;">No rankings found</td></tr>';
                }
            } catch (error) {
                console.error('Error loading ranking:', error);
                document.getElementById('ranking-body').innerHTML = 
                    '<tr><td colspan="5" style="text-align:center; padding:40px; color:red;">Error loading data</td></tr>';
            }
        }
        
        // Inicializar
        loadServerStats();
        loadRanking('PVP');
        
        // Atualizar a cada 30 segundos
        setInterval(() => {
            loadServerStats();
            loadRanking(currentType);
        }, 30000);
    </script>
</body>
</html>
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ Arquitetura de integração web  
✅ PHP REST API com MySQL  
✅ Endpoints de rankings  
✅ Endpoints de server stats  
✅ Player search API  
✅ Frontend moderno HTML/CSS/JS  
✅ Fetch API e async/await  
✅ Auto-refresh de dados  

---

**Parabéns! Você completou o bloco de SQL Integration!** 🎉

---

**[→ Próxima Aula: Pet System Completo](aula-15-pet-system.md)**

[← Aula Anterior](aula-13-rankings-dinamicos.md) | [Voltar ao Módulo](README.md)

