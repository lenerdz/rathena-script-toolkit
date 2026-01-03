# Aula 08: Sistemas de Loot e Drop Tables

## 🎯 Objetivo da Aula

Dominar a criação de sistemas de loot inteligentes, implementando drop tables balanceadas com raridades, weight-based random selection, e sistemas de recompensas aleatórias que tornam a experiência de jogo mais emocionante e justa.

**Duração estimada:** 2h30  
**Nível:** Intermediário  
**Pré-requisito:** Aula 07 (Consumíveis)

---

## 📖 O Que São Sistemas de Loot?

### Analogia do Mundo Real

```
CAIXA MISTÉRIO:

Imagine uma loja de brinquedos com caixas
mistério onde você NÃO sabe o que vai ganhar:

Caixa Comum ($5):
├─ 50% chance: Brinquedo simples
├─ 30% chance: Brinquedo legal
├─ 15% chance: Brinquedo raro
└─ 5% chance: Brinquedo ÉPICO!

RAGNAROK = Mesmo conceito!
├─ Baús
├─ Monstros (drops)
├─ Eventos
└─ Gacha Systems
```

---

## 💡 Random Item Selection

### Método 1: Completamente Aleatório (Uniforme)

```javascript
//═══════════════════════════════════════════════════════════
// RANDOM UNIFORME
// Todos os itens têm a MESMA chance
//═══════════════════════════════════════════════════════════

// Lista de itens possíveis
setarray .@items[0], 501, 502, 503, 505;
//                  Red  Ora  Yel  Blue

// Total de itens
.@total = getarraysize(.@items);
// .@total = 4

// Escolher índice aleatório (0-3)
.@random_index = rand(.@total);
// rand(4) = retorna 0, 1, 2 ou 3

// Pegar o item
.@selected_item = .@items[.@random_index];

// Dar ao player
getitem .@selected_item, 1;

/*
CHANCES:
501 (Red Potion):    25% (1/4)
502 (Orange Potion): 25% (1/4)
503 (Yellow Potion): 25% (1/4)
505 (Blue Potion):   25% (1/4)

VISUALIZAÇÃO:

┌─────┬─────┬─────┬─────┐
│ 501 │ 502 │ 503 │ 505 │
│ 25% │ 25% │ 25% │ 25% │
└─────┴─────┴─────┴─────┘
  0-24  25-49 50-74 75-99
*/

//═══════════════════════════════════════════════════════════
// EXEMPLO COMPLETO: Baú Simples
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Baú Simples	4_TREASURE_BOX	{
	mes "[Baú do Tesouro]";
	mes "Um baú brilhante!";
	next;
	
	mes "[Baú]";
	mes "Deseja abrir?";
	
	if (select("Abrir:Não") == 2) {
		close;
	}
	
	// Lista de possíveis drops
	setarray .@items[0],
		501,  // Red Potion
		502,  // Orange Potion
		503,  // Yellow Potion
		505,  // Blue Potion
		909,  // Jellopy
		914;  // Fluff
	
	// Escolher aleatoriamente
	.@drop = .@items[rand(getarraysize(.@items))];
	
	// Dar item
	getitem .@drop, 1;
	
	mes "[Baú]";
	mes "Você obteve:";
	mes "^00FF00" + getitemname(.@drop) + "^000000";
	
	close;
}

// PROBLEMA: Todos têm a mesma chance!
// Jellopy é tão raro quanto Blue Potion...
// Isso não é realista!
```

---

## 🎲 Weighted Random (Sistema de Pesos)

### Conceito: Raridade Ponderada

