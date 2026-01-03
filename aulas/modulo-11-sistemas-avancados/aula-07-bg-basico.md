# Aula 07: Battleground Básico (Sistema BG)

## 🎯 Objetivo da Aula

Compreender o sistema de Battleground do rAthena, criar arenas de batalha em equipe e implementar objetivos de conquista.

**Duração estimada:** 2 horas  
**Nível:** Avançado

---

## 📖 O Que É Battleground?

**Battleground (BG)** = Sistema de batalhas em EQUIPE com objetivos específicos.

### Analogia:

```
MOBA (League of Legends):
2 times (5v5)
    ↓
Objetivo: Destruir base inimiga
    ↓
Trabalho em equipe
    ↓
Estratégia

BATTLEGROUND (rAthena):
2+ times (variável)
    ↓
Objetivo: Quebrar emperium/capturar/matar
    ↓
Trabalho em equipe
    ↓
Recompensas
```

### BG vs GvG:

```
GVG:
Guild vs Guild
Precisa estar em guild
Rivalidade de guild

BATTLEGROUND:
Player vs Player
Não precisa guild
Times formados automaticamente
```

---

## 💡 Conceitos de Battleground

### Como Funciona:

```
1. Jogadores se inscrevem
    ↓
2. Sistema forma times balanceados
    ↓
3. Teleporta para arena
    ↓
4. Batalha começa (objetivo)
    ↓
5. Time vencedor determinado
    ↓
6. Recompensas distribuídas
    ↓
7. Jogadores voltam
```

### Modos de BG Oficiais (rAthena):

```
CONQUEST:
- Quebrar emperium inimigo
- Similar a WoE mas PvP

TEAM DEATHMATCH:
- Matar 99 inimigos
- Primeiro time a 99 kills vence

CAPTURE THE FLAG:
- Capturar bandeira inimiga
- Levar para sua base

DOMINATION:
- Conquistar pontos de controle
- Manter controle por tempo
```

---

## 🎨 Comandos de Battleground

### 1. Criar Time BG

```javascript
// Modo 1: Criar de waitingroom
waitingroom2bg "map", x, y, "OnQuitEvent", "OnDeathEvent";

// Modo 2: Criar manualmente
.@bg_id = bg_create("map", x, y, "OnQuitEvent", "OnDeathEvent");
```

### 2. Adicionar Jogadores

```javascript
// Adicionar ao time
bg_join .@bg_id;

// Ou adicionar account_id específico
bg_join .@bg_id, .@account_id;
```

### 3. Gerenciar Time

```javascript
// Setar spawn point
bg_team_setxy .@bg_id, x, y;

// Warp todo o time
bg_warp .@bg_id, "map", x, y;

// Sair do BG
bg_leave;

// Desertar (penalidade)
bg_desert;

// Destruir BG
bg_destroy .@bg_id;
```

### 4. Monstros de BG

```javascript
// Spawnar monstro para BG (Emperium, etc)
bg_monster .@bg_id, "map", x, y, "name", mob_id, "OnDeathEvent";

// Setar time do monstro
bg_monster_set_team .@mob_gid, .@bg_id;
```

### 5. Informações

```javascript
// Pegar dados do BG
bg_get_data .@bg_id, type;

// Tipos:
// 0 = Nome do time
// 1 = Número de membros

// Contar jogadores em área
bg_getareausers .@bg_id, "map", x1, y1, x2, y2;

// Atualizar placar
bg_updatescore "map", score1, score2;
```

---

## 🏟️ Sistema BG Básico - Conquest Mode

Vamos criar um Battleground estilo "Conquest" (quebrar emperium):

### Estrutura:

```
┌─────────────────────────────────────┐
│         BATTLEGROUND MAP            │
│                                     │
│  [BASE AZUL]          [BASE VERMELHA]│
│     🔵                    🔴        │
│   Emperium             Emperium     │
│                                     │
│         BATALHA AQUI!               │
│                                     │
└─────────────────────────────────────┘
```

### NPC de Registro:

```javascript
//═══════════════════════════════════════════════════════════
// BATTLEGROUND CONQUEST - REGISTRATION
//═══════════════════════════════════════════════════════════

prontera,155,180,5	script	BG Conquest	4_M_KNIGHT_RED	{
	
	mes "[BG Conquest]";
	mes "^0000FFBattleground: Conquest^000000";
	mes "════════════════════";
	mes " ";
	mes "Modo: ^FF0000Conquest^000000";
	mes "Objetivo: Quebrar Emperium inimigo";
	mes "Times: 2 (Azul vs Vermelho)";
	mes "Jogadores: 5v5 a 10v10";
	next;
	
	mes "[BG Conquest]";
	mes "Status atual:";
	mes " ";
	
	// Verificar quantos estão esperando
	.@waiting_blue = getwaitingroomstate(0, "BG_Conquest_Blue");
	.@waiting_red = getwaitingroomstate(0, "BG_Conquest_Red");
	
	mes "Time Azul: ^0000FF" + .@waiting_blue + "/10^000000";
	mes "Time Vermelho: ^FF0000" + .@waiting_red + "/10^000000";
	next;
	
	mes "[BG Conquest]";
	mes "Qual time deseja entrar?";
	next;
	
	switch (select("Time Azul:Time Vermelho:Ver Regras:Sair")) {
		case 1:
			// Entrar time azul
			if (.@waiting_blue >= 10) {
				mes "Time Azul cheio!";
				close;
			}
			donpcevent "BG_Conquest_Blue::OnJoin";
			end;
			
		case 2:
			// Entrar time vermelho
			if (.@waiting_red >= 10) {
				mes "Time Vermelho cheio!";
				close;
			}
			donpcevent "BG_Conquest_Red::OnJoin";
			end;
			
		case 3:
			goto L_Rules;
			
		case 4:
			close;
	}

L_Rules:
	mes "[BG Conquest]";
	mes "^FFD700REGRAS^000000";
	mes " ";
	mes "1. Cada time tem um EMPERIUM";
	mes "2. Quebrar emperium inimigo = VITÓRIA";
	mes "3. Ao morrer, respawn na base";
	mes "4. Desertar = PENALIDADE";
	mes "5. Tempo limite: 30 minutos";
	next;
	
	mes "[BG Conquest]";
	mes "^FFD700RECOMPENSAS^000000";
	mes " ";
	mes "Vencedor: 10 Badges + EXP";
	mes "Perdedor: 3 Badges";
	mes "MVP: +5 Badges extras";
	close;
}

// ════════════════════════════════════════════════════════
// WAITING ROOMS (Salas de Espera)
// ════════════════════════════════════════════════════════

// Time Azul
-	script	BG_Conquest_Blue	-1,{
end;

OnInit:
	waitingroom "Time Azul [0/10]", 10, "BG_Conquest_Control::OnStartBlue", 10;
	end;

OnJoin:
	warpwaitingpc "bat_room", 50, 50;
	end;
}

// Time Vermelho
-	script	BG_Conquest_Red	-1,{
end;

OnInit:
	waitingroom "Time Vermelho [0/10]", 10, "BG_Conquest_Control::OnStartRed", 10;
	end;

OnJoin:
	warpwaitingpc "bat_room", 150, 50;
	end;
}

// ════════════════════════════════════════════════════════
// CONTROLE PRINCIPAL DO BG
// ════════════════════════════════════════════════════════

-	script	BG_Conquest_Control	-1,{
end;

// ────────────────────────────────────
// INICIAR QUANDO TIMES ESTIVEREM CHEIOS
// ────────────────────────────────────

OnStartBlue:
OnStartRed:
	// Ambos os times prontos?
	.@blue_ready = getwaitingroomstate(0, "BG_Conquest_Blue");
	.@red_ready = getwaitingroomstate(0, "BG_Conquest_Red");
	
	if (.@blue_ready >= 10 && .@red_ready >= 10) {
		// Iniciar!
		donpcevent "BG_Conquest_Control::OnStart";
	}
	
	end;

// ────────────────────────────────────
// INICIAR BATTLEGROUND
// ────────────────────────────────────

OnStart:
	// Criar times BG
	$@bg_blue = waitingroom2bg("bat_c01", 50, 50, 
	                            "BG_Conquest_Control::OnQuitBlue",
	                            "BG_Conquest_Control::OnDeathBlue",
	                            "BG_Conquest_Blue");
	
	$@bg_red = waitingroom2bg("bat_c01", 350, 50,
	                           "BG_Conquest_Control::OnQuitRed",
	                           "BG_Conquest_Control::OnDeathRed",
	                           "BG_Conquest_Red");
	
	// Configurar respawn
	bg_team_setxy $@bg_blue, 50, 50;
	bg_team_setxy $@bg_red, 350, 50;
	
	// Spawnar Emperiums
	$@blue_emp = bg_monster($@bg_blue, "bat_c01", 50, 100, "Blue Emperium", 1288,
	                         "BG_Conquest_Control::OnBlueEmpDead");
	
	$@red_emp = bg_monster($@bg_red, "bat_c01", 350, 100, "Red Emperium", 1288,
	                        "BG_Conquest_Control::OnRedEmpDead");
	
	// Setar team dos emperiums
	bg_monster_set_team $@blue_emp, $@bg_blue;
	bg_monster_set_team $@red_emp, $@bg_red;
	
	// Anunciar início
	mapannounce "bat_c01", "═══════════════════════", bc_map | bc_blue;
	mapannounce "bat_c01", "Battleground: Conquest INICIOU!", bc_map | bc_WoE;
	mapannounce "bat_c01", "Quebrem o Emperium inimigo!", bc_map | bc_blue;
	mapannounce "bat_c01", "═══════════════════════", bc_map | bc_blue;
	
	// Setar flags do mapa
	setmapflag "bat_c01", mf_battleground, 2;
	setmapflag "bat_c01", mf_nosave;
	setmapflag "bat_c01", mf_noteleport;
	setmapflag "bat_c01", mf_nowarp;
	setmapflag "bat_c01", mf_nowarpto;
	setmapflag "bat_c01", mf_nomemo;
	
	// Timer de 30 minutos
	$@bg_timer = 1800;  // 30 min em segundos
	
	initnpctimer;
	
	end;

// ────────────────────────────────────
// TIMER (Countdown)
// ────────────────────────────────────

OnTimer60000:  // A cada 1 minuto
	$@bg_timer -= 60;
	
	if ($@bg_timer <= 0) {
		// Tempo esgotado!
		mapannounce "bat_c01", "Tempo esgotado! EMPATE!", bc_map | bc_blue;
		donpcevent "BG_Conquest_Control::OnEnd";
		end;
	}
	
	// Anunciar tempo restante a cada 5 minutos
	if ($@bg_timer % 300 == 0) {
		mapannounce "bat_c01", "Tempo restante: " + ($@bg_timer / 60) + " minutos", bc_map | bc_blue;
	}
	
	end;

// ────────────────────────────────────
// EMPERIUM AZUL DESTRUÍDO
// ────────────────────────────────────

OnBlueEmpDead:
	mapannounce "bat_c01", "═══════════════════════", bc_map | bc_blue;
	mapannounce "bat_c01", "TIME VERMELHO VENCEU!", bc_map | bc_WoE;
	mapannounce "bat_c01", "Emperium Azul destruído!", bc_map | bc_blue;
	mapannounce "bat_c01", "═══════════════════════", bc_map | bc_blue;
	
	$@bg_winner = $@bg_red;
	$@bg_loser = $@bg_blue;
	
	donpcevent "BG_Conquest_Control::OnEnd";
	end;

// ────────────────────────────────────
// EMPERIUM VERMELHO DESTRUÍDO
// ────────────────────────────────────

OnRedEmpDead:
	mapannounce "bat_c01", "═══════════════════════", bc_map | bc_blue;
	mapannounce "bat_c01", "TIME AZUL VENCEU!", bc_map | bc_WoE;
	mapannounce "bat_c01", "Emperium Vermelho destruído!", bc_map | bc_blue;
	mapannounce "bat_c01", "═══════════════════════", bc_map | bc_blue;
	
	$@bg_winner = $@bg_blue;
	$@bg_loser = $@bg_red;
	
	donpcevent "BG_Conquest_Control::OnEnd";
	end;

// ────────────────────────────────────
// FINALIZAR BG
// ────────────────────────────────────

OnEnd:
	stopnpctimer;
	
	// Dar recompensas
	// (implementar sistema de recompensas)
	
	sleep 5000;
	
	// Warp todos de volta
	mapwarp "bat_c01", "prontera", 155, 180;
	
	// Limpar mapflags
	removemapflag "bat_c01", mf_battleground;
	removemapflag "bat_c01", mf_nosave;
	removemapflag "bat_c01", mf_noteleport;
	removemapflag "bat_c01", mf_nowarp;
	removemapflag "bat_c01", mf_nowarpto;
	removemapflag "bat_c01", mf_nomemo;
	
	// Destruir times
	bg_destroy $@bg_blue;
	bg_destroy $@bg_red;
	
	// Resetar variáveis
	$@bg_blue = 0;
	$@bg_red = 0;
	$@bg_winner = 0;
	$@bg_loser = 0;
	
	end;

// ────────────────────────────────────
// AO DESISTIR
// ────────────────────────────────────

OnQuitBlue:
	dispbottom "Você desistiu do Battleground!";
	bg_leave;
	warp "prontera", 155, 180;
	end;

OnQuitRed:
	dispbottom "Você desistiu do Battleground!";
	bg_leave;
	warp "prontera", 155, 180;
	end;

// ────────────────────────────────────
// AO MORRER
// ────────────────────────────────────

OnDeathBlue:
	// Respawn na base azul
	sleep2 2000;
	bg_warp $@bg_blue, "bat_c01", 50, 50;
	end;

OnDeathRed:
	// Respawn na base vermelha
	sleep2 2000;
	bg_warp $@bg_red, "bat_c01", 350, 50;
	end;
}
```

