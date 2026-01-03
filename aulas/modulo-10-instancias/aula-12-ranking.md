# Aula 12: Sistema de Ranking e Clear Time

## 🎯 Objetivo da Aula

Criar sistemas de ranking, leaderboards globais, melhores tempos e competição entre jogadores.

**Duração estimada:** 1 hora e 30 minutos  
**Nível:** Avançado

---

## 📖 O Que É um Sistema de Ranking?

**Sistema de Ranking** = Tabela de classificação que compara performance de jogadores.

### Por Que Usar Rankings?

1. **Competição saudável** - Motivação para melhorar
2. **Reconhecimento** - Mostrar os melhores
3. **Replay value** - Jogar novamente para melhorar
4. **Comunidade** - Criar discussão e engajamento

---

## 💡 Tipos de Rankings

### 1. **Clear Time (Tempo Mais Rápido)**
```
1º - Player A - 5m 32s
2º - Player B - 6m 15s
3º - Player C - 7m 02s
```

### 2. **Score (Pontuação Total)**
```
1º - Player A - 9,850 pontos
2º - Player B - 9,200 pontos
3º - Player C - 8,750 pontos
```

### 3. **Floor Reached (Andar Máximo)**
```
1º - Player A - Andar 100
2º - Player B - Andar 95
3º - Player C - Andar 87
```

### 4. **Survival Time (Tempo Sobrevivido)**
```
1º - Player A - 45m 20s
2º - Player B - 38m 15s
3º - Player C - 32m 08s
```

---

## 🎨 Sistema de Ranking Básico (SQL)

