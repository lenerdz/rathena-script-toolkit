# Aula 04: getinventorylist - Análise de Inventário

## 🎯 Objetivo da Aula

Dominar completamente o `getinventorylist`, o comando mais poderoso para análise de inventário, permitindo criar sistemas avançados de filtragem, estatísticas, validação e gerenciamento inteligente de itens.

**Duração estimada:** 2h30  
**Nível:** Intermediário/Avançado  
**Pré-requisito:** Aula 03 (checkweight)

---

## 📖 O Que É getinventorylist?

### Analogia do Mundo Real

```
INVENTÁRIO FÍSICO DE LOJA:

Gerente: "Preciso de um relatório completo!"

Sistema gera:
├─ Lista de TODOS os produtos
├─ Quantidade de cada um
├─ Estado (novo, usado, quebrado)
├─ Localização (prateleira, estoque)
└─ Valor total

getinventorylist = Mesmo conceito!
└─ Gera arrays com TODAS as informações do inventário
```

---

## 🔧 Sintaxe e Arrays Gerados

### Comando

```javascript
getinventorylist;
// Não recebe parâmetros!
// Simplesmente executa e preenche os arrays
```

### Arrays Criados Automaticamente

```javascript
//═══════════════════════════════════════════════════════════
// ARRAYS GERADOS POR getinventorylist
//═══════════════════════════════════════════════════════════

/*
┌─────────────────────────────────────────────────────────┐
│ ARRAY                       │ DESCRIÇÃO                  │
├─────────────────────────────┼────────────────────────────┤
│ @inventorylist_id[]         │ ID do item                 │
│ @inventorylist_amount[]     │ Quantidade                 │
│ @inventorylist_equip[]      │ Equipado? (bitmask)        │
│ @inventorylist_refine[]     │ Nível de refino (0-10)     │
│ @inventorylist_identify[]   │ Identificado? (0/1)        │
│ @inventorylist_attribute[]  │ Quebrado? (0=normal, 1=quebrado) │
│ @inventorylist_card1[]      │ ID carta slot 1            │
│ @inventorylist_card2[]      │ ID carta slot 2            │
│ @inventorylist_card3[]      │ ID carta slot 3            │
│ @inventorylist_card4[]      │ ID carta slot 4            │
│ @inventorylist_expire[]     │ Timestamp expiração        │
│ @inventorylist_bound[]      │ Item bound? (0/1/2/3/4)    │
│ @inventorylist_count        │ TOTAL de tipos diferentes  │
└─────────────────────────────┴────────────────────────────┘
*/

//═══════════════════════════════════════════════════════════
// IMPORTANTE: @inventorylist_count NÃO é array!
//═══════════════════════════════════════════════════════════

// É uma variável simples que contém o tamanho dos arrays
// Use ela para controlar loops:

for (.@i = 0; .@i < @inventorylist_count; .@i++) {
	// Processar cada item
}
```

### Visualização dos Arrays

```javascript
//═══════════════════════════════════════════════════════════
// EXEMPLO: Player tem 3 itens
//═══════════════════════════════════════════════════════════

/*
INVENTÁRIO REAL:
├─ Red Potion x50
├─ Sword +5 [Poring Card]
└─ Cotton Shirt (equipado)

APÓS getinventorylist:

┌───────┬──────┬────────┬────────┬──────┬──────────┬───────┐
│ Index │  ID  │ Amount │ Refine │ Equip│  Card1   │ Card2 │
├───────┼──────┼────────┼────────┼──────┼──────────┼───────┤
│   0   │ 501  │   50   │   0    │  0   │    0     │   0   │ Red Potion
│   1   │ 1101 │   1    │   5    │  0   │  4001    │   0   │ Sword +5 [Poring]
│   2   │ 2301 │   1    │   0    │  16  │    0     │   0   │ Cotton Shirt (equipado)
└───────┴──────┴────────┴────────┴──────┴──────────┴───────┘

@inventorylist_count = 3
*/
```

---

## 🎮 Exemplos Progressivos

### Exemplo 1: Listar Todos os Itens

