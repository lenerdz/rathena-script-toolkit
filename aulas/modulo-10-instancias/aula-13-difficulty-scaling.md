# Aula 13: Difficulty Scaling (Escalação de Dificuldade)

## 🎯 Objetivo da Aula

Implementar sistemas que ajustam dificuldade dinamicamente baseado em party size, level dos jogadores e escolha do usuário.

**Duração estimada:** 1 hora e 30 minutos  
**Nível:** Avançado

---

## 📖 O Que É Difficulty Scaling?

**Difficulty Scaling** = Ajustar dificuldade automaticamente para balancear o desafio.

### Problema Sem Scaling:

```
Party de 1 jogador: Muito difícil ❌
Party de 12 jogadores: Muito fácil ❌
```

### Com Scaling:

```
Party de 1: Poucos monstros, HP baixo ✅
Party de 12: Muitos monstros, HP alto ✅
```

---

## 💡 Tipos de Scaling

### 1. **Party Size Scaling**
Ajusta baseado no número de jogadores.

### 2. **Level Scaling**
Ajusta baseado no level médio da party.

### 3. **Manual Difficulty**
Jogador escolhe (Normal/Hard/Hell).

### 4. **Dynamic Scaling**
Ajusta em tempo real durante a dungeon.

---

## 🎨 Party Size Scaling

```javascript
//═══════════════════════════════════════════════════════════
// PARTY SIZE SCALING
//═══════════════════════════════════════════════════════════

1@tower,1,1,0	script	PartySizeScaling	FAKE_NPC,{
end;

OnInstanceInit:
	.@map$ = instance_mapname("1@tower");
	
	// Contar jogadores
	.@party_id = getinstancevar("party_id");
	.@party_size = getpartymember(.@party_id, 0);
	
	// Salvar
	setinstancevar("party_size", .@party_size);
	
	mapannounce .@map$, "Party size: " + .@party_size + " jogadores", bc_map | bc_blue;
	mapannounce .@map$, "Dificuldade será ajustada!", bc_map | bc_blue;
	
	sleep 3000;
	
	// Iniciar dungeon
	donpcevent instance_npcname("PartySizeScaling") + "::OnSpawnWave";
	
	end;

OnSpawnWave:
	.@map$ = instance_mapname("1@tower");
	.@party_size = getinstancevar("party_size");
	
	// ═══════════════════════════════════════
	// CALCULAR SCALING
	// ═══════════════════════════════════════
	
	// Base: Para 1 jogador
	.@base_mob_count = 10;
	.@base_mob_hp_mult = 100;  // 100% (1.0x)
	
	// Scaling:
	// - Quantidade: Linear (10 por jogador)
	// - HP: Logarítmico (menos que linear)
	
	.@scaled_count = .@base_mob_count * .@party_size;
	
	// HP scaling: 100% + (party_size - 1) * 30%
	// 1 player = 100%
	// 2 players = 130%
	// 3 players = 160%
	// etc...
	.@scaled_hp_mult = 100 + ((.@party_size - 1) * 30);
	
	// Salvar para aplicar nos monstros
	setinstancevar("mob_hp_mult", .@scaled_hp_mult);
	
	mapannounce .@map$, "Monstros: " + .@scaled_count, bc_map | bc_yellow;
	mapannounce .@map$, "HP Scaling: " + .@scaled_hp_mult + "%", bc_map | bc_yellow;
	
	sleep 2000;
	
	// Spawnar monstros
	monster .@map$, 0, 0, "Scaled Monster", 1002, .@scaled_count,
	        instance_npcname("PartySizeScaling") + "::OnMonsterSpawned";
	
	end;

OnMonsterSpawned:
	// Ajustar HP do monstro que acabou de spawnar
	
	.@mob_gid = killedrid;  // Pega GID do monstro que triggerou
	.@hp_mult = getinstancevar("mob_hp_mult");
	
	// Pegar HP máximo
	.@max_hp = getunitdata(.@mob_gid, UMOB_MAXHP);
	
	// Aplicar scaling
	.@new_max_hp = (.@max_hp * .@hp_mult) / 100;
	
	// Setar novo HP
	setunitdata .@mob_gid, UMOB_MAXHP, .@new_max_hp;
	setunitdata .@mob_gid, UMOB_HP, .@new_max_hp;
	
	end;
}
```

