# Aula 15: Combos de Itens

## 🎯 Objetivo da Aula

Dominar completamente o sistema de combos de equipamentos, criando sinergias poderosas entre itens, implementando detecção inteligente de combos, sistemas de recomendação automática, e mecânicas que incentivam builds específicos e teoria de crafting avançada.

**Duração estimada:** 2h30  
**Nível:** Intermediário-Avançado  
**Pré-requisito:** Aula 14 (Item Bindings)

---

## 📖 O Que São Combos?

### Analogia do Mundo Real

```
SET DE ROUPAS COMBINANDO:

Peça Individual:
├─ Camisa Social: Elegante
├─ Calça Social: Profissional
└─ Sapato Social: Formal

SET COMPLETO (COMBO!):
├─ Camisa + Calça + Sapato
└─ = BÔNUS: +50% Carisma!
    └─ Efeito MAIOR que peças separadas!

RAGNAROK = Mesma ideia!
Equipamentos que combinam = PODER EXTRA!
```

---

## 💡 Sistema de Combos

### Tipos de Combos

```javascript
//═══════════════════════════════════════════════════════════
// TIPOS DE COMBOS
//═══════════════════════════════════════════════════════════

/*
1. COMBOS DE CARTAS
   ├─ 2+ cartas equipadas juntas
   ├─ Exemplo: Poring Card + Fabre Card
   └─ Bônus: MDEF +5

2. COMBOS DE EQUIPAMENTOS
   ├─ 2+ equipamentos de um set
   ├─ Exemplo: Knife + Cotton Shirt
   └─ Bônus: ATK +10, DEF +5

3. COMBOS POR QUANTIDADE
   ├─ X itens iguais equipados
   ├─ Exemplo: 3x Poring Card
   └─ Bônus: LUK +10, Perfect Dodge +5

4. COMBOS POR CLASSE
   ├─ Equipamentos + Classe específica
   ├─ Exemplo: Sword + Armor (Swordman)
   └─ Bônus: HP +500, ATK +5%

5. COMBOS AVANÇADOS
   ├─ Múltiplas condições
   ├─ Exemplo: Full Set + Level 99 + Guild
   └─ Bônus: Todos os stats +10

VISUALIZAÇÃO:

┌────────────────────────────────────────────────┐
│ Player SEM Combo:                              │
│ ├─ Knife: ATK +50                             │
│ ├─ Cotton Shirt: DEF +10                      │
│ └─ Total: ATK +50, DEF +10                    │
├────────────────────────────────────────────────┤
│ Player COM Combo:                              │
│ ├─ Knife: ATK +50                             │
│ ├─ Cotton Shirt: DEF +10                      │
│ └─ [COMBO ATIVO!]                             │
│     └─ ATK +10, DEF +5                        │
│ Total: ATK +60, DEF +15                       │
└────────────────────────────────────────────────┘
*/
```

### Comandos de Verificação

```javascript
//═══════════════════════════════════════════════════════════
// COMANDOS PRINCIPAIS
//═══════════════════════════════════════════════════════════

// 1. isequipped
// Verifica se múltiplos itens estão equipados

if (isequipped(4001, 4002)) {
	// Poring Card E Fabre Card equipadas
	mes "Combo ativo!";
}

/*
IMPORTANTE:
- Verifica se TODOS os itens estão equipados
- Retorna 1 se SIM, 0 se NÃO
- Pode verificar até 10 itens de uma vez
*/

// EXEMPLOS:

// Combo de 2 cartas
if (isequipped(4001, 4002)) {
	mes "Combo Poring + Fabre ativo!";
	mes "Bônus: MDEF +5";
}

// Combo de 3 cartas
if (isequipped(4001, 4002, 4003)) {
	mes "Combo triplo ativo!";
}

// Combo de equipamentos
if (isequipped(1201, 2301)) {  // Knife + Cotton Shirt
	mes "Set Iniciante ativo!";
	mes "Bônus: ATK +10, DEF +5";
}

//═══════════════════════════════════════════════════════════
// 2. isequippedcnt
// Conta quantos itens de uma lista estão equipados
//═══════════════════════════════════════════════════════════

.@count = isequippedcnt(4001, 4002, 4003);

/*
RETORNO:
- Número de itens DA LISTA que estão equipados
- Útil para combos parciais
*/

// EXEMPLOS:

// Combo progressivo
.@poring_count = isequippedcnt(4001, 4001, 4001);

if (.@poring_count >= 3) {
	mes "3x Poring Card!";
	mes "Bônus: LUK +10, PD +5";
}
else if (.@poring_count >= 2) {
	mes "2x Poring Card!";
	mes "Bônus: LUK +5";
}
else if (.@poring_count >= 1) {
	mes "1x Poring Card";
	mes "Bônus base apenas";
}

// Verificar set parcial
.@set_pieces = isequippedcnt(1201, 2301, 2403, 5001);

switch (.@set_pieces) {
case 4:
	mes "SET COMPLETO!";
	mes "Bônus: Todos os stats +10";
	break;
case 3:
	mes "3/4 peças do set";
	mes "Bônus: Stats +5";
	break;
case 2:
	mes "2/4 peças do set";
	mes "Bônus: Stats +3";
	break;
}

//═══════════════════════════════════════════════════════════
// 3. getequipid
// Obter ID do item em um slot (para verificar combos)
//═══════════════════════════════════════════════════════════

.@weapon_id = getequipid(EQP_HAND_R);
.@armor_id = getequipid(EQP_ARMOR);

// Verificar combo de categoria
if (.@weapon_id >= 1101 && .@weapon_id <= 1150) {  // Range de swords
	if (.@armor_id >= 2301 && .@armor_id <= 2350) {  // Range de armors
		mes "Combo Sword + Armor!";
	}
}
```

