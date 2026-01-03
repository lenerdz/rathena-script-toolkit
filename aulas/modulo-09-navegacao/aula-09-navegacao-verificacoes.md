# Aula 09: Navegação com Verificações e Requisitos

## 🎯 Objetivo da Aula

Criar sistemas de navegação inteligentes que verificam múltiplas condições (nível, quest, item, horário) antes de permitir teleporte.

**Duração estimada:** 1 hora e 30 minutos  
**Nível:** Avançado

---

## 📖 Por que Verificações são Importantes?

### Problema: Teleporte Sem Controle

Imagine permitir qualquer jogador ir para qualquer lugar:

```javascript
// RUIM - Sem verificações
prontera,150,150,4	script	Bad Warper	4_M_SAGE_C	{
	warp "pvp_arena", 50, 50;  // ❌ Level 1 vai para PvP?
	end;
}
```

**Consequências:**
- Novatos em áreas perigosas
- Players sem quest acessando recompensas
- Desequilíbrio do jogo
- Exploits e trapaças

### Solução: Sistema de Verificações

```javascript
// BOM - Com verificações
prontera,150,150,4	script	Smart Warper	4_M_SAGE_C	{
	// Verificar nível
	if (BaseLevel < 50) {
		mes "Nível mínimo: 50";
		close;
	}
	
	// Verificar quest
	if (checkquest(1000) != 2) {
		mes "Complete a quest primeiro!";
		close;
	}
	
	// Tudo OK!
	warp "pvp_arena", 50, 50;
	end;
}
```

**Benefícios:**
- Progressão natural
- Desafios apropriados
- Economia balanceada
- Experiência justa

---

## 🎓 Tipos de Verificações

Vamos explorar cada tipo em profundidade:

### 1. Verificação de Nível

#### Base Level (Nível Base)

```javascript
if (BaseLevel < nivel_minimo) {
	// Não atende requisito
}
```

**Exemplo Completo:**

```javascript
prontera,150,150,4	script	Level Gate	4_M_SAGE_C	{
	mes "[Level Gate]";
	mes "Teleporte para Área Avançada";
	next;
	
	.@required_level = 75;
	
	mes "[Level Gate]";
	mes "Requisito: Base Level ^FF0000" + .@required_level + "^000000";
	mes "Seu level: ^0000FF" + BaseLevel + "^000000";
	next;
	
	if (BaseLevel < .@required_level) {
		mes "[Level Gate]";
		mes "^FF0000Acesso Negado!^000000";
		mes " ";
		mes "Você precisa de mais:";
		mes "^FF0000" + (.@required_level - BaseLevel) + " níveis^000000";
		mes " ";
		mes "Continue treinando!";
		close;
	}
	
	mes "[Level Gate]";
	mes "^00FF00Requisito Atendido!^000000";
	mes " ";
	mes "Teleportar para área avançada?";
	next;
	
	if (select("Sim:Não") == 1) {
		mes "Teleportando...";
		close2;
		warp "advanced_area", 100, 100;
		end;
	}
	
	close;
}
```

#### Job Level (Nível de Classe)

```javascript
if (JobLevel < 40) {
	mes "Job Level mínimo: 40";
	close;
}
```

#### Combinado (Base E Job)

```javascript
if (BaseLevel < 99 || JobLevel < 50) {
	mes "Requisitos:";
	mes "• Base Level 99";
	mes "• Job Level 50";
	close;
}
```

### 2. Verificação de Quest

```javascript
// checkquest(quest_id) retorna:
// -1 = Quest não iniciada
//  0 = Quest em progresso (não completada)
//  1 = Quest completada mas não entregue
//  2 = Quest completa E entregue (done)
```

**Exemplo Detalhado:**

