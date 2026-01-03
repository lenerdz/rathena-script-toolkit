# Aula 02: getitem e delitem Avançado

## 🎯 Objetivo da Aula

Dominar completamente as variações avançadas de `getitem` e `delitem`, incluindo criação de itens com refino, cartas e atributos específicos, além de implementar sistemas de validação robustos para transações 100% seguras.

**Duração estimada:** 2h30  
**Nível:** Intermediário  
**Pré-requisito:** Aula 01 (Fundamentos de Itens)

---

## 📖 getitem vs getitem2

### Analogia do Mundo Real

```
LOJA NORMAL:
"Me vê uma espada"
└─ Você recebe qualquer espada (básica)

LOJA CUSTOMIZADA:
"Me vê uma espada +7, com carta Poring no slot 1"
└─ Você recebe exatamente o que pediu!

getitem  = Loja Normal (item básico)
getitem2 = Loja Customizada (item customizado)
```

---

## 🔧 getitem2 - Itens Customizados

### Sintaxe Completa

```javascript
getitem2 <item_id>, <quantidade>, <identified>, <refine>, <attribute>,
         <card1>, <card2>, <card3>, <card4> {, <account_id>};
```

### Parâmetros Explicados

```javascript
//═══════════════════════════════════════════════════════════
// ESTRUTURA VISUAL DOS PARÂMETROS
//═══════════════════════════════════════════════════════════

/*
┌─────────────────────────────────────────────────────────────┐
│ getitem2 PARÂMETROS                                         │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ 1. <item_id>     → ID do item (ex: 1101 = Sword)          │
│ 2. <quantidade>  → Quantos itens dar (ex: 1)               │
│ 3. <identified>  → Item identificado?                      │
│                     └─ 0 = Não identificado                │
│                     └─ 1 = Identificado                    │
│ 4. <refine>      → Nível de refino                         │
│                     └─ 0 a 10 (+0 a +10)                   │
│ 5. <attribute>   → Estado do item                          │
│                     └─ 0 = Normal                          │
│                     └─ 1 = Quebrado/Danificado             │
│ 6. <card1>       → ID da carta no Slot 1 (0 = vazio)      │
│ 7. <card2>       → ID da carta no Slot 2 (0 = vazio)      │
│ 8. <card3>       → ID da carta no Slot 3 (0 = vazio)      │
│ 9. <card4>       → ID da carta no Slot 4 (0 = vazio)      │
│ 10. <account_id> → [OPCIONAL] Para quem dar                │
│                                                             │
└─────────────────────────────────────────────────────────────┘
*/
```

### Exemplos Progressivos

