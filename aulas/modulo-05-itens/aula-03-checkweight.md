# Aula 03: checkweight e Gerenciamento de Peso

## 🎯 Objetivo da Aula

Dominar completamente o sistema de peso do rAthena, entendendo como prevenir problemas de sobrecarga, implementar validações robustas e criar sistemas inteligentes de gerenciamento de inventário.

**Duração estimada:** 2h  
**Nível:** Intermediário  
**Pré-requisito:** Aula 02 (getitem/delitem Avançado)

---

## 📖 O Que É o Sistema de Peso?

### Analogia do Mundo Real

```
MOCHILA FÍSICA:

Você tem:
├─ CAPACIDADE MÁXIMA: 30 kg
├─ PESO ATUAL: 15 kg
└─ ESPAÇO LIVRE: 15 kg

Se tentar carregar 20 kg:
└─ NÃO CABE! (15 + 20 = 35 kg > 30 kg máximo)

RAGNAROK = Mesma lógica!
├─ MaxWeight = Capacidade máxima
├─ Weight = Peso atual
└─ Se ultrapassar = SOBRECARGA! (não pode atacar/usar skills)
```

---

## 📊 Variáveis Built-in de Peso

```javascript
//═══════════════════════════════════════════════════════════
// VARIÁVEIS GLOBAIS DO SISTEMA
//═══════════════════════════════════════════════════════════

Weight      // Peso atual do player (em unidades de peso)
MaxWeight   // Peso máximo que o player pode carregar

/*
VISUALIZAÇÃO:

┌────────────────────────────────────────┐
│ SISTEMA DE PESO                        │
├────────────────────────────────────────┤
│                                        │
│ Weight: 1500                           │
│ MaxWeight: 3000                        │
│                                        │
│ [████████████████░░░░░░░░░░] 50%       │
│                                        │
│ Espaço livre: 1500                     │
│                                        │
└────────────────────────────────────────┘
*/

//═══════════════════════════════════════════════════════════
// EXEMPLO: Exibir peso atual
//═══════════════════════════════════════════════════════════

mes "Seu peso:";
mes "Atual: " + Weight;
mes "Máximo: " + MaxWeight;

// Calcular percentual
.@percent = (Weight * 100) / MaxWeight;
mes "Capacidade: " + .@percent + "%";

/*
SAÍDA:
┌──────────────────────┐
│ Seu peso:            │
│ Atual: 1500          │
│ Máximo: 3000         │
│ Capacidade: 50%      │
└──────────────────────┘
*/

//═══════════════════════════════════════════════════════════
// EXEMPLO: Calcular espaço livre
//═══════════════════════════════════════════════════════════

.@espaco_livre = MaxWeight - Weight;

mes "Espaço disponível:";
mes .@espaco_livre + " unidades";

// Pode carregar quantas Red Potions?
.@peso_red_potion = getiteminfo(501, 6);  // 70
.@max_potions = .@espaco_livre / .@peso_red_potion;

mes " ";
mes "Você pode carregar:";
mes .@max_potions + " Red Potions";
```

---

## 🎮 Estados de Peso

### Visualização dos Estados

```
ESTADOS DE PESO DO PLAYER:
═══════════════════════════════════════════════════════

┌─────────────────────────────────────────────────────┐
│ 0% ────────────────────────────── 50%              │
│ ████████████████████████░░░░░░░░░░░░░░░░░░░░░░░░░  │
│ NORMAL                                              │
│ ├─ Regeneração: 100%                                │
│ ├─ Movimento: Normal                                │
│ └─ Ataques/Skills: Normal                           │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│ 50% ──────────────────────────────── 90%           │
│ ██████████████████████████████████████████░░░░░░░  │
│ PESADO                                              │
│ ├─ Regeneração: REDUZIDA                            │
│ ├─ Movimento: Mais lento                            │
│ └─ Ataques/Skills: Normal                           │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│ 90% ─────────────────────────────── 100%           │
│ █████████████████████████████████████████████████  │
│ SOBRECARGA! ⚠                                       │
│ ├─ Regeneração: NENHUMA                             │
│ ├─ Movimento: MUITO lento                           │
│ └─ Ataques/Skills: BLOQUEADOS! ❌                   │
└─────────────────────────────────────────────────────┘
```

