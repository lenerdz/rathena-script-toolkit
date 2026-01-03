# Aula 11: Boss Ranking - Leaderboards e Sistemas Competitivos

## 🎯 Objetivo da Aula

Dominar sistemas de ranking e leaderboards para bosses, criando competição saudável e recognition para top players.

**Duração estimada:** 1h 30min  
**Nível:** Avançado  
**Pré-requisito:** Aulas 01-10 completas

---

## 📖 Por Que Isso Importa?

**Leaderboards** = **Competição** e **Motivação**!

**Sem ranking:**
- ❌ Sem competição
- ❌ Sem recognition
- ❌ Kills esquecidos
- ❌ **Sem meta-game!**

**Com ranking:**
- ✅ Competição saudável
- ✅ Recognition público
- ✅ Motivação constante
- ✅ Bragging rights
- ✅ **Meta-game épico!**

### Analogia do Mundo Real

```
SEM RANKING:                COM RANKING:
┌──────────────────┐       ┌───────────────────────┐
│ Venceu corrida   │       │ 🥇 1º lugar - João    │
│ ...e daí?        │  VS   │ 🥈 2º lugar - Maria   │
│                  │       │ 🥉 3º lugar - Pedro   │
│ Ninguém lembra   │       │ → HALL DA FAMA!       │
└──────────────────┘       └───────────────────────┘
```

**Leaderboard** = Recognition e status!

---

## 💡 Tipos de Rankings

```
CATEGORIAS:
═══════════

1. TOTAL KILLS
   • Quem matou mais bosses

2. FASTEST KILL
   • Tempo mais rápido

3. DAMAGE RANKING
   • Maior DPS

4. FIRST BLOOD
   • Primeiro a matar

5. BOSS-SPECIFIC
   • Top killer de cada boss

6. PARTY RANKING
   • Top parties
```

---

## 🎓 Exemplo Completo: Boss Ranking System

