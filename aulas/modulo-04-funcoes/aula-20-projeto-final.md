# Aula 20: Projeto Final - Sistema de Economia Completo

## 🎯 Objetivo da Aula

Criar um sistema de economia completo integrando TUDO que aprendemos nas 19 aulas anteriores: funções, tempo, probabilidade, strings, arrays, matemática, validação, tratamento de erros, debug, performance, patterns, e refatoração.

**Duração estimada:** 4h  
**Nível:** Avançado  
**Pré-requisito:** Aulas 01-19

---

## 📖 Visão Geral do Projeto

### O Que Vamos Construir?

**Sistema de Economia Dinâmica** com:

- ✅ Loja com preços dinâmicos (oferta/demanda)
- ✅ Banco com juros e investimentos
- ✅ Leilão de itens entre players
- ✅ Mercado de ações (stocks)
- ✅ Sistema de crédito/empréstimo
- ✅ Estatísticas e relatórios
- ✅ Eventos econômicos aleatórios

### Arquitetura

```
SISTEMA DE ECONOMIA
═══════════════════

┌─────────────────────────────────────┐
│         ECONOMY CORE                │
│  (Gerenciamento central)            │
├─────────────────────────────────────┤
│  • Preços dinâmicos                 │
│  • Taxa de juros                    │
│  • Inflação/Deflação                │
│  • Eventos econômicos               │
└─────────────────────────────────────┘
         │
         ├──────┬──────┬──────┬──────┐
         │      │      │      │      │
     ┌───▼───┐ ┌▼────┐ ┌▼────┐ ┌▼────┐
     │ Loja  │ │Banco│ │Leilão│ │Stocks│
     └───────┘ └─────┘ └─────┘ └──────┘
```

---

## 💡 Parte 1: Economy Core

