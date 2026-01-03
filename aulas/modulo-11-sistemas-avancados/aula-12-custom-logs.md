# Aula 12: Custom Logs e Tracking System

## 🎯 Objetivo da Aula

Criar sistema completo de logs customizados para tracking de atividades, anti-cheat, auditoria e analytics.

**Duração estimada:** 2 horas  
**Nível:** Avançado

---

## 📖 Por Que Logs Customizados?

### Logs Padrão do rAthena:

```
atcommandlog.txt
branchlog.txt
chatlog.txt
tradelog.txt
zenylog.txt
```

**Limitações:**
- Formato texto (difícil de analisar)
- Sem queries complexas
- Não integrado com scripts
- Sem dashboards/reports

### Logs Customizados (SQL):

```
✓ Queries poderosas
✓ Análise em tempo real
✓ Dashboards automáticos
✓ Detecção de padrões
✓ Anti-cheat avançado
```

---

## 💡 Tipos de Logs Úteis

### 1. **Login/Logout Tracking**

```
POR QUÊ?
- Horários de pico
- Taxa de retenção
- Sessões por jogador
- Detecção de multi-login
```

### 2. **Economy Tracking**

```
POR QUÊ?
- Inflação de zeny
- Items mais tradados
- Detectar RMT (Real Money Trading)
- Balanceamento econômico
```

### 3. **Combat Logging**

```
POR QUÊ?
- Balanceamento de skills
- MVP competition
- PvP statistics
- Detectar bots
```

### 4. **Item Tracking**

```
POR QUÊ?
- Rastrear items raros
- Detectar duplicação
- Item creation/destruction rate
- Drop rates reais
```

### 5. **Command Logging**

```
POR QUÊ?
- Auditoria de GMs
- Detectar abuso de poder
- Histórico de punições
```

---

## 🎨 SQL Schema Completo

```sql
-- ════════════════════════════════════════════════════════
-- LOGIN/LOGOUT LOG
-- ════════════════════════════════════════════════════════

CREATE TABLE IF NOT EXISTS `login_log` (
  `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
  `account_id` INT NOT NULL,
  `char_id` INT NOT NULL,
  `char_name` VARCHAR(30) NOT NULL,
  `action` ENUM('LOGIN', 'LOGOUT') NOT NULL,
  `ip` VARCHAR(45) NOT NULL,
  `timestamp` INT NOT NULL,
  `session_time` INT DEFAULT 0,
  INDEX `idx_char` (`char_id`),
  INDEX `idx_time` (`timestamp`),
  INDEX `idx_ip` (`ip`)
) ENGINE=MyISAM;

-- ════════════════════════════════════════════════════════
-- ZENY TRACKING
-- ════════════════════════════════════════════════════════

CREATE TABLE IF NOT EXISTS `zeny_log` (
  `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
  `char_id` INT NOT NULL,
  `char_name` VARCHAR(30) NOT NULL,
  `amount` INT NOT NULL,
  `type` VARCHAR(20) NOT NULL,
  `source` VARCHAR(50) NOT NULL,
  `before_amount` BIGINT NOT NULL,
  `after_amount` BIGINT NOT NULL,
  `timestamp` INT NOT NULL,
  INDEX `idx_char` (`char_id`),
  INDEX `idx_type` (`type`),
  INDEX `idx_time` (`timestamp`)
) ENGINE=MyISAM;

-- Type: GAIN, LOSS, TRADE, SHOP, VENDING, etc.

-- ════════════════════════════════════════════════════════
-- ITEM TRACKING
-- ════════════════════════════════════════════════════════

CREATE TABLE IF NOT EXISTS `item_log` (
  `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
  `char_id` INT NOT NULL,
  `char_name` VARCHAR(30) NOT NULL,
  `item_id` INT NOT NULL,
  `item_name` VARCHAR(50) NOT NULL,
  `amount` INT NOT NULL,
  `action` VARCHAR(20) NOT NULL,
  `source` VARCHAR(50) NOT NULL,
  `refine` TINYINT DEFAULT 0,
  `cards` VARCHAR(50) DEFAULT '',
  `timestamp` INT NOT NULL,
  INDEX `idx_char` (`char_id`),
  INDEX `idx_item` (`item_id`),
  INDEX `idx_action` (`action`),
  INDEX `idx_time` (`timestamp`)
) ENGINE=MyISAM;

