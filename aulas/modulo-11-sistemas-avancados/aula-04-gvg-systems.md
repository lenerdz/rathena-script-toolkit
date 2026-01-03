# Aula 04: Guild vs Guild Systems (GvG Avançado)

## 🎯 Objetivo da Aula

Implementar sistemas avançados de Guild vs Guild, arena GvG, rankings de guerra e estatísticas de combate entre guilds.

**Duração estimada:** 2 horas  
**Nível:** Avançado

---

## 📖 GvG vs WoE - Diferenças

### War of Emperium (WoE):
```
Objetivo: Conquistar CASTELOS
Horário: Programado pelo servidor
Local: Mapas de castelo específicos
Recompensa: Castelo + treasure
```

### Guild vs Guild (GvG):
```
Objetivo: BATALHA entre guilds
Horário: Quando quiser (arena)
Local: Arena customizada
Recompensa: Pontos/ranking/itens
```

### Analogia:

```
WOE = GUERRA TERRITORIAL
"Vamos conquistar este castelo!"

GVG = TORNEIO/DUELO
"Vamos lutar e ver quem é melhor!"
```

---

## 💡 Conceitos de GvG Arena

### Sistema Completo:

```
1. Guilds se inscrevem
    ↓
2. Sistema matchmaking
    ↓
3. Teleportadas para arena
    ↓
4. Batalha (tempo limit ou death match)
    ↓
5. Vencedor determinado
    ↓
6. Pontos/Recompensas
    ↓
7. Atualizar ranking
```

### Modos de Batalha:

```
DEATH MATCH:
- Matar todos os inimigos
- Última guild viva vence

TIME LIMIT:
- X minutos de batalha
- Mais kills vence

CAPTURE THE FLAG:
- Pegar bandeira inimiga
- Levar para sua base

EMPERIUM BREAK:
- Quebrar emperium inimigo
- Similar ao WoE mas PvP
```

---

## 🎨 Sistema de GvG Arena Completo

### Estrutura SQL:

```sql
-- Tabela de matches GvG
CREATE TABLE IF NOT EXISTS `gvg_matches` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `guild1_id` INT NOT NULL,
  `guild1_name` VARCHAR(24) NOT NULL,
  `guild2_id` INT NOT NULL,
  `guild2_name` VARCHAR(24) NOT NULL,
  `winner_id` INT DEFAULT 0,
  `guild1_kills` INT DEFAULT 0,
  `guild2_kills` INT DEFAULT 0,
  `mode` VARCHAR(20) NOT NULL,
  `start_time` INT NOT NULL,
  `end_time` INT DEFAULT 0,
  `status` VARCHAR(20) DEFAULT 'waiting',
  INDEX `idx_guilds` (`guild1_id`, `guild2_id`),
  INDEX `idx_time` (`start_time`)
) ENGINE=MyISAM;

-- Ranking de guilds
CREATE TABLE IF NOT EXISTS `gvg_ranking` (
  `guild_id` INT PRIMARY KEY,
  `guild_name` VARCHAR(24) NOT NULL,
  `wins` INT DEFAULT 0,
  `losses` INT DEFAULT 0,
  `draws` INT DEFAULT 0,
  `total_kills` INT DEFAULT 0,
  `total_deaths` INT DEFAULT 0,
  `points` INT DEFAULT 0,
  `rating` INT DEFAULT 1000,
  INDEX `idx_points` (`points` DESC),
  INDEX `idx_rating` (`rating` DESC)
) ENGINE=MyISAM;

-- Estatísticas por jogador
CREATE TABLE IF NOT EXISTS `gvg_player_stats` (
  `char_id` INT PRIMARY KEY,
  `char_name` VARCHAR(30) NOT NULL,
  `guild_id` INT NOT NULL,
  `kills` INT DEFAULT 0,
  `deaths` INT DEFAULT 0,
  `assists` INT DEFAULT 0,
  `mvp_count` INT DEFAULT 0,
  INDEX `idx_kills` (`kills` DESC)
) ENGINE=MyISAM;
```

### NPC de Registro GvG:

```javascript
//═══════════════════════════════════════════════════════════
// GVG ARENA REGISTRATION
//═══════════════════════════════════════════════════════════

prontera,180,190,4	script	GvG Arena	4_M_KNIGHT_GOLD	{
	
	.@guild_id = getcharid(2);
	
	if (.@guild_id == 0) {
		mes "[GvG Arena]";
		mes "Apenas membros de guild!";
		close;
	}
	
	// Verificar se é GM da guild
	if (!guild_has_permission(.@guild_id, 0x01)) {
		mes "[GvG Arena]";
		mes "Apenas Guild Master pode";
		mes "registrar a guild para GvG!";
		close;
	}
	
	mes "[GvG Arena]";
	mes "^0000FFGuild vs Guild Arena^000000";
	mes "════════════════════";
	mes " ";
	mes "Guild: ^FFD700" + getguildname(.@guild_id) + "^000000";
	next;
	
	mes "[GvG Arena]";
	mes "O que deseja fazer?";
	next;
	
	switch (select("Desafiar Guild:Ver Matchmaking:Ver Ranking:Minhas Estatísticas:Cancelar")) {
		case 1: goto L_Challenge;
		case 2: goto L_Matchmaking;
		case 3: goto L_Ranking;
		case 4: goto L_MyStats;
		case 5: close;
	}

// ════════════════════════════════════════════════════════
// DESAFIAR GUILD
// ════════════════════════════════════════════════════════

L_Challenge:
	mes "[GvG Arena]";
	mes "Escolha o modo de batalha:";
	next;
	
	switch (select("Death Match (5v5):Time Limit (10 min):Capture Flag:Voltar")) {
		case 1: .@mode$ = "DEATHMATCH"; .@mode_name$ = "Death Match 5v5"; break;
		case 2: .@mode$ = "TIMELIMIT"; .@mode_name$ = "Time Limit 10min"; break;
		case 3: .@mode$ = "CTF"; .@mode_name$ = "Capture the Flag"; break;
		case 4: goto L_Start;
	}
	
	mes "[GvG Arena]";
	mes "Modo: ^0000FF" + .@mode_name$ + "^000000";
	mes " ";
	mes "Digite o nome da guild";
	mes "que deseja desafiar:";
	next;
	
	input .@enemy_guild$;
	
	// Verificar se guild existe
	.@enemy_id = getguildid(.@enemy_guild$);
	
	if (.@enemy_id == 0) {
		mes "[GvG Arena]";
		mes "^FF0000Guild não encontrada!^000000";
		close;
	}
	
	if (.@enemy_id == .@guild_id) {
		mes "[GvG Arena]";
		mes "Você não pode desafiar";
		mes "sua própria guild!";
		close;
	}
	
	mes "[GvG Arena]";
	mes "Desafiar ^FF0000" + .@enemy_guild$ + "^000000?";
	mes " ";
	mes "Modo: " + .@mode_name$;
	mes " ";
	mes "Um mensageiro será enviado";
	mes "ao Guild Master deles.";
	next;
	
	if (select("Confirmar:Cancelar") == 2) {
		mes "Cancelado.";
		close;
	}
	
	// Criar desafio no SQL
	.@query$ = "INSERT INTO gvg_matches " +
	            "(guild1_id, guild1_name, guild2_id, guild2_name, mode, start_time, status) " +
	            "VALUES (" +
	            .@guild_id + ", '" +
	            escape_sql(getguildname(.@guild_id)) + "', " +
	            .@enemy_id + ", '" +
	            escape_sql(.@enemy_guild$) + "', '" +
	            .@mode$ + "', " +
	            gettimetick(2) + ", " +
	            "'pending')";
	
	query_sql(.@query$);
	
	mes "[GvG Arena]";
	mes "^00FF00Desafio enviado!^000000";
	mes " ";
	mes "Aguarde a resposta do";
	mes "Guild Master inimigo.";
	
	// Notificar guild inimiga
	announce "Guild " + getguildname(.@guild_id) + " desafiou " + .@enemy_guild$ + " para GvG!", bc_guild | bc_blue, 0, .@enemy_id;
	
	close;

// ════════════════════════════════════════════════════════
// VER MATCHMAKING (Desafios Pendentes)
// ════════════════════════════════════════════════════════

L_Matchmaking:
	mes "[GvG Arena]";
	mes "^00FF00Desafios Pendentes^000000";
	mes "════════════════════";
	mes " ";
	
	// Buscar desafios para esta guild
	.@query$ = "SELECT id, guild1_name, mode " +
	            "FROM gvg_matches " +
	            "WHERE guild2_id = " + .@guild_id + " " +
	            "AND status = 'pending' " +
	            "ORDER BY start_time DESC";
	
	.@rows = query_sql(.@query$, .@ids, .@names$, .@modes$);
	
	if (.@rows == 0) {
		mes "Nenhum desafio pendente!";
		close;
	}
	
	mes "Escolha um desafio:";
	mes " ";
	
	for (.@i = 0; .@i < .@rows; .@i++) {
		mes (.@i + 1) + ". ^0000FF" + .@names$[.@i] + "^000000";
		mes "   Modo: " + .@modes$[.@i];
		if (.@i < .@rows - 1) mes " ";
	}
	
	next;
	
	mes "Escolha (0 = cancelar):";
	next;
	
	input .@choice, 0, .@rows;
	
	if (.@choice == 0 || .@choice > .@rows) {
		mes "Cancelado.";
		close;
	}
	
	.@match_id = .@ids[.@choice - 1];
	.@enemy_name$ = .@names$[.@choice - 1];
	.@mode$ = .@modes$[.@choice - 1];
	
	mes "[GvG Arena]";
	mes "Desafio de: ^FF0000" + .@enemy_name$ + "^000000";
	mes "Modo: " + .@mode$;
	next;
	
	mes "Aceitar este desafio?";
	next;
	
	switch (select("Aceitar:Recusar")) {
		case 1:  // Aceitar
			// Atualizar status
			.@update$ = "UPDATE gvg_matches SET status = 'accepted' WHERE id = " + .@match_id;
			query_sql(.@update$);
			
			mes "[GvG Arena]";
			mes "^00FF00Desafio aceito!^000000";
			mes " ";
			mes "Prepare sua guild!";
			mes "A batalha começará em breve.";
			
			// Notificar ambas as guilds
			announce "GvG Match aceito! " + .@enemy_name$ + " vs " + getguildname(.@guild_id) + "!", bc_all | bc_blue;
			
			// Iniciar match (implementar)
			// donpcevent "GvG_System::OnStartMatch";
			
			close;
			
		case 2:  // Recusar
			// Deletar match
			.@delete$ = "DELETE FROM gvg_matches WHERE id = " + .@match_id;
			query_sql(.@delete$);
			
			mes "[GvG Arena]";
			mes "Desafio recusado.";
			close;
	}

// ════════════════════════════════════════════════════════
// VER RANKING
// ════════════════════════════════════════════════════════

L_Ranking:
	mes "[GvG Arena]";
	mes "^FFD700Top 10 Guilds^000000";
	mes "════════════════════";
	mes " ";
	
	// Query top 10
	.@query$ = "SELECT guild_name, wins, losses, points, rating " +
	            "FROM gvg_ranking " +
	            "ORDER BY points DESC " +
	            "LIMIT 10";
	
	.@rows = query_sql(.@query$, .@names$, .@wins, .@losses, .@points, .@ratings);
	
	if (.@rows == 0) {
		mes "Ranking vazio!";
		mes "Seja a primeira guild a lutar!";
		close;
	}
	
	for (.@i = 0; .@i < .@rows; .@i++) {
		// Medal para top 3
		if (.@i == 0) .@medal$ = "^FFD700[1º]^000000";
		else if (.@i == 1) .@medal$ = "^C0C0C0[2º]^000000";
		else if (.@i == 2) .@medal$ = "^CD7F32[3º]^000000";
		else .@medal$ = "[" + (.@i + 1) + "º]";
		
		mes .@medal$ + " " + .@names$[.@i];
		mes "    W:" + .@wins[.@i] + " L:" + .@losses[.@i] + " | " + .@points[.@i] + " pts";
		
		if (.@i < .@rows - 1) mes " ";
	}
	
	next;
	
	// Verificar posição da própria guild
	.@query2$ = "SELECT COUNT(*) + 1 " +
	             "FROM gvg_ranking r1, gvg_ranking r2 " +
	             "WHERE r1.guild_id = " + .@guild_id + " " +
	             "AND r2.points > r1.points";
	
	query_sql(.@query2$, .@my_position);
	
	mes "[GvG Arena]";
	mes "Posição da sua guild:";
	mes "^00FF00#" + .@my_position + "^000000";
	
	close;

// ════════════════════════════════════════════════════════
// MINHAS ESTATÍSTICAS
// ════════════════════════════════════════════════════════

L_MyStats:
	mes "[GvG Arena]";
	mes "Suas Estatísticas";
	mes "════════════════════";
	mes " ";
	
	// Buscar stats do jogador
	.@query$ = "SELECT kills, deaths, assists, mvp_count " +
	            "FROM gvg_player_stats " +
	            "WHERE char_id = " + getcharid(0);
	
	if (query_sql(.@query$, .@kills, .@deaths, .@assists, .@mvps) == 0) {
		mes "Você ainda não participou";
		mes "de nenhum GvG!";
		close;
	}
	
	mes "^0000FF" + strcharinfo(0) + "^000000";
	mes " ";
	mes "Kills: ^00FF00" + .@kills + "^000000";
	mes "Deaths: ^FF0000" + .@deaths + "^000000";
	mes "Assists: ^FFD700" + .@assists + "^000000";
	mes "MVPs: ^FF0000" + .@mvps + "^000000";
	mes " ";
	
	// Calcular K/D ratio
	if (.@deaths > 0) {
		.@kd = (.@kills * 100) / .@deaths;
		mes "K/D Ratio: " + (.@kd / 100) + "." + (.@kd % 100);
	}
	else {
		mes "K/D Ratio: Perfect!";
	}
	
	close;
}
```