```javascript
//═══════════════════════════════════════════════════════════
// EXEMPLO 1: ITEM BÁSICO (equivalente a getitem)
//═══════════════════════════════════════════════════════════

getitem2 1101, 1, 1, 0, 0, 0, 0, 0, 0;

/*
RESULTADO:
┌──────────────────┐
│ Sword            │
│ ├─ Identificado  │
│ ├─ Refino: +0    │
│ ├─ Normal        │
│ └─ Sem cartas    │
└──────────────────┘
*/

//═══════════════════════════════════════════════════════════
// EXEMPLO 2: ARMA COM REFINO
//═══════════════════════════════════════════════════════════

getitem2 1101, 1, 1, 7, 0, 0, 0, 0, 0;

/*
RESULTADO:
┌──────────────────┐
│ Sword [0]        │
│ ├─ Identificado  │
│ ├─ Refino: +7 ✨ │
│ ├─ Normal        │
│ └─ Sem cartas    │
└──────────────────┘

IMPORTANTE: +7 aumenta o ATK da arma!
*/

//═══════════════════════════════════════════════════════════
// EXEMPLO 3: ARMA COM 1 CARTA
//═══════════════════════════════════════════════════════════

getitem2 1101, 1, 1, 5, 0, 4001, 0, 0, 0;

/*
RESULTADO:
┌──────────────────────┐
│ Sword [1]            │
│ ├─ Identificado      │
│ ├─ Refino: +5        │
│ ├─ Normal            │
│ └─ Slot 1: Poring 🃏 │
└──────────────────────┘

Poring Card (4001): LUK +2, FLEE +1
*/

//═══════════════════════════════════════════════════════════
// EXEMPLO 4: ARMADURA COM 4 CARTAS
//═══════════════════════════════════════════════════════════

getitem2 2311, 1, 1, 10, 0, 4003, 4003, 4003, 4003;

/*
RESULTADO:
┌────────────────────────┐
│ Muffler [4]            │
│ ├─ Identificado        │
│ ├─ Refino: +10 ✨✨    │
│ ├─ Normal              │
│ └─ Slots:              │
│     ├─ 1: Pupa Card 🃏 │
│     ├─ 2: Pupa Card 🃏 │
│     ├─ 3: Pupa Card 🃏 │
│     └─ 4: Pupa Card 🃏 │
└────────────────────────┘

Pupa Card (4003): HP +700
4 cartas = +2800 HP!
*/

//═══════════════════════════════════════════════════════════
// EXEMPLO 5: ITEM NÃO IDENTIFICADO (para quest)
//═══════════════════════════════════════════════════════════

getitem2 1201, 1, 0, 0, 0, 0, 0, 0, 0;

/*
RESULTADO:
┌──────────────────────┐
│ ??? (Unidentified)   │
│ ├─ NÃO identificado  │
│ └─ Precisa Magnifier │
└──────────────────────┘

Player precisa identificar para ver o que é!
*/

//═══════════════════════════════════════════════════════════
// EXEMPLO 6: ITEM QUEBRADO
//═══════════════════════════════════════════════════════════

getitem2 1101, 1, 1, 7, 1, 0, 0, 0, 0;

/*
RESULTADO:
┌──────────────────────┐
│ Sword [0]            │
│ ├─ Identificado      │
│ ├─ Refino: +7        │
│ ├─ QUEBRADO! 💔      │
│ └─ ATK reduzido 75%  │
└──────────────────────┘

attribute = 1 → Item quebrado (precisa reparar)
*/
```

---

## 🗑️ delitem2 - Remover Itens Específicos

### Por Que Usar delitem2?

```javascript
//═══════════════════════════════════════════════════════════
// PROBLEMA: delitem remove qualquer item
//═══════════════════════════════════════════════════════════

/*
Player tem no inventário:
├─ Sword +0
├─ Sword +5
└─ Sword +7 [Poring Card]

Se usar: delitem 1101, 1;
└─ Remove a PRIMEIRA Sword que encontrar!
   (Pode ser a +0, +5 ou +7!)
*/

//═══════════════════════════════════════════════════════════
// SOLUÇÃO: delitem2 remove item ESPECÍFICO
//═══════════════════════════════════════════════════════════

delitem2 1101, 1, 1, 7, 0, 4001, 0, 0, 0;
// Remove SOMENTE a Sword +7 com Poring Card!
```

### Sintaxe

```javascript
delitem2 <item_id>, <quantidade>, <identified>, <refine>, <attribute>,
         <card1>, <card2>, <card3>, <card4>;
```

### Exemplos Práticos

