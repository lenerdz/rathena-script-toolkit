# Aula 09: BG Objetivos e Modos de Jogo

## 🎯 Objetivo da Aula

Implementar diversos modos de jogo BG: Capture the Flag, Domination, King of the Hill e sistemas de pontuação.

**Duração estimada:** 2 horas 30min  
**Nível:** Avançado

---

## 📖 Tipos de Objetivos em BG

### 1. **Conquest** (Já vimos)
```
Objetivo: Quebrar Emperium
Vitória: Primeiro a quebrar vence
Duração: Até quebrar ou tempo acabar
```

### 2. **Capture the Flag (CTF)**
```
Objetivo: Capturar bandeira inimiga
Vitória: Primeiro a X capturas
Duração: 20 minutos
```

### 3. **Domination**
```
Objetivo: Controlar pontos de captura
Vitória: Primeiro time a 1000 pontos
Duração: 30 minutos
```

### 4. **King of the Hill**
```
Objetivo: Controlar área central
Vitória: Controlar por tempo total
Duração: 15 minutos
```

### 5. **Team Deathmatch**
```
Objetivo: Matar inimigos
Vitória: Primeiro a 100 kills
Duração: 20 minutos
```

---

## 💡 Capture the Flag - Implementação

### Como Funciona:

```
1. Cada time tem uma BANDEIRA na base
2. Jogador pega bandeira inimiga
3. Leva para SUA base
4. Captura = +1 ponto
5. Primeiro a 3 capturas vence
```

### Mecânica:

```
PEGAR BANDEIRA:
Jogador toca NPC/objeto
    ↓
Bandeira "gruda" no jogador
    ↓
Não pode usar teleport/warp
    ↓
Ao morrer, bandeira cai

CAPTURAR:
Levar bandeira inimiga
    ↓
Para SUA base
    ↓
Tocar sua bandeira (que deve estar lá)
    ↓
CAPTURA! +1 ponto
```

### Código CTF:

