# Aula 09: Sistema de Crafting Avançado

## 🎯 Objetivo da Aula

Criar sistemas complexos de crafting com árvores de receitas, progressão de habilidade, descoberta de novas receitas, taxa de sucesso/falha e sistemas de unlock baseados em achievement, proporcionando profundidade e engajamento ao gameplay.

**Duração estimada:** 3h  
**Nível:** Avançado  
**Pré-requisito:** Aula 08 (Loot Systems)

---

## 📖 O Que É Crafting?

### Analogia do Mundo Real

```
OFICINA DE FERREIRO:

1. Você tem RECEITA (blueprint)
2. Precisa de MATERIAIS (ferro, madeira)
3. Paga CUSTO (tempo, energia)
4. Tem CHANCE de falhar
5. Ganha EXPERIÊNCIA

RAGNAROK CRAFTING = Igual!
├─ Receitas (recipes)
├─ Materiais (items)
├─ Zeny (custo)
├─ Taxa de sucesso (RNG)
└─ Progressão (craft level)
```

---

## 💡 Estrutura de Receita

### Anatomia de uma Receita

```javascript
//═══════════════════════════════════════════════════════════
// ESTRUTURA DE RECEITA
//═══════════════════════════════════════════════════════════

/*
Receita completa contém:

┌─────────────────────────────────────────────┐
│ ID DA RECEITA:    1                         │
├─────────────────────────────────────────────┤
│ NOME:             "Potion Bundle"           │
├─────────────────────────────────────────────┤
│ CATEGORIA:        Consumíveis               │
├─────────────────────────────────────────────┤
│ RESULTADO:        617 (Potion Bundle)       │
│                   Quantidade: 1             │
├─────────────────────────────────────────────┤
│ MATERIAIS:                                  │
│   - 501 (Red Potion) x50                    │
│   - 502 (Orange Potion) x30                 │
│   - 503 (Yellow Potion) x20                 │
├─────────────────────────────────────────────┤
│ CUSTO ZENY:       10,000z                   │
├─────────────────────────────────────────────┤
│ LEVEL REQ:        20                        │
├─────────────────────────────────────────────┤
│ TAXA SUCESSO:     95%                       │
├─────────────────────────────────────────────┤
│ CRAFT EXP:        200                       │
└─────────────────────────────────────────────┘
*/

//═══════════════════════════════════════════════════════════
// ARMAZENAMENTO: Usando Arrays Paralelos
//═══════════════════════════════════════════════════════════

// Recipe ID 1: Potion Bundle
.recipe_1_result_id = 617;
.recipe_1_result_amount = 1;
.recipe_1_result_name$ = "Potion Bundle";

setarray .recipe_1_materials[0], 501, 502, 503;
setarray .recipe_1_mat_amounts[0], 50, 30, 20;
.recipe_1_material_count = 3;

.recipe_1_zeny_cost = 10000;
.recipe_1_level_required = 20;
.recipe_1_success_rate = 95;
.recipe_1_craft_exp = 200;
.recipe_1_category = 1;  // 1=Consumíveis, 2=Equipamentos, etc

//═══════════════════════════════════════════════════════════
// FUNÇÃO: Carregar Receita
//═══════════════════════════════════════════════════════════

function	script	F_LoadRecipe	{
	// getarg(0) = recipe_id
	
	.@recipe_id = getarg(0);
	
	// Limpar arrays globais
	cleararray $@recipe_materials[0], 0, 10;
	cleararray $@recipe_mat_amounts[0], 0, 10;
	
	// Carregar dados
	switch (.@recipe_id) {
	case 1:  // Potion Bundle
		$@recipe_result_id = 617;
		$@recipe_result_amount = 1;
		$@recipe_result_name$ = "Potion Bundle";
		
		setarray $@recipe_materials[0], 501, 502, 503;
		setarray $@recipe_mat_amounts[0], 50, 30, 20;
		$@recipe_material_count = 3;
		
		$@recipe_zeny_cost = 10000;
		$@recipe_level_required = 20;
		$@recipe_success_rate = 95;
		$@recipe_craft_exp = 200;
		$@recipe_category = 1;
		break;
		
	case 2:  // Iron Sword +3
		$@recipe_result_id = 1201;
		$@recipe_result_amount = 1;
		$@recipe_result_name$ = "Iron Sword +3";
		
		setarray $@recipe_materials[0], 998, 1003;  // Iron, Coal
		setarray $@recipe_mat_amounts[0], 10, 5;
		$@recipe_material_count = 2;
		
		$@recipe_zeny_cost = 5000;
		$@recipe_level_required = 30;
		$@recipe_success_rate = 80;
		$@recipe_craft_exp = 300;
		$@recipe_category = 2;
		break;
		
	case 3:  // Steel Armor +5
		$@recipe_result_id = 2311;
		$@recipe_result_amount = 1;
		$@recipe_result_name$ = "Steel Armor +5";
		
		setarray $@recipe_materials[0], 999, 4003;  // Steel, Thara Frog Card
		setarray $@recipe_mat_amounts[0], 20, 1;
		$@recipe_material_count = 2;
		
		$@recipe_zeny_cost = 50000;
		$@recipe_level_required = 50;
		$@recipe_success_rate = 60;
		$@recipe_craft_exp = 500;
		$@recipe_category = 2;
		break;
		
	default:
		return 0;  // Receita não encontrada
	}
	
	return 1;  // Sucesso
}
```