```javascript
//═══════════════════════════════════════════════════════════
// BÁSICO: Mostrar todos os itens
//═══════════════════════════════════════════════════════════

mes "[Seu Inventário]";
mes "━━━━━━━━━━━━━━━━━━━━━━━━";

// Executar o comando
getinventorylist;

// Verificar se tem itens
if (@inventorylist_count == 0) {
	mes " ";
	mes "^777777Inventário vazio!^000000";
	close;
}

mes " ";
mes "Você tem ^00FF00" + @inventorylist_count + "^000000 tipos de itens:";
mes " ";

// Iterar pelos itens
for (.@i = 0; .@i < @inventorylist_count; .@i++) {
	// Obter dados do item
	.@id = @inventorylist_id[.@i];
	.@amount = @inventorylist_amount[.@i];
	.@name$ = getitemname(.@id);
	
	// Exibir
	mes "• " + .@name$ + " ^777777x" + .@amount + "^000000";
	
	// Paginação (15 itens por página)
	if ((.@i + 1) % 15 == 0 && .@i < @inventorylist_count - 1) {
		next;
		mes "[Inventário - Página " + ((.@i / 15) + 2) + "]";
		mes " ";
	}
}

close;
```

### Exemplo 2: Filtrar por Tipo

```javascript
//═══════════════════════════════════════════════════════════
// FILTRAR: Mostrar apenas consumíveis
//═══════════════════════════════════════════════════════════

mes "[Consumíveis]";
mes "━━━━━━━━━━━━━━━━━━━━━━━━";
mes " ";

getinventorylist;

.@found = 0;

for (.@i = 0; .@i < @inventorylist_count; .@i++) {
	.@id = @inventorylist_id[.@i];
	.@type = getiteminfo(.@id, 2);
	
	// Filtrar apenas IT_HEALING
	if (.@type == IT_HEALING) {
		.@name$ = getitemname(.@id);
		.@amount = @inventorylist_amount[.@i];
		
		mes "• " + .@name$ + " x" + .@amount;
		.@found++;
	}
}

if (.@found == 0) {
	mes "^777777Você não tem consumíveis.^000000";
}

close;
```

### Exemplo 3: Contar Total de Itens (Quantidade)

```javascript
//═══════════════════════════════════════════════════════════
// SOMAR: Quantidade total de TODOS os itens
//═══════════════════════════════════════════════════════════

getinventorylist;

/*
DIFERENÇA IMPORTANTE:

@inventorylist_count = TIPOS diferentes de itens
Exemplo: 3 (Red Potion, Sword, Shirt)

Total de itens = SOMA de todas as quantidades
Exemplo: 50 + 1 + 1 = 52 itens no total
*/

.@total_items = 0;

for (.@i = 0; .@i < @inventorylist_count; .@i++) {
	.@total_items += @inventorylist_amount[.@i];
}

mes "[Estatísticas]";
mes "Tipos diferentes: " + @inventorylist_count;
mes "Itens totais: " + .@total_items;

close;
```

### Exemplo 4: Calcular Valor Total do Inventário

```javascript
//═══════════════════════════════════════════════════════════
// CALCULAR: Quanto vale o inventário se vender tudo
//═══════════════════════════════════════════════════════════

mes "[Valor do Inventário]";
mes "Calculando...";

getinventorylist;

.@total_buy_value = 0;   // Quanto custaria comprar tudo
.@total_sell_value = 0;  // Quanto ganharia vendendo tudo

for (.@i = 0; .@i < @inventorylist_count; .@i++) {
	.@id = @inventorylist_id[.@i];
	.@amount = @inventorylist_amount[.@i];
	
	// Obter preços
	.@buy_price = getiteminfo(.@id, 0);
	.@sell_price = getiteminfo(.@id, 1);
	
	// Calcular valor total
	.@total_buy_value += (.@buy_price * .@amount);
	.@total_sell_value += (.@sell_price * .@amount);
}

next;

mes "[Valor do Inventário]";
mes "━━━━━━━━━━━━━━━━━━━━━━━━";
mes " ";
mes "^00FF00Valor de Compra:^000000";
mes .@total_buy_value + "z";
mes " ";
mes "^FFD700Valor de Venda:^000000";
mes .@total_sell_value + "z";
mes " ";
mes "^777777(Se vender tudo na loja)^000000";

close;
```

### Exemplo 5: Encontrar Itens Refinados

```javascript
//═══════════════════════════════════════════════════════════
// FILTRAR: Equipamentos com refino
//═══════════════════════════════════════════════════════════

mes "[Equipamentos Refinados]";
mes "━━━━━━━━━━━━━━━━━━━━━━━━";
mes " ";

getinventorylist;

.@found = 0;
.@max_refine = 0;
.@max_item$ = "";

for (.@i = 0; .@i < @inventorylist_count; .@i++) {
	.@refine = @inventorylist_refine[.@i];
	
	// Tem refino?
	if (.@refine > 0) {
		.@id = @inventorylist_id[.@i];
		.@name$ = getitemname(.@id);
		
		mes "• ^FFD700+" + .@refine + " " + .@name$ + "^000000";
		.@found++;
		
		// Rastrear maior refino
		if (.@refine > .@max_refine) {
			.@max_refine = .@refine;
			.@max_item$ = .@name$;
		}
	}
}

if (.@found == 0) {
	mes "^777777Nenhum item refinado.^000000";
}
else {
	mes " ";
	mes "Maior refino: ^00FF00+" + .@max_refine + " " + .@max_item$ + "^000000";
}

close;
```