-- Action: GET, LOSE, DROP, TRADE, VEND, etc.

-- ════════════════════════════════════════════════════════
-- COMBAT LOG
-- ════════════════════════════════════════════════════════

CREATE TABLE IF NOT EXISTS `combat_log` (
  `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
  `killer_id` INT NOT NULL,
  `killer_name` VARCHAR(30) NOT NULL,
  `victim_id` INT NOT NULL,
  `victim_name` VARCHAR(30) NOT NULL,
  `victim_type` ENUM('PLAYER', 'MOB', 'MVP') NOT NULL,
  `skill_id` INT DEFAULT 0,
  `skill_name` VARCHAR(50) DEFAULT '',
  `damage` INT DEFAULT 0,
  `map` VARCHAR(20) NOT NULL,
  `timestamp` INT NOT NULL,
  INDEX `idx_killer` (`killer_id`),
  INDEX `idx_victim` (`victim_id`),
  INDEX `idx_map` (`map`),
  INDEX `idx_time` (`timestamp`)
) ENGINE=MyISAM;

-- ════════════════════════════════════════════════════════
-- COMMAND LOG (GM Audit)
-- ════════════════════════════════════════════════════════

CREATE TABLE IF NOT EXISTS `command_log` (
  `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
  `account_id` INT NOT NULL,
  `char_id` INT NOT NULL,
  `char_name` VARCHAR(30) NOT NULL,
  `command` VARCHAR(100) NOT NULL,
  `params` TEXT,
  `target_id` INT DEFAULT 0,
  `target_name` VARCHAR(30) DEFAULT '',
  `success` TINYINT(1) DEFAULT 1,
  `ip` VARCHAR(45) NOT NULL,
  `timestamp` INT NOT NULL,
  INDEX `idx_char` (`char_id`),
  INDEX `idx_command` (`command`),
  INDEX `idx_time` (`timestamp`)
) ENGINE=MyISAM;

-- ════════════════════════════════════════════════════════
-- TRADE LOG
-- ════════════════════════════════════════════════════════