### Implementação dos Estados

```javascript
//═══════════════════════════════════════════════════════════
// FUNÇÃO: Verificar estado de peso
//═══════════════════════════════════════════════════════════

function	script	F_CheckWeightState	{
	// Calcular percentual
	.@percent = (Weight * 100) / MaxWeight;
	
	// ═══════════════════════════════════════════════════
	// ESTADO 1: NORMAL (0-50%)
	// ═══════════════════════════════════════════════════
	
	if (.@percent <= 50) {
		mes "^00FF00● NORMAL^000000";
		mes " ";
		mes "Peso: " + .@percent + "%";
		mes " ";
		mes "✓ Regeneração: 100%";
		mes "✓ Movimento: Normal";
		mes "✓ Combate: Normal";
		return 0;  // Normal
	}
	
	// ═══════════════════════════════════════════════════
	// ESTADO 2: PESADO (50-90%)
	// ═══════════════════════════════════════════════════
	
	if (.@percent < 90) {
		mes "^FFD700● PESADO^000000";
		mes " ";
		mes "Peso: " + .@percent + "%";
		mes " ";
		mes "⚠ Regeneração: REDUZIDA";
		mes "⚠ Movimento: Mais lento";
		mes "✓ Combate: Normal";
		mes " ";
		mes "^777777Dica: Guarde itens no armazém!^000000";
		return 1;  // Pesado
	}
	
	// ═══════════════════════════════════════════════════
	// ESTADO 3: SOBRECARGA (90-100%)
	// ═══════════════════════════════════════════════════
	
	mes "^FF0000● SOBRECARGA!^000000";
	mes " ";
	mes "Peso: " + .@percent + "%";
	mes " ";
	mes "❌ Regeneração: NENHUMA";
	mes "❌ Movimento: MUITO lento";
	mes "❌ Combate: BLOQUEADO";
	mes " ";
	mes "^FF0000URGENTE: Remova itens agora!^000000";
	return 2;  // Sobrecarga
}

//═══════════════════════════════════════════════════════════
// USO:
//═══════════════════════════════════════════════════════════

.@state = callfunc("F_CheckWeightState");

if (.@state == 2) {
	mes " ";
	mes "Você está em SOBRECARGA!";
	mes "Não posso dar mais itens!";
	close;
}
```

---

## 🔍 checkweight - Validar ANTES de Dar Item

### Sintaxe

```javascript
//═══════════════════════════════════════════════════════════
// FORMA 1: Item único
//═══════════════════════════════════════════════════════════

checkweight(<item_id>, <quantidade>)

// RETORNA:
// 1 (true)  = Pode carregar
// 0 (false) = NÃO pode carregar (muito pesado)

//═══════════════════════════════════════════════════════════
// FORMA 2: Múltiplos itens
//═══════════════════════════════════════════════════════════

checkweight(<array_item_ids>, <array_quantidades>)
```

### Exemplos Progressivos

