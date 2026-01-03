# Aula 08: Sistema de Checkpoints e Progresso

## 🎯 Objetivo da Aula

Criar sistemas avançados de checkpoint que permitem salvar progresso, retomar de onde parou e gerenciar múltiplos pontos de save.

**Duração estimada:** 2 horas  
**Nível:** Avançado

---

## 📖 Por Que Checkpoints São Importantes?

### Sem Checkpoints:

```
Jogador entra na dungeon
    ↓
Joga por 45 minutos
    ↓
Chega no andar 8/10
    ↓
Precisa sair (vida real)
    ↓
Perde TODO o progresso ❌
    ↓
Frustração!
```

### Com Checkpoints:

```
Jogador entra na dungeon
    ↓
Joga por 45 minutos
    ↓
Chega no andar 8/10
    ↓
Checkpoint automático salva
    ↓
Pode sair com segurança ✅
    ↓
Retorna: começa do andar 8!
```

---

## 💡 Tipos de Checkpoint

### 1. **Checkpoint Automático**

Salvamento automático em pontos-chave:
- Completar fase
- Derrotar boss
- Alcançar novo andar

### 2. **Checkpoint Manual**

Jogador precisa interagir:
- Falar com NPC
- Ativar cristal de save
- Usar item específico

### 3. **Checkpoint Temporário**

Salva apenas até sair:
- Progresso na sessão atual
- Reseta ao completar
- Útil para dungeons longas

### 4. **Checkpoint Permanente**

Salva no personagem:
- Progresso entre dias
- Desbloqueios permanentes
- Progresso de campanha

---

## 🎨 Sistema Básico de Checkpoint

