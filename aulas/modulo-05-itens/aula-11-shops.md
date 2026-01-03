# Aula 11: Shops e Sistemas de Comércio

## 🎯 Objetivo da Aula

Dominar completamente os sistemas de loja do rAthena, desde shops simples até sistemas dinâmicos avançados com descontos progressivos, programas VIP, ofertas diárias, e eventos de compra/venda customizados, criando experiências de comércio imersivas e lucrativas.

**Duração estimada:** 2h30  
**Nível:** Intermediário-Avançado  
**Pré-requisito:** Aula 10 (Armazenamento)

---

## 📖 Tipos de Shops

### Analogia do Mundo Real

```
TIPOS DE LOJAS:

1. Loja Simples (shop)
   └─ Preço fixo, sem interação
   └─ Como máquina de venda

2. Loja Dinâmica (callshop)
   └─ Preços podem mudar
   └─ Com vendedor interativo

3. Cash Shop (cashshop)
   └─ Moeda premium
   └─ Como microtransações

RAGNAROK = Todos os tipos!
```

---

## 💡 Shop Simples

### Sintaxe Básica

```javascript
//═══════════════════════════════════════════════════════════
// SHOP BÁSICO
// Formato: map,x,y,facing	shop	Name	Sprite,ItemID:Price,...
//═══════════════════════════════════════════════════════════

prontera,150,150,4	shop	Potion Seller	4_F_01,501:50,502:200,503:500

/*
ANATOMIA:
┌──────────────────────────────────────────────────────────┐
│ prontera,150,150,4                                       │
│ └─ Localização e direção                                 │
├──────────────────────────────────────────────────────────┤
│ shop                                                     │
│ └─ Tipo (shop, cashshop, etc)                            │
├──────────────────────────────────────────────────────────┤
│ Potion Seller                                            │
│ └─ Nome do NPC                                            │
├──────────────────────────────────────────────────────────┤
│ 4_F_01                                                   │
│ └─ Sprite                                                 │
├──────────────────────────────────────────────────────────┤
│ 501:50,502:200,503:500                                   │
│ └─ ItemID:Preço                                           │
│    ├─ 501 (Red Potion): 50z                              │
│    ├─ 502 (Orange Potion): 200z                          │
│    └─ 503 (Yellow Potion): 500z                          │
└──────────────────────────────────────────────────────────┘
*/

//═══════════════════════════════════════════════════════════
// EXEMPLO: Loja de Equipamentos
//═══════════════════════════════════════════════════════════

prontera,155,150,4	shop	Weapon Shop	4_M_01,1201:500,1101:300,1701:400

// 1201 = Knife (500z)
// 1101 = Sword (300z)
// 1701 = Bow (400z)

//═══════════════════════════════════════════════════════════
// EXEMPLO: Loja de Materiais
//═══════════════════════════════════════════════════════════

prontera,160,150,4	shop	Material Shop	4_M_BARBER,909:10,914:5,938:20,7053:100

/*
OBSERVAÇÕES:
- Interface abre automaticamente ao clicar
- Preços FIXOS (não mudam)
- Player pode comprar/vender
- Sem validações customizadas
- Sem diálogo antes de abrir
*/
```

### Cash Shop

```javascript
//═══════════════════════════════════════════════════════════
// CASHSHOP
// Formato: ItemID:CashPrice#ItemID:PointPrice
//═══════════════════════════════════════════════════════════

prontera,165,150,4	cashshop	Premium Shop	4_F_KAFRA1,501:10#700:5,502:20#701:10

/*
FORMATO:
ItemID:CashPrice#ItemID:PointPrice

Exemplo: 501:10#700:5
├─ 501 = Red Potion
├─ 10 = Preço em Cash Points
├─ 700 = Item alternativo (Red Gem)
└─ 5 = Preço em Kafra Points

Player pode comprar com:
- Cash Points OU
- Kafra Points (se configurado)
*/

//═══════════════════════════════════════════════════════════
// CASHSHOP COMPLETO
//═══════════════════════════════════════════════════════════

prontera,165,150,4	cashshop	VIP Shop	4_F_KAFRA2,
	// Consumíveis
	501:5,    // Red Potion - 5 cash
	502:10,   // Orange Potion - 10 cash
	503:20,   // Yellow Potion - 20 cash
	// Equipamentos
	5001:100, // Headgear - 100 cash
	5002:150, // Wings - 150 cash
	// Especiais
	7227:50;  // Key - 50 cash
```

