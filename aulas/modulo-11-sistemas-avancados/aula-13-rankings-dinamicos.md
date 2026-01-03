# Aula 13: Rankings Dinâmicos e Leaderboards

## 🎯 Objetivo da Aula

Criar sistemas de ranking dinâmicos, leaderboards em tempo real, seasonal rankings e sistemas de recompensa por posição.

**Duração estimada:** 2 horas  
**Nível:** Avançado

---

## 📖 Rankings - Por Que?

### Motivação:

```
SEM RANKINGS:
"Sou bom no jogo?"
    ↓
Não sabe onde está
    ↓
Sem meta para melhorar ❌

COM RANKINGS:
"Sou #47 em PvP!"
    ↓
Meta clara: chegar ao Top 10
    ↓
Motivação para jogar! ✅
```

### Tipos de Rankings:

```
1. ESTÁTICOS (nunca mudam)
   - First to 99
   - First to MVP
   
2. DINÂMICOS (atualizam sempre)
   - PvP Kills
   - Zeny
   - Level
   
3. SEASONAL (resetam)
   - Mensal
   - Trimestral
   - Anual
```

---

## 💡 SQL para Rankings

```sql
-- ════════════════════════════════════════════════════════
-- TABELA DE RANKINGS
-- ════════════════════════════════════════════════════════

CREATE TABLE IF NOT EXISTS `rankings` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `char_id` INT NOT NULL,
  `char_name` VARCHAR(30) NOT NULL,
  `ranking_type` VARCHAR(30) NOT NULL,
  `score` BIGINT NOT NULL DEFAULT 0,
  `rank` INT NOT NULL DEFAULT 0,
  `previous_rank` INT DEFAULT 0,
  `season` VARCHAR(20) DEFAULT 'current',
  `last_update` INT NOT NULL,
  UNIQUE KEY `unique_rank` (`char_id`, `ranking_type`, `season`),
  INDEX `idx_type` (`ranking_type`),
  INDEX `idx_score` (`score` DESC),
  INDEX `idx_rank` (`rank`),
  INDEX `idx_season` (`season`)
) ENGINE=MyISAM;

-- ════════════════════════════════════════════════════════
-- TABELA DE SEASONS
-- ════════════════════════════════════════════════════════

CREATE TABLE IF NOT EXISTS `ranking_seasons` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `season_name` VARCHAR(20) NOT NULL,
  `start_time` INT NOT NULL,
  `end_time` INT DEFAULT 0,
  `is_active` TINYINT(1) DEFAULT 1,
  INDEX `idx_active` (`is_active`)
) ENGINE=MyISAM;

-- ════════════════════════════════════════════════════════
-- TABELA DE RECOMPENSAS POR RANK
-- ════════════════════════════════════════════════════════

CREATE TABLE IF NOT EXISTS `ranking_rewards` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `ranking_type` VARCHAR(30) NOT NULL,
  `min_rank` INT NOT NULL,
  `max_rank` INT NOT NULL,
  `reward_item_id` INT NOT NULL,
  `reward_amount` INT NOT NULL,
  `reward_zeny` INT DEFAULT 0,
  `reward_title` VARCHAR(50) DEFAULT '',
  INDEX `idx_type` (`ranking_type`)
) ENGINE=MyISAM;

-- Exemplo de recompensas
INSERT INTO `ranking_rewards` VALUES
(1, 'PVP', 1, 1, 7539, 100, 10000000, 'PvP Emperor'),
(2, 'PVP', 2, 3, 7539, 50, 5000000, 'PvP Master'),
(3, 'PVP', 4, 10, 7539, 25, 2000000, 'PvP Expert'),
(4, 'ZENY', 1, 1, 674, 10, 0, 'Richest Player'),
(5, 'MVP', 1, 1, 7227, 50, 0, 'MVP Hunter');
```

---

## 🎨 Funções de Ranking