---

## 🔥 Level-Based Scaling

```javascript
//═══════════════════════════════════════════════════════════
// LEVEL-BASED SCALING
//═══════════════════════════════════════════════════════════

1@tower,1,1,0	script	LevelScaling	FAKE_NPC,{
end;

OnInstanceInit:
	.@map$ = instance_mapname("1@tower");
	.@party_id = getinstancevar("party_id");
	
	// ═══════════════════════════════════════
	// CALCULAR LEVEL MÉDIO DA PARTY
	// ═══════════════════════════════════════
	
	.@party_count = getpartymember(.@party_id, 0);
	.@total_level = 0;
	
	for (.@i = 0; .@i < .@party_count; .@i++) {
		.@member_aid = getpartymember(.@party_id, 1, .@i);
		.@member_name$ = getpartymember(.@party_id, 2, .@i);
		
		// Attach temporariamente para pegar level
		if (attachrid(.@member_aid)) {
			.@total_level += BaseLevel;
			detachrid();
		}
	}
	
	.@avg_level = .@total_level / .@party_count;
	
	setinstancevar("party_avg_level", .@avg_level);
	
	mapannounce .@map$, "Level médio da party: " + .@avg_level, bc_map | bc_blue;
	
	// ═══════════════════════════════════════
	// DETERMINAR TIER DE MONSTROS
	// ═══════════════════════════════════════
	
	if (.@avg_level < 50) {
		// Tier 1: Low level
		setinstancevar("mob_tier", 1);
		setarray .@mob_pool[0], 1002, 1113, 1031;  // Poring, Drops, Poporing
		.@tier_name$ = "Iniciante";
	}
	else if (.@avg_level < 80) {
		// Tier 2: Mid level
		setinstancevar("mob_tier", 2);
		setarray .@mob_pool[0], 1046, 1096, 1582;  // Orc Warrior, Angeling, Deviling
		.@tier_name$ = "Intermediário";
	}
	else {
		// Tier 3: High level
		setinstancevar("mob_tier", 3);
		setarray .@mob_pool[0], 1039, 1159, 1120;  // Baphomet Jr, Orc Hero, Ghostring
		.@tier_name$ = "Avançado";
	}
	
	// Salvar pool
	copyarray $@instance_mob_pool[0], .@mob_pool[0], getarraysize(.@mob_pool);
	setinstancevar("mob_pool_size", getarraysize(.@mob_pool));
	
	mapannounce .@map$, "Tier de monstros: " + .@tier_name$, bc_map | bc_yellow;
	
	sleep 3000;
	
	// Spawnar
	donpcevent instance_npcname("LevelScaling") + "::OnSpawnMobs";
	
	end;

OnSpawnMobs:
	.@map$ = instance_mapname("1@tower");
	.@pool_size = getinstancevar("mob_pool_size");
	
	// Escolher monstro aleatório do pool
	.@mob_id = $@instance_mob_pool[rand(.@pool_size)];
	
	// Spawnar 20 monstros
	monster .@map$, 0, 0, "--ja--", .@mob_id, 20;
	
	end;
}
```

---

## 🎮 Manual Difficulty Selection