### Exemplo 6: Encontrar Itens com Cartas

```javascript
//═══════════════════════════════════════════════════════════
// FILTRAR: Equipamentos com cartas
//═══════════════════════════════════════════════════════════

mes "[Equipamentos com Cartas]";
mes "━━━━━━━━━━━━━━━━━━━━━━━━";
mes " ";

getinventorylist;

.@found = 0;

for (.@i = 0; .@i < @inventorylist_count; .@i++) {
	// Verificar se tem carta no slot 1
	if (@inventorylist_card1[.@i] > 0) {
		.@id = @inventorylist_id[.@i];
		.@name$ = getitemname(.@id);
		
		// Contar quantas cartas
		.@card_count = 0;
		if (@inventorylist_card1[.@i] > 0) .@card_count++;
		if (@inventorylist_card2[.@i] > 0) .@card_count++;
		if (@inventorylist_card3[.@i] > 0) .@card_count++;
		if (@inventorylist_card4[.@i] > 0) .@card_count++;
		
		// Mostrar refino se tiver
		.@refine = @inventorylist_refine[.@i];
		if (.@refine > 0) {
			.@name$ = "+" + .@refine + " " + .@name$;
		}
		
		mes "• " + .@name$ + " ^00FF00[" + .@card_count + " cartas]^000000";
		
		// Mostrar quais cartas
		if (@inventorylist_card1[.@i] > 0) {
			.@card_name$ = getitemname(@inventorylist_card1[.@i]);
			mes "  └─ " + .@card_name$;
		}
		
		.@found++;
	}
}

if (.@found == 0) {
	mes "^777777Nenhum item com cartas.^000000";
}

close;
```

---

## 🛡️ Funções Úteis de Análise

### Função 1: Verificar Se Tem Item Específico com Atributos

```javascript
//═══════════════════════════════════════════════════════════
// FUNÇÃO: Verificar se player tem item específico
//═══════════════════════════════════════════════════════════

function	script	F_HasSpecificItem	{
	// getarg(0) = item_id
	// getarg(1) = refino mínimo (opcional)
	// getarg(2) = precisa ter carta? (opcional)
	
	.@item_id = getarg(0);
	.@min_refine = (getargcount() >= 2) ? getarg(1) : 0;
	.@need_card = (getargcount() >= 3) ? getarg(2) : 0;
	
	getinventorylist;
	
	for (.@i = 0; .@i < @inventorylist_count; .@i++) {
		// Verificar ID
		if (@inventorylist_id[.@i] != .@item_id) continue;
		
		// Verificar refino
		if (@inventorylist_refine[.@i] < .@min_refine) continue;
		
		// Verificar carta
		if (.@need_card && @inventorylist_card1[.@i] == 0) continue;
		
		// ENCONTROU!
		return 1;
	}
	
	// Não encontrou
	return 0;
}

//═══════════════════════════════════════════════════════════
// USO:
//═══════════════════════════════════════════════════════════

// Verificar se tem Sword (qualquer)
if (callfunc("F_HasSpecificItem", 1101)) {
	mes "Você tem uma Sword!";
}

// Verificar se tem Sword +7 ou superior
if (callfunc("F_HasSpecificItem", 1101, 7)) {
	mes "Você tem uma Sword +7+!";
}

// Verificar se tem Sword +7 COM carta
if (callfunc("F_HasSpecificItem", 1101, 7, 1)) {
	mes "Você tem uma Sword +7 com carta!";
}
```

### Função 2: Contar Itens por Categoria

