# Aula 12: Encantamento e Sistema de Upgrade

## 🎯 Objetivo da Aula

Criar sistemas complexos de encantamento que adicionam atributos especiais aos equipamentos, implementando mecânicas de risco/recompensa, múltiplos tipos de encantamentos, sistema de slots, progressão de poder e feedback visual adequado para criar experiências emocionantes de upgrade.

**Duração estimada:** 2h30  
**Nível:** Avançado  
**Pré-requisito:** Aula 11 (Shops)

---

## 📖 O Que É Encantamento?

### Analogia do Mundo Real

```
JOALHEIRO CUSTOMIZANDO JOIA:

1. Você tem uma JOIA (equipamento)
2. Escolhe GEMA (encantamento)
3. Joalheiro tenta ENGASTAR (aplicar)
4. Pode FALHAR (quebrar a joia)
5. Se SUCESSO (joia com gema!)

RAGNAROK = Mesma ideia!
├─ Equipamento base
├─ Escolher encantamento
├─ Tentar aplicar
├─ Risco de destruição
└─ Recompensa: atributos extras
```

---

## 💡 Conceitos de Encantamento

### Tipos de Encantamentos

```javascript
//═══════════════════════════════════════════════════════════
// TIPOS DE ENCANTAMENTOS
//═══════════════════════════════════════════════════════════

/*
CATEGORIAS:

1. ATRIBUTOS BASE
   ├─ STR +1, +2, +3
   ├─ AGI +1, +2, +3
   ├─ VIT +1, +2, +3
   ├─ INT +1, +2, +3
   ├─ DEX +1, +2, +3
   └─ LUK +1, +2, +3

2. STATS DE COMBATE
   ├─ ATK +5, +10, +15
   ├─ MATK +5, +10, +15
   ├─ DEF +5, +10, +15
   ├─ MDEF +5, +10, +15
   ├─ HIT +5, +10
   └─ FLEE +5, +10

3. RESISTÊNCIAS
   ├─ Resistência a Fogo
   ├─ Resistência a Água
   ├─ Resistência a Terra
   ├─ Resistência a Vento
   └─ Resistência a Veneno

4. ESPECIAIS
   ├─ HP +100, +200, +300
   ├─ SP +50, +100, +150
   ├─ Regeneração HP
   ├─ Regeneração SP
   └─ Crítico +5, +10

VISUALIZAÇÃO:

Item Normal:      Item Encantado:
┌──────────┐     ┌──────────────────┐
│ Sword    │     │ Sword            │
│ ATK: 100 │     │ ATK: 100         │
│          │ →   │ [STR +3]         │
│          │     │ [ATK +10]        │
└──────────┘     └──────────────────┘
*/
```

### Sistema de Slots

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE SLOTS
// Equipamentos podem ter múltiplos encantamentos
//═══════════════════════════════════════════════════════════

/*
ESTRUTURA:

Equipamento com 3 slots de encantamento:

┌──────────────────────────────────┐
│ Iron Sword [+5]                  │
├──────────────────────────────────┤
│ Slot 1: [STR +2]                 │
│ Slot 2: [ATK +10]                │
│ Slot 3: [Vazio]                  │
└──────────────────────────────────┘

MECÂNICA:
- Cada slot pode ter 1 encantamento
- Slots são preenchidos em ordem
- Falha pode:
  └─ Destruir item completo OU
  └─ Apenas resetar slot atual
*/

//═══════════════════════════════════════════════════════════
// ARMAZENAMENTO: Usando Variáveis
//═══════════════════════════════════════════════════════════

// Para cada equipamento, salvar:
// #enchant_[item_id]_[slot_equip]_slot1
// #enchant_[item_id]_[slot_equip]_slot2
// #enchant_[item_id]_[slot_equip]_slot3

// Exemplo: Iron Sword (1201) na mão direita (EQP_HAND_R = 2)
#enchant_1201_2_slot1 = 1;  // STR +1
#enchant_1201_2_slot2 = 5;  // ATK +10
#enchant_1201_2_slot3 = 0;  // Vazio