```javascript
//═══════════════════════════════════════════════════════════
// RANKING SYSTEM FUNCTIONS
//═══════════════════════════════════════════════════════════

// ────────────────────────────────────
// ATUALIZAR SCORE
// ────────────────────────────────────

function	script	Ranking_UpdateScore	{
	// getarg(0) = char_id
	// getarg(1) = ranking_type
	// getarg(2) = novo_score
	
	.@char_id = getarg(0);
	.@type$ = getarg(1);
	.@score = getarg(2);
	
	// Pegar season atual
	.@season$ = callfunc("Ranking_GetCurrentSeason");
	
	// Verificar se já existe registro
	.@query$ = "SELECT score, rank FROM rankings " +
	            "WHERE char_id = " + .@char_id + " " +
	            "AND ranking_type = '" + escape_sql(.@type$) + "' " +
	            "AND season = '" + .@season$ + "'";
	
	if (query_sql(.@query$, .@old_score, .@old_rank) == 0) {
		// Novo registro
		.@insert$ = "INSERT INTO rankings " +
		             "(char_id, char_name, ranking_type, score, season, last_update) " +
		             "VALUES (" +
		             .@char_id + ", '" +
		             escape_sql(rid2name(.@char_id)) + "', '" +
		             escape_sql(.@type$) + "', " +
		             .@score + ", '" +
		             .@season$ + "', " +
		             gettimetick(2) + ")";
		query_sql(.@insert$);
	}
	else {
		// Atualizar existente
		.@update$ = "UPDATE rankings SET " +
		             "score = " + .@score + ", " +
		             "previous_rank = rank, " +
		             "last_update = " + gettimetick(2) + " " +
		             "WHERE char_id = " + .@char_id + " " +
		             "AND ranking_type = '" + escape_sql(.@type$) + "' " +
		             "AND season = '" + .@season$ + "'";
		query_sql(.@update$);
	}
	
	// Recalcular ranks
	callfunc "Ranking_RecalculateRanks", .@type$, .@season$;
	
	return 1;
}

// ────────────────────────────────────
// RECALCULAR RANKS (Posições)
// ────────────────────────────────────

function	script	Ranking_RecalculateRanks	{
	.@type$ = getarg(0);
	.@season$ = getarg(1);
	
	// Usar variável temporária para rank
	.@query$ = "SET @rank = 0; " +
	            "UPDATE rankings " +
	            "SET rank = (@rank := @rank + 1) " +
	            "WHERE ranking_type = '" + escape_sql(.@type$) + "' " +
	            "AND season = '" + .@season$ + "' " +
	            "ORDER BY score DESC";
	
	query_sql(.@query$);
	
	return 1;
}

// ────────────────────────────────────
// PEGAR RANK DE UM JOGADOR
// ────────────────────────────────────

function	script	Ranking_GetRank	{
	.@char_id = getarg(0);
	.@type$ = getarg(1);
	.@season$ = getarg(2, "current");
	
	.@query$ = "SELECT rank, score FROM rankings " +
	            "WHERE char_id = " + .@char_id + " " +
	            "AND ranking_type = '" + escape_sql(.@type$) + "' " +
	            "AND season = '" + .@season$ + "'";
	
	if (query_sql(.@query$, .@rank, .@score) == 0) {
		return 0;  // Não rankeado
	}
	
	// Salvar em variáveis temporárias
	$@temp_rank = .@rank;
	$@temp_score = .@score;
	
	return .@rank;
}

// ────────────────────────────────────
// PEGAR TOP N
// ────────────────────────────────────

function	script	Ranking_GetTop	{
	.@type$ = getarg(0);
	.@limit = getarg(1, 10);
	.@season$ = getarg(2, "current");
	
	.@query$ = "SELECT char_name, score, rank " +
	            "FROM rankings " +
	            "WHERE ranking_type = '" + escape_sql(.@type$) + "' " +
	            "AND season = '" + .@season$ + "' " +
	            "ORDER BY rank ASC " +
	            "LIMIT " + .@limit;
	
	.@rows = query_sql(.@query$, .@names$, .@scores, .@ranks);
	
	// Salvar em arrays globais
	copyarray $@ranking_names$[0], .@names$[0], .@rows;
	copyarray $@ranking_scores[0], .@scores[0], .@rows;
	copyarray $@ranking_ranks[0], .@ranks[0], .@rows;
	
	return .@rows;
}

// ────────────────────────────────────
// SEASON MANAGER
// ────────────────────────────────────

function	script	Ranking_GetCurrentSeason	{
	.@query$ = "SELECT season_name FROM ranking_seasons WHERE is_active = 1 LIMIT 1";
	
	if (query_sql(.@query$, .@season$) == 0) {
		return "current";  // Default
	}
	
	return .@season$;
}

function	script	Ranking_EndSeason	{
	// Finalizar season atual
	query_sql("UPDATE ranking_seasons SET is_active = 0, end_time = " + gettimetick(2) + " WHERE is_active = 1");
	
	// Criar nova season
	.@new_season$ = "Season_" + gettime(GETTIME_YEAR) + "_" + gettime(GETTIME_MONTH);
	
	.@insert$ = "INSERT INTO ranking_seasons (season_name, start_time, is_active) " +
	             "VALUES ('" + .@new_season$ + "', " + gettimetick(2) + ", 1)";
	query_sql(.@insert$);
	
	// Anunciar
	announce "═══════════════════════════════", bc_all | bc_WoE;
	announce "NOVA SEASON DE RANKING INICIOU!", bc_all | bc_WoE;
	announce .@new_season$, bc_all | bc_blue;
	announce "═══════════════════════════════", bc_all | bc_WoE;
	
	return 1;
}
```