```javascript
//═══════════════════════════════════════════════════════════
// WEIGHTED RANDOM SYSTEM
// Cada item tem PESO diferente (chance diferente)
//═══════════════════════════════════════════════════════════

/*
VISUALIZAÇÃO DO CONCEITO:

Itens e seus pesos:
┌─────────┬────────┬───────┐
│ Item    │ Peso   │ Chance│
├─────────┼────────┼───────┤
│ 501     │ 50     │ 50%   │
│ 502     │ 30     │ 30%   │
│ 503     │ 15     │ 15%   │
│ 505     │  5     │  5%   │
├─────────┼────────┼───────┤
│ TOTAL   │ 100    │ 100%  │
└─────────┴────────┴───────┘

Como funciona:
Rolar 1-100:
├─ 1-50   = Item 501 (50%)
├─ 51-80  = Item 502 (30%)
├─ 81-95  = Item 503 (15%)
└─ 96-100 = Item 505 (5%)

LINHA DE PROBABILIDADE:
0────50────80────95───100
│  501  │ 502│503│505│
*/

//═══════════════════════════════════════════════════════════
// IMPLEMENTAÇÃO: Sistema de Pesos
//═══════════════════════════════════════════════════════════

// Itens
setarray .@items[0], 501, 502, 503, 505;

// Pesos (somam 100 para facilitar)
setarray .@weights[0], 50, 30, 15, 5;

// Rolar 1-100
.@roll = rand(1, 100);

// Acumular pesos até achar o item
.@accumulated = 0;

for (.@i = 0; .@i < getarraysize(.@items); .@i++) {
	.@accumulated += .@weights[.@i];
	
	if (.@roll <= .@accumulated) {
		.@selected = .@items[.@i];
		break;
	}
}

// Dar item selecionado
getitem .@selected, 1;

//═══════════════════════════════════════════════════════════
// EXPLICAÇÃO PASSO A PASSO:
//═══════════════════════════════════════════════════════════

/*
Exemplo: .@roll = 75

Loop 1 (i=0):
  .@accumulated = 0 + 50 = 50
  75 <= 50? NÃO, continue

Loop 2 (i=1):
  .@accumulated = 50 + 30 = 80
  75 <= 80? SIM!
  .@selected = .@items[1] = 502
  break

Resultado: Item 502 (Orange Potion)
*/

//═══════════════════════════════════════════════════════════
// FUNÇÃO REUTILIZÁVEL
//═══════════════════════════════════════════════════════════

function	script	F_WeightedRandom	{
	// getarg(0) = array de itens ($@temp_items)
	// getarg(1) = array de pesos ($@temp_weights)
	// getarg(2) = tamanho dos arrays
	
	.@size = getarg(0);
	
	// Calcular peso total
	.@total_weight = 0;
	for (.@i = 0; .@i < .@size; .@i++) {
		.@total_weight += $@temp_weights[.@i];
	}
	
	// Rolar
	.@roll = rand(1, .@total_weight);
	
	// Encontrar item
	.@accumulated = 0;
	for (.@i = 0; .@i < .@size; .@i++) {
		.@accumulated += $@temp_weights[.@i];
		
		if (.@roll <= .@accumulated) {
			return $@temp_items[.@i];
		}
	}
	
	// Fallback (não deveria acontecer)
	return $@temp_items[0];
}

//═══════════════════════════════════════════════════════════
// USO DA FUNÇÃO:
//═══════════════════════════════════════════════════════════

// Configurar items e pesos
cleararray $@temp_items[0], 0, 50;
cleararray $@temp_weights[0], 0, 50;

setarray $@temp_items[0], 501, 502, 503, 505;
setarray $@temp_weights[0], 50, 30, 15, 5;

// Chamar função
.@result = callfunc("F_WeightedRandom", 4);

// Dar item
getitem .@result, 1;
mes "Você obteve: " + getitemname(.@result);
```

---

## 🏆 Sistema de Qualidades (Tiers)

### Drop Tables por Raridade

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE QUALIDADES
// Common → Uncommon → Rare → Epic → Legendary
//═══════════════════════════════════════════════════════════

/*
ESTRUTURA:

1. Determinar QUALIDADE (tier)
2. Dentro da qualidade, escolher ITEM

Exemplo:
Player abre baú
├─ Rolar qualidade (50% common, 30% uncommon, etc)
└─ Dentro da qualidade, rolar item específico

VISUALIZAÇÃO:

100% ┌──────────────────────────────────────────┐
     │ COMMON (50%)                            │
     ├──────────────────────────────────────────┤
     │ UNCOMMON (30%)                          │
     ├──────────────────────────────────────────┤
     │ RARE (14%)                              │
     ├──────────────────────────────────────────┤
     │ EPIC (5%)                               │
     ├──────────────────────────────────────────┤
  0% │ LEGENDARY (1%)                          │
     └──────────────────────────────────────────┘
*/

//═══════════════════════════════════════════════════════════
// IMPLEMENTAÇÃO: Determinar Qualidade
//═══════════════════════════════════════════════════════════

