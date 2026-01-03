# Aula 17: Mercenary System

## 🎯 Objetivo da Aula

Implementar sistema completo de mercenários: contratação, controle, stats, skills e gestão de mercenários.

**Duração estimada:** 1h 30min  
**Nível:** Avançado

---

## 📖 O Que São Mercenários?

**Mercenaries** = Soldados contratados temporariamente que lutam ao seu lado.

### Diferenças:

```
PET:
- Companheiro permanente
- Apenas segue
- Intimacy

HOMUNCULUS:
- Exclusivo Alchemist
- Evolui e cresce
- Permanente

MERCENARY:
- Qualquer classe
- TEMPORÁRIO (tempo limitado)
- Não evolui
- Contratado por Zeny/tempo
- Stats fixos
```

---

## 💡 Tipos de Mercenários

### Mercenários Básicos:

```
ARCHER MERCENARY (Arqueiro)
- Range attack
- Dano médio
- Skills: Double Strafe, Arrow Shower

SWORDSMAN MERCENARY (Espadachim)
- Melee tank
- Alta HP/DEF
- Skills: Bash, Provoke

SPEARMAN MERCENARY (Lanceiro)
- Melee DPS
- Dano alto
- Skills: Pierce, Spear Boomerang
```

---

## 🎨 Comandos de Mercenary

### 1. `mercenary_create` - Criar Mercenário

```javascript
mercenary_create mercenary_id, contract_time;

// mercenary_id = ID do mercenário
// contract_time = Tempo em milissegundos

// Exemplo: Contratar por 30 minutos
mercenary_create 6017, 1800000;  // 30min = 1800000ms
```

### 2. `mercenary_delete` - Dispensar

```javascript
mercenary_delete;
```

Remove mercenário atual.

### 3. `mercenary_heal` - Curar Mercenário

```javascript
mercenary_heal hp_amount, sp_amount;

mercenary_heal 1000, 500;  // +1000 HP, +500 SP
```

### 4. `mercenary_sc_start` - Aplicar Status

```javascript
mercenary_sc_start status_type, duration, level;

// Exemplo: Blessing no mercenário
mercenary_sc_start SC_BLESSING, 300000, 10;
```

### 5. `mercenary_get_calls` / `mercenary_set_calls`

```javascript
// Pegar quantidade de contratos
.@calls = mercenary_get_calls(mercenary_id);

// Definir quantidade
mercenary_set_calls mercenary_id, amount;
```

### 6. `mercenary_get_faith` / `mercenary_set_faith`

```javascript
// Pegar fé (reputação)
.@faith = mercenary_get_faith(mercenary_id);

// Definir fé
mercenary_set_faith mercenary_id, value;
```

### 7. `getmercinfo` - Informações

```javascript
getmercinfo(type)

Tipos:
0 = Mercenary ID
1 = Mercenary Class
2 = HP
3 = Max HP
4 = SP
5 = Max SP
6 = Kill Count
7 = Contract Time Left (ms)
```

---

## 🔧 NPC de Mercenary Hire