```javascript
//═══════════════════════════════════════════════════════════
// EXEMPLO 1: Remover arma +5 específica
//═══════════════════════════════════════════════════════════

if (countitem(1101) > 0) {
	// Remove SOMENTE Sword +5 identificada, sem cartas
	delitem2 1101, 1, 1, 5, 0, 0, 0, 0, 0;
	mes "Sword +5 removida!";
}

//═══════════════════════════════════════════════════════════
// EXEMPLO 2: Remover item quebrado
//═══════════════════════════════════════════════════════════

// Remove Sword quebrada
delitem2 1101, 1, 1, 0, 1, 0, 0, 0, 0;
mes "Item quebrado removido!";

//═══════════════════════════════════════════════════════════
// EXEMPLO 3: Quest que pede item +7 ou superior
//═══════════════════════════════════════════════════════════

mes "[Ferreiro]";
mes "Preciso de uma Sword +7 ou superior!";
next;

// Verificar se tem +7
.@has_plus7 = 0;

// Checar inventário (explicaremos getinventorylist na próxima aula)
getinventorylist;

for (.@i = 0; .@i < @inventorylist_count; .@i++) {
	if (@inventorylist_id[.@i] == 1101) {  // Sword
		if (@inventorylist_refine[.@i] >= 7) {
			.@has_plus7 = 1;
			.@refine_level = @inventorylist_refine[.@i];
			break;
		}
	}
}

if (!.@has_plus7) {
	mes "[Ferreiro]";
	mes "Você não tem uma Sword +7!";
	close;
}

mes "[Ferreiro]";
mes "Perfeito! Sword +" + .@refine_level + "!";
next;

// Remover a Sword refinada
delitem2 1101, 1, 1, .@refine_level, 0, 0, 0, 0, 0;

// Dar recompensa
getitem 501, 100;  // 100 Red Potions

mes "[Ferreiro]";
mes "Aqui está sua recompensa!";
close;
```

---

## 🛡️ Validações Essenciais

### 1. Validar Peso ANTES de Dar Item

```javascript
//═══════════════════════════════════════════════════════════
// PROBLEMA: Player com inventário cheio
//═══════════════════════════════════════════════════════════

/*
Player está assim:
┌────────────────────────┐
│ Peso: 2950 / 3000      │
│ ▓▓▓▓▓▓▓▓▓▓▓▓▓░ 98%     │
└────────────────────────┘

Se dar item pesado:
getitem 501, 100;  // 100 Red Potions (7000 weight!)
└─ Player fica overweight e não consegue se mover!
*/

//═══════════════════════════════════════════════════════════
// SOLUÇÃO: Verificar peso ANTES
//═══════════════════════════════════════════════════════════

function	script	F_SafeGiveItem	{
	// getarg(0) = item_id
	// getarg(1) = quantidade
	
	.@item_id = getarg(0);
	.@amount = getarg(1);
	
	// ═══════════════════════════════════════════════════
	// PASSO 1: Calcular peso total
	// ═══════════════════════════════════════════════════
	
	.@item_weight = getiteminfo(.@item_id, 6);  // Peso unitário
	.@total_weight = .@item_weight * .@amount;  // Peso total
	
	// ═══════════════════════════════════════════════════
	// PASSO 2: Verificar se cabe
	// ═══════════════════════════════════════════════════
	
	.@peso_atual = Weight;
	.@peso_maximo = MaxWeight;
	.@espaco_livre = .@peso_maximo - .@peso_atual;
	
	if (.@total_weight > .@espaco_livre) {
		mes "^FF0000Peso insuficiente!^000000";
		mes " ";
		mes "Item: " + getitemname(.@item_id);
		mes "Quantidade: " + .@amount;
		mes "Peso necessário: " + .@total_weight;
		mes "Espaço livre: " + .@espaco_livre;
		mes " ";
		mes "^777777Libere espaço no inventário!^000000";
		return 0;  // Falha
	}
	
	// ═══════════════════════════════════════════════════
	// PASSO 3: Dar item (seguro)
	// ═══════════════════════════════════════════════════
	
	getitem .@item_id, .@amount;
	
	return 1;  // Sucesso
}

//═══════════════════════════════════════════════════════════
// USO:
//═══════════════════════════════════════════════════════════

if (callfunc("F_SafeGiveItem", 501, 100)) {
	mes "Item entregue com sucesso!";
}
else {
	mes "Não foi possível entregar.";
}
```

### 2. Validar Espaço no Inventário

