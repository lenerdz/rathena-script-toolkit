# Aula 19: Produção e Manufatura

## 🎯 Objetivo da Aula

Dominar sistemas de produção em massa, manufatura industrial, crafting em lote, progressão de fábrica, automação de produção, e criando economias de escala que permitam players produzirem grandes quantidades de itens com eficiência crescente e unlock de receitas avançadas.

**Duração estimada:** 2h30  
**Nível:** Avançado  
**Pré-requisito:** Aula 18 (Rental System)

---

## 📖 O Que É Produção em Massa?

### Analogia do Mundo Real

```
CRAFTEAR vs PRODUZIR EM MASSA:

CRAFTING NORMAL:
├─ 1 receita = 1 item
├─ Clica 100x para 100 itens
├─ Lento e tedioso
└─ Sem progressão

PRODUÇÃO EM MASSA:
├─ 1 lote = 10 itens
├─ Clica 1x para 10 itens
├─ Rápido e eficiente
├─ Fábrica evolui com uso!
└─ = ECONOMIA DE ESCALA!

RAGNAROK = Fábrica que cresce!
```

---

## 💡 Conceitos de Manufatura

### Sistema de Fábrica

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE FÁBRICA - CONCEITOS
//═══════════════════════════════════════════════════════════

/*
ESTRUTURA DA FÁBRICA:

1. NÍVEL (1-10):
   ├─ Determina capacidade
   ├─ 10 itens por nível/lote
   └─ Desbloq receitas

2. EXPERIÊNCIA:
   ├─ Ganha ao produzir
   ├─ 1000 EXP por nível
   └─ Level up disponível

3. EFICIÊNCIA:
   ├─ Reduz custos
   ├─ Aumenta velocidade
   └─ +5% por nível

4. AUTOMAÇÃO (Level 5+):
   ├─ Produção offline
   ├─ Queue de produção
   └─ Auto-venda

VISUAL:
┌──────────────────────┐
│ FACTORY LEVEL 5      │
├──────────────────────┤
│ Capacity: 50/lote    │
│ Efficiency: 125%     │
│ EXP: 3240/5000       │
├──────────────────────┤
│ Unlocked Recipes: 15 │
│ Automation: ON       │
└──────────────────────┘
*/

//═══════════════════════════════════════════════════════════
// PRODUÇÃO EM LOTE
//═══════════════════════════════════════════════════════════

// Sistema básico
.@batch_size = #factory_level * 10;  // 10 itens por nível

// Exemplo: Level 3 = 30 itens/lote

// Materiais necessários
.@materials_per_item = 5;  // 5 herbs = 1 potion
.@total_materials = .@batch_size * .@materials_per_item;

// Total = 30 * 5 = 150 herbs para 30 potions!

//═══════════════════════════════════════════════════════════
// PROGRESSÃO E UNLOCKS
//═══════════════════════════════════════════════════════════

