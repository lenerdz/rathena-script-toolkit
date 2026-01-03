# Aula 05: Variáveis de Instância

## 🎯 Objetivo da Aula

Dominar completamente o sistema de variáveis de instância, entendendo escopo, persistência e casos de uso.

**Duração estimada:** 1 hora e 30 minutos  
**Nível:** Intermediário-Avançado

---

## 📖 O Que São Variáveis de Instância?

**Variáveis de Instância** são dados salvos DENTRO da instância, compartilhados por todos que estão nela.

### Analogia:

```
Imagine uma SALA DE REUNIÃO:

VARIÁVEL PESSOAL:
- Cada pessoa tem seu próprio celular
- Dados são individuais

VARIÁVEL DE INSTÂNCIA:
- Quadro branco na sala
- TODOS veem e podem escrever
- Quando sala é fechada, apaga tudo
```

---

## 💡 Comandos Principais

### 1. `setinstancevar()`

**Define uma variável na instância**

```javascript
setinstancevar("nome", valor, [instance_id]);
```

**Parâmetros:**
- `"nome"` = Nome da variável (string)
- `valor` = Valor a salvar (int ou string)
- `instance_id` = ID da instância (opcional, usa atual se omitido)

**Exemplos:**

```javascript
// Salvar número
setinstancevar("kills", 10);

// Salvar checkpoint
setinstancevar("checkpoint", 3);

// Salvar nome do boss
setinstancevar("boss_name$", "Baphomet");

// Salvar em instância específica
setinstancevar("stage", 2, .@instance_id);
```

### 2. `getinstancevar()`

**Lê uma variável da instância**

```javascript
.@valor = getinstancevar("nome", [instance_id]);
```

**Retorna:**
- Valor salvo (int)
- 0 se não existir
- String se terminar com `$`

**Exemplos:**

```javascript
// Ler número de kills
.@kills = getinstancevar("kills");

// Ler checkpoint
.@checkpoint = getinstancevar("checkpoint");

// Ler string
.@boss$ = getinstancevar("boss_name$");

// Ler de instância específica
.@stage = getinstancevar("stage", .@instance_id);
```

---

## 🔍 Escopo e Persistência

### Comparação de Variáveis:

```javascript
// ═══════════════════════════════════════
// 1. VARIÁVEL LOCAL (.@)
// ═══════════════════════════════════════
.@local = 10;
// Escopo: Apenas este NPC/função
// Duração: Até script terminar
// Compartilhamento: Nenhum

// ═══════════════════════════════════════
// 2. VARIÁVEL TEMPORÁRIA (@)
// ═══════════════════════════════════════
@temp = 20;
// Escopo: Jogador (sessão)
// Duração: Até deslogar
// Compartilhamento: Nenhum

// ═══════════════════════════════════════
// 3. VARIÁVEL PERMANENTE (#)
// ═══════════════════════════════════════
#permanent = 30;
// Escopo: Jogador (permanente)
// Duração: Para sempre (salvo no banco)
// Compartilhamento: Nenhum

// ═══════════════════════════════════════
// 4. VARIÁVEL DE INSTÂNCIA
// ═══════════════════════════════════════
setinstancevar("shared", 40);
// Escopo: Instância inteira
// Duração: Até instância ser destruída
// Compartilhamento: TODOS na instância!
```

### Visualização:

```
JOGADOR A na Instância #1234:
    .@local = 5          ← Só ele vê
    @temp = 10           ← Só ele vê
    #permanent = 15      ← Só ele vê (permanente)
    instancevar = 20     ← TODOS na #1234 veem!

JOGADOR B na Instância #1234:
    .@local = 99         ← Diferente do A
    @temp = 88           ← Diferente do A
    #permanent = 77      ← Diferente do A
    instancevar = 20     ← IGUAL ao A! (compartilhada)
```

---

## 🎨 Casos de Uso Práticos

### Caso 1: Contador de Kills Compartilhado

```javascript
// ═══════════════════════════════════════
// PARTY PRECISA MATAR 100 MONSTROS JUNTOS
// ═══════════════════════════════════════

OnMonsterKilled:
	// Pegar contador atual
	.@kills = getinstancevar("total_kills");
	
	// Incrementar
	.@kills++;
	
	// Salvar de volta
	setinstancevar("total_kills", .@kills);
	
	// Avisar a party
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "Kills: " + .@kills + "/100", bc_map;
	
	// Verificar se completou
	if (.@kills >= 100) {
		mapannounce .@map$, "100 kills! Boss spawnou!", bc_map | bc_green;
		donpcevent instance_npcname("Controller") + "::OnSpawnBoss";
	}
	
	end;
```

**Por que usar instancevar aqui?**
- ✅ TODOS veem o mesmo contador
- ✅ Qualquer membro pode matar e conta
- ✅ Progresso compartilhado

### Caso 2: Sistema de Fases