---

## 🔨 Sistema de Categorias

### Organização de Receitas

```javascript
//═══════════════════════════════════════════════════════════
// CATEGORIAS DE CRAFTING
//═══════════════════════════════════════════════════════════

/*
1 = Consumíveis
    ├─ Potions
    ├─ Food
    └─ Buffs

2 = Equipamentos
    ├─ Armas
    ├─ Armaduras
    └─ Acessórios

3 = Materiais
    ├─ Refined Ores
    ├─ Processed Materials
    └─ Components

4 = Especiais
    ├─ Crystals
    ├─ Tickets
    └─ Unique Items
*/

//═══════════════════════════════════════════════════════════
// FUNÇÃO: Listar Receitas por Categoria
//═══════════════════════════════════════════════════════════

function	script	F_GetRecipesByCategory	{
	// getarg(0) = category (1-4)
	// Retorna quantidade e preenche $@category_recipes[]
	
	.@category = getarg(0);
	
	cleararray $@category_recipes[0], 0, 50;
	.@count = 0;
	
	// Verificar TODAS as receitas (exemplo: 100 receitas)
	for (.@i = 1; .@i <= 100; .@i++) {
		// Verificar se player conhece a receita
		.@known_var$ = "#craft_recipe_" + .@i;
		if (!getd(.@known_var$)) {
			continue;  // Não conhece
		}
		
		// Carregar receita para verificar categoria
		if (!callfunc("F_LoadRecipe", .@i)) {
			continue;  // Receita inválida
		}
		
		// Verificar categoria
		if ($@recipe_category == .@category) {
			$@category_recipes[.@count] = .@i;
			.@count++;
		}
	}
	
	return .@count;
}
```

---

## 🎓 Projeto Completo: Master Crafter System

