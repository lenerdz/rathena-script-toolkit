# Aula 11: Sistema de Recompensas Progressivas

## 🎯 Objetivo da Aula

Criar sistemas de recompensas inteligentes, escaláveis e balanceados baseados em performance, dificuldade e progresso.

**Duração estimada:** 1 hora e 30 minutos  
**Nível:** Avançado

---

## 📖 O Que São Recompensas Progressivas?

**Recompensas Progressivas** = Sistema que adapta recompensas baseado em múltiplos fatores.

### Recompensa Fixa (Simples):

```
Completou dungeon → 100,000 EXP + 50 itens
(sempre a mesma recompensa)
```

### Recompensa Progressiva (Avançada):

```
Completou dungeon
    ↓
Analisar fatores:
  - Tempo gasto
  - Dificuldade escolhida
  - Performance (mortes, combos)
  - Andar alcançado
  - Objetivos bonus
    ↓
Calcular recompensa final
    ↓
Entregar recompensas escalonadas
```

---

## 💡 Fatores de Escalação

### 1. **Dificuldade**

```javascript
// Normal: 1x
// Hard: 1.5x
// Hell: 2x
// Nightmare: 3x
```

### 2. **Tempo de Clear**

```javascript
// Speed run (< 10 min): +50%
// Normal (10-20 min): +0%
// Slow (> 20 min): -25%
```

### 3. **Performance**

```javascript
// Perfect (0 mortes): +30%
// Good (1-2 mortes): +10%
// Normal (3-5 mortes): +0%
// Poor (5+ mortes): -20%
```

### 4. **Objetivos Bonus**

```javascript
// Matou boss secreto: +25%
// Achou tesouro escondido: +15%
// Completou sem usar poções: +20%
// etc...
```

---

## 🎨 Sistema Básico de Recompensas

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE RECOMPENSAS BÁSICO
//═══════════════════════════════════════════════════════════

1@tower,1,1,0	script	RewardController#basic	FAKE_NPC,{
end;