```javascript
//═══════════════════════════════════════════════════════════
// PROBLEMA: Inventário com 100/100 slots ocupados
//═══════════════════════════════════════════════════════════

/*
Limite do rAthena: 100 tipos diferentes de itens

Player tem:
├─ Red Potion
├─ Orange Potion
├─ Yellow Potion
├─ ... (97 tipos diferentes)
└─ Total: 100/100 tipos

Se tentar dar um item NOVO:
└─ ERRO! Não há slot livre!
*/

//═══════════════════════════════════════════════════════════
// SOLUÇÃO: Verificar slots ANTES
//═══════════════════════════════════════════════════════════

function	script	F_CheckInventorySpace	{
	getinventorylist;
	
	if (@inventorylist_count >= 100) {
		mes "^FF0000Inventário cheio!^000000";
		mes " ";
		mes "Você tem " + @inventorylist_count + "/100 tipos de itens.";
		mes "Remova ou venda alguns itens antes.";
		return 0;  // Falha
	}
	
	return 1;  // OK
}

//═══════════════════════════════════════════════════════════
// USO:
//═══════════════════════════════════════════════════════════

if (!callfunc("F_CheckInventorySpace")) {
	close;
}

getitem 501, 10;  // Seguro!
```

### 3. Validar ANTES de Remover Item

```javascript
//═══════════════════════════════════════════════════════════
// PROBLEMA: Tentar remover item que não existe
//═══════════════════════════════════════════════════════════

delitem 501, 10;  // ❌ CRASH se não tiver!

//═══════════════════════════════════════════════════════════
// SOLUÇÃO: SEMPRE verificar primeiro
//═══════════════════════════════════════════════════════════

function	script	F_SafeDelItem	{
	// getarg(0) = item_id
	// getarg(1) = quantidade
	
	.@item_id = getarg(0);
	.@amount = getarg(1);
	
	// ═══════════════════════════════════════════════════
	// VERIFICAR se possui quantidade suficiente
	// ═══════════════════════════════════════════════════
	
	.@count = countitem(.@item_id);
	
	if (.@count < .@amount) {
		mes "^FF0000Item insuficiente!^000000";
		mes " ";
		mes "Item: " + getitemname(.@item_id);
		mes "Necessário: " + .@amount;
		mes "Você tem: " + .@count;
		mes "Faltam: " + (.@amount - .@count);
		return 0;  // Falha
	}
	
	// ═══════════════════════════════════════════════════
	// REMOVER (seguro)
	// ═══════════════════════════════════════════════════
	
	delitem .@item_id, .@amount;
	
	return 1;  // Sucesso
}

//═══════════════════════════════════════════════════════════
// USO:
//═══════════════════════════════════════════════════════════

if (callfunc("F_SafeDelItem", 501, 10)) {
	mes "10 Red Potions removidas!";
}
else {
	mes "Você não tem Red Potions suficientes.";
}
```

---

## 💼 Sistema de Transação Completo

### Transação = Troca Segura (tudo ou nada)