```javascript
//═══════════════════════════════════════════════════════════
// BATTLEGROUND: CAPTURE THE FLAG
//═══════════════════════════════════════════════════════════

// ════════════════════════════════════════════════════════
// BANDEIRA AZUL
// ════════════════════════════════════════════════════════

bat_ctf,50,50,4	script	Blue Flag	1_FLAG_LION	{
	
	// Verificar se está no time certo
	if (getd("@bg_team") != $@bg_red) {
		// Jogador azul não pode pegar própria bandeira
		mes "Esta é SUA bandeira!";
		close;
	}
	
	// Verificar se bandeira já foi pega
	if ($@blue_flag_carrier > 0) {
		mes "Bandeira já foi capturada!";
		mes "Mate o portador: " + rid2name($@blue_flag_carrier);
		close;
	}
	
	// PEGAR BANDEIRA!
	$@blue_flag_carrier = getcharid(3);  // Account ID
	@carrying_flag$ = "BLUE";
	
	// Visual: item headgear (opcional)
	// changelook LOOK_HEAD_TOP, 5114;  // Blue Flag
	
	// Anunciar
	announce strcharinfo(0) + " pegou a BANDEIRA AZUL!", bc_map | bc_WoE;
	
	// Desabilitar bandeira
	disablenpc "Blue Flag";
	
	// Efeitos visuais
	specialeffect EF_BEGINSPELL;
	
	// Impedir teleport/warp
	@no_teleport = 1;
	
	mes "Você pegou a BANDEIRA AZUL!";
	mes "Leve para sua base!";
	close;
}

// ════════════════════════════════════════════════════════
// BANDEIRA VERMELHA
// ════════════════════════════════════════════════════════

bat_ctf,350,50,4	script	Red Flag	1_FLAG_EAGLE	{
	
	if (getd("@bg_team") != $@bg_blue) {
		mes "Esta é SUA bandeira!";
		close;
	}
	
	if ($@red_flag_carrier > 0) {
		mes "Bandeira já foi capturada!";
		mes "Mate o portador: " + rid2name($@red_flag_carrier);
		close;
	}
	
	$@red_flag_carrier = getcharid(3);
	@carrying_flag$ = "RED";
	
	announce strcharinfo(0) + " pegou a BANDEIRA VERMELHA!", bc_map | bc_WoE;
	
	disablenpc "Red Flag";
	specialeffect EF_BEGINSPELL;
	
	@no_teleport = 1;
	
	mes "Você pegou a BANDEIRA VERMELHA!";
	mes "Leve para sua base!";
	close;
}

// ════════════════════════════════════════════════════════
// ZONA DE CAPTURA AZUL
// ════════════════════════════════════════════════════════

bat_ctf,50,50,0	script	#BlueCaptureZone	FAKE_NPC,5,5,{
end;

OnTouch:
	// Verificar se está carregando bandeira VERMELHA
	if (@carrying_flag$ != "RED") end;
	
	// Verificar se é do time azul
	if (getd("@bg_team") != $@bg_blue) end;
	
	// Verificar se bandeira azul está na base
	if ($@blue_flag_carrier > 0) {
		dispbottom "Sua bandeira precisa estar na base para capturar!";
		end;
	}
	
	// CAPTURA!
	$@blue_score++;
	
	announce strcharinfo(0) + " CAPTUROU para o Time AZUL! (" + $@blue_score + "/3)", bc_map | bc_WoE;
	
	// Resetar bandeira vermelha
	$@red_flag_carrier = 0;
	enablenpc "Red Flag";
	
	// Limpar variável
	@carrying_flag$ = "";
	@no_teleport = 0;
	
	// Efeitos
	specialeffect EF_MVP;
	getitem 7829, 1;  // Badge
	
	// Verificar vitória
	if ($@blue_score >= 3) {
		donpcevent "CTF_Control::OnBlueWin";
	}
	
	end;
}

// ════════════════════════════════════════════════════════
// ZONA DE CAPTURA VERMELHA
// ════════════════════════════════════════════════════════

bat_ctf,350,50,0	script	#RedCaptureZone	FAKE_NPC,5,5,{
end;

OnTouch:
	if (@carrying_flag$ != "BLUE") end;
	if (getd("@bg_team") != $@bg_red) end;
	if ($@red_flag_carrier > 0) {
		dispbottom "Sua bandeira precisa estar na base para capturar!";
		end;
	}
	
	$@red_score++;
	
	announce strcharinfo(0) + " CAPTUROU para o Time VERMELHO! (" + $@red_score + "/3)", bc_map | bc_WoE;
	
	$@blue_flag_carrier = 0;
	enablenpc "Blue Flag";
	
	@carrying_flag$ = "";
	@no_teleport = 0;
	
	specialeffect EF_MVP;
	getitem 7829, 1;
	
	if ($@red_score >= 3) {
		donpcevent "CTF_Control::OnRedWin";
	}
	
	end;
}

// ════════════════════════════════════════════════════════
// SISTEMA: Ao Morrer com Bandeira
// ════════════════════════════════════════════════════════

-	script	CTF_FlagDrop	-1,{
end;

OnPCDieEvent:
	if (strcharinfo(3) != "bat_ctf") end;
	
	// Verificar se estava carregando bandeira
	if (@carrying_flag$ == "") end;
	
	// DROPAR BANDEIRA!
	.@x = getcharvar("@death_x");
	.@y = getcharvar("@death_y");
	
	if (@carrying_flag$ == "BLUE") {
		// Dropar bandeira azul
		announce strcharinfo(0) + " dropou a BANDEIRA AZUL em (" + .@x + "," + .@y + ")!", bc_map | bc_blue;
		
		// Spawnar NPC temporário
		.@npc_id = clone("bat_ctf", .@x, .@y, "Bandeira Azul (Dropped)", 1_FLAG_LION);
		
		// Após 30 segundos, retornar à base
		sleep 30000;
		if ($@blue_flag_carrier == 0) {
			$@blue_flag_carrier = 0;
			enablenpc "Blue Flag";
			announce "Bandeira Azul retornou à base!", bc_map | bc_blue;
		}
	}
	else {
		// Dropar bandeira vermelha
		announce strcharinfo(0) + " dropou a BANDEIRA VERMELHA em (" + .@x + "," + .@y + ")!", bc_map | bc_blue;
		
		sleep 30000;
		if ($@red_flag_carrier == 0) {
			$@red_flag_carrier = 0;
			enablenpc "Red Flag";
			announce "Bandeira Vermelha retornou à base!", bc_map | bc_blue;
		}
	}
	
	@carrying_flag$ = "";
	@no_teleport = 0;
	
	end;
}

// ════════════════════════════════════════════════════════
// CONTROLE PRINCIPAL CTF
// ════════════════════════════════════════════════════════

-	script	CTF_Control	-1,{
end;

OnStart:
	// Inicializar
	$@blue_score = 0;
	$@red_score = 0;
	$@blue_flag_carrier = 0;
	$@red_flag_carrier = 0;
	
	enablenpc "Blue Flag";
	enablenpc "Red Flag";
	
	// Timer de 20 minutos
	$@ctf_time = 1200;
	
	mapannounce "bat_ctf", "CAPTURE THE FLAG iniciou!", bc_map | bc_WoE;
	mapannounce "bat_ctf", "Primeiro a 3 capturas vence!", bc_map | bc_blue;
	
	initnpctimer;
	end;

OnTimer60000:  // A cada minuto
	$@ctf_time -= 60;
	
	if ($@ctf_time <= 0) {
		// Tempo esgotado
		if ($@blue_score > $@red_score) {
			donpcevent "CTF_Control::OnBlueWin";
		}
		else if ($@red_score > $@blue_score) {
			donpcevent "CTF_Control::OnRedWin";
		}
		else {
			mapannounce "bat_ctf", "EMPATE!", bc_map | bc_blue;
			donpcevent "CTF_Control::OnEnd";
		}
	}
	
	end;

OnBlueWin:
	mapannounce "bat_ctf", "═══════════════════════", bc_map | bc_blue;
	mapannounce "bat_ctf", "TIME AZUL VENCEU!", bc_map | bc_WoE;
	mapannounce "bat_ctf", "Placar: " + $@blue_score + " x " + $@red_score, bc_map | bc_blue;
	mapannounce "bat_ctf", "═══════════════════════", bc_map | bc_blue;
	
	donpcevent "CTF_Control::OnEnd";
	end;

OnRedWin:
	mapannounce "bat_ctf", "═══════════════════════", bc_map | bc_blue;
	mapannounce "bat_ctf", "TIME VERMELHO VENCEU!", bc_map | bc_WoE;
	mapannounce "bat_ctf", "Placar: " + $@blue_score + " x " + $@red_score, bc_map | bc_blue;
	mapannounce "bat_ctf", "═══════════════════════", bc_map | bc_blue;
	
	donpcevent "CTF_Control::OnEnd";
	end;

OnEnd:
	stopnpctimer;
	
	// Dar recompensas
	// Limpar
	// Teleportar
	
	end;
}
```

