# Aula 10: BG Recompensas e Sistema de Badges

## 🎯 Objetivo da Aula

Implementar sistema completo de recompensas para Battleground: badges, itens, EXP, rankings e lojas exclusivas.

**Duração estimada:** 2 horas  
**Nível:** Avançado

---

## 📖 Sistema de Recompensas - Por Que?

### Sem Recompensas:

```
Jogadores lutam em BG
    ↓
Não ganham nada
    ↓
"Por que jogar?" ❌
    ↓
BG vazio
```

### Com Recompensas:

```
Jogadores lutam
    ↓
Ganham Badges
    ↓
Trocam por itens exclusivos
    ↓
Motivação para jogar! ✅
```

---

## 💡 Tipos de Recompensas

### 1. Badges (Moeda BG)

```javascript
BADGES = Moeda exclusiva de Battleground

Como Ganhar:
- Vencer partida: 10 badges
- Perder partida: 3 badges
- MVP da partida: +5 badges
- Kill: +1 badge
- Assist: +0.5 badge
- Captura objetivo: +2 badges
```

### 2. EXP e Job EXP

```javascript
Base EXP = (Level * 100) * (Performance)
Job EXP = Base EXP / 2

Performance:
- Venceu: 100%
- Perdeu: 50%
- MVP: +50%
```

### 3. Itens Especiais

```
- Consumíveis (poções, buffs)
- Equipamentos exclusivos
- Cards raras
- Costumes
- Titles
```

### 4. Rating/Ranking

```
- Sistema ELO (já implementado)
- Leaderboards
- Títulos por rank
- Seasonal rewards
```

---

## 🎨 SQL para Badges

```sql
-- Tabela de badges dos jogadores
CREATE TABLE IF NOT EXISTS `bg_badges` (
  `char_id` INT PRIMARY KEY,
  `char_name` VARCHAR(30) NOT NULL,
  `badges` INT DEFAULT 0,
  `total_earned` INT DEFAULT 0,
  `total_spent` INT DEFAULT 0,
  `last_update` INT NOT NULL,
  INDEX `idx_badges` (`badges` DESC)
) ENGINE=MyISAM;

-- Histórico de transações
CREATE TABLE IF NOT EXISTS `bg_badge_log` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `char_id` INT NOT NULL,
  `amount` INT NOT NULL,
  `type` VARCHAR(20) NOT NULL,
  `reason` VARCHAR(100) NOT NULL,
  `timestamp` INT NOT NULL,
  INDEX `idx_char` (`char_id`),
  INDEX `idx_time` (`timestamp`)
) ENGINE=MyISAM;
```

---

## 🔧 Funções de Badges

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE BADGES
//═══════════════════════════════════════════════════════════

// ────────────────────────────────────
// ADICIONAR BADGES
// ────────────────────────────────────

function	script	BG_AddBadges	{
	// getarg(0) = char_id
	// getarg(1) = quantidade
	// getarg(2) = razão
	
	.@char_id = getarg(0);
	.@amount = getarg(1);
	.@reason$ = getarg(2, "Battleground");
	
	// Buscar badges atuais
	.@query$ = "SELECT badges FROM bg_badges WHERE char_id = " + .@char_id;
	
	if (query_sql(.@query$, .@current) == 0) {
		// Primeira vez, criar registro
		.@create$ = "INSERT INTO bg_badges (char_id, char_name, badges, total_earned, last_update) " +
		             "VALUES (" + .@char_id + ", '" + escape_sql(rid2name(.@char_id)) + "', " +
		             .@amount + ", " + .@amount + ", " + gettimetick(2) + ")";
		query_sql(.@create$);
		
		.@new_badges = .@amount;
	}
	else {
		// Atualizar
		.@new_badges = .@current + .@amount;
		
		.@update$ = "UPDATE bg_badges SET " +
		             "badges = " + .@new_badges + ", " +
		             "total_earned = total_earned + " + .@amount + ", " +
		             "last_update = " + gettimetick(2) + " " +
		             "WHERE char_id = " + .@char_id;
		query_sql(.@update$);
	}
	
	// Registrar no log
	.@log$ = "INSERT INTO bg_badge_log (char_id, amount, type, reason, timestamp) " +
	          "VALUES (" + .@char_id + ", " + .@amount + ", 'EARN', '" +
	          escape_sql(.@reason$) + "', " + gettimetick(2) + ")";
	query_sql(.@log$);
	
	// Notificar jogador
	if (isloggedin(.@char_id)) {
		attachrid(.@char_id);
		dispbottom "Você ganhou " + .@amount + " Badges! (" + .@reason$ + ")";
		dispbottom "Total: " + .@new_badges + " Badges";
	}
	
	return .@new_badges;
}