```javascript
//═══════════════════════════════════════════════════════════
// SELEÇÃO MANUAL DE DIFICULDADE
//═══════════════════════════════════════════════════════════

prontera,165,155,4	script	Difficulty Dungeon	4_M_KNIGHT_SILVER	{
	
	mes "[Difficulty Master]";
	mes "Escolha a dificuldade:";
	next;
	
	// ═══════════════════════════════════════
	// MENU DE DIFICULDADE
	// ═══════════════════════════════════════
	
	mes "[Difficulty Master]";
	mes "^00FF00Normal^000000";
	mes "  - Monstros: 100%";
	mes "  - HP: 100%";
	mes "  - Recompensa: 100%";
	mes " ";
	mes "^FFD700Hard^000000";
	mes "  - Monstros: 150%";
	mes "  - HP: 200%";
	mes "  - Recompensa: 200%";
	mes " ";
	mes "^FF0000Hell^000000";
	mes "  - Monstros: 200%";
	mes "  - HP: 300%";
	mes "  - Recompensa: 300%";
	next;
	
	.@choice = select("Normal:Hard:Hell:Cancelar");
	
	if (.@choice == 4) close;
	
	// ═══════════════════════════════════════
	// CRIAR INSTÂNCIA COM DIFICULDADE
	// ═══════════════════════════════════════
	
	.@instance_id = instance_create("Difficulty Dungeon", 0);
	
	if (.@instance_id < 0) {
		mes "Erro!";
		close;
	}
	
	instance_attachmap("1@tower", .@instance_id);
	
	// Salvar dificuldade escolhida
	setinstancevar("difficulty", .@choice, .@instance_id);
	
	// Aplicar multiplicadores
	switch (.@choice) {
		case 1:  // Normal
			setinstancevar("mob_count_mult", 100, .@instance_id);
			setinstancevar("mob_hp_mult", 100, .@instance_id);
			setinstancevar("reward_mult", 100, .@instance_id);
			.@diff_name$ = "Normal";
			break;
			
		case 2:  // Hard
			setinstancevar("mob_count_mult", 150, .@instance_id);
			setinstancevar("mob_hp_mult", 200, .@instance_id);
			setinstancevar("reward_mult", 200, .@instance_id);
			.@diff_name$ = "Hard";
			break;
			
		case 3:  // Hell
			setinstancevar("mob_count_mult", 200, .@instance_id);
			setinstancevar("mob_hp_mult", 300, .@instance_id);
			setinstancevar("reward_mult", 300, .@instance_id);
			.@diff_name$ = "Hell";
			break;
	}
	
	mes "[Difficulty Master]";
	mes "Dificuldade: ^FF0000" + .@diff_name$ + "^000000";
	mes "Boa sorte!";
	close2;
	
	instance_enter("1@tower");
	end;
}

// Dentro da instância
1@tower,1,1,0	script	DiffController	FAKE_NPC,{
end;

OnInstanceInit:
	.@map$ = instance_mapname("1@tower");
	
	// Pegar multiplicadores
	.@mob_count_mult = getinstancevar("mob_count_mult");
	.@mob_hp_mult = getinstancevar("mob_hp_mult");
	.@reward_mult = getinstancevar("reward_mult");
	
	mapannounce .@map$, "Multiplicadores ativos:", bc_map | bc_blue;
	mapannounce .@map$, "Monstros: " + .@mob_count_mult + "%", bc_map | bc_cyan;
	mapannounce .@map$, "HP: " + .@mob_hp_mult + "%", bc_map | bc_cyan;
	mapannounce .@map$, "Recompensas: " + .@reward_mult + "%", bc_map | bc_green;
	
	sleep 3000;
	
	// Spawnar com multiplicadores
	.@base_count = 10;
	.@scaled_count = (.@base_count * .@mob_count_mult) / 100;
	
	monster .@map$, 0, 0, "Scaled Monster", 1002, .@scaled_count,
	        instance_npcname("DiffController") + "::OnMobSpawn";
	
	end;

OnMobSpawn:
	// Aplicar HP scaling
	.@mob_hp_mult = getinstancevar("mob_hp_mult");
	
	// Pegar o monstro que acabou de spawnar
	.@mob_gid = $@mobid[0];  // Último monstro spawnado
	
	.@max_hp = getunitdata(.@mob_gid, UMOB_MAXHP);
	.@new_max_hp = (.@max_hp * .@mob_hp_mult) / 100;
	
	setunitdata .@mob_gid, UMOB_MAXHP, .@new_max_hp;
	setunitdata .@mob_gid, UMOB_HP, .@new_max_hp;
	
	end;

OnComplete:
	// Dar recompensas com multiplicador
	.@reward_mult = getinstancevar("reward_mult");
	
	.@base_exp = 100000;
	.@final_exp = (.@base_exp * .@reward_mult) / 100;
	
	getexp .@final_exp, .@final_exp / 2;
	
	end;
}
```