---

## 🏰 Domination Mode

### Como Funciona:

```
3 PONTOS DE CAPTURA no mapa:
- Norte
- Centro
- Sul

CAPTURA:
Ficar no ponto por 10 segundos

PONTUAÇÃO:
Cada ponto controlado = +1 ponto/segundo

VITÓRIA:
Primeiro time a 1000 pontos
```

### Código Simplificado:

```javascript
//═══════════════════════════════════════════════════════════
// BATTLEGROUND: DOMINATION
//═══════════════════════════════════════════════════════════

// Ponto de Captura (Genérico)
-	script	CapturePoint	-1,{
end;

OnTouch_:
	// getarg(0) = ID do ponto (1, 2, 3)
	.@point_id = getarg(0);
	
	// Verificar time do jogador
	.@team = getd("@bg_team");
	
	// Verificar dono atual do ponto
	.@current_owner = getd("$@point_" + .@point_id + "_owner");
	
	if (.@current_owner == .@team) {
		// Já é nosso
		end;
	}
	
	// Iniciar captura
	dispbottom "Capturando ponto " + .@point_id + "...";
	
	progressbar "0xFFFF00", 10;  // 10 segundos
	
	// Verificar se ainda está na área
	if (!checkcell(strcharinfo(3), getcharvar("PosX"), getcharvar("PosY"), cell_chkpass)) {
		dispbottom "Captura interrompida!";
		end;
	}
	
	// CAPTUROU!
	setd "$@point_" + .@point_id + "_owner", .@team;
	
	if (.@team == $@bg_blue) {
		announce "Time AZUL capturou Ponto " + .@point_id + "!", bc_map | bc_blue;
	}
	else {
		announce "Time VERMELHO capturou Ponto " + .@point_id + "!", bc_map | bc_blue;
	}
	
	specialeffect EF_BOTTOM_BASILICA;
	
	end;
}

// ════════════════════════════════════════════════════════
// PONTUAÇÃO AUTOMÁTICA
// ════════════════════════════════════════════════════════

-	script	Domination_Scoring	-1,{
end;

OnTimer1000:  // A cada segundo
	// Contar pontos controlados
	.@blue_points = 0;
	.@red_points = 0;
	
	for (.@i = 1; .@i <= 3; .@i++) {
		.@owner = getd("$@point_" + .@i + "_owner");
		
		if (.@owner == $@bg_blue) {
			.@blue_points++;
		}
		else if (.@owner == $@bg_red) {
			.@red_points++;
		}
	}
	
	// Adicionar pontos
	$@blue_score += .@blue_points;
	$@red_score += .@red_points;
	
	// Atualizar UI
	bg_updatescore "bat_dom", $@blue_score, $@red_score;
	
	// Verificar vitória
	if ($@blue_score >= 1000) {
		mapannounce "bat_dom", "TIME AZUL VENCEU!", bc_map | bc_WoE;
		donpcevent "Domination_Control::OnEnd";
	}
	else if ($@red_score >= 1000) {
		mapannounce "bat_dom", "TIME VERMELHO VENCEU!", bc_map | bc_WoE;
		donpcevent "Domination_Control::OnEnd";
	}
	
	end;
}
```