```javascript
//═══════════════════════════════════════════════════════════
// CONCEITO: TRANSAÇÃO ATÔMICA
//═══════════════════════════════════════════════════════════

/*
ATÔMICA = Tudo acontece OU nada acontece!

Exemplo: Craft de espada

Player dá:          NPC dá:
├─ Iron x10      →  Sword +3
├─ Coal x5
└─ 5000z

SE FALHAR EM QUALQUER ETAPA:
└─ NADA acontece (rollback)

NUNCA pode acontecer:
❌ Player perde materials mas não recebe item
❌ Player recebe item mas não perde materials
*/

//═══════════════════════════════════════════════════════════
// IMPLEMENTAÇÃO: Sistema de Transação
//═══════════════════════════════════════════════════════════

function	script	F_ItemTransaction	{
	// ═══════════════════════════════════════════════════
	// FASE 1: VALIDAÇÃO COMPLETA (sem modificar nada!)
	// ═══════════════════════════════════════════════════
	
	// Arrays de entrada (o que player vai dar)
	// $@transaction_in_id[]     = IDs dos itens
	// $@transaction_in_amount[] = Quantidades
	// $@transaction_in_size     = Tamanho do array
	
	// Arrays de saída (o que player vai receber)
	// $@transaction_out_id[]     = IDs dos itens
	// $@transaction_out_amount[] = Quantidades
	// $@transaction_out_size     = Tamanho do array
	
	// Zeny
	// $@transaction_zeny_cost = Quanto de zeny gastar
	
	mes "^00FF00[VALIDAÇÃO]^000000";
	mes "Verificando requisitos...";
	
	// ───────────────────────────────────────────────────
	// 1.1 Verificar se tem os itens de entrada
	// ───────────────────────────────────────────────────
	
	for (.@i = 0; .@i < $@transaction_in_size; .@i++) {
		.@item_id = $@transaction_in_id[.@i];
		.@amount = $@transaction_in_amount[.@i];
		.@count = countitem(.@item_id);
		
		if (.@count < .@amount) {
			mes "^FF0000✗ Falta: " + getitemname(.@item_id) + "^000000";
			mes "  Necessário: " + .@amount;
			mes "  Você tem: " + .@count;
			return 0;  // FALHA
		}
		
		mes "^00FF00✓ " + getitemname(.@item_id) + " x" + .@amount + "^000000";
	}
	
	// ───────────────────────────────────────────────────
	// 1.2 Verificar Zeny
	// ───────────────────────────────────────────────────
	
	if (Zeny < $@transaction_zeny_cost) {
		mes "^FF0000✗ Zeny insuficiente!^000000";
		mes "  Necessário: " + $@transaction_zeny_cost + "z";
		mes "  Você tem: " + Zeny + "z";
		return 0;  // FALHA
	}
	
	if ($@transaction_zeny_cost > 0) {
		mes "^00FF00✓ Zeny: " + $@transaction_zeny_cost + "z^000000";
	}
	
	// ───────────────────────────────────────────────────
	// 1.3 Verificar peso dos itens de saída
	// ───────────────────────────────────────────────────
	
	.@total_weight = 0;
	
	for (.@i = 0; .@i < $@transaction_out_size; .@i++) {
		.@item_id = $@transaction_out_id[.@i];
		.@amount = $@transaction_out_amount[.@i];
		.@weight = getiteminfo(.@item_id, 6);
		.@total_weight += (.@weight * .@amount);
	}
	
	if ((Weight + .@total_weight) > MaxWeight) {
		mes "^FF0000✗ Peso insuficiente!^000000";
		mes "  Peso necessário: " + .@total_weight;
		mes "  Espaço livre: " + (MaxWeight - Weight);
		return 0;  // FALHA
	}
	
	mes "^00FF00✓ Peso OK^000000";
	
	// ───────────────────────────────────────────────────
	// 1.4 Verificar espaço no inventário
	// ───────────────────────────────────────────────────
	
	getinventorylist;
	
	if (@inventorylist_count >= 100) {
		mes "^FF0000✗ Inventário cheio!^000000";
		return 0;  // FALHA
	}
	
	mes "^00FF00✓ Espaço OK^000000";
	next;
	
	// ═══════════════════════════════════════════════════
	// FASE 2: EXECUÇÃO (tudo validado!)
	// ═══════════════════════════════════════════════════
	
	mes "^FFD700[EXECUTANDO]^000000";
	mes "Processando transação...";
	
	// ───────────────────────────────────────────────────
	// 2.1 Remover itens de entrada
	// ───────────────────────────────────────────────────
	
	for (.@i = 0; .@i < $@transaction_in_size; .@i++) {
		delitem $@transaction_in_id[.@i], $@transaction_in_amount[.@i];
	}
	
	// ───────────────────────────────────────────────────
	// 2.2 Remover Zeny
	// ───────────────────────────────────────────────────
	
	if ($@transaction_zeny_cost > 0) {
		Zeny -= $@transaction_zeny_cost;
	}
	
	// ───────────────────────────────────────────────────
	// 2.3 Dar itens de saída
	// ───────────────────────────────────────────────────
	
	for (.@i = 0; .@i < $@transaction_out_size; .@i++) {
		getitem $@transaction_out_id[.@i], $@transaction_out_amount[.@i];
	}
	
	mes "^00FF00✓ Transação completa!^000000";
	
	return 1;  // SUCESSO
}
```