---

## 🎓 Projeto Completo: Combo Detection System

```javascript
//═══════════════════════════════════════════════════════════
// COMBO MASTER SYSTEM
// Sistema completo de detecção e recomendação
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Mestre de Combos	4_M_SAGE_C	{
	
	mes "[Mestre de Combos]";
	mes "^FFD700╔══════════════════════════╗^000000";
	mes "^FFD700║  COMBO MASTER SYSTEM     ║^000000";
	mes "^FFD700╚══════════════════════════╝^000000";
	mes " ";
	mes "Especialista em sinergias de equipamentos!";
	next;
	
	while(1) {
		mes "[Mestre]";
		mes "O que deseja?";
		
		switch(select("Verificar Combos:Lista Completa:Recomendações:Analisador:Simulador:Info:Sair")) {
		case 1:
			callsub(S_CheckCombos);
			break;
		case 2:
			callsub(S_ComboList);
			break;
		case 3:
			callsub(S_Recommendations);
			break;
		case 4:
			callsub(S_Analyzer);
			break;
		case 5:
			callsub(S_Simulator);
			break;
		case 6:
			callsub(S_ComboInfo);
			break;
		case 7:
			mes "[Mestre]";
			mes "Até mais!";
			close;
		}
	}
	end;

//═══════════════════════════════════════════════════════════
// SUB: Verificar Combos Ativos
//═══════════════════════════════════════════════════════════

S_CheckCombos:
	mes "[Combos Ativos]";
	mes "Analisando equipamentos...";
	next;
	
	.@combos_found = 0;
	.@total_bonus_atk = 0;
	.@total_bonus_def = 0;
	.@total_bonus_hp = 0;
	
	mes "[Combos Detectados]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	// ════════════════════════════════════
	// COMBO 1: Iniciante (Cartas)
	// ════════════════════════════════════
	
	if (isequipped(4001, 4002)) {
		mes "^00FF00✓ Combo Iniciante^000000";
		mes "  Poring + Fabre Card";
		mes "  Bônus: ^FFD700MDEF +5^000000";
		mes " ";
		.@combos_found++;
	}
	
	// ════════════════════════════════════
	// COMBO 2: Triplo Poring
	// ════════════════════════════════════
	
	.@poring_count = isequippedcnt(4001, 4001, 4001);
	
	if (.@poring_count >= 3) {
		mes "^00FF00✓ Triplo Poring^000000";
		mes "  3x Poring Card";
		mes "  Bônus: ^FFD700LUK +10, PD +5^000000";
		mes " ";
		.@combos_found++;
	}
	else if (.@poring_count == 2) {
		mes "^FFD700○ Duplo Poring (Parcial)^000000";
		mes "  2/3 Poring Cards";
		mes "  Bônus parcial: ^777777LUK +5^000000";
		mes " ";
	}
	
	// ════════════════════════════════════
	// COMBO 3: Set Iniciante
	// ════════════════════════════════════
	
	.@has_knife = (getequipid(EQP_HAND_R) == 1201);
	.@has_cotton = (getequipid(EQP_ARMOR) == 2301);
	
	if (.@has_knife && .@has_cotton) {
		mes "^00FF00✓ Set Iniciante^000000";
		mes "  Knife + Cotton Shirt";
		mes "  Bônus: ^FFD700ATK +10, DEF +5^000000";
		mes " ";
		.@combos_found++;
		.@total_bonus_atk += 10;
		.@total_bonus_def += 5;
	}
	
	// ════════════════════════════════════
	// COMBO 4: Guerreiro (Classe)
	// ════════════════════════════════════
	
	if (Class == Job_Swordman || Class == Job_Knight || Class == Job_Crusader) {
		.@sword = getequipid(EQP_HAND_R);
		.@armor = getequipid(EQP_ARMOR);
		
		// Verificar se são sword e armor
		.@is_sword = (.@sword >= 1101 && .@sword <= 1170);
		.@is_armor = (.@armor >= 2301 && .@armor <= 2350);
		
		if (.@is_sword && .@is_armor) {
			mes "^FF00FF✓ Combo Guerreiro^000000";
			mes "  Sword + Armor (Swordman Class)";
			mes "  Bônus: ^FFD700HP +500, ATK +5%^000000";
			mes " ";
			.@combos_found++;
			.@total_bonus_hp += 500;
		}
	}
	
	// ════════════════════════════════════
	// COMBO 5: Set Completo Avançado
	// ════════════════════════════════════
	
	.@full_set = isequippedcnt(1201, 2301, 2403, 5001);
	
	if (.@full_set >= 4) {
		mes "^FFD700✦ SET COMPLETO MASTER! ✦^000000";
		mes "  4/4 peças do Set Master";
		mes "  Bônus: ^FFD700Todos os Stats +10^000000";
		mes "         ^FFD700ATK +50, DEF +30^000000";
		mes " ";
		.@combos_found++;
		.@total_bonus_atk += 50;
		.@total_bonus_def += 30;
	}
	else if (.@full_set == 3) {
		mes "^00FF00○ Set Master (3/4)^000000";
		mes "  Bônus parcial: ^777777Stats +5^000000";
		mes " ";
	}
	
	// ════════════════════════════════════
	// COMBO 6: Combo de Level
	// ════════════════════════════════════
	
	if (BaseLevel >= 99 && isequipped(1201, 2301)) {
		mes "^FFD700✓ Combo Veterano^000000";
		mes "  Level 99 + Set Iniciante";
		mes "  Bônus: ^FFD700EXP Gain +10%^000000";
		mes " ";
		.@combos_found++;
	}
	
	// ════════════════════════════════════
	// RESUMO
	// ════════════════════════════════════
	
	if (.@combos_found == 0) {
		mes "^777777Nenhum combo ativo no momento.^000000";
		mes " ";
		mes "Consulte ^00FF00Lista Completa^000000 para";
		mes "ver combos disponíveis!";
	}
	else {
		mes "━━━━━━━━━━━━━━━━━━━━";
		mes "^00FF00Total: " + .@combos_found + " combo(s) ativo(s)^000000";
		
		if (.@total_bonus_atk > 0 || .@total_bonus_def > 0 || .@total_bonus_hp > 0) {
			mes " ";
			mes "^FFD700Bônus Totais:^000000";
			if (.@total_bonus_atk > 0) mes "• ATK +" + .@total_bonus_atk;
			if (.@total_bonus_def > 0) mes "• DEF +" + .@total_bonus_def;
			if (.@total_bonus_hp > 0) mes "• HP +" + .@total_bonus_hp;
		}
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Lista Completa de Combos
//═══════════════════════════════════════════════════════════

S_ComboList:
	mes "[Lista de Combos]";
	mes "Escolha uma categoria:";
	
	switch(select("Combos de Cartas:Combos de Equipamentos:Combos por Classe:Combos Especiais:Voltar")) {
	case 1:
		callsub(S_ComboList_Cards);
		break;
	case 2:
		callsub(S_ComboList_Equipment);
		break;
	case 3:
		callsub(S_ComboList_Class);
		break;
	case 4:
		callsub(S_ComboList_Special);
		break;
	case 5:
		return;
	}
	
	next;
	return;

//───────────────────────────────────────────────────────────
// SUB AUXILIAR: Combos de Cartas
//───────────────────────────────────────────────────────────

S_ComboList_Cards:
	mes "[Combos de Cartas]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	next;
	
	// Combo 1
	mes "[1. Combo Iniciante]";
	mes " ";
	mes "^FFD700Items:^000000";
	mes "• Poring Card (4001)";
	mes "• Fabre Card (4002)";
	mes " ";
	mes "^00FF00Bônus:^000000 MDEF +5";
	mes " ";
	.@has = isequipped(4001, 4002);
	mes "Status: " + (.@has ? "^00FF00✓ Ativo^000000" : "^777777✗ Inativo^000000");
	next;
	
	// Combo 2
	mes "[2. Triplo Poring]";
	mes " ";
	mes "^FFD700Items:^000000";
	mes "• 3x Poring Card (4001)";
	mes " ";
	mes "^00FF00Bônus:^000000";
	mes "• LUK +10";
	mes "• Perfect Dodge +5";
	mes " ";
	.@count = isequippedcnt(4001, 4001, 4001);
	if (.@count >= 3) {
		mes "Status: ^00FF00✓ Ativo^000000";
	}
	else {
		mes "Status: ^777777✗ " + .@count + "/3^000000";
	}
	next;
	
	// Combo 3
	mes "[3. Combo Elementar]";
	mes " ";
	mes "^FFD700Items:^000000";
	mes "• Fire Card (4xxx)";
	mes "• Water Card (4xxx)";
	mes " ";
	mes "^00FF00Bônus:^000000";
	mes "• Resistência a Fogo +20%";
	mes "• Resistência a Água +20%";
	next;
	
	return;

//───────────────────────────────────────────────────────────
// SUB AUXILIAR: Combos de Equipamentos
//───────────────────────────────────────────────────────────

S_ComboList_Equipment:
	mes "[Combos de Equipamentos]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	next;
	
	mes "[1. Set Iniciante]";
	mes " ";
	mes "^FFD700Items:^000000";
	mes "• Knife (1201)";
	mes "• Cotton Shirt (2301)";
	mes " ";
	mes "^00FF00Bônus:^000000";
	mes "• ATK +10";
	mes "• DEF +5";
	mes " ";
	.@has = (getequipid(EQP_HAND_R) == 1201 && getequipid(EQP_ARMOR) == 2301);
	mes "Status: " + (.@has ? "^00FF00✓ Ativo^000000" : "^777777✗ Inativo^000000");
	next;
	
	mes "[2. Set Master]";
	mes " ";
	mes "^FFD700Items:^000000";
	mes "• Knife (1201)";
	mes "• Cotton Shirt (2301)";
	mes "• Sandals (2403)";
	mes "• Cap (5001)";
	mes " ";
	mes "^00FF00Bônus Progressivos:^000000";
	mes "• 2 peças: Stats +3";
	mes "• 3 peças: Stats +5, ATK +20";
	mes "• 4 peças: Stats +10, ATK +50, DEF +30";
	mes " ";
	.@count = isequippedcnt(1201, 2301, 2403, 5001);
	mes "Status: ^FFD700" + .@count + "/4 peças^000000";
	next;
	
	return;

//───────────────────────────────────────────────────────────
// SUB AUXILIAR: Combos por Classe
//───────────────────────────────────────────────────────────

S_ComboList_Class:
	mes "[Combos por Classe]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	next;
	
	mes "[1. Guerreiro Set]";
	mes " ";
	mes "^FFD700Requisitos:^000000";
	mes "• Classe: Swordman/Knight/Crusader";
	mes "• Qualquer Sword";
	mes "• Qualquer Armor";
	mes " ";
	mes "^00FF00Bônus:^000000";
	mes "• HP +500";
	mes "• ATK +5%";
	next;
	
	mes "[2. Mago Set]";
	mes " ";
	mes "^FFD700Requisitos:^000000";
	mes "• Classe: Magician/Wizard/Sage";
	mes "• Qualquer Rod";
	mes "• Qualquer Robe";
	mes " ";
	mes "^00FF00Bônus:^000000";
	mes "• SP +200";
	mes "• MATK +10%";
	next;
	
	return;

//───────────────────────────────────────────────────────────
// SUB AUXILIAR: Combos Especiais
//───────────────────────────────────────────────────────────

S_ComboList_Special:
	mes "[Combos Especiais]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	next;
	
	mes "[1. Combo Veterano]";
	mes " ";
	mes "^FFD700Requisitos:^000000";
	mes "• Base Level 99";
	mes "• Set Iniciante completo";
	mes " ";
	mes "^00FF00Bônus:^000000";
	mes "• EXP Gain +10%";
	mes "• Drop Rate +5%";
	next;
	
	mes "[2. Combo Guild Master]";
	mes " ";
	mes "^FFD700Requisitos:^000000";
	mes "• Guild Master";
	mes "• Full Set Master";
	mes "• Guild Level 10+";
	mes " ";
	mes "^00FF00Bônus:^000000";
	mes "• Todos os Stats +15";
	mes "• HP/SP +20%";
	next;
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Recomendações
//═══════════════════════════════════════════════════════════

S_Recommendations:
	mes "[Recomendações]";
	mes "Analisando seu inventário e equipamentos...";
	next;
	
	getinventorylist;
	
	// Verificar quais itens o player tem
	.@has_poring = 0;
	.@has_fabre = 0;
	.@has_knife = 0;
	.@has_cotton = 0;
	.@has_sandals = 0;
	.@has_cap = 0;
	
	for (.@i = 0; .@i < @inventorylist_count; .@i++) {
		switch (@inventorylist_id[.@i]) {
		case 4001: .@has_poring++; break;
		case 4002: .@has_fabre++; break;
		case 1201: .@has_knife = 1; break;
		case 2301: .@has_cotton = 1; break;
		case 2403: .@has_sandals = 1; break;
		case 5001: .@has_cap = 1; break;
		}
	}
	
	mes "[Recomendações Personalizadas]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	.@recommendations = 0;
	
	// Recomendar Combo Iniciante
	if (.@has_poring > 0 && .@has_fabre > 0) {
		if (!isequipped(4001, 4002)) {
			mes "^FFD700→ Combo Iniciante (Cartas)^000000";
			mes "  Você possui os itens!";
			mes "  ^00FF00Ação:^000000 Equipe Poring + Fabre Card";
			mes "  ^FFD700Ganho:^000000 MDEF +5";
			mes " ";
			.@recommendations++;
		}
	}
	
	// Recomendar Triplo Poring
	if (.@has_poring >= 3) {
		.@current = isequippedcnt(4001, 4001, 4001);
		if (.@current < 3) {
			mes "^FFD700→ Triplo Poring^000000";
			mes "  Você tem " + .@has_poring + " Poring Cards!";
			mes "  ^00FF00Ação:^000000 Equipe 3 delas";
			mes "  ^FFD700Ganho:^000000 LUK +10, PD +5";
			mes " ";
			.@recommendations++;
		}
	}
	
	// Recomendar Set Iniciante
	if (.@has_knife && .@has_cotton) {
		if (getequipid(EQP_HAND_R) != 1201 || getequipid(EQP_ARMOR) != 2301) {
			mes "^FFD700→ Set Iniciante^000000";
			mes "  ^00FF00Ação:^000000 Equipe Knife + Cotton Shirt";
			mes "  ^FFD700Ganho:^000000 ATK +10, DEF +5";
			mes " ";
			.@recommendations++;
		}
	}
	
	// Recomendar Set Master
	.@set_items = .@has_knife + .@has_cotton + .@has_sandals + .@has_cap;
	
	if (.@set_items >= 2) {
		.@equipped = isequippedcnt(1201, 2301, 2403, 5001);
		
		if (.@equipped < .@set_items) {
			mes "^FFD700→ Set Master^000000";
			mes "  Você tem " + .@set_items + "/4 peças!";
			mes "  ^00FF00Ação:^000000 Equipe todas para combos progressivos";
			
			if (.@set_items >= 4) {
				mes "  ^FFD700Ganho (4/4):^000000 Stats +10, ATK +50, DEF +30";
			}
			else if (.@set_items >= 3) {
				mes "  ^FFD700Ganho (3/4):^000000 Stats +5, ATK +20";
			}
			else {
				mes "  ^FFD700Ganho (2/4):^000000 Stats +3";
			}
			mes " ";
			.@recommendations++;
		}
	}
	
	// Recomendar farming
	if (.@recommendations == 0 || .@recommendations < 2) {
		mes "^0000FF→ Recomendação de Farm:^000000";
		mes "  Farme os seguintes itens:";
		mes " ";
		
		if (.@has_poring == 0) mes "  • Poring Card (para combos)";
		if (.@has_fabre == 0) mes "  • Fabre Card (para combos)";
		if (!.@has_knife) mes "  • Knife (Set Iniciante)";
		if (!.@has_cotton) mes "  • Cotton Shirt (Set Iniciante)";
		
		.@recommendations++;
	}
	
	if (.@recommendations == 0) {
		mes "^777777Nenhuma recomendação no momento.^000000";
		mes " ";
		mes "Você está bem equipado!";
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Analisador de Build
//═══════════════════════════════════════════════════════════

S_Analyzer:
	mes "[Analisador de Build]";
	mes "Analisando seu build atual...";
	next;
	
	mes "[Análise Completa]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	// Contar combos ativos
	.@combos = 0;
	
	if (isequipped(4001, 4002)) .@combos++;
	if (isequippedcnt(4001, 4001, 4001) >= 3) .@combos++;
	if (getequipid(EQP_HAND_R) == 1201 && getequipid(EQP_ARMOR) == 2301) .@combos++;
	
	mes "^00FF00Combos Ativos:^000000 " + .@combos;
	mes " ";
	
	// Avaliar build
	if (.@combos >= 3) {
		mes "^FFD700Avaliação: EXCELENTE!^000000";
		mes "Seu build está otimizado!";
	}
	else if (.@combos >= 2) {
		mes "^00FF00Avaliação: BOM^000000";
		mes "Bom uso de sinergias!";
	}
	else if (.@combos >= 1) {
		mes "^777777Avaliação: REGULAR^000000";
		mes "Considere adicionar mais combos!";
	}
	else {
		mes "^FF0000Avaliação: BÁSICO^000000";
		mes "Você não está usando combos!";
		mes "Consulte ^00FF00Recomendações^000000!";
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Simulador
//═══════════════════════════════════════════════════════════

S_Simulator:
	mes "[Simulador de Combos]";
	mes "Simule combinações de itens!";
	mes " ";
	mes "^777777(Sistema avançado)^000000";
	next;
	
	mes "[Simulador]";
	mes "Escolha itens para simular";
	mes "e veja quais combos são ativados!";
	next;
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Informações
//═══════════════════════════════════════════════════════════

S_ComboInfo:
	mes "[Informações sobre Combos]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00O que são Combos?^000000";
	mes " ";
	mes "Combos são bônus especiais ativados";
	mes "quando você equipa determinados";
	mes "itens juntos!";
	next;
	
	mes "[Info]";
	mes "^FFD700Como Funcionam?^000000";
	mes " ";
	mes "1. Equipe os itens necessários";
	mes "2. Combo ativa AUTOMATICAMENTE";
	mes "3. Bônus aplicados instantaneamente";
	mes "4. Desequipar = perde o bônus";
	next;
	
	mes "[Info]";
	mes "^0000FFTipos de Combos:^000000";
	mes " ";
	mes "• ^00FF00Cartas^000000: 2+ cartas juntas";
	mes "• ^FFD700Sets^000000: Equipamentos matching";
	mes "• ^FF00FFQuantidade^000000: X itens iguais";
	mes "• ^0000FFClasse^000000: Classe + Equipamentos";
	mes "• ^FF0000Especiais^000000: Múltiplas condições";
	next;
	
	mes "[Info]";
	mes "^00FF00Dicas Importantes:^000000";
	mes " ";
	mes "• Use ^FFD700Recomendações^000000 para sugestões";
	mes "• ^00FF00Analisador^000000 avalia seu build";
	mes "• Combos podem ser PROGRESSIVOS";
	mes "• Alguns requerem classe específica";
	mes "• Planeje seu build com antecedência!";
	next;
	
	return;
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **isequipped** - Verificar múltiplos itens  
✅ **isequippedcnt** - Contar itens equipados  
✅ **Tipos de combos** - Cartas, sets, classe, especiais  
✅ **Detecção automática** - Sistema inteligente  
✅ **Recomendações** - Sugestões personalizadas  
✅ **Combos progressivos** - Bônus por quantidade  
✅ **Analisador** - Avaliar build atual  
✅ **Sinergias** - Combinar itens estrategicamente  

### Checklist de Maestria

- [ ] Sei usar isequipped e isequippedcnt?
- [ ] Crio combos balanceados?
- [ ] Implemento detecção automática?
- [ ] Faço recomendações inteligentes?
- [ ] Considero combos progressivos?
- [ ] Documento combos claramente?

---

**[→ Próxima Aula: Item Scripts](aula-16-item-scripts.md)**

[← Aula Anterior](aula-14-item-bindings.md) | [Voltar ao Módulo](README.md)