```javascript
// ═══════════════════════════════════════
// DUNGEON COM 5 FASES PROGRESSIVAS
// ═══════════════════════════════════════

OnPhaseComplete:
	// Pegar fase atual
	.@phase = getinstancevar("current_phase");
	
	// Avançar
	.@phase++;
	setinstancevar("current_phase", .@phase);
	
	// Anunciar
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "=== FASE " + .@phase + " ===", bc_map | bc_blue;
	
	// Executar fase
	switch (.@phase) {
		case 1:
			donpcevent instance_npcname("Controller") + "::OnPhase1";
			break;
		case 2:
			donpcevent instance_npcname("Controller") + "::OnPhase2";
			break;
		case 3:
			donpcevent instance_npcname("Controller") + "::OnPhase3";
			break;
		case 4:
			donpcevent instance_npcname("Controller") + "::OnPhase4";
			break;
		case 5:
			donpcevent instance_npcname("Controller") + "::OnPhase5";
			break;
	}
	
	end;
```

### Caso 3: Checkpoint System

```javascript
// ═══════════════════════════════════════
// SALVAR PROGRESSO EM CHECKPOINTS
// ═══════════════════════════════════════

// Quando jogador atinge checkpoint
OnCheckpointReached:
	// Salvar posição
	setinstancevar("checkpoint_x", 150);
	setinstancevar("checkpoint_y", 150);
	setinstancevar("checkpoint_floor", 3);
	
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "Checkpoint salvo!", bc_map | bc_green;
	
	end;

// Quando jogador morre ou reentra
OnPlayerRespawn:
	// Carregar checkpoint
	.@x = getinstancevar("checkpoint_x");
	.@y = getinstancevar("checkpoint_y");
	.@floor = getinstancevar("checkpoint_floor");
	
	// Teleportar
	.@map$ = instance_mapname("1@tower");
	warp .@map$, .@x, .@y;
	
	dispbottom "Retornando ao checkpoint do andar " + .@floor + "...";
	
	end;
```

### Caso 4: Tempo Limite

```javascript
// ═══════════════════════════════════════
// DUNGEON COM 30 MINUTOS DE LIMITE
// ═══════════════════════════════════════

OnInstanceInit:
	// Salvar tempo de início
	setinstancevar("start_time", gettimetick(2));
	
	// Iniciar timer de verificação
	initnpctimer;
	
	end;

OnTimer60000:  // A cada 1 minuto
	// Calcular tempo decorrido
	.@start = getinstancevar("start_time");
	.@now = gettimetick(2);
	.@elapsed = .@now - .@start;
	
	// Limite: 1800 segundos (30 minutos)
	.@remaining = 1800 - .@elapsed;
	
	if (.@remaining <= 0) {
		// Tempo esgotado!
		.@map$ = instance_mapname("1@tower");
		mapannounce .@map$, "TEMPO ESGOTADO! Dungeon será fechada...", bc_map | bc_red;
		
		sleep 5000;
		mapwarp .@map$, "SavePoint", 0, 0;
		
		sleep 2000;
		instance_destroy(instance_id());
		
		end;
	}
	
	// Avisos
	.@mins = .@remaining / 60;
	
	if (.@mins == 10 || .@mins == 5 || .@mins == 1) {
		.@map$ = instance_mapname("1@tower");
		mapannounce .@map$, "Tempo restante: " + .@mins + " minutos!", bc_map | bc_yellow;
	}
	
	// Continuar timer
	initnpctimer;
	end;
```

### Caso 5: Switches e Puzzles

```javascript
// ═══════════════════════════════════════
// PUZZLE: ATIVAR 4 SWITCHES NA ORDEM
// ═══════════════════════════════════════

1@tower,100,100,4	script	Switch 1#ins	CLEAR_NPC,{
	// Verificar se é o primeiro
	.@activated = getinstancevar("switches_activated");
	
	if (.@activated != 0) {
		mes "Este switch já foi ativado!";
		close;
	}
	
	// Ativar
	setinstancevar("switches_activated", 1);
	
	mapannounce instance_mapname("1@tower"), 
	            "Switch 1 ativado! (1/4)", 
	            bc_map | bc_green;
	
	close;
}

1@tower,120,100,4	script	Switch 2#ins	CLEAR_NPC,{
	.@activated = getinstancevar("switches_activated");
	
	if (.@activated != 1) {
		mes "Você precisa ativar o Switch 1 primeiro!";
		close;
	}
	
	setinstancevar("switches_activated", 2);
	
	mapannounce instance_mapname("1@tower"), 
	            "Switch 2 ativado! (2/4)", 
	            bc_map | bc_green;
	
	close;
}

1@tower,140,100,4	script	Switch 3#ins	CLEAR_NPC,{
	.@activated = getinstancevar("switches_activated");
	
	if (.@activated != 2) {
		mes "Você precisa ativar o Switch 2 primeiro!";
		close;
	}
	
	setinstancevar("switches_activated", 3);
	
	mapannounce instance_mapname("1@tower"), 
	            "Switch 3 ativado! (3/4)", 
	            bc_map | bc_green;
	
	close;
}

1@tower,160,100,4	script	Switch 4#ins	CLEAR_NPC,{
	.@activated = getinstancevar("switches_activated");
	
	if (.@activated != 3) {
		mes "Você precisa ativar o Switch 3 primeiro!";
		close;
	}
	
	setinstancevar("switches_activated", 4);
	
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "Todos os switches ativados! Porta desbloqueada!", bc_map | bc_blue;
	
	// Destravar porta
	donpcevent instance_npcname("Door") + "::OnUnlock";
	
	close;
}
```