---

## 🏆 NPC de Rankings

```javascript
//═══════════════════════════════════════════════════════════
// RANKING BOARD NPC
//═══════════════════════════════════════════════════════════

prontera,150,175,4	script	Ranking Board	4_BOARD2	{
	
	mes "[Ranking Board]";
	mes "^0000FF╔════════════════════╗^000000";
	mes "^0000FF║  LEADERBOARDS      ║^000000";
	mes "^0000FF╚════════════════════╝^000000";
	next;
	
	mes "[Ranking Board]";
	mes "Qual ranking deseja ver?";
	next;
	
	switch (select("PvP Kills:MVP Kills:Zeny:Level:WoE Score:Meu Perfil:Cancelar")) {
		case 1: .@type$ = "PVP"; .@title$ = "PvP Kills"; goto L_ShowRanking;
		case 2: .@type$ = "MVP"; .@title$ = "MVP Kills"; goto L_ShowRanking;
		case 3: .@type$ = "ZENY"; .@title$ = "Richest Players"; goto L_ShowRanking;
		case 4: .@type$ = "LEVEL"; .@title$ = "Highest Level"; goto L_ShowRanking;
		case 5: .@type$ = "WOE"; .@title$ = "WoE Score"; goto L_ShowRanking;
		case 6: goto L_MyProfile;
		case 7: close;
	}

L_ShowRanking:
	// Pegar top 10
	.@rows = callfunc("Ranking_GetTop", .@type$, 10, "current");
	
	mes "[" + .@title$ + "]";
	mes "^FFD700═══ TOP 10 ═══^000000";
	mes " ";
	
	if (.@rows == 0) {
		mes "Nenhum jogador rankeado ainda!";
		close;
	}
	
	for (.@i = 0; .@i < .@rows; .@i++) {
		// Medals para top 3
		switch (.@i) {
			case 0: .@medal$ = "^FFD700🥇^000000"; break;
			case 1: .@medal$ = "^C0C0C0🥈^000000"; break;
			case 2: .@medal$ = "^CD7F32🥉^000000"; break;
			default: .@medal$ = "  [" + ($@ranking_ranks[.@i]) + "]"; break;
		}
		
		mes .@medal$ + " " + $@ranking_names$[.@i];
		mes "     Score: ^0000FF" + $@ranking_scores[.@i] + "^000000";
		
		if (.@i < .@rows - 1) mes " ";
	}
	
	next;
	
	// Verificar posição do jogador
	.@my_rank = callfunc("Ranking_GetRank", getcharid(0), .@type$, "current");
	
	if (.@my_rank > 0) {
		mes "[" + .@title$ + "]";
		mes "Sua posição:";
		mes " ";
		mes "Rank: ^FFD700#" + .@my_rank + "^000000";
		mes "Score: ^0000FF" + $@temp_score + "^000000";
		
		// Mostrar quanto falta para próximo rank
		if (.@my_rank > 1) {
			.@next_rank = .@my_rank - 1;
			
			.@query$ = "SELECT score FROM rankings " +
			            "WHERE ranking_type = '" + .@type$ + "' " +
			            "AND season = 'current' " +
			            "AND rank = " + .@next_rank;
			
			if (query_sql(.@query$, .@next_score) > 0) {
				.@diff = .@next_score - $@temp_score;
				mes " ";
				mes "Para #" + .@next_rank + ": ^FF0000" + .@diff + " pontos^000000";
			}
		}
	}
	else {
		mes "[" + .@title$ + "]";
		mes "Você ainda não está rankeado";
		mes "nesta categoria!";
	}
	
	close;

L_MyProfile:
	mes "[Meu Perfil]";
	mes "^0000FF" + strcharinfo(0) + "^000000";
	mes "════════════════════";
	mes " ";
	
	// Buscar todas as posições do jogador
	.@query$ = "SELECT ranking_type, rank, score " +
	            "FROM rankings " +
	            "WHERE char_id = " + getcharid(0) + " " +
	            "AND season = 'current' " +
	            "ORDER BY rank ASC";
	
	.@rows = query_sql(.@query$, .@types$, .@ranks, .@scores);
	
	if (.@rows == 0) {
		mes "Você não está rankeado";
		mes "em nenhuma categoria ainda!";
		close;
	}
	
	mes "Seus rankings:";
	mes " ";
	
	for (.@i = 0; .@i < .@rows; .@i++) {
		mes "^FFD700" + .@types$[.@i] + ":^000000";
		mes "  Rank: #" + .@ranks[.@i];
		mes "  Score: " + .@scores[.@i];
		if (.@i < .@rows - 1) mes " ";
	}
	
	next;
	
	// Calcular rank médio
	.@avg_rank = 0;
	for (.@i = 0; .@i < .@rows; .@i++) {
		.@avg_rank += .@ranks[.@i];
	}
	.@avg_rank = .@avg_rank / .@rows;
	
	mes "[Meu Perfil]";
	mes "Rank médio: ^0000FF#" + .@avg_rank + "^000000";
	mes " ";
	
	// Título baseado em melhor rank
	.@best_rank = .@ranks[0];
	
	if (.@best_rank == 1) {
		mes "Título: ^FFD700Emperor^000000";
	}
	else if (.@best_rank <= 3) {
		mes "Título: ^0000FFMaster^000000";
	}
	else if (.@best_rank <= 10) {
		mes "Título: ^00FF00Expert^000000";
	}
	else if (.@best_rank <= 50) {
		mes "Título: ^FFFFFFCompetitor^000000";
	}
	else {
		mes "Título: ^808080Challenger^000000";
	}
	
	close;
}
```