function	script	F_DetermineLootQuality	{
	// Rolar 1-1000 (para precisão decimal)
	.@roll = rand(1, 1000);
	
	// Distribuição:
	// 1-10     = Legendary (1%)
	// 11-60    = Epic (5%)
	// 61-200   = Rare (14%)
	// 201-500  = Uncommon (30%)
	// 501-1000 = Common (50%)
	
	if (.@roll <= 10) {
		return 5;  // Legendary
	}
	else if (.@roll <= 60) {
		return 4;  // Epic
	}
	else if (.@roll <= 200) {
		return 3;  // Rare
	}
	else if (.@roll <= 500) {
		return 2;  // Uncommon
	}
	else {
		return 1;  // Common
	}
}

//═══════════════════════════════════════════════════════════
// LOOT TABLES POR QUALIDADE
//═══════════════════════════════════════════════════════════

function	script	F_GenerateLoot	{
	// getarg(0) = quality (1-5)
	
	.@quality = getarg(0);
	
	switch (.@quality) {
	case 1:  // COMMON
		setarray $@loot_items[0],
			501, 502, 909, 914;  // Itens comuns
		setarray $@loot_amounts[0],
			10, 5, 50, 30;
		setarray $@loot_weights[0],
			40, 30, 20, 10;  // Pesos dentro de common
		.@size = 4;
		break;
		
	case 2:  // UNCOMMON
		setarray $@loot_items[0],
			503, 505, 984;  // Itens incomuns
		setarray $@loot_amounts[0],
			3, 2, 2;
		setarray $@loot_weights[0],
			50, 30, 20;
		.@size = 3;
		break;
		
	case 3:  // RARE
		setarray $@loot_items[0],
			1201, 2301, 4001;  // Equips básicos, cartas
		setarray $@loot_amounts[0],
			1, 1, 1;
		setarray $@loot_weights[0],
			40, 40, 20;
		.@size = 3;
		break;
		
	case 4:  // EPIC
		setarray $@loot_items[0],
			1201, 2301;  // Equips com refino
		setarray $@loot_amounts[0],
			1, 1;
		setarray $@loot_weights[0],
			50, 50;
		.@size = 2;
		break;
		
	case 5:  // LEGENDARY
		setarray $@loot_items[0],
			714;  // Emperium ou item lendário
		setarray $@loot_amounts[0],
			1;
		setarray $@loot_weights[0],
			100;
		.@size = 1;
		break;
	}
	
	// Escolher item dentro da qualidade
	.@selected_index = callfunc("F_WeightedRandomIndex", .@size);
	
	// Retornar array: [item_id, amount]
	$@result_item = $@loot_items[.@selected_index];
	$@result_amount = $@loot_amounts[.@selected_index];
	
	return .@quality;
}

//═══════════════════════════════════════════════════════════
// FUNÇÃO AUXILIAR: Weighted Random (retorna índice)
//═══════════════════════════════════════════════════════════

