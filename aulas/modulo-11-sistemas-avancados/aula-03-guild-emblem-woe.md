# Aula 03: Guild Emblem e War of Emperium (WoE)

## 🎯 Objetivo da Aula

Compreender o sistema de emblemas de guild, War of Emperium (WoE), castelos e sistemas de conquista territorial.

**Duração estimada:** 2 horas  
**Nível:** Avançado

---

## 📖 O Que É Guild Emblem?

**Guild Emblem** = Logo/símbolo visual da sua guild.

### Analogia do Mundo Real:

```
EMPRESAS TÊM LOGOS:
Nike → Swoosh
Apple → Maçã mordida
McDonald's → Arcos dourados

GUILDS TÊM EMBLEMS:
Aparece em:
- Janela de guild
- Sobre membros (castelos)
- Nos castelos conquistados
- Em equipamentos (Guild Banners)
```

### Por Que Emblems Existem?

**Identidade Visual:**
```
Guild sem emblem:
"Qual guild é essa?"
    ↓
Sem identidade visual ❌

Guild com emblem único:
Logo personalizado
    ↓
Reconhecimento imediato
    ↓
"Ah, é a guild X!" ✅
```

---

## 💡 Sistema de Emblem no rAthena

### Especificações Técnicas:

```
Formato: BMP (Bitmap)
Tamanho: 24x24 pixels
Cores: 256 cores (8-bit)
Localização: data/emblem/

Arquivo gerado:
emblem_<guild_id>.bmp

Exemplo:
emblem_12345.bmp = Emblem da guild ID 12345
```

### Como Funciona:

```
1. Guild Master cria imagem 24x24 BMP
    ↓
2. Carrega no cliente RO
    ↓
3. Cliente envia ao servidor
    ↓
4. Servidor salva em data/emblem/
    ↓
5. Todos veem o emblem
```

---

## 🏰 War of Emperium (WoE) - Conceitos

**WoE** = Guerra de conquista de castelos entre guilds.

### Como Funciona:

```
HORÁRIO DO WOE:
Servidor anuncia "WoE começou!"
    ↓
Castelos ficam vulneráveis
    ↓
Guilds atacam castelos
    ↓
Quebrar EMPERIUM = Conquista
    ↓
Guild conquista castelo
    ↓
Recebe benefícios/tesouro
    ↓
WoE termina → Castelo tranca
```

### Mapas de WoE:

```
PRONTERA (prtg_cas01 a prtg_cas05):
- 5 castelos em Prontera
- Diferentes dificuldades
- Recompensas variadas

GEFFEN (gefg_cas01 a gefg_cas05):
- 5 castelos em Geffen
- Castelos mágicos
- Drops de Geffen

PAYON (payg_cas01 a payg_cas05):
- 5 castelos em Payon
- Estilo oriental
- Drops de Payon

ALDEBARAN (aldeg_cas01 a aldeg_cas05):
- 5 castelos em Al De Baran
- Castelos tecnológicos
- Drops de Aldebaran
```

---

## 🎨 Comandos de WoE

### 1. `agitstart` / `agitend`

Iniciar/terminar WoE.

```javascript
// Iniciar WoE
agitstart;

// Terminar WoE
agitend;

// Verificar se WoE está ativo
if (agitcheck()) {
	mes "WoE está ativo!";
}
else {
	mes "WoE não está ativo.";
}
```

### 2. `gvgon` / `gvgoff`

Ativar/desativar modo GvG em um mapa.

```javascript
// Ativar GvG
gvgon "prtg_cas01";

// Desativar GvG
gvgoff "prtg_cas01";
```

### 3. `getcastledata` / `setcastledata`

Pegar/definir dados do castelo.

```javascript
getcastledata("castle_map", type)

Tipos:
1 = Guild ID dona do castelo
2 = Economy
3 = Defense
4 = Guardian 0 HP
5 = Guardian 1 HP
... (até guardian 7)
10 = Gate status
// etc...
```

**Exemplo:**
```javascript
// Ver quem é dono do castelo
.@owner_guild = getcastledata("prtg_cas01", 1);

if (.@owner_guild == 0) {
	mes "Castelo sem dono!";
}
else {
	mes "Dono: " + getguildname(.@owner_guild);
}
```