---

## 📊 Mapflags Importantes para BG

```javascript
// Habilitar Battleground (tipo 2 = respawn automático)
setmapflag "mapa", mf_battleground, 2;

// Desabilitar save point
setmapflag "mapa", mf_nosave;

// Desabilitar teleport
setmapflag "mapa", mf_noteleport;

// Desabilitar warp
setmapflag "mapa", mf_nowarp;
setmapflag "mapa", mf_nowarpto;

// Desabilitar memo
setmapflag "mapa", mf_nomemo;

// Desabilitar retorno
setmapflag "mapa", mf_noreturn;

// Desabilitar branch
setmapflag "mapa", mf_nobranch;

// Desabilitar skills específicas (opcional)
setmapflag "mapa", mf_noskill;
```

---

## 🎯 Fluxo Completo do BG

```
JOGADOR:
1. Fala com NPC de registro
2. Escolhe time (Azul/Vermelho)
3. Entra na waiting room
4. Aguarda outros jogadores

SISTEMA:
5. Quando ambos os times têm 10 players:
   - Criar BG teams
   - Teleportar para arena
   - Spawnar emperiums
   - Iniciar timer

BATALHA:
6. Jogadores batalham
7. Ao morrer, respawn na base
8. Quebrar emperium inimigo

FINALIZAÇÃO:
9. Emperium quebrado = vitória
10. OU tempo acaba = empate
11. Dar recompensas
12. Teleportar todos de volta
13. Destruir BG
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ O que é Battleground  
✅ Diferenças entre BG e GvG  
✅ Comandos bg_create, bg_join, bg_destroy  
✅ waitingroom2bg para formar times  
✅ bg_monster para emperiums  
✅ Sistema de conquest completo  
✅ Mapflags de BG  
✅ Timer e finalização automática  

---

**[→ Próxima Aula: BG Teams e Balance](aula-08-bg-teams.md)**

[← Aula Anterior](aula-06-guild-manager.md) | [Voltar ao Módulo](README.md)