---

## 👑 King of the Hill

### Conceito:

```
UMA ÁREA CENTRAL
    ↓
Time que controla ganha pontos
    ↓
Controlar por mais tempo = vence
```

### Mecânica:

```
ÁREA CENTRAL = "HILL"
    ↓
Contar jogadores de cada time na área
    ↓
Time com MAIS jogadores = controla
    ↓
+1 ponto/segundo para time controlador
```

---

## 📊 Sistema de Pontuação Universal

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE PONTUAÇÃO GENÉRICO
//═══════════════════════════════════════════════════════════

function	script	BG_AddScore	{
	// getarg(0) = team_id
	// getarg(1) = pontos a adicionar
	// getarg(2) = razão
	
	.@team = getarg(0);
	.@points = getarg(1);
	.@reason$ = getarg(2, "");
	
	if (.@team == $@bg_blue) {
		$@blue_score += .@points;
		
		if (.@reason$ != "") {
			mapannounce strcharinfo(3), "Time AZUL: +" + .@points + " (" + .@reason$ + ")", bc_map | bc_blue;
		}
	}
	else if (.@team == $@bg_red) {
		$@red_score += .@points;
		
		if (.@reason$ != "") {
			mapannounce strcharinfo(3), "Time VERMELHO: +" + .@points + " (" + .@reason$ + ")", bc_map | bc_blue;
		}
	}
	
	// Atualizar placar visual
	bg_updatescore strcharinfo(3), $@blue_score, $@red_score;
	
	return 1;
}
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ Diferentes modos de BG  
✅ Capture the Flag completo  
✅ Sistema de drop de bandeira  
✅ Domination com pontos de captura  
✅ Pontuação automática  
✅ King of the Hill  
✅ Sistema de pontuação genérico  
✅ Condições de vitória variadas  

---

**[→ Próxima Aula: BG Recompensas](aula-10-bg-recompensas.md)**

[← Aula Anterior](aula-08-bg-teams.md) | [Voltar ao Módulo](README.md)