```javascript
//═══════════════════════════════════════════════════════════
// RANKING SYSTEM - SQL-BASED
//═══════════════════════════════════════════════════════════

// ────────────────────────────────────
// CRIAR TABELA (Executar no MySQL)
// ────────────────────────────────────
/*
CREATE TABLE IF NOT EXISTS `instance_ranking` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `char_id` INT NOT NULL,
  `char_name` VARCHAR(30) NOT NULL,
  `instance_type` VARCHAR(50) NOT NULL,
  `clear_time` INT NOT NULL,
  `score` INT NOT NULL,
  `difficulty` TINYINT NOT NULL,
  `deaths` INT NOT NULL,
  `timestamp` INT NOT NULL,
  PRIMARY KEY (`id`),
  INDEX `idx_instance` (`instance_type`),
  INDEX `idx_time` (`instance_type`, `clear_time`),
  INDEX `idx_score` (`instance_type`, `score` DESC)
) ENGINE=MyISAM;
*/

// ────────────────────────────────────
// SALVAR RECORDE
// ────────────────────────────────────

prontera,150,150,4	script	Ranking System	4_M_SAGE_C	{
	mes "[Ranking System]";
	mes "Ver rankings!";
	next;
	
	switch (select("Ver Top 10:Meu Melhor Recorde:Salvar Teste")) {
		case 1: goto L_ViewTop;
		case 2: goto L_MyBest;
		case 3: goto L_SaveTest;
	}

L_ViewTop:
	mes "[Top 10 - Tower Challenge]";
	mes " ";
	
	// Query SQL para pegar top 10
	.@query$ = "SELECT char_name, clear_time, score, difficulty FROM instance_ranking WHERE instance_type = 'tower_challenge' ORDER BY clear_time ASC LIMIT 10";
	
	.@rows = query_sql(.@query$, .@names$, .@times, .@scores, .@diffs);
	
	if (.@rows == 0) {
		mes "Nenhum recorde ainda!";
		close;
	}
	
	for (.@i = 0; .@i < .@rows; .@i++) {
		.@mins = .@times[.@i] / 60;
		.@secs = .@times[.@i] % 60;
		
		mes ((.@i + 1) + "º - " + .@names$[.@i]);
		mes "    " + .@mins + "m " + .@secs + "s | Score: " + .@scores[.@i];
	}
	
	close;

L_MyBest:
	mes "[Seu Melhor Recorde]";
	mes " ";
	
	// Query para pegar melhor do jogador
	.@query$ = "SELECT clear_time, score, difficulty, timestamp FROM instance_ranking WHERE instance_type = 'tower_challenge' AND char_id = " + getcharid(0) + " ORDER BY clear_time ASC LIMIT 1";
	
	if (query_sql(.@query$, .@time, .@score, .@diff, .@ts) == 0) {
		mes "Você ainda não tem recordes!";
		close;
	}
	
	.@mins = .@time / 60;
	.@secs = .@time % 60;
	
	mes "Tempo: " + .@mins + "m " + .@secs + "s";
	mes "Score: " + .@score;
	mes "Dificuldade: " + (.@diff == 1 ? "Normal" : (.@diff == 2 ? "Hard" : "Hell"));
	
	// Verificar ranking global
	.@rank_query$ = "SELECT COUNT(*) FROM instance_ranking WHERE instance_type = 'tower_challenge' AND clear_time < " + .@time;
	query_sql(.@rank_query$, .@rank);
	.@rank++;  // +1 porque conta quantos são MELHORES
	
	mes " ";
	mes "Seu ranking: #" + .@rank;
	
	close;

L_SaveTest:
	// Função para salvar recorde (chamada ao completar dungeon)
	
	.@instance_type$ = "tower_challenge";
	.@clear_time = 320;  // 5m 20s (teste)
	.@score = 8500;
	.@difficulty = 2;
	.@deaths = 1;
	
	// Inserir no banco
	.@insert$ = "INSERT INTO instance_ranking (char_id, char_name, instance_type, clear_time, score, difficulty, deaths, timestamp) VALUES (" +
	            getcharid(0) + ", '" +
	            escape_sql(strcharinfo(0)) + "', '" +
	            .@instance_type$ + "', " +
	            .@clear_time + ", " +
	            .@score + ", " +
	            .@difficulty + ", " +
	            .@deaths + ", " +
	            gettimetick(2) + ")";
	
	if (query_sql(.@insert$)) {
		mes "Recorde salvo!";
	}
	else {
		mes "Erro ao salvar!";
	}
	
	close;
}

// ────────────────────────────────────
// FUNÇÃO: SALVAR RECORDE AO COMPLETAR
// ────────────────────────────────────

function	script	SaveInstanceRanking	{
	// Parâmetros:
	// getarg(0) = instance_type$
	// getarg(1) = clear_time
	// getarg(2) = score
	// getarg(3) = difficulty
	// getarg(4) = deaths
	
	.@type$ = getarg(0);
	.@time = getarg(1);
	.@score = getarg(2);
	.@diff = getarg(3);
	.@deaths = getarg(4);
	
	// Verificar se é melhor que o recorde anterior
	.@check$ = "SELECT clear_time FROM instance_ranking WHERE instance_type = '" + .@type$ + "' AND char_id = " + getcharid(0) + " ORDER BY clear_time ASC LIMIT 1";
	
	if (query_sql(.@check$, .@best_time) > 0) {
		if (.@time >= .@best_time) {
			// Não é melhor, não salvar
			dispbottom "Não bateu seu recorde anterior (" + (.@best_time / 60) + "m " + (.@best_time % 60) + "s)";
			return 0;
		}
	}
	
	// Salvar novo recorde
	.@insert$ = "INSERT INTO instance_ranking (char_id, char_name, instance_type, clear_time, score, difficulty, deaths, timestamp) VALUES (" +
	            getcharid(0) + ", '" +
	            escape_sql(strcharinfo(0)) + "', '" +
	            .@type$ + "', " +
	            .@time + ", " +
	            .@score + ", " +
	            .@diff + ", " +
	            .@deaths + ", " +
	            gettimetick(2) + ")";
	
	if (query_sql(.@insert$)) {
		dispbottom "NOVO RECORDE PESSOAL!";
		
		// Verificar se entrou no top 10
		.@rank_query$ = "SELECT COUNT(*) FROM instance_ranking WHERE instance_type = '" + .@type$ + "' AND clear_time < " + .@time;
		query_sql(.@rank_query$, .@rank);
		.@rank++;
		
		if (.@rank <= 10) {
			announce strcharinfo(0) + " entrou no TOP 10 de " + .@type$ + "! (Rank #" + .@rank + ")", bc_all | bc_blue;
		}
		
		return 1;
	}
	
	return 0;
}
```