```javascript
//═══════════════════════════════════════════════════════════
// EXEMPLO 1: Verificar item único
//═══════════════════════════════════════════════════════════

mes "[NPC]";
mes "Vou te dar 100 Red Potions!";
next;

// VALIDAR PESO PRIMEIRO!
if (checkweight(501, 100)) {
	getitem 501, 100;
	mes "[NPC]";
	mes "Aqui estão!";
}
else {
	mes "[NPC]";
	mes "^FF0000Você não pode carregar!^000000";
	mes " ";
	
	// Mostrar informações
	.@peso_necessario = getiteminfo(501, 6) * 100;  // 70 * 100 = 7000
	.@espaco_livre = MaxWeight - Weight;
	
	mes "Peso necessário: " + .@peso_necessario;
	mes "Espaço livre: " + .@espaco_livre;
	mes "Falta: " + (.@peso_necessario - .@espaco_livre);
}

close;

//═══════════════════════════════════════════════════════════
// EXEMPLO 2: Verificar múltiplos itens
//═══════════════════════════════════════════════════════════

mes "[NPC]";
mes "Recompensa do evento:";
mes "• 50 Red Potions";
mes "• 30 Orange Potions";
mes "• 20 Yellow Potions";
next;

// Criar arrays
setarray .@items[0], 501, 502, 503;
setarray .@amounts[0], 50, 30, 20;

// VALIDAR TODOS DE UMA VEZ!
if (checkweight(.@items, .@amounts)) {
	// Dar todos os itens
	for (.@i = 0; .@i < 3; .@i++) {
		getitem .@items[.@i], .@amounts[.@i];
	}
	
	mes "[NPC]";
	mes "^00FF00Recompensa entregue!^000000";
}
else {
	mes "[NPC]";
	mes "^FF0000Peso insuficiente!^000000";
	mes " ";
	mes "Libere espaço no inventário.";
}

close;

//═══════════════════════════════════════════════════════════
// EXEMPLO 3: Calcular peso manualmente (quando necessário)
//═══════════════════════════════════════════════════════════

mes "[NPC]";
mes "Quantas Red Potions você quer?";
input .@quantidade, 1, 10000;

// Calcular peso total
.@peso_unitario = getiteminfo(501, 6);  // 70
.@peso_total = .@peso_unitario * .@quantidade;

mes "[NPC]";
mes "Você pediu: " + .@quantidade + " Red Potions";
mes "Peso total: " + .@peso_total;
next;

// Verificar espaço
.@espaco = MaxWeight - Weight;

if (.@peso_total > .@espaco) {
	mes "[NPC]";
	mes "^FF0000Muito pesado!^000000";
	mes " ";
	mes "Você tem espaço para: " + (.@espaco / .@peso_unitario);
	close;
}

// Usar checkweight também (dupla validação)
if (!checkweight(501, .@quantidade)) {
	mes "[NPC]";
	mes "^FF0000checkweight falhou!^000000";
	close;
}

// SEGURO! Pode dar o item
getitem 501, .@quantidade;
mes "[NPC]";
mes "Aqui estão suas " + .@quantidade + " Red Potions!";
close;
```

---

## 🛡️ Função Segura para Dar Itens

```javascript
//═══════════════════════════════════════════════════════════
// FUNÇÃO COMPLETA: Dar item com validação total
//═══════════════════════════════════════════════════════════

function	script	F_SafeGiveItem	{
	// getarg(0) = item_id
	// getarg(1) = quantidade
	// getarg(2) = [OPCIONAL] mostrar mensagens? (1/0)
	
	.@item_id = getarg(0);
	.@amount = getarg(1);
	.@show_msg = (getargcount() >= 3) ? getarg(2) : 1;
	
	// ═══════════════════════════════════════════════════
	// VALIDAÇÃO 1: Item existe?
	// ═══════════════════════════════════════════════════
	
	.@name$ = getitemname(.@item_id);
	
	if (.@name$ == "null" || .@name$ == "") {
		if (.@show_msg) {
			mes "^FF0000ERRO: Item inválido! (ID: " + .@item_id + ")^000000";
		}
		return 0;
	}
	
	// ═══════════════════════════════════════════════════
	// VALIDAÇÃO 2: Peso
	// ═══════════════════════════════════════════════════
	
	if (!checkweight(.@item_id, .@amount)) {
		if (.@show_msg) {
			mes "^FF0000Peso insuficiente!^000000";
			mes " ";
			
			// Calcular detalhes
			.@peso_unit = getiteminfo(.@item_id, 6);
			.@peso_total = .@peso_unit * .@amount;
			.@espaco = MaxWeight - Weight;
			
			mes "Item: " + .@name$;
			mes "Quantidade: " + .@amount;
			mes "Peso necessário: " + .@peso_total;
			mes "Espaço livre: " + .@espaco;
			mes "Falta: " + (.@peso_total - .@espaco);
			mes " ";
			mes "^777777Guarde itens no armazém!^000000";
		}
		return 0;
	}
	
	// ═══════════════════════════════════════════════════
	// VALIDAÇÃO 3: Espaço no inventário (100 slots)
	// ═══════════════════════════════════════════════════
	
	getinventorylist;
	
	// Se já tem o item, não ocupa novo slot
	.@has_item = (countitem(.@item_id) > 0);
	
	if (!.@has_item && @inventorylist_count >= 100) {
		if (.@show_msg) {
			mes "^FF0000Inventário cheio!^000000";
			mes " ";
			mes "Você tem 100/100 tipos de itens.";
			mes "Remova ou venda alguns itens.";
		}
		return 0;
	}
	
	// ═══════════════════════════════════════════════════
	// TUDO OK! Dar item
	// ═══════════════════════════════════════════════════
	
	getitem .@item_id, .@amount;
	
	if (.@show_msg) {
		mes "^00FF00✓ Item entregue!^000000";
		mes " ";
		mes "• " + .@name$ + " x" + .@amount;
	}
	
	return 1;  // Sucesso
}

//═══════════════════════════════════════════════════════════
// USAR A FUNÇÃO:
//═══════════════════════════════════════════════════════════

// Com mensagens
if (callfunc("F_SafeGiveItem", 501, 100, 1)) {
	mes "Obrigado!";
}

// Sem mensagens (retorno silencioso)
if (callfunc("F_SafeGiveItem", 501, 100, 0)) {
	// Sucesso
}
else {
	// Falhou (peso/espaço)
	mes "Não foi possível entregar o item.";
}
```