```javascript
//═══════════════════════════════════════════════════════════
// ECONOMY CORE - SISTEMA CENTRAL
//═══════════════════════════════════════════════════════════

-	script	EconomyCore	-1	{

OnInit:
	// ══════════════════════════════════════════════════════
	// CONFIGURAÇÕES INICIAIS
	// ══════════════════════════════════════════════════════
	
	// Taxa de juros base (1% ao dia)
	$economy_interest_rate = 100;  // 1.00% (base 10000)
	
	// Inflação atual (0%)
	$economy_inflation = 0;
	
	// Itens rastreados (preço base e estoque)
	setarray $economy_items[0], 501, 502, 503, 504, 505;
	setarray $economy_base_price[0], 50, 200, 500, 1200, 2000;
	setarray $economy_stock[0], 100, 100, 100, 100, 100;
	setarray $economy_demand[0], 50, 50, 50, 50, 50;  // 0-100
	
	$economy_total_items = 5;
	
	// Mercado de ações
	setarray $stock_names$[0], "MineralCorp", "PotionInc", "WeaponWorks";
	setarray $stock_price[0], 1000, 1500, 2000;
	setarray $stock_trend[0], 0, 0, 0;  // -1 down, 0 stable, 1 up
	
	$total_stocks = 3;
	
	// Inicializar
	announce "Economy System inicializado!", bc_all;
	
	// Loop principal
	donpcevent "EconomyCore::OnUpdate";
	
	end;

OnUpdate:
	// ══════════════════════════════════════════════════════
	// ATUALIZAÇÃO PERIÓDICA (A CADA HORA)
	// ══════════════════════════════════════════════════════
	
	// Atualizar preços baseado em oferta/demanda
	callsub(L_UpdatePrices);
	
	// Atualizar mercado de ações
	callsub(L_UpdateStocks);
	
	// Eventos aleatórios
	callsub(L_RandomEvents);
	
	// Próxima atualização em 1 hora
	sleep 3600000;
	donpcevent "EconomyCore::OnUpdate";
	
	end;

L_UpdatePrices:
	// ══════════════════════════════════════════════════════
	// ATUALIZAR PREÇOS DINÂMICOS
	// ══════════════════════════════════════════════════════
	
	for (.@i = 0; .@i < $economy_total_items; .@i++) {
		// Fórmula: Preço = Base * (Demanda / Estoque)
		.@base = $economy_base_price[.@i];
		.@stock = $economy_stock[.@i];
		.@demand = $economy_demand[.@i];
		
		// Evitar divisão por zero
		if (.@stock < 1) .@stock = 1;
		
		// Calcular multiplicador (0.5x a 2.0x)
		.@multiplier = (100 + .@demand) / (100 + .@stock);
		
		// Limitar variação
		if (.@multiplier < 50) .@multiplier = 50;   // Min 0.5x
		if (.@multiplier > 200) .@multiplier = 200; // Max 2.0x
		
		// Aplicar
		$economy_current_price[.@i] = (.@base * .@multiplier) / 100;
	}
	
	return;

L_UpdateStocks:
	// ══════════════════════════════════════════════════════
	// ATUALIZAR MERCADO DE AÇÕES
	// ══════════════════════════════════════════════════════
	
	for (.@i = 0; .@i < $total_stocks; .@i++) {
		// Mudança aleatória (-5% a +5%)
		.@change = rand(-5, 5);
		
		// Aplicar tendência
		if ($stock_trend[.@i] == 1) {
			.@change += rand(0, 3);  // Tendência de alta
		}
		else if ($stock_trend[.@i] == -1) {
			.@change -= rand(0, 3);  // Tendência de baixa
		}
		
		// Aplicar mudança
		.@new_price = $stock_price[.@i] + (($stock_price[.@i] * .@change) / 100);
		
		// Garantir mínimo
		if (.@new_price < 100) .@new_price = 100;
		
		$stock_price[.@i] = .@new_price;
		
		// Mudar tendência aleatoriamente
		if (rand(100) < 10) {  // 10% chance
			$stock_trend[.@i] = rand(-1, 1);
		}
	}
	
	return;

L_RandomEvents:
	// ══════════════════════════════════════════════════════
	// EVENTOS ECONÔMICOS ALEATÓRIOS
	// ══════════════════════════════════════════════════════
	
	.@event_chance = rand(100);
	
	if (.@event_chance < 5) {
		// 5% - Boom Econômico
		callsub(L_EventBoom);
	}
	else if (.@event_chance < 10) {
		// 5% - Recessão
		callsub(L_EventRecession);
	}
	else if (.@event_chance < 15) {
		// 5% - Escassez de Item
		callsub(L_EventScarcity);
	}
	
	return;

L_EventBoom:
	announce "╔══════════════════════════════════╗", bc_all;
	announce "║  BOOM ECONÔMICO!                 ║", bc_all;
	announce "║  Todos os preços caíram 20%!     ║", bc_all;
	announce "╚══════════════════════════════════╝", bc_all;
	
	// Reduzir preços base temporariamente
	for (.@i = 0; .@i < $economy_total_items; .@i++) {
		$economy_base_price[.@i] = ($economy_base_price[.@i] * 80) / 100;
	}
	
	return;

L_EventRecession:
	announce "╔══════════════════════════════════╗", bc_all;
	announce "║  RECESSÃO!                       ║", bc_all;
	announce "║  Taxa de juros subiu!            ║", bc_all;
	announce "╚══════════════════════════════════╝", bc_all;
	
	$economy_interest_rate += 50;  // +0.5%
	
	return;

L_EventScarcity:
	.@item_idx = rand($economy_total_items);
	.@item_id = $economy_items[.@item_idx];
	
	announce "╔══════════════════════════════════╗", bc_all;
	announce "║  ESCASSEZ DE ITEM!               ║", bc_all;
	announce "║  " + getitemname(.@item_id) + " está escasso!  ║", bc_all;
	announce "╚══════════════════════════════════╝", bc_all;
	
	// Reduzir estoque drasticamente
	$economy_stock[.@item_idx] = $economy_stock[.@item_idx] / 2;
	
	return;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÕES PÚBLICAS
// ═══════════════════════════════════════════════════════════

function	script	GetItemPrice	{
	.@item_id = getarg(0);
	
	// Encontrar índice
	for (.@i = 0; .@i < $economy_total_items; .@i++) {
		if ($economy_items[.@i] == .@item_id) {
			return $economy_current_price[.@i];
		}
	}
	
	return 0;  // Item não encontrado
}

function	script	BuyFromEconomy	{
	.@item_id = getarg(0);
	.@quantity = getarg(1);
	
	// Encontrar índice
	.@idx = -1;
	for (.@i = 0; .@i < $economy_total_items; .@i++) {
		if ($economy_items[.@i] == .@item_id) {
			.@idx = .@i;
			break;
		}
	}
	
	if (.@idx == -1) return 0;
	
	// Verificar estoque
	if ($economy_stock[.@idx] < .@quantity) return 0;
	
	// Calcular custo
	.@price = $economy_current_price[.@idx];
	.@total_cost = .@price * .@quantity;
	
	// Verificar Zeny
	if (Zeny < .@total_cost) return 0;
	
	// Executar transação
	Zeny -= .@total_cost;
	getitem .@item_id, .@quantity;
	
	// Atualizar estoque e demanda
	$economy_stock[.@idx] -= .@quantity;
	$economy_demand[.@idx] += (.@quantity / 10);  // Aumentar demanda
	
	// Limitar demanda
	if ($economy_demand[.@idx] > 100) $economy_demand[.@idx] = 100;
	
	return 1;
}

function	script	SellToEconomy	{
	.@item_id = getarg(0);
	.@quantity = getarg(1);
	
	// Encontrar índice
	.@idx = -1;
	for (.@i = 0; .@i < $economy_total_items; .@i++) {
		if ($economy_items[.@i] == .@item_id) {
			.@idx = .@i;
			break;
		}
	}
	
	if (.@idx == -1) return 0;
	
	// Verificar se tem o item
	if (countitem(.@item_id) < .@quantity) return 0;
	
	// Calcular valor de venda (70% do preço)
	.@price = $economy_current_price[.@idx];
	.@sell_price = (.@price * 70) / 100;
	.@total_value = .@sell_price * .@quantity;
	
	// Executar transação
	delitem .@item_id, .@quantity;
	Zeny += .@total_value;
	
	// Atualizar estoque e demanda
	$economy_stock[.@idx] += .@quantity;
	$economy_demand[.@idx] -= (.@quantity / 10);  // Diminuir demanda
	
	// Limitar demanda
	if ($economy_demand[.@idx] < 0) $economy_demand[.@idx] = 0;
	
	return 1;
}
```