```javascript
//═══════════════════════════════════════════════════════════
// FUNÇÃO: Contar quantos itens de cada tipo
//═══════════════════════════════════════════════════════════

function	script	F_CountByCategory	{
	// Retorna via arrays globais:
	// $@category_count[0] = IT_HEALING
	// $@category_count[1] = IT_USABLE
	// ... etc
	
	cleararray $@category_count[0], 0, 11;
	
	getinventorylist;
	
	for (.@i = 0; .@i < @inventorylist_count; .@i++) {
		.@type = getiteminfo(@inventorylist_id[.@i], 2);
		$@category_count[.@type]++;
	}
	
	return @inventorylist_count;
}

//═══════════════════════════════════════════════════════════
// USO:
//═══════════════════════════════════════════════════════════

callfunc("F_CountByCategory");

mes "[Inventário por Tipo]";
mes "Consumíveis: " + $@category_count[0];
mes "Usáveis: " + $@category_count[2];
mes "Etc: " + $@category_count[3];
mes "Armas: " + $@category_count[4];
mes "Armaduras: " + $@category_count[5];
mes "Cartas: " + $@category_count[6];
```

### Função 3: Buscar Item por Nome

```javascript
//═══════════════════════════════════════════════════════════
// FUNÇÃO: Buscar itens por nome parcial
//═══════════════════════════════════════════════════════════

function	script	F_SearchInventory	{
	// getarg(0) = termo de busca
	// Retorna quantidade de matches encontrados
	// Resultados em: $@search_results_id[], $@search_results_amount[]
	
	.@search$ = strtolower(getarg(0));
	
	cleararray $@search_results_id[0], 0, 100;
	cleararray $@search_results_amount[0], 0, 100;
	.@match_count = 0;
	
	getinventorylist;
	
	for (.@i = 0; .@i < @inventorylist_count; .@i++) {
		.@id = @inventorylist_id[.@i];
		.@name$ = strtolower(getitemname(.@id));
		
		// Verificar se contém o termo
		if (strpos(.@name$, .@search$) != -1) {
			$@search_results_id[.@match_count] = .@id;
			$@search_results_amount[.@match_count] = @inventorylist_amount[.@i];
			.@match_count++;
		}
	}
	
	return .@match_count;
}

//═══════════════════════════════════════════════════════════
// USO:
//═══════════════════════════════════════════════════════════

mes "[Buscar]";
mes "Digite o nome:";
input .@search$;

.@found = callfunc("F_SearchInventory", .@search$);

if (.@found > 0) {
	mes "[Resultados]";
	mes "Encontrados: " + .@found;
	mes " ";
	
	for (.@i = 0; .@i < .@found; .@i++) {
		.@name$ = getitemname($@search_results_id[.@i]);
		mes "• " + .@name$ + " x" + $@search_results_amount[.@i];
	}
}
else {
	mes "Nenhum item encontrado!";
}
```

---

## 🎓 Projeto Completo: Analisador de Inventário

