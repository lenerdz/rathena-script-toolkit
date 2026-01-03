# Aula 04: Solo Instances Avançadas

## 🎯 Objetivo da Aula

Dominar instâncias individuais com sistemas de progressão, save points e reentrada.

**Duração estimada:** 1 hora e 30 minutos  
**Nível:** Intermediário-Avançado

---

## 📖 O que Torna uma Solo Instance "Avançada"?

Instâncias solo simples vimos na Aula 02. Agora vamos além:

### Features Avançadas:

1. **Sistema de Save/Checkpoint** - Salvar progresso
2. **Reentrada** - Voltar onde parou
3. **Progressão por Etapas** - Fases diferentes
4. **Cooldown Inteligente** - Limitar entradas
5. **Conquistas e Ranking** - Competição solo
6. **Difficulty Choice** - Escolher dificuldade

---

## 💡 Conceitos Fundamentais

### 1. Variáveis de Instância Persistentes

```javascript
// Salvar progresso NA INSTÂNCIA (não no jogador)
setinstancevar("checkpoint", 1, instance_id());

// Ler progresso
.@checkpoint = getinstancevar("checkpoint", instance_id());
```

**Diferença importante:**

```javascript
// Variável do JOGADOR
#checkpoint = 1;  // Permanente no char

// Variável da INSTÂNCIA
setinstancevar("checkpoint", 1);  // Só existe na instância
```

**Quando usar cada uma:**
- **Jogador:** Progresso permanente (desbloqueios, conquistas)
- **Instância:** Progresso temporário (qual fase, kills, etc)

### 2. Sistema de Reentrada

```javascript
OnInstanceInit:
	// Verificar se jogador já tinha progresso
	.@checkpoint = getinstancevar("checkpoint");
	
	if (.@checkpoint > 0) {
		// Tinha progresso! Restaurar
		mapannounce .@map$, "Bem-vindo de volta! Restaurando progresso...", bc_map;
		
		// Teleportar para checkpoint
		switch (.@checkpoint) {
			case 1: warp .@map$, 50, 50; break;
			case 2: warp .@map$, 100, 100; break;
			case 3: warp .@map$, 150, 150; break;
		}
	} else {
		// Primeira vez! Começar do início
		mapannounce .@map$, "Bem-vindo! Boa sorte!", bc_map;
	}
end;
```

### 3. Cooldown Diário

```javascript
// Verificar último clear
if (#last_solo_clear > 0) {
	// Quanto tempo faz?
	.@time_passed = gettimetick(2) - #last_solo_clear;
	
	// Cooldown de 24h (86400 segundos)
	if (.@time_passed < 86400) {
		.@remaining = 86400 - .@time_passed;
		.@hours = .@remaining / 3600;
		.@mins = (.@remaining % 3600) / 60;
		
		mes "Você já completou hoje!";
		mes "Tempo restante: " + .@hours + "h " + .@mins + "m";
		close;
	}
}
```

---

## 🎨 Script Completo: Solo Tower Challenge

Uma torre progressiva com checkpoints e ranking!

