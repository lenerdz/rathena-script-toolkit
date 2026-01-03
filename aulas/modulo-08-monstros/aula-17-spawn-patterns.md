# Aula 17: Spawn Patterns - Padrões Geométricos e Táticos

## 🎯 Objetivo da Aula

Dominar padrões avançados de spawn: círculos, linhas, ondas e formações táticas para criar encounters memoráveis.

**Duração estimada:** 2h  
**Nível:** Avançado  
**Pré-requisito:** Aulas 01-16 completas

---

## 📖 Por Que Isso Importa?

**Spawn patterns** = **Encounters épicos**!

**Spawn aleatório:**
- ❌ Sem forma
- ❌ Sem estratégia
- ❌ Previsível
- ❌ **Monótono!**

**Spawn com padrões:**
- ✅ Formações táticas
- ✅ Visual impressionante
- ✅ Desafiador
- ✅ **Memorável!**

### Analogia do Mundo Real

```
SOLDADOS ALEATÓRIOS:        FORMAÇÃO MILITAR:
┌──────────────────┐       ┌───────────────────────┐
│ •   •            │       │    • • • • •          │
│   •      •       │  VS   │   • • ★ • •           │
│      •  •        │       │    • • • • •          │
│ Sem organização  │       │ → COORDENADO!         │
└──────────────────┘       └───────────────────────┘
```

**Spawn patterns** = Coreografar batalhas!

---

## 💡 Padrões Geométricos

### Círculo

```
SPAWN EM CÍRCULO:
═════════════════

        • (x, y-r)
    •               •
•           ★           •
    •               •
        • (x, y+r)

Centro (x, y)
Raio: r
```

### Linha

```
SPAWN EM LINHA:
═══════════════

•  →  •  →  •  →  •  →  •

Start (x1, y1)
End (x2, y2)
Quantidade: N
```

### Grid

```
SPAWN EM GRID:
══════════════

•  •  •  •  •
•  •  •  •  •
•  •  ★  •  •
•  •  •  •  •
•  •  •  •  •

Centro (x, y)
Espaçamento: spacing
```

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Spawn em Círculo

**Objetivo:** Spawnar mobs em formação circular ao redor do player.

```javascript
//═══════════════════════════════════════════════════════════
// CIRCLE SPAWN PATTERN
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Circle Spawner	4_M_SAGE_C	{
	mes "[Circle Spawner]";
	mes "Spawnar mobs em círculo ao seu redor?";
	next;
	
	if (select("Sim:Não") == 2) {
		mes "Ok!";
		close;
	}
	
	mes "Quantos mobs?";
	next;
	
	input .@count, 1, 20;
	
	mes "Spawnando " + .@count + " mobs em círculo...";
	close2;
	
	// ═══════════════════════════════════════
	// CALCULAR POSIÇÕES EM CÍRCULO
	// ═══════════════════════════════════════
	
	.@center_x = getcharid(3) & 0xFFFF;  // X do player
	.@center_y = (getcharid(3) >> 16) & 0xFFFF;  // Y do player
	.@radius = 5;  // Raio de 5 células
	
	.@pi = 3.14159;
	.@angle_step = (2 * .@pi) / .@count;
	
	for (.@i = 0; .@i < .@count; .@i++) {
		.@angle = .@i * .@angle_step;
		
		// Converter polar para cartesiano
		.@x = .@center_x + (.@radius * cos(.@angle));
		.@y = .@center_y + (.@radius * sin(.@angle));
		
		// Spawnar mob
		monster "prontera", .@x, .@y, "Circle Mob", 1002, 1;
	}
	
	announce "━━ " + .@count + " mobs spawnados em CÍRCULO! ━━", bc_map | bc_blue;
	
	end;
}
```

---

## 🔍 Análise Matemática

```javascript
.@angle_step = (2 * .@pi) / .@count;
```
**→** **360°** dividido pelo número de mobs  
**→** Distribui uniformemente ao redor do círculo  
**→** 2π radianos = 360 graus

```javascript
.@x = .@center_x + (.@radius * cos(.@angle));
.@y = .@center_y + (.@radius * sin(.@angle));
```
**→** **Conversão polar → cartesiano**  
**→** cos() para coordenada X  
**→** sin() para coordenada Y

---

### Exemplo 2: Spawn em Ondas (Waves)

**Objetivo:** Sistema de waves progressivas com padrões diferentes.