### Usando o Sistema de Transação

```javascript
//═══════════════════════════════════════════════════════════
// EXEMPLO: Craft de Sword +5
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Ferreiro#craft	4_M_SMITH	{
	mes "[Ferreiro]";
	mes "Posso craftar uma ^FFD700Sword +5^000000!";
	mes " ";
	mes "^00FF00Materiais necessários:^000000";
	mes "• Iron x10";
	mes "• Coal x5";
	mes "• 5,000 Zeny";
	next;
	
	if (select("Craftar:Cancelar") == 2) {
		mes "[Ferreiro]";
		mes "Volte quando quiser!";
		close;
	}
	
	// ═══════════════════════════════════════════════════
	// CONFIGURAR TRANSAÇÃO
	// ═══════════════════════════════════════════════════
	
	// Itens de entrada (o que player vai dar)
	$@transaction_in_size = 2;
	$@transaction_in_id[0] = 998;   // Iron
	$@transaction_in_amount[0] = 10;
	$@transaction_in_id[1] = 1003;  // Coal
	$@transaction_in_amount[1] = 5;
	
	// Itens de saída (o que player vai receber)
	$@transaction_out_size = 0;  // Vamos usar getitem2 manual
	
	// Zeny
	$@transaction_zeny_cost = 5000;
	
	// ═══════════════════════════════════════════════════
	// EXECUTAR TRANSAÇÃO
	// ═══════════════════════════════════════════════════
	
	if (!callfunc("F_ItemTransaction")) {
		mes " ";
		mes "^FF0000Craft cancelado!^000000";
		close;
	}
	
	// ═══════════════════════════════════════════════════
	// DAR ITEM COM REFINO (getitem2)
	// ═══════════════════════════════════════════════════
	
	// Sword +5 identificada
	getitem2 1101, 1, 1, 5, 0, 0, 0, 0, 0;
	
	mes "[Ferreiro]";
	mes "^00FF00Craft bem-sucedido!^000000";
	mes " ";
	mes "Você recebeu:";
	mes "^FFD700Sword +5^000000";
	
	announce strcharinfo(0) + " craftou uma Sword +5!", bc_self;
	
	close;
}
```

---

## 🎓 Projeto Completo: Sistema de Encantamento