```javascript
//═══════════════════════════════════════════════════════════
// SOLO TOWER CHALLENGE
// 10 Andares | Checkpoints | Ranking | Cooldown 24h
//═══════════════════════════════════════════════════════════

prontera,160,150,4	script	Tower Master	4_M_SAGE_A	{
	
	// ────────────────────────────────────
	// INTRODUÇÃO
	// ────────────────────────────────────
	
	mes "[Tower Master]";
	mes "Bem-vindo à ^FF0000Solo Tower Challenge^000000!";
	mes " ";
	mes "Uma torre com 10 andares";
	mes "progressivamente mais difíceis!";
	next;
	
	// ────────────────────────────────────
	// MENU PRINCIPAL
	// ────────────────────────────────────
	
	switch (select("Entrar na Torre:Ver Ranking:Ver Meu Recorde:Sobre")) {
		case 1: goto L_Enter;
		case 2: goto L_Ranking;
		case 3: goto L_Record;
		case 4: goto L_About;
	}
	
L_Enter:
	// ────────────────────────────────────
	// VERIFICAÇÕES DE ENTRADA
	// ────────────────────────────────────
	
	// Level mínimo
	if (BaseLevel < 99) {
		mes "[Tower Master]";
		mes "Você precisa de Base Level 99!";
		mes "Seu level: " + BaseLevel;
		close;
	}
	
	// Verificar cooldown diário
	.@now = gettimetick(2);
	.@last_clear = #tower_last_clear;
	.@time_passed = .@now - .@last_clear;
	
	// 24 horas = 86400 segundos
	if (.@last_clear > 0 && .@time_passed < 86400) {
		mes "[Tower Master]";
		mes "^FF0000Você já completou hoje!^000000";
		mes " ";
		
		.@remaining = 86400 - .@time_passed;
		.@hours = .@remaining / 3600;
		.@mins = (.@remaining % 3600) / 60;
		
		mes "Tempo restante: ^0000FF" + .@hours + "h " + .@mins + "m^000000";
		mes " ";
		mes "Volte amanhã!";
		close;
	}
	
	// Verificar se já está em instância
	if (instance_id() > 0) {
		mes "[Tower Master]";
		mes "Você já está na torre!";
		mes " ";
		mes "Deseja retornar?";
		next;
		
		if (select("Sim:Não") == 1) {
			mes "Retornando...";
			close2;
			instance_enter("1@tower");
			end;
		}
		close;
	}
	
	// ────────────────────────────────────
	// ESCOLHER DIFICULDADE
	// ────────────────────────────────────
	
	mes "[Tower Master]";
	mes "Escolha a dificuldade:";
	next;
	
	.@diff = select("Normal (100% EXP):Hard (150% EXP):Hell (200% EXP)");
	
	mes "[Tower Master]";
	
	switch (.@diff) {
		case 1:
			mes "^00FF00Normal^000000 selecionado!";
			.@difficulty = 1;
			break;
		case 2:
			mes "^FFD700Hard^000000 selecionado!";
			.@difficulty = 2;
			break;
		case 3:
			mes "^FF0000Hell^000000 selecionado!";
			.@difficulty = 3;
			break;
	}
	
	next;
	
	// ────────────────────────────────────
	// CRIAR INSTÂNCIA
	// ────────────────────────────────────
	
	mes "[Tower Master]";
	mes "Criando sua torre privada...";
	
	.@instance_id = instance_create("Solo Tower - " + strcharinfo(0), 0);
	
	if (.@instance_id < 0) {
		next;
		mes "^FF0000Erro ao criar torre!^000000";
		close;
	}
	
	if (instance_attachmap("1@tower", .@instance_id) == "") {
		mes "^FF0000Erro ao preparar mapa!^000000";
		instance_destroy(.@instance_id);
		close;
	}
	
	// Timeout: 1 hora
	instance_set_timeout(3600, 300, .@instance_id);
	
	// Salvar dificuldade escolhida
	setinstancevar("difficulty", .@difficulty, .@instance_id);
	
	// Salvar tempo de início
	setinstancevar("start_time", gettimetick(2), .@instance_id);
	
	next;
	mes "[Tower Master]";
	mes "^00FF00Torre criada!^000000";
	mes " ";
	mes "Boa sorte!";
	mes "Use os checkpoints para salvar progresso!";
	close2;
	
	instance_enter("1@tower");
	end;

L_Ranking:
	// ────────────────────────────────────
	// MOSTRAR RANKING
	// ────────────────────────────────────
	
	mes "[Tower Master]";
	mes "^FFD700=== TOP 10 FASTEST CLEARS ===^000000";
	mes " ";
	
	// Aqui você implementaria um sistema de ranking
	// usando SQL ou arrays
	// Exemplo simplificado:
	
	mes "1º - PlayerName - 15m 32s";
	mes "2º - OtherPlayer - 18m 45s";
	mes "3º - ProGamer - 20m 12s";
	mes "...";
	
	close;

L_Record:
	// ────────────────────────────────────
	// SEU RECORDE PESSOAL
	// ────────────────────────────────────
	
	mes "[Tower Master]";
	mes "^FFD700Seu Recorde Pessoal^000000";
	mes " ";
	
	if (#tower_best_time == 0) {
		mes "Você ainda não completou a torre!";
	} else {
		.@mins = #tower_best_time / 60;
		.@secs = #tower_best_time % 60;
		
		mes "Melhor tempo: ^00FF00" + .@mins + "m " + .@secs + "s^000000";
		mes "Dificuldade: " + (#tower_best_diff == 1 ? "Normal" : (#tower_best_diff == 2 ? "Hard" : "Hell"));
		mes "Andar máximo: " + #tower_max_floor;
	}
	
	close;

L_About:
	mes "[Tower Master]";
	mes "^FFD700=== SOBRE A TORRE ===^000000";
	mes " ";
	mes "- 10 andares progressivos";
	mes "- Checkpoints a cada 3 andares";
	mes "- Cooldown de 24h";
	mes "- Ranking de tempo";
	mes "- 3 dificuldades";
	mes " ";
	mes "Recompensas baseadas em:";
	mes "• Dificuldade";
	mes "• Tempo";
	mes "• Andar alcançado";
	close;
}

// ═══════════════════════════════════════
// CONTROLADOR DA TORRE
// ═══════════════════════════════════════

1@tower,50,50,4	script	Tower Controller#solo	-1,{
end;

OnInstanceInit:
	.@map$ = instance_mapname("1@tower");
	
	// Verificar se tem progresso salvo
	.@checkpoint = getinstancevar("current_floor");
	
	if (.@checkpoint > 0) {
		// Restaurar progresso
		mapannounce .@map$, "Progresso restaurado! Andar " + .@checkpoint, bc_map | bc_blue;
		
		// Iniciar do checkpoint
		donpcevent instance_npcname("Tower Controller#solo") + "::OnFloor" + .@checkpoint;
	} else {
		// Começar do andar 1
		mapannounce .@map$, "=== SOLO TOWER CHALLENGE ===", bc_map | bc_blue;
		sleep 2000;
		mapannounce .@map$, "Derrote todos os monstros para avançar!", bc_map | bc_blue;
		sleep 2000;
		
		// Iniciar andar 1
		donpcevent instance_npcname("Tower Controller#solo") + "::OnFloor1";
	}
	
	end;

// ────────────────────────────────────
// ANDAR 1
// ────────────────────────────────────
OnFloor1:
	.@map$ = instance_mapname("1@tower");
	.@diff = getinstancevar("difficulty");
	
	mapannounce .@map$, "=== ANDAR 1 ===", bc_map | bc_yellow;
	
	// Multiplicador de monstros por dificuldade
	.@count = 10 * .@diff;
	
	monster .@map$, 0, 0, "Poring", 1002, .@count,
	        instance_npcname("Tower Controller#solo") + "::OnFloor1Clear";
	
	.floor1_count = .@count;
	end;

OnFloor1Clear:
	.floor1_count--;
	if (.floor1_count > 0) end;
	
	// Andar concluído!
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "ANDAR 1 concluído! Próximo em 10s...", bc_map | bc_green;
	
	// Salvar progresso
	setinstancevar("current_floor", 1);
	
	sleep 10000;
	donpcevent instance_npcname("Tower Controller#solo") + "::OnFloor2";
	end;

// ────────────────────────────────────
// ANDAR 2
// ────────────────────────────────────
OnFloor2:
	.@map$ = instance_mapname("1@tower");
	.@diff = getinstancevar("difficulty");
	
	mapannounce .@map$, "=== ANDAR 2 ===", bc_map | bc_yellow;
	
	.@count = 12 * .@diff;
	
	monster .@map$, 0, 0, "Drops", 1113, .@count,
	        instance_npcname("Tower Controller#solo") + "::OnFloor2Clear";
	
	.floor2_count = .@count;
	end;

OnFloor2Clear:
	.floor2_count--;
	if (.floor2_count > 0) end;
	
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "ANDAR 2 concluído! Próximo em 10s...", bc_map | bc_green;
	
	setinstancevar("current_floor", 2);
	
	sleep 10000;
	donpcevent instance_npcname("Tower Controller#solo") + "::OnFloor3";
	end;

// ────────────────────────────────────
// ANDAR 3 - CHECKPOINT
// ────────────────────────────────────
OnFloor3:
	.@map$ = instance_mapname("1@tower");
	.@diff = getinstancevar("difficulty");
	
	mapannounce .@map$, "=== ANDAR 3 - CHECKPOINT ===", bc_map | bc_cyan;
	
	// Criar NPC de checkpoint
	monster .@map$, 100, 100, "Mini Boss", 1046, 1,
	        instance_npcname("Tower Controller#solo") + "::OnFloor3Clear";
	
	end;

OnFloor3Clear:
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "=== CHECKPOINT ALCANÇADO! ===", bc_map | bc_green;
	sleep 2000;
	mapannounce .@map$, "Progresso salvo! Você pode sair e voltar aqui.", bc_map | bc_green;
	
	setinstancevar("current_floor", 3);
	setinstancevar("checkpoint", 1);  // Checkpoint 1
	
	// Dar recompensa de checkpoint
	getmapxy(.@m$, .@x, .@y, UNITTYPE_PC);
	getexp 50000 * getinstancevar("difficulty"), 25000 * getinstancevar("difficulty");
	
	sleep 10000;
	
	// Continuar ou sair?
	mapannounce .@map$, "Continue quando estiver pronto! Mais 7 andares!", bc_map | bc_yellow;
	
	// Aqui você continuaria com os outros andares...
	// Por brevidade, vamos pular para o andar final
	
	sleep 30000;
	donpcevent instance_npcname("Tower Controller#solo") + "::OnFloor10";
	end;

// ────────────────────────────────────
// ANDAR 10 - FINAL
// ────────────────────────────────────
OnFloor10:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "=== ANDAR 10 - BOSS FINAL ===", bc_map | bc_red;
	sleep 2000;
	mapannounce .@map$, "Prepare-se para o desafio final!", bc_map | bc_red;
	
	sleep 5000;
	
	// Boss final escalado por dificuldade
	.@diff = getinstancevar("difficulty");
	
	monster .@map$, 100, 100, "Tower Lord", 1039, 1,
	        instance_npcname("Tower Controller#solo") + "::OnTowerComplete";
	
	// Minions
	monster .@map$, 0, 0, "Minion", 1031, 5 * .@diff;
	
	end;

// ────────────────────────────────────
// TORRE COMPLETA!
// ────────────────────────────────────
OnTowerComplete:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "=== TORRE COMPLETA! ===", bc_map | bc_blue;
	sleep 2000;
	mapannounce .@map$, "Parabéns por completar os 10 andares!", bc_map | bc_blue;
	
	// Calcular tempo
	.@start = getinstancevar("start_time");
	.@end = gettimetick(2);
	.@total_time = .@end - .@start;
	
	.@mins = .@total_time / 60;
	.@secs = .@total_time % 60;
	
	sleep 3000;
	mapannounce .@map$, "Tempo total: " + .@mins + "m " + .@secs + "s", bc_map | bc_yellow;
	
	// Salvar recorde pessoal
	.@diff = getinstancevar("difficulty");
	
	// Se é o primeiro clear OU bateu o recorde
	if (#tower_best_time == 0 || .@total_time < #tower_best_time) {
		attachrid(getmapusers(.@map$, 0));
		#tower_best_time = .@total_time;
		#tower_best_diff = .@diff;
		#tower_max_floor = 10;
		
		sleep 2000;
		mapannounce .@map$, "=== NOVO RECORDE PESSOAL! ===", bc_map | bc_green;
	}
	
	// Marcar último clear (cooldown)
	#tower_last_clear = gettimetick(2);
	
	// Dar recompensa final
	sleep 5000;
	mapannounce .@map$, "Distribuindo recompensas...", bc_map | bc_yellow;
	
	.@multiplier = .@diff;  // 1x, 2x, 3x
	
	getexp 1000000 * .@multiplier, 500000 * .@multiplier;
	getitem 512, 500 * .@multiplier;
	getitem 607, 50 * .@multiplier;
	
	// Bonus por tempo rápido (menos de 30 min)
	if (.@total_time < 1800) {
		mapannounce .@map$, "SPEED BONUS! (+50% recompensas)", bc_map | bc_green;
		getitem 607, 25;
	}
	
	// Fechar torre
	sleep 20000;
	mapannounce .@map$, "Torre será fechada em 10 segundos...", bc_map | bc_yellow;
	
	sleep 10000;
	mapwarp .@map$, "SavePoint", 0, 0;
	
	sleep 2000;
	instance_destroy(instance_id());
	
	end;
}

// ═══════════════════════════════════════
// NPC DE CHECKPOINT (DENTRO DA TORRE)
// ═══════════════════════════════════════

1@tower,50,100,4	script	Checkpoint NPC#tower	4_F_TELEPORTER	{
	mes "[Checkpoint]";
	mes "Progresso salvo!";
	mes " ";
	mes "Você pode sair com segurança.";
	mes "Ao retornar, começará daqui!";
	next;
	
	mes "[Checkpoint]";
	mes "O que deseja fazer?";
	next;
	
	switch (select("Curar HP/SP:Ver Progresso:Sair da Torre:Continuar")) {
		case 1:
			percentheal 100, 100;
			mes "Recuperado!";
			close;
			
		case 2:
			.@floor = getinstancevar("current_floor");
			.@diff = getinstancevar("difficulty");
			
			mes "Andar atual: " + .@floor + "/10";
			mes "Dificuldade: " + (.@diff == 1 ? "Normal" : (.@diff == 2 ? "Hard" : "Hell"));
			close;
			
		case 3:
			mes "Saindo... Progresso salvo!";
			close2;
			warp "SavePoint", 0, 0;
			end;
			
		case 4:
			mes "Boa sorte!";
			close;
	}
}
```