// ────────────────────────────────────
// REMOVER BADGES (Gasto)
// ────────────────────────────────────

function	script	BG_RemoveBadges	{
	.@char_id = getarg(0);
	.@amount = getarg(1);
	.@reason$ = getarg(2, "Compra");
	
	// Buscar badges atuais
	.@query$ = "SELECT badges FROM bg_badges WHERE char_id = " + .@char_id;
	
	if (query_sql(.@query$, .@current) == 0) {
		return -1;  // Não tem badges
	}
	
	if (.@current < .@amount) {
		return -2;  // Badges insuficientes
	}
	
	// Remover
	.@new_badges = .@current - .@amount;
	
	.@update$ = "UPDATE bg_badges SET " +
	             "badges = " + .@new_badges + ", " +
	             "total_spent = total_spent + " + .@amount + ", " +
	             "last_update = " + gettimetick(2) + " " +
	             "WHERE char_id = " + .@char_id;
	query_sql(.@update$);
	
	// Log
	.@log$ = "INSERT INTO bg_badge_log (char_id, amount, type, reason, timestamp) " +
	          "VALUES (" + .@char_id + ", -" + .@amount + ", 'SPEND', '" +
	          escape_sql(.@reason$) + "', " + gettimetick(2) + ")";
	query_sql(.@log$);
	
	return .@new_badges;
}

// ────────────────────────────────────
// VER BADGES
// ────────────────────────────────────

function	script	BG_GetBadges	{
	.@char_id = getarg(0);
	
	.@query$ = "SELECT badges FROM bg_badges WHERE char_id = " + .@char_id;
	
	if (query_sql(.@query$, .@badges) == 0) {
		return 0;
	}
	
	return .@badges;
}
```

---

## 🏆 Sistema de Distribuição de Recompensas

```javascript
//═══════════════════════════════════════════════════════════
// DISTRIBUIR RECOMPENSAS PÓS-BG
//═══════════════════════════════════════════════════════════

function	script	BG_DistributeRewards	{
	// getarg(0) = winning_team_id
	// getarg(1) = losing_team_id
	// getarg(2) = modo BG
	
	.@winner = getarg(0);
	.@loser = getarg(1);
	.@mode$ = getarg(2, "CONQUEST");
	
	// ────────────────────────────────────
	// RECOMPENSAS BASE
	// ────────────────────────────────────
	
	.@win_badges = 10;
	.@lose_badges = 3;
	.@win_exp = 50000;
	.@lose_exp = 15000;
	
	// Ajustar por modo
	switch (.@mode$) {
		case "CONQUEST":
			// Padrão
			break;
		case "CTF":
			.@win_badges = 12;
			.@win_exp = 60000;
			break;
		case "DOMINATION":
			.@win_badges = 15;
			.@win_exp = 70000;
			break;
	}
	
	// ────────────────────────────────────
	// CALCULAR MVP
	// ────────────────────────────────────
	
	.@mvp_id = callfunc("BG_CalculateMVP", .@winner);
	
	// ────────────────────────────────────
	// DAR RECOMPENSAS AO TIME VENCEDOR
	// ────────────────────────────────────
	
	// Pegar membros do time vencedor
	.@members = bg_get_data(.@winner, 1);  // Número de membros
	
	// (Nota: bg_get_data não retorna lista de membros diretamente)
	// Implementação real requer iterar por todos players no mapa
	
	// Exemplo simplificado:
	getmapxy .@map$, .@x, .@y, UNITTYPE_PC;
	
	.@count = getmapusers(.@map$);
	
	for (.@i = 0; .@i < .@count; .@i++) {
		// Pegar player (implementação depende de método disponível)
		// attachrid(...);
		
		if (getd("@bg_team") == .@winner) {
			// Time vencedor
			.@badges = .@win_badges;
			.@exp = .@win_exp;
			
			// MVP ganha bônus
			if (getcharid(0) == .@mvp_id) {
				.@badges += 5;
				.@exp += 25000;
				
				announce strcharinfo(0) + " foi o MVP!", bc_map | bc_blue;
				getitem 7829, 5;  // Badge item (visual)
			}
			
			// Dar badges
			callfunc "BG_AddBadges", getcharid(0), .@badges, "Vitória em " + .@mode$;
			
			// Dar EXP
			getexp .@exp, .@exp / 2;
			
			// Atualizar rating
			callfunc "UpdateBGRating", getcharid(0), 1;  // Win
			
			dispbottom "═══════════════════════";
			dispbottom "VITÓRIA!";
			dispbottom "Badges: +" + .@badges;
			dispbottom "EXP: +" + .@exp;
			dispbottom "═══════════════════════";
		}
		else if (getd("@bg_team") == .@loser) {
			// Time perdedor
			callfunc "BG_AddBadges", getcharid(0), .@lose_badges, "Participação em " + .@mode$;
			
			getexp .@lose_exp, .@lose_exp / 2;
			
			callfunc "UpdateBGRating", getcharid(0), 0;  // Loss
			
			dispbottom "Derrota... Mas você ganhou:";
			dispbottom "Badges: +" + .@lose_badges;
			dispbottom "EXP: +" + .@lose_exp;
		}
	}
	
	return 1;
}