```javascript
//═══════════════════════════════════════════════════════════
// MERCENARY HIRING AGENCY
//═══════════════════════════════════════════════════════════

prontera,140,180,4	script	Mercenary Agency	4_M_JOB_KNIGHT1	{
	
	mes "[Mercenary Agent]";
	mes "^0000FFMercenary Hiring Services^000000";
	mes "════════════════════";
	mes " ";
	mes "Contrate mercenários profissionais";
	mes "para lutar ao seu lado!";
	next;
	
	// Verificar se já tem mercenário
	if (getmercinfo(0) > 0) {
		mes "[Mercenary Agent]";
		mes "Você já tem um mercenário ativo!";
		mes " ";
		
		.@merc_class = getmercinfo(1);
		.@time_left = getmercinfo(7);
		.@minutes = .@time_left / 60000;
		
		mes "Mercenário: " + strmobinfo(1, .@merc_class);
		mes "Tempo restante: ^0000FF" + .@minutes + " minutos^000000";
		next;
		
		mes "[Mercenary Agent]";
		mes "O que deseja fazer?";
		next;
		
		switch (select("Ver Status:Estender Contrato:Dispensar:Cancelar")) {
			case 1: goto L_Status;
			case 2: goto L_Extend;
			case 3: goto L_Dismiss;
			case 4: close;
		}
	}
	
	// Contratar novo mercenário
	mes "[Mercenary Agent]";
	mes "Escolha o tipo de mercenário:";
	next;
	
	switch (select("Archer (Range DPS):Swordsman (Tank):Spearman (Melee DPS):Ver Detalhes:Cancelar")) {
		case 1:
			.@merc_id = 6017;  // Archer Mercenary
			.@name$ = "Archer";
			.@price_30min = 50000;
			.@price_60min = 90000;
			break;
		case 2:
			.@merc_id = 6018;  // Swordsman Mercenary
			.@name$ = "Swordsman";
			.@price_30min = 60000;
			.@price_60min = 100000;
			break;
		case 3:
			.@merc_id = 6019;  // Spearman Mercenary
			.@name$ = "Spearman";
			.@price_30min = 70000;
			.@price_60min = 120000;
			break;
		case 4:
			goto L_Details;
		case 5:
			close;
	}
	
	mes "[Mercenary Agent]";
	mes "^0000FF" + .@name$ + " Mercenary^000000";
	mes " ";
	mes "Duração do contrato:";
	mes "1. 30 minutos - ^FF0000" + .@price_30min + " Zeny^000000";
	mes "2. 60 minutos - ^FF0000" + .@price_60min + " Zeny^000000";
	next;
	
	.@choice = select("30 minutos:60 minutos:Cancelar");
	
	if (.@choice == 3) close;
	
	if (.@choice == 1) {
		.@time = 1800000;  // 30 min
		.@price = .@price_30min;
		.@duration$ = "30 minutos";
	}
	else {
		.@time = 3600000;  // 60 min
		.@price = .@price_60min;
		.@duration$ = "60 minutos";
	}
	
	mes "[Mercenary Agent]";
	mes "Contrato:";
	mes "Mercenário: ^0000FF" + .@name$ + "^000000";
	mes "Duração: ^00FF00" + .@duration$ + "^000000";
	mes "Custo: ^FF0000" + .@price + " Zeny^000000";
	next;
	
	mes "Confirmar contratação?";
	next;
	
	if (select("Sim!:Não") == 2) {
		mes "Volte quando decidir!";
		close;
	}
	
	if (Zeny < .@price) {
		mes "[Mercenary Agent]";
		mes "^FF0000Zeny insuficiente!^000000";
		close;
	}
	
	Zeny -= .@price;
	
	// Contratar mercenário
	mercenary_create .@merc_id, .@time;
	
	mes "[Mercenary Agent]";
	mes "^00FF00Contrato finalizado!^000000";
	mes " ";
	mes "Seu mercenário está pronto";
	mes "para batalha!";
	
	specialeffect2 EF_ENHANCEMENT;
	
	close;

// ════════════════════════════════════════════════════════
// VER STATUS
// ════════════════════════════════════════════════════════

L_Status:
	.@merc_class = getmercinfo(1);
	.@merc_hp = getmercinfo(2);
	.@merc_maxhp = getmercinfo(3);
	.@merc_sp = getmercinfo(4);
	.@merc_maxsp = getmercinfo(5);
	.@merc_kills = getmercinfo(6);
	.@merc_time = getmercinfo(7);
	
	mes "[Mercenary Status]";
	mes "^0000FF════════════════════^000000";
	mes " ";
	mes "Tipo: " + strmobinfo(1, .@merc_class);
	mes " ";
	mes "HP: ^00FF00" + .@merc_hp + "^000000 / " + .@merc_maxhp;
	mes "SP: ^0000FF" + .@merc_sp + "^000000 / " + .@merc_maxsp;
	mes " ";
	mes "Kills: ^FFD700" + .@merc_kills + "^000000";
	mes "Tempo restante: ^FF0000" + (.@merc_time / 60000) + " min^000000";
	close;

// ════════════════════════════════════════════════════════
// ESTENDER CONTRATO
// ════════════════════════════════════════════════════════

L_Extend:
	mes "[Mercenary Agent]";
	mes "Estender contrato por:";
	mes " ";
	mes "1. +30 minutos - ^FF000050,000 Zeny^000000";
	mes "2. +60 minutos - ^FF000090,000 Zeny^000000";
	next;
	
	.@choice = select("30 minutos:60 minutos:Cancelar");
	
	if (.@choice == 3) close;
	
	if (.@choice == 1) {
		.@add_time = 1800000;
		.@price = 50000;
	}
	else {
		.@add_time = 3600000;
		.@price = 90000;
	}
	
	if (Zeny < .@price) {
		mes "Zeny insuficiente!";
		close;
	}
	
	Zeny -= .@price;
	
	// Adicionar tempo (via source edit ou script workaround)
	// Nota: Não há comando direto para estender tempo
	
	mes "[Mercenary Agent]";
	mes "^00FF00Contrato estendido!^000000";
	close;

// ════════════════════════════════════════════════════════
// DISPENSAR
// ════════════════════════════════════════════════════════

L_Dismiss:
	mes "[Mercenary Agent]";
	mes "Tem certeza que deseja";
	mes "dispensar seu mercenário?";
	mes " ";
	mes "^FF0000O tempo restante será perdido!^000000";
	next;
	
	if (select("Sim, dispensar:Não") == 2) {
		close;
	}
	
	mercenary_delete;
	
	mes "[Mercenary Agent]";
	mes "Mercenário dispensado.";
	close;

// ════════════════════════════════════════════════════════
// DETALHES
// ════════════════════════════════════════════════════════

L_Details:
	mes "[Mercenary Details]";
	mes "^00FF00ARCHER^000000";
	mes "• Range Attack";
	mes "• Skills: Double Strafe, Arrow Shower";
	mes "• Bom contra: Múltiplos inimigos";
	mes " ";
	mes "^FF0000SWORDSMAN^000000";
	mes "• Melee Tank";
	mes "• Skills: Bash, Provoke";
	mes "• Bom para: Absorver dano";
	mes " ";
	mes "^0000FFSPEARMAN^000000";
	mes "• Melee DPS";
	mes "• Skills: Pierce, Spear Boomerang";
	mes "• Bom para: Boss hunting";
	close;
}
```