---

## 🔥 Sistema de Ranking Sem SQL (Arrays)

Para servidores sem SQL, usando arrays persistentes:

```javascript
//═══════════════════════════════════════════════════════════
// RANKING SYSTEM - ARRAY-BASED (Sem SQL)
//═══════════════════════════════════════════════════════════

-	script	ArrayRanking	-1,{
end;

OnInit:
	// Inicializar arrays
	setarray $ranking_names$[0], "";
	setarray $ranking_times[0], 0;
	setarray $ranking_scores[0], 0;
	
	// Carregar do storage (se existir)
	// ...
	
	end;

// ────────────────────────────────────
// ADICIONAR AO RANKING
// ────────────────────────────────────

function	script	AddToRanking	{
	// getarg(0) = char_name$
	// getarg(1) = clear_time
	// getarg(2) = score
	
	.@name$ = getarg(0);
	.@time = getarg(1);
	.@score = getarg(2);
	
	// Encontrar posição correta (ordenado por tempo)
	.@size = getarraysize($ranking_times);
	.@insert_pos = .@size;
	
	for (.@i = 0; .@i < .@size; .@i++) {
		if (.@time < $ranking_times[.@i]) {
			.@insert_pos = .@i;
			break;
		}
	}
	
	// Verificar se já está no top 100
	if (.@insert_pos >= 100) {
		return 0;  // Não entra no ranking
	}
	
	// Shift arrays para abrir espaço
	for (.@i = min(99, .@size); .@i > .@insert_pos; .@i--) {
		$ranking_names$[.@i] = $ranking_names$[.@i - 1];
		$ranking_times[.@i] = $ranking_times[.@i - 1];
		$ranking_scores[.@i] = $ranking_scores[.@i - 1];
	}
	
	// Inserir
	$ranking_names$[.@insert_pos] = .@name$;
	$ranking_times[.@insert_pos] = .@time;
	$ranking_scores[.@insert_pos] = .@score;
	
	// Limitar a 100
	if (getarraysize($ranking_times) > 100) {
		deletearray $ranking_names$[100], getarraysize($ranking_names$) - 100;
		deletearray $ranking_times[100], getarraysize($ranking_times) - 100;
		deletearray $ranking_scores[100], getarraysize($ranking_scores) - 100;
	}
	
	return .@insert_pos + 1;  // Retorna ranking
}

// ────────────────────────────────────
// VER RANKING
// ────────────────────────────────────

prontera,155,150,4	script	Ranking Board	4_BOARD1	{
	mes "[Ranking Board]";
	mes "=== TOP 10 ===";
	mes " ";
	
	.@size = min(10, getarraysize($ranking_times));
	
	if (.@size == 0) {
		mes "Nenhum recorde ainda!";
		close;
	}
	
	for (.@i = 0; .@i < .@size; .@i++) {
		.@mins = $ranking_times[.@i] / 60;
		.@secs = $ranking_times[.@i] % 60;
		
		mes ((.@i + 1) + "º " + $ranking_names$[.@i]);
		mes "    ^0000FF" + .@mins + "m " + .@secs + "s^000000 | ^FF0000" + $ranking_scores[.@i] + " pts^000000";
		
		if (.@i < .@size - 1) mes " ";
	}
	
	close;
}
```

---

## 🏆 Sistema de Recompensas por Ranking

