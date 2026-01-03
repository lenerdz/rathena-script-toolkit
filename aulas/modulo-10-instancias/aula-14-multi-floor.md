# Aula 14: Multi-Floor Dungeons (Dungeons com Múltiplos Andares)

## 🎯 Objetivo da Aula

Criar dungeons complexas com múltiplos andares, progressão vertical, warps entre floors e save entre andares.

**Duração estimada:** 2 horas  
**Nível:** Avançado

---

## 📖 O Que São Multi-Floor Dungeons?

**Multi-Floor Dungeon** = Dungeon com vários andares conectados, cada um com desafios únicos.

### Estrutura Típica:

```
Entrada
  ↓
Andar 1 (Fácil)
  ↓
Andar 2 (Médio)
  ↓
Andar 3 (Difícil)
  ↓
...
  ↓
Andar 10 (Boss Final)
```

---

## 💡 Tipos de Progressão

### 1. **Linear**
```
F1 → F2 → F3 → F4 → Boss
(sempre a mesma ordem)
```

### 2. **Ramificada**
```
     ┌─ F2a ─┐
F1 ──┤       ├─ F4
     └─ F2b ─┘
(escolhas diferentes)
```

### 3. **Torre**
```
F100
 ...
F50
 ...
F10
 ...
F1
(subir verticalmente)
```

### 4. **Hub Central**
```
    F2  F3  F4
     \  |  /
       F1 (Hub)
     /  |  \
    F5  F6  F7
(vários caminhos)
```

---

## 🎨 Sistema Básico de Multi-Floor

```javascript
//═══════════════════════════════════════════════════════════
// MULTI-FLOOR DUNGEON - 10 ANDARES
//═══════════════════════════════════════════════════════════

1@tower,1,1,0	script	FloorController	FAKE_NPC,{
end;

OnInstanceInit:
	.@map$ = instance_mapname("1@tower");
	
	// Inicializar
	setinstancevar("current_floor", 1);
	setinstancevar("total_floors", 10);
	
	mapannounce .@map$, "=== TORRE DE 10 ANDARES ===", bc_map | bc_blue;
	sleep 2000;
	mapannounce .@map$, "Derrote todos os monstros para avançar!", bc_map | bc_blue;
	
	sleep 3000;
	
	// Iniciar Andar 1
	donpcevent instance_npcname("FloorController") + "::OnFloor1";
	
	end;

// ────────────────────────────────────
// ANDAR 1
// ────────────────────────────────────

OnFloor1:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "╔═══════════════════╗", bc_map | bc_yellow;
	mapannounce .@map$, "║   ANDAR 1/10      ║", bc_map | bc_yellow;
	mapannounce .@map$, "╚═══════════════════╝", bc_map | bc_yellow;
	
	// Spawnar monstros do andar 1
	monster .@map$, 0, 0, "Poring", 1002, 10,
	        instance_npcname("FloorController") + "::OnFloor1Clear";
	
	.floor1_count = 10;
	end;

OnFloor1Clear:
	.floor1_count--;
	if (.floor1_count > 0) end;
	
	// Andar 1 completo!
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "ANDAR 1 COMPLETO!", bc_map | bc_green;
	
	// Atualizar andar atual
	setinstancevar("current_floor", 2);
	
	// Abrir portal para próximo andar
	enablenpc instance_npcname("Portal_Floor2");
	
	mapannounce .@map$, "Portal para Andar 2 aberto!", bc_map | bc_cyan;
	
	end;

// ────────────────────────────────────
// ANDAR 2
// ────────────────────────────────────

OnFloor2:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "╔═══════════════════╗", bc_map | bc_yellow;
	mapannounce .@map$, "║   ANDAR 2/10      ║", bc_map | bc_yellow;
	mapannounce .@map$, "╚═══════════════════╝", bc_map | bc_yellow;
	
	monster .@map$, 0, 0, "Drops", 1113, 15,
	        instance_npcname("FloorController") + "::OnFloor2Clear";
	
	.floor2_count = 15;
	end;

OnFloor2Clear:
	.floor2_count--;
	if (.floor2_count > 0) end;
	
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "ANDAR 2 COMPLETO!", bc_map | bc_green;
	
	setinstancevar("current_floor", 3);
	enablenpc instance_npcname("Portal_Floor3");
	
	mapannounce .@map$, "Portal para Andar 3 aberto!", bc_map | bc_cyan;
	
	end;

// ... Andares 3-9 seguem o mesmo padrão ...

// ────────────────────────────────────
// ANDAR 10 (FINAL)
// ────────────────────────────────────

OnFloor10:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "════════════════════════", bc_map | bc_red;
	mapannounce .@map$, "   ANDAR 10 - FINAL!    ", bc_map | bc_red;
	mapannounce .@map$, "════════════════════════", bc_map | bc_red;
	
	sleep 3000;
	
	// Boss final
	monster .@map$, 100, 100, "Tower Lord", 1039, 1,
	        instance_npcname("FloorController") + "::OnBossFinal";
	
	end;

OnBossFinal:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "════════════════════════", bc_map | bc_blue;
	mapannounce .@map$, "  TORRE COMPLETA!       ", bc_map | bc_blue;
	mapannounce .@map$, "════════════════════════", bc_map | bc_blue;
	
	// Dar recompensas
	getexp 1000000, 500000;
	getitem 512, 1000;
	
	// Fechar
	sleep 30000;
	mapwarp .@map$, "SavePoint", 0, 0;
	sleep 2000;
	instance_destroy(instance_id());
	
	end;
}

// ═══════════════════════════════════════
// PORTAIS ENTRE ANDARES
// ═══════════════════════════════════════

1@tower,50,50,0	script	Portal_Floor2	WARPNPC,2,2,{
end;

OnTouch:
	// Teleportar para área do andar 2
	warp instance_mapname("1@tower"), 100, 100;
	
	// Iniciar andar 2
	donpcevent instance_npcname("FloorController") + "::OnFloor2";
	
	// Desabilitar este portal
	disablenpc instance_npcname("Portal_Floor2");
	
	end;

OnInstanceInit:
	// Desabilitar no início
	disablenpc instance_npcname("Portal_Floor2");
	end;
}

1@tower,60,60,0	duplicate(Portal_Floor2)	Portal_Floor3	WARPNPC,2,2
// ... Outros portais duplicados ...
```

