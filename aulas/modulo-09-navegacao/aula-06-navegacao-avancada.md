# Aula 06: Comandos de Navegação Avançados

## 🎯 Objetivo da Aula

Dominar comandos avançados de navegação: `warpparty`, `warpguild`, `areawarp`, `warppartner` e técnicas de teleporte em massa.

**Duração estimada:** 1 hora e 30 minutos  
**Nível:** Avançado

---

## 📖 Além do Warp Simples

Até agora usamos `warp` para teleportar **um jogador por vez**. Mas e se você quiser:

- Teleportar toda uma party?
- Teleportar toda uma guild?
- Teleportar todos em uma área?
- Teleportar casal (partner)?

Para isso existem comandos especializados!

---

## 👥 `warpparty` - Teleporte de Party

### O que é Party?

Party (grupo) é quando jogadores se juntam para caçar/quest juntos.

### Sintaxe:

```javascript
warpparty "mapa", x, y, party_id, "mapa_origem";
```

**Parâmetros:**
- `mapa`: Destino
- `x, y`: Coordenadas (0,0 = aleatório)
- `party_id`: ID da party
- `mapa_origem`: Warpar apenas membros neste mapa (opcional, use `""` para ignorar)

### Exemplo Básico:

```javascript
prontera,150,150,4	script	Party Warper	4_M_SAGE_C	{
	mes "[Party Warper]";
	mes "Teleporte em grupo!";
	next;
	
	// Verificar se está em party
	if (!getcharid(1)) {
		mes "[Party Warper]";
		mes "Você não está em uma party!";
		mes " ";
		mes "Crie ou entre em uma party primeiro.";
		close;
	}
	
	// Verificar se é líder
	if (!getpartyleader(getcharid(1), 2)) {
		mes "[Party Warper]";
		mes "Apenas o ^FF0000líder da party^000000";
		mes "pode usar este serviço!";
		close;
	}
	
	mes "[Party Warper]";
	mes "Deseja teleportar toda a party";
	mes "para Geffen?";
	next;
	
	if (select("Sim:Não") == 1) {
		.@party_id = getcharid(1);
		
		mes "[Party Warper]";
		mes "Teleportando party...";
		close2;
		
		// Warpar toda a party
		warpparty "geffen", 120, 100, .@party_id, "";
		
		// Anunciar
		announce "Party teleportada para Geffen!", bc_party | bc_blue;
		end;
	}
	
	close;
}
```

**Análise:**

1. **`getcharid(1)`** = retorna party ID (0 se não está em party)
2. **`getpartyleader()`** = verifica se é líder
3. **`warpparty()`** = teleporta TODOS os membros da party

---

## 🎓 Compreendendo `getcharid()`

Comando muito importante! Retorna IDs do jogador:

```javascript
getcharid(tipo);
```

**Tipos:**
- `0` = Character ID (padrão)
- `1` = Party ID
- `2` = Guild ID
- `3` = Account ID
- `4` = Battleground ID
- `5` = Clan ID

### Exemplos:

```javascript
// Ver se está em party
if (getcharid(1)) {
	mes "Você está em party!";
} else {
	mes "Você NÃO está em party!";
}

// Ver se está em guild
if (getcharid(2)) {
	mes "Você está em guild!";
} else {
	mes "Você NÃO está em guild!";
}
```

---

## 🏰 `warpguild` - Teleporte de Guild

Similar a `warpparty`, mas para guilds inteiras!

### Sintaxe:

```javascript
warpguild "mapa", x, y, guild_id;
```

### Exemplo:

```javascript
prontera,155,150,4	script	Guild Warper	4_M_BARBER	{
	mes "[Guild Warper]";
	mes "Teleporte de Guild!";
	next;
	
	// Verificar se está em guild
	if (!getcharid(2)) {
		mes "[Guild Warper]";
		mes "Você não está em uma guild!";
		close;
	}
	
	// Verificar se é Guild Master
	if (getguildmaster(getcharid(2)) != strcharinfo(0)) {
		mes "[Guild Warper]";
		mes "Apenas o ^FF0000Guild Master^000000";
		mes "pode teleportar a guild!";
		close;
	}
	
	mes "[Guild Warper]";
	mes "Deseja teleportar toda a guild";
	mes "para WoE Castle?";
	next;
	
	if (select("Sim:Não") == 1) {
		.@guild_id = getcharid(2);
		
		mes "[Guild Warper]";
		mes "Teleportando guild...";
		close2;
		
		warpguild "prtg_cas01", 100, 100, .@guild_id;
		
		announce "Guild teleportada!", bc_guild | bc_blue;
		end;
	}
	
	close;
}
```

**Novo comando:** `getguildmaster(guild_id)` = retorna nome do GM

---

## 🌐 `areawarp` - Teleporte por Área

Teleporta **todos os jogadores** em uma área específica!

### Sintaxe:

```javascript
areawarp "mapa_origem", x1, y1, x2, y2, "mapa_destino", dest_x, dest_y;
```

**Parâmetros:**
- `mapa_origem`: Mapa onde está a área
- `x1, y1, x2, y2`: Coordenadas da área (retângulo)
- `mapa_destino`: Para onde vai
- `dest_x, dest_y`: Coordenadas destino (0,0 = aleatório)

### Visualização da Área:

```
      y2 ┌────────────┐
         │            │
         │   ÁREA     │  ← Todos aqui dentro serão teleportados!
         │            │
      y1 └────────────┘
         x1          x2
```

### Exemplo Prático:

```javascript
//═══════════════════════════════════════════════════════════
// EVENTO: TELEPORTE EM MASSA
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Event Starter	4_M_SAGE_C	{
	if (getgmlevel() < 90) {
		mes "Acesso restrito!";
		close;
	}
	
	mes "[Event Starter]";
	mes "Iniciar evento de massa?";
	mes " ";
	mes "Todos em Prontera serão";
	mes "teleportados para arena!";
	next;
	
	if (select("Sim:Não") == 1) {
		announce "════════════════════════════════", bc_all | bc_yellow;
		announce "  ⚡ EVENTO EM 10 SEGUNDOS!", bc_all | bc_yellow;
		announce "════════════════════════════════", bc_all | bc_yellow;
		
		close2;
		
		sleep 10000;  // 10 segundos
		
		announce "Teleportando...", bc_all | bc_blue;
		
		// Teleportar TODOS de Prontera para arena
		areawarp "prontera", 0, 0, 400, 400, "pvp_y_1-1", 0, 0;
		
		announce "Evento iniciado! Boa sorte!", bc_all | bc_green;
		end;
	}
	
	close;
}
```

**Uso:** Eventos em massa, evacuação de mapas, transporte coletivo!

---

## 💑 `warppartner` - Teleporte do Parceiro

Teleporta você E seu partner (casamento) juntos!

### Sintaxe:

```javascript
warppartner "mapa", x, y;
```

### Exemplo Romântico:

```javascript
//═══════════════════════════════════════════════════════════
// TELEPORTE ROMÂNTICO
//═══════════════════════════════════════════════════════════

prontera,165,150,4	script	Cupido	4_F_VALKYRIE	{
	mes "[Cupido]";
	mes "Teleporte para casais!";
	next;
	
	// Verificar se é casado
	if (!ispartneron()) {
		mes "[Cupido]";
		mes "Você não está casado ou";
		mes "seu parceiro não está online!";
		close;
	}
	
	mes "[Cupido]";
	mes "Deseja ir com seu parceiro(a)";
	mes "para um local romântico?";
	next;
	
	if (select("Sim, vamos!:Não") == 1) {
		mes "[Cupido]";
		mes "Que lindo! ♥";
		mes "Teleportando vocês dois...";
		close2;
		
		// Teleportar casal
		warppartner "jawaii", 150, 150;
		
		announce strcharinfo(0) + " e " + getpartnerid() + " foram para Jawaii! ♥", bc_self | bc_pink;
		end;
	}
	
	close;
}
```