```javascript
//═══════════════════════════════════════════════════════════
// RECOMPENSAS POR RANKING MENSAL
//═══════════════════════════════════════════════════════════

-	script	MonthlyRankingReward	-1,{
end;

// Executar no 1º dia de cada mês às 00:00
OnClock0000:
	// Verificar se é dia 1
	if (gettime(DT_DAYOFMONTH) != 1) end;
	
	announce "═══ RECOMPENSAS DE RANKING MENSAL ═══", bc_all | bc_blue;
	sleep 2000;
	announce "Os 10 melhores do mês passado receberão recompensas!", bc_all | bc_blue;
	
	// Query top 10 do mês passado
	.@last_month_start = gettimetick(2) - (30 * 86400);
	
	.@query$ = "SELECT char_id, char_name, clear_time FROM instance_ranking WHERE instance_type = 'tower_challenge' AND timestamp >= " + .@last_month_start + " ORDER BY clear_time ASC LIMIT 10";
	
	.@rows = query_sql(.@query$, .@char_ids, .@names$, .@times);
	
	for (.@i = 0; .@i < .@rows; .@i++) {
		.@rank = .@i + 1;
		
		// Determinar recompensa por rank
		switch (.@rank) {
			case 1:  // 1º lugar
				.@zeny = 10000000;
				.@item_id = 7227;  // TCG Card
				.@item_amt = 100;
				break;
			case 2:  // 2º lugar
				.@zeny = 5000000;
				.@item_id = 7227;
				.@item_amt = 75;
				break;
			case 3:  // 3º lugar
				.@zeny = 3000000;
				.@item_id = 7227;
				.@item_amt = 50;
				break;
			default:  // 4º-10º
				.@zeny = 1000000;
				.@item_id = 7227;
				.@item_amt = 25;
				break;
		}
		
		// Enviar via mail (se disponível) ou outro método
		announce "Rank #" + .@rank + ": " + .@names$[.@i] + " - " + .@zeny + " Zeny", bc_all | bc_green;
		
		// TODO: Implementar entrega de recompensa
		// (via mail, cashpoints, etc)
	}
	
	end;
}
```

---

## 📊 Leaderboard In-Game Visual