```javascript
prontera,155,150,4	script	Quest Gate	4_F_SISTER	{
	mes "[Quest Gate]";
	mes "Área restrita para quem";
	mes "completou a Quest Principal!";
	next;
	
	.@quest_id = 1000;  // ID da quest
	.@quest_status = checkquest(.@quest_id);
	
	mes "[Quest Gate]";
	mes "Status da Quest:";
	mes " ";
	
	switch (.@quest_status) {
		case -1:
			mes "Status: ^FF0000Não Iniciada^000000";
			mes " ";
			mes "Você precisa iniciar a quest";
			mes "com o NPC Questmaster!";
			close;
			
		case 0:
		case 1:
			mes "Status: ^FF8000Em Progresso^000000";
			mes " ";
			mes "Complete e entregue a quest";
			mes "antes de acessar esta área!";
			close;
			
		case 2:
			mes "Status: ^00FF00Completa!^000000";
			mes " ";
			mes "Requisito atendido!";
			break;
	}
	
	next;
	
	mes "[Quest Gate]";
	mes "Teleportar para área especial?";
	next;
	
	if (select("Sim:Não") == 1) {
		mes "Acesso liberado!";
		close2;
		warp "special_area", 50, 50;
		end;
	}
	
	close;
}
```

### 3. Verificação de Item

#### Verificar Posse

```javascript
if (countitem(ItemID) == 0) {
	mes "Você não possui o item necessário!";
	close;
}
```

#### Verificar Quantidade

```javascript
.@required_amount = 10;

if (countitem(909) < .@required_amount) {  // 909 = Jellopy
	mes "Você precisa de " + .@required_amount + " Jellopy!";
	mes "Você tem apenas: " + countitem(909);
	close;
}
```

**Exemplo Completo - Teleporte com Consumo de Item:**

```javascript
prontera,160,150,4	script	Ticket Warper	4_M_BARBER	{
	mes "[Ticket Warper]";
	mes "Teleporte Premium!";
	next;
	
	.@ticket_id = 7059;  // Warp Free Ticket
	.@ticket_name$ = "Warp Free Ticket";
	
	mes "[Ticket Warper]";
	mes "Requisito:";
	mes "^0000FF1x " + .@ticket_name$ + "^000000";
	mes " ";
	mes "Você possui: ^00FF00" + countitem(.@ticket_id) + "^000000";
	next;
	
	if (countitem(.@ticket_id) == 0) {
		mes "[Ticket Warper]";
		mes "^FF0000Você não possui o ticket!^000000";
		mes " ";
		mes "Compre na Kafra Shop!";
		close;
	}
	
	mes "[Ticket Warper]";
	mes "Para onde deseja ir?";
	next;
	
	switch(select("Dungeon A:Dungeon B:Boss Room:Cancelar")) {
		case 1:
			.@dest_map$ = "dun_a";
			.@dest_x = 100;
			.@dest_y = 100;
			.@dest_name$ = "Dungeon A";
			break;
			
		case 2:
			.@dest_map$ = "dun_b";
			.@dest_x = 150;
			.@dest_y = 150;
			.@dest_name$ = "Dungeon B";
			break;
			
		case 3:
			.@dest_map$ = "boss_room";
			.@dest_x = 50;
			.@dest_y = 50;
			.@dest_name$ = "Boss Room";
			break;
			
		case 4:
			mes "Cancelado.";
			close;
	}
	
	mes "[Ticket Warper]";
	mes "Destino: ^0000FF" + .@dest_name$ + "^000000";
	mes " ";
	mes "O ticket será consumido.";
	mes "Confirmar?";
	next;
	
	if (select("Sim:Não") == 2) {
		mes "Cancelado.";
		close;
	}
	
	// Consumir ticket
	delitem .@ticket_id, 1;
	
	mes "[Ticket Warper]";
	mes "Ticket consumido!";
	mes "Teleportando...";
	close2;
	
	warp .@dest_map$, .@dest_x, .@dest_y;
	end;
}
```

### 4. Verificação de Zeny

```javascript
.@required_zeny = 50000;

if (Zeny < .@required_zeny) {
	mes "Dinheiro insuficiente!";
	mes "Necessário: " + .@required_zeny + " Zeny";
	mes "Você tem: " + Zeny + " Zeny";
	close;
}

// Cobrar
Zeny -= .@required_zeny;
```

