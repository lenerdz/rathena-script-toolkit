# Aula 09: Sistema de Waves (Ondas de Monstros)

## 🎯 Objetivo da Aula

Criar sistemas de waves (ondas) progressivos, com dificuldade crescente, bonus por performance e mecânicas especiais.

**Duração estimada:** 2 horas  
**Nível:** Avançado

---

## 📖 O Que São Waves?

**Wave System** = Sistema de ondas progressivas de monstros.

### Conceito:

```
Wave 1: 10 Porings (fácil)
    ↓ (todos mortos)
Wave 2: 15 Drops (médio)
    ↓ (todos mortos)
Wave 3: 20 Poporing (difícil)
    ↓ (todos mortos)
Wave 4: BOSS FINAL
    ↓ (derrotado)
VITÓRIA!
```

### Por Que Usar Waves?

1. **Progressão clara** - Jogador vê progresso
2. **Dificuldade crescente** - Fica mais desafiador
3. **Ritmo controlado** - Não spawna tudo de uma vez
4. **Recompensas intermediárias** - Motivação
5. **Variedade** - Diferentes tipos de monstros

---

## 💡 Tipos de Wave Systems

### 1. **Linear Simples**

```
Wave 1 → Wave 2 → Wave 3 → Boss
(sempre a mesma sequência)
```

### 2. **Aleatório**

```
Wave 1: Monstros aleatórios
Wave 2: Monstros aleatórios diferentes
Wave 3: ...
```

### 3. **Misto (Linear + Random)**

```
Wave 1-3: Aleatórios
Wave 4-6: Aleatórios mais fortes
Wave 7: BOSS (fixo)
```

### 4. **Infinito**

```
Wave 1, 2, 3, 4, 5, 6, 7, ...
(continua até jogador morrer)
```

---

## 🎨 Wave System Básico

