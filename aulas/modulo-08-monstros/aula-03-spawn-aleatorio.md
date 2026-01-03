# Aula 03: Spawn Aleatório e Padrões Dinâmicos

## 🎯 Objetivo da Aula

Dominar técnicas avançadas de spawn aleatório, probabilidades e padrões dinâmicos para criar sistemas de monstros profissionais e engajantes.

**Duração estimada:** 1h 30min  
**Nível:** Intermediário-Avançado  
**Pré-requisito:** Aulas 01-02 completas

---

## 📖 Por Que Isso Importa?

Spawn **previsível** = gameplay **entediante**!

**Spawn estático:**
- ❌ Sempre mesmos mobs
- ❌ Mesma quantidade
- ❌ Mesma localização
- ❌ **Monotonia total!**

**Spawn dinâmico:**
- ✅ Variação constante
- ✅ Surpresas
- ✅ Adaptação
- ✅ Replay value
- ✅ **Sempre interessante!**

### Analogia do Mundo Real

```
RESTAURANTE:                SERVIDOR RO:
┌──────────────────┐       ┌───────────────────────┐
│ Menu fixo        │       │ Spawn estático        │
│ Chato            │  VS   │ Entediante            │
└──────────────────┘       └───────────────────────┘

┌──────────────────┐       ┌───────────────────────┐
│ Menu do dia      │       │ Spawn dinâmico        │
│ Surpresas        │  ←→   │ Variação              │
│ Ingredientes     │       │ Probabilidades        │
│ da época         │       │ Eventos especiais     │
└──────────────────┘       └───────────────────────┘
```

**Spawn dinâmico** = Menu sempre diferente!

---

## 💡 Técnicas de Aleatoriedade

### 1. Tipo Aleatório

```
SELEÇÃO ALEATÓRIA:
══════════════════

rand(3) → 0, 1 ou 2

switch (rand(3)) {
    case 0: Poring
    case 1: Drops
    case 2: Poporing
}
```

### 2. Quantidade Aleatória

```
QUANTIDADE VARIÁVEL:
════════════════════

rand(10, 30) → Entre 10 e 30

.@qty = rand(10, 30);
monster "map", 0, 0, "Mob", 1002, .@qty;
```

### 3. Probabilidade Ponderada

```
CHANCES DIFERENTES:
═══════════════════

rand(1, 100) → 1 a 100

50% - Comum (1-50)
30% - Incomum (51-80)
15% - Raro (81-95)
5% - Lendário (96-100)
```

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Básico - Spawn com Tipo Aleatório

**Objetivo:** Spawnar mob aleatório a cada minuto.

```javascript
//═══════════════════════════════════════════════════════════
// RANDOM MOB SPAWNER
//═══════════════════════════════════════════════════════════

-	script	RandomMobSpawner	-1,{
end;

OnInit:
	// Iniciar timer de 1 minuto
	initnpctimer;
	end;

OnTimer60000:
	// ═══════════════════════════════════════
	// ESCOLHER TIPO ALEATÓRIO
	// ═══════════════════════════════════════
	
	.@type = rand(3);
	
	switch (.@type) {
		case 0:
			.@mob = 1002;
			.@name$ = "Random Poring";
			.@qty = rand(5, 10);
			break;
			
		case 1:
			.@mob = 1113;
			.@name$ = "Random Drops";
			.@qty = rand(10, 15);
			break;
			
		case 2:
			.@mob = 1031;
			.@name$ = "Random Poporing";
			.@qty = rand(15, 20);
			break;
	}
	
	// ═══════════════════════════════════════
	// SPAWNAR
	// ═══════════════════════════════════════
	
	monster "prontera", 0, 0, .@name$, .@mob, .@qty;
	
	announce "━━ " + .@qty + " " + .@name$ + " apareceram! ━━", bc_map | bc_blue;
	
	// Reiniciar timer
	initnpctimer;
	end;
}
```

---

## 🔍 Análise Linha por Linha

```javascript
.@type = rand(3);
```
**→** rand(3) retorna 0, 1 ou 2  
**→** 3 tipos diferentes de mob  
**→** Chance igual (33.3% cada)

```javascript
.@qty = rand(5, 10);
```
**→** rand(min, max) = entre 5 e 10  
**→** Quantidade sempre variável  
**→** Evita monotonia

```javascript
monster "prontera", 0, 0, .@name$, .@mob, .@qty;
```
**→** Variáveis dinâmicas (não hardcoded)  
**→** Mob e quantidade mudam a cada spawn  
**→** **PADRÃO PROFISSIONAL!**

---

### Exemplo 2: Intermediário - Sistema com Probabilidades

**Objetivo:** Spawn com chances diferentes (raro vs comum).

