# Aula 07: Instance NPCs e Mapas

## 🎯 Objetivo da Aula

Entender como NPCs funcionam dentro de instâncias, como referenciar corretamente e gerenciar comunicação entre NPCs instanciados.

**Duração estimada:** 1 hora e 30 minutos  
**Nível:** Intermediário-Avançado

---

## 📖 O Problema: NPCs em Instâncias

### Situação Normal (Mapa Compartilhado):

```
Mapa: prontera

NPC: "VendedorNPC"
    ↓
1 único NPC
    ↓
Todos os jogadores interagem com o MESMO
```

### Situação com Instâncias:

```
Instância #1234: prontera#1234
    NPC: "VendedorNPC#1234" (cópia)
    
Instância #5678: prontera#5678
    NPC: "VendedorNPC#5678" (outra cópia)
    
Cada instância tem sua PRÓPRIA CÓPIA do NPC!
```

**Problema:** Como chamar o NPC correto?

---

## 💡 Comandos Essenciais

### 1. `instance_npcname()`

**Pega o nome do NPC dentro da instância atual**

```javascript
instance_npcname("NomeDoBASE");
```

**O que faz:**
- Pega o nome base do NPC
- Adiciona sufixo da instância (#123)
- Retorna nome completo instanciado

**Exemplo:**

```javascript
// Você quer chamar "Controller"
// Mas na instância é "Controller#1234"

// ❌ ERRADO:
donpcevent "Controller::OnStart";  // Não acha!

// ✅ CERTO:
.@npc$ = instance_npcname("Controller");
donpcevent .@npc$ + "::OnStart";  // Acha! "Controller#1234::OnStart"
```

### 2. `instance_mapname()`

**Pega o nome do mapa instanciado**

```javascript
instance_mapname("MapaBASE");
```

**O que faz:**
- Pega nome base do mapa
- Adiciona sufixo da instância
- Retorna nome completo instanciado

**Exemplo:**

```javascript
// Mapa base: "1@tower"
// Instanciado: "1@tower#1234"

// ❌ ERRADO:
mapannounce "1@tower", "Olá!", bc_map;  // Vai para mapa errado!

// ✅ CERTO:
.@map$ = instance_mapname("1@tower");
mapannounce .@map$, "Olá!", bc_map;  // "1@tower#1234"
```

---

## 🎨 Estrutura Típica de NPCs em Instâncias

### Padrão Recomendado:

```javascript
//═══════════════════════════════════════════════════════════
// NPC FORA DA INSTÂNCIA (NPC de Entrada)
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Dungeon Entrance	4_M_KNIGHT_SILVER	{
	// Este NPC NÃO está instanciado
	// Ele CRIA instâncias
	
	mes "[Entrance]";
	mes "Deseja criar uma dungeon?";
	next;
	
	// Criar instância
	.@id = instance_create("My Dungeon", 0);
	instance_attachmap("1@tower", .@id);
	
	// Entrar
	instance_enter("1@tower");
	end;
}

//═══════════════════════════════════════════════════════════
// NPCs DENTRO DA INSTÂNCIA (Controlers, Guards, etc)
//═══════════════════════════════════════════════════════════

// ────────────────────────────────────
// NPC INVISÍVEL (Controlador)
// ────────────────────────────────────

1@tower,1,1,0	script	DungeonController	FAKE_NPC,{
	// NPC oculto que gerencia a dungeon
	// FAKE_NPC = sprite -1 (invisível)
	
end;

OnInstanceInit:
	// Executado quando instância é criada
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "Bem-vindo à dungeon!", bc_map;
	
	// Spawnar monstros
	monster .@map$, 0, 0, "Poring", 1002, 10,
	        instance_npcname("DungeonController") + "::OnMonsterKilled";
	
	.monster_count = 10;
	end;

OnMonsterKilled:
	.monster_count--;
	
	if (.monster_count <= 0) {
		// Todos mortos!
		.@map$ = instance_mapname("1@tower");
		mapannounce .@map$, "Todos os monstros derrotados!", bc_map;
		
		// Spawnar boss
		donpcevent instance_npcname("DungeonController") + "::OnSpawnBoss";
	}
	end;

OnSpawnBoss:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "Boss apareceu!", bc_map;
	
	monster .@map$, 100, 100, "Boss", 1046, 1,
	        instance_npcname("DungeonController") + "::OnBossKilled";
	end;

OnBossKilled:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "Boss derrotado! Parabéns!", bc_map;
	
	// Dar recompensa
	// (código de recompensa)
	
	// Fechar em 30 segundos
	sleep 30000;
	mapwarp .@map$, "SavePoint", 0, 0;
	sleep 2000;
	instance_destroy(instance_id());
	end;
}

// ────────────────────────────────────
// NPC VISÍVEL (Guarda, Vendedor, etc)
// ────────────────────────────────────

1@tower,50,50,4	script	Tower Guard	4_M_ROGUE	{
	// NPC visível dentro da dungeon
	
	mes "[Guard]";
	mes "Esta é sua dungeon privada!";
	mes " ";
	mes "Apenas você (ou seu grupo) está aqui.";
	next;
	
	mes "[Guard]";
	mes "O que deseja?";
	next;
	
	switch (select("Curar HP/SP:Ver Progresso:Sair:Cancelar")) {
		case 1:
			percentheal 100, 100;
			mes "Recuperado!";
			close;
			
		case 2:
			.@kills = getinstancevar("monster_kills");
			mes "Monstros mortos: " + .@kills;
			close;
			
		case 3:
			mes "Saindo...";
			close2;
			warp "SavePoint", 0, 0;
			end;
			
		case 4:
			close;
	}
}

// ────────────────────────────────────
// NPC DE PORTAL/SAÍDA
// ────────────────────────────────────

1@tower,100,100,0	script	Exit Portal	WARPNPC,2,2,{
	// Portal para sair da instância
	
	mes "[Portal]";
	mes "Deseja sair da dungeon?";
	next;
	
	if (select("Sim:Não") == 1) {
		warp "SavePoint", 0, 0;
	}
	close;
}
```

---

## 🔍 Comunicação Entre NPCs Instanciados

### Cenário: NPC A precisa falar com NPC B

```javascript
//═══════════════════════════════════════════════════════════
// EXEMPLO: SISTEMA DE SWITCHES
//═══════════════════════════════════════════════════════════

// ────────────────────────────────────
// SWITCH 1
// ────────────────────────────────────

1@tower,50,50,4	script	Switch1	CLEAR_NPC,{
	mes "Você ativou o Switch 1!";
	close2;
	
	// Avisar o controlador
	donpcevent instance_npcname("SwitchController") + "::OnSwitch1";
	end;
}

// ────────────────────────────────────
// SWITCH 2
// ────────────────────────────────────

1@tower,60,60,4	script	Switch2	CLEAR_NPC,{
	mes "Você ativou o Switch 2!";
	close2;
	
	// Avisar o controlador
	donpcevent instance_npcname("SwitchController") + "::OnSwitch2";
	end;
}

// ────────────────────────────────────
// SWITCH 3
// ────────────────────────────────────

1@tower,70,70,4	script	Switch3	CLEAR_NPC,{
	mes "Você ativou o Switch 3!";
	close2;
	
	// Avisar o controlador
	donpcevent instance_npcname("SwitchController") + "::OnSwitch3";
	end;
}

// ────────────────────────────────────
// CONTROLADOR (Gerencia os switches)
// ────────────────────────────────────

1@tower,1,1,0	script	SwitchController	FAKE_NPC,{
end;

OnInstanceInit:
	// Inicializar contador
	setinstancevar("switches_activated", 0);
	end;

OnSwitch1:
	// Switch 1 ativado!
	.@count = getinstancevar("switches_activated");
	.@count++;
	setinstancevar("switches_activated", .@count);
	
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "Switch 1 ativado! (" + .@count + "/3)", bc_map;
	
	// Verificar se todos foram ativados
	if (.@count >= 3) {
		donpcevent instance_npcname("SwitchController") + "::OnAllActivated";
	}
	end;

OnSwitch2:
	// Switch 2 ativado!
	.@count = getinstancevar("switches_activated");
	.@count++;
	setinstancevar("switches_activated", .@count);
	
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "Switch 2 ativado! (" + .@count + "/3)", bc_map;
	
	if (.@count >= 3) {
		donpcevent instance_npcname("SwitchController") + "::OnAllActivated";
	}
	end;

OnSwitch3:
	// Switch 3 ativado!
	.@count = getinstancevar("switches_activated");
	.@count++;
	setinstancevar("switches_activated", .@count);
	
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "Switch 3 ativado! (" + .@count + "/3)", bc_map;
	
	if (.@count >= 3) {
		donpcevent instance_npcname("SwitchController") + "::OnAllActivated";
	}
	end;

OnAllActivated:
	// TODOS OS SWITCHES ATIVADOS!
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "=== TODOS OS SWITCHES ATIVADOS! ===", bc_map | bc_blue;
	sleep 2000;
	mapannounce .@map$, "A porta secreta foi desbloqueada!", bc_map | bc_blue;
	
	// Abrir porta (remover warp bloqueado, etc)
	donpcevent instance_npcname("SecretDoor") + "::OnUnlock";
	
	end;
}

// ────────────────────────────────────
// PORTA SECRETA
// ────────────────────────────────────

1@tower,80,80,4	script	SecretDoor	HIDDEN_NPC,{
	// Porta bloqueada inicialmente
	
	if (getinstancevar("switches_activated") < 3) {
		mes "[Porta Trancada]";
		mes "Você precisa ativar todos os switches!";
		close;
	}
	
	// Porta desbloqueada!
	mes "[Porta]";
	mes "A porta está aberta!";
	mes "Deseja entrar?";
	next;
	
	if (select("Sim:Não") == 1) {
		warp instance_mapname("1@tower"), 150, 150;
	}
	close;

OnUnlock:
	// Porta foi desbloqueada!
	// Mudar sprite ou efeito visual
	npctalk "A porta foi desbloqueada!";
	end;
}
```

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Não usar instance_npcname()

```javascript
// ❌ ERRADO:
OnMonsterKilled:
	donpcevent "Controller::OnBossSpawn";
	// Vai chamar o NPC do mapa ORIGINAL, não da instância!
	end;

// ✅ CERTO:
OnMonsterKilled:
	donpcevent instance_npcname("Controller") + "::OnBossSpawn";
	// Chama o NPC da instância correta!
	end;
```

### Erro 2: Não usar instance_mapname()

```javascript
// ❌ ERRADO:
OnBossKilled:
	mapannounce "1@tower", "Boss morreu!", bc_map;
	// Vai para o mapa original, não a instância!
	end;

// ✅ CERTO:
OnBossKilled:
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "Boss morreu!", bc_map;
	// Vai para a instância correta!
	end;
```

### Erro 3: Usar variáveis NPC ao invés de Instance Vars

```javascript
// ❌ PROBLEMÁTICO:
OnMonsterKilled:
	.kills++;  // Variável do NPC
	// PROBLEMA: Cada instância tem SEU PRÓPRIO NPC
	// Mas a variável .kills é compartilhada entre TODAS!
	end;

// ✅ CERTO:
OnMonsterKilled:
	.@kills = getinstancevar("kills");
	.@kills++;
	setinstancevar("kills", .@kills);
	// Variável isolada POR INSTÂNCIA!
	end;
```

### Erro 4: Esquecer de pegar instance_id()

```javascript
// ❌ ERRADO (em algumas situações):
OnSomeEvent:
	// Se este evento foi chamado de FORA da instância...
	.@map$ = instance_mapname("1@tower");
	// Vai falhar! Não sabe qual instância usar!
	end;

// ✅ CERTO:
OnSomeEvent:
	// Garantir que estamos no contexto da instância
	.@instance = instance_id();
	
	if (.@instance <= 0) {
		// Não estamos em instância!
		end;
	}
	
	.@map$ = instance_mapname("1@tower");
	// Agora funciona!
	end;
```

---

## 📊 Tipos de NPCs em Instâncias

| Tipo | Sprite | Localização | Função | Exemplo |
|------|--------|-------------|--------|---------|
| **Controller** | FAKE_NPC | (1,1) oculto | Gerenciar lógica | Spawn monstros, eventos |
| **Guard/Helper** | Visível | Entrada/Centro | Ajudar jogador | Curar, informações |
| **Quest NPC** | Visível | Objetivos | Dar/Completar quests | Resgatar NPC |
| **Portal** | WARPNPC | Saída | Teleporte | Sair da dungeon |
| **Switch/Button** | CLEAR_NPC | Puzzles | Ativar mecânicas | Abrir portas |
| **Boss** | N/A (monster) | Arena | Combate | Boss fight |

---

## 🎯 Exemplo Completo: Dungeon com NPCs

```javascript
//═══════════════════════════════════════════════════════════
// DUNGEON COMPLETA COM MÚLTIPLOS NPCs
//═══════════════════════════════════════════════════════════

// NPC de entrada (fora)
prontera,155,155,4	script	Complete Dungeon	4_M_BARBER	{
	// ... código de criar instância ...
	.@id = instance_create("Complete Dungeon", 0);
	instance_attachmap("1@tower", .@id);
	instance_enter("1@tower");
	end;
}

// ═══════════════════════════════════════
// DENTRO DA INSTÂNCIA
// ═══════════════════════════════════════

// Controlador Principal
1@tower,1,1,0	script	MainController#comp	FAKE_NPC,{
end;

OnInstanceInit:
	.@map$ = instance_mapname("1@tower");
	
	// Fase 1: Limpar área de monstros
	mapannounce .@map$, "Fase 1: Elimine todos os monstros!", bc_map;
	
	monster .@map$, 0, 0, "Monstro", 1002, 20,
	        instance_npcname("MainController#comp") + "::OnPhase1Clear";
	
	.phase1_count = 20;
	end;

OnPhase1Clear:
	.phase1_count--;
	if (.phase1_count > 0) end;
	
	// Fase 1 completa!
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "Fase 1 completa! Fale com o Guard!", bc_map;
	
	// Habilitar Guard
	enablenpc instance_npcname("PhaseGuard#comp");
	end;

OnPhase2Start:
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "Fase 2: Ative os 3 switches!", bc_map;
	
	// Habilitar switches
	enablenpc instance_npcname("Switch1#comp");
	enablenpc instance_npcname("Switch2#comp");
	enablenpc instance_npcname("Switch3#comp");
	end;

OnPhase2Complete:
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "Fase 2 completa! Boss aparecerá!", bc_map;
	
	sleep 5000;
	
	// Spawnar boss
	monster .@map$, 100, 100, "Final Boss", 1046, 1,
	        instance_npcname("MainController#comp") + "::OnBossKilled";
	end;

OnBossKilled:
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "Boss derrotado! Parabéns!", bc_map;
	
	// Dar recompensa e fechar...
	sleep 30000;
	mapwarp .@map$, "SavePoint", 0, 0;
	sleep 2000;
	instance_destroy(instance_id());
	end;
}

// Guard (desabilitado inicialmente)
1@tower,50,50,4	script	PhaseGuard#comp	4_M_KNIGHT_SILVER	{
	mes "[Guard]";
	mes "Parabéns por completar a Fase 1!";
	mes " ";
	mes "Pronto para a Fase 2?";
	next;
	
	if (select("Sim!:Ainda não") == 1) {
		mes "Boa sorte!";
		close2;
		
		// Iniciar Fase 2
		donpcevent instance_npcname("MainController#comp") + "::OnPhase2Start";
		
		// Desabilitar este NPC
		disablenpc instance_npcname("PhaseGuard#comp");
		end;
	}
	close;

OnInstanceInit:
	// Desabilitar no início
	disablenpc instance_npcname("PhaseGuard#comp");
	end;
}

// Switches (desabilitados inicialmente)
1@tower,60,60,4	script	Switch1#comp	CLEAR_NPC,{
	mes "Switch 1 ativado!";
	close2;
	
	setinstancevar("switch1", 1);
	disablenpc instance_npcname("Switch1#comp");
	
	// Verificar se todos foram ativados
	if (getinstancevar("switch1") && getinstancevar("switch2") && getinstancevar("switch3")) {
		donpcevent instance_npcname("MainController#comp") + "::OnPhase2Complete";
	}
	end;

OnInstanceInit:
	disablenpc instance_npcname("Switch1#comp");
	end;
}

1@tower,70,70,4	duplicate(Switch1#comp)	Switch2#comp	CLEAR_NPC
1@tower,80,80,4	duplicate(Switch1#comp)	Switch3#comp	CLEAR_NPC
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ Como NPCs funcionam em instâncias (cópias)  
✅ instance_npcname() para referenciar NPCs  
✅ instance_mapname() para referenciar mapas  
✅ Comunicação entre NPCs instanciados  
✅ Tipos de NPCs (Controller, Guard, Portal, Switch)  
✅ Erros comuns e como evitar  
✅ Padrões de estrutura de NPCs  
✅ Sistema completo com múltiplos NPCs  

---

## 🔜 Próxima Aula

Na próxima aula: **Checkpoints e Progresso** - salvar progresso avançado!

---

**[→ Próxima Aula: Checkpoints e Progresso](aula-08-checkpoints.md)**

[← Aula Anterior](aula-06-timers-limitacoes.md) | [Voltar ao Módulo](README.md)