---

## 📊 Parte 2: Loja Dinâmica

```javascript
//═══════════════════════════════════════════════════════════
// LOJA COM PREÇOS DINÂMICOS
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Dynamic Shop	4_M_MERCHANT	{
	
	mes "[Dynamic Shop]";
	mes "^FFD700╔════════════════════════════╗^000000";
	mes "^FFD700║   LOJA DINÂMICA            ║^000000";
	mes "^FFD700╚════════════════════════════╝^000000";
	mes " ";
	mes "Preços mudam baseado em";
	mes "oferta e demanda!";
	next;
	
L_Menu:
	mes "[Dynamic Shop]";
	mes "O que deseja fazer?";
	next;
	
	switch(select("Ver Preços:Comprar:Vender:Tendências:Sair")) {
		case 1: callsub(L_ViewPrices); break;
		case 2: callsub(L_Buy); break;
		case 3: callsub(L_Sell); break;
		case 4: callsub(L_Trends); break;
		case 5: close;
	}
	
	goto L_Menu;

L_ViewPrices:
	// ══════════════════════════════════════════════════════
	// MOSTRAR PREÇOS ATUAIS
	// ══════════════════════════════════════════════════════
	
	mes "[Dynamic Shop]";
	mes "^FFD700Preços Atuais:^000000";
	mes " ";
	
	for (.@i = 0; .@i < $economy_total_items; .@i++) {
		.@item_id = $economy_items[.@i];
		.@price = $economy_current_price[.@i];
		.@stock = $economy_stock[.@i];
		
		.@name$ = getitemname(.@item_id);
		
		// Indicador de estoque
		.@stock_indicator$ = "";
		if (.@stock < 20) .@stock_indicator$ = " ^FF0000[BAIXO]^000000";
		else if (.@stock > 80) .@stock_indicator$ = " ^00FF00[ALTO]^000000";
		
		mes ((.@i + 1) + ". ^FFD700" + .@name$ + "^000000");
		mes "   Preço: " + .@price + "z" + .@stock_indicator$;
		mes "   Estoque: " + .@stock;
	}
	
	next;
	return;

L_Buy:
	// ══════════════════════════════════════════════════════
	// COMPRAR ITEM
	// ══════════════════════════════════════════════════════
	
	mes "[Dynamic Shop]";
	mes "Escolha o item:";
	next;
	
	// Construir menu
	.@menu$ = "";
	for (.@i = 0; .@i < $economy_total_items; .@i++) {
		.@item_id = $economy_items[.@i];
		.@price = $economy_current_price[.@i];
		.@name$ = getitemname(.@item_id);
		
		.@menu$ += .@name$ + " (" + .@price + "z)";
		if (.@i < $economy_total_items - 1) .@menu$ += ":";
	}
	.@menu$ += ":Cancelar";
	
	.@choice = select(.@menu$) - 1;
	
	if (.@choice >= $economy_total_items) {
		return;
	}
	
	.@item_id = $economy_items[.@choice];
	.@price = $economy_current_price[.@choice];
	
	mes "[Dynamic Shop]";
	mes "Quantidade? (1-99)";
	next;
	
	input .@quantity, 1, 99;
	
	// Validar e executar compra
	if (!callfunc("BuyFromEconomy", .@item_id, .@quantity)) {
		mes "[Dynamic Shop]";
		mes "^FF0000Compra falhou!^000000";
		mes " ";
		mes "Verifique:";
		mes "• Zeny suficiente?";
		mes "• Estoque disponível?";
		next;
		return;
	}
	
	mes "[Dynamic Shop]";
	mes "^00FF00Compra realizada!^000000";
	mes " ";
	mes "Item: " + getitemname(.@item_id);
	mes "Quantidade: " + .@quantity;
	mes "Total: " + (.@price * .@quantity) + "z";
	
	next;
	return;

L_Sell:
	// ══════════════════════════════════════════════════════
	// VENDER ITEM
	// ══════════════════════════════════════════════════════
	
	mes "[Dynamic Shop]";
	mes "Vender qual item?";
	mes "^777777(Pagamos 70% do preço)^000000";
	next;
	
	// Menu similar ao L_Buy
	.@menu$ = "";
	for (.@i = 0; .@i < $economy_total_items; .@i++) {
		.@item_id = $economy_items[.@i];
		.@price = ($economy_current_price[.@i] * 70) / 100;
		.@name$ = getitemname(.@item_id);
		.@has = countitem(.@item_id);
		
		.@menu$ += .@name$ + " (" + .@price + "z) [" + .@has + "]";
		if (.@i < $economy_total_items - 1) .@menu$ += ":";
	}
	.@menu$ += ":Cancelar";
	
	.@choice = select(.@menu$) - 1;
	
	if (.@choice >= $economy_total_items) {
		return;
	}
	
	.@item_id = $economy_items[.@choice];
	.@sell_price = ($economy_current_price[.@choice] * 70) / 100;
	.@has = countitem(.@item_id);
	
	if (.@has == 0) {
		mes "[Dynamic Shop]";
		mes "^FF0000Você não tem este item!^000000";
		next;
		return;
	}
	
	mes "[Dynamic Shop]";
	mes "Quantidade? (1-" + .@has + ")";
	next;
	
	input .@quantity, 1, .@has;
	
	// Executar venda
	if (!callfunc("SellToEconomy", .@item_id, .@quantity)) {
		mes "[Dynamic Shop]";
		mes "^FF0000Venda falhou!^000000";
		next;
		return;
	}
	
	mes "[Dynamic Shop]";
	mes "^00FF00Venda realizada!^000000";
	mes " ";
	mes "Item: " + getitemname(.@item_id);
	mes "Quantidade: " + .@quantity;
	mes "Total recebido: " + (.@sell_price * .@quantity) + "z";
	
	next;
	return;

L_Trends:
	// ══════════════════════════════════════════════════════
	// MOSTRAR TENDÊNCIAS
	// ══════════════════════════════════════════════════════
	
	mes "[Dynamic Shop]";
	mes "^FFD700Análise de Mercado:^000000";
	mes " ";
	
	for (.@i = 0; .@i < $economy_total_items; .@i++) {
		.@item_id = $economy_items[.@i];
		.@stock = $economy_stock[.@i];
		.@demand = $economy_demand[.@i];
		
		.@name$ = getitemname(.@item_id);
		
		// Análise
		.@trend$ = "Estável";
		if (.@demand > 70) .@trend$ = "^00FF00Alta demanda^000000";
		else if (.@demand < 30) .@trend$ = "^FF0000Baixa demanda^000000";
		
		if (.@stock < 30) .@trend$ += " / ^FF0000Escasso^000000";
		else if (.@stock > 80) .@trend$ += " / ^00FF00Abundante^000000";
		
		mes "• ^FFD700" + .@name$ + "^000000";
		mes "  " + .@trend$;
	}
	
	mes " ";
	mes "^777777Dica: Compre quando abundante,^000000";
	mes "^777777venda quando escasso!^000000";
	
	next;
	return;
}
```