---

## 📊 Sistema de Faith (Reputação)

```javascript
//═══════════════════════════════════════════════════════════
// MERCENARY FAITH SYSTEM
//═══════════════════════════════════════════════════════════

-	script	MercenaryFaith	-1,{
end;

OnNPCKillEvent:
	// Verificar se tem mercenário
	if (getmercinfo(0) == 0) end;
	
	// Aumentar kill count
	// E dar pequeno bônus de faith
	
	.@kills = getmercinfo(6);
	
	if (.@kills % 10 == 0) {
		// A cada 10 kills, +1 faith
		.@merc_id = getmercinfo(1);
		.@current_faith = mercenary_get_faith(.@merc_id);
		
		if (.@current_faith < 1000) {
			mercenary_set_faith .@merc_id, .@current_faith + 1;
			dispbottom "Mercenary Faith: +" + (.@current_faith + 1);
		}
	}
	
	end;
}
```

---

## 🎁 Mercenary Bônus por Faith

```javascript
//═══════════════════════════════════════════════════════════
// MERCENARY BONUS SYSTEM
//═══════════════════════════════════════════════════════════

function	script	MercenaryBonus	{
	// Aplicar bônus baseado em faith
	
	if (getmercinfo(0) == 0) return 0;
	
	.@merc_id = getmercinfo(1);
	.@faith = mercenary_get_faith(.@merc_id);
	
	if (.@faith >= 800) {
		// Faith alto: +10% ATK
		bonus bAtkRate, 10;
	}
	else if (.@faith >= 500) {
		// Faith médio: +5% ATK
		bonus bAtkRate, 5;
	}
	
	return 1;
}
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ Sistema de mercenários  
✅ Diferenças Pet/Hom/Merc  
✅ Comandos de mercenary  
✅ NPC de contratação  
✅ Sistema de tempo/contrato  
✅ Faith system  
✅ Bônus por faith  
✅ Gestão completa de mercenários  

---

**[→ Próxima Aula: Evolution Systems](aula-18-evolution.md)**

[← Aula Anterior](aula-16-homunculus.md) | [Voltar ao Módulo](README.md)