---

## 🔄 Shop Dinâmico

### callshop e npcshopattach

```javascript
//═══════════════════════════════════════════════════════════
// SHOP DINÂMICO
// Permite interação ANTES de abrir e eventos DURANTE compra
//═══════════════════════════════════════════════════════════

// PASSO 1: Criar shop "invisível" (sem localização)
-	shop	MyDynamicShop	-1,501:50,502:200,503:500

// PASSO 2: Criar NPC que abre a shop
prontera,150,150,4	script	Dynamic Seller	4_M_MERCHANT	{
	mes "[Vendedor]";
	mes "Bem-vindo à minha loja!";
	mes " ";
	mes "Ofertas especiais hoje!";
	next;
	
	mes "[Vendedor]";
	mes "Deseja ver os produtos?";
	
	if (select("Sim:Não") == 2) {
		mes "[Vendedor]";
		mes "Volte sempre!";
		close;
	}
	
	mes "[Vendedor]";
	mes "Abrindo loja...";
	close2;
	
	// Abrir shop
	callshop "MyDynamicShop", 0;
	// 0 = modo compra, 1 = modo venda
	
	// Attach para receber eventos
	npcshopattach "MyDynamicShop";
	
	end;

//═══════════════════════════════════════════════════════════
// EVENTOS DE SHOP
//═══════════════════════════════════════════════════════════

OnBuyItem:
	// Executado APÓS compra bem-sucedida
	
	mes "[Vendedor]";
	mes "Obrigado pela compra!";
	close;

OnSellItem:
	// Executado APÓS venda bem-sucedida
	
	mes "[Vendedor]";
	mes "Obrigado por vender!";
	close;
}

//═══════════════════════════════════════════════════════════
// ARRAYS DE COMPRA
// Disponíveis em OnBuyItem
//═══════════════════════════════════════════════════════════

/*
@bought_nameid[]    = IDs dos itens comprados
@bought_quantity[]  = Quantidades
@bought_amount      = Número de tipos diferentes comprados

Exemplo:
Player compra:
- 10x Red Potion (501)
- 5x Orange Potion (502)

Resultado:
@bought_nameid[0] = 501
@bought_quantity[0] = 10
@bought_nameid[1] = 502
@bought_quantity[1] = 5
@bought_amount = 2
*/
```

---

## 🎓 Projeto Completo: Advanced Merchant System