// ────────────────────────────────────
// CALCULAR MVP
// ────────────────────────────────────

function	script	BG_CalculateMVP	{
	.@team = getarg(0);
	
	// Calcular baseado em:
	// - Kills
	// - Objetivos capturados
	// - Dano causado
	// - Healing feito
	
	// Exemplo simples: maior número de kills
	.@max_kills = 0;
	.@mvp_id = 0;
	
	// Iterar por jogadores do time
	// (implementação específica)
	
	// Retornar char_id do MVP
	return .@mvp_id;
}
```

---

## 🛒 Loja de Badges

```javascript
//═══════════════════════════════════════════════════════════
// BATTLEGROUND BADGE SHOP
//═══════════════════════════════════════════════════════════

prontera,165,180,4	script	Badge Shop	4_F_KAFRA3	{
	
	mes "[Badge Shop]";
	mes "^0000FFBattleground Badge Shop^000000";
	mes "════════════════════";
	mes " ";
	
	// Pegar badges do jogador
	.@badges = callfunc("BG_GetBadges", getcharid(0));
	
	mes "Seus Badges: ^FFD700" + .@badges + "^000000";
	next;
	
	mes "[Badge Shop]";
	mes "O que deseja comprar?";
	next;
	
	switch (select("Consumíveis:Equipamentos:Cards:Costumes:Ver Histórico:Sair")) {
		case 1: goto L_Consumables;
		case 2: goto L_Equipment;
		case 3: goto L_Cards;
		case 4: goto L_Costumes;
		case 5: goto L_History;
		case 6: close;
	}

// ════════════════════════════════════════════════════════
// CONSUMÍVEIS
// ════════════════════════════════════════════════════════

L_Consumables:
	mes "[Badge Shop]";
	mes "^00FF00Consumíveis^000000";
	mes " ";
	mes "1. White Potion (50x) - 5 Badges";
	mes "2. Blue Potion (50x) - 5 Badges";
	mes "3. Yggdrasil Berry (1x) - 50 Badges";
	mes "4. Speed Potion (10x) - 20 Badges";
	mes "5. Blessing Scroll (10x) - 15 Badges";
	next;
	
	.@choice = select("White Potion:Blue Potion:Yggdrasil:Speed Potion:Scroll:Voltar");
	
	if (.@choice == 6) goto L_Start;
	
	// Definir item e custo
	switch (.@choice) {
		case 1: .@item = 504; .@amount = 50; .@cost = 5; .@name$ = "White Potion"; break;
		case 2: .@item = 505; .@amount = 50; .@cost = 5; .@name$ = "Blue Potion"; break;
		case 3: .@item = 607; .@amount = 1; .@cost = 50; .@name$ = "Yggdrasil Berry"; break;
		case 4: .@item = 645; .@amount = 10; .@cost = 20; .@name$ = "Speed Potion"; break;
		case 5: .@item = 12215; .@amount = 10; .@cost = 15; .@name$ = "Blessing Scroll"; break;
	}
	
	mes "[Badge Shop]";
	mes "Comprar:";
	mes "^0000FF" + .@amount + "x " + .@name$ + "^000000";
	mes " ";
	mes "Custo: ^FF0000" + .@cost + " Badges^000000";
	next;
	
	if (select("Confirmar:Cancelar") == 2) {
		mes "Cancelado.";
		close;
	}
	
	// Verificar badges
	if (.@badges < .@cost) {
		mes "[Badge Shop]";
		mes "^FF0000Badges insuficientes!^000000";
		mes " ";
		mes "Necessário: " + .@cost;
		mes "Você tem: " + .@badges;
		close;
	}
	
	// Verificar espaço
	if (checkweight(.@item, .@amount) == 0) {
		mes "Inventário cheio!";
		close;
	}
	
	// Remover badges
	.@result = callfunc("BG_RemoveBadges", getcharid(0), .@cost, "Compra: " + .@name$);
	
	if (.@result < 0) {
		mes "Erro ao processar compra!";
		close;
	}
	
	// Dar item
	getitem .@item, .@amount;
	
	mes "[Badge Shop]";
	mes "^00FF00Compra realizada!^000000";
	mes " ";
	mes "Você comprou:";
	mes .@amount + "x " + .@name$;
	mes " ";
	mes "Badges restantes: ^FFD700" + .@result + "^000000";
	close;

// ════════════════════════════════════════════════════════
// EQUIPAMENTOS
// ════════════════════════════════════════════════════════

L_Equipment:
	mes "[Badge Shop]";
	mes "^FF0000Equipamentos Exclusivos^000000";
	mes " ";
	mes "1. BG Sword [2] - 500 Badges";
	mes "2. BG Shield [1] - 400 Badges";
	mes "3. BG Armor [1] - 600 Badges";
	mes "4. BG Boots [0] - 300 Badges";
	next;
	
	// Implementação similar
	mes "Em desenvolvimento!";
	close;

// ════════════════════════════════════════════════════════
// HISTÓRICO
// ════════════════════════════════════════════════════════

L_History:
	mes "[Badge Shop]";
	mes "^0000FFHistórico de Badges^000000";
	mes " ";
	
	// Buscar últimas transações
	.@query$ = "SELECT amount, type, reason, FROM_UNIXTIME(timestamp) " +
	            "FROM bg_badge_log " +
	            "WHERE char_id = " + getcharid(0) + " " +
	            "ORDER BY timestamp DESC " +
	            "LIMIT 10";
	
	.@rows = query_sql(.@query$, .@amounts, .@types$, .@reasons$, .@times$);
	
	if (.@rows == 0) {
		mes "Nenhum histórico!";
		close;
	}
	
	for (.@i = 0; .@i < .@rows; .@i++) {
		if (.@types$[.@i] == "EARN") {
			.@color$ = "^00FF00+";
		}
		else {
			.@color$ = "^FF0000-";
		}
		
		mes .@color$ + .@amounts[.@i] + "^000000 - " + .@reasons$[.@i];
		mes "  " + .@times$[.@i];
		if (.@i < .@rows - 1) mes " ";
	}
	
	close;
}
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ Sistema completo de Badges  
✅ Funções de adicionar/remover badges  
✅ Distribuição automática de recompensas  
✅ Cálculo de MVP  
✅ Sistema de EXP  
✅ Loja exclusiva de Badges  
✅ Histórico de transações  
✅ Integração com rating  

---

**Parabéns! Você completou o bloco de Battleground Systems!** 🎉

---

**[→ Próxima Aula: SQL Queries Avançadas](aula-11-sql-queries.md)**

[← Aula Anterior](aula-09-bg-objetivos.md) | [Voltar ao Módulo](README.md)