---

## 📊 Barra Visual de Peso

```javascript
//═══════════════════════════════════════════════════════════
// FUNÇÃO: Exibir barra visual de peso
//═══════════════════════════════════════════════════════════

function	script	F_ShowWeightBar	{
	// Calcular percentual
	.@percent = (Weight * 100) / MaxWeight;
	
	// ═══════════════════════════════════════════════════
	// CRIAR BARRA VISUAL (10 blocos)
	// ═══════════════════════════════════════════════════
	
	.@blocks = .@percent / 10;  // 0 a 10
	.@bar$ = "";
	
	for (.@i = 0; .@i < 10; .@i++) {
		if (.@i < .@blocks) {
			.@bar$ += "█";  // Bloco cheio
		}
		else {
			.@bar$ += "░";  // Bloco vazio
		}
	}
	
	// ═══════════════════════════════════════════════════
	// COR BASEADA NO PERCENTUAL
	// ═══════════════════════════════════════════════════
	
	.@color$ = "^00FF00";  // Verde (normal)
	
	if (.@percent >= 90) {
		.@color$ = "^FF0000";  // Vermelho (sobrecarga)
	}
	else if (.@percent >= 50) {
		.@color$ = "^FFD700";  // Amarelo (pesado)
	}
	
	// ═══════════════════════════════════════════════════
	// EXIBIR
	// ═══════════════════════════════════════════════════
	
	mes "┌────────────────────────────────┐";
	mes "│ ^FFD700PESO^000000                        │";
	mes "├────────────────────────────────┤";
	mes "│ " + Weight + " / " + MaxWeight + "                 │";
	mes "│ [" + .@bar$ + "] " + .@color$ + .@percent + "%^000000    │";
	mes "└────────────────────────────────┘";
	
	return .@percent;
}

//═══════════════════════════════════════════════════════════
// USO:
//═══════════════════════════════════════════════════════════

mes "[Status]";
callfunc("F_ShowWeightBar");
next;

/*
SAÍDA VISUAL:

┌────────────────────────────────┐
│ PESO                           │
├────────────────────────────────┤
│ 1500 / 3000                    │
│ [█████░░░░░] 50%               │
└────────────────────────────────┘
*/
```

---

## 🎓 Projeto Completo: Sistema de Gerenciamento de Peso

