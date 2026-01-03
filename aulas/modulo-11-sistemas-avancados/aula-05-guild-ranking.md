# Aula 05: Guild Ranking e Sistema de Reputação

## 🎯 Objetivo da Aula

Criar sistema completo de ranking de guilds, pontos de reputação, níveis de guild e benefícios baseados em ranking.

**Duração estimada:** 2 horas  
**Nível:** Avançado

---

## 📖 Sistema de Ranking - Conceitos

### Por Que Ranking?

```
SEM RANKING:
Guilds existem
    ↓
Mas sem competição
    ↓
Sem motivação ❌

COM RANKING:
"Somos #1!"
    ↓
Competição saudável
    ↓
Guilds se esforçam ✅
```

### Tipos de Ranking:

```
1. RANKING POR PONTOS:
   - Atividades dão pontos
   - Mais pontos = melhor posição

2. RANKING POR ELO/RATING:
   - Similar a xadrez/LoL
   - Win/Loss afeta rating

3. RANKING POR CONQUISTAS:
   - Castelos WoE
   - Bosses derrotados
   - Dungeons completadas

4. RANKING HÍBRIDO:
   - Combina múltiplos fatores
   - Mais completo
```

---

## 💡 Sistema de Pontos

### Como Ganhar Pontos:

```javascript
ATIVIDADES                  PONTOS
─────────────────────────  ──────
Vencer WoE                  +500
Conquistar castelo          +1000
Vencer GvG                  +300
Boss MVP (guild)            +100
Quest de guild completa     +50
Membro atingir lv 99        +20
Doação à guild              +10
Daily login (guild ativa)   +5
```

### Como Perder Pontos:

```javascript
Perder castelo              -500
Perder GvG                  -100
Membro banido               -50
Inatividade (7 dias)        -10/dia
```

---

## 🎨 Estrutura SQL Completa

```sql
-- ════════════════════════════════════
-- TABELA DE RANKING
-- ════════════════════════════════════

CREATE TABLE IF NOT EXISTS `guild_ranking` (
  `guild_id` INT PRIMARY KEY,
  `guild_name` VARCHAR(24) NOT NULL,
  `guild_level` INT DEFAULT 1,
  `points` INT DEFAULT 0,
  `rating` INT DEFAULT 1000,
  `rank` INT DEFAULT 0,
  `reputation` VARCHAR(20) DEFAULT 'Unknown',
  
  -- Estatísticas de WoE
  `woe_wins` INT DEFAULT 0,
  `woe_losses` INT DEFAULT 0,
  `castles_conquered` INT DEFAULT 0,
  `castles_lost` INT DEFAULT 0,
  
  -- Estatísticas de GvG
  `gvg_wins` INT DEFAULT 0,
  `gvg_losses` INT DEFAULT 0,
  `gvg_draws` INT DEFAULT 0,
  
  -- Estatísticas gerais
  `mvp_kills` INT DEFAULT 0,
  `quests_completed` INT DEFAULT 0,
  `total_members` INT DEFAULT 0,
  `active_members` INT DEFAULT 0,
  
  -- Timestamps
  `last_update` INT NOT NULL,
  `created_at` INT NOT NULL,
  
  INDEX `idx_points` (`points` DESC),
  INDEX `idx_rating` (`rating` DESC),
  INDEX `idx_rank` (`rank`)
) ENGINE=MyISAM;

-- ════════════════════════════════════
-- TABELA DE HISTÓRICO DE PONTOS
-- ════════════════════════════════════

CREATE TABLE IF NOT EXISTS `guild_points_log` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `guild_id` INT NOT NULL,
  `points_change` INT NOT NULL,
  `reason` VARCHAR(100) NOT NULL,
  `previous_points` INT NOT NULL,
  `new_points` INT NOT NULL,
  `timestamp` INT NOT NULL,
  INDEX `idx_guild` (`guild_id`),
  INDEX `idx_time` (`timestamp`)
) ENGINE=MyISAM;

-- ════════════════════════════════════
-- TABELA DE REPUTAÇÃO
-- ════════════════════════════════════

CREATE TABLE IF NOT EXISTS `guild_reputation_tiers` (
  `tier` INT PRIMARY KEY,
  `name` VARCHAR(30) NOT NULL,
  `min_points` INT NOT NULL,
  `max_points` INT NOT NULL,
  `bonus_desc` VARCHAR(100) NOT NULL
) ENGINE=MyISAM;

-- Inserir tiers de reputação
INSERT INTO `guild_reputation_tiers` VALUES
(1, 'Unknown', 0, 999, 'Nenhum bônus'),
(2, 'Known', 1000, 2499, '+5% EXP em party'),
(3, 'Recognized', 2500, 4999, '+10% EXP, +5% DROP'),
(4, 'Famous', 5000, 9999, '+15% EXP, +10% DROP'),
(5, 'Renowned', 10000, 19999, '+20% EXP, +15% DROP, acesso especial'),
(6, 'Legendary', 20000, 999999, '+25% EXP, +20% DROP, todas as vantagens');
```