```javascript
//═══════════════════════════════════════════════════════════
// WAVE SYSTEM - BÁSICO
// 5 Waves + Boss Final
//═══════════════════════════════════════════════════════════

1@tower,1,1,0	script	WaveController#basic	FAKE_NPC,{
end;

OnInstanceInit:
	.@map$ = instance_mapname("1@tower");
	
	// Inicializar variáveis
	setinstancevar("current_wave", 0);
	setinstancevar("total_waves", 5);
	
	// Aguardar jogadores estarem prontos
	sleep 5000;
	
	mapannounce .@map$, "=== WAVE CHALLENGE ===", bc_map | bc_blue;
	sleep 2000;
	mapannounce .@map$, "Derrote 5 ondas de monstros!", bc_map | bc_blue;
	sleep 2000;
	
	// Iniciar Wave 1
	donpcevent instance_npcname("WaveController#basic") + "::OnStartWave";
	
	end;

// ────────────────────────────────────
// INICIAR PRÓXIMA WAVE
// ────────────────────────────────────

OnStartWave:
	.@wave = getinstancevar("current_wave") + 1;
	setinstancevar("current_wave", .@wave);
	
	.@total = getinstancevar("total_waves");
	.@map$ = instance_mapname("1@tower");
	
	// Anunciar wave
	mapannounce .@map$, "=== WAVE " + .@wave + "/" + .@total + " ===", bc_map | bc_yellow;
	sleep 2000;
	
	// Spawnar monstros da wave
	switch (.@wave) {
		case 1:
			mapannounce .@map$, "10 Porings!", bc_map;
			monster .@map$, 0, 0, "Poring", 1002, 10,
			        instance_npcname("WaveController#basic") + "::OnMonsterKilled";
			.monster_count = 10;
			break;
			
		case 2:
			mapannounce .@map$, "15 Drops!", bc_map;
			monster .@map$, 0, 0, "Drops", 1113, 15,
			        instance_npcname("WaveController#basic") + "::OnMonsterKilled";
			.monster_count = 15;
			break;
			
		case 3:
			mapannounce .@map$, "20 Poporings!", bc_map;
			monster .@map$, 0, 0, "Poporing", 1031, 20,
			        instance_npcname("WaveController#basic") + "::OnMonsterKilled";
			.monster_count = 20;
			break;
			
		case 4:
			mapannounce .@map$, "10 Deviling + 10 Angeling!", bc_map;
			monster .@map$, 0, 0, "Deviling", 1582, 10,
			        instance_npcname("WaveController#basic") + "::OnMonsterKilled";
			monster .@map$, 0, 0, "Angeling", 1096, 10,
			        instance_npcname("WaveController#basic") + "::OnMonsterKilled";
			.monster_count = 20;
			break;
			
		case 5:
			mapannounce .@map$, "WAVE FINAL: Mini Bosses!", bc_map | bc_red;
			monster .@map$, 0, 0, "Ghostring", 1120, 5,
			        instance_npcname("WaveController#basic") + "::OnMonsterKilled";
			.monster_count = 5;
			break;
	}
	
	end;

// ────────────────────────────────────
// MONSTRO MORTO
// ────────────────────────────────────

OnMonsterKilled:
	.monster_count--;
	
	.@wave = getinstancevar("current_wave");
	.@map$ = instance_mapname("1@tower");
	
	// Anunciar progresso
	if (.monster_count % 5 == 0 && .monster_count > 0) {
		mapannounce .@map$, "Restam " + .monster_count + " monstros!", bc_map | bc_yellow;
	}
	
	// Wave completa?
	if (.monster_count <= 0) {
		donpcevent instance_npcname("WaveController#basic") + "::OnWaveComplete";
	}
	
	end;

// ────────────────────────────────────
// WAVE COMPLETA
// ────────────────────────────────────

OnWaveComplete:
	.@wave = getinstancevar("current_wave");
	.@total = getinstancevar("total_waves");
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "=== WAVE " + .@wave + " COMPLETA! ===", bc_map | bc_green;
	
	// Dar recompensa da wave
	.@exp_reward = 10000 * .@wave;
	getexp .@exp_reward, .@exp_reward / 2;
	
	mapannounce .@map$, "Recompensa: " + .@exp_reward + " EXP!", bc_map | bc_green;
	
	// Verificar se foi a última wave
	if (.@wave >= .@total) {
		// Todas as waves completas!
		sleep 5000;
		donpcevent instance_npcname("WaveController#basic") + "::OnSpawnBoss";
		end;
	}
	
	// Próxima wave em 15 segundos
	sleep 5000;
	mapannounce .@map$, "Próxima wave em 10 segundos...", bc_map | bc_cyan;
	sleep 5000;
	mapannounce .@map$, "Próxima wave em 5 segundos!", bc_map | bc_cyan;
	sleep 5000;
	
	// Iniciar próxima wave
	donpcevent instance_npcname("WaveController#basic") + "::OnStartWave";
	
	end;

// ────────────────────────────────────
// SPAWNAR BOSS FINAL
// ────────────────────────────────────

OnSpawnBoss:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "=== TODAS AS WAVES COMPLETAS! ===", bc_map | bc_blue;
	sleep 2000;
	mapannounce .@map$, "O BOSS FINAL APARECERÁ!", bc_map | bc_red;
	sleep 3000;
	mapannounce .@map$, "PREPARE-SE!", bc_map | bc_red;
	sleep 3000;
	
	// Spawnar boss
	monster .@map$, 100, 100, "BOSS FINAL", 1039, 1,
	        instance_npcname("WaveController#basic") + "::OnBossKilled";
	
	mapannounce .@map$, "BOSS APARECEU!", bc_map | bc_red;
	
	end;

// ────────────────────────────────────
// BOSS DERROTADO
// ────────────────────────────────────

OnBossKilled:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "=== BOSS DERROTADO! ===", bc_map | bc_blue;
	sleep 2000;
	mapannounce .@map$, "PARABÉNS! DESAFIO COMPLETO!", bc_map | bc_blue;
	
	// Recompensa final
	getexp 100000, 50000;
	getitem 512, 100;
	
	// Fechar dungeon
	sleep 20000;
	mapannounce .@map$, "Fechando em 10 segundos...", bc_map | bc_yellow;
	sleep 10000;
	
	mapwarp .@map$, "SavePoint", 0, 0;
	sleep 2000;
	instance_destroy(instance_id());
	
	end;
}
```