---

## 🔥 Sistema Avançado com Save Entre Floors

```javascript
//═══════════════════════════════════════════════════════════
// TORRE COM SAVE ENTRE ANDARES
//═══════════════════════════════════════════════════════════

1@tower,1,1,0	script	SaveFloorController	FAKE_NPC,{
end;

OnInstanceInit:
	.@map$ = instance_mapname("1@tower");
	
	// Verificar se jogador tem save
	.@saved_floor = #tower_saved_floor;
	
	if (.@saved_floor > 0) {
		// Tem save! Perguntar se quer continuar
		mapannounce .@map$, "Save detectado! Andar " + .@saved_floor, bc_map | bc_blue;
		
		// Teleportar para andar salvo
		// (Implementar NPC de escolha)
		
		setinstancevar("current_floor", .@saved_floor);
		donpcevent instance_npcname("SaveFloorController") + "::OnFloor" + .@saved_floor;
	}
	else {
		// Sem save, começar do andar 1
		setinstancevar("current_floor", 1);
		donpcevent instance_npcname("SaveFloorController") + "::OnFloor1";
	}
	
	end;

// ────────────────────────────────────
// ANDAR COM AUTO-SAVE
// ────────────────────────────────────

OnFloor5:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "╔═══════════════════╗", bc_map | bc_cyan;
	mapannounce .@map$, "║  ANDAR 5 - SAVE!  ║", bc_map | bc_cyan;
	mapannounce .@map$, "╚═══════════════════╝", bc_map | bc_cyan;
	
	// AUTO-SAVE
	#tower_saved_floor = 5;
	
	sleep 2000;
	mapannounce .@map$, "Progresso salvo automaticamente!", bc_map | bc_green;
	
	// Continuar normalmente
	monster .@map$, 0, 0, "Floor 5 Monster", 1031, 20,
	        instance_npcname("SaveFloorController") + "::OnFloor5Clear";
	
	.floor5_count = 20;
	end;

OnFloor5Clear:
	.floor5_count--;
	if (.floor5_count > 0) end;
	
	// Limpar (opcional: pode manter save até completar tudo)
	// #tower_saved_floor = 0;
	
	// Próximo andar...
	end;
}

// ═══════════════════════════════════════
// NPC DE CHECKPOINT
// ═══════════════════════════════════════

1@tower,50,100,4	script	Floor Checkpoint	4_F_TELEPORTER	{
	mes "[Checkpoint]";
	mes "Andar atual: " + getinstancevar("current_floor");
	mes " ";
	mes "Seu save: Andar " + #tower_saved_floor;
	next;
	
	mes "[Checkpoint]";
	mes "Deseja:";
	next;
	
	switch (select("Salvar aqui:Voltar ao início:Sair")) {
		case 1:
			// Salvar
			#tower_saved_floor = getinstancevar("current_floor");
			mes "Salvo no andar " + #tower_saved_floor + "!";
			close;
			
		case 2:
			// Voltar ao andar 1
			mes "Voltando...";
			close2;
			warp instance_mapname("1@tower"), 50, 50;
			donpcevent instance_npcname("SaveFloorController") + "::OnFloor1";
			end;
			
		case 3:
			// Sair
			mes "Saindo... Progresso salvo!";
			close2;
			warp "SavePoint", 0, 0;
			end;
	}
}
```

---

## 🏗️ Sistema de Progressão Não-Linear