```javascript
//═══════════════════════════════════════════════════════════
// ADVANCED MERCHANT SYSTEM
// Shop com VIP, descontos, daily deals e estatísticas
//═══════════════════════════════════════════════════════════

// Shop base
-	shop	AdvancedShop	-1,501:50,502:200,503:500,505:1000,909:10,914:5,984:2500,985:2000

// Shop de ofertas diárias
-	shop	DailyDealsShop	-1,501:35,502:140,503:350,909:7

prontera,150,150,4	script	Advanced Merchant	4_M_MERCHANT	{
	
	mes "[Comerciante Avançado]";
	mes "^FFD700╔══════════════════════════╗^000000";
	mes "^FFD700║  PREMIUM TRADING POST    ║^000000";
	mes "^FFD700╚══════════════════════════╝^000000";
	mes " ";
	mes "Ofertas especiais e programa VIP!";
	next;
	
	while(1) {
		mes "[Comerciante]";
		mes "O que deseja?";
		
		.@menu$ = "Ver Loja:Ofertas do Dia:";
		
		if (#merchant_vip) {
			.@menu$ += "Status VIP:";
		}
		else {
			.@menu$ += "Programa VIP:";
		}
		
		.@menu$ += "Estatísticas:Info:Sair";
		
		switch(select(.@menu$)) {
		case 1:
			callsub(S_OpenShop);
			break;
		case 2:
			callsub(S_DailyDeals);
			break;
		case 3:
			if (#merchant_vip) {
				callsub(S_VIPStatus);
			}
			else {
				callsub(S_BecomeVIP);
			}
			break;
		case 4:
			callsub(S_Stats);
			break;
		case 5:
			callsub(S_Info);
			break;
		case 6:
			mes "[Comerciante]";
			mes "Volte sempre!";
			close;
		}
	}
	end;

//═══════════════════════════════════════════════════════════
// SUB: Abrir Loja
//═══════════════════════════════════════════════════════════

S_OpenShop:
	mes "[Loja Principal]";
	
	// Calcular desconto VIP
	.@discount = 0;
	
	if (#merchant_vip) {
		// Nível VIP (1-5)
		.@vip_level = (#merchant_vip_exp / 1000) + 1;
		if (.@vip_level > 5) .@vip_level = 5;
		
		// 5% por nível
		.@discount = .@vip_level * 5;
		
		mes "^FFD700★ VIP Level " + .@vip_level + "^000000";
		mes "^00FF00Desconto: " + .@discount + "%^000000";
		mes " ";
	}
	
	mes "Abrindo loja...";
	close2;
	
	// Nota: Descontos em shops nativos requerem
	// source modification. Este é um exemplo conceitual.
	// Em produção, usar sistema de compra customizado
	// ou plugins de source.
	
	callshop "AdvancedShop", 0;
	npcshopattach "AdvancedShop";
	
	end;

//═══════════════════════════════════════════════════════════
// SUB: Ofertas do Dia
//═══════════════════════════════════════════════════════════

S_DailyDeals:
	mes "[Ofertas do Dia]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	// Gerar ofertas baseadas no dia do mês
	.@day = gettime(GETTIME_DAYOFMONTH);
	.@seed = .@day % 3;  // 0, 1 ou 2
	
	switch (.@seed) {
	case 0:  // Dia das Poções
		mes "^00FF00★ DIA DAS POÇÕES! ★^000000";
		mes " ";
		mes "Todas as poções com ^FFD70030% OFF^000000!";
		mes " ";
		mes "• Red Potion: ^00FF0035z^000000 ^777777(50z)^000000";
		mes "• Orange Potion: ^00FF00140z^000000 ^777777(200z)^000000";
		mes "• Yellow Potion: ^00FF00350z^000000 ^777777(500z)^000000";
		break;
		
	case 1:  // Dia dos Materiais
		mes "^0000FF★ DIA DOS MATERIAIS! ★^000000";
		mes " ";
		mes "Materiais com ^FFD70030% OFF^000000!";
		mes " ";
		mes "• Jellopy: ^00FF007z^000000 ^777777(10z)^000000";
		mes "• Fluff: ^00FF003z^000000 ^777777(5z)^000000";
		break;
		
	case 2:  // Dia dos Equipamentos
		mes "^FF00FF★ DIA DOS EQUIPAMENTOS! ★^000000";
		mes " ";
		mes "Equipamentos básicos com ^FFD70025% OFF^000000!";
		mes " ";
		mes "• Knife: ^00FF00300z^000000 ^777777(400z)^000000";
		mes "• Cotton Shirt: ^00FF0075z^000000 ^777777(100z)^000000";
		break;
	}
	
	next;
	
	mes "[Ofertas]";
	mes "Deseja ver a loja de ofertas?";
	
	if (select("Sim:Não") == 1) {
		mes "[Ofertas]";
		mes "Abrindo loja especial...";
		close2;
		
		callshop "DailyDealsShop", 0;
		npcshopattach "DailyDealsShop";
		end;
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Tornar-se VIP
//═══════════════════════════════════════════════════════════

S_BecomeVIP:
	mes "[Programa VIP]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^FFD700Benefícios VIP:^000000";
	mes " ";
	mes "• Descontos progressivos";
	mes "  └─ 5% por nível (máx 25%)";
	mes " ";
	mes "• Ganhe EXP comprando";
	mes "  └─ 1 EXP por 1k Zeny gasto";
	mes " ";
	mes "• Acesso a itens exclusivos";
	mes " ";
	mes "• Prioridade em eventos";
	next;
	
	mes "[Programa VIP]";
	mes "^FFD700Custo único: 100,000 Zeny^000000";
	mes " ";
	mes "Deseja se tornar VIP?";
	
	if (select("Sim:Não") == 2) {
		mes "[Programa VIP]";
		mes "Pense com carinho!";
		next;
		return;
	}
	
	// Validar Zeny
	if (Zeny < 100000) {
		mes "[Programa VIP]";
		mes "^FF0000Zeny insuficiente!^000000";
		mes " ";
		mes "Necessário: 100,000z";
		mes "Você tem: " + Zeny + "z";
		next;
		return;
	}
	
	// Processar
	Zeny -= 100000;
	#merchant_vip = 1;
	#merchant_vip_exp = 0;
	
	mes "[Programa VIP]";
	mes "^00FF00BEM-VINDO AO VIP!^000000";
	mes " ";
	mes "Você agora tem ^FFD7005% de desconto^000000!";
	mes " ";
	mes "Compre mais para subir de nível!";
	
	announce strcharinfo(0) + " se tornou VIP do Advanced Merchant!", bc_self;
	specialeffect2 EF_ANGEL;
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Status VIP
//═══════════════════════════════════════════════════════════

S_VIPStatus:
	.@level = (#merchant_vip_exp / 1000) + 1;
	if (.@level > 5) .@level = 5;
	
	.@discount = .@level * 5;
	.@next_level_exp = .@level * 1000;
	.@exp_in_level = #merchant_vip_exp - ((.@level - 1) * 1000);
	.@exp_needed = .@next_level_exp - #merchant_vip_exp;
	
	mes "[Status VIP]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^FFD700★ VIP Level " + .@level + "/5 ★^000000";
	mes " ";
	mes "Desconto atual: ^00FF00" + .@discount + "%^000000";
	mes "EXP: " + #merchant_vip_exp;
	
	if (.@level < 5) {
		mes "Próximo nível: " + .@exp_needed + " EXP";
		mes " ";
		
		// Barra de progresso
		.@percent = (.@exp_in_level * 100) / 1000;
		.@bars = .@percent / 10;
		
		.@bar$ = "[";
		for (.@i = 0; .@i < 10; .@i++) {
			.@bar$ += (.@i < .@bars) ? "█" : "░";
		}
		.@bar$ += "]";
		
		mes .@bar$ + " " + .@percent + "%";
	}
	else {
		mes " ";
		mes "^FFD700MAX LEVEL!^000000";
		mes "Desconto máximo atingido!";
	}
	
	next;
	
	mes "[Status VIP]";
	mes "^0000FFComo ganhar EXP:^000000";
	mes " ";
	mes "Compre na loja!";
	mes "• 1,000z gasto = 1 EXP";
	mes "• 1,000 EXP = +1 Level";
	next;
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Estatísticas
//═══════════════════════════════════════════════════════════

S_Stats:
	mes "[Estatísticas]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	mes "Total gasto: ^FFD700" + #merchant_total_spent + "z^000000";
	mes "Itens comprados: ^00FF00" + #merchant_items_bought + "^000000";
	mes "Compras realizadas: " + #merchant_purchase_count;
	mes " ";
	
	if (#merchant_vip) {
		.@level = (#merchant_vip_exp / 1000) + 1;
		if (.@level > 5) .@level = 5;
		
		mes "^FFD700VIP Level " + .@level + "^000000";
		mes "Economia total: ~" + (#merchant_total_spent * (.@level * 5) / 100) + "z";
	}
	else {
		mes "^777777Não é VIP^000000";
		mes "Torne-se VIP para economizar!";
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Informações
//═══════════════════════════════════════════════════════════

S_Info:
	mes "[Informações]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Sistema de Comércio Avançado^000000";
	mes " ";
	mes "Oferecemos:";
	mes "• Loja principal completa";
	mes "• Ofertas diárias rotativas";
	mes "• Programa VIP com benefícios";
	next;
	
	mes "[Info]";
	mes "^FFD700Ofertas do Dia:^000000";
	mes " ";
	mes "Mudam diariamente!";
	mes "Visite todos os dias para";
	mes "aproveitar descontos especiais!";
	next;
	
	mes "[Info]";
	mes "^0000FFVIP System:^000000";
	mes " ";
	mes "Ganhe EXP comprando e";
	mes "desbloqueie descontos maiores!";
	mes " ";
	mes "Máximo: ^FFD70025% OFF^000000";
	next;
	
	return;

//═══════════════════════════════════════════════════════════
// EVENTO: OnBuyItem
//═══════════════════════════════════════════════════════════

OnBuyItem:
	// Calcular valor total gasto
	.@total_cost = 0;
	.@total_items = 0;
	
	for (.@i = 0; .@i < getarraysize(@bought_nameid); .@i++) {
		.@item_id = @bought_nameid[.@i];
		.@amount = @bought_quantity[.@i];
		
		// Obter preço base
		.@price = getiteminfo(.@item_id, 0);  // Buy price
		.@total_cost += (.@price * .@amount);
		.@total_items += .@amount;
	}
	
	// Adicionar às estatísticas
	#merchant_total_spent += .@total_cost;
	#merchant_items_bought += .@total_items;
	#merchant_purchase_count++;
	
	// Adicionar EXP VIP
	if (#merchant_vip) {
		.@exp_gain = .@total_cost / 1000;  // 1 EXP por 1k Zeny
		
		if (.@exp_gain > 0) {
			.@old_level = (#merchant_vip_exp / 1000) + 1;
			
			#merchant_vip_exp += .@exp_gain;
			
			.@new_level = (#merchant_vip_exp / 1000) + 1;
			if (.@new_level > 5) .@new_level = 5;
			
			// Feedback
			dispbottom "VIP EXP: +" + .@exp_gain + " (Total: " + #merchant_vip_exp + ")";
			
			// Check level up
			if (.@new_level > .@old_level && .@new_level <= 5) {
				.@new_discount = .@new_level * 5;
				
				announce "Seu VIP subiu para nível " + .@new_level + "! Desconto: " + .@new_discount + "%", bc_self | bc_blue;
				specialeffect2 EF_BLESSING;
			}
		}
	}
	
	end;

OnSellItem:
	// Player vendeu itens
	dispbottom "Obrigado por vender!";
	end;
}
```