```javascript
//═══════════════════════════════════════════════════════════
// PROJETO: SISTEMA DE ENCANTAMENTO
// Adiciona cartas em equipamentos
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Encantador	4_M_SAGE_C	{
	mes "[Encantador]";
	mes "^FFD700╔══════════════════════════╗^000000";
	mes "^FFD700║  SISTEMA DE ENCANTAMENTO ║^000000";
	mes "^FFD700╚══════════════════════════╝^000000";
	mes " ";
	mes "Posso adicionar cartas";
	mes "em seus equipamentos!";
	next;
	
	mes "[Encantador]";
	mes "O que deseja fazer?";
	
	switch(select("Encantar Arma:Encantar Armadura:Como funciona?:Sair")) {
	case 1:
		callsub(S_EnchantWeapon);
		break;
	case 2:
		callsub(S_EnchantArmor);
		break;
	case 3:
		callsub(S_HowItWorks);
		break;
	case 4:
		mes "[Encantador]";
		mes "Até logo!";
		close;
	}
	end;

//═══════════════════════════════════════════════════════════
// SUB: Encantar Arma
//═══════════════════════════════════════════════════════════

S_EnchantWeapon:
	mes "[Encantador - Arma]";
	mes "^00FF00Receita:^000000";
	mes "• Sword +5 (sem cartas)";
	mes "• Poring Card x1";
	mes "• 10,000 Zeny";
	mes " ";
	mes "^FFD700Resultado:^000000";
	mes "• Sword +5 [Poring Card]";
	next;
	
	if (select("Encantar:Cancelar") == 2) {
		return;
	}
	
	// ═══════════════════════════════════════════════════
	// VALIDAR: Player tem Sword +5 sem cartas?
	// ═══════════════════════════════════════════════════
	
	.@has_sword = 0;
	getinventorylist;
	
	for (.@i = 0; .@i < @inventorylist_count; .@i++) {
		// Verificar se é Sword (1101)
		if (@inventorylist_id[.@i] == 1101) {
			// Verificar refino +5
			if (@inventorylist_refine[.@i] == 5) {
				// Verificar se não tem cartas
				if (@inventorylist_card1[.@i] == 0) {
					.@has_sword = 1;
					break;
				}
			}
		}
	}
	
	if (!.@has_sword) {
		mes "[Encantador]";
		mes "^FF0000Você não tem uma Sword +5 sem cartas!^000000";
		close;
	}
	
	// ═══════════════════════════════════════════════════
	// VALIDAR: Tem Poring Card?
	// ═══════════════════════════════════════════════════
	
	if (countitem(4001) < 1) {
		mes "[Encantador]";
		mes "^FF0000Você não tem Poring Card!^000000";
		close;
	}
	
	// ═══════════════════════════════════════════════════
	// VALIDAR: Tem Zeny?
	// ═══════════════════════════════════════════════════
	
	if (Zeny < 10000) {
		mes "[Encantador]";
		mes "^FF0000Você precisa de 10,000 Zeny!^000000";
		close;
	}
	
	// ═══════════════════════════════════════════════════
	// TRANSAÇÃO
	// ═══════════════════════════════════════════════════
	
	mes "[Encantador]";
	mes "^FFD700Encantando...^000000";
	
	// Remover Sword +5 sem cartas
	delitem2 1101, 1, 1, 5, 0, 0, 0, 0, 0;
	
	// Remover Poring Card
	delitem 4001, 1;
	
	// Remover Zeny
	Zeny -= 10000;
	
	// Dar Sword +5 COM Poring Card no slot 1
	getitem2 1101, 1, 1, 5, 0, 4001, 0, 0, 0;
	
	mes "^00FF00Encantamento bem-sucedido!^000000";
	mes " ";
	mes "Você recebeu:";
	mes "^FFD700Sword +5 [Poring Card]^000000";
	
	specialeffect2 EF_REPAIRWEAPON;
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Encantar Armadura
//═══════════════════════════════════════════════════════════

S_EnchantArmor:
	mes "[Encantador - Armadura]";
	mes "^00FF00Receita:^000000";
	mes "• Muffler +7 (sem cartas)";
	mes "• Pupa Card x4";
	mes "• 50,000 Zeny";
	mes " ";
	mes "^FFD700Resultado:^000000";
	mes "• Muffler +7 [4x Pupa Card]";
	mes "  (HP +2800)";
	next;
	
	if (select("Encantar:Cancelar") == 2) {
		return;
	}
	
	// Validar Muffler +7
	.@has_muffler = 0;
	getinventorylist;
	
	for (.@i = 0; .@i < @inventorylist_count; .@i++) {
		if (@inventorylist_id[.@i] == 2311) {  // Muffler
			if (@inventorylist_refine[.@i] == 7) {
				if (@inventorylist_card1[.@i] == 0) {
					.@has_muffler = 1;
					break;
				}
			}
		}
	}
	
	if (!.@has_muffler) {
		mes "[Encantador]";
		mes "^FF0000Você não tem Muffler +7 sem cartas!^000000";
		close;
	}
	
	// Validar Pupa Cards
	if (countitem(4003) < 4) {
		mes "[Encantador]";
		mes "^FF0000Você precisa de 4 Pupa Cards!^000000";
		mes "Você tem: " + countitem(4003);
		close;
	}
	
	// Validar Zeny
	if (Zeny < 50000) {
		mes "[Encantador]";
		mes "^FF0000Você precisa de 50,000 Zeny!^000000";
		close;
	}
	
	// TRANSAÇÃO
	mes "[Encantador]";
	mes "^FFD700Encantando com 4 cartas...^000000";
	
	delitem2 2311, 1, 1, 7, 0, 0, 0, 0, 0;
	delitem 4003, 4;
	Zeny -= 50000;
	
	// Dar Muffler +7 com 4x Pupa Card
	getitem2 2311, 1, 1, 7, 0, 4003, 4003, 4003, 4003;
	
	mes "^00FF00Encantamento PERFEITO!^000000";
	mes " ";
	mes "^FFD700Muffler +7 [4x Pupa]^000000";
	mes "^00FF00HP +2800!^000000";
	
	specialeffect2 EF_BLESSING;
	announce strcharinfo(0) + " encantou um Muffler +7 com 4 Pupa Cards!", bc_blue;
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Como Funciona?
//═══════════════════════════════════════════════════════════

S_HowItWorks:
	mes "[Encantador]";
	mes "^00FF00Como funciona o encantamento?^000000";
	mes " ";
	mes "Você precisa trazer:";
	mes "1. O equipamento (com refino específico)";
	mes "2. As cartas que deseja adicionar";
	mes "3. Zeny para o serviço";
	next;
	
	mes "[Encantador]";
	mes "^FFD700IMPORTANTE:^000000";
	mes " ";
	mes "• O equipamento ^FF0000NÃO pode^000000 ter cartas";
	mes "• O refino é ^00FF00mantido^000000";
	mes "• As cartas são ^00FF00permanentes^000000";
	next;
	
	mes "[Encantador]";
	mes "^00FF00Exemplo:^000000";
	mes " ";
	mes "Sword +5 (sem cartas)";
	mes "+ Poring Card";
	mes "+ 10,000z";
	mes " ";
	mes "= Sword +5 [Poring Card]";
	mes "  (LUK +2, FLEE +1)";
	next;
	
	return;
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **getitem2** - Criar itens com refino, cartas e atributos específicos  
✅ **delitem2** - Remover itens específicos (não qualquer um)  
✅ **Validação de peso** - Verificar antes de dar itens  
✅ **Validação de espaço** - 100 slots máximo  
✅ **Validação de quantidade** - SEMPRE antes de delitem  
✅ **Transações atômicas** - Tudo ou nada (segurança)  
✅ **Sistema de encantamento** - Adicionar cartas em equipamentos  

### Checklist de Maestria

- [ ] Entendo todos os 9 parâmetros de getitem2?
- [ ] Sei quando usar delitem2 em vez de delitem?
- [ ] SEMPRE valido peso antes de dar itens?
- [ ] SEMPRE verifico countitem antes de delitem?
- [ ] Verifico espaço no inventário (100 slots)?
- [ ] Implemento transações de forma atômica?
- [ ] Sei criar itens com múltiplas cartas?

### Erros Comuns

```javascript
// ❌ ERRO 1: Não validar peso
getitem 501, 1000;  // 70,000 weight! Overweight!