// ID dos encantamentos:
// 1-6   = STR/AGI/VIT/INT/DEX/LUK +1
// 11-16 = STR/AGI/VIT/INT/DEX/LUK +2
// 21-26 = STR/AGI/VIT/INT/DEX/LUK +3
// 31-36 = ATK/MATK/DEF/MDEF/HIT/FLEE +5
// 41-46 = ATK/MATK/DEF/MDEF/HIT/FLEE +10
// etc...
```

---

## 🎓 Projeto Completo: Master Enchanter

```javascript
//═══════════════════════════════════════════════════════════
// MASTER ENCHANTER SYSTEM
// Sistema completo com múltiplos slots e tipos
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Mestre Encantador	4_M_SAGE_C	{
	
	mes "[Mestre Encantador]";
	mes "^FFD700╔══════════════════════════╗^000000";
	mes "^FFD700║  ENCHANTMENT WORKSHOP    ║^000000";
	mes "^FFD700╚══════════════════════════╝^000000";
	mes " ";
	mes "Posso adicionar poderes especiais";
	mes "aos seus equipamentos!";
	next;
	
	while(1) {
		mes "[Encantador]";
		mes "O que deseja?";
		
		switch(select("Encantar Equipamento:Ver Encantamentos:Remover Encantamento:Resetar Item:Info:Sair")) {
		case 1:
			callsub(S_EnchantMenu);
			break;
		case 2:
			callsub(S_ViewEnchants);
			break;
		case 3:
			callsub(S_RemoveEnchant);
			break;
		case 4:
			callsub(S_ResetItem);
			break;
		case 5:
			callsub(S_Info);
			break;
		case 6:
			mes "[Encantador]";
			mes "Até mais!";
			close;
		}
	}
	end;

//═══════════════════════════════════════════════════════════
// SUB: Menu de Encantamento
//═══════════════════════════════════════════════════════════

S_EnchantMenu:
	mes "[Encantar]";
	mes "Escolha o slot do equipamento:";
	
	// Slots que podem ser encantados
	setarray .@slots[0],
		EQP_HEAD_TOP,    // 256
		EQP_ARMOR,       // 16
		EQP_HAND_R,      // 2
		EQP_GARMENT,     // 4
		EQP_SHOES;       // 64
	
	setarray .@names$[0],
		"Cabeça",
		"Armadura",
		"Arma",
		"Manto",
		"Sapatos";
	
	// Construir menu com equipamentos atuais
	.@menu$ = "";
	cleararray .@valid_slots[0], 0, 10;
	cleararray .@valid_names$[0], "", 10;
	.@count = 0;
	
	for (.@i = 0; .@i < getarraysize(.@slots); .@i++) {
		.@equip_id = getequipid(.@slots[.@i]);
		
		if (.@equip_id > 0) {
			.@equip_name$ = getitemname(.@equip_id);
			.@menu$ += .@names$[.@i] + " (" + .@equip_name$ + "):";
			.@valid_slots[.@count] = .@slots[.@i];
			.@valid_names$[.@count] = .@equip_name$;
			.@count++;
		}
	}
	
	if (.@count == 0) {
		mes "[Encantar]";
		mes "^FF0000Você não tem nada equipado!^000000";
		next;
		return;
	}
	
	.@menu$ += "Cancelar";
	
	.@choice = select(.@menu$) - 1;
	
	if (.@choice >= .@count) {
		next;
		return;
	}
	
	// Item selecionado
	.@target_slot = .@valid_slots[.@choice];
	.@item_id = getequipid(.@target_slot);
	.@item_name$ = .@valid_names$[.@choice];
	
	// Processar encantamento
	callsub(S_ProcessEnchant, .@target_slot, .@item_id, .@item_name$);
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Processar Encantamento
//═══════════════════════════════════════════════════════════

S_ProcessEnchant:
	.@slot = getarg(0);
	.@item_id = getarg(1);
	.@item_name$ = getarg(2);
	
	mes "[Encantar]";
	mes "Item: ^00FF00" + .@item_name$ + "^000000";
	mes " ";
	
	// Verificar encantamentos atuais
	.@enchant1 = getd("#enchant_" + .@item_id + "_" + .@slot + "_slot1");
	.@enchant2 = getd("#enchant_" + .@item_id + "_" + .@slot + "_slot2");
	.@enchant3 = getd("#enchant_" + .@item_id + "_" + .@slot + "_slot3");
	
	// Mostrar slots
	mes "^FFD700Slots:^000000";
	
	if (.@enchant1 > 0) {
		.@name1$ = callfunc("F_GetEnchantName", .@enchant1);
		mes "• Slot 1: ^00FF00" + .@name1$ + "^000000";
	}
	else {
		mes "• Slot 1: ^777777[Vazio]^000000";
	}
	
	if (.@enchant2 > 0) {
		.@name2$ = callfunc("F_GetEnchantName", .@enchant2);
		mes "• Slot 2: ^00FF00" + .@name2$ + "^000000";
	}
	else {
		mes "• Slot 2: ^777777[Vazio]^000000";
	}
	
	if (.@enchant3 > 0) {
		.@name3$ = callfunc("F_GetEnchantName", .@enchant3);
		mes "• Slot 3: ^00FF00" + .@name3$ + "^000000";
	}
	else {
		mes "• Slot 3: ^777777[Vazio]^000000";
	}
	
	next;
	
	// Determinar próximo slot vazio
	.@next_slot = 0;
	
	if (.@enchant1 == 0) {
		.@next_slot = 1;
	}
	else if (.@enchant2 == 0) {
		.@next_slot = 2;
	}
	else if (.@enchant3 == 0) {
		.@next_slot = 3;
	}
	
	if (.@next_slot == 0) {
		mes "[Encantar]";
		mes "^FF0000Todos os slots estão cheios!^000000";
		mes " ";
		mes "Use ^00FF00Remover Encantamento^000000 primeiro.";
		return;
	}
	
	mes "[Encantar]";
	mes "Encantando ^FFD700Slot " + .@next_slot + "^000000";
	mes " ";
	mes "Escolha o tipo:";
	
	switch(select("Atributos (+STR/AGI/etc):Stats de Combate (+ATK/DEF/etc):Especiais (+HP/SP/etc):Aleatório:Cancelar")) {
	case 1:
		callsub(S_EnchantAttributes, .@slot, .@item_id, .@next_slot);
		break;
	case 2:
		callsub(S_EnchantCombat, .@slot, .@item_id, .@next_slot);
		break;
	case 3:
		callsub(S_EnchantSpecial, .@slot, .@item_id, .@next_slot);
		break;
	case 4:
		callsub(S_EnchantRandom, .@slot, .@item_id, .@next_slot);
		break;
	case 5:
		return;
	}
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Encantar Atributos
//═══════════════════════════════════════════════════════════

S_EnchantAttributes:
	.@slot = getarg(0);
	.@item_id = getarg(1);
	.@target_slot = getarg(2);
	
	mes "[Atributos]";
	mes "Escolha o atributo:";
	
	switch(select("STR +1:AGI +1:VIT +1:INT +1:DEX +1:LUK +1:STR +2:AGI +2:Cancelar")) {
	case 1:
		.@enchant_id = 1;
		.@enchant_name$ = "STR +1";
		.@cost = 50000;
		.@success_rate = 80;
		break;
	case 2:
		.@enchant_id = 2;
		.@enchant_name$ = "AGI +1";
		.@cost = 50000;
		.@success_rate = 80;
		break;
	case 3:
		.@enchant_id = 3;
		.@enchant_name$ = "VIT +1";
		.@cost = 50000;
		.@success_rate = 80;
		break;
	case 4:
		.@enchant_id = 4;
		.@enchant_name$ = "INT +1";
		.@cost = 50000;
		.@success_rate = 80;
		break;
	case 5:
		.@enchant_id = 5;
		.@enchant_name$ = "DEX +1";
		.@cost = 50000;
		.@success_rate = 80;
		break;
	case 6:
		.@enchant_id = 6;
		.@enchant_name$ = "LUK +1";
		.@cost = 50000;
		.@success_rate = 80;
		break;
	case 7:
		.@enchant_id = 11;
		.@enchant_name$ = "STR +2";
		.@cost = 100000;
		.@success_rate = 60;
		break;
	case 8:
		.@enchant_id = 12;
		.@enchant_name$ = "AGI +2";
		.@cost = 100000;
		.@success_rate = 60;
		break;
	case 9:
		return;
	}
	
	// Aplicar encantamento
	callsub(S_ApplyEnchant, .@slot, .@item_id, .@target_slot, .@enchant_id, .@enchant_name$, .@cost, .@success_rate);
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Encantar Combat Stats
//═══════════════════════════════════════════════════════════

S_EnchantCombat:
	.@slot = getarg(0);
	.@item_id = getarg(1);
	.@target_slot = getarg(2);
	
	mes "[Stats de Combate]";
	mes "Escolha o encantamento:";
	
	switch(select("ATK +10:MATK +10:DEF +10:MDEF +10:HIT +5:FLEE +5:Cancelar")) {
	case 1:
		.@enchant_id = 31;
		.@enchant_name$ = "ATK +10";
		.@cost = 75000;
		.@success_rate = 70;
		break;
	case 2:
		.@enchant_id = 32;
		.@enchant_name$ = "MATK +10";
		.@cost = 75000;
		.@success_rate = 70;
		break;
	case 3:
		.@enchant_id = 33;
		.@enchant_name$ = "DEF +10";
		.@cost = 75000;
		.@success_rate = 70;
		break;
	case 4:
		.@enchant_id = 34;
		.@enchant_name$ = "MDEF +10";
		.@cost = 75000;
		.@success_rate = 70;
		break;
	case 5:
		.@enchant_id = 35;
		.@enchant_name$ = "HIT +5";
		.@cost = 60000;
		.@success_rate = 75;
		break;
	case 6:
		.@enchant_id = 36;
		.@enchant_name$ = "FLEE +5";
		.@cost = 60000;
		.@success_rate = 75;
		break;
	case 7:
		return;
	}
	
	// Aplicar
	callsub(S_ApplyEnchant, .@slot, .@item_id, .@target_slot, .@enchant_id, .@enchant_name$, .@cost, .@success_rate);
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Encantar Especiais
//═══════════════════════════════════════════════════════════

S_EnchantSpecial:
	.@slot = getarg(0);
	.@item_id = getarg(1);
	.@target_slot = getarg(2);
	
	mes "[Encantamentos Especiais]";
	mes "Escolha o encantamento:";
	
	switch(select("HP +100:SP +50:Regen HP:Regen SP:Critical +5:Cancelar")) {
	case 1:
		.@enchant_id = 51;
		.@enchant_name$ = "HP +100";
		.@cost = 80000;
		.@success_rate = 65;
		break;
	case 2:
		.@enchant_id = 52;
		.@enchant_name$ = "SP +50";
		.@cost = 80000;
		.@success_rate = 65;
		break;
	case 3:
		.@enchant_id = 53;
		.@enchant_name$ = "Regen HP";
		.@cost = 100000;
		.@success_rate = 50;
		break;
	case 4:
		.@enchant_id = 54;
		.@enchant_name$ = "Regen SP";
		.@cost = 100000;
		.@success_rate = 50;
		break;
	case 5:
		.@enchant_id = 55;
		.@enchant_name$ = "Critical +5";
		.@cost = 90000;
		.@success_rate = 60;
		break;
	case 6:
		return;
	}
	
	// Aplicar
	callsub(S_ApplyEnchant, .@slot, .@item_id, .@target_slot, .@enchant_id, .@enchant_name$, .@cost, .@success_rate);
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Encantar Aleatório
//═══════════════════════════════════════════════════════════

S_EnchantRandom:
	.@slot = getarg(0);
	.@item_id = getarg(1);
	.@target_slot = getarg(2);
	
	mes "[Encantamento Aleatório]";
	mes "^FFD700Sorteia um encantamento aleatório!^000000";
	mes " ";
	mes "Custo: ^FFD70030,000z^000000";
	mes "Taxa: ^00FF0050%^000000";
	mes " ";
	mes "^FF0000RISCO: Pode destruir o item!^000000";
	next;
	
	if (select("Tentar:Cancelar") == 2) {
		return;
	}
	
	// Escolher aleatório
	setarray .@enchant_ids[0], 1, 2, 3, 4, 5, 6, 31, 32, 33, 34, 51, 52;
	.@enchant_id = .@enchant_ids[rand(getarraysize(.@enchant_ids))];
	.@enchant_name$ = callfunc("F_GetEnchantName", .@enchant_id);
	
	// Aplicar
	callsub(S_ApplyEnchant, .@slot, .@item_id, .@target_slot, .@enchant_id, .@enchant_name$, 30000, 50);
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Aplicar Encantamento (CORE)
//═══════════════════════════════════════════════════════════

S_ApplyEnchant:
	.@slot = getarg(0);
	.@item_id = getarg(1);
	.@target_slot = getarg(2);
	.@enchant_id = getarg(3);
	.@enchant_name$ = getarg(4);
	.@cost = getarg(5);
	.@success_rate = getarg(6);
	
	mes "[Confirmar]";
	mes "Encantamento: ^FFD700" + .@enchant_name$ + "^000000";
	mes "Slot: " + .@target_slot;
	mes "Custo: ^FFD700" + .@cost + "z^000000";
	mes "Taxa de sucesso: ^00FF00" + .@success_rate + "%^000000";
	mes " ";
	mes "^FF0000AVISO: Falha destrói o item!^000000";
	next;
	
	mes "[Confirmar]";
	mes "Confirmar encantamento?";
	
	if (select("Sim:Não") == 2) {
		mes "Cancelado.";
		return;
	}
	
	// Validações
	if (Zeny < .@cost) {
		mes "[Encantador]";
		mes "^FF0000Zeny insuficiente!^000000";
		return;
	}
	
	// Cobrar
	Zeny -= .@cost;
	
	mes "[Encantador]";
	mes "^FFD700*Energia mágica envolve o item*^000000";
	mes "^FFD700*Poder ancestral flui...*^000000";
	next;
	
	// Rolar sucesso
	.@roll = rand(1, 100);
	
	if (.@roll <= .@success_rate) {
		// ═══════════════════════════
		// SUCESSO!
		// ═══════════════════════════
		
		mes "[Encantador]";
		mes "^00FF00✦ ENCANTAMENTO BEM-SUCEDIDO! ✦^000000";
		mes " ";
		mes "O item agora possui:";
		mes "^FFD700" + .@enchant_name$ + "^000000";
		
		specialeffect2 EF_ANGEL;
		specialeffect2 EF_BLESSING;
		
		// Salvar encantamento
		.@var$ = "#enchant_" + .@item_id + "_" + .@slot + "_slot" + .@target_slot;
		setd .@var$, .@enchant_id;
		
		// Estatísticas
		#enchant_success_count++;
		#enchant_total_spent += .@cost;
		
		announce strcharinfo(0) + " encantou " + getitemname(.@item_id) + " com " + .@enchant_name$ + "!", bc_self;
		
	}
	else {
		// ═══════════════════════════
		// FALHOU!
		// ═══════════════════════════
		
		mes "[Encantador]";
		mes "^FF0000✦ ENCANTAMENTO FALHOU! ✦^000000";
		mes " ";
		mes "^FF0000O item foi destruído!^000000";
		
		specialeffect2 EF_SUI_EXPLOSION;
		
		// Desequipar
		unequip .@slot;
		
		// Remover item
		delitem .@item_id, 1;
		
		// Limpar encantamentos salvos
		setd "#enchant_" + .@item_id + "_" + .@slot + "_slot1", 0;
		setd "#enchant_" + .@item_id + "_" + .@slot + "_slot2", 0;
		setd "#enchant_" + .@item_id + "_" + .@slot + "_slot3", 0;
		
		// Estatísticas
		#enchant_fail_count++;
		#enchant_total_spent += .@cost;
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Ver Encantamentos
//═══════════════════════════════════════════════════════════

S_ViewEnchants:
	mes "[Encantamentos Ativos]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	.@found = 0;
	
	// Verificar todos os slots
	setarray .@check_slots[0],
		EQP_HEAD_TOP, EQP_ARMOR, EQP_HAND_R,
		EQP_GARMENT, EQP_SHOES;
	
	setarray .@slot_names$[0],
		"Cabeça", "Armadura", "Arma", "Manto", "Sapatos";
	
	for (.@i = 0; .@i < getarraysize(.@check_slots); .@i++) {
		.@slot = .@check_slots[.@i];
		.@item_id = getequipid(.@slot);
		
		if (.@item_id > 0) {
			// Verificar encantamentos
			.@e1 = getd("#enchant_" + .@item_id + "_" + .@slot + "_slot1");
			.@e2 = getd("#enchant_" + .@item_id + "_" + .@slot + "_slot2");
			.@e3 = getd("#enchant_" + .@item_id + "_" + .@slot + "_slot3");
			
			if (.@e1 > 0 || .@e2 > 0 || .@e3 > 0) {
				.@item_name$ = getitemname(.@item_id);
				
				mes "^FFD700" + .@slot_names$[.@i] + ":^000000 " + .@item_name$;
				
				if (.@e1 > 0) {
					.@name$ = callfunc("F_GetEnchantName", .@e1);
					mes "  • " + .@name$;
				}
				
				if (.@e2 > 0) {
					.@name$ = callfunc("F_GetEnchantName", .@e2);
					mes "  • " + .@name$;
				}
				
				if (.@e3 > 0) {
					.@name$ = callfunc("F_GetEnchantName", .@e3);
					mes "  • " + .@name$;
				}
				
				mes " ";
				.@found = 1;
			}
		}
	}
	
	if (!.@found) {
		mes "^777777Nenhum encantamento ativo.^000000";
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Remover Encantamento
//═══════════════════════════════════════════════════════════

S_RemoveEnchant:
	mes "[Remover Encantamento]";
	mes "Remove UM encantamento específico.";
	mes " ";
	mes "Custo: ^FFD70010,000z^000000";
	mes "^00FF00Sucesso garantido!^000000";
	next;
	
	mes "[Remover]";
	mes "^777777(Sistema similar ao encantar)^000000";
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Resetar Item
//═══════════════════════════════════════════════════════════

S_ResetItem:
	mes "[Resetar Item]";
	mes "Remove TODOS os encantamentos.";
	mes " ";
	mes "Custo: ^FFD70020,000z^000000";
	mes "^00FF00Sucesso garantido!^000000";
	next;
	
	mes "[Resetar]";
	mes "^777777(Sistema similar ao encantar)^000000";
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Informações
//═══════════════════════════════════════════════════════════

S_Info:
	mes "[Informações]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Sistema de Encantamento^000000";
	mes " ";
	mes "Adiciona poderes especiais";
	mes "aos seus equipamentos!";
	next;
	
	mes "[Info]";
	mes "^FFD700Slots:^000000";
	mes "Cada item tem 3 slots.";
	mes "Preencha em ordem (1 → 2 → 3).";
	next;
	
	mes "[Info]";
	mes "^0000FFTaxas de Sucesso:^000000";
	mes "• Atributos +1: 80%";
	mes "• Atributos +2: 60%";
	mes "• Combat Stats: 70%";
	mes "• Especiais: 50-65%";
	mes "• Aleatório: 50%";
	next;
	
	mes "[Info]";
	mes "^FF0000IMPORTANTE:^000000";
	mes "Falha DESTRÓI o item!";
	mes "Encante com cuidado!";
	next;
	
	mes "[Info]";
	mes "^00FF00Estatísticas:^000000";
	mes "• Sucessos: " + #enchant_success_count;
	mes "• Falhas: " + #enchant_fail_count;
	mes "• Total gasto: " + #enchant_total_spent + "z";
	next;
	
	return;
}

//═══════════════════════════════════════════════════════════
// FUNÇÃO GLOBAL: Obter Nome do Encantamento
//═══════════════════════════════════════════════════════════

function	script	F_GetEnchantName	{
	.@id = getarg(0);
	
	// Atributos +1
	if (.@id >= 1 && .@id <= 6) {
		setarray .@names$[0], "", "STR +1", "AGI +1", "VIT +1", "INT +1", "DEX +1", "LUK +1";
		return .@names$[.@id];
	}
	
	// Atributos +2
	if (.@id >= 11 && .@id <= 16) {
		setarray .@names$[0], "", "STR +2", "AGI +2", "VIT +2", "INT +2", "DEX +2", "LUK +2";
		return .@names$[.@id - 10];
	}
	
	// Combat Stats
	if (.@id >= 31 && .@id <= 36) {
		setarray .@names$[0], "", "ATK +10", "MATK +10", "DEF +10", "MDEF +10", "HIT +5", "FLEE +5";
		return .@names$[.@id - 30];
	}
	
	// Especiais
	if (.@id >= 51 && .@id <= 55) {
		setarray .@names$[0], "", "HP +100", "SP +50", "Regen HP", "Regen SP", "Critical +5";
		return .@names$[.@id - 50];
	}
	
	return "Unknown";
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **Sistema de encantamento** - Múltiplos tipos  
✅ **Slots** - 3 encantamentos por item  
✅ **Taxa de sucesso** - Risco vs recompensa  
✅ **Armazenamento** - Variáveis por item/slot  
✅ **Categorias** - Atributos, Combat, Especiais  
✅ **Feedback visual** - Efeitos de sucesso/falha  
✅ **Estatísticas** - Track de tentativas  
✅ **Destruição** - Falha remove item  

### Checklist de Maestria

- [ ] Entendo o sistema de slots?
- [ ] Sei balancear taxas de sucesso?
- [ ] Uso variáveis para salvar encantamentos?
- [ ] Implemento feedback adequado?
- [ ] Crio múltiplas categorias?
- [ ] Valido custos corretamente?

---

**[→ Próxima Aula: Random Options](aula-13-random-options.md)**

[← Aula Anterior](aula-11-shops.md) | [Voltar ao Módulo](README.md)