/*
NÍVEL → UNLOCK:

Level 1:  Potions básicas
Level 2:  Arrows em massa
Level 3:  Equipamentos simples
Level 4:  Potions avançadas
Level 5:  AUTOMAÇÃO desbloqueada
Level 6:  Equipamentos avançados
Level 7:  Materiais raros
Level 8:  Crafting especial
Level 9:  Produção épica
Level 10: MASTERCRAFT (receitas secretas)
*/
```

---

## 🎓 Projeto Completo: Industrial Manufacturing System

```javascript
//═══════════════════════════════════════════════════════════
// INDUSTRIAL MANUFACTURING SYSTEM
// Sistema completo de produção em massa
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Factory Manager	4_M_MANAGER	{
	
	mes "[Gerente da Fábrica]";
	mes "^FFD700╔══════════════════════════╗^000000";
	mes "^FFD700║  INDUSTRIAL FACTORY      ║^000000";
	mes "^FFD700╚══════════════════════════╝^000000";
	mes " ";
	mes "Produção em massa e manufatura!";
	next;
	
	// Inicializar fábrica se necessário
	if (#factory_level == 0) {
		mes "[Gerente]";
		mes "Primeira vez aqui?";
		mes "Vou te dar uma fábrica inicial!";
		next;
		
		#factory_level = 1;
		#factory_exp = 0;
		#factory_total_produced = 0;
		#factory_unlocked_recipes = 5;  // Receitas iniciais
		
		mes "[Gerente]";
		mes "^00FF00Fábrica Nível 1 inicializada!^000000";
		mes " ";
		mes "• Capacidade: 10 itens/lote";
		mes "• Receitas disponíveis: 5";
		next;
	}
	
	while(1) {
		mes "[Gerente]";
		mes "^FFD700Fábrica Nível " + #factory_level + "^000000";
		mes "Capacidade: ^00FF00" + (#factory_level * 10) + " itens/lote^000000";
		mes " ";
		mes "O que deseja fazer?";
		
		switch(select("Produzir:Upgrade:Status:Receitas:Automação:Info:Sair")) {
		case 1:
			callsub(S_ProductionMenu);
			break;
		case 2:
			callsub(S_UpgradeFactory);
			break;
		case 3:
			callsub(S_FactoryStatus);
			break;
		case 4:
			callsub(S_RecipeList);
			break;
		case 5:
			callsub(S_Automation);
			break;
		case 6:
			callsub(S_FactoryInfo);
			break;
		case 7:
			mes "[Gerente]";
			mes "Volte sempre!";
			close;
		}
	}
	end;

//═══════════════════════════════════════════════════════════
// SUB: Menu de Produção
//═══════════════════════════════════════════════════════════

S_ProductionMenu:
	mes "[Produção em Massa]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Escolha uma categoria:";
	
	switch(select("Consumíveis:Materiais:Equipamentos:Especiais:Voltar")) {
	case 1:
		callsub(S_ProduceConsumables);
		break;
	case 2:
		callsub(S_ProduceMaterials);
		break;
	case 3:
		callsub(S_ProduceEquipment);
		break;
	case 4:
		callsub(S_ProduceSpecial);
		break;
	case 5:
		return;
	}
	
	return;

//───────────────────────────────────────────────────────────
// SUB: Produzir Consumíveis
//───────────────────────────────────────────────────────────

S_ProduceConsumables:
	mes "[Consumíveis]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Receitas disponíveis:^000000";
	
	.@choice = select(
		"Red Potion (Herb x5)",
		"Orange Potion (Lv2+, Herb x8)",
		"Yellow Potion (Lv3+, Herb x12)",
		"White Potion (Lv4+, Herb x20)",
		"Voltar"
	);
	
	switch(.@choice) {
	case 1:  // Red Potion
		.@item_id = 501;
		.@material_id = 507;  // Red Herb
		.@material_per_item = 5;
		.@cost_per_batch = 1000;
		.@name$ = "Red Potion";
		.@level_req = 1;
		break;
	case 2:  // Orange Potion
		.@item_id = 502;
		.@material_id = 507;
		.@material_per_item = 8;
		.@cost_per_batch = 2000;
		.@name$ = "Orange Potion";
		.@level_req = 2;
		break;
	case 3:  // Yellow Potion
		.@item_id = 503;
		.@material_id = 507;
		.@material_per_item = 12;
		.@cost_per_batch = 3500;
		.@name$ = "Yellow Potion";
		.@level_req = 3;
		break;
	case 4:  // White Potion
		.@item_id = 504;
		.@material_id = 507;
		.@material_per_item = 20;
		.@cost_per_batch = 6000;
		.@name$ = "White Potion";
		.@level_req = 4;
		break;
	case 5:
		return;
	}
	
	// Verificar level requisito
	if (#factory_level < .@level_req) {
		mes "[Produção]";
		mes "^FF0000Nível " + .@level_req + " necessário!^000000";
		mes " ";
		mes "Seu nível: " + #factory_level;
		next;
		return;
	}
	
	// Processar produção
	callsub(S_ProcessProduction, .@item_id, .@material_id, .@material_per_item, .@cost_per_batch, .@name$);
	
	return;

//───────────────────────────────────────────────────────────
// SUB: Produzir Materiais
//───────────────────────────────────────────────────────────

S_ProduceMaterials:
	mes "[Materiais]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Refinamento de materiais:^000000";
	
	.@choice = select(
		"Arrow (Tree Root x1)",
		"Silver Arrow (Lv2+, Iron x2)",
		"Fire Arrow (Lv3+, Coal x3)",
		"Voltar"
	);
	
	switch(.@choice) {
	case 1:
		.@item_id = 1750;     // Arrow
		.@material_id = 902;  // Tree Root
		.@material_per_item = 1;
		.@cost_per_batch = 500;
		.@name$ = "Arrow";
		.@level_req = 1;
		break;
	case 2:
		.@item_id = 1751;     // Silver Arrow
		.@material_id = 998;  // Iron
		.@material_per_item = 2;
		.@cost_per_batch = 1500;
		.@name$ = "Silver Arrow";
		.@level_req = 2;
		break;
	case 3:
		.@item_id = 1752;     // Fire Arrow
		.@material_id = 1003; // Coal
		.@material_per_item = 3;
		.@cost_per_batch = 2500;
		.@name$ = "Fire Arrow";
		.@level_req = 3;
		break;
	case 4:
		return;
	}
	
	if (#factory_level < .@level_req) {
		mes "[Produção]";
		mes "^FF0000Nível " + .@level_req + " necessário!^000000";
		next;
		return;
	}
	
	callsub(S_ProcessProduction, .@item_id, .@material_id, .@material_per_item, .@cost_per_batch, .@name$);
	
	return;

//───────────────────────────────────────────────────────────
// SUB: Produzir Equipamentos
//───────────────────────────────────────────────────────────

S_ProduceEquipment:
	mes "[Equipamentos]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^FFD700Requer Nível 3+^000000";
	
	if (#factory_level < 3) {
		mes " ";
		mes "^FF0000Upgrade sua fábrica primeiro!^000000";
		next;
		return;
	}
	
	mes " ";
	mes "^00FF00Receitas de equipamentos:^000000";
	
	.@choice = select(
		"Cotton Shirt (Cotton x10)",
		"Iron Sword (Lv4+, Iron x15)",
		"Steel Shield (Lv5+, Steel x20)",
		"Voltar"
	);
	
	switch(.@choice) {
	case 1:
		.@item_id = 2301;     // Cotton Shirt
		.@material_id = 914;  // Cotton
		.@material_per_item = 10;
		.@cost_per_batch = 5000;
		.@name$ = "Cotton Shirt";
		.@level_req = 3;
		break;
	case 2:
		.@item_id = 1119;     // Sword
		.@material_id = 998;  // Iron
		.@material_per_item = 15;
		.@cost_per_batch = 10000;
		.@name$ = "Iron Sword";
		.@level_req = 4;
		break;
	case 3:
		.@item_id = 2103;     // Shield
		.@material_id = 999;  // Steel
		.@material_per_item = 20;
		.@cost_per_batch = 20000;
		.@name$ = "Steel Shield";
		.@level_req = 5;
		break;
	case 4:
		return;
	}
	
	if (#factory_level < .@level_req) {
		mes "[Produção]";
		mes "^FF0000Nível " + .@level_req + " necessário!^000000";
		next;
		return;
	}
	
	callsub(S_ProcessProduction, .@item_id, .@material_id, .@material_per_item, .@cost_per_batch, .@name$);
	
	return;

//───────────────────────────────────────────────────────────
// SUB: Produzir Especiais
//───────────────────────────────────────────────────────────

S_ProduceSpecial:
	mes "[Produção Especial]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^FF8C00Requer Nível 7+^000000";
	
	if (#factory_level < 7) {
		mes " ";
		mes "^FF0000Upgrade necessário!^000000";
		mes "Itens especiais requerem fábrica avançada.";
		next;
		return;
	}
	
	mes " ";
	mes "^00FF00Receitas especiais desbloqueadas!^000000";
	mes " ";
	mes "^777777(Sistema expandível)^000000";
	
	next;
	return;

//───────────────────────────────────────────────────────────
// SUB: Processar Produção (CORE)
//───────────────────────────────────────────────────────────

S_ProcessProduction:
	.@item_id = getarg(0);
	.@material_id = getarg(1);
	.@material_per_item = getarg(2);
	.@cost_per_batch = getarg(3);
	.@name$ = getarg(4);
	
	// Calcular capacidade
	.@batch_size = #factory_level * 10;
	.@efficiency = 100 + (#factory_level * 5);  // 105%, 110%, etc
	
	// Ajustar custo pela eficiência
	.@adjusted_cost = (.@cost_per_batch * 100) / .@efficiency;
	
	mes "[Produzir: " + .@name$ + "]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Capacidade: ^00FF00" + .@batch_size + " itens/lote^000000";
	mes "Eficiência: ^FFD700" + .@efficiency + "%^000000";
	mes " ";
	mes "Quantos lotes produzir?";
	mes "^777777(1-10)^000000";
	
	input .@batches, 1, 10;
	
	// Calcular totais
	.@total_output = .@batch_size * .@batches;
	.@total_materials = .@total_output * .@material_per_item;
	.@total_cost = .@adjusted_cost * .@batches;
	.@exp_gained = .@batches * 100;
	
	mes "[Resumo de Produção]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Produção:^000000";
	mes "• Item: " + .@name$;
	mes "• Quantidade: ^FFD700" + .@total_output + "^000000";
	mes " ";
	mes "^FF8C00Custos:^000000";
	mes "• Materiais: " + .@total_materials + "x " + getitemname(.@material_id);
	mes "• Zeny: " + callfunc("F_FormatNumber", .@total_cost) + "z";
	mes " ";
	mes "^0000FFEXP Ganho: +" + .@exp_gained + "^000000";
	next;
	
	mes "[Produção]";
	mes "Confirmar produção?";
	
	if (select("Sim:Não") == 2) {
		mes "Cancelado.";
		next;
		return;
	}
	
	// ═══════════════════════════════
	// VALIDAÇÕES
	// ═══════════════════════════════
	
	// Validar materiais
	if (countitem(.@material_id) < .@total_materials) {
		mes "[Produção]";
		mes "^FF0000Materiais insuficientes!^000000";
		mes " ";
		mes "Necessário: " + .@total_materials;
		mes "Você tem: " + countitem(.@material_id);
		next;
		return;
	}
	
	// Validar Zeny
	if (Zeny < .@total_cost) {
		mes "[Produção]";
		mes "^FF0000Zeny insuficiente!^000000";
		mes " ";
		mes "Necessário: " + .@total_cost + "z";
		mes "Você tem: " + Zeny + "z";
		next;
		return;
	}
	
	// Validar peso
	.@item_weight = getiteminfo(.@item_id, 6);
	.@total_weight = .@item_weight * .@total_output;
	
	if ((Weight + .@total_weight) > MaxWeight) {
		mes "[Produção]";
		mes "^FF0000Peso insuficiente!^000000";
		mes " ";
		mes "Peso dos itens: " + (.@total_weight / 10);
		mes "Espaço livre: " + ((MaxWeight - Weight) / 10);
		next;
		return;
	}
	
	// Validar slots
	if (!checkweight(.@item_id, .@total_output)) {
		mes "[Produção]";
		mes "^FF0000Inventário cheio!^000000";
		next;
		return;
	}
	
	// ═══════════════════════════════
	// PROCESSAR PRODUÇÃO
	// ═══════════════════════════════
	
	// Remover materiais
	delitem .@material_id, .@total_materials;
	
	// Cobrar Zeny
	Zeny -= .@total_cost;
	
	// Animação
	mes "[Fábrica]";
	mes "^FFD700█████ PRODUZINDO █████^000000";
	mes " ";
	mes "Processando materiais...";
	next;
	
	mes "[Fábrica]";
	mes "^00FF00█████████ 50% █████████^000000";
	mes " ";
	mes "Montando itens...";
	next;
	
	// Dar itens
	getitem .@item_id, .@total_output;
	
	// Adicionar EXP
	#factory_exp += .@exp_gained;
	
	// Estatísticas
	#factory_total_produced += .@total_output;
	
	// ═══════════════════════════════
	// FEEDBACK
	// ═══════════════════════════════
	
	mes "[Produção Completa!]";
	mes "^00FF00╔══════════════════════╗^000000";
	mes "^00FF00║  SUCESSO!            ║^000000";
	mes "^00FF00╚══════════════════════╝^000000";
	mes " ";
	mes "Produzido: ^FFD700" + .@total_output + "x " + .@name$ + "^000000";
	mes "EXP ganho: ^0000FF+" + .@exp_gained + "^000000";
	
	// Check level up
	.@exp_needed = #factory_level * 1000;
	
	if (#factory_exp >= .@exp_needed) {
		mes " ";
		mes "^FFD700⚠ Fábrica pode ser melhorada!^000000";
		mes "EXP: " + #factory_exp + "/" + .@exp_needed;
	}
	
	specialeffect2 EF_STEAL;
	dispbottom "═════════════════════════════";
	dispbottom "Produção: " + .@total_output + "x " + .@name$;
	dispbottom "═════════════════════════════";
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Upgrade da Fábrica
//═══════════════════════════════════════════════════════════

S_UpgradeFactory:
	mes "[Upgrade da Fábrica]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Nível atual: ^00FF00" + #factory_level + "/10^000000";
	
	.@exp_needed = #factory_level * 1000;
	.@percent = (#factory_exp * 100) / .@exp_needed;
	
	mes "EXP: " + #factory_exp + "/" + .@exp_needed + " (" + .@percent + "%)";
	next;
	
	if (#factory_level >= 10) {
		mes "[Upgrade]";
		mes "^FFD700Fábrica no nível MÁXIMO!^000000";
		mes " ";
		mes "Parabéns! Você alcançou o topo!";
		next;
		return;
	}
	
	if (#factory_exp < .@exp_needed) {
		mes "[Upgrade]";
		mes "^FF0000EXP insuficiente!^000000";
		mes " ";
		mes "Continue produzindo para ganhar EXP.";
		mes "Cada lote produzido dá 100 EXP.";
		next;
		return;
	}
	
	.@upgrade_cost = #factory_level * 100000;  // 100k, 200k, 300k...
	.@new_capacity = (#factory_level + 1) * 10;
	.@new_efficiency = 100 + ((#factory_level + 1) * 5);
	
	mes "[Upgrade para Nível " + (#factory_level + 1) + "]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^FF8C00Custo: " + callfunc("F_FormatNumber", .@upgrade_cost) + "z^000000";
	mes " ";
	mes "^00FF00Benefícios:^000000";
	mes "• Capacidade: " + (#factory_level * 10) + " → ^FFD700" + .@new_capacity + "^000000";
	mes "• Eficiência: " + (100 + #factory_level * 5) + "% → ^FFD700" + .@new_efficiency + "%^000000";
	
	// Unlocks especiais
	if (#factory_level + 1 == 3) {
		mes "• ^00FF00UNLOCK: Equipamentos^000000";
	}
	else if (#factory_level + 1 == 5) {
		mes "• ^FFD700UNLOCK: Automação^000000";
	}
	else if (#factory_level + 1 == 7) {
		mes "• ^FF00FFUNLOCK: Produção Especial^000000";
	}
	else if (#factory_level + 1 == 10) {
		mes "• ^FF0000UNLOCK: Mastercraft!^000000";
	}
	
	next;
	
	mes "[Upgrade]";
	mes "Confirmar upgrade?";
	
	if (select("Sim:Não") == 2) {
		mes "Cancelado.";
		next;
		return;
	}
	
	if (Zeny < .@upgrade_cost) {
		mes "[Upgrade]";
		mes "^FF0000Zeny insuficiente!^000000";
		next;
		return;
	}
	
	// Processar
	Zeny -= .@upgrade_cost;
	#factory_level++;
	#factory_exp = 0;
	
	// Adicionar receitas desbloqueadas
	if (#factory_level == 3) {
		#factory_unlocked_recipes += 5;
	}
	else if (#factory_level == 5) {
		#factory_unlocked_recipes += 8;
	}
	else if (#factory_level == 7) {
		#factory_unlocked_recipes += 10;
	}
	
	mes "[Upgrade Completo!]";
	mes "^00FF00╔══════════════════════╗^000000";
	mes "^00FF00║  LEVEL UP!           ║^000000";
	mes "^00FF00╚══════════════════════╝^000000";
	mes " ";
	mes "Novo nível: ^FFD700" + #factory_level + "^000000";
	
	announce strcharinfo(0) + " melhorou a fábrica para nível " + #factory_level + "!", bc_self | bc_blue;
	specialeffect2 EF_ANGEL;
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Status da Fábrica
//═══════════════════════════════════════════════════════════

S_FactoryStatus:
	mes "[Status da Fábrica]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	.@exp_needed = #factory_level * 1000;
	.@percent = (#factory_exp * 100) / .@exp_needed;
	.@bar_filled = .@percent / 10;
	
	// Barra visual
	.@bar$ = "^00FF00";
	for (.@i = 0; .@i < .@bar_filled; .@i++) {
		.@bar$ += "█";
	}
	.@bar$ += "^777777";
	for (.@i = .@bar_filled; .@i < 10; .@i++) {
		.@bar$ += "░";
	}
	.@bar$ += "^000000";
	
	mes "^FFD700Nível: " + #factory_level + "/10^000000";
	mes .@bar$;
	mes "EXP: " + #factory_exp + "/" + .@exp_needed + " (" + .@percent + "%)";
	next;
	
	mes "[Status]";
	mes "^00FF00Capacidade e Eficiência:^000000";
	mes "• Produção/lote: ^FFD700" + (#factory_level * 10) + " itens^000000";
	mes "• Eficiência: ^FFD700" + (100 + #factory_level * 5) + "%^000000";
	mes "• Redução de custo: ^00FF00" + (#factory_level * 5) + "%^000000";
	next;
	
	mes "[Status]";
	mes "^0000FFReceitas e Estatísticas:^000000";
	mes "• Receitas desbloqueadas: " + #factory_unlocked_recipes;
	mes "• Total produzido: ^FFD700" + #factory_total_produced + "^000000";
	mes "• Upgrades realizados: " + (#factory_level - 1);
	next;
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Lista de Receitas
//═══════════════════════════════════════════════════════════

S_RecipeList:
	mes "[Receitas Disponíveis]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Total desbloqueado: ^00FF00" + #factory_unlocked_recipes + "^000000";
	next;
	
	mes "[Receitas - Nível 1]";
	mes "• Red Potion";
	mes "• Arrow";
	next;
	
	if (#factory_level >= 2) {
		mes "[Receitas - Nível 2]";
		mes "• Orange Potion";
		mes "• Silver Arrow";
		next;
	}
	
	if (#factory_level >= 3) {
		mes "[Receitas - Nível 3]";
		mes "• Yellow Potion";
		mes "• Fire Arrow";
		mes "• Cotton Shirt";
		next;
	}
	
	if (#factory_level >= 4) {
		mes "[Receitas - Nível 4]";
		mes "• White Potion";
		mes "• Iron Sword";
		next;
	}
	
	if (#factory_level >= 5) {
		mes "[Receitas - Nível 5+]";
		mes "• Steel Shield";
		mes "• Automação disponível";
		mes "• Mais receitas...";
		next;
	}
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Sistema de Automação
//═══════════════════════════════════════════════════════════

S_Automation:
	mes "[Sistema de Automação]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	if (#factory_level < 5) {
		mes "^FF0000Nível 5 necessário!^000000";
		mes " ";
		mes "Upgrade sua fábrica para";
		mes "desbloquear automação.";
		next;
		return;
	}
	
	mes "^00FF00Sistema desbloqueado!^000000";
	mes " ";
	mes "^FFD700Funcionalidades:^000000";
	mes "• Produção offline";
	mes "• Queue de produção";
	mes "• Auto-coleta de recursos";
	mes " ";
	mes "^777777(Sistema avançado - expansível)^000000";
	next;
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Informações
//═══════════════════════════════════════════════════════════

S_FactoryInfo:
	mes "[Informações]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Sistema de Manufatura Industrial^000000";
	mes " ";
	mes "Produza itens em massa com";
	mes "eficiência crescente!";
	next;
	
	mes "[Info]";
	mes "^FFD700Como funciona:^000000";
	mes "1. Escolha uma receita";
	mes "2. Defina quantos lotes";
	mes "3. Pague materiais + Zeny";
	mes "4. Receba MUITOS itens!";
	mes "5. Ganhe EXP e melhore";
	next;
	
	mes "[Info]";
	mes "^0000FFVantagens:^000000";
	mes "• Produção em massa (10+ itens)";
	mes "• Eficiência aumenta com nível";
	mes "• Custos reduzidos progressivamente";
	mes "• Novas receitas desbloqueadas";
	mes "• Automação em níveis altos";
	next;
	
	mes "[Info]";
	mes "^FFD700Progressão:^000000";
	mes "Nível 1: Básicos";
	mes "Nível 3: Equipamentos";
	mes "Nível 5: Automação";
	mes "Nível 7: Itens especiais";
	mes "Nível 10: Mastercraft!";
	next;
	
	return;
}

//═══════════════════════════════════════════════════════════
// FUNÇÃO AUXILIAR: Formatação
//═══════════════════════════════════════════════════════════

function	script	F_FormatNumber	{
	.@num = getarg(0);
	.@num$ = "" + .@num;
	
	// Retorno simplificado
	return .@num$;
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **Produção em lote** - Múltiplos itens de uma vez  
✅ **Sistema de níveis** - Fábrica evolui com uso  
✅ **Eficiência** - Custos reduzidos progressivamente  
✅ **Receitas unlock** - Novas receitas por nível  
✅ **Validações** - Materiais, zeny, peso, slots  
✅ **EXP system** - Progressão por produção  
✅ **Categorias** - Consumíveis, materiais, equipamentos  
✅ **Automação** - Sistema avançado nível 5+  

### Checklist de Maestria

- [ ] Implemento produção em lote?
- [ ] Sistema de níveis funciona?
- [ ] Eficiência aumenta com progressão?
- [ ] Valido todos os recursos?
- [ ] Unlock de receitas por nível?
- [ ] Feedback visual adequado?

---

**[→ Próxima Aula: Projeto Final do Módulo](aula-20-projeto-final.md)**

[← Aula Anterior](aula-18-rental.md) | [Voltar ao Módulo](README.md)