---

## 🔢 Parte 3: Sistema de Banco

```javascript
//═══════════════════════════════════════════════════════════
// BANCO COM JUROS
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Banco	4_M_MANAGER	{
	
	mes "[Banco]";
	mes "^FFD700╔════════════════════════════╗^000000";
	mes "^FFD700║   BANCO RAGNAROK           ║^000000";
	mes "^FFD700╚════════════════════════════╝^000000";
	mes " ";
	mes "Guarde seu Zeny com segurança";
	mes "e ganhe juros!";
	next;
	
L_Menu:
	mes "[Banco]";
	mes "Saldo: ^FFD700" + #bank_balance + "z^000000";
	mes " ";
	mes "Taxa de juros: ^00FF00" + ($economy_interest_rate / 100) + "." + ($economy_interest_rate % 100) + "%^000000 ao dia";
	next;
	
	switch(select("Depositar:Sacar:Investir:Ver Investimentos:Sair")) {
		case 1: callsub(L_Deposit); break;
		case 2: callsub(L_Withdraw); break;
		case 3: callsub(L_Invest); break;
		case 4: callsub(L_ViewInvestments); break;
		case 5: close;
	}
	
	goto L_Menu;

L_Deposit:
	// ══════════════════════════════════════════════════════
	// DEPOSITAR
	// ══════════════════════════════════════════════════════
	
	mes "[Banco]";
	mes "Quanto deseja depositar?";
	mes " ";
	mes "Você tem: ^FFD700" + Zeny + "z^000000";
	next;
	
	input .@amount;
	
	// Validar
	if (.@amount <= 0) {
		mes "[Banco]";
		mes "^FF0000Valor inválido!^000000";
		next;
		return;
	}
	
	if (Zeny < .@amount) {
		mes "[Banco]";
		mes "^FF0000Zeny insuficiente!^000000";
		next;
		return;
	}
	
	// Executar
	Zeny -= .@amount;
	#bank_balance += .@amount;
	#bank_last_update = gettimetick(2);
	
	mes "[Banco]";
	mes "^00FF00Depósito realizado!^000000";
	mes " ";
	mes "Valor: " + .@amount + "z";
	mes "Novo saldo: ^FFD700" + #bank_balance + "z^000000";
	
	next;
	return;

L_Withdraw:
	// ══════════════════════════════════════════════════════
	// SACAR (COM JUROS)
	// ══════════════════════════════════════════════════════
	
	// Calcular juros acumulados
	callsub(L_CalculateInterest);
	
	mes "[Banco]";
	mes "Quanto deseja sacar?";
	mes " ";
	mes "Saldo: ^FFD700" + #bank_balance + "z^000000";
	next;
	
	input .@amount;
	
	// Validar
	if (.@amount <= 0) {
		mes "[Banco]";
		mes "^FF0000Valor inválido!^000000";
		next;
		return;
	}
	
	if (#bank_balance < .@amount) {
		mes "[Banco]";
		mes "^FF0000Saldo insuficiente!^000000";
		next;
		return;
	}
	
	// Executar
	#bank_balance -= .@amount;
	Zeny += .@amount;
	
	mes "[Banco]";
	mes "^00FF00Saque realizado!^000000";
	mes " ";
	mes "Valor: " + .@amount + "z";
	mes "Novo saldo: ^FFD700" + #bank_balance + "z^000000";
	
	next;
	return;

L_CalculateInterest:
	// ══════════════════════════════════════════════════════
	// CALCULAR JUROS
	// ══════════════════════════════════════════════════════
	
	if (#bank_balance == 0) return;
	if (#bank_last_update == 0) {
		#bank_last_update = gettimetick(2);
		return;
	}
	
	.@now = gettimetick(2);
	.@elapsed = .@now - #bank_last_update;
	.@days = .@elapsed / 86400;  // Segundos → dias
	
	if (.@days < 1) return;  // Menos de 1 dia
	
	// Calcular juros compostos
	// Valor_final = Valor_inicial * (1 + taxa)^dias
	.@interest_rate = $economy_interest_rate;  // Ex: 100 = 1.00%
	
	.@multiplier = 10000;  // Base para cálculo
	
	for (.@i = 0; .@i < .@days; .@i++) {
		.@multiplier = (.@multiplier * (10000 + .@interest_rate)) / 10000;
	}
	
	.@new_balance = (#bank_balance * .@multiplier) / 10000;
	.@interest_earned = .@new_balance - #bank_balance;
	
	if (.@interest_earned > 0) {
		#bank_balance = .@new_balance;
		#bank_last_update = .@now;
		
		dispbottom "Você ganhou " + .@interest_earned + "z de juros!";
	}
	
	return;

L_Invest:
	// ══════════════════════════════════════════════════════
	// INVESTIR EM AÇÕES
	// ══════════════════════════════════════════════════════
	
	mes "[Banco - Investimentos]";
	mes "^FFD700Mercado de Ações:^000000";
	mes " ";
	
	for (.@i = 0; .@i < $total_stocks; .@i++) {
		.@name$ = $stock_names$[.@i];
		.@price = $stock_price[.@i];
		
		mes ((.@i + 1) + ". " + .@name$);
		mes "   Preço: " + .@price + "z/ação";
	}
	
	mes " ";
	mes "Escolha uma ação:";
	next;
	
	.@choice = select($stock_names$[0] + ":" + $stock_names$[1] + ":" + $stock_names$[2] + ":Cancelar") - 1;
	
	if (.@choice >= $total_stocks) return;
	
	.@stock_price = $stock_price[.@choice];
	
	mes "[Banco - Investimentos]";
	mes "Quantas ações comprar?";
	mes " ";
	mes "Preço: " + .@stock_price + "z/ação";
	mes "Seu Zeny: " + Zeny + "z";
	next;
	
	input .@quantity, 1, 100;
	
	.@total_cost = .@stock_price * .@quantity;
	
	// Validar
	if (Zeny < .@total_cost) {
		mes "[Banco - Investimentos]";
		mes "^FF0000Zeny insuficiente!^000000";
		next;
		return;
	}
	
	// Executar
	Zeny -= .@total_cost;
	
	// Guardar investimento (simplificado)
	#stock_owned[.@choice] += .@quantity;
	#stock_buy_price[.@choice] = .@stock_price;
	
	mes "[Banco - Investimentos]";
	mes "^00FF00Investimento realizado!^000000";
	mes " ";
	mes "Ação: " + $stock_names$[.@choice];
	mes "Quantidade: " + .@quantity;
	mes "Total: " + .@total_cost + "z";
	
	next;
	return;

L_ViewInvestments:
	// ══════════════════════════════════════════════════════
	// VER INVESTIMENTOS
	// ══════════════════════════════════════════════════════
	
	mes "[Banco - Investimentos]";
	mes "^FFD700Seus Investimentos:^000000";
	mes " ";
	
	.@total_value = 0;
	.@has_investments = 0;
	
	for (.@i = 0; .@i < $total_stocks; .@i++) {
		if (#stock_owned[.@i] > 0) {
			.@has_investments = 1;
			
			.@name$ = $stock_names$[.@i];
			.@quantity = #stock_owned[.@i];
			.@buy_price = #stock_buy_price[.@i];
			.@current_price = $stock_price[.@i];
			
			.@value = .@current_price * .@quantity;
			.@profit = (.@current_price - .@buy_price) * .@quantity;
			
			.@total_value += .@value;
			
			mes "• ^FFD700" + .@name$ + "^000000";
			mes "  Quantidade: " + .@quantity;
			mes "  Preço compra: " + .@buy_price + "z";
			mes "  Preço atual: " + .@current_price + "z";
			mes "  Valor total: " + .@value + "z";
			
			if (.@profit > 0) {
				mes "  Lucro: ^00FF00+" + .@profit + "z^000000";
			}
			else if (.@profit < 0) {
				mes "  Prejuízo: ^FF0000" + .@profit + "z^000000";
			}
			
			mes " ";
		}
	}
	
	if (!.@has_investments) {
		mes "Você não tem investimentos.";
	}
	else {
		mes "^FFD700Valor total: " + .@total_value + "z^000000";
	}
	
	next;
	return;
}
```

