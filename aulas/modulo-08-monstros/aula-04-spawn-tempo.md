# Aula 04: Spawn por Tempo e mobcount

## 🎯 Objetivo da Aula

Dominar `mobcount` para tracking de população e criar sistemas de spawn controlados por tempo com limites dinâmicos.

**Duração estimada:** 1h 30min  
**Nível:** Intermediário-Avançado  
**Pré-requisito:** Aulas 01-03 completas

---

## 📖 Por Que Isso Importa?

**Controle de população** = **Performance** e **Balance**!

**Sem controle:**
- ❌ Lag por excesso
- ❌ Vazio por falta
- ❌ Desbalanceado
- ❌ **Server instável!**

**Com controle:**
- ✅ População ideal
- ✅ Performance estável
- ✅ Balance perfeito
- ✅ **Experiência consistente!**

### Analogia do Mundo Real

```
AQUÁRIO:                    SERVIDOR RO:
┌──────────────────┐       ┌───────────────────────┐
│ Muitos peixes    │       │ Muitos mobs           │
│ → Oxigênio baixo │  ←→   │ → Server lag          │
│ → Morte          │       │ → Crashes             │
└──────────────────┘       └───────────────────────┘

┌──────────────────┐       ┌───────────────────────┐
│ Monitorar        │       │ mobcount()            │
│ população        │  ←→   │ população             │
│ Adicionar        │       │ Spawn controlado      │
│ conforme preciso │       │ Balance dinâmico      │
└──────────────────┘       └───────────────────────┘
```

**mobcount** = Monitor de população do servidor!

---

## 💡 O Comando mobcount

### Sintaxe

```javascript
.@count = mobcount("mapa", "evento_label");
.@count = mobcount("mapa", "All");
```

### Retornos

```
mobcount() RETORNA:
══════════════════

Número de monstros vivos no mapa

Filtros:
• "All" → Todos os mobs
• "NPC::Label" → Apenas com este evento
• Inclui TODOS os mobs (não apenas spawnados por script)
```

### Exemplos de Uso

```javascript
// Contar todos os mobs em Prontera
.@total = mobcount("prontera", "All");

// Contar apenas boss com evento específico
.@boss_count = mobcount("prontera", "BossSystem::OnBossDead");

// Verificar se área está limpa
if (mobcount("prt_maze01", "All") == 0) {
	announce "Área limpa!", bc_map;
}
```

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Básico - Spawn com Limite Máximo

**Objetivo:** Manter sempre 50 mobs no mapa.

```javascript
//═══════════════════════════════════════════════════════════
// POPULATION CONTROLLER
//═══════════════════════════════════════════════════════════

-	script	PopulationControl	-1,{
end;

OnInit:
	// Configurações
	.max_mobs = 50;
	.check_interval = 60;  // segundos
	
	// Iniciar sistema
	initnpctimer;
	end;

OnTimer60000:
	// ═══════════════════════════════════════
	// VERIFICAR POPULAÇÃO ATUAL
	// ═══════════════════════════════════════
	
	.@current = mobcount("prontera", "All");
	
	mes "População atual: " + .@current;
	
	// ═══════════════════════════════════════
	// SPAWNAR SE NECESSÁRIO
	// ═══════════════════════════════════════
	
	if (.@current < .max_mobs) {
		.@to_spawn = .max_mobs - .@current;
		
		monster "prontera", 0, 0, "Population Mob", 1002, .@to_spawn;
		
		announce "━━ " + .@to_spawn + " mobs spawnados (Total: " + .max_mobs + ") ━━", bc_map | bc_blue;
	}
	
	// Reiniciar timer
	initnpctimer;
	end;
}
```

---

## 🔍 Análise Linha por Linha

```javascript
.@current = mobcount("prontera", "All");
```
**→** Conta TODOS os mobs em Prontera  
**→** Retorna número exato  
**→** Base para decisões de spawn