---

## 🏟️ Sistema de Arena GvG

```javascript
//═══════════════════════════════════════════════════════════
// GVG ARENA SYSTEM
//═══════════════════════════════════════════════════════════

-	script	GvG_System	-1,{
end;

// ────────────────────────────────────
// INICIAR MATCH
// ────────────────────────────────────

OnStartMatch:
	// Pegar dados do match (exemplo)
	.guild1 = 12345;
	.guild2 = 67890;
	.mode$ = "DEATHMATCH";
	
	// Teleportar membros
	donpcevent "GvG_System::OnWarpGuild1";
	donpcevent "GvG_System::OnWarpGuild2";
	
	// Iniciar contagem regressiva
	sleep 3000;
	mapannounce "guild_vs1", "3...", bc_map | bc_blue;
	sleep 1000;
	mapannounce "guild_vs1", "2...", bc_map | bc_blue;
	sleep 1000;
	mapannounce "guild_vs1", "1...", bc_map | bc_blue;
	sleep 1000;
	mapannounce "guild_vs1", "FIGHT!", bc_map | bc_WoE;
	
	// Habilitar PvP
	setmapflag "guild_vs1", mf_gvg;
	
	// Timer do match
	.match_end_time = gettimetick(2) + 600;  // 10 minutos
	
	end;

OnWarpGuild1:
	// Warp todos os membros da guild 1
	warpguild "guild_vs1", 50, 50, .guild1;
	end;

OnWarpGuild2:
	// Warp todos os membros da guild 2
	warpguild "guild_vs1", 150, 150, .guild2;
	end;

// ────────────────────────────────────
// AO MORRER NA ARENA
// ────────────────────────────────────

OnPCDieEvent:
	if (strcharinfo(3) != "guild_vs1") end;
	
	// Registrar morte
	// Aumentar contador da guild inimiga
	
	end;

// ────────────────────────────────────
// FINALIZAR MATCH
// ────────────────────────────────────

OnEndMatch:
	// Determinar vencedor
	// Dar recompensas
	// Atualizar ranking
	// Teleportar todos de volta
	
	end;
}
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ Diferenças entre WoE e GvG  
✅ Modos de batalha GvG  
✅ Sistema de matchmaking  
✅ Tabelas SQL para matches e ranking  
✅ NPC de registro e desafios  
✅ Sistema de aceitar/recusar  
✅ Ranking de guilds  
✅ Estatísticas por jogador  
✅ Arena automática de GvG  

---

**[→ Próxima Aula: Guild Ranking](aula-05-guild-ranking.md)**

[← Aula Anterior](aula-03-guild-emblem-woe.md) | [Voltar ao Módulo](README.md)