### 4. `flagemblem`

Exibir emblem da guild no objeto.

```javascript
// Em um NPC/Bandeira
flagemblem guild_id;

// Pega automaticamente o emblem da guild
```

---

## 🔧 NPC de Informações de WoE

```javascript
//═══════════════════════════════════════════════════════════
// WOE INFORMATION NPC
//═══════════════════════════════════════════════════════════

prontera,175,190,4	script	WoE Info	4_M_KNIGHT_BLACK	{
	
	mes "[WoE Information]";
	mes "^0000FFWar of Emperium^000000";
	mes "════════════════════";
	mes " ";
	
	// Verificar se WoE está ativo
	if (agitcheck()) {
		mes "Status: ^00FF00ATIVO^000000";
		mes " ";
		mes "WoE está acontecendo agora!";
		mes "Conquiste castelos para sua guild!";
	}
	else {
		mes "Status: ^FF0000INATIVO^000000";
		mes " ";
		mes "WoE não está ativo no momento.";
	}
	
	next;
	
	mes "[WoE Information]";
	mes "O que deseja saber?";
	next;
	
	switch (select("O que é WoE?:Ver Castelos:Ver Dono de Castelo:Minha Guild:Cancelar")) {
		case 1: goto L_WhatIsWoE;
		case 2: goto L_ViewCastles;
		case 3: goto L_ViewOwner;
		case 4: goto L_MyGuild;
		case 5: close;
	}

// ════════════════════════════════════════════════════════
// O QUE É WOE
// ════════════════════════════════════════════════════════

L_WhatIsWoE:
	mes "[WoE Information]";
	mes "^0000FFWar of Emperium^000000";
	mes " ";
	mes "É uma guerra entre guilds";
	mes "para conquistar castelos!";
	next;
	
	mes "[WoE Information]";
	mes "^FFD700Como funciona:^000000";
	mes " ";
	mes "1. WoE inicia no horário programado";
	mes "2. Guilds atacam castelos";
	mes "3. Destruir EMPERIUM = Conquista";
	mes "4. Guild ganha benefícios";
	mes "5. WoE termina → Castelo tranca";
	next;
	
	mes "[WoE Information]";
	mes "^FFD700Benefícios:^000000";
	mes " ";
	mes "• Treasure Chests (itens raros)";
	mes "• Guild Dungeon access";
	mes "• Prestígio e fama";
	mes "• Economia do castelo";
	close;

// ════════════════════════════════════════════════════════
// VER CASTELOS
// ════════════════════════════════════════════════════════

L_ViewCastles:
	mes "[WoE Information]";
	mes "Escolha uma região:";
	next;
	
	switch (select("Prontera:Geffen:Payon:Al De Baran:Voltar")) {
		case 1: .@region$ = "Prontera"; .@prefix$ = "prtg_cas"; break;
		case 2: .@region$ = "Geffen"; .@prefix$ = "gefg_cas"; break;
		case 3: .@region$ = "Payon"; .@prefix$ = "payg_cas"; break;
		case 4: .@region$ = "Al De Baran"; .@prefix$ = "aldeg_cas"; break;
		case 5: goto L_Start;
	}
	
	mes "[WoE Information]";
	mes "^0000FF" + .@region$ + "^000000";
	mes "════════════════════";
	mes " ";
	
	// Listar 5 castelos
	for (.@i = 1; .@i <= 5; .@i++) {
		.@castle$ = .@prefix$ + "0" + .@i;
		.@owner = getcastledata(.@castle$, 1);
		
		mes "^FFD700Castelo " + .@i + ":^000000";
		
		if (.@owner == 0) {
			mes "  Dono: ^FF0000Ninguém^000000";
		}
		else {
			mes "  Dono: ^00FF00" + getguildname(.@owner) + "^000000";
		}
		
		if (.@i < 5) mes " ";
	}
	
	close;

// ════════════════════════════════════════════════════════
// VER DONO DE CASTELO ESPECÍFICO
// ════════════════════════════════════════════════════════

L_ViewOwner:
	mes "[WoE Information]";
	mes "Digite o nome do mapa do castelo:";
	mes " ";
	mes "Exemplos:";
	mes "prtg_cas01";
	mes "gefg_cas03";
	mes "payg_cas05";
	next;
	
	input .@castle_map$;
	
	// Verificar se castelo existe
	.@owner = getcastledata(.@castle_map$, 1);
	
	if (.@owner == -1) {
		mes "[WoE Information]";
		mes "^FF0000Castelo não encontrado!^000000";
		mes " ";
		mes "Verifique o nome do mapa.";
		close;
	}
	
	mes "[WoE Information]";
	mes "Castelo: ^0000FF" + .@castle_map$ + "^000000";
	mes " ";
	
	if (.@owner == 0) {
		mes "Dono: ^FF0000Ninguém^000000";
		mes " ";
		mes "Este castelo está disponível";
		mes "para conquista!";
	}
	else {
		mes "Dono: ^00FF00" + getguildname(.@owner) + "^000000";
		mes "Guild Master: " + getguildinfo(1, .@owner);
		mes " ";
		
		// Economy e Defense
		.@economy = getcastledata(.@castle_map$, 2);
		.@defense = getcastledata(.@castle_map$, 3);
		
		mes "Economy: " + .@economy;
		mes "Defense: " + .@defense;
	}
	
	close;

// ════════════════════════════════════════════════════════
// MINHA GUILD
// ════════════════════════════════════════════════════════

L_MyGuild:
	.@guild_id = getcharid(2);
	
	if (.@guild_id == 0) {
		mes "[WoE Information]";
		mes "Você não está em uma guild!";
		close;
	}
	
	mes "[WoE Information]";
	mes "^0000FF" + getguildname(.@guild_id) + "^000000";
	mes "════════════════════";
	mes " ";
	
	// Verificar quantos castelos a guild tem
	.@castle_count = 0;
	
	// Arrays de castelos
	setarray .@castles$[0],
		"prtg_cas01", "prtg_cas02", "prtg_cas03", "prtg_cas04", "prtg_cas05",
		"gefg_cas01", "gefg_cas02", "gefg_cas03", "gefg_cas04", "gefg_cas05",
		"payg_cas01", "payg_cas02", "payg_cas03", "payg_cas04", "payg_cas05",
		"aldeg_cas01", "aldeg_cas02", "aldeg_cas03", "aldeg_cas04", "aldeg_cas05";
	
	mes "Castelos conquistados:";
	mes " ";
	
	for (.@i = 0; .@i < getarraysize(.@castles$); .@i++) {
		.@owner = getcastledata(.@castles$[.@i], 1);
		
		if (.@owner == .@guild_id) {
			.@castle_count++;
			mes "• ^00FF00" + .@castles$[.@i] + "^000000";
		}
	}
	
	if (.@castle_count == 0) {
		mes "^FF0000Nenhum castelo ainda!^000000";
		mes " ";
		mes "Participe do WoE para";
		mes "conquistar castelos!";
	}
	else {
		mes " ";
		mes "Total: ^00FF00" + .@castle_count + " castelo(s)^000000";
	}
	
	close;
}
```