---

## ⚠️ Armadilhas Comuns

### Armadilha 1: Esquecer de Inicializar

```javascript
// ❌ ERRADO:
.@kills = getinstancevar("kills");
.@kills++;  // Se não existir, 0 + 1 = 1 (ok!)
setinstancevar("kills", .@kills);

// ✅ MELHOR (mais claro):
.@kills = getinstancevar("kills");
if (.@kills == 0) {
	// Primeira vez, inicializar
	.@kills = 0;
}
.@kills++;
setinstancevar("kills", .@kills);
```

### Armadilha 2: Confundir Escopo

```javascript
// ❌ ERRADO:
OnMonsterKilled:
	@kills++;  // Apenas para este jogador!
	
	if (@kills >= 100) {
		// Só vai dar true para quem matou 100 sozinho!
	}
	end;

// ✅ CERTO:
OnMonsterKilled:
	.@kills = getinstancevar("kills");
	.@kills++;
	setinstancevar("kills", .@kills);
	
	if (.@kills >= 100) {
		// Total da party! ✅
	}
	end;
```

### Armadilha 3: Race Condition

```javascript
// ⚠️ PROBLEMA:
// 2 jogadores matam monstro ao mesmo tempo

// Jogador A:
.@kills = getinstancevar("kills");  // Lê: 50
.@kills++;                          // 51
setinstancevar("kills", .@kills);   // Salva 51

// Jogador B (ao mesmo tempo):
.@kills = getinstancevar("kills");  // Lê: 50 (ainda!)
.@kills++;                          // 51
setinstancevar("kills", .@kills);   // Salva 51

// Resultado: Perdeu 1 kill! (deveria ser 52)
```

**Solução:** rAthena já trata isso internamente na maioria dos casos, mas evite operações complexas.

### Armadilha 4: Não Limpar ao Sair

```javascript
// ❌ ERRADO:
// Instância destruída
// Variáveis são automaticamente limpas
// Mas se criar NOVA instância e não inicializar...

OnInstanceInit:
	// Assumir que "kills" existe...
	.@kills = getinstancevar("kills");
	// Pode estar com lixo de instância anterior!

// ✅ CERTO:
OnInstanceInit:
	// SEMPRE inicializar no início
	setinstancevar("kills", 0);
	setinstancevar("phase", 1);
	setinstancevar("start_time", gettimetick(2));
	
	// Agora sim!
	end;
```

---

## 📊 Tabela de Comparação

| Aspecto | Variável Local (.@) | Var Temporária (@) | Var Permanente (#) | Instance Var |
|---------|---------------------|--------------------|--------------------|--------------|
| **Escopo** | Apenas script atual | Jogador (sessão) | Jogador (permanente) | Instância inteira |
| **Duração** | Até script acabar | Até deslogar | Para sempre | Até destruir instância |
| **Compartilhado** | Não | Não | Não | SIM (todos na instância) |
| **Persistência** | Não | Não | Sim (banco de dados) | Não (memória) |
| **Performance** | Muito rápida | Rápida | Lenta (I/O) | Rápida |
| **Uso Típico** | Cálculos | Dados temporários | Progressão | Progresso compartilhado |

---

## 🎯 Exercício Prático

Crie um sistema de **Boss Phases** usando variáveis de instância:

**Requisitos:**
1. Boss tem 3 fases (HP: 100%, 75%, 50%, 25%)
2. Em cada fase, ele invoca minions diferentes
3. Party precisa matar todos os minions para continuar
4. Salvar fase atual em variável de instância
5. Se party morrer, pode retomar da mesma fase

**Comandos úteis:**
- `setinstancevar("boss_phase", fase)`
- `getinstancevar("boss_phase")`
- `getmobhp()`
- `monster()` com event label

---

## 📚 Resumo da Aula

Você aprendeu:

✅ O que são variáveis de instância  
✅ setinstancevar() e getinstancevar()  
✅ Diferenças entre tipos de variáveis  
✅ Escopo e persistência  
✅ Casos de uso práticos (contador, fases, checkpoint, timer, puzzles)  
✅ Armadilhas comuns e como evitar  
✅ Quando usar cada tipo de variável  

---

## 🔜 Próxima Aula

Na próxima aula: **Timers e Limitações** - controlar tempo e cooldowns!

---

**[→ Próxima Aula: Timers e Limitações](aula-06-timers-limitacoes.md)**

[← Aula Anterior](aula-04-solo-instances.md) | [Voltar ao Módulo](README.md)