```javascript
//═══════════════════════════════════════════════════════════
// WAVE DEFENSE SPAWN PATTERNS
//═══════════════════════════════════════════════════════════

-	script	WaveSpawnSystem	-1,{
end;

OnInit:
	.wave_active = 0;
	.current_wave = 0;
	end;

OnStartWaves:
	if (.wave_active) {
		announce "Waves já estão ativas!", bc_all;
		end;
	}
	
	.wave_active = 1;
	.current_wave = 0;
	
	announce "╔════════════════════════════════╗", bc_all | bc_blue;
	announce "║  🌊 WAVE DEFENSE INICIADO!     ║", bc_all | bc_blue;
	announce "╚════════════════════════════════╝", bc_all | bc_blue;
	
	donpcevent "WaveSpawnSystem::OnNextWave";
	end;

OnNextWave:
	if (!.wave_active) end;
	
	.current_wave++;
	
	// Limpar wave anterior
	killmonsterall "prontera";
	
	announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_yellow;
	announce "   WAVE " + .current_wave, bc_all | bc_yellow;
	announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_yellow;
	
	sleep 3000;
	
	// ═══════════════════════════════════════
	// PADRÕES POR WAVE
	// ═══════════════════════════════════════
	
	switch (.current_wave) {
		case 1:
			// WAVE 1: CÍRCULO SIMPLES
			donpcevent "WaveSpawnSystem::OnSpawnCircle";
			break;
		
		case 2:
			// WAVE 2: LINHA HORIZONTAL
			donpcevent "WaveSpawnSystem::OnSpawnLine";
			break;
		
		case 3:
			// WAVE 3: GRID
			donpcevent "WaveSpawnSystem::OnSpawnGrid";
			break;
		
		case 4:
			// WAVE 4: DUPLO CÍRCULO
			donpcevent "WaveSpawnSystem::OnSpawnDoubleCircle";
			break;
		
		case 5:
			// WAVE 5: BOSS + MINIONS
			donpcevent "WaveSpawnSystem::OnSpawnBoss";
			break;
		
		default:
			// Fim
			donpcevent "WaveSpawnSystem::OnWavesComplete";
			end;
	}
	
	end;

OnSpawnCircle:
	// ═══════════════════════════════════════
	// WAVE 1: 8 MOBS EM CÍRCULO
	// ═══════════════════════════════════════
	
	announce "Pattern: CÍRCULO", bc_all | bc_green;
	
	.@center_x = 150;
	.@center_y = 150;
	.@radius = 10;
	.@count = 8;
	
	.@pi = 3.14159;
	.@angle_step = (2 * .@pi) / .@count;
	
	for (.@i = 0; .@i < .@count; .@i++) {
		.@angle = .@i * .@angle_step;
		.@x = .@center_x + (.@radius * cos(.@angle));
		.@y = .@center_y + (.@radius * sin(.@angle));
		
		monster "prontera", .@x, .@y, "Wave 1", 1002, 1, "WaveSpawnSystem::OnMobKilled";
	}
	
	.mobs_left = .@count;
	end;

OnSpawnLine:
	// ═══════════════════════════════════════
	// WAVE 2: 10 MOBS EM LINHA
	// ═══════════════════════════════════════
	
	announce "Pattern: LINHA", bc_all | bc_green;
	
	.@start_x = 100;
	.@start_y = 150;
	.@end_x = 200;
	.@end_y = 150;
	.@count = 10;
	
	for (.@i = 0; .@i < .@count; .@i++) {
		.@progress = .@i / (.@count - 1.0);
		.@x = .@start_x + ((.@end_x - .@start_x) * .@progress);
		.@y = .@start_y + ((.@end_y - .@start_y) * .@progress);
		
		monster "prontera", .@x, .@y, "Wave 2", 1113, 1, "WaveSpawnSystem::OnMobKilled";
	}
	
	.mobs_left = .@count;
	end;

OnSpawnGrid:
	// ═══════════════════════════════════════
	// WAVE 3: GRID 5x5
	// ═══════════════════════════════════════
	
	announce "Pattern: GRID", bc_all | bc_green;
	
	.@center_x = 150;
	.@center_y = 150;
	.@spacing = 5;
	.@size = 3;  // 3x3 grid
	
	.@count = 0;
	
	for (.@row = -.@size; .@row <= .@size; .@row++) {
		for (.@col = -.@size; .@col <= .@size; .@col++) {
			.@x = .@center_x + (.@col * .@spacing);
			.@y = .@center_y + (.@row * .@spacing);
			
			monster "prontera", .@x, .@y, "Wave 3", 1031, 1, "WaveSpawnSystem::OnMobKilled";
			.@count++;
		}
	}
	
	.mobs_left = .@count;
	end;

OnSpawnDoubleCircle:
	// ═══════════════════════════════════════
	// WAVE 4: 2 CÍRCULOS CONCÊNTRICOS
	// ═══════════════════════════════════════
	
	announce "Pattern: DUPLO CÍRCULO", bc_all | bc_green;
	
	.@center_x = 150;
	.@center_y = 150;
	.@pi = 3.14159;
	
	// Círculo interno
	.@radius1 = 7;
	.@count1 = 8;
	.@angle_step1 = (2 * .@pi) / .@count1;
	
	for (.@i = 0; .@i < .@count1; .@i++) {
		.@angle = .@i * .@angle_step1;
		.@x = .@center_x + (.@radius1 * cos(.@angle));
		.@y = .@center_y + (.@radius1 * sin(.@angle));
		
		monster "prontera", .@x, .@y, "Inner", 1002, 1, "WaveSpawnSystem::OnMobKilled";
	}
	
	// Círculo externo
	.@radius2 = 15;
	.@count2 = 12;
	.@angle_step2 = (2 * .@pi) / .@count2;
	
	for (.@i = 0; .@i < .@count2; .@i++) {
		.@angle = .@i * .@angle_step2;
		.@x = .@center_x + (.@radius2 * cos(.@angle));
		.@y = .@center_y + (.@radius2 * sin(.@angle));
		
		monster "prontera", .@x, .@y, "Outer", 1113, 1, "WaveSpawnSystem::OnMobKilled";
	}
	
	.mobs_left = .@count1 + .@count2;
	end;

OnSpawnBoss:
	// ═══════════════════════════════════════
	// WAVE 5: BOSS + 4 MINIONS NAS PONTAS
	// ═══════════════════════════════════════
	
	announce "Pattern: BOSS BATTLE!", bc_all | bc_red;
	
	// Boss no centro
	monster "prontera", 150, 150, "[BOSS] Final Wave", 1046, 1, "WaveSpawnSystem::OnBossKilled";
	
	// 4 minions nas pontas cardeais
	monster "prontera", 150, 140, "Minion N", 1031, 1, "WaveSpawnSystem::OnMobKilled";
	monster "prontera", 150, 160, "Minion S", 1031, 1, "WaveSpawnSystem::OnMobKilled";
	monster "prontera", 140, 150, "Minion W", 1031, 1, "WaveSpawnSystem::OnMobKilled";
	monster "prontera", 160, 150, "Minion E", 1031, 1, "WaveSpawnSystem::OnMobKilled";
	
	.mobs_left = 5;
	end;

OnMobKilled:
	.mobs_left--;
	
	if (.mobs_left <= 0) {
		sleep 2000;
		donpcevent "WaveSpawnSystem::OnNextWave";
	}
	
	end;

OnBossKilled:
	.mobs_left = 0;
	
	donpcevent "WaveSpawnSystem::OnWavesComplete";
	end;

OnWavesComplete:
	.wave_active = 0;
	
	announce "╔════════════════════════════════╗", bc_all | bc_green;
	announce "║  ✓ WAVES COMPLETAS!            ║", bc_all | bc_green;
	announce "║  Parabéns!                     ║", bc_all | bc_green;
	announce "╚════════════════════════════════╝", bc_all | bc_green;
	
	end;
}

// NPC para iniciar
prontera,155,155,4	script	Wave Defense	4_F_SISTER	{
	mes "[Wave Defense]";
	mes "Iniciar sistema de waves?";
	next;
	
	if (select("Sim:Não") == 2) {
		mes "Ok!";
		close;
	}
	
	mes "Iniciando...";
	close2;
	
	donpcevent "WaveSpawnSystem::OnStartWaves";
	end;
}
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **Spawn em círculo** - formação radial  
✅ **Spawn em linha** - interpolação linear  
✅ **Spawn em grid** - matriz 2D  
✅ **Círculos concêntricos** - múltiplos raios  
✅ **Waves progressivas** - padrões por fase  
✅ **Math functions** - cos(), sin()  

### Checklist de Verificação

- [ ] Sei spawnar em círculo?
- [ ] Entendo interpolação linear?
- [ ] Posso criar grids?
- [ ] Waves funcionam?

---

## 🔗 Próximos Passos

**Próxima Aula:** [Projeto: Boss System Completo](aula-18-projeto-boss-system.md)

Na próxima aula você criará:
- Boss system profissional
- Múltiplos bosses
- Ranking completo
- UI épica

**Prepare-se para:** Projeto real!

---

**[→ Próxima Aula: Projeto Boss System](aula-18-projeto-boss-system.md)**

[← Aula Anterior: Drop Advanced](aula-16-drop-advanced.md) | [Voltar ao Módulo 8](README.md) | [📚 Índice Geral](../README.md)