```javascript
//═══════════════════════════════════════════════════════════
// BOSS RANKING SYSTEM v1.0
//═══════════════════════════════════════════════════════════

-	script	BossRankingSystem	-1,{
end;

OnInit:
	// ═══════════════════════════════════════
	// LEADERBOARD DATA (Top 10)
	// ═══════════════════════════════════════
	
	setarray .top_killers$[0], "", "", "", "", "", "", "", "", "", "";
	setarray .top_kills[0], 0, 0, 0, 0, 0, 0, 0, 0, 0, 0;
	
	// Boss-specific tracking
	.total_boss_kills = 0;
	
	debugmes "[RANKING] Sistema inicializado";
	
	end;

OnBossKilled:
	// ═══════════════════════════════════════
	// RECEBER DADOS DO BOSS
	// ═══════════════════════════════════════
	
	.@killer$ = getarg(0);  // Nome do killer
	.@boss_name$ = getarg(1);  // Nome do boss
	.@kill_time = getarg(2);  // Tempo de kill
	
	if (.@killer$ == "") end;
	
	// ═══════════════════════════════════════
	// INCREMENTAR TOTAL
	// ═══════════════════════════════════════
	
	.total_boss_kills++;
	
	// ═══════════════════════════════════════
	// ATUALIZAR LEADERBOARD
	// ═══════════════════════════════════════
	
	// Procurar player no ranking
	.@found = -1;
	
	for (.@i = 0; .@i < 10; .@i++) {
		if (.top_killers$[.@i] == .@killer$) {
			.@found = .@i;
			break;
		}
	}
	
	// ═══════════════════════════════════════
	// INCREMENTAR KILLS
	// ═══════════════════════════════════════
	
	if (.@found >= 0) {
		// Player já está no ranking
		.top_kills[.@found]++;
		.@new_kills = .top_kills[.@found];
		
	} else {
		// Player não está no ranking
		// Adicionar no final
		.top_killers$[9] = .@killer$;
		.top_kills[9] = 1;
		.@new_kills = 1;
	}
	
	// ═══════════════════════════════════════
	// REORDENAR (Bubble Sort simples)
	// ═══════════════════════════════════════
	
	for (.@i = 0; .@i < 9; .@i++) {
		for (.@j = .@i + 1; .@j < 10; .@j++) {
			if (.top_kills[.@j] > .top_kills[.@i]) {
				// Swap kills
				.@temp_kills = .top_kills[.@i];
				.top_kills[.@i] = .top_kills[.@j];
				.top_kills[.@j] = .@temp_kills;
				
				// Swap names
				.@temp_name$ = .top_killers$[.@i];
				.top_killers$[.@i] = .top_killers$[.@j];
				.top_killers$[.@j] = .@temp_name$;
			}
		}
	}
	
	// ═══════════════════════════════════════
	// VERIFICAR POSIÇÃO ATUAL
	// ═══════════════════════════════════════
	
	.@current_rank = -1;
	
	for (.@i = 0; .@i < 10; .@i++) {
		if (.top_killers$[.@i] == .@killer$) {
			.@current_rank = .@i + 1;
			break;
		}
	}
	
	// ═══════════════════════════════════════
	// ANÚNCIO DE RANKING
	// ═══════════════════════════════════════
	
	if (.@current_rank >= 1 && .@current_rank <= 3) {
		// Top 3!
		if (.@current_rank == 1) {
			announce "━━ " + .@killer$ + " é #1 no ranking! (" + .@new_kills + " kills) ━━", bc_all | bc_red;
		} else if (.@current_rank == 2) {
			announce "━━ " + .@killer$ + " é #2 no ranking! (" + .@new_kills + " kills) ━━", bc_all | bc_blue;
		} else {
			announce "━━ " + .@killer$ + " é #3 no ranking! (" + .@new_kills + " kills) ━━", bc_all | bc_yellow;
		}
	}
	
	end;
}

// ═══════════════════════════════════════════════════════════
// LEADERBOARD UI
// ═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Boss Leaderboard	4_BOARD1	{
	mes "[🏆 Boss Leaderboard]";
	mes "^0000FF━━━━━━━━━━━━━━━━━━━━^000000";
	mes "   TOP 10 BOSS KILLERS";
	mes "^0000FF━━━━━━━━━━━━━━━━━━━━^000000";
	next;
	
	.@total = getvariableofnpc(.total_boss_kills, "BossRankingSystem");
	
	mes "[Estatísticas Gerais]";
	mes "Total de boss kills: ^0000FF" + .@total + "^000000";
	mes " ";
	mes "━━━━━━━━━━━━━━━━━━━━";
	next;
	
	mes "[Top 10]";
	mes " ";
	
	for (.@i = 0; .@i < 10; .@i++) {
		.@name$ = getvariableofnpc(.top_killers$[.@i], "BossRankingSystem");
		.@kills = getvariableofnpc(.top_kills[.@i], "BossRankingSystem");
		
		if (.@name$ == "" || .@kills == 0) {
			mes (.@i + 1) + ". ^808080[Vazio]^000000";
		} else {
			// Cores por posição
			if (.@i == 0) {
				mes (.@i + 1) + ". ^FF0000" + .@name$ + "^000000 - " + .@kills + " kills 🥇";
			} else if (.@i == 1) {
				mes (.@i + 1) + ". ^0000FF" + .@name$ + "^000000 - " + .@kills + " kills 🥈";
			} else if (.@i == 2) {
				mes (.@i + 1) + ". ^FFFF00" + .@name$ + "^000000 - " + .@kills + " kills 🥉";
			} else {
				mes (.@i + 1) + ". " + .@name$ + " - " + .@kills + " kills";
			}
		}
	}
	
	mes " ";
	mes "━━━━━━━━━━━━━━━━━━━━";
	next;
	
	// Verificar se player está no ranking
	.@player_rank = -1;
	
	for (.@i = 0; .@i < 10; .@i++) {
		.@name$ = getvariableofnpc(.top_killers$[.@i], "BossRankingSystem");
		
		if (.@name$ == strcharinfo(0)) {
			.@player_rank = .@i + 1;
			break;
		}
	}
	
	mes "[Sua Posição]";
	
	if (.@player_rank > 0) {
		mes "Rank: ^00FF00#" + .@player_rank + "^000000";
		mes "Kills: ^0000FF" + getvariableofnpc(.top_kills[.@player_rank - 1], "BossRankingSystem") + "^000000";
	} else {
		mes "^808080Você não está no Top 10^000000";
		mes " ";
		mes "Mate mais bosses para entrar!";
	}
	
	close;
}
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **Leaderboard** com arrays  
✅ **Bubble sort** para ordenar  
✅ **Top 10** tracking  
✅ **Recognition** por posição  
✅ **UI** de leaderboard  
✅ **Competição** saudável  

### Checklist de Verificação

- [ ] Leaderboard funciona?
- [ ] Ordenação correta?
- [ ] UI clara?
- [ ] Recognition implementado?

---

## 🔗 Próximos Passos

**Próxima Aula:** [addmonsterdrop - Drops Customizados](aula-12-addmonsterdrop.md)

Na próxima aula você aprenderá:
- addmonsterdrop
- delmonsterdrop
- Drop tables dinâmicos
- Loot customizado

**Prepare-se para:** Controlar drops!

---

**[→ Próxima Aula: addmonsterdrop](aula-12-addmonsterdrop.md)**

[← Aula Anterior: Multi-Boss](aula-10-multi-boss.md) | [Voltar ao Módulo 8](README.md) | [📚 Índice Geral](../README.md)