```javascript
//═══════════════════════════════════════════════════════════
// DUNGEON COM ESCOLHAS
//═══════════════════════════════════════════════════════════

1@tower,50,50,4	script	Path Choice	4_M_ORIENT01	{
	mes "[Guardião]";
	mes "Você completou o Andar 1!";
	mes " ";
	mes "Agora escolha seu caminho:";
	next;
	
	mes "[Guardião]";
	mes "^FF0000Caminho da Força^000000";
	mes "  - Muitos monstros";
	mes "  - Recompensa: Equipamentos";
	mes " ";
	mes "^0000FFCaminho da Sabedoria^000000";
	mes "  - Puzzles e desafios";
	mes "  - Recompensa: EXP";
	mes " ";
	mes "^00FF00Caminho do Equilíbrio^000000";
	mes "  - Balanceado";
	mes "  - Recompensa: Mista";
	next;
	
	.@choice = select("Caminho da Força:Caminho da Sabedoria:Caminho do Equilíbrio");
	
	// Salvar escolha
	setinstancevar("path_chosen", .@choice);
	
	mes "[Guardião]";
	
	switch (.@choice) {
		case 1:
			mes "Caminho da Força escolhido!";
			mes "Prepare-se para batalha!";
			close2;
			warp instance_mapname("1@tower"), 100, 100;  // Área de combate
			donpcevent instance_npcname("FloorController") + "::OnPathStrength";
			break;
			
		case 2:
			mes "Caminho da Sabedoria escolhido!";
			mes "Use sua inteligência!";
			close2;
			warp instance_mapname("1@tower"), 150, 100;  // Área de puzzles
			donpcevent instance_npcname("FloorController") + "::OnPathWisdom";
			break;
			
		case 3:
			mes "Caminho do Equilíbrio escolhido!";
			mes "Boa sorte!";
			close2;
			warp instance_mapname("1@tower"), 200, 100;  // Área mista
			donpcevent instance_npcname("FloorController") + "::OnPathBalance";
			break;
	}
	
	end;
}
```

---

## 🗺️ Layout de Mapas por Andar

```javascript
//═══════════════════════════════════════════════════════════
// CADA ANDAR EM UMA COORDENADA DIFERENTE DO MESMO MAPA
//═══════════════════════════════════════════════════════════

// Andar 1: Coordenadas (50, 50)
// Andar 2: Coordenadas (150, 50)
// Andar 3: Coordenadas (50, 150)
// Andar 4: Coordenadas (150, 150)
// etc...

1@tower,1,1,0	script	LayoutController	FAKE_NPC,{
end;

// Teleportar para área específica do andar
function	TeleportToFloor	{
	.@floor = getarg(0);
	.@map$ = instance_mapname("1@tower");
	
	switch (.@floor) {
		case 1:
			warp .@map$, 50, 50;
			break;
		case 2:
			warp .@map$, 150, 50;
			break;
		case 3:
			warp .@map$, 50, 150;
			break;
		case 4:
			warp .@map$, 150, 150;
			break;
		case 5:
			warp .@map$, 250, 50;
			break;
		// ... etc
	}
}

OnFloorComplete:
	// Ao completar andar, teleportar para próximo
	.@current = getinstancevar("current_floor");
	.@next = .@current + 1;
	
	setinstancevar("current_floor", .@next);
	
	// Teleportar todos
	.@map$ = instance_mapname("1@tower");
	.@count = getmapusers(.@map$);
	
	for (.@i = 0; .@i < .@count; .@i++) {
		// Teleportar cada jogador
		if (attachrid(getcharid(3, strcharinfo(0)))) {
			callfunc("TeleportToFloor", .@next);
		}
	}
	
	// Iniciar próximo andar
	donpcevent instance_npcname("LayoutController") + "::OnFloor" + .@next;
	
	end;
}
```

---

## 📊 Diagrama de Progressão

```
ENTRADA
   ↓
┌─────────┐
│ Andar 1 │ (Tutorial)
└────┬────┘
     ↓
┌─────────┐
│ Andar 2 │ (Fácil)
└────┬────┘
     ↓
┌─────────┐
│ Andar 3 │ (Checkpoint - SAVE)
└────┬────┘
     ├─────────┐
     ↓         ↓
┌─────────┐ ┌─────────┐
│ 4a Force│ │4b Wisdom│ (Escolha)
└────┬────┘ └────┬────┘
     └──────┬────┘
            ↓
       ┌─────────┐
       │ Andar 5 │ (Reunião)
       └────┬────┘
            ↓
       ┌─────────┐
       │Andar 6-9│ (Progressão)
       └────┬────┘
            ↓
       ┌─────────┐
       │Andar 10 │ (BOSS FINAL)
       └─────────┘
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ Multi-floor dungeons básicas  
✅ Progressão linear andar a andar  
✅ Portais entre andares  
✅ Sistema de save entre floors  
✅ Checkpoints em andares específicos  
✅ Progressão não-linear (escolhas)  
✅ Layout de mapa por coordenadas  
✅ Auto-save em checkpoints  

---

## 🔜 Próxima Aula

Na próxima aula: **PROJETO: Solo Dungeon Completa** - primeiro projeto prático!

---

**[→ Próxima Aula: PROJETO Solo Dungeon](aula-15-projeto-solo-dungeon.md)**

[← Aula Anterior](aula-13-difficulty-scaling.md) | [Voltar ao Módulo](README.md)