**Novos comandos:**
- `ispartneron()` = verifica se partner está online
- `getpartnerid()` = retorna CID do partner

---

## 🎯 Sistema Completo: Central de Transportes

Vamos integrar tudo em um sistema completo:

```javascript
//═══════════════════════════════════════════════════════════
// CENTRAL DE TRANSPORTES AVANÇADA
//═══════════════════════════════════════════════════════════

prontera,150,180,4	script	Central de Transportes	4_F_KAFRA6	{
	
	mes "[Central de Transportes]";
	mes "Bem-vindo!";
	mes " ";
	mes "Temos vários serviços:";
	next;
	
	while (1) {
		mes "[Central de Transportes]";
		mes "Escolha o serviço:";
		next;
		
		.@menu = select(
			"Teleporte Individual:"+
			"Teleporte de Party:"+
			"Teleporte de Guild:"+
			"Teleporte com Parceiro:"+
			"Ver Informações:"+
			"Sair"
		);
		
		switch (.@menu) {
			case 1:  // Individual
				callsub(L_Individual);
				break;
				
			case 2:  // Party
				callsub(L_Party);
				break;
				
			case 3:  // Guild
				callsub(L_Guild);
				break;
				
			case 4:  // Partner
				callsub(L_Partner);
				break;
				
			case 5:  // Info
				callsub(L_Info);
				break;
				
			case 6:  // Sair
				mes "[Central de Transportes]";
				mes "Obrigado pela visita!";
				close;
		}
	}

// ═══════════════════════════════════════
// TELEPORTE INDIVIDUAL
// ═══════════════════════════════════════
L_Individual:
	mes "[Teleporte Individual]";
	mes "Para onde deseja ir?";
	next;
	
	switch(select("Prontera:Geffen:Payon:Cancelar")) {
		case 1:
			mes "Indo para Prontera...";
			close2;
			warp "prontera", 150, 150;
			end;
			
		case 2:
			mes "Indo para Geffen...";
			close2;
			warp "geffen", 120, 100;
			end;
			
		case 3:
			mes "Indo para Payon...";
			close2;
			warp "payon", 152, 75;
			end;
			
		case 4:
			return;
	}

// ═══════════════════════════════════════
// TELEPORTE DE PARTY
// ═══════════════════════════════════════
L_Party:
	mes "[Teleporte de Party]";
	
	// Verificações
	if (!getcharid(1)) {
		mes "Você não está em uma party!";
		next;
		return;
	}
	
	if (!getpartyleader(getcharid(1), 2)) {
		mes "Apenas o líder pode teleportar a party!";
		mes " ";
		mes "Líder atual: ^0000FF" + getpartyleader(getcharid(1)) + "^000000";
		next;
		return;
	}
	
	// Menu de destinos
	mes "Teleportar party para:";
	next;
	
	switch(select("Dungeon:Cidade:Cancelar")) {
		case 1:
			mes "Teleportando party para dungeon...";
			close2;
			warpparty "pay_dun00", 0, 0, getcharid(1), "";
			end;
			
		case 2:
			mes "Teleportando party para Prontera...";
			close2;
			warpparty "prontera", 150, 150, getcharid(1), "";
			end;
			
		case 3:
			return;
	}

// ═══════════════════════════════════════
// TELEPORTE DE GUILD
// ═══════════════════════════════════════
L_Guild:
	mes "[Teleporte de Guild]";
	
	if (!getcharid(2)) {
		mes "Você não está em uma guild!";
		next;
		return;
	}
	
	if (getguildmaster(getcharid(2)) != strcharinfo(0)) {
		mes "Apenas o Guild Master pode teleportar!";
		mes " ";
		mes "Guild Master: ^0000FF" + getguildmaster(getcharid(2)) + "^000000";
		next;
		return;
	}
	
	mes "Teleportar guild para WoE Castle?";
	next;
	
	if (select("Sim:Não") == 1) {
		mes "Teleportando guild...";
		close2;
		warpguild "prtg_cas01", 100, 100, getcharid(2);
		end;
	}
	
	return;

// ═══════════════════════════════════════
// TELEPORTE COM PARCEIRO
// ═══════════════════════════════════════
L_Partner:
	mes "[Teleporte Romântico]";
	
	if (!ispartneron()) {
		mes "Você não está casado ou";
		mes "seu parceiro não está online!";
		next;
		return;
	}
	
	mes "Ir para Jawaii com seu parceiro(a)?";
	next;
	
	if (select("Sim ♥:Não") == 1) {
		mes "Que lindo! Teleportando...";
		close2;
		warppartner "jawaii", 150, 150;
		end;
	}
	
	return;

// ═══════════════════════════════════════
// INFORMAÇÕES
// ═══════════════════════════════════════
L_Info:
	mes "[Informações]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^0000FFSeu Status:^000000";
	mes "Party: " + (getcharid(1) ? "Sim" : "Não");
	mes "Guild: " + (getcharid(2) ? "Sim" : "Não");
	mes "Casado: " + (getpartnerid() ? "Sim" : "Não");
	mes " ";
	
	if (getcharid(1)) {
		mes "Líder: " + getpartyleader(getcharid(1));
	}
	
	if (getcharid(2)) {
		mes "GM: " + getguildmaster(getcharid(2));
	}
	
	next;
	return;
}
```

