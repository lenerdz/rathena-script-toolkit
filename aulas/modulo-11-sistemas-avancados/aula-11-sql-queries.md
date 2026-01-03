# Aula 11: SQL Queries Avançadas

## 🎯 Objetivo da Aula

Dominar queries SQL complexas, JOINs, subqueries, agregações e otimização de performance para sistemas rAthena.

**Duração estimada:** 2 horas 30min  
**Nível:** Avançado/Expert

---

## 📖 Por Que SQL Avançado?

### SQL Básico:

```sql
SELECT * FROM users WHERE id = 1;
```

Funciona, mas limitado!

### SQL Avançado:

```sql
SELECT 
  u.name,
  g.guild_name,
  COUNT(l.id) as logins,
  AVG(s.level) as avg_level,
  (SELECT COUNT(*) FROM kills WHERE killer_id = u.id) as total_kills
FROM users u
LEFT JOIN guilds g ON u.guild_id = g.id
LEFT JOIN login_log l ON u.id = l.user_id
LEFT JOIN stats s ON u.id = s.user_id
WHERE u.last_login >= DATE_SUB(NOW(), INTERVAL 7 DAY)
GROUP BY u.id
HAVING total_kills > 100
ORDER BY avg_level DESC
LIMIT 10;
```

**Poder total! **✨

---

## 💡 Conceitos Fundamentais

### 1. **JOINs** (Junções)

```sql
-- INNER JOIN: Apenas registros que existem em AMBAS as tabelas
SELECT c.name, g.guild_name
FROM char c
INNER JOIN guild g ON c.guild_id = g.guild_id;

-- LEFT JOIN: TODOS da esquerda + matches da direita
SELECT c.name, g.guild_name
FROM char c
LEFT JOIN guild g ON c.guild_id = g.guild_id;
-- Resultado: Jogadores SEM guild aparecem com guild_name = NULL

-- RIGHT JOIN: TODOS da direita + matches da esquerda
SELECT c.name, g.guild_name
FROM char c
RIGHT JOIN guild g ON c.guild_id = g.guild_id;
-- Resultado: Guilds SEM membros aparecem

-- FULL JOIN: TODOS de ambas (não suportado em MySQL, usar UNION)
```

### Analogia Visual:

```
INNER JOIN:
Tabela A: [1, 2, 3, 4]
Tabela B: [3, 4, 5, 6]
Resultado: [3, 4]  ← Apenas comum

LEFT JOIN:
Resultado: [1, 2, 3, 4, NULL, NULL]  ← Todos de A

RIGHT JOIN:
Resultado: [NULL, NULL, 3, 4, 5, 6]  ← Todos de B
```

### 2. **Agregações**

```sql
-- COUNT: Contar registros
SELECT COUNT(*) FROM char WHERE online = 1;

-- SUM: Somar valores
SELECT SUM(zeny) FROM char;

-- AVG: Média
SELECT AVG(base_level) FROM char;

-- MIN/MAX: Mínimo/Máximo
SELECT MIN(base_level), MAX(base_level) FROM char;

-- GROUP BY: Agrupar
SELECT 
  class,
  COUNT(*) as total,
  AVG(base_level) as avg_level
FROM char
GROUP BY class;
```

### 3. **Subqueries** (Queries dentro de queries)

```sql
-- Subquery no SELECT
SELECT 
  name,
  (SELECT COUNT(*) FROM kills WHERE killer_id = char.char_id) as kills
FROM char;

-- Subquery no WHERE
SELECT name FROM char
WHERE base_level > (SELECT AVG(base_level) FROM char);

-- Subquery no FROM
SELECT avg_zeny FROM (
  SELECT AVG(zeny) as avg_zeny FROM char
) as subquery;
```

---

## 🎨 Queries Úteis para rAthena

### 1. Top 10 Jogadores por Zeny

```sql
SELECT 
  name,
  zeny,
  base_level
FROM char
ORDER BY zeny DESC
LIMIT 10;
```

### 2. Guilds Mais Ricas

```sql
SELECT 
  g.name as guild_name,
  SUM(c.zeny) as total_zeny,
  COUNT(c.char_id) as members,
  AVG(c.zeny) as avg_zeny_per_member
FROM guild g
INNER JOIN char c ON g.guild_id = c.guild_id
GROUP BY g.guild_id
ORDER BY total_zeny DESC
LIMIT 10;
```

### 3. Taxa de Retenção (Players ativos)

```sql
SELECT 
  DATE(FROM_UNIXTIME(last_login)) as day,
  COUNT(*) as active_players
FROM char
WHERE last_login >= UNIX_TIMESTAMP(DATE_SUB(NOW(), INTERVAL 30 DAY))
GROUP BY day
ORDER BY day DESC;
```

### 4. Distribuição de Classes