---

## 🔍 Features Implementadas

### ✅ 1. Sistema de Checkpoint

```javascript
setinstancevar("current_floor", 3);
setinstancevar("checkpoint", 1);

// Na reentrada:
if (checkpoint > 0) {
	// Restaurar!
}
```

### ✅ 2. Cooldown Diário

```javascript
#tower_last_clear = gettimetick(2);

// Próxima entrada:
if (now - #tower_last_clear < 86400) {
	// Bloqueado!
}
```

### ✅ 3. Difficulty Scaling

```javascript
.@count = base_count * difficulty;
// Normal: 1x
// Hard: 2x
// Hell: 3x
```

### ✅ 4. Sistema de Ranking

```javascript
if (#tower_best_time == 0 || time < #tower_best_time) {
	#tower_best_time = time;
	// Novo recorde!
}
```

### ✅ 5. Reentrada Inteligente

```javascript
OnInstanceInit:
	.@checkpoint = getinstancevar("current_floor");
	
	if (.@checkpoint > 0) {
		// Continuar de onde parou!
	}
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ Variáveis de instância vs jogador  
✅ Sistema de checkpoints  
✅ Reentrada com progresso salvo  
✅ Cooldown diário inteligente  
✅ Difficulty scaling  
✅ Ranking pessoal  
✅ Bonus por performance  
✅ Torre progressiva completa  

---

## 🔜 Próxima Aula

Na próxima aula: **Variáveis de Instância** em profundidade - todos os segredos!

---

**[→ Próxima Aula: Variáveis de Instância](aula-05-instance-variables.md)**

[← Aula Anterior](aula-03-party-instances.md) | [Voltar ao Módulo](README.md)