function	script	F_WeightedRandomIndex	{
	.@size = getarg(0);
	
	// Calcular total
	.@total = 0;
	for (.@i = 0; .@i < .@size; .@i++) {
		.@total += $@loot_weights[.@i];
	}
	
	// Rolar
	.@roll = rand(1, .@total);
	
	// Encontrar índice
	.@accumulated = 0;
	for (.@i = 0; .@i < .@size; .@i++) {
		.@accumulated += $@loot_weights[.@i];
		
		if (.@roll <= .@accumulated) {
			return .@i;
		}
	}
	
	return 0;
}
```

---

## 🎁 Projeto Completo: Sistema de Baú com Qualidades

```javascript
//═══════════════════════════════════════════════════════════
// TREASURE CHEST SYSTEM
// Sistema completo com qualidades, cooldowns e estatísticas
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Baú do Tesouro	4_TREASURE_BOX	{
	
	mes "[Baú do Tesouro]";
	mes "^FFD700╔══════════════════════════╗^000000";
	mes "^FFD700║  MYSTICAL TREASURE BOX  ║^000000";
	mes "^FFD700╚══════════════════════════╝^000000";
	mes " ";
	mes "Um baú misterioso brilha";
	mes "com energia mágica...";
	next;
	
	mes "[Baú]";
	mes "^00FF00Contém recompensas aleatórias!^000000";
	mes " ";
	mes "Qualidades possíveis:";
	mes "• ^777777Comum (50%)^000000";
	mes "• ^00FF00Incomum (30%)^000000";
	mes "• ^0000FFRaro (14%)^000000";
	mes "• ^FF00FFÉpico (5%)^000000";
	mes "• ^FFD700LENDÁRIO (1%)^000000";
	next;
	
	mes "[Baú]";
	mes "Deseja abrir?";
	mes " ";
	mes "^777777Requer: 1x Chave Misteriosa^000000";
	mes "^777777Cooldown: 1 hora^000000";
	
	if (select("Abrir:Não") == 2) {
		mes "[Baú]";
		mes "Volte quando estiver pronto!";
		close;
	}
	
	// ════════════════════════════════════
	// VALIDAÇÕES
	// ════════════════════════════════════
	
	// Cooldown
	if (#treasure_cooldown > gettimetick(2)) {
		.@remaining = #treasure_cooldown - gettimetick(2);
		.@minutes = .@remaining / 60;
		.@seconds = .@remaining % 60;
		
		mes "[Baú]";
		mes "^FF0000Você já abriu recentemente!^000000";
		mes " ";
		mes "Aguarde: ^FFD700" + .@minutes + "m " + .@seconds + "s^000000";
		close;
	}
	
	// Chave
	if (countitem(7227) < 1) {
		mes "[Baú]";
		mes "^FF0000Você precisa de uma Chave!^000000";
		mes " ";
		mes "Compre com o vendedor ao lado!";
		close;
	}
	
	// Peso/Espaço
	if (Weight >= MaxWeight * 90 / 100) {
		mes "[Baú]";
		mes "^FF0000Você está muito pesado!^000000";
		close;
	}
	
	// ════════════════════════════════════
	// ABRIR BAÚ
	// ════════════════════════════════════
	
	// Remover chave
	delitem 7227, 1;
	
	mes "[Baú]";
	mes "^FFD700*A chave brilha intensamente*^000000";
	mes "^FFD700*O baú se abre lentamente...*^000000";
	next;
	
	// Determinar qualidade
	.@quality = callfunc("F_DetermineLootQuality");
	
	// Nomes das qualidades
	setarray .@quality_names$[0],
		"", "Comum", "Incomum", "Raro", "Épico", "LENDÁRIO";
	
	setarray .@quality_colors$[0],
		"", "^777777", "^00FF00", "^0000FF", "^FF00FF", "^FFD700";
	
	.@quality_name$ = .@quality_names$[.@quality];
	.@color$ = .@quality_colors$[.@quality];
	
	mes "[Loot]";
	mes "Qualidade: " + .@color$ + .@quality_name$ + "^000000";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	// Gerar loot baseado na qualidade
	callsub(S_GenerateLootByQuality, .@quality);
	
	// Iniciar cooldown
	#treasure_cooldown = gettimetick(2) + 3600;  // 1 hora
	
	// Estatísticas
	#treasure_opened_total++;
	setd "#treasure_quality_" + .@quality, getd("#treasure_quality_" + .@quality) + 1;
	
	// Anúncio para qualidades altas
	if (.@quality >= 4) {
		announce strcharinfo(0) + " obteve loot " + .@quality_name$ + " do Baú do Tesouro!", bc_all | bc_blue;
	}
	
	close;

//═══════════════════════════════════════════════════════════
// SUB: Gerar Loot por Qualidade
//═══════════════════════════════════════════════════════════

S_GenerateLootByQuality:
	.@quality = getarg(0);
	
	switch (.@quality) {
	case 1:  // COMUM
		mes "^777777Qualidade: Comum^000000";
		mes " ";
		
		// 2-4 itens comuns
		.@item_count = rand(2, 4);
		
		setarray .@items[0],
			501, 502, 909, 914, 938;
		setarray .@amounts[0],
			10, 5, 50, 30, 20;
		setarray .@weights[0],
			30, 25, 20, 15, 10;
		
		for (.@i = 0; .@i < .@item_count; .@i++) {
			// Escolher item
			cleararray $@loot_items[0], 0, 50;
			cleararray $@loot_amounts[0], 0, 50;
			cleararray $@loot_weights[0], 0, 50;
			
			copyarray $@loot_items[0], .@items[0], 5;
			copyarray $@loot_amounts[0], .@amounts[0], 5;
			copyarray $@loot_weights[0], .@weights[0], 5;
			
			.@idx = callfunc("F_WeightedRandomIndex", 5);
			.@item = .@items[.@idx];
			.@amount = .@amounts[.@idx];
			
			getitem .@item, .@amount;
			mes "• " + getitemname(.@item) + " ^00FF00x" + .@amount + "^000000";
		}
		
		// Zeny bônus
		.@zeny = rand(1000, 5000);
		Zeny += .@zeny;
		mes "• ^FFD700" + .@zeny + " Zeny^000000";
		break;
		
	case 2:  // INCOMUM
		mes "^00FF00Qualidade: Incomum^000000";
		mes " ";
		
		// 2-3 itens incomuns
		.@item_count = rand(2, 3);
		
		setarray .@items[0],
			503, 505, 984, 985;
		setarray .@amounts[0],
			3, 2, 2, 2;
		setarray .@weights[0],
			35, 30, 20, 15;
		
		for (.@i = 0; .@i < .@item_count; .@i++) {
			cleararray $@loot_items[0], 0, 50;
			cleararray $@loot_amounts[0], 0, 50;
			cleararray $@loot_weights[0], 0, 50;
			
			copyarray $@loot_items[0], .@items[0], 4;
			copyarray $@loot_amounts[0], .@amounts[0], 4;
			copyarray $@loot_weights[0], .@weights[0], 4;
			
			.@idx = callfunc("F_WeightedRandomIndex", 4);
			.@item = .@items[.@idx];
			.@amount = .@amounts[.@idx];
			
			getitem .@item, .@amount;
			mes "• " + getitemname(.@item) + " ^00FF00x" + .@amount + "^000000";
		}
		
		// Devolver uma chave
		getitem 7227, 1;
		mes "• ^FFD700Chave Misteriosa x1^000000";
		
		.@zeny = rand(5000, 15000);
		Zeny += .@zeny;
		mes "• ^FFD700" + .@zeny + " Zeny^000000";
		break;
		
	case 3:  // RARO
		mes "^0000FFQualidade: Raro^000000";
		mes " ";
		
		// 1-2 itens raros
		.@item_count = rand(1, 2);
		
		setarray .@items[0],
			1201, 2301, 4001;
		
		for (.@i = 0; .@i < .@item_count; .@i++) {
			.@item = .@items[rand(getarraysize(.@items))];
			.@type = getiteminfo(.@item, 2);
			
			// Se for equipamento, adicionar refino
			if (.@type == IT_WEAPON || .@type == IT_ARMOR) {
				.@refine = rand(0, 5);
				getitem2 .@item, 1, 1, .@refine, 0, 0, 0, 0, 0;
				mes "• ^0000FF+" + .@refine + " " + getitemname(.@item) + "^000000";
			}
			else {
				getitem .@item, 1;
				mes "• ^0000FF" + getitemname(.@item) + "^000000";
			}
		}
		
		// Materiais bônus
		getitem 984, 3;  // Oridecon
		getitem 985, 3;  // Elunium
		mes "• Oridecon ^00FF00x3^000000";
		mes "• Elunium ^00FF00x3^000000";
		
		// Chaves
		getitem 7227, 2;
		mes "• ^FFD700Chave Misteriosa x2^000000";
		
		.@zeny = rand(15000, 50000);
		Zeny += .@zeny;
		mes "• ^FFD700" + .@zeny + " Zeny^000000";
		break;
		
	case 4:  // ÉPICO
		mes "^FF00FFQualidade: Épico^000000";
		mes " ";
		
		// 1 item épico
		setarray .@items[0], 1201, 2301;
		.@item = .@items[rand(getarraysize(.@items))];
		
		// Refino alto
		.@refine = rand(5, 8);
		getitem2 .@item, 1, 1, .@refine, 0, 0, 0, 0, 0;
		
		mes "• ^FF00FF+" + .@refine + " " + getitemname(.@item) + "^000000";
		
		// Bônus generosos
		.@bonus_items = rand(2, 4);
		for (.@i = 0; .@i < .@bonus_items; .@i++) {
			getitem 984 + rand(2), 5;
		}
		mes "• Oridecon/Elunium ^00FF00x5 (x" + .@bonus_items + ")^000000";
		
		// Chaves
		getitem 7227, 3;
		mes "• ^FFD700Chave Misteriosa x3^000000";
		
		.@zeny = rand(50000, 100000);
		Zeny += .@zeny;
		mes "• ^FFD700" + .@zeny + " Zeny^000000";
		break;
		
	case 5:  // LENDÁRIO
		mes "^FFD700✦✦✦ LENDÁRIO! ✦✦✦^000000";
		mes " ";
		
		// Item lendário com refino máximo
		setarray .@items[0], 1201, 2301;
		.@item = .@items[rand(getarraysize(.@items))];
		.@refine = rand(8, 10);
		
		// Com carta aleatória
		setarray .@cards[0], 4001, 4002, 4003;
		.@card = .@cards[rand(getarraysize(.@cards))];
		
		getitem2 .@item, 1, 1, .@refine, 0, .@card, 0, 0, 0;
		
		mes "• ^FFD700+" + .@refine + " " + getitemname(.@item);
		mes "  [" + getitemname(.@card) + "]^000000";
		
		// Recompensas massivas
		getitem 984, 10;  // Oridecon
		getitem 985, 10;  // Elunium
		mes "• ^00FF00Oridecon x10^000000";
		mes "• ^00FF00Elunium x10^000000";
		
		// Chaves
		getitem 7227, 5;
		mes "• ^FFD700Chave Misteriosa x5^000000";
		
		.@zeny = rand(100000, 500000);
		Zeny += .@zeny;
		mes "• ^FFD700" + .@zeny + " Zeny^000000";
		
		// Efeito especial
		specialeffect2 EF_ANGEL;
		specialeffect2 EF_BLESSING;
		break;
	}
	
	return;
}