```sql
SELECT 
  CASE 
    WHEN class BETWEEN 0 AND 6 THEN 'Novice/1st'
    WHEN class BETWEEN 7 AND 21 THEN '2nd Class'
    WHEN class BETWEEN 4001 AND 4022 THEN 'Trans'
    WHEN class BETWEEN 4023 AND 4045 THEN 'Advanced'
    ELSE 'Other'
  END as class_tier,
  COUNT(*) as total,
  ROUND(COUNT(*) * 100.0 / (SELECT COUNT(*) FROM char), 2) as percentage
FROM char
GROUP BY class_tier
ORDER BY total DESC;
```

### 5. MVP Ranking

```sql
-- Criar tabela de MVP kills
CREATE TABLE IF NOT EXISTS `mvp_log` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `char_id` INT NOT NULL,
  `char_name` VARCHAR(30) NOT NULL,
  `mvp_id` INT NOT NULL,
  `mvp_name` VARCHAR(50) NOT NULL,
  `map` VARCHAR(20) NOT NULL,
  `timestamp` INT NOT NULL,
  INDEX `idx_char` (`char_id`),
  INDEX `idx_mvp` (`mvp_id`)
) ENGINE=MyISAM;

-- Query: Top MVP Hunters
SELECT 
  char_name,
  COUNT(*) as total_mvps,
  COUNT(DISTINCT mvp_id) as unique_mvps,
  MAX(FROM_UNIXTIME(timestamp)) as last_mvp
FROM mvp_log
GROUP BY char_id
ORDER BY total_mvps DESC
LIMIT 10;

-- Query: MVPs mais mortos
SELECT 
  mvp_name,
  COUNT(*) as times_killed,
  COUNT(DISTINCT char_id) as unique_killers
FROM mvp_log
GROUP BY mvp_id
ORDER BY times_killed DESC
LIMIT 10;
```

### 6. Economy Analysis

```sql
-- Zeny total em circulação
SELECT 
  SUM(zeny) as total_zeny,
  AVG(zeny) as avg_zeny,
  COUNT(*) as total_chars,
  (SELECT SUM(amount) FROM cart_inventory) as zeny_in_carts,
  (SELECT SUM(amount) FROM storage) as zeny_in_storage
FROM char;

-- Top 1% mais ricos
SELECT 
  name,
  zeny,
  ROUND(zeny * 100.0 / (SELECT SUM(zeny) FROM char), 2) as pct_of_economy
FROM char
ORDER BY zeny DESC
LIMIT (SELECT CEIL(COUNT(*) * 0.01) FROM char);
```

---

## 🔥 Queries para Sistema de Logs

```sql
-- ════════════════════════════════════════════════════════
-- TABELA DE LOGS UNIFICADA
-- ════════════════════════════════════════════════════════

CREATE TABLE IF NOT EXISTS `activity_log` (
  `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
  `char_id` INT NOT NULL,
  `char_name` VARCHAR(30) NOT NULL,
  `activity_type` VARCHAR(20) NOT NULL,
  `details` TEXT,
  `map` VARCHAR(20) DEFAULT NULL,
  `x` SMALLINT DEFAULT 0,
  `y` SMALLINT DEFAULT 0,
  `timestamp` INT NOT NULL,
  INDEX `idx_char` (`char_id`),
  INDEX `idx_type` (`activity_type`),
  INDEX `idx_time` (`timestamp`),
  INDEX `idx_map` (`map`)
) ENGINE=MyISAM;

-- Activity types: LOGIN, LOGOUT, LEVELUP, MVP, TRADE, VENDING, etc.
```

### Query 1: Atividade por Hora do Dia

```sql
SELECT 
  HOUR(FROM_UNIXTIME(timestamp)) as hour,
  COUNT(*) as activities,
  COUNT(DISTINCT char_id) as unique_players
FROM activity_log
WHERE activity_type = 'LOGIN'
  AND timestamp >= UNIX_TIMESTAMP(DATE_SUB(NOW(), INTERVAL 7 DAY))
GROUP BY hour
ORDER BY hour;

-- Resultado mostra em quais horas há mais logins
```

### Query 2: Mapas Mais Visitados

```sql
SELECT 
  map,
  COUNT(*) as visits,
  COUNT(DISTINCT char_id) as unique_visitors,
  COUNT(CASE WHEN activity_type = 'MVP' THEN 1 END) as mvp_kills
FROM activity_log
WHERE map IS NOT NULL
GROUP BY map
ORDER BY visits DESC
LIMIT 20;
```

### Query 3: Timeline de um Jogador

```sql
SELECT 
  activity_type,
  details,
  map,
  FROM_UNIXTIME(timestamp) as time
FROM activity_log
WHERE char_id = 150000
ORDER BY timestamp DESC
LIMIT 50;

-- Ver últimas 50 atividades de um jogador específico
```

---

## ⚡ Otimização de Performance

### 1. **Índices (Indexes)**

```sql
-- Índices aceleram buscas!

-- Ruim (sem índice):
SELECT * FROM char WHERE name = 'Player';
-- Tempo: ~500ms (full table scan)