```javascript
if (.@current < .max_mobs) {
	.@to_spawn = .max_mobs - .@current;
```
**→** **LÓGICA ESSENCIAL:** Completar até o máximo  
**→** Só spawna o necessário (não excede)  
**→** Mantém população constante

```javascript
monster "prontera", 0, 0, "Population Mob", 1002, .@to_spawn;
```
**→** Variável dinâmica (.@to_spawn)  
**→** Quantidade exata para atingir max  
**→** **EFICIENTE** (não desperdiça spawns)

---

### Exemplo 2: Avançado - Wave System Completo

**Objetivo:** Sistema de ondas progressivas com tracking.

```javascript
//═══════════════════════════════════════════════════════════
// WAVE DEFENSE SYSTEM
//═══════════════════════════════════════════════════════════

-	script	WaveDefenseSystem	-1,{
end;

OnInit:
	// Config
	.active = 0;
	.wave = 0;
	.max_waves = 5;
	end;

OnStartWave:
	// ═══════════════════════════════════════
	// INICIAR SISTEMA
	// ═══════════════════════════════════════
	
	.active = 1;
	.wave = 1;
	.killed_total = 0;
	
	announce "╔════════════════════════════════╗", bc_all | bc_yellow;
	announce "║  WAVE DEFENSE INICIADO!        ║", bc_all | bc_yellow;
	announce "║  Total Waves: " + .max_waves + "              ║", bc_all | bc_yellow;
	announce "╚════════════════════════════════╝", bc_all | bc_yellow;
	
	sleep 3000;
	
	donpcevent "WaveDefenseSystem::OnSpawnWave";
	end;

OnSpawnWave:
	if (!.active) end;
	
	// ═══════════════════════════════════════
	// ANUNCIAR WAVE
	// ═══════════════════════════════════════
	
	announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_red;
	announce "WAVE " + .wave + "/" + .max_waves, bc_all | bc_red;
	announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_red;
	
	// ═══════════════════════════════════════
	// CALCULAR DIFICULDADE
	// ═══════════════════════════════════════
	
	.@amount = 10 * .wave;
	.@mob_id = 1002 + ((.wave - 1) * 10);
	
	if (.@mob_id > 1113) .@mob_id = 1113;
	
	// ═══════════════════════════════════════
	// SPAWNAR WAVE
	// ═══════════════════════════════════════
	
	areamonster "prontera", 100, 100, 200, 200, "Wave " + .wave + " Mob", .@mob_id, .@amount, "WaveDefenseSystem::OnMobKilled";
	
	.current_wave_mobs = .@amount;
	.killed_this_wave = 0;
	
	announce "━━ " + .@amount + " monstros apareceram! ━━", bc_all | bc_blue;
	
	// Iniciar verificação
	donpcevent "WaveDefenseSystem::OnCheckWave";
	end;

OnCheckWave:
	// ═══════════════════════════════════════
	// VERIFICAR SE WAVE FOI LIMPA
	// ═══════════════════════════════════════
	
	while (.active && .killed_this_wave < .current_wave_mobs) {
		sleep 5000;  // Verificar a cada 5s
		
		// Contar mobs restantes
		.@remaining = mobcount("prontera", "WaveDefenseSystem::OnMobKilled");
		
		if (.@remaining == 0 && .killed_this_wave >= .current_wave_mobs) {
			break;
		}
	}
	
	// ═══════════════════════════════════════
	// WAVE COMPLETA!
	// ═══════════════════════════════════════
	
	announce "✓ Wave " + .wave + " completa!", bc_all | bc_green;
	
	.wave++;
	
	if (.wave > .max_waves) {
		// ═══════════════════════════════════════
		// TODAS AS WAVES COMPLETAS!
		// ═══════════════════════════════════════
		
		announce "╔════════════════════════════════╗", bc_all | bc_green;
		announce "║  ✓ WAVE DEFENSE COMPLETO!      ║", bc_all | bc_green;
		announce "║  Total Kills: " + .killed_total + "             ║", bc_all | bc_green;
		announce "╚════════════════════════════════╝", bc_all | bc_green;
		
		.active = 0;
		.wave = 0;
		
	} else {
		// Próxima wave
		sleep 10000;
		donpcevent "WaveDefenseSystem::OnSpawnWave";
	}
	
	end;

OnMobKilled:
	// ═══════════════════════════════════════
	// TRACKING DE KILLS
	// ═══════════════════════════════════════
	
	.killed_this_wave++;
	.killed_total++;
	
	// Feedback periódico
	if (.killed_this_wave % 5 == 0) {
		announce "━━ " + (.current_wave_mobs - .killed_this_wave) + " mobs restantes! ━━", bc_all | bc_yellow;
	}
	
	end;
}

// NPC para iniciar
prontera,150,150,4	script	Wave Defense	4_M_SAGE_C	{
	mes "[Wave Defense]";
	mes "Iniciar sistema?";
	next;
	
	if (select("Sim:Não") == 2) {
		mes "Ok!";
		close;
	}
	
	mes "Iniciando...";
	close2;
	
	donpcevent "WaveDefenseSystem::OnStartWave";
	end;
}
```

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Não Verificar Antes de Spawnar