// ✅ CORRETO:
if ((Weight + 70000) <= MaxWeight) {
	getitem 501, 1000;
}

// ❌ ERRO 2: delitem sem validar
delitem 501, 10;  // CRASH!

// ✅ CORRETO:
if (countitem(501) >= 10) {
	delitem 501, 10;
}

// ❌ ERRO 3: Ordem errada em getitem2
getitem2 1101, 1, 5, 1, 0, 0, 0, 0, 0;
// Parâmetros trocados! (refine e identified)

// ✅ CORRETO:
getitem2 1101, 1, 1, 5, 0, 0, 0, 0, 0;
//                  ↑  ↑
//          identified refine

// ❌ ERRO 4: Transação parcial
delitem 998, 10;  // Remove iron
// [Acontece um erro aqui]
getitem 1101, 1;  // Nunca executado
// Player perdeu iron e não ganhou nada!

// ✅ CORRETO: Validar TUDO antes de executar
if (countitem(998) >= 10 && peso_ok && espaco_ok) {
	delitem 998, 10;
	getitem 1101, 1;
}
```

---

**[→ Próxima Aula: checkweight e Inventário](aula-03-checkweight.md)**

[← Aula Anterior](aula-01-fundamentos-itens.md) | [Voltar ao Módulo](README.md)