```javascript
//═══════════════════════════════════════════════════════════
// MASTER CRAFTER SYSTEM
// Sistema completo com progressão, descobertas e estatísticas
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Mestre Artesão	4_M_SMITH	{
	
	mes "[Mestre Artesão]";
	mes "^FFD700╔══════════════════════════╗^000000";
	mes "^FFD700║  CRAFTING WORKSHOP       ║^000000";
	mes "^FFD700╚══════════════════════════╝^000000";
	mes " ";
	mes "Bem-vindo à oficina de crafting!";
	next;
	
	// Inicializar sistema (primeira vez)
	if (#craft_initialized == 0) {
		#craft_initialized = 1;
		
		// Receitas iniciais (sempre disponíveis)
		#craft_recipe_1 = 1;  // Potion Bundle
		#craft_recipe_2 = 1;  // Iron Sword
		
		#craft_level = 1;
		#craft_experience = 0;
		
		mes "[Mestre]";
		mes "^00FF00Sistema de Crafting inicializado!^000000";
		mes " ";
		mes "Você aprendeu 2 receitas básicas!";
		next;
	}
	
	while(1) {
		mes "[Mestre Artesão]";
		mes "O que deseja fazer?";
		
		switch(select("Craftar Item:Ver Receitas:Descobrir Receitas:Meu Progresso:Info:Sair")) {
		case 1:
			callsub(S_CraftMenu);
			break;
		case 2:
			callsub(S_ShowRecipes);
			break;
		case 3:
			callsub(S_DiscoverRecipes);
			break;
		case 4:
			callsub(S_ShowProgress);
			break;
		case 5:
			callsub(S_Info);
			break;
		case 6:
			mes "[Mestre]";
			mes "Volte sempre!";
			close;
		}
	}
	end;

//═══════════════════════════════════════════════════════════
// SUB: Menu de Crafting
//═══════════════════════════════════════════════════════════

S_CraftMenu:
	mes "[Craftar]";
	mes "Escolha uma categoria:";
	
	switch(select("Consumíveis:Equipamentos:Materiais:Especiais:Voltar")) {
	case 1:
		callsub(S_CraftCategory, 1, "Consumíveis");
		break;
	case 2:
		callsub(S_CraftCategory, 2, "Equipamentos");
		break;
	case 3:
		callsub(S_CraftCategory, 3, "Materiais");
		break;
	case 4:
		callsub(S_CraftCategory, 4, "Especiais");
		break;
	case 5:
		return;
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Listar Receitas de Categoria
//═══════════════════════════════════════════════════════════

S_CraftCategory:
	.@category = getarg(0);
	.@category_name$ = getarg(1);
	
	mes "[" + .@category_name$ + "]";
	mes "Receitas disponíveis:";
	mes " ";
	
	// Obter receitas
	.@count = callfunc("F_GetRecipesByCategory", .@category);
	
	if (.@count == 0) {
		mes "^777777Nenhuma receita nesta categoria.^000000";
		mes " ";
		mes "Explore e descubra novas receitas!";
		next;
		return;
	}
	
	// Construir menu
	.@menu$ = "";
	cleararray .@recipe_names$[0], "", 50;
	
	for (.@i = 0; .@i < .@count; .@i++) {
		.@recipe_id = $@category_recipes[.@i];
		
		// Carregar receita para obter nome
		callfunc("F_LoadRecipe", .@recipe_id);
		.@recipe_names$[.@i] = $@recipe_result_name$;
		
		.@menu$ += .@recipe_names$[.@i] + ":";
	}
	.@menu$ += "Voltar";
	
	.@choice = select(.@menu$) - 1;
	
	if (.@choice >= .@count) {
		return;
	}
	
	// Craftar receita escolhida
	.@recipe_id = $@category_recipes[.@choice];
	callsub(S_CraftRecipe, .@recipe_id);
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Craftar Receita
//═══════════════════════════════════════════════════════════

S_CraftRecipe:
	.@recipe_id = getarg(0);
	
	// Carregar dados da receita
	if (!callfunc("F_LoadRecipe", .@recipe_id)) {
		mes "[Erro]";
		mes "Receita não encontrada!";
		next;
		return;
	}
	
	// ════════════════════════════════════
	// MOSTRAR RECEITA
	// ════════════════════════════════════
	
	mes "[Receita: " + $@recipe_result_name$ + "]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Resultado:^000000";
	mes "• " + $@recipe_result_name$ + " ^FFD700x" + $@recipe_result_amount + "^000000";
	next;
	
	mes "[Receita]";
	mes "^FFD700Materiais Necessários:^000000";
	mes " ";
	
	.@can_craft = 1;
	
	for (.@i = 0; .@i < $@recipe_material_count; .@i++) {
		.@mat_id = $@recipe_materials[.@i];
		.@mat_need = $@recipe_mat_amounts[.@i];
		.@mat_has = countitem(.@mat_id);
		.@mat_name$ = getitemname(.@mat_id);
		
		if (.@mat_has >= .@mat_need) {
			mes "• " + .@mat_name$ + " ^00FF00" + .@mat_has + "/" + .@mat_need + "^000000";
		}
		else {
			mes "• " + .@mat_name$ + " ^FF0000" + .@mat_has + "/" + .@mat_need + "^000000";
			.@can_craft = 0;
		}
	}
	
	mes " ";
	
	if ($@recipe_zeny_cost > 0) {
		if (Zeny >= $@recipe_zeny_cost) {
			mes "• Zeny: ^00FF00" + $@recipe_zeny_cost + "z^000000";
		}
		else {
			mes "• Zeny: ^FF0000" + $@recipe_zeny_cost + "z^000000";
			.@can_craft = 0;
		}
	}
	
	next;
	
	mes "[Receita]";
	mes "^0000FFRequisitos:^000000";
	mes "• Level mínimo: " + $@recipe_level_required;
	mes "• Taxa de sucesso: ^FFD700" + $@recipe_success_rate + "%^000000";
	mes "• EXP de Craft: +" + $@recipe_craft_exp;
	next;
	
	// ════════════════════════════════════
	// CONFIRMAR
	// ════════════════════════════════════
	
	mes "[Receita]";
	
	if (!.@can_craft) {
		mes "^FF0000Você não tem os materiais!^000000";
		next;
		return;
	}
	
	mes "Confirmar craft?";
	
	if (select("Sim:Não") == 2) {
		mes "Craft cancelado.";
		next;
		return;
	}
	
	// ════════════════════════════════════
	// VALIDAÇÕES
	// ════════════════════════════════════
	
	// Level
	if (BaseLevel < $@recipe_level_required) {
		mes "[Mestre]";
		mes "^FF0000Level insuficiente!^000000";
		mes "Necessário: Level " + $@recipe_level_required;
		next;
		return;
	}
	
	// Materiais (verificar novamente)
	for (.@i = 0; .@i < $@recipe_material_count; .@i++) {
		if (countitem($@recipe_materials[.@i]) < $@recipe_mat_amounts[.@i]) {
			mes "[Mestre]";
			mes "^FF0000Materiais insuficientes!^000000";
			next;
			return;
		}
	}
	
	// Zeny
	if (Zeny < $@recipe_zeny_cost) {
		mes "[Mestre]";
		mes "^FF0000Zeny insuficiente!^000000";
		next;
		return;
	}
	
	// Peso/Espaço
	if (Weight >= MaxWeight * 90 / 100) {
		mes "[Mestre]";
		mes "^FF0000Muito pesado!^000000";
		next;
		return;
	}
	
	// ════════════════════════════════════
	// PROCESSAR CRAFT
	// ════════════════════════════════════
	
	mes "[Mestre]";
	mes "^FFD700*Preparando materiais...*^000000";
	next;
	
	// Remover materiais
	for (.@i = 0; .@i < $@recipe_material_count; .@i++) {
		delitem $@recipe_materials[.@i], $@recipe_mat_amounts[.@i];
	}
	
	// Remover Zeny
	Zeny -= $@recipe_zeny_cost;
	
	mes "[Mestre]";
	mes "^FFD700*Trabalhando...*^000000";
	next;
	
	// Rolar sucesso
	.@roll = rand(1, 100);
	
	if (.@roll <= $@recipe_success_rate) {
		// ═══════════════════════════
		// SUCESSO!
		// ═══════════════════════════
		
		// Dar item
		getitem $@recipe_result_id, $@recipe_result_amount;
		
		mes "[Mestre]";
		mes "^00FF00CRAFT BEM-SUCEDIDO!^000000";
		mes " ";
		mes "Você criou:";
		mes "• ^FFD700" + $@recipe_result_name$ + " x" + $@recipe_result_amount + "^000000";
		
		specialeffect2 EF_ANGEL;
		
		// ═══════════════════════════
		// PROGRESSÃO
		// ═══════════════════════════
		
		// Incrementar contador da receita
		.@count_var$ = "#craft_count_" + .@recipe_id;
		setd .@count_var$, getd(.@count_var$) + 1;
		
		// Adicionar EXP
		#craft_experience += $@recipe_craft_exp;
		
		// Verificar level up
		.@old_level = #craft_level;
		.@new_level = 1 + (#craft_experience / 1000);
		if (.@new_level > 10) .@new_level = 10;
		
		if (.@new_level > .@old_level) {
			#craft_level = .@new_level;
			
			mes " ";
			mes "^FFD700✦ CRAFT LEVEL UP! ✦^000000";
			mes "Novo nível: ^00FF00" + .@new_level + "^000000";
			
			announce strcharinfo(0) + " atingiu Craft Level " + .@new_level + "!", bc_self;
		}
		
		// Verificar novas receitas desbloqueadas
		callsub(S_CheckUnlocks, .@recipe_id);
		
	}
	else {
		// ═══════════════════════════
		// FALHOU!
		// ═══════════════════════════
		
		mes "[Mestre]";
		mes "^FF0000CRAFT FALHOU!^000000";
		mes " ";
		mes "^777777Os materiais foram perdidos...^000000";
		
		specialeffect2 EF_SUI_EXPLOSION;
		
		// Refund parcial (50%)
		.@refunded = 0;
		for (.@i = 0; .@i < $@recipe_material_count; .@i++) {
			.@refund_amount = $@recipe_mat_amounts[.@i] / 2;
			if (.@refund_amount > 0) {
				getitem $@recipe_materials[.@i], .@refund_amount;
				.@refunded = 1;
			}
		}
		
		if (.@refunded) {
			mes " ";
			mes "Você recuperou 50% dos materiais.";
		}
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Ver Todas as Receitas
//═══════════════════════════════════════════════════════════

S_ShowRecipes:
	mes "[Livro de Receitas]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	// Contar receitas
	.@total = 20;  // Total de receitas no jogo
	.@known = 0;
	
	for (.@i = 1; .@i <= .@total; .@i++) {
		if (getd("#craft_recipe_" + .@i)) {
			.@known++;
		}
	}
	
	mes "Receitas conhecidas: ^00FF00" + .@known + "/" + .@total + "^000000";
	mes " ";
	mes "Craft Level: ^FFD700" + #craft_level + "/10^000000";
	mes "Craft EXP: " + #craft_experience;
	
	.@next_level_exp = #craft_level * 1000;
	.@exp_needed = .@next_level_exp - #craft_experience;
	
	if (#craft_level < 10) {
		mes "Próximo nível: " + .@exp_needed + " EXP";
	}
	else {
		mes "^FFD700MAX LEVEL!^000000";
	}
	
	next;
	
	// Listar receitas conhecidas
	mes "[Receitas Conhecidas]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	.@shown = 0;
	
	for (.@i = 1; .@i <= .@total && .@shown < 10; .@i++) {
		if (getd("#craft_recipe_" + .@i)) {
			// Carregar para obter nome
			callfunc("F_LoadRecipe", .@i);
			
			.@crafted = getd("#craft_count_" + .@i);
			
			mes "• " + $@recipe_result_name$;
			if (.@crafted > 0) {
				mes "  ^777777Craftado " + .@crafted + "x^000000";
			}
			
			.@shown++;
		}
	}
	
	if (.@known > 10) {
		mes " ";
		mes "^777777... e mais " + (.@known - 10) + " receitas^000000";
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Descobrir Receitas
//═══════════════════════════════════════════════════════════

S_DiscoverRecipes:
	mes "[Descobrir Receitas]";
	mes "Novas receitas podem ser:";
	mes " ";
	mes "• ^00FF00Compradas^000000 (aqui)";
	mes "• ^FFD700Desbloqueadas^000000 (craftando)";
	mes "• ^0000FFDropadas^000000 (monstros)";
	mes "• ^FF00FFEncontradas^000000 (quests)";
	next;
	
	mes "[Descobrir]";
	mes "Receitas disponíveis para compra:";
	mes " ";
	mes "• Super Potion ^777777(50k Zeny)^000000";
	mes "• Refined Ore ^777777(100k Zeny)^000000";
	mes "• Master Weapon ^777777(500k Zeny)^000000";
	next;
	
	mes "[Descobrir]";
	mes "Qual receita deseja?";
	
	switch(select("Super Potion:Refined Ore:Master Weapon:Voltar")) {
	case 1:
		.@recipe_id = 10;
		.@price = 50000;
		.@name$ = "Super Potion";
		break;
	case 2:
		.@recipe_id = 20;
		.@price = 100000;
		.@name$ = "Refined Ore";
		break;
	case 3:
		.@recipe_id = 30;
		.@price = 500000;
		.@name$ = "Master Weapon";
		break;
	case 4:
		return;
	}
	
	// Verificar se já possui
	.@recipe_var$ = "#craft_recipe_" + .@recipe_id;
	if (getd(.@recipe_var$)) {
		mes "[Descobrir]";
		mes "^FF0000Você já conhece esta receita!^000000";
		next;
		return;
	}
	
	mes "[Descobrir]";
	mes "Receita: ^FFD700" + .@name$ + "^000000";
	mes "Preço: " + .@price + "z";
	mes " ";
	mes "Confirmar compra?";
	
	if (select("Sim:Não") == 2) {
		next;
		return;
	}
	
	// Validar Zeny
	if (Zeny < .@price) {
		mes "[Descobrir]";
		mes "^FF0000Zeny insuficiente!^000000";
		next;
		return;
	}
	
	// Comprar
	Zeny -= .@price;
	setd .@recipe_var$, 1;
	
	mes "[Descobrir]";
	mes "^00FF00Nova receita aprendida!^000000";
	mes " ";
	mes "Você agora pode craftar:";
	mes "^FFD700" + .@name$ + "^000000";
	
	announce "Nova receita desbloqueada: " + .@name$ + "!", bc_self;
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Progresso
//═══════════════════════════════════════════════════════════

S_ShowProgress:
	mes "[Progresso de Crafting]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	mes "^FFD700Craft Level: " + #craft_level + "/10^000000";
	mes "EXP Total: " + #craft_experience;
	mes " ";
	
	// Barra de EXP
	if (#craft_level < 10) {
		.@current_level_exp = (#craft_level - 1) * 1000;
		.@next_level_exp = #craft_level * 1000;
		.@exp_in_level = #craft_experience - .@current_level_exp;
		.@exp_needed = .@next_level_exp - .@current_level_exp;
		
		.@percent = (.@exp_in_level * 100) / .@exp_needed;
		.@bars = .@percent / 10;
		
		.@bar$ = "[";
		for (.@i = 0; .@i < 10; .@i++) {
			.@bar$ += (.@i < .@bars) ? "█" : "░";
		}
		.@bar$ += "]";
		
		mes .@bar$ + " " + .@percent + "%";
		mes " ";
	}
	
	mes "^0000FFEstatísticas:^000000";
	
	// Total de itens craftados
	.@total_crafted = 0;
	for (.@i = 1; .@i <= 100; .@i++) {
		.@total_crafted += getd("#craft_count_" + .@i);
	}
	
	mes "• Itens craftados: ^00FF00" + .@total_crafted + "^000000";
	
	next;
	
	mes "[Top 5 Receitas]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	// Mostrar top 5 receitas mais craftadas
	.@shown = 0;
	for (.@i = 1; .@i <= 100 && .@shown < 5; .@i++) {
		.@count = getd("#craft_count_" + .@i);
		
		if (.@count > 0) {
			callfunc("F_LoadRecipe", .@i);
			mes (.@shown + 1) + ". " + $@recipe_result_name$ + " ^777777(x" + .@count + ")^000000";
			.@shown++;
		}
	}
	
	if (.@shown == 0) {
		mes "^777777Nenhum item craftado ainda.^000000";
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Verificar Unlocks
//═══════════════════════════════════════════════════════════

S_CheckUnlocks:
	.@recipe_id = getarg(0);
	
	// Sistema de progressão:
	// Craftar receitas básicas desbloqueia avançadas
	
	// Exemplo: Craftar "Potion Bundle" 5 vezes → desbloqueia "Super Potion"
	if (.@recipe_id == 1 && getd("#craft_count_1") >= 5) {
		if (!#craft_recipe_10) {
			#craft_recipe_10 = 1;
			announce "Nova receita desbloqueada: Super Potion!", bc_self;
		}
	}
	
	// Exemplo: Craftar "Iron Sword" 10 vezes → desbloqueia "Steel Sword"
	if (.@recipe_id == 2 && getd("#craft_count_2") >= 10) {
		if (!#craft_recipe_11) {
			#craft_recipe_11 = 1;
			announce "Nova receita desbloqueada: Steel Sword!", bc_self;
		}
	}
	
	// Craft Level unlock
	if (#craft_level >= 5 && !#craft_recipe_50) {
		#craft_recipe_50 = 1;
		announce "Craft Level 5 alcançado! Nova receita master disponível!", bc_self;
	}
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Informações
//═══════════════════════════════════════════════════════════

S_Info:
	mes "[Sistema de Crafting]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Como funciona:^000000";
	mes " ";
	mes "1. Aprenda receitas";
	mes "2. Colete materiais";
	mes "3. Crafte itens";
	mes "4. Ganhe EXP de craft";
	mes "5. Desbloqueie novas receitas";
	next;
	
	mes "[Info]";
	mes "^FFD700Craft Level:^000000";
	mes " ";
	mes "Aumenta craftando itens.";
	mes "Cada 1000 EXP = +1 level";
	mes "Máximo: Level 10";
	mes " ";
	mes "Levels altos desbloqueiam";
	mes "receitas especiais!";
	next;
	
	mes "[Info]";
	mes "^0000FFTaxa de Sucesso:^000000";
	mes " ";
	mes "Cada receita tem uma taxa.";
	mes "Falhas perdem materiais,";
	mes "mas retornam 50%!";
	next;
	
	return;
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **Estrutura de receitas** - Organização completa  
✅ **Categorias** - Separação por tipo  
✅ **Sistema de progressão** - Craft level e EXP  
✅ **Descoberta** - Comprar/desbloquear receitas  
✅ **Taxa de sucesso** - Craft pode falhar  
✅ **Unlocks** - Receitas desbloqueadas por achievement  
✅ **Estatísticas** - Track de progresso  
✅ **Refund parcial** - 50% em falha  

### Checklist de Maestria

- [ ] Entendo a estrutura de uma receita?
- [ ] Sei organizar receitas por categoria?
- [ ] Implemento progressão de craft level?
- [ ] Crio sistema de unlock inteligente?
- [ ] Balanço taxas de sucesso?
- [ ] Implemento feedback adequado?

---

**[→ Próxima Aula: Armazenamento](aula-10-armazenamento.md)**

[← Aula Anterior](aula-08-loot.md) | [Voltar ao Módulo](README.md)