```javascript
//═══════════════════════════════════════════════════════════
// LEADERBOARD VISUAL (NPC com Display)
//═══════════════════════════════════════════════════════════

prontera,160,150,4	script	Leaderboard Display	4_BOARD2,{
	mes "[Tower Challenge Leaderboard]";
	mes "════════════════════";
	mes " ";
	
	switch (select("Ver Top 10 (Tempo):Ver Top 10 (Score):Ver Por Dificuldade:Meu Ranking")) {
		case 1: goto L_TopTime;
		case 2: goto L_TopScore;
		case 3: goto L_ByDifficulty;
		case 4: goto L_MyRank;
	}

L_TopTime:
	mes "[Top 10 - Melhor Tempo]";
	mes "════════════════════";
	mes " ";
	
	.@query$ = "SELECT char_name, clear_time, difficulty FROM instance_ranking WHERE instance_type = 'tower_challenge' ORDER BY clear_time ASC LIMIT 10";
	
	.@rows = query_sql(.@query$, .@names$, .@times, .@diffs);
	
	for (.@i = 0; .@i < .@rows; .@i++) {
		.@mins = .@times[.@i] / 60;
		.@secs = .@times[.@i] % 60;
		
		.@diff_str$ = (.@diffs[.@i] == 1 ? "N" : (.@diffs[.@i] == 2 ? "H" : "Hell"));
		
		mes "^FF0000#" + (.@i + 1) + "^000000 " + .@names$[.@i];
		mes "    ^0000FF" + .@mins + ":" + (.@secs < 10 ? "0" : "") + .@secs + "^000000 [" + .@diff_str$ + "]";
		
		if (.@i < .@rows - 1) mes " ";
	}
	
	close;

L_TopScore:
	mes "[Top 10 - Maior Score]";
	mes "════════════════════";
	mes " ";
	
	.@query$ = "SELECT char_name, score, clear_time FROM instance_ranking WHERE instance_type = 'tower_challenge' ORDER BY score DESC LIMIT 10";
	
	.@rows = query_sql(.@query$, .@names$, .@scores, .@times);
	
	for (.@i = 0; .@i < .@rows; .@i++) {
		.@mins = .@times[.@i] / 60;
		.@secs = .@times[.@i] % 60;
		
		mes "^FF0000#" + (.@i + 1) + "^000000 " + .@names$[.@i];
		mes "    ^00FF00" + .@scores[.@i] + " pts^000000 (" + .@mins + ":" + (.@secs < 10 ? "0" : "") + .@secs + ")";
		
		if (.@i < .@rows - 1) mes " ";
	}
	
	close;

L_ByDifficulty:
	mes "[Rankings por Dificuldade]";
	next;
	
	.@diff_choice = select("Normal:Hard:Hell");
	
	mes "[Top 10 - " + (.@diff_choice == 1 ? "Normal" : (.@diff_choice == 2 ? "Hard" : "Hell")) + "]";
	mes "════════════════════";
	mes " ";
	
	.@query$ = "SELECT char_name, clear_time, score FROM instance_ranking WHERE instance_type = 'tower_challenge' AND difficulty = " + .@diff_choice + " ORDER BY clear_time ASC LIMIT 10";
	
	.@rows = query_sql(.@query$, .@names$, .@times, .@scores);
	
	for (.@i = 0; .@i < .@rows; .@i++) {
		.@mins = .@times[.@i] / 60;
		.@secs = .@times[.@i] % 60;
		
		mes "^FF0000#" + (.@i + 1) + "^000000 " + .@names$[.@i];
		mes "    " + .@mins + ":" + (.@secs < 10 ? "0" : "") + .@secs + " | " + .@scores[.@i] + " pts";
		
		if (.@i < .@rows - 1) mes " ";
	}
	
	close;

L_MyRank:
	mes "[Seu Ranking]";
	mes "════════════════════";
	mes " ";
	
	// Pegar melhor do jogador
	.@query$ = "SELECT clear_time, score, difficulty FROM instance_ranking WHERE instance_type = 'tower_challenge' AND char_id = " + getcharid(0) + " ORDER BY clear_time ASC LIMIT 1";
	
	if (query_sql(.@query$, .@time, .@score, .@diff) == 0) {
		mes "Você ainda não completou!";
		close;
	}
	
	.@mins = .@time / 60;
	.@secs = .@time % 60;
	
	mes "Seu melhor:";
	mes "Tempo: ^0000FF" + .@mins + ":" + (.@secs < 10 ? "0" : "") + .@secs + "^000000";
	mes "Score: ^00FF00" + .@score + "^000000";
	mes "Diff: " + (.@diff == 1 ? "Normal" : (.@diff == 2 ? "Hard" : "Hell"));
	mes " ";
	
	// Calcular ranking global
	.@rank_query$ = "SELECT COUNT(*) + 1 FROM instance_ranking WHERE instance_type = 'tower_challenge' AND clear_time < " + .@time;
	query_sql(.@rank_query$, .@rank);
	
	mes "Ranking Global: ^FF0000#" + .@rank + "^000000";
	
	// Ranking por dificuldade
	.@diff_rank_query$ = "SELECT COUNT(*) + 1 FROM instance_ranking WHERE instance_type = 'tower_challenge' AND difficulty = " + .@diff + " AND clear_time < " + .@time;
	query_sql(.@diff_rank_query$, .@diff_rank);
	
	mes "Ranking (" + (.@diff == 1 ? "Normal" : (.@diff == 2 ? "Hard" : "Hell")) + "): ^FF0000#" + .@diff_rank + "^000000";
	
	close;
}
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ Sistema de ranking com SQL  
✅ Sistema de ranking com arrays  
✅ Salvar recordes automaticamente  
✅ Leaderboards por tempo/score/dificuldade  
✅ Recompensas mensais por ranking  
✅ Display visual in-game  
✅ Comparar seu ranking  

---

## 🔜 Próxima Aula

Na próxima aula: **Difficulty Scaling** - ajustar dificuldade dinamicamente!

---

**[→ Próxima Aula: Difficulty Scaling](aula-13-difficulty-scaling.md)**

[← Aula Anterior](aula-11-recompensas.md) | [Voltar ao Módulo](README.md)