-- Bom (com índice):
CREATE INDEX idx_name ON char(name);
SELECT * FROM char WHERE name = 'Player';
-- Tempo: ~5ms (index lookup)
```

**Quando criar índices:**
```sql
-- Colunas usadas em WHERE
CREATE INDEX idx_level ON char(base_level);

-- Colunas usadas em JOIN
CREATE INDEX idx_guild ON char(guild_id);

-- Colunas usadas em ORDER BY
CREATE INDEX idx_zeny ON char(zeny DESC);

-- Índices compostos (múltiplas colunas)
CREATE INDEX idx_class_level ON char(class, base_level);
```

**Quando NÃO criar índices:**
- Tabelas pequenas (< 1000 rows)
- Colunas com poucos valores únicos (ex: sexo M/F)
- Colunas modificadas frequentemente

### 2. **EXPLAIN** (Analisar queries)

```sql
EXPLAIN SELECT * FROM char WHERE base_level > 90;

-- Resultado mostra:
-- - Tipo de scan (ALL, index, range)
-- - Rows examinadas
-- - Key usada (índice)
-- - Extra info
```

### 3. **Limitar Resultados**

```sql
-- Ruim (traz tudo):
SELECT * FROM char;

-- Bom (limite):
SELECT * FROM char LIMIT 100;

-- Melhor (paginação):
SELECT * FROM char LIMIT 100 OFFSET 200;
```

### 4. **Evitar SELECT ***

```sql
-- Ruim:
SELECT * FROM char WHERE char_id = 1;

-- Bom (apenas o necessário):
SELECT name, base_level, job_level FROM char WHERE char_id = 1;
```

---

## 🎯 Uso no rAthena Script

### Função de Query Genérica:

```javascript
//═══════════════════════════════════════════════════════════
// QUERY SQL HELPERS
//═══════════════════════════════════════════════════════════

// ────────────────────────────────────
// QUERY SIMPLES
// ────────────────────────────────────

function	script	QuerySQL	{
	// getarg(0) = query string
	// Retorna número de rows
	
	.@query$ = getarg(0);
	
	// Verificar se é SELECT
	if (compare(.@query$, "SELECT") == 0) {
		// SELECT, retornar dados
		return query_sql(.@query$);
	}
	else {
		// INSERT/UPDATE/DELETE
		query_sql(.@query$);
		return 1;
	}
}

// ────────────────────────────────────
// BUSCAR RANKING
// ────────────────────────────────────

function	script	GetTopPlayers	{
	// getarg(0) = tipo ("ZENY", "LEVEL", "KILLS")
	// getarg(1) = limite (padrão 10)
	
	.@type$ = getarg(0);
	.@limit = getarg(1, 10);
	
	switch (.@type$) {
		case "ZENY":
			.@query$ = "SELECT name, zeny FROM char ORDER BY zeny DESC LIMIT " + .@limit;
			break;
		case "LEVEL":
			.@query$ = "SELECT name, base_level FROM char ORDER BY base_level DESC, job_level DESC LIMIT " + .@limit;
			break;
		case "KILLS":
			.@query$ = "SELECT char_name, kills FROM pvp_stats ORDER BY kills DESC LIMIT " + .@limit;
			break;
		default:
			return 0;
	}
	
	// Executar e retornar
	.@rows = query_sql(.@query$, .@names$, .@values);
	
	// Salvar em arrays globais temporários
	copyarray $@query_names$[0], .@names$[0], .@rows;
	copyarray $@query_values[0], .@values[0], .@rows;
	
	return .@rows;
}

// ────────────────────────────────────
// STATISTICS HELPER
// ────────────────────────────────────

function	script	GetServerStats	{
	// Retorna array com estatísticas do servidor
	
	// Total de personagens
	query_sql("SELECT COUNT(*) FROM char", $@stats_total_chars);
	
	// Online agora
	query_sql("SELECT COUNT(*) FROM char WHERE online = 1", $@stats_online);
	
	// Novos hoje
	query_sql("SELECT COUNT(*) FROM char WHERE create_time >= UNIX_TIMESTAMP(CURDATE())", $@stats_new_today);
	
	// Level médio
	query_sql("SELECT AVG(base_level) FROM char", $@stats_avg_level);
	
	// Zeny total
	query_sql("SELECT SUM(zeny) FROM char", $@stats_total_zeny);
	
	return 1;
}
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ JOINs (INNER, LEFT, RIGHT)  
✅ Agregações (COUNT, SUM, AVG, MIN, MAX)  
✅ Subqueries  
✅ GROUP BY e HAVING  
✅ Queries complexas para rAthena  
✅ Sistema de logs  
✅ Otimização (índices, EXPLAIN)  
✅ Integração com scripts  

---

**[→ Próxima Aula: Custom Logs](aula-12-custom-logs.md)**

[← Aula Anterior](aula-10-bg-recompensas.md) | [Voltar ao Módulo](README.md)

