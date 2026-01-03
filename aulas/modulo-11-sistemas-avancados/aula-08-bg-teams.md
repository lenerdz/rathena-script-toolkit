# Aula 08: BG Teams e Balanceamento

## 🎯 Objetivo da Aula

Implementar sistemas de formação automática de times, balanceamento por nível/classe e matchmaking justo.

**Duração estimada:** 2 horas  
**Nível:** Avançado

---

## 📖 Por Que Balanceamento É Importante?

### Sem Balanceamento:

```
Time A: 10 players level 99
Time B: 10 players level 50
    ↓
Resultado óbvio: Time A massacra
    ↓
Time B não se diverte ❌
    ↓
Jogadores param de jogar BG
```

### Com Balanceamento:

```
Sistema distribui:
- Níveis similares em ambos os times
- Classes variadas (não só Wizard)
- Rating/skill parecido
    ↓
Partidas equilibradas ✅
    ↓
Todos se divertem!
```

---

## 💡 Métodos de Balanceamento

### 1. Balanceamento por Nível

```javascript
// Sistema simples: média de níveis
Time A: 95, 90, 88, 92, 91 = Média 91
Time B: 90, 93, 89, 94, 87 = Média 90.6
```

**Lógica:**
```
Jogadores entram na fila
    ↓
Ordenar por nível
    ↓
Distribuir alternadamente:
  Maior → Time A
  Segundo → Time B
  Terceiro → Time A
  etc...
```

### 2. Balanceamento por Classe

```javascript
Time A:
- 2 Tanks (Lord Knight, Paladin)
- 3 DPS (Assassin Cross, Sniper, Gunslinger)
- 2 Supports (High Priest, Professor)
- 3 Hybrid (Whitesmith, Clown, Gypsy)

Time B:
- 2 Tanks
- 3 DPS
- 2 Supports
- 3 Hybrid

= Composição equilibrada!
```

### 3. Balanceamento por Rating

```javascript
// Sistema ELO/MMR
Jogador tem rating (1000-3000)
    ↓
Matchmaking junta players com rating similar
    ↓
Time A: Rating total ~15000
Time B: Rating total ~15200
```

---

## 🎨 Sistema de Matchmaking Automático

### SQL para Fila:

```sql
CREATE TABLE IF NOT EXISTS `bg_queue` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `account_id` INT NOT NULL,
  `char_id` INT NOT NULL,
  `char_name` VARCHAR(30) NOT NULL,
  `level` INT NOT NULL,
  `job` INT NOT NULL,
  `rating` INT DEFAULT 1000,
  `queue_time` INT NOT NULL,
  `bg_mode` VARCHAR(20) NOT NULL,
  INDEX `idx_mode` (`bg_mode`),
  INDEX `idx_time` (`queue_time`)
) ENGINE=MyISAM;

CREATE TABLE IF NOT EXISTS `bg_rating` (
  `char_id` INT PRIMARY KEY,
  `rating` INT DEFAULT 1000,
  `wins` INT DEFAULT 0,
  `losses` INT DEFAULT 0,
  `total_games` INT DEFAULT 0
) ENGINE=MyISAM;
```

### NPC de Queue (Fila):