---

## 🔧 Funções de Gerenciamento

```javascript
//═══════════════════════════════════════════════════════════
// GUILD RANKING - FUNÇÕES DE CONTROLE
//═══════════════════════════════════════════════════════════

// ────────────────────────────────────
// ADICIONAR PONTOS
// ────────────────────────────────────

function	script	GuildAddPoints	{
	// getarg(0) = guild_id
	// getarg(1) = pontos a adicionar
	// getarg(2) = razão
	
	.@guild_id = getarg(0);
	.@points = getarg(1);
	.@reason$ = getarg(2);
	
	// Buscar pontos atuais
	.@query$ = "SELECT points FROM guild_ranking WHERE guild_id = " + .@guild_id;
	
	if (query_sql(.@query$, .@current_points) == 0) {
		// Guild não existe no ranking, criar
		.@create$ = "INSERT INTO guild_ranking " +
		             "(guild_id, guild_name, points, last_update, created_at) " +
		             "VALUES (" +
		             .@guild_id + ", '" +
		             escape_sql(getguildname(.@guild_id)) + "', " +
		             .@points + ", " +
		             gettimetick(2) + ", " +
		             gettimetick(2) + ")";
		query_sql(.@create$);
		
		.@current_points = 0;
	}
	
	// Calcular novos pontos
	.@new_points = .@current_points + .@points;
	
	// Não permitir pontos negativos
	if (.@new_points < 0) .@new_points = 0;
	
	// Atualizar
	.@update$ = "UPDATE guild_ranking " +
	             "SET points = " + .@new_points + ", " +
	             "last_update = " + gettimetick(2) + " " +
	             "WHERE guild_id = " + .@guild_id;
	query_sql(.@update$);
	
	// Registrar no log
	.@log$ = "INSERT INTO guild_points_log " +
	          "(guild_id, points_change, reason, previous_points, new_points, timestamp) " +
	          "VALUES (" +
	          .@guild_id + ", " +
	          .@points + ", '" +
	          escape_sql(.@reason$) + "', " +
	          .@current_points + ", " +
	          .@new_points + ", " +
	          gettimetick(2) + ")";
	query_sql(.@log$);
	
	// Atualizar ranking (posições)
	callfunc "UpdateGuildRanks";
	
	// Atualizar reputação
	callfunc "UpdateGuildReputation", .@guild_id;
	
	return .@new_points;
}

// ────────────────────────────────────
// ATUALIZAR RANKS (Posições)
// ────────────────────────────────────

function	script	UpdateGuildRanks	{
	// Atualizar campo 'rank' baseado em pontos
	.@query$ = "SET @rank = 0; " +
	            "UPDATE guild_ranking " +
	            "SET rank = (@rank := @rank + 1) " +
	            "ORDER BY points DESC";
	
	query_sql(.@query$);
	
	return 1;
}

// ────────────────────────────────────
// ATUALIZAR REPUTAÇÃO
// ────────────────────────────────────

function	script	UpdateGuildReputation	{
	.@guild_id = getarg(0);
	
	// Buscar pontos
	.@query$ = "SELECT points FROM guild_ranking WHERE guild_id = " + .@guild_id;
	query_sql(.@query$, .@points);
	
	// Determinar tier de reputação
	.@rep_query$ = "SELECT name FROM guild_reputation_tiers " +
	                "WHERE " + .@points + " >= min_points " +
	                "AND " + .@points + " <= max_points " +
	                "LIMIT 1";
	
	query_sql(.@rep_query$, .@reputation$);
	
	// Atualizar
	.@update$ = "UPDATE guild_ranking " +
	             "SET reputation = '" + escape_sql(.@reputation$) + "' " +
	             "WHERE guild_id = " + .@guild_id;
	query_sql(.@update$);
	
	return 1;
}

// ────────────────────────────────────
// PEGAR RANK DA GUILD
// ────────────────────────────────────

function	script	GetGuildRank	{
	.@guild_id = getarg(0);
	
	.@query$ = "SELECT rank, points, reputation " +
	            "FROM guild_ranking " +
	            "WHERE guild_id = " + .@guild_id;
	
	if (query_sql(.@query$, .@rank, .@points, .@rep$) == 0) {
		return 0;  // Não rankeada
	}
	
	// Retornar rank (também setar variáveis temporárias)
	$@guild_rank = .@rank;
	$@guild_points = .@points;
	$@guild_reputation$ = .@rep$;
	
	return .@rank;
}
```