```javascript
//═══════════════════════════════════════════════════════════
// PROJETO: INVENTORY ANALYZER
// Sistema completo de análise de inventário
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Analisador	4_M_SAGE_C	{
	
	mes "[Analisador de Inventário]";
	mes "^FFD700╔══════════════════════════╗^000000";
	mes "^FFD700║  INVENTORY ANALYZER      ║^000000";
	mes "^FFD700╚══════════════════════════╝^000000";
	mes " ";
	mes "Análise completa e detalhada";
	mes "do seu inventário!";
	next;
	
	while(1) {
		mes "[Analisador]";
		mes "Que tipo de análise?";
		
		switch(select("Resumo Geral:Por Categoria:Valor Total:Equipamentos:Cartas:Itens Pesados:Buscar:Sair")) {
		case 1:
			callsub(S_GeneralSummary);
			break;
		case 2:
			callsub(S_ByCategory);
			break;
		case 3:
			callsub(S_TotalValue);
			break;
		case 4:
			callsub(S_EquipmentAnalysis);
			break;
		case 5:
			callsub(S_CardAnalysis);
			break;
		case 6:
			callsub(S_HeavyItems);
			break;
		case 7:
			callsub(S_SearchItem);
			break;
		case 8:
			mes "[Analisador]";
			mes "Até logo!";
			close;
		}
	}
	end;

//═══════════════════════════════════════════════════════════
// SUB: Resumo Geral
//═══════════════════════════════════════════════════════════

S_GeneralSummary:
	mes "[Resumo Geral]";
	mes "Analisando...";
	next;
	
	getinventorylist;
	
	if (@inventorylist_count == 0) {
		mes "[Resumo]";
		mes "^777777Inventário vazio!^000000";
		next;
		return;
	}
	
	// ═══════════════════════════════════════════════════
	// ESTATÍSTICAS BÁSICAS
	// ═══════════════════════════════════════════════════
	
	mes "[Resumo Geral]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Tipos de itens: " + @inventorylist_count + "/100^000000";
	
	// Calcular total de itens (quantidade)
	.@total_items = 0;
	for (.@i = 0; .@i < @inventorylist_count; .@i++) {
		.@total_items += @inventorylist_amount[.@i];
	}
	
	mes "^FFD700Total de itens: " + .@total_items + "^000000";
	next;
	
	// ═══════════════════════════════════════════════════
	// POR CATEGORIA
	// ═══════════════════════════════════════════════════
	
	.@consumables = 0;
	.@usables = 0;
	.@etc = 0;
	.@weapons = 0;
	.@armors = 0;
	.@cards = 0;
	.@other = 0;
	
	for (.@i = 0; .@i < @inventorylist_count; .@i++) {
		.@type = getiteminfo(@inventorylist_id[.@i], 2);
		
		switch (.@type) {
		case IT_HEALING:
			.@consumables++;
			break;
		case IT_USABLE:
			.@usables++;
			break;
		case IT_ETC:
			.@etc++;
			break;
		case IT_WEAPON:
			.@weapons++;
			break;
		case IT_ARMOR:
			.@armors++;
			break;
		case IT_CARD:
			.@cards++;
			break;
		default:
			.@other++;
		}
	}
	
	mes "[Por Categoria]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "• Consumíveis: " + .@consumables;
	mes "• Usáveis: " + .@usables;
	mes "• Armas: " + .@weapons;
	mes "• Armaduras: " + .@armors;
	mes "• Cartas: " + .@cards;
	mes "• Etc: " + .@etc;
	if (.@other > 0) mes "• Outros: " + .@other;
	next;
	
	// ═══════════════════════════════════════════════════
	// PESO
	// ═══════════════════════════════════════════════════
	
	.@percent = (Weight * 100) / MaxWeight;
	
	mes "[Peso]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Atual: " + Weight + " / " + MaxWeight;
	mes "Capacidade: " + .@percent + "%";
	mes " ";
	
	// Barra visual
	.@bars = .@percent / 10;
	.@bar$ = "";
	
	for (.@i = 0; .@i < 10; .@i++) {
		.@bar$ += (.@i < .@bars) ? "█" : "░";
	}
	
	mes "[" + .@bar$ + "]";
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Por Categoria
//═══════════════════════════════════════════════════════════

S_ByCategory:
	mes "[Análise por Categoria]";
	mes "Escolha uma categoria:";
	
	switch(select("Consumíveis:Usáveis:Armas:Armaduras:Cartas:Etc:Voltar")) {
	case 1:
		callsub(S_ShowCategory, IT_HEALING, "Consumíveis");
		break;
	case 2:
		callsub(S_ShowCategory, IT_USABLE, "Usáveis");
		break;
	case 3:
		callsub(S_ShowCategory, IT_WEAPON, "Armas");
		break;
	case 4:
		callsub(S_ShowCategory, IT_ARMOR, "Armaduras");
		break;
	case 5:
		callsub(S_ShowCategory, IT_CARD, "Cartas");
		break;
	case 6:
		callsub(S_ShowCategory, IT_ETC, "Etc");
		break;
	case 7:
		return;
	}
	
	next;
	return;

//───────────────────────────────────────────────────────────
// SUB AUXILIAR: Mostrar Categoria
//───────────────────────────────────────────────────────────

S_ShowCategory:
	.@filter_type = getarg(0);
	.@category_name$ = getarg(1);
	
	getinventorylist;
	
	mes "[" + .@category_name$ + "]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	.@found = 0;
	
	for (.@i = 0; .@i < @inventorylist_count; .@i++) {
		.@id = @inventorylist_id[.@i];
		.@type = getiteminfo(.@id, 2);
		
		if (.@type == .@filter_type) {
			.@name$ = getitemname(.@id);
			.@amount = @inventorylist_amount[.@i];
			
			mes "• " + .@name$ + " ^777777x" + .@amount + "^000000";
			.@found++;
			
			// Paginação
			if (.@found % 15 == 0 && .@i < @inventorylist_count - 1) {
				next;
				mes "[" + .@category_name$ + " - Página " + ((.@found / 15) + 1) + "]";
				mes " ";
			}
		}
	}
	
	if (.@found == 0) {
		mes "^777777Nenhum item nesta categoria.^000000";
	}
	else {
		mes " ";
		mes "Total: " + .@found + " tipos";
	}
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Valor Total
//═══════════════════════════════════════════════════════════

S_TotalValue:
	mes "[Valor Total]";
	mes "Calculando valor do inventário...";
	next;
	
	getinventorylist;
	
	.@total_buy = 0;
	.@total_sell = 0;
	
	for (.@i = 0; .@i < @inventorylist_count; .@i++) {
		.@id = @inventorylist_id[.@i];
		.@amount = @inventorylist_amount[.@i];
		
		.@buy = getiteminfo(.@id, 0);
		.@sell = getiteminfo(.@id, 1);
		
		.@total_buy += (.@buy * .@amount);
		.@total_sell += (.@sell * .@amount);
	}
	
	mes "[Valor Total do Inventário]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Valor de Compra:^000000";
	mes .@total_buy + "z";
	mes "^777777(Quanto custaria comprar tudo)^000000";
	mes " ";
	mes "^FFD700Valor de Venda:^000000";
	mes .@total_sell + "z";
	mes "^777777(Se vender tudo)^000000";
	mes " ";
	mes "Seu Zeny atual: " + Zeny + "z";
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Análise de Equipamentos
//═══════════════════════════════════════════════════════════

S_EquipmentAnalysis:
	mes "[Equipamentos]";
	mes "Analisando equipamentos...";
	next;
	
	getinventorylist;
	
	.@total_equip = 0;
	.@refined = 0;
	.@with_cards = 0;
	.@broken = 0;
	.@equipped = 0;
	
	// Arrays para armazenar equipamentos
	cleararray .@equip_ids[0], 0, 100;
	cleararray .@equip_idx[0], 0, 100;
	
	// Primeiro, contar e coletar equipamentos
	for (.@i = 0; .@i < @inventorylist_count; .@i++) {
		.@type = getiteminfo(@inventorylist_id[.@i], 2);
		
		if (.@type == IT_WEAPON || .@type == IT_ARMOR) {
			.@equip_ids[.@total_equip] = @inventorylist_id[.@i];
			.@equip_idx[.@total_equip] = .@i;
			.@total_equip++;
			
			// Estatísticas
			if (@inventorylist_refine[.@i] > 0) .@refined++;
			if (@inventorylist_card1[.@i] > 0) .@with_cards++;
			if (@inventorylist_attribute[.@i] == 1) .@broken++;
			if (@inventorylist_equip[.@i] > 0) .@equipped++;
		}
	}
	
	if (.@total_equip == 0) {
		mes "[Equipamentos]";
		mes "^777777Você não tem equipamentos.^000000";
		next;
		return;
	}
	
	// Exibir lista
	mes "[Seus Equipamentos]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	for (.@i = 0; .@i < .@total_equip; .@i++) {
		.@idx = .@equip_idx[.@i];
		.@id = @inventorylist_id[.@idx];
		.@name$ = getitemname(.@id);
		
		// Adicionar refino
		if (@inventorylist_refine[.@idx] > 0) {
			.@name$ = "^FFD700+" + @inventorylist_refine[.@idx] + "^000000 " + .@name$;
		}
		
		// Indicar carta
		if (@inventorylist_card1[.@idx] > 0) {
			.@name$ += " ^00FF00[C]^000000";
		}
		
		// Indicar quebrado
		if (@inventorylist_attribute[.@idx] == 1) {
			.@name$ += " ^FF0000[QUEBRADO]^000000";
		}
		
		// Indicar equipado
		if (@inventorylist_equip[.@idx] > 0) {
			.@name$ += " ^777777(equipado)^000000";
		}
		
		mes "• " + .@name$;
		
		// Paginação
		if ((.@i + 1) % 12 == 0 && .@i < .@total_equip - 1) {
			next;
			mes "[Equipamentos - Página " + (((.@i + 1) / 12) + 1) + "]";
			mes " ";
		}
	}
	
	next;
	
	// Estatísticas
	mes "[Estatísticas]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Total: " + .@total_equip;
	mes "Refinados: ^00FF00" + .@refined + "^000000";
	mes "Com cartas: ^FFD700" + .@with_cards + "^000000";
	mes "Equipados: ^777777" + .@equipped + "^000000";
	
	if (.@broken > 0) {
		mes "^FF0000Quebrados: " + .@broken + "^000000";
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Análise de Cartas
//═══════════════════════════════════════════════════════════

S_CardAnalysis:
	mes "[Análise de Cartas]";
	mes "Verificando cartas...";
	next;
	
	getinventorylist;
	
	// Cartas no inventário
	.@loose_cards = 0;
	
	mes "[Cartas no Inventário]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	for (.@i = 0; .@i < @inventorylist_count; .@i++) {
		.@type = getiteminfo(@inventorylist_id[.@i], 2);
		
		if (.@type == IT_CARD) {
			.@name$ = getitemname(@inventorylist_id[.@i]);
			.@amount = @inventorylist_amount[.@i];
			
			mes "• " + .@name$ + " ^777777x" + .@amount + "^000000";
			.@loose_cards++;
		}
	}
	
	if (.@loose_cards == 0) {
		mes "^777777Nenhuma carta solta.^000000";
	}
	
	next;
	
	// Cartas em equipamentos
	.@cards_in_equip = 0;
	
	mes "[Cartas em Equipamentos]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	for (.@i = 0; .@i < @inventorylist_count; .@i++) {
		if (@inventorylist_card1[.@i] > 0) {
			.@id = @inventorylist_id[.@i];
			.@name$ = getitemname(.@id);
			
			mes "^FFD700" + .@name$ + ":^000000";
			
			// Listar cartas
			if (@inventorylist_card1[.@i] > 0) {
				mes "  • " + getitemname(@inventorylist_card1[.@i]);
				.@cards_in_equip++;
			}
			if (@inventorylist_card2[.@i] > 0) {
				mes "  • " + getitemname(@inventorylist_card2[.@i]);
				.@cards_in_equip++;
			}
			if (@inventorylist_card3[.@i] > 0) {
				mes "  • " + getitemname(@inventorylist_card3[.@i]);
				.@cards_in_equip++;
			}
			if (@inventorylist_card4[.@i] > 0) {
				mes "  • " + getitemname(@inventorylist_card4[.@i]);
				.@cards_in_equip++;
			}
			
			mes " ";
		}
	}
	
	if (.@cards_in_equip == 0) {
		mes "^777777Nenhuma carta em equipamentos.^000000";
	}
	
	mes " ";
	mes "Total de cartas: " + (.@loose_cards + .@cards_in_equip);
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Itens Pesados
//═══════════════════════════════════════════════════════════

S_HeavyItems:
	mes "[Itens Pesados]";
	mes "Analisando peso dos itens...";
	next;
	
	getinventorylist;
	
	// Criar lista de itens pesados (peso total > 200)
	cleararray .@heavy_ids[0], 0, 100;
	cleararray .@heavy_weights[0], 0, 100;
	cleararray .@heavy_amounts[0], 0, 100;
	.@heavy_count = 0;
	
	for (.@i = 0; .@i < @inventorylist_count; .@i++) {
		.@id = @inventorylist_id[.@i];
		.@amount = @inventorylist_amount[.@i];
		.@peso_unit = getiteminfo(.@id, 6);
		.@peso_total = .@peso_unit * .@amount;
		
		if (.@peso_total >= 200) {
			.@heavy_ids[.@heavy_count] = .@id;
			.@heavy_weights[.@heavy_count] = .@peso_total;
			.@heavy_amounts[.@heavy_count] = .@amount;
			.@heavy_count++;
		}
	}
	
	if (.@heavy_count == 0) {
		mes "[Itens Pesados]";
		mes "^00FF00Nenhum item muito pesado!^000000";
		mes " ";
		mes "Seu inventário está leve!";
		next;
		return;
	}
	
	// Ordenar por peso (bubble sort)
	for (.@i = 0; .@i < .@heavy_count - 1; .@i++) {
		for (.@j = 0; .@j < .@heavy_count - .@i - 1; .@j++) {
			if (.@heavy_weights[.@j] < .@heavy_weights[.@j + 1]) {
				// Swap
				.@temp = .@heavy_weights[.@j];
				.@heavy_weights[.@j] = .@heavy_weights[.@j + 1];
				.@heavy_weights[.@j + 1] = .@temp;
				
				.@temp = .@heavy_ids[.@j];
				.@heavy_ids[.@j] = .@heavy_ids[.@j + 1];
				.@heavy_ids[.@j + 1] = .@temp;
				
				.@temp = .@heavy_amounts[.@j];
				.@heavy_amounts[.@j] = .@heavy_amounts[.@j + 1];
				.@heavy_amounts[.@j + 1] = .@temp;
			}
		}
	}
	
	// Mostrar top 10
	mes "[Top Itens Mais Pesados]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	.@show = (.@heavy_count < 10) ? .@heavy_count : 10;
	
	for (.@i = 0; .@i < .@show; .@i++) {
		.@name$ = getitemname(.@heavy_ids[.@i]);
		mes (.@i + 1) + ". ^FFD700" + .@name$ + "^000000";
		mes "   x" + .@heavy_amounts[.@i] + " = ^FF0000" + .@heavy_weights[.@i] + " peso^000000";
	}
	
	mes " ";
	mes "^777777Dica: Guarde itens pesados no armazém!^000000";
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Buscar Item
//═══════════════════════════════════════════════════════════

S_SearchItem:
	mes "[Buscar Item]";
	mes "Digite o nome (parcial):";
	input .@search$;
	
	if (getstrlen(.@search$) < 2) {
		mes "[Buscar]";
		mes "^FF0000Digite pelo menos 2 caracteres!^000000";
		next;
		return;
	}
	
	getinventorylist;
	
	.@search$ = strtolower(.@search$);
	.@found = 0;
	
	mes "[Resultados]";
	mes "Buscando por: '^00FF00" + .@search$ + "^000000'";
	mes " ";
	
	for (.@i = 0; .@i < @inventorylist_count; .@i++) {
		.@id = @inventorylist_id[.@i];
		.@name$ = getitemname(.@id);
		.@lower$ = strtolower(.@name$);
		
		if (strpos(.@lower$, .@search$) != -1) {
			.@amount = @inventorylist_amount[.@i];
			mes "• " + .@name$ + " ^777777x" + .@amount + "^000000";
			.@found++;
		}
	}
	
	if (.@found == 0) {
		mes "^FF0000Nenhum item encontrado!^000000";
	}
	else {
		mes " ";
		mes "Encontrados: " + .@found;
	}
	
	next;
	return;
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **getinventorylist** - Obter todos os itens do inventário  
✅ **@inventorylist_count** - Total de tipos diferentes  
✅ **12 arrays** - id, amount, refine, cards, equip, etc  
✅ **Filtrar por tipo** - Consumíveis, equipamentos, cartas  
✅ **Calcular valores** - Preço total do inventário  
✅ **Análise de equipamentos** - Refino, cartas, quebrados  
✅ **Busca inteligente** - Por nome parcial  
✅ **Sistema completo** - Inventory Analyzer (~600 linhas)  

### Checklist de Maestria

- [ ] Entendo a diferença entre @inventorylist_count (tipos) e total de itens (quantidade)?
- [ ] Sei acessar todos os 12 arrays gerados?
- [ ] Consigo filtrar itens por tipo/categoria?
- [ ] Sei calcular valores e estatísticas?
- [ ] Verifico refino e cartas corretamente?
- [ ] Implemento paginação para listas grandes?
- [ ] Crio sistemas de busca inteligentes?

### Erros Comuns

```javascript
// ❌ ERRO 1: Esquecer de executar getinventorylist
for (.@i = 0; .@i < @inventorylist_count; .@i++) {
	// @inventorylist_count está VAZIO!
}