CREATE TABLE IF NOT EXISTS `trade_log` (
  `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
  `char1_id` INT NOT NULL,
  `char1_name` VARCHAR(30) NOT NULL,
  `char2_id` INT NOT NULL,
  `char2_name` VARCHAR(30) NOT NULL,
  `char1_zeny` INT DEFAULT 0,
  `char2_zeny` INT DEFAULT 0,
  `char1_items` TEXT,
  `char2_items` TEXT,
  `timestamp` INT NOT NULL,
  INDEX `idx_char1` (`char1_id`),
  INDEX `idx_char2` (`char2_id`),
  INDEX `idx_time` (`timestamp`)
) ENGINE=MyISAM;
```

---

## 🔧 Scripts de Logging

### Login/Logout Tracking:

```javascript
//═══════════════════════════════════════════════════════════
// LOGIN/LOGOUT LOGGER
//═══════════════════════════════════════════════════════════

-	script	LoginLogger	-1,{
end;

OnPCLoginEvent:
	// Registrar login
	.@query$ = "INSERT INTO login_log " +
	            "(account_id, char_id, char_name, action, ip, timestamp) " +
	            "VALUES (" +
	            getcharid(3) + ", " +
	            getcharid(0) + ", '" +
	            escape_sql(strcharinfo(0)) + "', " +
	            "'LOGIN', '" +
	            getcharip() + "', " +
	            gettimetick(2) + ")";
	
	query_sql(.@query$);
	
	// Salvar tempo de login
	@login_time = gettimetick(2);
	
	end;

OnPCLogoutEvent:
	// Calcular tempo de sessão
	.@session_time = gettimetick(2) - @login_time;
	
	// Registrar logout
	.@query$ = "INSERT INTO login_log " +
	            "(account_id, char_id, char_name, action, ip, timestamp, session_time) " +
	            "VALUES (" +
	            getcharid(3) + ", " +
	            getcharid(0) + ", '" +
	            escape_sql(strcharinfo(0)) + "', " +
	            "'LOGOUT', '" +
	            getcharip() + "', " +
	            gettimetick(2) + ", " +
	            .@session_time + ")";
	
	query_sql(.@query$);
	
	end;
}
```

### Zeny Tracking:

```javascript
//═══════════════════════════════════════════════════════════
// ZENY LOGGER
//═══════════════════════════════════════════════════════════

function	script	LogZeny	{
	// getarg(0) = amount (positivo = ganho, negativo = perda)
	// getarg(1) = type ("QUEST", "TRADE", "SHOP", etc)
	// getarg(2) = source (detalhes)
	
	.@amount = getarg(0);
	.@type$ = getarg(1);
	.@source$ = getarg(2, "Unknown");
	
	.@before = Zeny - .@amount;
	.@after = Zeny;
	
	.@query$ = "INSERT INTO zeny_log " +
	            "(char_id, char_name, amount, type, source, before_amount, after_amount, timestamp) " +
	            "VALUES (" +
	            getcharid(0) + ", '" +
	            escape_sql(strcharinfo(0)) + "', " +
	            .@amount + ", '" +
	            escape_sql(.@type$) + "', '" +
	            escape_sql(.@source$) + "', " +
	            .@before + ", " +
	            .@after + ", " +
	            gettimetick(2) + ")";
	
	query_sql(.@query$);
	
	return 1;
}

// ────────────────────────────────────
// EXEMPLO DE USO
// ────────────────────────────────────

prontera,150,150,4	script	Zeny Test NPC	1_M_01	{
	mes "Ganhar 10k zeny?";
	next;
	
	if (select("Sim:Não") == 1) {
		Zeny += 10000;
		
		// LOG!
		callfunc "LogZeny", 10000, "QUEST", "Test NPC Reward";
		
		mes "Você ganhou 10k!";
	}
	
	close;
}
```

### Item Tracking:

```javascript
//═══════════════════════════════════════════════════════════
// ITEM LOGGER
//═══════════════════════════════════════════════════════════

function	script	LogItem	{
	// getarg(0) = item_id
	// getarg(1) = amount
	// getarg(2) = action ("GET", "LOSE", "DROP", etc)
	// getarg(3) = source
	// getarg(4) = refine (opcional)
	
	.@item_id = getarg(0);
	.@amount = getarg(1);
	.@action$ = getarg(2);
	.@source$ = getarg(3);
	.@refine = getarg(4, 0);
	
	// Pegar nome do item
	.@item_name$ = getitemname(.@item_id);
	
	.@query$ = "INSERT INTO item_log " +
	            "(char_id, char_name, item_id, item_name, amount, action, source, refine, timestamp) " +
	            "VALUES (" +
	            getcharid(0) + ", '" +
	            escape_sql(strcharinfo(0)) + "', " +
	            .@item_id + ", '" +
	            escape_sql(.@item_name$) + "', " +
	            .@amount + ", '" +
	            escape_sql(.@action$) + "', '" +
	            escape_sql(.@source$) + "', " +
	            .@refine + ", " +
	            gettimetick(2) + ")";
	
	query_sql(.@query$);
	
	// Se for item raro, alertar GMs
	if (.@item_id == 1545 || .@item_id == 1230) {  // Items raros
		announce "[RARE ITEM] " + strcharinfo(0) + " " + .@action$ + " " + .@item_name$ + "!", bc_all | bc_blue;
	}
	
	return 1;
}

// ────────────────────────────────────
// EXEMPLO DE USO
// ────────────────────────────────────

prontera,155,150,4	script	Item Test NPC	1_F_MARIA	{
	mes "Ganhar White Potion?";
	next;
	
	if (select("Sim:Não") == 1) {
		getitem 504, 10;
		
		// LOG!
		callfunc "LogItem", 504, 10, "GET", "Test NPC";
		
		mes "10 White Potions!";
	}
	
	close;
}
```

### Combat Logging:

```javascript
//═══════════════════════════════════════════════════════════
// COMBAT LOGGER
//═══════════════════════════════════════════════════════════

-	script	CombatLogger	-1,{
end;

// Ao matar monstro
OnNPCKillEvent:
	// Verificar se é MVP
	.@mob_id = killedrid;
	.@is_mvp = getmonsterinfo(.@mob_id, MOB_MVPEXP) > 0;
	
	if (.@is_mvp) {
		.@type$ = "MVP";
	}
	else {
		.@type$ = "MOB";
	}
	
	// Log
	.@query$ = "INSERT INTO combat_log " +
	            "(killer_id, killer_name, victim_id, victim_name, victim_type, map, timestamp) " +
	            "VALUES (" +
	            getcharid(0) + ", '" +
	            escape_sql(strcharinfo(0)) + "', " +
	            .@mob_id + ", '" +
	            escape_sql(strmobinfo(1, .@mob_id)) + "', '" +
	            .@type$ + "', '" +
	            strcharinfo(3) + "', " +
	            gettimetick(2) + ")";
	
	query_sql(.@query$);
	
	end;

// Ao matar jogador (PvP)
OnPCKillEvent:
	.@victim_id = killedrid;
	
	// Log
	.@query$ = "INSERT INTO combat_log " +
	            "(killer_id, killer_name, victim_id, victim_name, victim_type, map, timestamp) " +
	            "VALUES (" +
	            getcharid(0) + ", '" +
	            escape_sql(strcharinfo(0)) + "', " +
	            .@victim_id + ", '" +
	            escape_sql(rid2name(.@victim_id)) + "', " +
	            "'PLAYER', '" +
	            strcharinfo(3) + "', " +
	            gettimetick(2) + ")";
	
	query_sql(.@query$);
	
	end;
}
```

---

## 📊 Queries de Análise

### 1. Sessão Média por Jogador

```sql
SELECT 
  char_name,
  COUNT(*) as total_logins,
  AVG(session_time) / 60 as avg_session_minutes,
  SUM(session_time) / 3600 as total_hours_played
FROM login_log
WHERE action = 'LOGOUT'
  AND timestamp >= UNIX_TIMESTAMP(DATE_SUB(NOW(), INTERVAL 30 DAY))
GROUP BY char_id
ORDER BY total_hours_played DESC
LIMIT 20;
```

### 2. Detecção de Multi-Login

```sql
-- Múltiplos logins do mesmo IP
SELECT 
  ip,
  COUNT(DISTINCT char_id) as unique_chars,
  GROUP_CONCAT(DISTINCT char_name) as characters
FROM login_log
WHERE action = 'LOGIN'
  AND timestamp >= UNIX_TIMESTAMP(DATE_SUB(NOW(), INTERVAL 1 DAY))
GROUP BY ip
HAVING unique_chars > 3
ORDER BY unique_chars DESC;
```

### 3. Inflação de Zeny

```sql
SELECT 
  DATE(FROM_UNIXTIME(timestamp)) as day,
  SUM(CASE WHEN amount > 0 THEN amount ELSE 0 END) as zeny_created,
  ABS(SUM(CASE WHEN amount < 0 THEN amount ELSE 0 END)) as zeny_destroyed,
  SUM(amount) as net_change
FROM zeny_log
WHERE timestamp >= UNIX_TIMESTAMP(DATE_SUB(NOW(), INTERVAL 30 DAY))
GROUP BY day
ORDER BY day DESC;
```

### 4. Items Mais Dropados

```sql
SELECT 
  item_name,
  COUNT(*) as drop_count,
  COUNT(DISTINCT char_id) as unique_players
FROM item_log
WHERE action = 'GET'
  AND source = 'MOB_DROP'
GROUP BY item_id
ORDER BY drop_count DESC
LIMIT 20;
```

### 5. MVP Competition

```sql
SELECT 
  victim_name as mvp_name,
  COUNT(*) as times_killed,
  COUNT(DISTINCT killer_id) as unique_killers,
  MAX(FROM_UNIXTIME(timestamp)) as last_killed
FROM combat_log
WHERE victim_type = 'MVP'
GROUP BY victim_id
ORDER BY times_killed DESC;
```

---

## 🎯 Dashboard NPC

```javascript
//═══════════════════════════════════════════════════════════
// SERVER STATISTICS DASHBOARD
//═══════════════════════════════════════════════════════════

prontera,160,170,4	script	Server Stats	4_BOARD3	{
	
	mes "[Server Statistics]";
	mes "Estatísticas em tempo real!";
	next;
	
	mes "[Server Stats]";
	mes "Escolha uma categoria:";
	next;
	
	switch (select("Players:Economy:Combat:Items:Cancelar")) {
		case 1: goto L_Players;
		case 2: goto L_Economy;
		case 3: goto L_Combat;
		case 4: goto L_Items;
		case 5: close;
	}

L_Players:
	mes "[Players Stats]";
	
	// Online agora
	query_sql("SELECT COUNT(*) FROM char WHERE online = 1", .@online);
	mes "Online agora: ^00FF00" + .@online + "^000000";
	
	// Peak hoje
	query_sql("SELECT MAX(cnt) FROM (SELECT COUNT(*) as cnt FROM login_log WHERE action = 'LOGIN' AND timestamp >= UNIX_TIMESTAMP(CURDATE()) GROUP BY HOUR(FROM_UNIXTIME(timestamp))) as subq", .@peak);
	mes "Peak hoje: ^FFD700" + .@peak + "^000000";
	
	// Novos hoje
	query_sql("SELECT COUNT(*) FROM char WHERE create_time >= UNIX_TIMESTAMP(CURDATE())", .@new);
	mes "Novos hoje: ^0000FF" + .@new + "^000000";
	
	close;

L_Economy:
	mes "[Economy Stats]";
	
	// Zeny total
	query_sql("SELECT SUM(zeny) FROM char", .@total_zeny);
	mes "Zeny em circulação: ^FFD700" + .@total_zeny + "^000000";
	
	// Criado hoje
	query_sql("SELECT SUM(amount) FROM zeny_log WHERE amount > 0 AND timestamp >= UNIX_TIMESTAMP(CURDATE())", .@created);
	mes "Criado hoje: ^00FF00+" + .@created + "^000000";
	
	// Destruído hoje
	query_sql("SELECT ABS(SUM(amount)) FROM zeny_log WHERE amount < 0 AND timestamp >= UNIX_TIMESTAMP(CURDATE())", .@destroyed);
	mes "Destruído hoje: ^FF0000-" + .@destroyed + "^000000";
	
	close;

L_Combat:
	mes "[Combat Stats]";
	
	// MVPs mortos hoje
	query_sql("SELECT COUNT(*) FROM combat_log WHERE victim_type = 'MVP' AND timestamp >= UNIX_TIMESTAMP(CURDATE())", .@mvps);
	mes "MVPs mortos hoje: ^FF0000" + .@mvps + "^000000";
	
	// PvP kills hoje
	query_sql("SELECT COUNT(*) FROM combat_log WHERE victim_type = 'PLAYER' AND timestamp >= UNIX_TIMESTAMP(CURDATE())", .@pvp);
	mes "PvP kills hoje: ^0000FF" + .@pvp + "^000000";
	
	close;

L_Items:
	mes "[Item Stats]";
	
	// Items criados hoje
	query_sql("SELECT COUNT(*) FROM item_log WHERE action = 'GET' AND timestamp >= UNIX_TIMESTAMP(CURDATE())", .@created);
	mes "Items obtidos hoje: ^00FF00" + .@created + "^000000";
	
	// Item mais popular
	query_sql("SELECT item_name, COUNT(*) as cnt FROM item_log WHERE timestamp >= UNIX_TIMESTAMP(CURDATE()) GROUP BY item_id ORDER BY cnt DESC LIMIT 1", .@top_item$, .@top_count);
	mes "Mais popular: ^FFD700" + .@top_item$ + "^000000 (" + .@top_count + "x)";
	
	close;
}
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ Estrutura SQL para logs customizados  
✅ Login/Logout tracking  
✅ Zeny tracking com auditoria  
✅ Item tracking completo  
✅ Combat logging  
✅ Queries de análise  
✅ Detecção de padrões suspeitos  
✅ Dashboard de estatísticas  

---

**[→ Próxima Aula: Rankings Dinâmicos](aula-13-rankings-dinamicos.md)**

[← Aula Anterior](aula-11-sql-queries.md) | [Voltar ao Módulo](README.md)

