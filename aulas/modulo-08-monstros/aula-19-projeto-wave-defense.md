# Aula 19: PROJETO - Wave Defense System

## 🎯 Objetivo do Projeto

Criar um **Sistema de Wave Defense completo** com múltiplas waves, padrões de spawn progressivos, dificuldade escalável e rewards.

**Duração estimada:** 4h  
**Nível:** Avançado  
**Pré-requisito:** Aulas 01-18 completas

---

## 📖 Escopo do Projeto

### Features Obrigatórias

```
WAVE DEFENSE v1.0:
══════════════════

✅ WAVE MANAGEMENT
   • 10+ waves progressivas
   • Dificuldade crescente
   • Boss waves (5, 10, 15)

✅ SPAWN PATTERNS
   • Círculo
   • Linha
   • Grid
   • Múltiplos círculos

✅ PROGRESSION
   • Mob quantity increases
   • Mob strength increases
   • Spawn rate increases

✅ PLAYER TRACKING
   • Wave atual
   • Kills totais
   • Tempo total
   • Performance

✅ REWARDS
   • Por wave
   • Bonus por performance
   • Final rewards

✅ FAIL CONDITIONS
   • Player death = reset
   • Timeout opcional

✅ UI/FEEDBACK
   • Wave announcements
   • Countdown
   • Progress tracking
```

---

## 🎓 Implementação Completa