---

## ⚡ Dynamic Real-Time Scaling

```javascript
//═══════════════════════════════════════════════════════════
// DYNAMIC SCALING EM TEMPO REAL
// Ajusta se jogadores saem/entram
//═══════════════════════════════════════════════════════════

1@tower,1,1,0	script	DynamicScaling	FAKE_NPC,{
end;

OnInstanceInit:
	// Iniciar monitoramento
	initnpctimer;
	end;

OnTimer10000:  // A cada 10 segundos
	.@map$ = instance_mapname("1@tower");
	
	// Contar jogadores ATUAIS no mapa
	.@current_players = getmapusers(.@map$);
	.@previous_players = getinstancevar("player_count");
	
	// Mudou?
	if (.@current_players != .@previous_players) {
		mapannounce .@map$, "Número de jogadores mudou! (" + .@previous_players + " → " + .@current_players + ")", bc_map | bc_yellow;
		
		// Ajustar dificuldade
		donpcevent instance_npcname("DynamicScaling") + "::OnAdjustDifficulty";
		
		// Salvar novo count
		setinstancevar("player_count", .@current_players);
	}
	
	// Continuar monitorando
	initnpctimer;
	end;

OnAdjustDifficulty:
	.@map$ = instance_mapname("1@tower");
	.@player_count = getmapusers(.@map$);
	
	// Se reduziu muito, reduzir HP dos monstros atuais
	if (.@player_count < getinstancevar("player_count")) {
		mapannounce .@map$, "Dificuldade REDUZIDA!", bc_map | bc_green;
		
		// Reduzir HP de todos os monstros vivos
		// (Loop por todos os mobs no mapa)
		// Implementação simplificada
	}
	// Se aumentou, spawnar mais monstros
	else {
		mapannounce .@map$, "Dificuldade AUMENTADA!", bc_map | bc_red;
		
		.@extra_mobs = (.@player_count - getinstancevar("player_count")) * 5;
		monster .@map$, 0, 0, "Reinforcement", 1002, .@extra_mobs;
	}
	
	end;
}
```

---

## 📊 Tabela de Scaling Recomendado

| Players | Mob Count | Mob HP | Mob ATK | Rewards |
|---------|-----------|--------|---------|---------|
| 1 | 100% | 100% | 100% | 100% |
| 2 | 150% | 130% | 110% | 120% |
| 3 | 200% | 160% | 120% | 140% |
| 4 | 250% | 190% | 130% | 160% |
| 5 | 300% | 220% | 140% | 180% |
| 6+ | 350%+ | 250%+ | 150%+ | 200%+ |

---

## 📚 Resumo da Aula

Você aprendeu:

✅ Party size scaling  
✅ Level-based scaling  
✅ Manual difficulty selection  
✅ Dynamic real-time scaling  
✅ HP/ATK/Count multiplicadores  
✅ Reward scaling  
✅ Monster tier systems  

---

## 🔜 Próxima Aula

Na próxima aula: **Multi-Floor Dungeons** - dungeons com múltiplos andares!

---

**[→ Próxima Aula: Multi-Floor Dungeons](aula-14-multi-floor.md)**

[← Aula Anterior](aula-12-ranking.md) | [Voltar ao Módulo](README.md)