// ✅ CORRETO:
getinventorylist;  // SEMPRE executar primeiro!
for (.@i = 0; .@i < @inventorylist_count; .@i++) {
	// Agora sim
}

// ❌ ERRO 2: Confundir count com índice do array
for (.@i = 0; .@i <= @inventorylist_count; .@i++) {
	// CRASH! (<= em vez de <)
	// Se count = 3, índices são 0, 1, 2 (não 3!)
}

// ✅ CORRETO:
for (.@i = 0; .@i < @inventorylist_count; .@i++) {
	// Correto (<)
}

// ❌ ERRO 3: Não verificar se inventário está vazio
getinventorylist;
for (.@i = 0; .@i < @inventorylist_count; .@i++) {
	// Se count = 0, loop não executa
	// Mas não dá feedback ao player!
}

// ✅ CORRETO:
getinventorylist;
if (@inventorylist_count == 0) {
	mes "Inventário vazio!";
}
else {
	for (.@i = 0; .@i < @inventorylist_count; .@i++) {
		// Processar
	}
}

// ❌ ERRO 4: Não implementar paginação
for (.@i = 0; .@i < @inventorylist_count; .@i++) {
	mes "• Item " + .@i;
	// Se tiver 100 itens, tudo em uma página!
}

// ✅ CORRETO:
for (.@i = 0; .@i < @inventorylist_count; .@i++) {
	mes "• Item " + .@i;
	
	// Paginação a cada 15 itens
	if ((.@i + 1) % 15 == 0 && .@i < @inventorylist_count - 1) {
		next;
		mes "[Página " + (((.@i + 1) / 15) + 1) + "]";
	}
}
```

---

**[→ Próxima Aula: Equipamentos e Slots](aula-05-equipamentos.md)**

[← Aula Anterior](aula-03-checkweight.md) | [Voltar ao Módulo](README.md)