---

## 🎁 Sistema de Recompensas

```javascript
//═══════════════════════════════════════════════════════════
// RANKING REWARDS SYSTEM
//═══════════════════════════════════════════════════════════

// ────────────────────────────────────
// DISTRIBUIR RECOMPENSAS (End of Season)
// ────────────────────────────────────

function	script	Ranking_DistributeRewards	{
	.@type$ = getarg(0);
	.@season$ = getarg(1);
	
	// Buscar todos os rankeados deste tipo
	.@query$ = "SELECT char_id, char_name, rank, score " +
	            "FROM rankings " +
	            "WHERE ranking_type = '" + escape_sql(.@type$) + "' " +
	            "AND season = '" + .@season$ + "' " +
	            "ORDER BY rank ASC";
	
	.@rows = query_sql(.@query$, .@char_ids, .@names$, .@ranks, .@scores);
	
	if (.@rows == 0) return 0;
	
	// Para cada jogador
	for (.@i = 0; .@i < .@rows; .@i++) {
		.@char_id = .@char_ids[.@i];
		.@rank = .@ranks[.@i];
		
		// Buscar recompensa apropriada
		.@reward_query$ = "SELECT reward_item_id, reward_amount, reward_zeny, reward_title " +
		                   "FROM ranking_rewards " +
		                   "WHERE ranking_type = '" + escape_sql(.@type$) + "' " +
		                   "AND " + .@rank + " >= min_rank " +
		                   "AND " + .@rank + " <= max_rank " +
		                   "LIMIT 1";
		
		if (query_sql(.@reward_query$, .@item_id, .@item_amt, .@zeny, .@title$) > 0) {
			// Dar recompensa via mail ou direct
			if (isloggedin(.@char_id)) {
				attachrid(.@char_id);
				
				// Item
				if (.@item_id > 0 && .@item_amt > 0) {
					getitem .@item_id, .@item_amt;
				}
				
				// Zeny
				if (.@zeny > 0) {
					Zeny += .@zeny;
				}
				
				// Anunciar
				announce "Recompensa de Ranking recebida! Rank #" + .@rank + " em " + .@type$, bc_self | bc_blue;
				
				// Título (implementar sistema de títulos)
				if (.@title$ != "") {
					dispbottom "Título desbloqueado: " + .@title$;
				}
			}
			else {
				// Enviar por mail (implementar)
			}
		}
	}
	
	return .@rows;
}

// ────────────────────────────────────
// EVENTO: End of Season
// ────────────────────────────────────

-	script	SeasonController	-1,{
end;

OnInit:
	// Verificar todo dia à meia-noite
	end;

OnClock0000:
	// Verificar se é fim de season
	.@day = gettime(GETTIME_DAYOFMONTH);
	
	// Se é dia 1, finalizar season anterior
	if (.@day == 1) {
		announce "FINALIZANDO SEASON...", bc_all | bc_WoE;
		
		// Distribuir recompensas
		callfunc "Ranking_DistributeRewards", "PVP", callfunc("Ranking_GetCurrentSeason");
		callfunc "Ranking_DistributeRewards", "MVP", callfunc("Ranking_GetCurrentSeason");
		callfunc "Ranking_DistributeRewards", "ZENY", callfunc("Ranking_GetCurrentSeason");
		
		// Iniciar nova season
		callfunc "Ranking_EndSeason";
	}
	
	end;
}
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ Sistema completo de rankings  
✅ Rankings dinâmicos (tempo real)  
✅ Seasonal rankings  
✅ Funções de update/recalculate  
✅ Leaderboards visuais  
✅ Perfil de jogador  
✅ Sistema de recompensas por rank  
✅ Distribuição automática end-of-season  

---

**[→ Próxima Aula: Web Integration](aula-14-web-integration.md)**

[← Aula Anterior](aula-12-custom-logs.md) | [Voltar ao Módulo](README.md)