---

## 🔥 Wave System Avançado com Dificuldade Escalável

```javascript
//═══════════════════════════════════════════════════════════
// WAVE SYSTEM AVANÇADO
// - Dificuldade escalável
// - Monstros aleatórios
// - Boss waves
// - Bonus por performance
//═══════════════════════════════════════════════════════════

1@tower,1,1,0	script	WaveController#adv	FAKE_NPC,{
end;

OnInstanceInit:
	.@map$ = instance_mapname("1@tower");
	
	// Configurações
	setinstancevar("current_wave", 0);
	setinstancevar("max_waves", 10);
	setinstancevar("difficulty", 1);  // 1=Normal, 2=Hard, 3=Hell
	setinstancevar("start_time", gettimetick(2));
	setinstancevar("perfect_waves", 0);  // Waves sem morte
	
	// Intro
	mapannounce .@map$, "=== ADVANCED WAVE CHALLENGE ===", bc_map | bc_blue;
	sleep 2000;
	mapannounce .@map$, "10 Ondas | Dificuldade crescente", bc_map | bc_blue;
	sleep 3000;
	
	// Começar
	donpcevent instance_npcname("WaveController#adv") + "::OnStartWave";
	
	end;

// ────────────────────────────────────
// INICIAR WAVE
// ────────────────────────────────────

OnStartWave:
	.@wave = getinstancevar("current_wave") + 1;
	setinstancevar("current_wave", .@wave);
	setinstancevar("wave_start_time", gettimetick(2));
	setinstancevar("wave_deaths", 0);  // Reset mortes da wave
	
	.@max = getinstancevar("max_waves");
	.@diff = getinstancevar("difficulty");
	.@map$ = instance_mapname("1@tower");
	
	// Anunciar
	mapannounce .@map$, "╔═══════════════════╗", bc_map | bc_yellow;
	mapannounce .@map$, "║   WAVE " + .@wave + "/" + .@max + "        ║", bc_map | bc_yellow;
	mapannounce .@map$, "╚═══════════════════╝", bc_map | bc_yellow;
	
	sleep 2000;
	
	// Verificar se é Boss Wave (a cada 5 waves)
	if (.@wave % 5 == 0) {
		donpcevent instance_npcname("WaveController#adv") + "::OnBossWave";
		end;
	}
	
	// Wave normal - monstros aleatórios
	donpcevent instance_npcname("WaveController#adv") + "::OnNormalWave";
	
	end;

// ────────────────────────────────────
// WAVE NORMAL (Monstros Aleatórios)
// ────────────────────────────────────

OnNormalWave:
	.@wave = getinstancevar("current_wave");
	.@diff = getinstancevar("difficulty");
	.@map$ = instance_mapname("1@tower");
	
	// Calcular quantidade baseado em wave e dificuldade
	.@base_count = 10 + (.@wave * 2);
	.@total_count = .@base_count * .@diff;
	
	// Pool de monstros por tier
	setarray .@tier1[0], 1002, 1113, 1031;  // Poring, Drops, Poporing
	setarray .@tier2[0], 1096, 1582, 1120;  // Angeling, Deviling, Ghostring
	setarray .@tier3[0], 1046, 1039, 1159;  // Orc Warrior, Baphomet Jr, Orc Hero
	
	// Escolher tier baseado na wave
	if (.@wave <= 3) {
		// Waves 1-3: Tier 1
		.@mob_id = .@tier1[rand(getarraysize(.@tier1))];
	}
	else if (.@wave <= 7) {
		// Waves 4-7: Tier 2
		.@mob_id = .@tier2[rand(getarraysize(.@tier2))];
	}
	else {
		// Waves 8-9: Tier 3
		.@mob_id = .@tier3[rand(getarraysize(.@tier3))];
	}
	
	// Spawnar
	mapannounce .@map$, getmonsterinfo(.@mob_id, MOB_NAME) + " x" + .@total_count, bc_map;
	
	monster .@map$, 0, 0, "--ja--", .@mob_id, .@total_count,
	        instance_npcname("WaveController#adv") + "::OnMonsterKilled";
	
	.monster_count = .@total_count;
	
	end;

// ────────────────────────────────────
// BOSS WAVE (A cada 5 waves)
// ────────────────────────────────────

OnBossWave:
	.@wave = getinstancevar("current_wave");
	.@diff = getinstancevar("difficulty");
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "╔═════════════════════╗", bc_map | bc_red;
	mapannounce .@map$, "║   BOSS WAVE!      ║", bc_map | bc_red;
	mapannounce .@map$, "╚═════════════════════╝", bc_map | bc_red;
	
	sleep 3000;
	
	// Boss principal
	.@boss_id = 1046;  // Orc Warrior (exemplo)
	.@boss_count = 1;
	
	// Minions baseado em dificuldade
	.@minion_count = 5 * .@diff;
	
	// Spawnar boss
	monster .@map$, 100, 100, "BOSS DA WAVE " + .@wave, .@boss_id, .@boss_count,
	        instance_npcname("WaveController#adv") + "::OnMonsterKilled";
	
	// Spawnar minions
	monster .@map$, 0, 0, "Minion", 1002, .@minion_count,
	        instance_npcname("WaveController#adv") + "::OnMonsterKilled";
	
	.monster_count = .@boss_count + .@minion_count;
	
	mapannounce .@map$, "Boss + " + .@minion_count + " Minions!", bc_map | bc_red;
	
	end;

// ────────────────────────────────────
// MONSTRO MORTO
// ────────────────────────────────────

OnMonsterKilled:
	.monster_count--;
	
	.@map$ = instance_mapname("1@tower");
	
	// Avisar quando restam poucos
	if (.monster_count == 10 || .monster_count == 5 || .monster_count == 1) {
		mapannounce .@map$, "Restam " + .monster_count + " monstros!", bc_map;
	}
	
	// Wave completa?
	if (.monster_count <= 0) {
		donpcevent instance_npcname("WaveController#adv") + "::OnWaveComplete";
	}
	
	end;

// ────────────────────────────────────
// WAVE COMPLETA
// ────────────────────────────────────

OnWaveComplete:
	.@wave = getinstancevar("current_wave");
	.@max = getinstancevar("max_waves");
	.@map$ = instance_mapname("1@tower");
	
	// Calcular tempo da wave
	.@wave_time = gettimetick(2) - getinstancevar("wave_start_time");
	.@mins = .@wave_time / 60;
	.@secs = .@wave_time % 60;
	
	mapannounce .@map$, "WAVE " + .@wave + " COMPLETA!", bc_map | bc_green;
	mapannounce .@map$, "Tempo: " + .@mins + "m " + .@secs + "s", bc_map | bc_cyan;
	
	// Verificar perfect wave (sem mortes)
	.@deaths = getinstancevar("wave_deaths");
	
	if (.@deaths == 0) {
		.@perfect = getinstancevar("perfect_waves") + 1;
		setinstancevar("perfect_waves", .@perfect);
		
		mapannounce .@map$, "PERFECT! (Sem mortes) [" + .@perfect + " perfect waves]", bc_map | bc_blue;
	}
	
	// Recompensa
	.@exp = 20000 * .@wave;
	
	// Bonus por tempo rápido (menos de 2 min)
	if (.@wave_time < 120) {
		.@exp = .@exp * 15 / 10;  // +50%
		mapannounce .@map$, "SPEED BONUS! +50% EXP", bc_map | bc_yellow;
	}
	
	// Bonus perfect
	if (.@deaths == 0) {
		.@exp = .@exp * 12 / 10;  // +20%
		mapannounce .@map$, "PERFECT BONUS! +20% EXP", bc_map | bc_yellow;
	}
	
	getexp .@exp, .@exp / 2;
	
	// Última wave?
	if (.@wave >= .@max) {
		sleep 5000;
		donpcevent instance_npcname("WaveController#adv") + "::OnFinalBoss";
		end;
	}
	
	// Próxima wave
	sleep 3000;
	mapannounce .@map$, "Próxima wave em 10 segundos...", bc_map;
	sleep 7000;
	mapannounce .@map$, "3...", bc_map;
	sleep 1000;
	mapannounce .@map$, "2...", bc_map;
	sleep 1000;
	mapannounce .@map$, "1...", bc_map;
	sleep 1000;
	
	donpcevent instance_npcname("WaveController#adv") + "::OnStartWave";
	
	end;

// ────────────────────────────────────
// BOSS FINAL (Após todas as waves)
// ────────────────────────────────────

OnFinalBoss:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "════════════════════════", bc_map | bc_red;
	mapannounce .@map$, "  BOSS FINAL APPROACHES  ", bc_map | bc_red;
	mapannounce .@map$, "════════════════════════", bc_map | bc_red;
	
	sleep 5000;
	
	// Spawnar boss épico
	monster .@map$, 100, 100, "FINAL BOSS", 1039, 1,
	        instance_npcname("WaveController#adv") + "::OnFinalBossKilled";
	
	mapannounce .@map$, "O BOSS FINAL APARECEU!", bc_map | bc_red;
	
	end;

// ────────────────────────────────────
// BOSS FINAL DERROTADO
// ────────────────────────────────────

OnFinalBossKilled:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "════════════════════════", bc_map | bc_blue;
	mapannounce .@map$, "    VITÓRIA COMPLETA!    ", bc_map | bc_blue;
	mapannounce .@map$, "════════════════════════", bc_map | bc_blue;
	
	// Calcular estatísticas
	.@total_time = gettimetick(2) - getinstancevar("start_time");
	.@mins = .@total_time / 60;
	.@secs = .@total_time % 60;
	.@perfect = getinstancevar("perfect_waves");
	
	sleep 2000;
	mapannounce .@map$, "Tempo total: " + .@mins + "m " + .@secs + "s", bc_map | bc_cyan;
	mapannounce .@map$, "Perfect waves: " + .@perfect + "/10", bc_map | bc_cyan;
	
	// Recompensa final escalada
	.@base_exp = 500000;
	.@final_exp = .@base_exp;
	
	// Bonus por perfect waves
	.@final_exp = .@final_exp + (.@perfect * 50000);
	
	// Bonus por tempo (menos de 30 min)
	if (.@total_time < 1800) {
		.@final_exp = .@final_exp * 15 / 10;
		mapannounce .@map$, "SPEED CLEAR BONUS! +50%", bc_map | bc_yellow;
	}
	
	sleep 3000;
	mapannounce .@map$, "Recompensa final: " + .@final_exp + " EXP!", bc_map | bc_green;
	
	getexp .@final_exp, .@final_exp / 2;
	getitem 512, 500;
	getitem 607, 50;
	
	// Fechar
	sleep 20000;
	mapwarp .@map$, "SavePoint", 0, 0;
	sleep 2000;
	instance_destroy(instance_id());
	
	end;

// ────────────────────────────────────
// REGISTRAR MORTE (para perfect tracking)
// ────────────────────────────────────

OnPCDieEvent:
	// Verificar se morreu na instância
	if (instance_id() > 0) {
		.@deaths = getinstancevar("wave_deaths") + 1;
		setinstancevar("wave_deaths", .@deaths);
	}
	end;
}
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ Conceito de wave system  
✅ Wave básico (linear)  
✅ Wave avançado (aleatório + escalável)  
✅ Boss waves especiais  
✅ Sistema de performance (tempo, perfect)  
✅ Recompensas escalonadas  
✅ Dificuldade progressiva  
✅ Tracking de estatísticas  

---

## 🔜 Próxima Aula

Na próxima aula: **Boss Spawn Dinâmico** - bosses com mecânicas complexas!

---

**[→ Próxima Aula: Boss Spawn Dinâmico](aula-10-boss-spawn.md)**

[← Aula Anterior](aula-08-checkpoints.md) | [Voltar ao Módulo](README.md)