```javascript
//═══════════════════════════════════════════════════════════
// BATTLEGROUND QUEUE SYSTEM
//═══════════════════════════════════════════════════════════

prontera,160,180,5	script	BG Queue	4_M_KNIGHT_GOLD	{
	
	mes "[BG Queue]";
	mes "^0000FFBattleground Matchmaking^000000";
	mes "════════════════════";
	next;
	
	// Verificar se já está na fila
	.@query$ = "SELECT id FROM bg_queue WHERE char_id = " + getcharid(0);
	
	if (query_sql(.@query$, .@in_queue) > 0) {
		mes "[BG Queue]";
		mes "Você JÁ está na fila!";
		mes " ";
		mes "Deseja sair?";
		next;
		
		if (select("Sair da Fila:Continuar Esperando") == 1) {
			// Remover da fila
			.@delete$ = "DELETE FROM bg_queue WHERE char_id = " + getcharid(0);
			query_sql(.@delete$);
			
			mes "Você saiu da fila.";
			close;
		}
		
		// Ver posição na fila
		.@pos_query$ = "SELECT COUNT(*) FROM bg_queue " +
		                "WHERE queue_time < (SELECT queue_time FROM bg_queue WHERE char_id = " + getcharid(0) + ")";
		query_sql(.@pos_query$, .@position);
		
		mes "[BG Queue]";
		mes "Posição na fila: ^00FF00#" + (.@position + 1) + "^000000";
		mes " ";
		mes "Aguarde o matchmaking!";
		close;
	}
	
	// ────────────────────────────────────
	// ENTRAR NA FILA
	// ────────────────────────────────────
	
	mes "[BG Queue]";
	mes "Escolha o modo:";
	next;
	
	switch (select("Conquest (5v5):Team Deathmatch (10v10):Capture Flag (7v7):Cancelar")) {
		case 1: .@mode$ = "CONQUEST"; .@team_size = 5; break;
		case 2: .@mode$ = "DEATHMATCH"; .@team_size = 10; break;
		case 3: .@mode$ = "CTF"; .@team_size = 7; break;
		case 4: close;
	}
	
	mes "[BG Queue]";
	mes "Modo: ^0000FF" + .@mode$ + "^000000";
	mes " ";
	
	// Pegar rating do jogador
	.@rating_query$ = "SELECT rating FROM bg_rating WHERE char_id = " + getcharid(0);
	
	if (query_sql(.@rating_query$, .@rating) == 0) {
		// Primeiro jogo, rating padrão
		.@rating = 1000;
		
		// Inserir no banco
		.@insert_rating$ = "INSERT INTO bg_rating (char_id, rating) VALUES (" + getcharid(0) + ", 1000)";
		query_sql(.@insert_rating$);
	}
	
	mes "Seu rating: ^FFD700" + .@rating + "^000000";
	next;
	
	mes "[BG Queue]";
	mes "Entrar na fila?";
	mes " ";
	mes "O sistema buscará jogadores";
	mes "com nível e rating similares.";
	next;
	
	if (select("Entrar na Fila:Cancelar") == 2) {
		close;
	}
	
	// Adicionar à fila
	.@insert$ = "INSERT INTO bg_queue " +
	             "(account_id, char_id, char_name, level, job, rating, queue_time, bg_mode) " +
	             "VALUES (" +
	             getcharid(3) + ", " +
	             getcharid(0) + ", '" +
	             escape_sql(strcharinfo(0)) + "', " +
	             BaseLevel + ", " +
	             Class + ", " +
	             .@rating + ", " +
	             gettimetick(2) + ", '" +
	             .@mode$ + "')";
	
	query_sql(.@insert$);
	
	mes "[BG Queue]";
	mes "^00FF00Você entrou na fila!^000000";
	mes " ";
	mes "Aguarde o matchmaking.";
	mes "Você será notificado quando";
	mes "a partida estiver pronta!";
	
	// Iniciar checker
	donpcevent "BG_Matchmaker::OnCheck";
	
	close;
}

// ════════════════════════════════════════════════════════
// MATCHMAKER - SISTEMA AUTOMÁTICO
// ════════════════════════════════════════════════════════

-	script	BG_Matchmaker	-1,{
end;

OnInit:
	// Verificar fila a cada 5 segundos
	initnpctimer;
	end;

OnTimer5000:
	donpcevent "BG_Matchmaker::OnCheck";
	end;

OnCheck:
	// Para cada modo, tentar formar times
	callfunc "CheckMode", "CONQUEST", 5;
	callfunc "CheckMode", "DEATHMATCH", 10;
	callfunc "CheckMode", "CTF", 7;
	end;
}

// ════════════════════════════════════════════════════════
// FUNÇÃO DE MATCHMAKING
// ════════════════════════════════════════════════════════

function	script	CheckMode	{
	.@mode$ = getarg(0);
	.@team_size = getarg(1);
	.@needed = .@team_size * 2;  // 2 times
	
	// Contar quantos estão na fila deste modo
	.@query$ = "SELECT COUNT(*) FROM bg_queue WHERE bg_mode = '" + .@mode$ + "'";
	query_sql(.@query$, .@count);
	
	if (.@count < .@needed) {
		// Não tem players suficientes
		return 0;
	}
	
	// Tem players suficientes! Formar times
	
	// ────────────────────────────────────
	// ALGORITMO DE BALANCEAMENTO
	// ────────────────────────────────────
	
	// Pegar jogadores ordenados por rating
	.@get_players$ = "SELECT char_id, char_name, level, job, rating " +
	                  "FROM bg_queue " +
	                  "WHERE bg_mode = '" + .@mode$ + "' " +
	                  "ORDER BY rating DESC, queue_time ASC " +
	                  "LIMIT " + .@needed;
	
	.@rows = query_sql(.@get_players$, .@char_ids, .@names$, .@levels, .@jobs, .@ratings);
	
	if (.@rows < .@needed) return 0;
	
	// Distribuir alternadamente (balanceamento simples)
	// Odd = Time A, Even = Time B
	
	cleararray .@team_a_ids[0], 0, 128;
	cleararray .@team_b_ids[0], 0, 128;
	
	.@team_a_count = 0;
	.@team_b_count = 0;
	
	for (.@i = 0; .@i < .@rows; .@i++) {
		if (.@i % 2 == 0) {
			// Time A
			.@team_a_ids[.@team_a_count] = .@char_ids[.@i];
			.@team_a_count++;
		}
		else {
			// Time B
			.@team_b_ids[.@team_b_count] = .@char_ids[.@i];
			.@team_b_count++;
		}
	}
	
	// ────────────────────────────────────
	// REMOVER DA FILA
	// ────────────────────────────────────
	
	for (.@i = 0; .@i < .@rows; .@i++) {
		.@remove$ = "DELETE FROM bg_queue WHERE char_id = " + .@char_ids[.@i];
		query_sql(.@remove$);
	}
	
	// ────────────────────────────────────
	// INICIAR PARTIDA
	// ────────────────────────────────────
	
	// Notificar jogadores
	for (.@i = 0; .@i < .@rows; .@i++) {
		if (isloggedin(.@char_ids[.@i])) {
			attachrid(.@char_ids[.@i]);
			announce "Partida encontrada! Teleportando em 5 segundos...", bc_self | bc_blue;
		}
	}
	
	sleep 5000;
	
	// Criar BG e teleportar
	// (implementação depende do modo)
	switch (.@mode$) {
		case "CONQUEST":
			callfunc "StartConquest", .@team_a_ids, .@team_a_count, .@team_b_ids, .@team_b_count;
			break;
		case "DEATHMATCH":
			callfunc "StartDeathmatch", .@team_a_ids, .@team_a_count, .@team_b_ids, .@team_b_count;
			break;
		case "CTF":
			callfunc "StartCTF", .@team_a_ids, .@team_a_count, .@team_b_ids, .@team_b_count;
			break;
	}
	
	return 1;
}

// ════════════════════════════════════════════════════════
// ALGORITMO AVANÇADO: Balanceamento por MMR
// ════════════════════════════════════════════════════════

function	script	AdvancedBalance	{
	// getarg(0) = array de char_ids
	// getarg(1) = array de ratings
	// getarg(2) = tamanho
	
	// Objetivo: Formar 2 times com soma de ratings próxima
	
	// Algoritmo: Greedy
	// 1. Ordenar por rating (maior → menor)
	// 2. Colocar o maior no Time A
	// 3. Colocar o próximo no Time B
	// 4. Sempre colocar no time com MENOR soma atual
	
	.@size = getarg(2);
	
	// Arrays de saída
	cleararray .@team_a[0], 0, 128;
	cleararray .@team_b[0], 0, 128;
	
	.@team_a_count = 0;
	.@team_b_count = 0;
	.@team_a_rating = 0;
	.@team_b_rating = 0;
	
	// Distribuir
	for (.@i = 0; .@i < .@size; .@i++) {
		.@char_id = getarg(0)[.@i];
		.@rating = getarg(1)[.@i];
		
		if (.@team_a_rating <= .@team_b_rating) {
			// Adicionar ao Time A
			.@team_a[.@team_a_count] = .@char_id;
			.@team_a_count++;
			.@team_a_rating += .@rating;
		}
		else {
			// Adicionar ao Time B
			.@team_b[.@team_b_count] = .@char_id;
			.@team_b_count++;
			.@team_b_rating += .@rating;
		}
	}
	
	// Retornar via variáveis globais temporárias
	copyarray $@balanced_team_a[0], .@team_a[0], .@team_a_count;
	copyarray $@balanced_team_b[0], .@team_b[0], .@team_b_count;
	$@balanced_count_a = .@team_a_count;
	$@balanced_count_b = .@team_b_count;
	
	return 1;
}

// ════════════════════════════════════════════════════════
// SISTEMA DE RATING (ELO)
// ════════════════════════════════════════════════════════

function	script	UpdateBGRating	{
	// getarg(0) = char_id
	// getarg(1) = venceu? (1 = sim, 0 = não)
	
	.@char_id = getarg(0);
	.@won = getarg(1);
	
	// Buscar rating atual
	.@query$ = "SELECT rating, total_games FROM bg_rating WHERE char_id = " + .@char_id;
	query_sql(.@query$, .@rating, .@games);
	
	// Fator K (quanto muda por partida)
	// Novatos: K = 32
	// Veteranos: K = 16
	if (.@games < 20) {
		.@k = 32;
	}
	else {
		.@k = 16;
	}
	
	// Calcular mudança
	if (.@won) {
		// Venceu: +rating
		.@change = .@k;
		.@new_rating = .@rating + .@change;
		
		// Atualizar
		.@update$ = "UPDATE bg_rating SET rating = " + .@new_rating + ", wins = wins + 1, total_games = total_games + 1 WHERE char_id = " + .@char_id;
	}
	else {
		// Perdeu: -rating
		.@change = .@k;
		.@new_rating = .@rating - .@change;
		
		// Rating mínimo: 100
		if (.@new_rating < 100) .@new_rating = 100;
		
		// Atualizar
		.@update$ = "UPDATE bg_rating SET rating = " + .@new_rating + ", losses = losses + 1, total_games = total_games + 1 WHERE char_id = " + .@char_id;
	}
	
	query_sql(.@update$);
	
	// Notificar jogador
	if (isloggedin(.@char_id)) {
		attachrid(.@char_id);
		if (.@won) {
			dispbottom "Rating: " + .@rating + " → " + .@new_rating + " (+" + .@change + ")";
		}
		else {
			dispbottom "Rating: " + .@rating + " → " + .@new_rating + " (-" + .@change + ")";
		}
	}
	
	return .@new_rating;
}
```