//═══════════════════════════════════════════════════════════
// VENDEDOR DE CHAVES
//═══════════════════════════════════════════════════════════

prontera,155,150,4	script	Vendedor de Chaves	4_M_MANAGER	{
	mes "[Vendedor]";
	mes "Vendo ^FFD700Chaves Misteriosas^000000!";
	mes " ";
	mes "Preço: ^FFD70010,000z^000000 cada";
	next;
	
	mes "[Vendedor]";
	mes "Quantas deseja? (máx 10)";
	
	input .@amount, 1, 10;
	
	.@total = .@amount * 10000;
	
	mes "[Vendedor]";
	mes "Total: ^FFD700" + .@total + "z^000000";
	mes " ";
	mes "Confirmar?";
	
	if (select("Sim:Não") == 2) {
		mes "Volte sempre!";
		close;
	}
	
	// Validações
	if (Zeny < .@total) {
		mes "[Vendedor]";
		mes "^FF0000Zeny insuficiente!^000000";
		close;
	}
	
	if (!checkweight(7227, .@amount)) {
		mes "[Vendedor]";
		mes "^FF0000Peso insuficiente!^000000";
		close;
	}
	
	// Transação
	Zeny -= .@total;
	getitem 7227, .@amount;
	
	mes "[Vendedor]";
	mes "^00FF00Compra realizada!^000000";
	
	close;
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **Random uniforme** - Todos os itens mesma chance  
✅ **Weighted random** - Pesos diferentes por item  
✅ **Sistema de qualidades** - Common → Legendary  
✅ **Drop tables** - Loot organizado por tier  
✅ **Cooldowns** - Prevenir abuso  
✅ **Estatísticas** - Trackear aberturas  
✅ **Announces** - Notificar loot épico  
✅ **Balanceamento** - Criar economia justa  

### Checklist de Maestria

- [ ] Entendo a diferença entre random uniforme e weighted?
- [ ] Sei implementar sistema de pesos?
- [ ] Uso qualidades para organizar loot?
- [ ] Implemento cooldowns adequados?
- [ ] Balanço minhas drop rates?
- [ ] Crio feedback para loot raro?

### Erros Comuns

```javascript
// ❌ ERRO 1: Pesos não somam corretamente
setarray .@weights[0], 50, 30, 15;  // Soma 95, não 100!

// ✅ CORRETO:
setarray .@weights[0], 50, 30, 15, 5;  // Soma 100

// ❌ ERRO 2: Sem validação de peso
getitem .@heavy_item, 100;
// Player pode ficar overweight!

// ✅ CORRETO:
if (checkweight(.@heavy_item, 100)) {
	getitem .@heavy_item, 100;
}

// ❌ ERRO 3: Loot muito generoso
// Dar 100k Zeny em baú comum destrói economia!

// ✅ CORRETO:
// Common: 1k-5k
// Uncommon: 5k-15k
// Rare: 15k-50k
// Epic: 50k-100k
// Legendary: 100k-500k

// ❌ ERRO 4: Sem cooldown
// Players podem farmar infinitamente!

// ✅ CORRETO:
#treasure_cooldown = gettimetick(2) + 3600;
```

---

**[→ Próxima Aula: Sistema de Crafting](aula-09-crafting.md)**

[← Aula Anterior](aula-07-consumiveis.md) | [Voltar ao Módulo](README.md)