---

## 🎯 NPC de Ranking

```javascript
//═══════════════════════════════════════════════════════════
// GUILD RANKING NPC
//═══════════════════════════════════════════════════════════

prontera,185,190,4	script	Guild Ranking	4_F_KAFRA6	{
	
	mes "[Guild Ranking]";
	mes "^0000FFGuild Ranking System^000000";
	mes "════════════════════";
	next;
	
	mes "[Guild Ranking]";
	mes "O que deseja ver?";
	next;
	
	switch (select("Top 10 Guilds:Minha Guild:Como Ganhar Pontos:Reputação:Histórico:Cancelar")) {
		case 1: goto L_Top10;
		case 2: goto L_MyGuild;
		case 3: goto L_HowToEarn;
		case 4: goto L_Reputation;
		case 5: goto L_History;
		case 6: close;
	}

// ════════════════════════════════════════════════════════
// TOP 10 GUILDS
// ════════════════════════════════════════════════════════

L_Top10:
	mes "[Guild Ranking]";
	mes "^FFD700═════ TOP 10 GUILDS ═════^000000";
	mes " ";
	
	// Query top 10
	.@query$ = "SELECT guild_name, points, reputation, woe_wins, gvg_wins " +
	            "FROM guild_ranking " +
	            "ORDER BY points DESC " +
	            "LIMIT 10";
	
	.@rows = query_sql(.@query$, .@names$, .@points, .@reps$, .@woe, .@gvg);
	
	if (.@rows == 0) {
		mes "Nenhuma guild rankeada ainda!";
		close;
	}
	
	for (.@i = 0; .@i < .@rows; .@i++) {
		// Medal para top 3
		switch (.@i) {
			case 0: .@medal$ = "^FFD700🥇^000000"; break;
			case 1: .@medal$ = "^C0C0C0🥈^000000"; break;
			case 2: .@medal$ = "^CD7F32🥉^000000"; break;
			default: .@medal$ = "  [" + (.@i + 1) + "]"; break;
		}
		
		mes .@medal$ + " ^0000FF" + .@names$[.@i] + "^000000";
		mes "     Pontos: ^00FF00" + .@points[.@i] + "^000000 | " + .@reps$[.@i];
		mes "     WoE: " + .@woe[.@i] + " | GvG: " + .@gvg[.@i];
		
		if (.@i < .@rows - 1) mes " ";
	}
	
	close;

// ════════════════════════════════════════════════════════
// MINHA GUILD
// ════════════════════════════════════════════════════════

L_MyGuild:
	.@guild_id = getcharid(2);
	
	if (.@guild_id == 0) {
		mes "[Guild Ranking]";
		mes "Você não está em uma guild!";
		close;
	}
	
	// Buscar dados da guild
	.@query$ = "SELECT rank, points, reputation, " +
	            "woe_wins, woe_losses, gvg_wins, gvg_losses, " +
	            "mvp_kills, quests_completed " +
	            "FROM guild_ranking " +
	            "WHERE guild_id = " + .@guild_id;
	
	if (query_sql(.@query$, .@rank, .@points, .@rep$,
	               .@woe_w, .@woe_l, .@gvg_w, .@gvg_l,
	               .@mvps, .@quests) == 0) {
		mes "[Guild Ranking]";
		mes "Sua guild ainda não está";
		mes "no ranking!";
		mes " ";
		mes "Complete atividades para";
		mes "começar a ganhar pontos!";
		close;
	}
	
	mes "[Guild Ranking]";
	mes "^0000FF" + getguildname(.@guild_id) + "^000000";
	mes "════════════════════";
	mes " ";
	mes "Rank: ^FFD700#" + .@rank + "^000000";
	mes "Pontos: ^00FF00" + .@points + "^000000";
	mes "Reputação: ^FF00FF" + .@rep$ + "^000000";
	next;
	
	mes "[Guild Ranking]";
	mes "^0000FFEstatísticas^000000";
	mes " ";
	mes "^FF0000WoE:^000000";
	mes "  Vitórias: " + .@woe_w;
	mes "  Derrotas: " + .@woe_l;
	mes " ";
	mes "^0000FFGvG:^000000";
	mes "  Vitórias: " + .@gvg_w;
	mes "  Derrotas: " + .@gvg_l;
	mes " ";
	mes "MVPs: " + .@mvps;
	mes "Quests: " + .@quests;
	
	close;

// ════════════════════════════════════════════════════════
// COMO GANHAR PONTOS
// ════════════════════════════════════════════════════════

L_HowToEarn:
	mes "[Guild Ranking]";
	mes "^00FF00Como Ganhar Pontos^000000";
	mes "════════════════════";
	mes " ";
	mes "^FFD700Atividades de Guild:^000000";
	mes " ";
	mes "• Vencer WoE: ^00FF00+500^000000";
	mes "• Conquistar castelo: ^00FF00+1000^000000";
	mes "• Vencer GvG: ^00FF00+300^000000";
	mes "• Boss MVP (guild): ^00FF00+100^000000";
	mes "• Quest completa: ^00FF00+50^000000";
	mes "• Membro lv 99: ^00FF00+20^000000";
	mes "• Doação: ^00FF00+10^000000";
	mes "• Daily login ativo: ^00FF00+5^000000";
	next;
	
	mes "[Guild Ranking]";
	mes "^FF0000Perda de Pontos:^000000";
	mes " ";
	mes "• Perder castelo: ^FF0000-500^000000";
	mes "• Perder GvG: ^FF0000-100^000000";
	mes "• Membro banido: ^FF0000-50^000000";
	mes "• Inatividade (7d): ^FF0000-10/dia^000000";
	
	close;

// ════════════════════════════════════════════════════════
// TIERS DE REPUTAÇÃO
// ════════════════════════════════════════════════════════

L_Reputation:
	mes "[Guild Ranking]";
	mes "^FF00FFTiers de Reputação^000000";
	mes "════════════════════";
	mes " ";
	
	// Buscar tiers
	.@query$ = "SELECT name, min_points, max_points, bonus_desc " +
	            "FROM guild_reputation_tiers " +
	            "ORDER BY tier";
	
	query_sql(.@query$, .@names$, .@mins, .@maxs, .@bonus$);
	
	for (.@i = 0; .@i < getarraysize(.@names$); .@i++) {
		mes "^FFD700" + .@names$[.@i] + "^000000";
		mes "  " + .@mins[.@i] + " - " + .@maxs[.@i] + " pontos";
		mes "  Bônus: " + .@bonus$[.@i];
		if (.@i < getarraysize(.@names$) - 1) mes " ";
	}
	
	close;

// ════════════════════════════════════════════════════════
// HISTÓRICO DE PONTOS
// ════════════════════════════════════════════════════════

L_History:
	.@guild_id = getcharid(2);
	
	if (.@guild_id == 0) {
		mes "Apenas membros de guild!";
		close;
	}
	
	mes "[Guild Ranking]";
	mes "^0000FFHistórico de Pontos^000000";
	mes "════════════════════";
	mes " ";
	mes "Últimas 10 mudanças:";
	mes " ";
	
	// Query últimas mudanças
	.@query$ = "SELECT points_change, reason, FROM_UNIXTIME(timestamp) " +
	            "FROM guild_points_log " +
	            "WHERE guild_id = " + .@guild_id + " " +
	            "ORDER BY timestamp DESC " +
	            "LIMIT 10";
	
	.@rows = query_sql(.@query$, .@changes, .@reasons$, .@times$);
	
	if (.@rows == 0) {
		mes "Nenhum histórico ainda!";
		close;
	}
	
	for (.@i = 0; .@i < .@rows; .@i++) {
		if (.@changes[.@i] > 0) {
			.@color$ = "^00FF00+";
		}
		else {
			.@color$ = "^FF0000";
		}
		
		mes .@color$ + .@changes[.@i] + "^000000 - " + .@reasons$[.@i];
		mes "  " + .@times$[.@i];
		if (.@i < .@rows - 1) mes " ";
	}
	
	close;
}
```