OnDungeonComplete:
	// Chamado quando dungeon é completada
	
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "=== CALCULANDO RECOMPENSAS ===", bc_map | bc_blue;
	sleep 2000;
	
	// ────────────────────────────────────
	// FATOR 1: DIFICULDADE
	// ────────────────────────────────────
	
	.@difficulty = getinstancevar("difficulty");  // 1, 2, ou 3
	
	switch (.@difficulty) {
		case 1:
			.@diff_name$ = "Normal";
			.@diff_mult = 100;  // 100% (1.0x)
			break;
		case 2:
			.@diff_name$ = "Hard";
			.@diff_mult = 150;  // 150% (1.5x)
			break;
		case 3:
			.@diff_name$ = "Hell";
			.@diff_mult = 200;  // 200% (2.0x)
			break;
	}
	
	mapannounce .@map$, "Dificuldade: " + .@diff_name$ + " (x" + (.@diff_mult / 100.0) + ")", bc_map | bc_cyan;
	
	// ────────────────────────────────────
	// FATOR 2: TEMPO
	// ────────────────────────────────────
	
	.@start_time = getinstancevar("start_time");
	.@end_time = gettimetick(2);
	.@total_time = .@end_time - .@start_time;
	
	.@mins = .@total_time / 60;
	.@secs = .@total_time % 60;
	
	// Calcular multiplicador de tempo
	if (.@total_time < 600) {  // Menos de 10 min
		.@time_mult = 150;  // +50%
		.@time_rank$ = "Speed Run";
	}
	else if (.@total_time < 1200) {  // 10-20 min
		.@time_mult = 100;  // Normal
		.@time_rank$ = "Normal";
	}
	else {  // Mais de 20 min
		.@time_mult = 75;  // -25%
		.@time_rank$ = "Slow";
	}
	
	sleep 1000;
	mapannounce .@map$, "Tempo: " + .@mins + "m " + .@secs + "s (" + .@time_rank$ + " x" + (.@time_mult / 100.0) + ")", bc_map | bc_cyan;
	
	// ────────────────────────────────────
	// FATOR 3: PERFORMANCE (Mortes)
	// ────────────────────────────────────
	
	.@deaths = getinstancevar("total_deaths");
	
	if (.@deaths == 0) {
		.@perf_mult = 130;  // +30%
		.@perf_rank$ = "Perfect";
	}
	else if (.@deaths <= 2) {
		.@perf_mult = 110;  // +10%
		.@perf_rank$ = "Good";
	}
	else if (.@deaths <= 5) {
		.@perf_mult = 100;  // Normal
		.@perf_rank$ = "Normal";
	}
	else {
		.@perf_mult = 80;  // -20%
		.@perf_rank$ = "Poor";
	}
	
	sleep 1000;
	mapannounce .@map$, "Mortes: " + .@deaths + " (" + .@perf_rank$ + " x" + (.@perf_mult / 100.0) + ")", bc_map | bc_cyan;
	
	// ────────────────────────────────────
	// CALCULAR RECOMPENSA FINAL
	// ────────────────────────────────────
	
	sleep 2000;
	mapannounce .@map$, "──────────────────────", bc_map | bc_yellow;
	
	// Base
	.@base_exp = 100000;
	.@base_zeny = 10000;
	.@base_items = 10;
	
	// Aplicar multiplicadores
	// (diff_mult * time_mult * perf_mult) / 10000
	.@total_mult = (.@diff_mult * .@time_mult * .@perf_mult) / 10000;
	
	.@final_exp = (.@base_exp * .@total_mult) / 100;
	.@final_zeny = (.@base_zeny * .@total_mult) / 100;
	.@final_items = (.@base_items * .@total_mult) / 100;
	
	if (.@final_items < 1) .@final_items = 1;  // Mínimo 1 item
	
	mapannounce .@map$, "Multiplicador Total: x" + (.@total_mult / 100.0), bc_map | bc_green;
	sleep 1000;
	mapannounce .@map$, "EXP: " + .@final_exp, bc_map | bc_green;
	sleep 500;
	mapannounce .@map$, "Zeny: " + .@final_zeny, bc_map | bc_green;
	sleep 500;
	mapannounce .@map$, "Itens: " + .@final_items + "x Apple", bc_map | bc_green;
	
	// ────────────────────────────────────
	// ENTREGAR RECOMPENSAS
	// ────────────────────────────────────
	
	sleep 2000;
	mapannounce .@map$, "Entregando recompensas...", bc_map | bc_blue;
	
	// Para TODOS no mapa
	.@count = getmapusers(.@map$);
	
	for (.@i = 0; .@i < .@count; .@i++) {
		// Attach ao jogador
		if (attachrid(getcharid(3, strcharinfo(0)))) {
			getexp .@final_exp, .@final_exp / 2;
			Zeny += .@final_zeny;
			getitem 512, .@final_items;  // Apple
			
			dispbottom "Recompensas recebidas!";
		}
	}
	
	sleep 3000;
	mapannounce .@map$, "Recompensas entregues!", bc_map | bc_green;
	
	end;
}
```

---

## 🔥 Sistema Avançado com Objetivos Bonus

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE RECOMPENSAS AVANÇADO
// - Múltiplos fatores
// - Objetivos bonus
// - Tier de recompensas
// - Random rare drops
//═══════════════════════════════════════════════════════════

1@tower,1,1,0	script	AdvRewardController	FAKE_NPC,{
end;

OnDungeonComplete:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "════════════════════════", bc_map | bc_blue;
	mapannounce .@map$, "  AVALIAÇÃO DE PERFORMANCE ", bc_map | bc_blue;
	mapannounce .@map$, "════════════════════════", bc_map | bc_blue;
	
	sleep 3000;
	
	// ═══════════════════════════════════════
	// COLETAR DADOS
	// ═══════════════════════════════════════
	
	.@difficulty = getinstancevar("difficulty");
	.@time = gettimetick(2) - getinstancevar("start_time");
	.@deaths = getinstancevar("total_deaths");
	.@floors_cleared = getinstancevar("floors_cleared");
	.@total_floors = getinstancevar("total_floors");
	.@monsters_killed = getinstancevar("total_kills");
	
	// Objetivos bonus
	.@found_secret = getinstancevar("found_secret_room");
	.@killed_secret_boss = getinstancevar("killed_secret_boss");
	.@no_potions = getinstancevar("used_potions") == 0;
	.@perfect_waves = getinstancevar("perfect_waves");
	.@total_waves = getinstancevar("total_waves");
	
	// ═══════════════════════════════════════
	// CALCULAR SCORES
	// ═══════════════════════════════════════
	
	// Score de Dificuldade (0-100)
	.@diff_score = .@difficulty * 25;  // 25, 50, 75, 100
	
	// Score de Tempo (0-100)
	if (.@time < 600) .@time_score = 100;       // < 10 min
	else if (.@time < 900) .@time_score = 80;   // < 15 min
	else if (.@time < 1200) .@time_score = 60;  // < 20 min
	else if (.@time < 1800) .@time_score = 40;  // < 30 min
	else .@time_score = 20;                     // > 30 min
	
	// Score de Sobrevivência (0-100)
	if (.@deaths == 0) .@surv_score = 100;
	else if (.@deaths <= 2) .@surv_score = 80;
	else if (.@deaths <= 5) .@surv_score = 60;
	else if (.@deaths <= 10) .@surv_score = 40;
	else .@surv_score = 20;
	
	// Score de Completude (0-100)
	.@complete_score = (.@floors_cleared * 100) / .@total_floors;
	
	// Score de Eficiência (0-100)
	.@expected_kills = .@floors_cleared * 10;  // Média de 10 por floor
	if (.@monsters_killed >= .@expected_kills) .@eff_score = 100;
	else .@eff_score = (.@monsters_killed * 100) / .@expected_kills;
	
	// ═══════════════════════════════════════
	// BONUS POR OBJETIVOS
	// ═══════════════════════════════════════
	
	.@bonus_score = 0;
	.@bonus_count = 0;
	
	if (.@found_secret) {
		.@bonus_score += 20;
		.@bonus_count++;
	}
	
	if (.@killed_secret_boss) {
		.@bonus_score += 30;
		.@bonus_count++;
	}
	
	if (.@no_potions) {
		.@bonus_score += 25;
		.@bonus_count++;
	}
	
	if (.@perfect_waves >= .@total_waves) {
		.@bonus_score += 40;
		.@bonus_count++;
	}
	
	// ═══════════════════════════════════════
	// SCORE FINAL (média ponderada)
	// ═══════════════════════════════════════
	
	.@final_score = (.@diff_score * 2 +      // Peso 2
	                  .@time_score * 2 +      // Peso 2
	                  .@surv_score * 3 +      // Peso 3
	                  .@complete_score * 2 +  // Peso 2
	                  .@eff_score * 1) / 10;  // Peso 1
	
	// Adicionar bonus
	.@final_score += .@bonus_score;
	
	// Cap em 100
	if (.@final_score > 100) .@final_score = 100;
	
	// ═══════════════════════════════════════
	// EXIBIR RELATÓRIO
	// ═══════════════════════════════════════
	
	mapannounce .@map$, "─── SCORES ───", bc_map | bc_yellow;
	sleep 500;
	mapannounce .@map$, "Dificuldade: " + .@diff_score + "/100", bc_map | bc_cyan;
	sleep 500;
	mapannounce .@map$, "Tempo: " + .@time_score + "/100", bc_map | bc_cyan;
	sleep 500;
	mapannounce .@map$, "Sobrevivência: " + .@surv_score + "/100", bc_map | bc_cyan;
	sleep 500;
	mapannounce .@map$, "Completude: " + .@complete_score + "/100", bc_map | bc_cyan;
	sleep 500;
	mapannounce .@map$, "Eficiência: " + .@eff_score + "/100", bc_map | bc_cyan;
	
	if (.@bonus_count > 0) {
		sleep 500;
		mapannounce .@map$, "─── BONUS (" + .@bonus_count + ") ───", bc_map | bc_green;
		
		if (.@found_secret) {
			sleep 300;
			mapannounce .@map$, "✓ Sala Secreta (+20)", bc_map | bc_green;
		}
		if (.@killed_secret_boss) {
			sleep 300;
			mapannounce .@map$, "✓ Boss Secreto (+30)", bc_map | bc_green;
		}
		if (.@no_potions) {
			sleep 300;
			mapannounce .@map$, "✓ Sem Poções (+25)", bc_map | bc_green;
		}
		if (.@perfect_waves >= .@total_waves) {
			sleep 300;
			mapannounce .@map$, "✓ Todas Waves Perfect (+40)", bc_map | bc_green;
		}
	}
	
	sleep 1000;
	mapannounce .@map$, "════════════════════════", bc_map | bc_blue;
	mapannounce .@map$, "  SCORE FINAL: " + .@final_score + "/100 ", bc_map | bc_blue;
	mapannounce .@map$, "════════════════════════", bc_map | bc_blue;
	
	// ═══════════════════════════════════════
	// DETERMINAR RANK
	// ═══════════════════════════════════════
	
	if (.@final_score >= 90) {
		.@rank$ = "SSS";
		.@rank_color = bc_blue;
	}
	else if (.@final_score >= 80) {
		.@rank$ = "SS";
		.@rank_color = bc_cyan;
	}
	else if (.@final_score >= 70) {
		.@rank$ = "S";
		.@rank_color = bc_green;
	}
	else if (.@final_score >= 60) {
		.@rank$ = "A";
		.@rank_color = bc_yellow;
	}
	else if (.@final_score >= 50) {
		.@rank$ = "B";
		.@rank_color = bc_yellow;
	}
	else if (.@final_score >= 40) {
		.@rank$ = "C";
		.@rank_color = bc_yellow;
	}
	else {
		.@rank$ = "D";
		.@rank_color = bc_red;
	}
	
	sleep 2000;
	mapannounce .@map$, "╔═══════════════════╗", .@rank_color;
	mapannounce .@map$, "║   RANK: " + .@rank$ + "        ║", .@rank_color;
	mapannounce .@map$, "╚═══════════════════╝", .@rank_color;
	
	// ═══════════════════════════════════════
	// CALCULAR RECOMPENSAS POR RANK
	// ═══════════════════════════════════════
	
	sleep 3000;
	mapannounce .@map$, "─── RECOMPENSAS ───", bc_map | bc_green;
	
	// Base por rank
	switch (.@rank$) {
		case "SSS":
			.@exp_base = 2000000;
			.@zeny_base = 200000;
			.@item_tier = 5;
			break;
		case "SS":
			.@exp_base = 1500000;
			.@zeny_base = 150000;
			.@item_tier = 4;
			break;
		case "S":
			.@exp_base = 1000000;
			.@zeny_base = 100000;
			.@item_tier = 3;
			break;
		case "A":
			.@exp_base = 700000;
			.@zeny_base = 70000;
			.@item_tier = 2;
			break;
		case "B":
			.@exp_base = 500000;
			.@zeny_base = 50000;
			.@item_tier = 2;
			break;
		case "C":
			.@exp_base = 300000;
			.@zeny_base = 30000;
			.@item_tier = 1;
			break;
		default:  // D
			.@exp_base = 100000;
			.@zeny_base = 10000;
			.@item_tier = 1;
			break;
	}
	
	// Exibir
	sleep 500;
	mapannounce .@map$, "EXP: " + .@exp_base, bc_map | bc_green;
	sleep 500;
	mapannounce .@map$, "Zeny: " + .@zeny_base, bc_map | bc_green;
	sleep 500;
	mapannounce .@map$, "Item Tier: " + .@item_tier, bc_map | bc_green;
	
	// ═══════════════════════════════════════
	// ENTREGAR RECOMPENSAS
	// ═══════════════════════════════════════
	
	sleep 2000;
	mapannounce .@map$, "Entregando...", bc_map | bc_yellow;
	
	getexp .@exp_base, .@exp_base / 2;
	Zeny += .@zeny_base;
	
	// Itens por tier
	switch (.@item_tier) {
		case 5:  // SSS
			getitem 512, 1000;  // Apples
			getitem 607, 200;   // Yggdrasil Berry
			getitem 985, 10;    // Elunium
			// Chance de item raro
			if (rand(100) < 50) getitem 1229, 1;  // Rare weapon
			break;
			
		case 4:  // SS
			getitem 512, 500;
			getitem 607, 100;
			getitem 985, 5;
			if (rand(100) < 30) getitem 1229, 1;
			break;
			
		case 3:  // S
			getitem 512, 300;
			getitem 607, 50;
			getitem 985, 3;
			if (rand(100) < 15) getitem 1229, 1;
			break;
			
		case 2:  // A/B
			getitem 512, 200;
			getitem 607, 20;
			getitem 985, 1;
			break;
			
		case 1:  // C/D
			getitem 512, 100;
			getitem 607, 10;
			break;
	}
	
	sleep 2000;
	mapannounce .@map$, "Recompensas entregues!", bc_map | bc_blue;
	
	// Salvar melhor rank
	if (.@rank$ == "SSS" || .@rank$ == "SS" || .@rank$ == "S") {
		// Registrar achievement, etc
		#best_rank$ = .@rank$;
		#best_score = .@final_score;
	}
	
	end;
}
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ Recompensas fixas vs progressivas  
✅ Fatores de escalação (dificuldade, tempo, performance)  
✅ Sistema de score multi-fator  
✅ Objetivos bonus  
✅ Sistema de ranks (SSS-D)  
✅ Recompensas por tier  
✅ Random rare drops  
✅ Relatórios de performance  

---

## 🔜 Próxima Aula

Na próxima aula: **Ranking e Clear Time** - leaderboards globais!

---

**[→ Próxima Aula: Ranking e Clear Time](aula-12-ranking.md)**

[← Aula Anterior](aula-10-boss-spawn.md) | [Voltar ao Módulo](README.md)