```javascript
//═══════════════════════════════════════════════════════════
// PROBABILITY SPAWN SYSTEM
//═══════════════════════════════════════════════════════════

-	script	ProbabilitySpawner	-1,{
end;

OnInit:
	initnpctimer;
	end;

OnTimer120000:  // A cada 2 minutos
	// ═══════════════════════════════════════
	// ROLL DE PROBABILIDADE
	// ═══════════════════════════════════════
	
	.@chance = rand(1, 100);
	
	if (.@chance <= 50) {
		// ═══════════════════════════════════════
		// 50% - COMUM
		// ═══════════════════════════════════════
		
		.@mob = 1002;
		.@name$ = "[Comum] Poring";
		.@qty = rand(10, 20);
		.@color$ = "bc_blue";
		
	} else if (.@chance <= 80) {
		// ═══════════════════════════════════════
		// 30% - INCOMUM
		// ═══════════════════════════════════════
		
		.@mob = 1113;
		.@name$ = "[Incomum] Drops";
		.@qty = rand(5, 10);
		.@color$ = "bc_green";
		
	} else if (.@chance <= 95) {
		// ═══════════════════════════════════════
		// 15% - RARO
		// ═══════════════════════════════════════
		
		.@mob = 1031;
		.@name$ = "[Raro] Poporing";
		.@qty = rand(3, 5);
		.@color$ = "bc_yellow";
		
	} else {
		// ═══════════════════════════════════════
		// 5% - LENDÁRIO
		// ═══════════════════════════════════════
		
		.@mob = 1096;
		.@name$ = "[LENDÁRIO] Angeling";
		.@qty = 1;
		.@color$ = "bc_red";
		
		// Anúncio especial para lendário
		announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_red;
		announce "★ LENDÁRIO APARECEU! ★", bc_all | bc_red;
		announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_red;
	}
	
	// ═══════════════════════════════════════
	// SPAWN
	// ═══════════════════════════════════════
	
	areamonster "prontera", 100, 100, 200, 200, .@name$, .@mob, .@qty;
	
	// Anúncio normal
	if (.@chance > 5) {
		announce "━━ " + .@name$ + " x" + .@qty + " ━━", bc_map | bc_blue;
	}
	
	// Reiniciar
	initnpctimer;
	end;
}
```

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: rand() Sem Variável

```javascript
// ✗ PROBLEMA:
monster "prontera", 0, 0, "Mob", 1002, rand(10, 20);
// rand() calculado apenas 1 vez = quantidade fixa!
```

```javascript
// ✓ CORRETO:
.@qty = rand(10, 20);
monster "prontera", 0, 0, "Mob", 1002, .@qty;
// Calculado a cada execução
```

---

### Erro 2: Probabilidades Erradas

```javascript
// ✗ PROBLEMA:
if (rand(100) < 50) // 50%
if (rand(100) < 20) // 20%
// Total = 70% (não 100%!)
```

```javascript
// ✓ CORRETO:
.@r = rand(1, 100);
if (.@r <= 50) // 50%
else if (.@r <= 80) // 30% (80-50)
else // 20% (100-80)
// Total = 100%
```

---

### Erro 3: Sem Feedback

```javascript
// ✗ PROBLEMA:
monster "map", 0, 0, "Mob", 1002, rand(10, 20);
// Player não sabe o que spawnow!
```

```javascript
// ✓ CORRETO:
.@qty = rand(10, 20);
monster "map", 0, 0, "Mob", 1002, .@qty;
announce .@qty + " mobs apareceram!", bc_map;
```

---

## 🎮 Exercícios Práticos

### Desafio 1: Básico - 3 Tipos Aleatórios

**Objetivo:** Sistema com 3 mobs diferentes

**Requisitos:**
- rand(3) para escolha
- Quantidades variáveis
- Timer de 1 minuto
- Feedback apropriado

---

### Desafio 2: Intermediário - Sistema de Raridade

**Objetivo:** 4 níveis (Comum/Incomum/Raro/Épico)

**Requisitos:**
- Comum: 60%
- Incomum: 25%
- Raro: 12%
- Épico: 3%
- Anúncios por raridade
- Cores diferentes

---

### Desafio 3: Avançado - Spawn Adaptativo

**Objetivo:** Aumentar dificuldade com tempo

**Requisitos:**
- Mob mais forte a cada hora
- Quantidade crescente
- Anúncios de "evolução"
- Reset diário

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **rand()** - aleatoriedade básica  
✅ **switch + rand** - seleção de tipo  
✅ **Probabilidades** ponderadas  
✅ **Variáveis dinâmicas** vs hardcoded  
✅ **Feedback** por raridade  
✅ **Padrões profissionais** de spawn  

### Checklist de Verificação

- [ ] Uso rand() corretamente?
- [ ] Probabilidades somam 100%?
- [ ] Feedback implementado?
- [ ] Variáveis dinâmicas?
- [ ] Sistema balanceado?

---

## 🔗 Próximos Passos

**Próxima Aula:** [Spawn por Tempo e mobcount](aula-04-spawn-tempo.md)

Na próxima aula você aprenderá:
- mobcount para tracking
- Spawn com limite máximo
- Wave systems
- Timers avançados

**Prepare-se para:** Controlar população de mobs!

---

**[→ Próxima Aula: Spawn por Tempo](aula-04-spawn-tempo.md)**

[← Aula Anterior: areamonster](aula-02-areamonster.md) | [Voltar ao Módulo 8](README.md) | [📚 Índice Geral](../README.md)