---

## 🏰 Script de Controle de WoE

Sistema automático de WoE com horários:

```javascript
//═══════════════════════════════════════════════════════════
// AUTOMATIC WOE CONTROLLER
//═══════════════════════════════════════════════════════════

-	script	WoE_Controller	-1,{
end;

// ────────────────────────────────────
// INICIALIZAÇÃO
// ────────────────────────────────────

OnInit:
	// Configurar horários de WoE
	// Formato: "Dia|Hora Início|Hora Fim"
	
	// Exemplo: Quarta e Sábado, 20:00 às 22:00
	setarray .woe_times$[0],
		"3|20|22",  // Quarta (dia 3)
		"6|20|22";  // Sábado (dia 6)
	
	// Mapas de WoE
	setarray .woe_maps$[0],
		"prtg_cas01", "prtg_cas02", "prtg_cas03",
		"gefg_cas01", "gefg_cas02";
	
	// Verificar a cada minuto
	end;

// ────────────────────────────────────
// VERIFICAÇÃO A CADA MINUTO
// ────────────────────────────────────

OnMinute00:
OnMinute01:
OnMinute02:
// ... até OnMinute59

	// Pegar dia da semana e hora atual
	.@day = gettime(GETTIME_DAYOFWEEK);  // 0=Dom, 1=Seg, ..., 6=Sáb
	.@hour = gettime(GETTIME_HOUR);
	
	// Verificar se deve iniciar WoE
	for (.@i = 0; .@i < getarraysize(.woe_times$); .@i++) {
		// Separar dia|hora_inicio|hora_fim
		explode(.@parts$, .woe_times$[.@i], "|");
		
		.@woe_day = atoi(.@parts$[0]);
		.@start_hour = atoi(.@parts$[1]);
		.@end_hour = atoi(.@parts$[2]);
		
		// Verificar se é hora de iniciar
		if (.@day == .@woe_day && .@hour == .@start_hour && gettime(GETTIME_MINUTE) == 0) {
			donpcevent "WoE_Controller::OnWoEStart";
			end;
		}
		
		// Verificar se é hora de terminar
		if (.@day == .@woe_day && .@hour == .@end_hour && gettime(GETTIME_MINUTE) == 0) {
			donpcevent "WoE_Controller::OnWoEEnd";
			end;
		}
	}
	
	end;

// ────────────────────────────────────
// INICIAR WOE
// ────────────────────────────────────

OnWoEStart:
	// Ativar WoE
	agitstart;
	
	// Ativar GvG nos mapas
	for (.@i = 0; .@i < getarraysize(.woe_maps$); .@i++) {
		gvgon .woe_maps$[.@i];
	}
	
	// Anúncios
	announce "═══════════════════════════════", bc_all | bc_WoE;
	announce "WAR OF EMPERIUM INICIOU!", bc_all | bc_WoE;
	announce "Conquiste castelos para sua guild!", bc_all | bc_WoE;
	announce "═══════════════════════════════", bc_all | bc_WoE;
	
	end;

// ────────────────────────────────────
// TERMINAR WOE
// ────────────────────────────────────

OnWoEEnd:
	// Desativar WoE
	agitend;
	
	// Desativar GvG nos mapas
	for (.@i = 0; .@i < getarraysize(.woe_maps$); .@i++) {
		gvgoff .woe_maps$[.@i];
	}
	
	// Anúncios
	announce "═══════════════════════════════", bc_all | bc_WoE;
	announce "WAR OF EMPERIUM TERMINOU!", bc_all | bc_WoE;
	announce "Parabéns aos conquistadores!", bc_all | bc_WoE;
	announce "═══════════════════════════════", bc_all | bc_WoE;
	
	// Dar recompensas (implementar)
	donpcevent "WoE_Controller::OnGiveRewards";
	
	end;

// ────────────────────────────────────
// DAR RECOMPENSAS
// ────────────────────────────────────

OnGiveRewards:
	// Para cada castelo, dar treasure
	for (.@i = 0; .@i < getarraysize(.woe_maps$); .@i++) {
		.@owner = getcastledata(.woe_maps$[.@i], 1);
		
		if (.@owner > 0) {
			// Guild dona recebe treasure
			// (Implementação depende do sistema de treasure)
			announce "Guild " + getguildname(.@owner) + " recebe recompensas de " + .woe_maps$[.@i] + "!", bc_all | bc_blue;
		}
	}
	
	end;
}
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ O que é guild emblem e como funciona  
✅ Sistema de War of Emperium (WoE)  
✅ Comandos agitstart/agitend/agitcheck  
✅ Comandos gvgon/gvgoff  
✅ getcastledata para informações de castelos  
✅ Criar NPC de informações de WoE  
✅ Sistema automático de controle de WoE  
✅ Horários programados  
✅ Anúncios e recompensas  

---

## 🔜 Próxima Aula

Na próxima aula: **Guild vs Guild Systems** - sistemas avançados de GvG e batalhas de guild!

---

**[→ Próxima Aula: Guild vs Guild Systems](aula-04-gvg-systems.md)**

[← Aula Anterior](aula-02-guild-skills.md) | [Voltar ao Módulo](README.md)