```javascript
//═══════════════════════════════════════════════════════════
// CHECKPOINT SYSTEM - BÁSICO
//═══════════════════════════════════════════════════════════

1@tower,1,1,0	script	CheckpointSystem#basic	FAKE_NPC,{
end;

OnInstanceInit:
	// Verificar se jogador tinha checkpoint salvo
	.@checkpoint = #dungeon_checkpoint;
	
	if (.@checkpoint > 0) {
		// Tem checkpoint! Restaurar
		.@map$ = instance_mapname("1@tower");
		
		mapannounce .@map$, "Progresso restaurado! Checkpoint: " + .@checkpoint, bc_map | bc_blue;
		
		// Teleportar para checkpoint
		switch (.@checkpoint) {
			case 1:
				// Checkpoint 1: Andar 3
				warp .@map$, 50, 50;
				setinstancevar("current_floor", 3);
				break;
				
			case 2:
				// Checkpoint 2: Andar 6
				warp .@map$, 100, 100;
				setinstancevar("current_floor", 6);
				break;
				
			case 3:
				// Checkpoint 3: Andar 9
				warp .@map$, 150, 150;
				setinstancevar("current_floor", 9);
				break;
		}
		
		// Restaurar progresso
		donpcevent instance_npcname("CheckpointSystem#basic") + "::OnRestore" + .@checkpoint;
	}
	else {
		// Sem checkpoint, começar do zero
		.@map$ = instance_mapname("1@tower");
		mapannounce .@map$, "Nova dungeon! Começando do andar 1...", bc_map | bc_blue;
		
		setinstancevar("current_floor", 1);
		donpcevent instance_npcname("CheckpointSystem#basic") + "::OnFloor1";
	}
	
	end;

// ────────────────────────────────────
// ANDAR 1-3 (Até Checkpoint 1)
// ────────────────────────────────────

OnFloor1:
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "=== ANDAR 1 ===", bc_map;
	
	// Spawnar monstros...
	monster .@map$, 0, 0, "Monstro 1", 1002, 10,
	        instance_npcname("CheckpointSystem#basic") + "::OnFloor1Clear";
	
	.floor1_count = 10;
	end;

OnFloor1Clear:
	.floor1_count--;
	if (.floor1_count > 0) end;
	
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "Andar 1 completo! Próximo...", bc_map;
	
	setinstancevar("current_floor", 2);
	
	sleep 5000;
	donpcevent instance_npcname("CheckpointSystem#basic") + "::OnFloor2";
	end;

OnFloor2:
	// Similar ao Floor1...
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "=== ANDAR 2 ===", bc_map;
	
	monster .@map$, 0, 0, "Monstro 2", 1113, 10,
	        instance_npcname("CheckpointSystem#basic") + "::OnFloor2Clear";
	
	.floor2_count = 10;
	end;

OnFloor2Clear:
	.floor2_count--;
	if (.floor2_count > 0) end;
	
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "Andar 2 completo! Próximo...", bc_map;
	
	setinstancevar("current_floor", 3);
	
	sleep 5000;
	donpcevent instance_npcname("CheckpointSystem#basic") + "::OnFloor3";
	end;

OnFloor3:
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "=== ANDAR 3 - CHECKPOINT ===", bc_map | bc_cyan;
	
	monster .@map$, 0, 0, "Mini Boss 1", 1046, 1,
	        instance_npcname("CheckpointSystem#basic") + "::OnCheckpoint1";
	
	end;

// ────────────────────────────────────
// CHECKPOINT 1 ALCANÇADO!
// ────────────────────────────────────

OnCheckpoint1:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "=== CHECKPOINT 1 ALCANÇADO! ===", bc_map | bc_green;
	sleep 2000;
	mapannounce .@map$, "Progresso salvo! Você pode sair com segurança.", bc_map | bc_green;
	
	// SALVAR CHECKPOINT NO PERSONAGEM
	// Para TODOS na instância
	.@count = getmapusers(.@map$);
	for (.@i = 0; .@i < .@count; .@i++) {
		attachrid(getmapusers(.@map$, .@i));
		#dungeon_checkpoint = 1;
		dispbottom "Checkpoint 1 salvo!";
	}
	
	// Salvar na instância também
	setinstancevar("checkpoint", 1);
	
	// Dar recompensa de checkpoint
	getexp 50000, 25000;
	
	sleep 10000;
	
	// Continuar para próximos andares...
	donpcevent instance_npcname("CheckpointSystem#basic") + "::OnFloor4";
	end;

// ────────────────────────────────────
// RESTAURAR CHECKPOINT 1
// ────────────────────────────────────

OnRestore1:
	// Quando jogador retorna com checkpoint 1
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "Checkpoint 1 restaurado! Continuando do andar 4...", bc_map;
	
	// Já está teleportado no local certo (OnInstanceInit)
	// Apenas continuar a dungeon
	sleep 5000;
	donpcevent instance_npcname("CheckpointSystem#basic") + "::OnFloor4";
	end;

// ... Andares 4-10 continuam de forma similar ...
}

// ═══════════════════════════════════════
// NPC DE CHECKPOINT (CRISTAL)
// ═══════════════════════════════════════

1@tower,50,50,4	script	Checkpoint Crystal#1	CLEAR_NPC,{
	
	mes "[Checkpoint Crystal]";
	mes "Este é um ponto de save.";
	mes " ";
	mes "Seu progresso está salvo aqui!";
	next;
	
	mes "[Checkpoint Crystal]";
	mes "O que deseja fazer?";
	next;
	
	switch (select("Curar HP/SP:Ver Progresso:Sair da Dungeon:Continuar")) {
		case 1:
			// Curar
			percentheal 100, 100;
			specialeffect2 EF_HEAL;
			mes "Você foi curado!";
			close;
			
		case 2:
			// Ver progresso
			.@floor = getinstancevar("current_floor");
			.@checkpoint = getinstancevar("checkpoint");
			
			mes "[Progresso]";
			mes "Andar atual: " + .@floor + "/10";
			mes "Checkpoint: " + .@checkpoint + "/3";
			mes " ";
			mes "Você pode sair e voltar aqui!";
			close;
			
		case 3:
			// Sair
			mes "Saindo...";
			mes "Progresso salvo!";
			close2;
			
			warp "SavePoint", 0, 0;
			end;
			
		case 4:
			// Continuar
			mes "Boa sorte!";
			close;
	}
}
```

---

## 🔍 Sistema Avançado: Múltiplos Checkpoints

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA AVANÇADO DE CHECKPOINTS
// - Múltiplos pontos
// - Coordenadas específicas
// - Progresso detalhado
//═══════════════════════════════════════════════════════════