---

## 🎁 Sistema de Benefícios por Rank

```javascript
//═══════════════════════════════════════════════════════════
// GUILD RANK BENEFITS
// Benefícios automáticos baseados em reputação
//═══════════════════════════════════════════════════════════

-	script	GuildRankBenefits	-1,{
end;

OnPCLoginEvent:
	.@guild_id = getcharid(2);
	
	if (.@guild_id == 0) end;
	
	// Buscar reputação da guild
	.@query$ = "SELECT reputation FROM guild_ranking WHERE guild_id = " + .@guild_id;
	
	if (query_sql(.@query$, .@rep$) == 0) end;
	
	// Aplicar benefícios baseados na reputação
	switch (.@rep$) {
		case "Known":
			// +5% EXP
			@guild_exp_bonus = 5;
			break;
		case "Recognized":
			// +10% EXP, +5% DROP
			@guild_exp_bonus = 10;
			@guild_drop_bonus = 5;
			break;
		case "Famous":
			// +15% EXP, +10% DROP
			@guild_exp_bonus = 15;
			@guild_drop_bonus = 10;
			break;
		case "Renowned":
			// +20% EXP, +15% DROP
			@guild_exp_bonus = 20;
			@guild_drop_bonus = 15;
			break;
		case "Legendary":
			// +25% EXP, +20% DROP
			@guild_exp_bonus = 25;
			@guild_drop_bonus = 20;
			break;
	}
	
	if (@guild_exp_bonus > 0) {
		dispbottom "Guild Benefit: +" + @guild_exp_bonus + "% EXP";
	}
	
	if (@guild_drop_bonus > 0) {
		dispbottom "Guild Benefit: +" + @guild_drop_bonus + "% DROP";
	}
	
	end;
}
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ Sistema completo de ranking de guilds  
✅ Pontos por atividades  
✅ Tiers de reputação  
✅ Funções de gerenciamento (add points, update ranks)  
✅ NPC de ranking com top 10  
✅ Histórico de pontos  
✅ Benefícios automáticos por rank  
✅ Sistema de logging completo  

---

**[→ Próxima Aula: Guild Manager](aula-06-guild-manager.md)**

[← Aula Anterior](aula-04-gvg-systems.md) | [Voltar ao Módulo](README.md)