```javascript
// ✗ PROBLEMA:
monster "map", 0, 0, "Mob", 1002, 50;
// Sempre spawna 50 = excesso!
```

```javascript
// ✓ CORRETO:
.@current = mobcount("map", "All");
if (.@current < 50) {
	.@to_spawn = 50 - .@current;
	monster "map", 0, 0, "Mob", 1002, .@to_spawn;
}
```

---

### Erro 2: Label Errado no mobcount

```javascript
// ✗ PROBLEMA:
.@count = mobcount("map", "OnMobDead");
// Falta "NPC::" = retorna 0 sempre!
```

```javascript
// ✓ CORRETO:
.@count = mobcount("map", "MyScript::OnMobDead");
// Formato completo
```

---

## 🎮 Exercícios Práticos

### Desafio 1: Básico - População Fixa

**Objetivo:** Manter 30 mobs sempre

**Requisitos:**
- mobcount a cada minuto
- Completar até 30
- Feedback de spawn

---

### Desafio 2: Intermediário - 3 Waves

**Objetivo:** Sistema de 3 ondas

**Requisitos:**
- Wave 1: 10 mobs
- Wave 2: 20 mobs  
- Wave 3: 30 mobs (boss)
- Tracking de kills
- Anúncios por wave

---

### Desafio 3: Avançado - Population Manager

**Objetivo:** Sistema adaptativo

**Requisitos:**
- Aumentar pop com players online
- Diminuir se vazio
- Múltiplos mapas
- Dashboard de status

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **mobcount** - contar mobs no mapa  
✅ **População controlada** - limite máximo  
✅ **Wave systems** - ondas progressivas  
✅ **Tracking** de kills  
✅ **Balance dinâmico**  
✅ **Performance** otimizada  

### Checklist de Verificação

- [ ] Uso mobcount corretamente?
- [ ] Verifico antes de spawnar?
- [ ] Wave system funcional?
- [ ] Tracking implementado?
- [ ] População balanceada?

---

## 🔗 Próximos Passos

**Próxima Aula:** [killmonster e Limpeza](aula-05-killmonster.md)

Na próxima aula você aprenderá:
- killmonster para labels
- killmonsterall para mapas
- Limpeza controlada
- Emergency cleanup

**Prepare-se para:** Controlar morte de mobs!

---

**[→ Próxima Aula: killmonster](aula-05-killmonster.md)**

[← Aula Anterior: Spawn Aleatório](aula-03-spawn-aleatorio.md) | [Voltar ao Módulo 8](README.md) | [📚 Índice Geral](../README.md)