1@tower,1,1,0	script	AdvancedCheckpoint	FAKE_NPC,{
end;

OnInstanceInit:
	// Carregar checkpoint do jogador
	.@cp_floor = #adv_cp_floor;
	.@cp_x = #adv_cp_x;
	.@cp_y = #adv_cp_y;
	
	if (.@cp_floor > 0) {
		// Tem checkpoint salvo!
		.@map$ = instance_mapname("1@tower");
		
		mapannounce .@map$, "Restaurando checkpoint...", bc_map | bc_blue;
		sleep 2000;
		mapannounce .@map$, "Andar " + .@cp_floor + " - Posição (" + .@cp_x + ", " + .@cp_y + ")", bc_map | bc_blue;
		
		// Teleportar para posição exata
		warp .@map$, .@cp_x, .@cp_y;
		
		// Restaurar estado da dungeon
		setinstancevar("current_floor", .@cp_floor);
		
		// Restaurar o que estava acontecendo
		donpcevent instance_npcname("AdvancedCheckpoint") + "::OnRestoreFloor" + .@cp_floor;
	}
	else {
		// Começar do zero
		.@map$ = instance_mapname("1@tower");
		mapannounce .@map$, "Nova jornada começando...", bc_map | bc_blue;
		
		setinstancevar("current_floor", 1);
		donpcevent instance_npcname("AdvancedCheckpoint") + "::OnStartFloor1";
	}
	
	end;

// ────────────────────────────────────
// SALVAR CHECKPOINT
// ────────────────────────────────────

OnSaveCheckpoint:
	// Este label é chamado para salvar
	
	.@floor = getinstancevar("current_floor");
	
	// Pegar posição atual do jogador
	getmapxy(.@map$, .@x, .@y, UNITTYPE_PC);
	
	// Salvar no personagem
	#adv_cp_floor = .@floor;
	#adv_cp_x = .@x;
	#adv_cp_y = .@y;
	
	// Feedback
	announce "Checkpoint salvo! Andar " + .@floor + " (" + .@x + ", " + .@y + ")", bc_self | bc_green;
	
	// Efeito visual
	specialeffect2 EF_BLESSING;
	
	end;

// ────────────────────────────────────
// LIMPAR CHECKPOINT (Ao completar)
// ────────────────────────────────────

OnClearCheckpoint:
	// Limpar checkpoint do jogador
	#adv_cp_floor = 0;
	#adv_cp_x = 0;
	#adv_cp_y = 0;
	
	announce "Checkpoint limpo! Dungeon completada!", bc_self | bc_blue;
	end;
}

// ═══════════════════════════════════════
// NPCs DE CHECKPOINT (Auto-Save)
// ═══════════════════════════════════════

// Zona de checkpoint (auto-save ao passar)
1@tower,50,50,3,3	script	CP_Zone1	FAKE_NPC,{
end;

OnTouch:
	// Ao pisar na zona, salva automaticamente
	
	// Verificar se já salvou aqui
	if (#adv_cp_floor >= 3) {
		// Já passou daqui
		end;
	}
	
	// Primeira vez nesta zona!
	setinstancevar("current_floor", 3);
	
	donpcevent instance_npcname("AdvancedCheckpoint") + "::OnSaveCheckpoint";
	
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, strcharinfo(0) + " alcançou o Checkpoint 1!", bc_map | bc_cyan;
	
	end;
}
```

---

## 🎯 Sistema de Progresso Detalhado

```javascript
//═══════════════════════════════════════════════════════════
// PROGRESSO DETALHADO
// Salva não só onde está, mas o que já fez
//═══════════════════════════════════════════════════════════

function	script	SaveDungeonProgress	{
	// Função para salvar progresso completo
	
	// Andar atual
	#dungeon_floor = getarg(0);
	
	// Flags de progresso (bitwise)
	// Bit 0: Matou boss do andar 3
	// Bit 1: Ativou switch 1
	// Bit 2: Ativou switch 2
	// Bit 3: Ativou switch 3
	// Bit 4: Pegou tesouro 1
	// etc...
	
	.@flag = getarg(1);
	#dungeon_progress = #dungeon_progress | .@flag;
	
	// Coordenadas
	getmapxy(.@map$, .@x, .@y, UNITTYPE_PC);
	#dungeon_x = .@x;
	#dungeon_y = .@y;
	
	// Timestamp
	#dungeon_save_time = gettimetick(2);
	
	dispbottom "Progresso salvo! Andar " + #dungeon_floor;
	
	return 1;
}