---

## 📊 Visualização do Balanceamento

### Exemplo Prático:

```
JOGADORES NA FILA (Conquest 5v5):
1. Player A - Lv 99 - Rating 1800
2. Player B - Lv 95 - Rating 1650
3. Player C - Lv 97 - Rating 1720
4. Player D - Lv 92 - Rating 1580
5. Player E - Lv 98 - Rating 1700
6. Player F - Lv 94 - Rating 1600
7. Player G - Lv 96 - Rating 1680
8. Player H - Lv 91 - Rating 1550
9. Player I - Lv 99 - Rating 1820
10. Player J - Lv 93 - Rating 1590

APÓS ORDENAR (Rating DESC):
I (1820), A (1800), C (1720), E (1700), G (1680),
B (1650), F (1600), J (1590), D (1580), H (1550)

DISTRIBUIÇÃO ALTERNADA:
Time A: I, C, G, F, D = Total Rating: 8750
Time B: A, E, B, J, H = Total Rating: 8740

Diferença: 10 pontos (0.1%) = MUITO EQUILIBRADO! ✅
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ Importância do balanceamento  
✅ Métodos de balanceamento (nível, classe, rating)  
✅ Sistema de fila (queue) com SQL  
✅ Matchmaking automático  
✅ Algoritmo de distribuição alternada  
✅ Algoritmo avançado (greedy)  
✅ Sistema de rating ELO  
✅ Atualização de rating pós-partida  

---

**[→ Próxima Aula: BG Objetivos](aula-09-bg-objetivos.md)**

[← Aula Anterior](aula-07-bg-basico.md) | [Voltar ao Módulo](README.md)