```javascript
//═══════════════════════════════════════════════════════════
// PROJETO: WEIGHT MANAGER
// Sistema completo de gerenciamento de peso
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Gerente de Peso	4_M_MANAGER	{
	
	mes "[Gerente de Peso]";
	mes "^FFD700╔══════════════════════════╗^000000";
	mes "^FFD700║  WEIGHT MANAGER          ║^000000";
	mes "^FFD700╚══════════════════════════╝^000000";
	mes " ";
	mes "Ajudo você a gerenciar";
	mes "o peso do seu inventário!";
	next;
	
	while(1) {
		mes "[Gerente]";
		mes "O que precisa?";
		
		switch(select("Status de Peso:Calcular Item:Itens Pesados:Simular Recebimento:Alertas:Sair")) {
		case 1:
			callsub(S_WeightStatus);
			break;
		case 2:
			callsub(S_CalculateItem);
			break;
		case 3:
			callsub(S_HeavyItems);
			break;
		case 4:
			callsub(S_SimulateReceive);
			break;
		case 5:
			callsub(S_Alerts);
			break;
		case 6:
			mes "[Gerente]";
			mes "Até logo!";
			close;
		}
	}
	end;

//═══════════════════════════════════════════════════════════
// SUB: Status de Peso
//═══════════════════════════════════════════════════════════

S_WeightStatus:
	mes "[Status de Peso]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	// Barra visual
	callfunc("F_ShowWeightBar");
	
	mes " ";
	
	// Estado
	.@percent = (Weight * 100) / MaxWeight;
	
	if (.@percent < 50) {
		mes "^00FF00● NORMAL^000000";
		mes "Tudo certo!";
	}
	else if (.@percent < 90) {
		mes "^FFD700● PESADO^000000";
		mes "Considere guardar itens.";
	}
	else {
		mes "^FF0000● SOBRECARGA!^000000";
		mes "URGENTE: Remova itens!";
	}
	
	mes " ";
	mes "Espaço livre: ^00FF00" + (MaxWeight - Weight) + "^000000";
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Calcular Item
//═══════════════════════════════════════════════════════════

S_CalculateItem:
	mes "[Calcular Item]";
	mes "Digite o ID do item:";
	input .@item_id, 0, 65535;
	
	.@name$ = getitemname(.@item_id);
	
	if (.@name$ == "null" || .@name$ == "") {
		mes "[Gerente]";
		mes "^FF0000Item não encontrado!^000000";
		next;
		return;
	}
	
	mes "[Calcular]";
	mes "Item: ^00FF00" + .@name$ + "^000000";
	mes " ";
	mes "Quantidade:";
	input .@amount, 1, 30000;
	
	// Calcular peso
	.@peso_unit = getiteminfo(.@item_id, 6);
	.@peso_total = .@peso_unit * .@amount;
	.@espaco = MaxWeight - Weight;
	
	mes "[Resultado]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Item: " + .@name$;
	mes "Quantidade: " + .@amount;
	mes " ";
	mes "Peso unitário: " + .@peso_unit;
	mes "Peso total: ^FFD700" + .@peso_total + "^000000";
	mes " ";
	mes "Espaço livre: " + .@espaco;
	next;
	
	// Verificar se pode carregar
	if (.@peso_total <= .@espaco) {
		mes "[Resultado]";
		mes "^00FF00✓ PODE CARREGAR!^000000";
		mes " ";
		
		// Peso após receber
		.@new_weight = Weight + .@peso_total;
		.@new_percent = (.@new_weight * 100) / MaxWeight;
		
		mes "Peso após receber:";
		mes .@new_weight + " / " + MaxWeight;
		mes "(" + .@new_percent + "%)";
		
		// Verificar com checkweight
		if (checkweight(.@item_id, .@amount)) {
			mes " ";
			mes "^00FF00✓ checkweight: OK^000000";
		}
		else {
			mes " ";
			mes "^FFD700⚠ checkweight: FALHOU^000000";
			mes "(Você está muito próximo do limite)";
		}
	}
	else {
		mes "[Resultado]";
		mes "^FF0000✗ NÃO PODE CARREGAR!^000000";
		mes " ";
		mes "Falta: " + (.@peso_total - .@espaco);
		mes " ";
		
		// Calcular máximo que pode carregar
		.@max_amount = .@espaco / .@peso_unit;
		
		if (.@max_amount > 0) {
			mes "Você pode carregar no máximo:";
			mes "^FFD700" + .@max_amount + "^000000 " + .@name$;
		}
		else {
			mes "^FF0000Você não pode carregar NENHUM!^000000";
		}
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Itens Pesados
//═══════════════════════════════════════════════════════════

S_HeavyItems:
	mes "[Itens Pesados]";
	mes "Analisando inventário...";
	next;
	
	getinventorylist;
	
	if (@inventorylist_count == 0) {
		mes "[Gerente]";
		mes "Inventário vazio!";
		next;
		return;
	}
	
	// Criar lista de itens pesados (peso total > 300)
	cleararray .@heavy_items[0], 0, 100;
	cleararray .@heavy_weights[0], 0, 100;
	cleararray .@heavy_amounts[0], 0, 100;
	.@heavy_count = 0;
	
	for (.@i = 0; .@i < @inventorylist_count; .@i++) {
		.@item_id = @inventorylist_id[.@i];
		.@amount = @inventorylist_amount[.@i];
		.@peso_unit = getiteminfo(.@item_id, 6);
		.@peso_total = .@peso_unit * .@amount;
		
		if (.@peso_total >= 300) {
			.@heavy_items[.@heavy_count] = .@item_id;
			.@heavy_weights[.@heavy_count] = .@peso_total;
			.@heavy_amounts[.@heavy_count] = .@amount;
			.@heavy_count++;
		}
	}
	
	if (.@heavy_count == 0) {
		mes "[Gerente]";
		mes "^00FF00Nenhum item pesado encontrado!^000000";
		mes " ";
		mes "Seu inventário está otimizado!";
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
				
				.@temp = .@heavy_items[.@j];
				.@heavy_items[.@j] = .@heavy_items[.@j + 1];
				.@heavy_items[.@j + 1] = .@temp;
				
				.@temp = .@heavy_amounts[.@j];
				.@heavy_amounts[.@j] = .@heavy_amounts[.@j + 1];
				.@heavy_amounts[.@j + 1] = .@temp;
			}
		}
	}
	
	// Exibir top 10
	mes "[Top Itens Pesados]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	.@show = (.@heavy_count < 10) ? .@heavy_count : 10;
	
	for (.@i = 0; .@i < .@show; .@i++) {
		.@name$ = getitemname(.@heavy_items[.@i]);
		mes (.@i + 1) + ". ^FFD700" + .@name$ + "^000000";
		mes "   x" + .@heavy_amounts[.@i] + " = ^FF0000" + .@heavy_weights[.@i] + " peso^000000";
	}
	
	mes " ";
	mes "^777777Dica: Guarde no armazém!^000000";
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Simular Recebimento
//═══════════════════════════════════════════════════════════

S_SimulateReceive:
	mes "[Simular Recebimento]";
	mes "Vou simular o recebimento";
	mes "de múltiplos itens!";
	next;
	
	mes "[Simular]";
	mes "Exemplo: Recompensa de Quest";
	mes " ";
	mes "Você receberá:";
	mes "• 100 Red Potions";
	mes "• 50 Fly Wings";
	mes "• 10 Butterfly Wings";
	next;
	
	// Criar arrays
	setarray .@items[0], 501, 601, 602;
	setarray .@amounts[0], 100, 50, 10;
	
	// Calcular peso total
	.@peso_total = 0;
	
	for (.@i = 0; .@i < 3; .@i++) {
		.@peso_unit = getiteminfo(.@items[.@i], 6);
		.@peso_total += .@peso_unit * .@amounts[.@i];
	}
	
	mes "[Análise]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Peso total: ^FFD700" + .@peso_total + "^000000";
	mes "Espaço livre: " + (MaxWeight - Weight);
	next;
	
	// Verificar com checkweight
	if (checkweight(.@items, .@amounts)) {
		mes "[Análise]";
		mes "^00FF00✓ PODE RECEBER!^000000";
		mes " ";
		
		.@new_weight = Weight + .@peso_total;
		.@new_percent = (.@new_weight * 100) / MaxWeight;
		
		mes "Peso após receber:";
		mes .@new_weight + " / " + MaxWeight;
		mes "(" + .@new_percent + "%)";
		
		if (.@new_percent >= 90) {
			mes " ";
			mes "^FF0000ATENÇÃO: Você ficará em SOBRECARGA!^000000";
		}
		else if (.@new_percent >= 50) {
			mes " ";
			mes "^FFD700Você ficará PESADO.^000000";
		}
	}
	else {
		mes "[Análise]";
		mes "^FF0000✗ NÃO PODE RECEBER!^000000";
		mes " ";
		mes "Libere espaço no inventário!";
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Alertas
//═══════════════════════════════════════════════════════════

S_Alerts:
	mes "[Sistema de Alertas]";
	mes "Configure alertas automáticos";
	mes "quando atingir certo peso.";
	next;
	
	mes "[Alertas]";
	mes "Status: " + (#weight_alert ? "^00FF00ATIVO^000000" : "^FF0000DESATIVADO^000000");
	
	if (#weight_alert) {
		mes "Nível: " + #weight_alert_level + "%";
	}
	
	next;
	
	mes "[Alertas]";
	mes "O que fazer?";
	
	switch(select("Ativar:Desativar:Mudar Nível:Voltar")) {
	case 1:
		mes "[Alertas]";
		mes "Alertar quando atingir:";
		
		switch(select("50%:70%:90%")) {
		case 1: #weight_alert_level = 50; break;
		case 2: #weight_alert_level = 70; break;
		case 3: #weight_alert_level = 90; break;
		}
		
		#weight_alert = 1;
		
		mes "[Alertas]";
		mes "^00FF00Alerta ativado!^000000";
		mes "Nível: " + #weight_alert_level + "%";
		break;
		
	case 2:
		#weight_alert = 0;
		mes "[Alertas]";
		mes "Alerta desativado.";
		break;
		
	case 3:
		if (!#weight_alert) {
			mes "[Alertas]";
			mes "Alertas desativados!";
			break;
		}
		
		mes "[Alertas]";
		mes "Novo nível:";
		
		switch(select("50%:70%:90%")) {
		case 1: #weight_alert_level = 50; break;
		case 2: #weight_alert_level = 70; break;
		case 3: #weight_alert_level = 90; break;
		}
		
		mes "[Alertas]";
		mes "Nível alterado!";
		break;
		
	case 4:
		return;
	}
	
	next;
	return;
}

//═══════════════════════════════════════════════════════════
// SISTEMA DE ALERTA AUTOMÁTICO
//═══════════════════════════════════════════════════════════

-	script	WeightAlertSystem	-1,{
end;

OnPCLoadMapEvent:
	// Verificar se alerta está ativado
	if (!#weight_alert) end;
	
	// Calcular percentual
	.@percent = (Weight * 100) / MaxWeight;
	
	// Se atingiu o nível configurado
	if (.@percent >= #weight_alert_level) {
		dispbottom "⚠ ^FFD700Alerta de Peso: " + .@percent + "%^000000 (" + Weight + "/" + MaxWeight + ")";
	}
	
	end;
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **Weight e MaxWeight** - Variáveis do sistema de peso  
✅ **checkweight()** - Validar ANTES de dar itens  
✅ **3 estados** - Normal (0-50%), Pesado (50-90%), Sobrecarga (90-100%)  
✅ **getiteminfo(id, 6)** - Obter peso do item  
✅ **Barra visual** - Mostrar peso graficamente  
✅ **Função segura** - F_SafeGiveItem com todas as validações  
✅ **Sistema completo** - Weight Manager (~400 linhas)  

### Checklist de Maestria

- [ ] Entendo a diferença entre Weight e MaxWeight?
- [ ] SEMPRE uso checkweight antes de getitem?
- [ ] Sei os 3 estados e suas consequências?
- [ ] Calculo peso manualmente quando necessário?
- [ ] Implemento barras visuais para feedback?
- [ ] Valido peso E espaço no inventário?
- [ ] Implemento sistemas de alertas?

### Erros Comuns

```javascript
// ❌ ERRO 1: Não verificar peso
getitem 501, 1000;  // 70,000 weight! SOBRECARGA!

// ✅ CORRETO:
if (checkweight(501, 1000)) {
	getitem 501, 1000;
}

// ❌ ERRO 2: Confundir Weight com MaxWeight
if (Weight > 3000) {  // Hardcoded!
	// Wrong
}

// ✅ CORRETO:
if (Weight > MaxWeight * 0.9) {  // 90% dinâmico
	// Sobrecarga
}

// ❌ ERRO 3: Não considerar estado após receber
getitem 501, 100;
// Player pode ficar em sobrecarga!

// ✅ CORRETO:
.@peso_novo = Weight + (getiteminfo(501, 6) * 100);
.@percent = (.@peso_novo * 100) / MaxWeight;

if (.@percent >= 90) {
	mes "ATENÇÃO: Você ficará em sobrecarga!";
	// Confirmar?
}

if (checkweight(501, 100)) {
	getitem 501, 100;
}
```

---

**[→ Próxima Aula: getinventorylist](aula-04-getinventorylist.md)**

[← Aula Anterior](aula-02-getitem-delitem.md) | [Voltar ao Módulo](README.md)