function	script	LoadDungeonProgress	{
	// Função para carregar progresso
	
	.@floor = #dungeon_floor;
	.@progress = #dungeon_progress;
	.@x = #dungeon_x;
	.@y = #dungeon_y;
	
	if (.@floor <= 0) {
		// Sem save
		return 0;
	}
	
	// Verificar quanto tempo faz
	.@time_ago = gettimetick(2) - #dungeon_save_time;
	.@days = .@time_ago / 86400;
	.@hours = (.@time_ago % 86400) / 3600;
	
	dispbottom "Último save: " + .@days + " dias e " + .@hours + " horas atrás";
	
	// Carregar progresso
	dispbottom "Andar: " + .@floor + " | Posição: (" + .@x + ", " + .@y + ")";
	
	// Verificar flags
	if (.@progress & (1 << 0)) dispbottom "✓ Boss do andar 3 derrotado";
	if (.@progress & (1 << 1)) dispbottom "✓ Switch 1 ativado";
	if (.@progress & (1 << 2)) dispbottom "✓ Switch 2 ativado";
	if (.@progress & (1 << 3)) dispbottom "✓ Switch 3 ativado";
	if (.@progress & (1 << 4)) dispbottom "✓ Tesouro 1 coletado";
	
	return 1;
}

// Exemplo de uso:
1@tower,100,100,4	script	Progress Manager	FAKE_NPC,{
end;

OnBossKilled:
	// Boss do andar 3 morreu
	// Salvar progresso com flag
	callfunc("SaveDungeonProgress", 3, (1 << 0));  // Bit 0 = Boss 3
	end;

OnSwitch1:
	// Switch 1 ativado
	callfunc("SaveDungeonProgress", getinstancevar("current_floor"), (1 << 1));
	end;
}
```

---

## 📊 Tabela de Estratégias de Checkpoint

| Tipo | Frequência | Onde Salvar | Quando Usar |
|------|------------|-------------|-------------|
| **Manual** | Jogador decide | Cristais/NPCs | Dungeons curtas |
| **Automático** | A cada fase | Zonas invisíveis | Dungeons longas |
| **Temporário** | Por sessão | Variável instância | Dentro da instância |
| **Permanente** | Entre dias | Variável char (#) | Campanha longa |
| **Misto** | Ambos | Ambos | Recomendado! |

---

## ⚠️ Boas Práticas

### 1. Sempre Notificar o Jogador

```javascript
// ✅ BOM:
mapannounce .@map$, "Checkpoint salvo!", bc_map | bc_green;
specialeffect2 EF_BLESSING;
dispbottom "Você pode sair com segurança agora!";
```

### 2. Dar Opção de Recomeçar

```javascript
// Menu ao retornar
mes "Você tem um checkpoint no andar 5.";
next;
switch (select("Continuar do checkpoint:Recomeçar do zero")) {
	case 1:
		// Carregar
		break;
	case 2:
		// Limpar e recomeçar
		#dungeon_checkpoint = 0;
		break;
}
```

### 3. Limpar Checkpoint ao Completar

```javascript
OnDungeonComplete:
	// Limpar checkpoint
	#dungeon_checkpoint = 0;
	#dungeon_floor = 0;
	
	announce "Dungeon completa! Checkpoint limpo.", bc_self;
	end;
```

### 4. Timeout de Checkpoint

```javascript
// Checkpoint expira em 24h
.@save_time = #dungeon_save_time;
.@now = gettimetick(2);

if ((.@now - .@save_time) > 86400) {
	// Mais de 24h, checkpoint expirou
	mes "Seu checkpoint expirou (24h).";
	mes "Começando do zero!";
	
	#dungeon_checkpoint = 0;
}
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ Tipos de checkpoint (auto, manual, temp, permanente)  
✅ Sistema básico de checkpoint  
✅ Restauração de progresso  
✅ Múltiplos checkpoints  
✅ Salvar coordenadas específicas  
✅ Progresso detalhado com flags  
✅ Zonas de auto-save  
✅ Boas práticas de checkpoint  
✅ Timeout e expiração  

---

## 🔜 Próxima Aula

Na próxima aula: **Sistema de Waves** - ondas progressivas de monstros!

---

**[→ Próxima Aula: Sistema de Waves](aula-09-sistema-waves.md)**

[← Aula Anterior](aula-07-instance-npcs.md) | [Voltar ao Módulo](README.md)