---

## 📚 Resumo Final

### O Que Foi Implementado

✅ **Economy Core**
- Sistema central de economia
- Preços dinâmicos (oferta/demanda)
- Eventos econômicos aleatórios
- Mercado de ações
- Atualização automática

✅ **Loja Dinâmica**
- Compra/venda de itens
- Preços variam em tempo real
- Análise de tendências
- Indicadores de estoque

✅ **Banco**
- Depósito/saque
- Juros compostos
- Investimentos em ações
- Portfolio tracking

### Conceitos Aplicados

- ✅ Funções (locais e globais)
- ✅ Arrays (dados de economia)
- ✅ Loops (atualização de preços)
- ✅ Matemática (juros compostos, multiplicadores)
- ✅ Tempo (gettimetick, cooldowns)
- ✅ Probabilidade (eventos aleatórios)
- ✅ Validação (transações seguras)
- ✅ Strings (formatação)
- ✅ Patterns (Factory, Singleton)
- ✅ Error handling (transações atômicas)

### Possíveis Extensões

```
1. Sistema de Leilão
   └─ Players leiloam itens entre si

2. Empréstimos
   └─ Banco empresta com juros

3. Seguros
   └─ Proteger contra perda de itens

4. Impostos
   └─ Taxa sobre transações

5. Mercado Negro
   └─ Preços diferentes, itens raros

6. Guilds Econômicas
   └─ Controle de mercado

7. Estatísticas Avançadas
   └─ Gráficos de preços históricos

8. NPCs Comerciantes
   └─ IA básica para negociar
```

---

## 🎉 PARABÉNS!

Você completou o **Módulo 4: Funções**!

Você agora domina:
- ✅ Funções avançadas
- ✅ Sistemas temporais
- ✅ Probabilidade e RNG
- ✅ Manipulação de strings e arrays
- ✅ Matemática e cálculos
- ✅ Validação e sanitização
- ✅ Tratamento de erros
- ✅ Debug e testes
- ✅ Performance e otimização
- ✅ Design patterns
- ✅ Refatoração
- ✅ Projetos complexos

**Você está pronto para criar sistemas profissionais!** 🚀

---

**[→ Próximo Módulo: Módulo 5 - Itens e Inventário](../modulo-05-itens/README.md)**

[← Aula Anterior](aula-19-refactoring.md) | [Voltar ao Módulo](README.md)