### 5. Verificação de Classe/Job

```javascript
// Verificar job específico
if (Class == Job_Knight) {
	mes "Bem-vindo, Cavaleiro!";
}

// Verificar se é 2nd class
if (Class >= Job_Knight && Class <= Job_Crusader2) {
	mes "Você é 2nd class!";
}

// Verificar se é Transcendente
if (Upper == 1) {
	mes "Você é Transcendente!";
}
```

**Exemplo - Portal Exclusivo por Classe:**

```javascript
prontera,165,150,4	script	Class Gate	4_M_SAGE_C	{
	mes "[Class Gate]";
	mes "Portal Exclusivo para Magos!";
	next;
	
	// Verificar se é Mage ou High Wizard
	if (Class != Job_Mage && Class != Job_Wizard && 
	    Class != Job_High_Wizard) {
		mes "[Class Gate]";
		mes "^FF0000Acesso Negado!^000000";
		mes " ";
		mes "Apenas classes mágicas";
		mes "podem usar este portal.";
		mes " ";
		mes "Sua classe: ^0000FF" + jobname(Class) + "^000000";
		close;
	}
	
	mes "[Class Gate]";
	mes "^00FF00Acesso Liberado!^000000";
	mes "Bem-vindo, " + jobname(Class) + "!";
	next;
	
	warp "mage_guild", 50, 50;
	end;
}
```

### 6. Verificação de Horário

```javascript
// gettime(tipo)
// 1 = Segundo (0-59)
// 2 = Minuto (0-59)
// 3 = Hora (0-23)
// 4 = Dia da semana (0=Dom, 6=Sáb)
// 5 = Dia do mês (1-31)
// 6 = Mês (1-12)
// 7 = Ano (ex: 2024)
// 8 = Dia do ano (1-366)
```

**Exemplo - Portal que só funciona em certos horários:**

```javascript
prontera,170,150,4	script	Time Gate	4_F_SISTER	{
	mes "[Time Gate]";
	mes "Portal Temporizado!";
	next;
	
	.@current_hour = gettime(3);
	
	mes "[Time Gate]";
	mes "Hora atual: ^0000FF" + .@current_hour + ":00^000000";
	mes " ";
	mes "Horário de funcionamento:";
	mes "^00FF0020:00 às 23:59^000000";
	next;
	
	// Verificar se está no horário (20h às 23h)
	if (.@current_hour < 20 || .@current_hour > 23) {
		mes "[Time Gate]";
		mes "^FF0000Portal Fechado!^000000";
		mes " ";
		
		if (.@current_hour < 20) {
			.@hours_left = 20 - .@current_hour;
			mes "Abre em: ^FF0000" + .@hours_left + " horas^000000";
		} else {
			mes "Fechado até amanhã às 20:00!";
		}
		
		close;
	}
	
	mes "[Time Gate]";
	mes "^00FF00Portal Aberto!^000000";
	mes "Teleportar para Área Noturna?";
	next;
	
	if (select("Sim:Não") == 1) {
		warp "night_area", 100, 100;
		end;
	}
	
	close;
}
```

### 7. Verificação de Guild

```javascript
// Verificar se está em guild
if (!getcharid(2)) {
	mes "Você não está em uma guild!";
	close;
}

// Verificar guild específica
.@guild_id = getcharid(2);
if (getguildname(.@guild_id) != "MyGuild") {
	mes "Apenas membros da guild 'MyGuild'!";
	close;
}

// Verificar se é Guild Master
if (getguildmaster(getcharid(2)) != strcharinfo(0)) {
	mes "Apenas o Guild Master pode acessar!";
	close;
}
```

---

## 🎨 Sistema Completo: Verificação Múltipla

Vamos criar um warper que combina TODAS as verificações:

```javascript
//═══════════════════════════════════════════════════════════
// WARPER COM VERIFICAÇÕES MÚLTIPLAS
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Ultimate Warper	4_M_SAGE_C	{
	
	mes "[Ultimate Warper]";
	mes "Sistema de Teleporte Avançado";
	mes "com múltiplas verificações!";
	next;
	
	mes "[Ultimate Warper]";
	mes "Para onde deseja ir?";
	next;
	
	switch(select(
		"Área Iniciante:"+
		"Área Intermediária:"+
		"Área Avançada:"+
		"Área VIP:"+
		"Informações"
	)) {
		case 1:  // Iniciante (sem requisitos)
			callsub(L_WarpBeginner);
			break;
			
		case 2:  // Intermediária (level + quest)
			callsub(L_WarpIntermediate);
			break;
			
		case 3:  // Avançada (level + quest + item)
			callsub(L_WarpAdvanced);
			break;
			
		case 4:  // VIP (tudo + horário)
			callsub(L_WarpVIP);
			break;
			
		case 5:  // Info
			callsub(L_ShowInfo);
			break;
	}
	
	close;

// ═══════════════════════════════════════
// ÁREA INICIANTE
// ═══════════════════════════════════════
L_WarpBeginner:
	mes "[Ultimate Warper]";
	mes "^00FF00Área Iniciante^000000";
	mes "Sem requisitos!";
	next;
	
	warp "beginner_area", 100, 100;
	end;

// ═══════════════════════════════════════
// ÁREA INTERMEDIÁRIA
// ═══════════════════════════════════════
L_WarpIntermediate:
	mes "[Ultimate Warper]";
	mes "^0080FFÁrea Intermediária^000000";
	mes " ";
	mes "Requisitos:";
	mes "• Base Level 50+";
	mes "• Quest 1000 completa";
	next;
	
	// Verificar level
	if (BaseLevel < 50) {
		mes "[Ultimate Warper]";
		mes "^FF0000Requisito não atendido!^000000";
		mes " ";
		mes "Base Level insuficiente:";
		mes "Necessário: 50";
		mes "Você tem: " + BaseLevel;
		return;
	}
	
	// Verificar quest
	if (checkquest(1000) != 2) {
		mes "[Ultimate Warper]";
		mes "^FF0000Requisito não atendido!^000000";
		mes " ";
		mes "Complete a Quest 1000!";
		return;
	}
	
	mes "[Ultimate Warper]";
	mes "^00FF00Todos os requisitos atendidos!^000000";
	mes "Teleportar?";
	next;
	
	if (select("Sim:Não") == 1) {
		warp "inter_area", 150, 150;
		end;
	}
	
	return;

// ═══════════════════════════════════════
// ÁREA AVANÇADA
// ═══════════════════════════════════════
L_WarpAdvanced:
	mes "[Ultimate Warper]";
	mes "^FF8000Área Avançada^000000";
	mes " ";
	mes "Requisitos:";
	mes "• Base Level 75+";
	mes "• Job Level 40+";
	mes "• Quest 2000 completa";
	mes "• 1x Warp Ticket";
	mes "• 10,000 Zeny";
	next;
	
	// Array de verificações
	setarray .@checks_passed[0], 0, 0, 0, 0, 0;
	setarray .@check_names$[0],
		"Base Level 75+",
		"Job Level 40+",
		"Quest 2000",
		"Warp Ticket",
		"10,000 Zeny";
	
	// Verificar cada requisito
	if (BaseLevel >= 75) .@checks_passed[0] = 1;
	if (JobLevel >= 40) .@checks_passed[1] = 1;
	if (checkquest(2000) == 2) .@checks_passed[2] = 1;
	if (countitem(7059) >= 1) .@checks_passed[3] = 1;
	if (Zeny >= 10000) .@checks_passed[4] = 1;
	
	// Mostrar status
	mes "[Status dos Requisitos]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	
	.@all_passed = 1;
	for (.@i = 0; .@i < 5; .@i++) {
		if (.@checks_passed[.@i]) {
			mes "✓ ^00FF00" + .@check_names$[.@i] + "^000000";
		} else {
			mes "✗ ^FF0000" + .@check_names$[.@i] + "^000000";
			.@all_passed = 0;
		}
	}
	
	next;
	
	if (!.@all_passed) {
		mes "[Ultimate Warper]";
		mes "^FF0000Requisitos não atendidos!^000000";
		mes " ";
		mes "Complete todos os requisitos";
		mes "para acessar esta área.";
		return;
	}
	
	mes "[Ultimate Warper]";
	mes "^00FF00Todos os requisitos OK!^000000";
	mes " ";
	mes "O ticket e 10k Zeny serão";
	mes "consumidos. Confirmar?";
	next;
	
	if (select("Sim:Não") == 2) {
		mes "Cancelado.";
		return;
	}
	
	// Consumir recursos
	delitem 7059, 1;
	Zeny -= 10000;
	
	mes "Teleportando...";
	close2;
	warp "advanced_area", 200, 200;
	end;

// ═══════════════════════════════════════
// ÁREA VIP
// ═══════════════════════════════════════
L_WarpVIP:
	mes "[Ultimate Warper]";
	mes "^FF0000Área VIP^000000";
	mes " ";
	mes "Requisitos:";
	mes "• Base Level 99";
	mes "• Job Level 50";
	mes "• Status VIP ativo";
	mes "• Horário: 18:00-23:00";
	next;
	
	// Verificar level
	if (BaseLevel < 99 || JobLevel < 50) {
		mes "[Ultimate Warper]";
		mes "^FF0000Nível insuficiente!^000000";
		return;
	}
	
	// Verificar VIP
	if (#vip_status == 0) {
		mes "[Ultimate Warper]";
		mes "^FF0000Você não é VIP!^000000";
		mes " ";
		mes "Adquira o status VIP para";
		mes "acessar áreas exclusivas!";
		return;
	}
	
	// Verificar horário
	.@hour = gettime(3);
	if (.@hour < 18 || .@hour > 23) {
		mes "[Ultimate Warper]";
		mes "^FF0000Fora do horário!^000000";
		mes " ";
		mes "Área VIP aberta apenas das";
		mes "18:00 às 23:00.";
		mes " ";
		mes "Hora atual: " + .@hour + ":00";
		return;
	}
	
	mes "[Ultimate Warper]";
	mes "^00FF00Acesso VIP Liberado!^000000";
	mes "Bem-vindo à área exclusiva!";
	close2;
	
	warp "vip_area", 50, 50;
	end;

// ═══════════════════════════════════════
// INFORMAÇÕES
// ═══════════════════════════════════════
L_ShowInfo:
	mes "[Informações]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Área Iniciante^000000";
	mes "• Sem requisitos";
	mes " ";
	mes "^0080FFÁrea Intermediária^000000";
	mes "• Base Level 50+";
	mes "• Quest 1000";
	mes " ";
	mes "^FF8000Área Avançada^000000";
	mes "• Base Level 75+";
	mes "• Job Level 40+";
	mes "• Quest 2000";
	mes "• Warp Ticket";
	mes "• 10,000 Zeny";
	mes " ";
	mes "^FF0000Área VIP^000000";
	mes "• Base 99 / Job 50";
	mes "• Status VIP";
	mes "• Horário: 18-23h";
	return;
}
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ Por que verificações são essenciais  
✅ Verificar nível (Base/Job)  
✅ Verificar quests com `checkquest()`  
✅ Verificar itens e consumi-los  
✅ Verificar Zeny e cobrar  
✅ Verificar classe/job  
✅ Verificar horário com `gettime()`  
✅ Verificar guild e permissões  
✅ Criar sistema com verificações múltiplas  
✅ Feedback claro ao jogador  

---

## 🔜 Próxima Aula

Na próxima aula vamos aprender sobre **Cooldown de Teleporte**, criando sistemas que limitam frequência de uso!

---

**[→ Próxima Aula: Cooldown de Teleporte](aula-10-cooldown.md)**

[← Aula Anterior](aula-08-getmapxy.md) | [Voltar ao Módulo](README.md)