---

## 💡 Comandos Auxiliares Importantes

### 1. `getmapusers("mapa")`

Retorna quantos jogadores há no mapa:

```javascript
.@count = getmapusers("prontera");
mes "Jogadores em Prontera: " + .@count;
```

### 2. `getareausers("mapa", x1, y1, x2, y2)`

Retorna quantos jogadores em uma área:

```javascript
.@count = getareausers("prontera", 100, 100, 200, 200);
mes "Jogadores na área: " + .@count;
```

### 3. `getpartymember(party_id)`

Lista membros da party:

```javascript
getpartymember getcharid(1);

for (.@i = 0; .@i < $@partymembercount; .@i++) {
	mes "Membro " + (.@i + 1) + ": " + $@partymembername$[.@i];
}
```

---

## ⚠️ Cuidados Importantes

### 1. Sempre Verificar Permissões

```javascript
// Verificar se é líder ANTES de warpar
if (!getpartyleader(getcharid(1), 2)) {
	mes "Sem permissão!";
	close;
}
```

### 2. Confirmar Antes de Teleporte em Massa

```javascript
// SEMPRE pedir confirmação
mes "Teleportar TODOS?";
if (select("Sim:Não") == 2) return;
```

### 3. Avisar Antes de Teleportar

```javascript
// Dar tempo para jogadores se prepararem
announce "Teleporte em 10 segundos!", bc_all;
sleep 10000;
areawarp ...
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ `warpparty` para teleportar parties  
✅ `warpguild` para teleportar guilds  
✅ `areawarp` para teleportar por área  
✅ `warppartner` para teleportar casais  
✅ `getcharid()` para obter IDs  
✅ Verificações de permissão (líder, GM)  
✅ Sistema completo de transportes  
✅ Comandos auxiliares úteis  

---

## 🔜 Próxima Aula

Na próxima aula vamos aprender sobre **Mapflags e Restrições**, incluindo como bloquear teleporte, PvP, morte e muito mais!

---

**[→ Próxima Aula: Mapflags](aula-07-mapflags.md)**

[← Aula Anterior](aula-05-savepoint.md) | [Voltar ao Módulo](README.md)