```javascript
//═══════════════════════════════════════════════════════════
// WAVE DEFENSE SYSTEM v1.0
//═══════════════════════════════════════════════════════════

-	script	WaveDefenseSystem	-1,{
end;

OnInit:
	// ═══════════════════════════════════════
	// WAVE CONFIGURATION
	// ═══════════════════════════════════════
	
	.max_waves = 15;
	.arena_map$ = "prontera";
	.arena_x = 150;
	.arena_y = 150;
	
	// Wave database
	setarray .wave_mob_ids[0],
		1002,  // Wave 1-3: Poring
		1113,  // Wave 4-6: Drops
		1031,  // Wave 7-9: Poporing
		1046,  // Wave 10-12: Drops
		1039;  // Wave 13-15: Poporing
	
	debugmes "[WAVE DEFENSE] Sistema inicializado";
	end;

OnPlayerStart:
	// ═══════════════════════════════════════
	// INICIAR WAVE DEFENSE PARA PLAYER
	// ═══════════════════════════════════════
	
	if (@wave_active) {
		dispbottom "Você já está em wave defense!";
		end;
	}
	
	@wave_active = 1;
	@current_wave = 0;
	@total_kills = 0;
	@wave_start_time = gettimetick(2);
	
	// Teleportar para arena
	warp .arena_map$, .arena_x, .arena_y;
	
	sleep 1000;
	
	announce "╔════════════════════════════════╗", bc_self | bc_blue;
	announce "║  🌊 WAVE DEFENSE INICIADO!     ║", bc_self | bc_blue;
	announce "║  Sobreviva 15 waves!           ║", bc_self | bc_blue;
	announce "╚════════════════════════════════╝", bc_self | bc_blue;
	
	sleep 3000;
	
	donpcevent "WaveDefenseSystem::OnNextWave";
	end;

OnNextWave:
	if (!@wave_active) end;
	
	@current_wave++;
	
	// ═══════════════════════════════════════
	// CHECK WIN CONDITION
	// ═══════════════════════════════════════
	
	if (@current_wave > .max_waves) {
		donpcevent "WaveDefenseSystem::OnComplete";
		end;
	}
	
	// ═══════════════════════════════════════
	// LIMPAR WAVE ANTERIOR
	// ═══════════════════════════════════════
	
	killmonster .arena_map$, "WaveDefenseSystem::OnMobKilled";
	
	// ═══════════════════════════════════════
	// ANÚNCIO DE WAVE
	// ═══════════════════════════════════════
	
	announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_yellow;
	announce "   🌊 WAVE " + @current_wave + "/" + .max_waves, bc_self | bc_yellow;
	announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_yellow;
	
	// ═══════════════════════════════════════
	// BOSS WAVES
	// ═══════════════════════════════════════
	
	if (@current_wave % 5 == 0) {
		announce "⚠️ BOSS WAVE! ⚠️", bc_self | bc_red;
		sleep 3000;
		donpcevent "WaveDefenseSystem::OnSpawnBossWave";
		end;
	}
	
	sleep 3000;
	
	// ═══════════════════════════════════════
	// SPAWN WAVE NORMAL
	// ═══════════════════════════════════════
	
	donpcevent "WaveDefenseSystem::OnSpawnWave";
	end;

OnSpawnWave:
	// ═══════════════════════════════════════
	// CALCULAR DIFICULDADE
	// ═══════════════════════════════════════
	
	.@wave = @current_wave;
	
	// Mob ID baseado na wave
	.@mob_index = (.@wave - 1) / 3;
	if (.@mob_index >= getarraysize(.wave_mob_ids)) {
		.@mob_index = getarraysize(.wave_mob_ids) - 1;
	}
	.@mob_id = .wave_mob_ids[.@mob_index];
	
	// Quantidade cresce com wave
	.@base_count = 5;
	.@count = .@base_count + (.@wave * 2);
	
	@wave_mobs_left = .@count;
	
	// ═══════════════════════════════════════
	// PADRÕES POR WAVE
	// ═══════════════════════════════════════
	
	.@pattern = .@wave % 4;
	
	switch (.@pattern) {
		case 0:
			// CÍRCULO
			announce "Pattern: CÍRCULO", bc_self | bc_green;
			donpcevent "WaveDefenseSystem::OnSpawnCircle";
			break;
		
		case 1:
			// LINHA
			announce "Pattern: LINHA", bc_self | bc_green;
			donpcevent "WaveDefenseSystem::OnSpawnLine";
			break;
		
		case 2:
			// GRID
			announce "Pattern: GRID", bc_self | bc_green;
			donpcevent "WaveDefenseSystem::OnSpawnGrid";
			break;
		
		case 3:
			// MÚLTIPLOS CÍRCULOS
			announce "Pattern: MULTI-CÍRCULO", bc_self | bc_green;
			donpcevent "WaveDefenseSystem::OnSpawnMultiCircle";
			break;
	}
	
	end;

OnSpawnCircle:
	// ═══════════════════════════════════════
	// SPAWN EM CÍRCULO
	// ═══════════════════════════════════════
	
	.@wave = @current_wave;
	.@mob_id = .wave_mob_ids[(.@wave - 1) / 3];
	.@count = @wave_mobs_left;
	
	.@pi = 3.14159;
	.@radius = 10;
	.@angle_step = (2 * .@pi) / .@count;
	
	for (.@i = 0; .@i < .@count; .@i++) {
		.@angle = .@i * .@angle_step;
		.@x = .arena_x + (.@radius * cos(.@angle));
		.@y = .arena_y + (.@radius * sin(.@angle));
		
		monster .arena_map$, .@x, .@y, "Wave " + .@wave, .@mob_id, 1, "WaveDefenseSystem::OnMobKilled";
	}
	
	end;

OnSpawnLine:
	// ═══════════════════════════════════════
	// SPAWN EM LINHA
	// ═══════════════════════════════════════
	
	.@wave = @current_wave;
	.@mob_id = .wave_mob_ids[(.@wave - 1) / 3];
	.@count = @wave_mobs_left;
	
	.@start_x = .arena_x - 15;
	.@start_y = .arena_y;
	.@end_x = .arena_x + 15;
	.@end_y = .arena_y;
	
	for (.@i = 0; .@i < .@count; .@i++) {
		.@progress = .@i / (.@count - 1.0);
		.@x = .@start_x + ((.@end_x - .@start_x) * .@progress);
		.@y = .@start_y + ((.@end_y - .@start_y) * .@progress);
		
		monster .arena_map$, .@x, .@y, "Wave " + .@wave, .@mob_id, 1, "WaveDefenseSystem::OnMobKilled";
	}
	
	end;

OnSpawnGrid:
	// ═══════════════════════════════════════
	// SPAWN EM GRID
	// ═══════════════════════════════════════
	
	.@wave = @current_wave;
	.@mob_id = .wave_mob_ids[(.@wave - 1) / 3];
	.@count = @wave_mobs_left;
	
	.@spacing = 5;
	.@grid_size = ceil(sqrt(.@count));
	.@spawned = 0;
	
	for (.@row = 0; .@row < .@grid_size && .@spawned < .@count; .@row++) {
		for (.@col = 0; .@col < .@grid_size && .@spawned < .@count; .@col++) {
			.@x = (.arena_x - ((.@grid_size - 1) * .@spacing / 2)) + (.@col * .@spacing);
			.@y = (.arena_y - ((.@grid_size - 1) * .@spacing / 2)) + (.@row * .@spacing);
			
			monster .arena_map$, .@x, .@y, "Wave " + .@wave, .@mob_id, 1, "WaveDefenseSystem::OnMobKilled";
			.@spawned++;
		}
	}
	
	end;

OnSpawnMultiCircle:
	// ═══════════════════════════════════════
	// MÚLTIPLOS CÍRCULOS
	// ═══════════════════════════════════════
	
	.@wave = @current_wave;
	.@mob_id = .wave_mob_ids[(.@wave - 1) / 3];
	.@count = @wave_mobs_left;
	
	.@pi = 3.14159;
	.@count_per_circle = .@count / 2;
	
	// Círculo interno
	.@radius1 = 7;
	.@angle_step1 = (2 * .@pi) / .@count_per_circle;
	
	for (.@i = 0; .@i < .@count_per_circle; .@i++) {
		.@angle = .@i * .@angle_step1;
		.@x = .arena_x + (.@radius1 * cos(.@angle));
		.@y = .arena_y + (.@radius1 * sin(.@angle));
		
		monster .arena_map$, .@x, .@y, "Inner", .@mob_id, 1, "WaveDefenseSystem::OnMobKilled";
	}
	
	// Círculo externo
	.@radius2 = 15;
	.@count_outer = .@count - .@count_per_circle;
	.@angle_step2 = (2 * .@pi) / .@count_outer;
	
	for (.@i = 0; .@i < .@count_outer; .@i++) {
		.@angle = .@i * .@angle_step2;
		.@x = .arena_x + (.@radius2 * cos(.@angle));
		.@y = .arena_y + (.@radius2 * sin(.@angle));
		
		monster .arena_map$, .@x, .@y, "Outer", .@mob_id, 1, "WaveDefenseSystem::OnMobKilled";
	}
	
	end;

OnSpawnBossWave:
	// ═══════════════════════════════════════
	// BOSS WAVE
	// ═══════════════════════════════════════
	
	.@wave = @current_wave;
	
	// Boss + minions
	monster .arena_map$, .arena_x, .arena_y, "[BOSS] Wave " + .@wave, 1046, 1, "WaveDefenseSystem::OnBossKilled";
	
	// 4 minions
	monster .arena_map$, .arena_x, .arena_y - 5, "Minion", 1031, 1, "WaveDefenseSystem::OnMobKilled";
	monster .arena_map$, .arena_x, .arena_y + 5, "Minion", 1031, 1, "WaveDefenseSystem::OnMobKilled";
	monster .arena_map$, .arena_x - 5, .arena_y, "Minion", 1031, 1, "WaveDefenseSystem::OnMobKilled";
	monster .arena_map$, .arena_x + 5, .arena_y, "Minion", 1031, 1, "WaveDefenseSystem::OnMobKilled";
	
	@wave_mobs_left = 5;
	
	end;

OnMobKilled:
	if (!@wave_active) end;
	
	@wave_mobs_left--;
	@total_kills++;
	
	dispbottom "Restam: " + @wave_mobs_left + " mobs";
	
	// ═══════════════════════════════════════
	// WAVE COMPLETA
	// ═══════════════════════════════════════
	
	if (@wave_mobs_left <= 0) {
		announce "✓ Wave " + @current_wave + " completa!", bc_self | bc_green;
		
		// Reward por wave
		.@reward = 10000 * @current_wave;
		getexp .@reward, .@reward / 2;
		
		// Heal entre waves
		percentheal 100, 100;
		
		sleep 3000;
		donpcevent "WaveDefenseSystem::OnNextWave";
	}
	
	end;

OnBossKilled:
	announce "✓ BOSS DERROTADO!", bc_self | bc_red;
	
	// Bonus por boss
	getexp 100000, 50000;
	getitem 607, 1;
	
	@wave_mobs_left = 0;
	
	sleep 3000;
	donpcevent "WaveDefenseSystem::OnNextWave";
	
	end;

OnComplete:
	@wave_active = 0;
	
	.@total_time = gettimetick(2) - @wave_start_time;
	.@minutes = .@total_time / 60;
	.@seconds = .@total_time % 60;
	
	announce "╔════════════════════════════════╗", bc_self | bc_green;
	announce "║  🏆 WAVE DEFENSE COMPLETO!     ║", bc_self | bc_green;
	announce "║  Tempo: " + .@minutes + "m " + .@seconds + "s", bc_self | bc_green;
	announce "║  Kills: " + @total_kills, bc_self | bc_green;
	announce "╚════════════════════════════════╝", bc_self | bc_green;
	
	// Final rewards
	getexp 500000, 250000;
	Zeny += 500000;
	getitem 512, 1000;
	
	end;

OnPlayerDied:
	if (!@wave_active) end;
	
	@wave_active = 0;
	
	announce "☠️ Você foi derrotado na wave " + @current_wave + "!", bc_self | bc_red;
	
	// Limpar mobs
	killmonster .arena_map$, "WaveDefenseSystem::OnMobKilled";
	killmonster .arena_map$, "WaveDefenseSystem::OnBossKilled";
	
	end;
}

// ═══════════════════════════════════════════════════════════
// NPC DE ENTRADA
// ═══════════════════════════════════════════════════════════

prontera,155,150,4	script	Wave Defense	4_F_SISTER	{
	mes "[Wave Defense]";
	mes "Desafio de 15 waves!";
	next;
	
	if (@wave_active) {
		mes "Você já está em wave defense!";
		mes " ";
		mes "Wave atual: " + @current_wave + "/15";
		mes "Kills: " + @total_kills;
		close;
	}
	
	mes "╔════════════════════════════════╗";
	mes "║  WAVE DEFENSE";
	mes "║  ";
	mes "║  • 15 Waves progressivas";
	mes "║  • Boss waves (5, 10, 15)";
	mes "║  • Padrões variados";
	mes "║  • Dificuldade crescente";
	mes "║  ";
	mes "║  Recompensas:";
	mes "║  • EXP por wave";
	mes "║  • 500k Zeny final";
	mes "║  • Itens raros";
	mes "╚════════════════════════════════╝";
	next;
	
	if (select("Entrar:Sair") == 2) {
		mes "Até mais!";
		close;
	}
	
	if (BaseLevel < 30) {
		mes "Nível mínimo: 30";
		close;
	}
	
	mes "Preparado?";
	next;
	
	if (select("SIM!:Não") == 1) {
		mes "Boa sorte!";
		close2;
		
		donpcevent "WaveDefenseSystem::OnPlayerStart";
		end;
	}
	
	close;
}

// ═══════════════════════════════════════════════════════════
// DEATH HANDLER
// ═══════════════════════════════════════════════════════════

-	script	WaveDefense_DeathHandler	-1,{
end;

OnPCDieEvent:
	if (@wave_active) {
		donpcevent "WaveDefenseSystem::OnPlayerDied";
	}
	end;
}
```

---

## 📚 Resumo do Projeto

Você criou:

✅ **15 waves** progressivas  
✅ **4 padrões** de spawn diferentes  
✅ **Boss waves** a cada 5 waves  
✅ **Dificuldade escalável**  
✅ **Rewards progressivos**  
✅ **Death handling**  
✅ **UI completa**  

---

## 🔗 Próximos Passos

**Próxima Aula:** [PROJETO FINAL - Dungeon Boss Rush](aula-20-projeto-final.md)

Na última aula você criará:
- Dungeon completo
- Boss rush system
- Ranking global
- Sistema integrado

**Prepare-se para:** O projeto final do módulo!

---

**[→ Próxima Aula: PROJETO FINAL](aula-20-projeto-final.md)**

[← Aula Anterior: Projeto Boss System](aula-18-projeto-boss-system.md) | [Voltar ao Módulo 8](README.md) | [📚 Índice Geral](../README.md)