---

## 🛒 Sistema de Compra/Venda Customizado

```javascript
//═══════════════════════════════════════════════════════════
// CUSTOM TRADING SYSTEM
// Sistema totalmente customizado (sem shop nativo)
//═══════════════════════════════════════════════════════════

prontera,155,150,4	script	Custom Trader	4_F_MERCHANT	{
	
	mes "[Comerciante Customizado]";
	mes "Compro e vendo itens!";
	next;
	
	while(1) {
		mes "[Comerciante]";
		mes "O que deseja?";
		
		switch(select("Comprar:Vender:Preços:Sair")) {
		case 1:
			callsub(S_BuyMenu);
			break;
		case 2:
			callsub(S_SellMenu);
			break;
		case 3:
			callsub(S_PriceList);
			break;
		case 4:
			mes "Até mais!";
			close;
		}
	}
	end;

//═══════════════════════════════════════════════════════════
// SUB: Menu de Compra
//═══════════════════════════════════════════════════════════

S_BuyMenu:
	mes "[Comprar]";
	mes "O que deseja comprar?";
	
	// Lista de itens
	setarray .@items[0], 501, 502, 503;
	setarray .@prices[0], 50, 200, 500;
	setarray .@names$[0], "Red Potion", "Orange Potion", "Yellow Potion";
	
	.@menu$ = "";
	for (.@i = 0; .@i < getarraysize(.@items); .@i++) {
		.@menu$ += .@names$[.@i] + " (" + .@prices[.@i] + "z):";
	}
	.@menu$ += "Voltar";
	
	.@choice = select(.@menu$) - 1;
	
	if (.@choice >= getarraysize(.@items)) {
		next;
		return;
	}
	
	// Processar compra
	.@item = .@items[.@choice];
	.@price = .@prices[.@choice];
	.@name$ = .@names$[.@choice];
	
	mes "[Comprar]";
	mes "Item: ^00FF00" + .@name$ + "^000000";
	mes "Preço: ^FFD700" + .@price + "z^000000";
	mes " ";
	mes "Quantidade? (máx 100)";
	
	input .@amount, 1, 100;
	
	.@total = .@price * .@amount;
	
	mes "[Comprar]";
	mes .@name$ + " x" + .@amount;
	mes "Total: ^FFD700" + .@total + "z^000000";
	next;
	
	if (select("Confirmar:Cancelar") == 2) {
		next;
		return;
	}
	
	// Validações
	if (Zeny < .@total) {
		mes "[Comprar]";
		mes "^FF0000Zeny insuficiente!^000000";
		next;
		return;
	}
	
	if (!checkweight(.@item, .@amount)) {
		mes "[Comprar]";
		mes "^FF0000Peso insuficiente!^000000";
		next;
		return;
	}
	
	// Transação
	Zeny -= .@total;
	getitem .@item, .@amount;
	
	mes "[Comprar]";
	mes "^00FF00Compra realizada!^000000";
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Menu de Venda
//═══════════════════════════════════════════════════════════

S_SellMenu:
	mes "[Vender]";
	mes "Compro os seguintes itens:";
	mes " ";
	
	// Tabela de compra
	setarray .@buy_items[0], 909, 914, 705;
	setarray .@buy_prices[0], 5, 3, 10;
	setarray .@buy_names$[0], "Jellopy", "Fluff", "Clover";
	
	for (.@i = 0; .@i < getarraysize(.@buy_items); .@i++) {
		mes "• " + .@buy_names$[.@i] + ": ^FFD700" + .@buy_prices[.@i] + "z^000000";
	}
	
	next;
	
	// Verificar o que o player tem
	.@menu$ = "";
	cleararray .@available[0], 0, 10;
	.@count = 0;
	
	for (.@i = 0; .@i < getarraysize(.@buy_items); .@i++) {
		.@has = countitem(.@buy_items[.@i]);
		
		if (.@has > 0) {
			.@menu$ += .@buy_names$[.@i] + " (x" + .@has + "):";
			.@available[.@count] = .@i;
			.@count++;
		}
	}
	
	if (.@count == 0) {
		mes "[Vender]";
		mes "^FF0000Você não tem nada para vender!^000000";
		next;
		return;
	}
	
	.@menu$ += "Cancelar";
	
	.@choice = select(.@menu$) - 1;
	
	if (.@choice >= .@count) {
		next;
		return;
	}
	
	// Processar venda
	.@idx = .@available[.@choice];
	.@item = .@buy_items[.@idx];
	.@price = .@buy_prices[.@idx];
	.@name$ = .@buy_names$[.@idx];
	.@has = countitem(.@item);
	
	mes "[Vender]";
	mes "Item: ^00FF00" + .@name$ + "^000000";
	mes "Preço: ^FFD700" + .@price + "z^000000 cada";
	mes "Você tem: " + .@has;
	mes " ";
	mes "Quantidade?";
	
	input .@amount, 1, .@has;
	
	.@total = .@price * .@amount;
	
	mes "[Vender]";
	mes .@name$ + " x" + .@amount;
	mes "Receberá: ^FFD700" + .@total + "z^000000";
	next;
	
	if (select("Confirmar:Cancelar") == 2) {
		next;
		return;
	}
	
	// Transação
	delitem .@item, .@amount;
	Zeny += .@total;
	
	mes "[Vender]";
	mes "^00FF00Venda realizada!^000000";
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Lista de Preços
//═══════════════════════════════════════════════════════════

S_PriceList:
	mes "[Lista de Preços]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00VENDENDO:^000000";
	mes "• Red Potion: 50z";
	mes "• Orange Potion: 200z";
	mes "• Yellow Potion: 500z";
	next;
	
	mes "[Lista de Preços]";
	mes "^FFD700COMPRANDO:^000000";
	mes "• Jellopy: 5z";
	mes "• Fluff: 3z";
	mes "• Clover: 10z";
	next;
	
	return;
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **shop** - Loja simples com preços fixos  
✅ **cashshop** - Loja de cash/pontos premium  
✅ **callshop** - Abrir shop dinâmicamente  
✅ **npcshopattach** - Eventos OnBuyItem/OnSellItem  
✅ **@bought_nameid[]** - Arrays de compra  
✅ **Sistema VIP** - Descontos progressivos  
✅ **Daily deals** - Ofertas rotativas  
✅ **Custom trading** - Sistema totalmente customizado  

### Checklist de Maestria

- [ ] Sei criar shops simples?
- [ ] Entendo a diferença entre shop e callshop?
- [ ] Uso npcshopattach para eventos?
- [ ] Implemento sistema de descontos?
- [ ] Crio ofertas diárias rotativas?
- [ ] Faço sistema de compra/venda customizado?

---

**[→ Próxima Aula: Encantamento](aula-12-encantamento.md)**

[← Aula Anterior](aula-10-armazenamento.md) | [Voltar ao Módulo](README.md)
