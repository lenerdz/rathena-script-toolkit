# Aula 10: rand() e Probabilidades - Aleatoriedade Controlada

## 🎯 Objetivo da Aula

Dominar a função `rand()`, implementar sistemas de probabilidade precisos, criar drop tables realistas, desenvolver gacha/lootbox systems, construir sistemas de RNG (Random Number Generation) avançados, e entender a matemática por trás da aleatoriedade.

**Duração estimada:** 2h30  
**Nível:** Intermediário/Avançado  
**Pré-requisito:** Aulas 01-09

---

## 📖 O Que É rand()?

**rand()** = Função que gera números aleatórios dentro de um intervalo!

### Analogia do Mundo Real

```
DADO DE 6 LADOS:

Sem rand():               Com rand():
═══════════              ═══════════

Resultado = 4            .@resultado = rand(1, 6);
Sempre 4                 ├─ Pode ser: 1, 2, 3, 4, 5, 6
Previsível               ├─ Cada número: 16.66% chance
Sem graça                └─ Imprevisível!

rand() = Dado digital!
```

---

## 💡 Sintaxe de rand()

```javascript
//═══════════════════════════════════════════════════════════
// SINTAXES DE rand()
//═══════════════════════════════════════════════════════════

// ══════════════════════════════════════════════════════
// FORMA 1: rand(max)
// Retorna: 0 até (max-1)
// ══════════════════════════════════════════════════════

.@valor = rand(10);
// Retorna: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9

.@valor = rand(2);
// Retorna: 0 ou 1 (50% cada)

// ══════════════════════════════════════════════════════
// FORMA 2: rand(min, max)
// Retorna: min até max (INCLUSIVO!)
// ══════════════════════════════════════════════════════

.@valor = rand(1, 6);
// Retorna: 1, 2, 3, 4, 5, 6 (dado de 6 lados)

.@valor = rand(10, 20);
// Retorna: qualquer número de 10 a 20

.@valor = rand(100, 100);
// Sempre retorna 100
```

**IMPORTANTE:** `rand(min, max)` é INCLUSIVO! Diferente de muitas linguagens!

---

## 📊 Exemplo 1: Probabilidades Básicas

```javascript
prontera,150,150,4	script	Probabilidade Demo	4_M_SAGE_C	{
	
	mes "[Probabilidade Demo]";
	mes "Vamos testar probabilidades!";
	next;
	
L_Menu:
	mes "[Probabilidade Demo]";
	mes "Escolha um teste:";
	next;
	
	switch(select("Moeda (50%):Dado D6:Dado D20:Porcentagem:Drop Raro:Sair")) {
		case 1: callsub(L_Moeda); break;
		case 2: callsub(L_DadoD6); break;
		case 3: callsub(L_DadoD20); break;
		case 4: callsub(L_Porcentagem); break;
		case 5: callsub(L_DropRaro); break;
		case 6: close;
	}
	
	goto L_Menu;

L_Moeda:
	// ══════════════════════════════════════════════════════
	// MOEDA (50% CARA / 50% COROA)
	// ══════════════════════════════════════════════════════
	
	.@resultado = rand(2);  // 0 ou 1
	
	mes "[Moeda]";
	mes "Jogando moeda...";
	next;
	
	if (.@resultado == 0) {
		mes "Resultado: ^FFD700CARA^000000";
	}
	else {
		mes "Resultado: ^00FF00COROA^000000";
	}
	
	next;
	return;

L_DadoD6:
	// ══════════════════════════════════════════════════════
	// DADO DE 6 LADOS
	// ══════════════════════════════════════════════════════
	
	.@resultado = rand(1, 6);
	
	mes "[Dado D6]";
	mes "Jogando dado...";
	next;
	
	mes "Resultado: ^FFD700[" + .@resultado + "]^000000";
	mes " ";
	
	// Mensagem especial
	if (.@resultado == 6) {
		mes "^00FF00CRÍTICO!^000000";
		specialeffect2 EF_MAGNIFICAT;
	}
	else if (.@resultado == 1) {
		mes "^FF0000FALHA CRÍTICA!^000000";
		specialeffect2 EF_POISONHIT;
	}
	
	next;
	return;

L_DadoD20:
	// ══════════════════════════════════════════════════════
	// DADO DE 20 LADOS (RPG)
	// ══════════════════════════════════════════════════════
	
	.@resultado = rand(1, 20);
	
	mes "[Dado D20]";
	mes "Jogando D20...";
	next;
	
	mes "Resultado: ^FFD700[" + .@resultado + "]^000000";
	mes " ";
	
	if (.@resultado == 20) {
		mes "^00FF00NATURAL 20!^000000";
		mes "Sucesso crítico!";
		specialeffect2 EF_ANGEL;
	}
	else if (.@resultado == 1) {
		mes "^FF0000NATURAL 1!^000000";
		mes "Falha crítica!";
		specialeffect2 EF_SUI_EXPLOSION;
	}
	else if (.@resultado >= 15) {
		mes "^00FF00SUCESSO!^000000";
	}
	else if (.@resultado >= 10) {
		mes "Sucesso moderado";
	}
	else {
		mes "^FF0000FALHA^000000";
	}
	
	next;
	return;

L_Porcentagem:
	// ══════════════════════════════════════════════════════
	// TESTE DE PORCENTAGEM
	// ══════════════════════════════════════════════════════
	
	mes "[Porcentagem]";
	mes "Testar chance de:";
	next;
	
	switch(select("10%:25%:50%:75%:90%:99%")) {
		case 1: .@chance = 10; break;
		case 2: .@chance = 25; break;
		case 3: .@chance = 50; break;
		case 4: .@chance = 75; break;
		case 5: .@chance = 90; break;
		case 6: .@chance = 99; break;
	}
	
	.@roll = rand(100);  // 0-99
	
	mes "[Porcentagem]";
	mes "Chance: ^FFD700" + .@chance + "%^000000";
	mes "Roll: " + .@roll;
	mes " ";
	
	if (.@roll < .@chance) {
		mes "^00FF00SUCESSO!^000000";
		specialeffect2 EF_ANGEL;
	}
	else {
		mes "^FF0000FALHOU^000000";
	}
	
	next;
	return;

L_DropRaro:
	// ══════════════════════════════════════════════════════
	// SIMULAR DROP RARO (0.01%)
	// ══════════════════════════════════════════════════════
	
	.@roll = rand(10000);  // 0-9999
	
	mes "[Drop Raro]";
	mes "Simulando drop 0.01%...";
	mes " ";
	mes "Roll: " + .@roll + " / 10000";
	next;
	
	if (.@roll < 1) {  // 1 em 10000
		mes "^FFD700★★★★★★★★★★^000000";
		mes "^FFD700 ITEM LENDÁRIO!^000000";
		mes "^FFD700★★★★★★★★★★^000000";
		specialeffect2 EF_ANGEL;
		announce strcharinfo(0) + " obteve um ITEM LENDÁRIO!", bc_all;
	}
	else {
		mes "Nada desta vez...";
		mes " ";
		mes "^777777(0.01% de chance)^000000";
	}
	
	next;
	return;
}
```

---

## 🎮 Exemplo 2: Sistema de Drop Table

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE DROP TABLE REALISTA
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Drop Table Demo	4_M_SAGE_A	{
	
	mes "[Drop Table]";
	mes "Derrotar monstro!";
	next;
	
	// ══════════════════════════════════════════════════════
	// DROP TABLE
	// ══════════════════════════════════════════════════════
	// Item ID, Quantidade Min, Quantidade Max, Chance (%)
	
	setarray .item_id[0],    501,  502,  503,  504,  505;  // IDs
	setarray .item_min[0],   1,    1,    1,    1,    1;    // Min
	setarray .item_max[0],   3,    2,    1,    1,    1;    // Max
	setarray .item_chance[0], 50,   25,   10,   5,    1;   // Chance %
	setarray .item_nome$[0], "Red Potion", "Orange Potion", "Yellow Potion",
	                         "White Potion", "Blue Potion";
	
	.total_drops = 5;
	
	mes "[Drop Table]";
	mes "^00FF00Monstro derrotado!^000000";
	mes " ";
	mes "Drops obtidos:";
	mes "════════════════════";
	
	.@obteve_algo = 0;
	
	// Processar cada possível drop
	for (.@i = 0; .@i < .total_drops; .@i++) {
		.@roll = rand(100);
		
		if (.@roll < .item_chance[.@i]) {
			// DROP!
			.@qtd = rand(.item_min[.@i], .item_max[.@i]);
			.@item_id = .item_id[.@i];
			.@nome$ = .item_nome$[.@i];
			
			mes "^00FF00✓^000000 " + .@nome$ + " x" + .@qtd;
			
			// Dar item
			getitem .@item_id, .@qtd;
			
			.@obteve_algo = 1;
		}
	}
	
	if (.@obteve_algo == 0) {
		mes "^777777Nenhum drop desta vez...^000000";
	}
	
	mes "════════════════════";
	next;
	
	// Mostrar drop table
	mes "[Drop Table]";
	mes "^FFD700Tabela de Drops:^000000";
	mes " ";
	
	for (.@i = 0; .@i < .total_drops; .@i++) {
		.@nome$ = .item_nome$[.@i];
		.@chance = .item_chance[.@i];
		.@min = .item_min[.@i];
		.@max = .item_max[.@i];
		
		.@cor$ = "^FFFFFF";
		if (.@chance >= 50) .@cor$ = "^00FF00";      // Verde: Comum
		else if (.@chance >= 10) .@cor$ = "^00FFFF"; // Ciano: Incomum
		else if (.@chance >= 5) .@cor$ = "^FF00FF";  // Magenta: Raro
		else .@cor$ = "^FFD700";                     // Dourado: Épico
		
		mes .@cor$ + .@nome$ + " (" + .@chance + "%)^000000";
		mes "  Qtd: " + .@min + "-" + .@max;
	}
	
	close;
}
```

**Como Funciona:**

```
DROP TABLE PROCESSAMENTO:

Para CADA item na tabela:
├─ Roll rand(100)
├─ Comparar com chance
└─ Se roll < chance: DROP!

EXEMPLO:
Red Potion (50% chance)
├─ Roll: 37
├─ 37 < 50? SIM
└─ DROP! (1-3 unidades)

Blue Potion (1% chance)
├─ Roll: 73
├─ 73 < 1? NÃO
└─ Sem drop

IMPORTANTE: Cada item é verificado
independentemente! Pode dropar
múltiplos itens ao mesmo tempo!
```

---

## 🔢 Exemplo 3: Gacha/Lootbox System

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE GACHA (LOOTBOX)
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Gacha System	4_M_SAGE_B	{
	
	mes "[Gacha System]";
	mes "^FFD700╔════════════════════════════╗^000000";
	mes "^FFD700║   CAIXA MISTERIOSA         ║^000000";
	mes "^FFD700╚════════════════════════════╝^000000";
	mes " ";
	mes "Abrir caixa por ^FF000050.000z^000000?";
	next;
	
	if (select("Sim:Não") == 2) {
		close;
	}
	
	// Verificar Zeny
	if (Zeny < 50000) {
		mes "[Gacha System]";
		mes "^FF0000Zeny insuficiente!^000000";
		close;
	}
	
	Zeny -= 50000;
	
	// ══════════════════════════════════════════════════════
	// SISTEMA DE RARIDADE
	// ══════════════════════════════════════════════════════
	// Comum:    70%
	// Incomum:  20%
	// Raro:     8%
	// Épico:    1.9%
	// Lendário: 0.1%
	
	.@roll = rand(1000);  // 0-999 (para 0.1% de precisão)
	
	mes "[Gacha System]";
	mes "Abrindo caixa...";
	next;
	
	// Determinar raridade
	if (.@roll < 1) {  // 0.1%
		.@raridade = 5;  // Lendário
	}
	else if (.@roll < 20) {  // 1.9%
		.@raridade = 4;  // Épico
	}
	else if (.@roll < 100) {  // 8%
		.@raridade = 3;  // Raro
	}
	else if (.@roll < 300) {  // 20%
		.@raridade = 2;  // Incomum
	}
	else {  // 70%
		.@raridade = 1;  // Comum
	}
	
	// ══════════════════════════════════════════════════════
	// SELECIONAR ITEM DA RARIDADE
	// ══════════════════════════════════════════════════════
	
	switch (.@raridade) {
		case 5:  // Lendário
			mes "^FFD700★★★★★★★★★★★★★★★★★★★★^000000";
			mes "^FFD700    LENDÁRIO!!!    ^000000";
			mes "^FFD700★★★★★★★★★★★★★★★★★★★★^000000";
			
			setarray .@itens[0], 607, 616, 617;  // Ygg Berry, Old Card Album, Old Violet Box
			.@idx = rand(getarraysize(.@itens));
			.@item_id = .@itens[.@idx];
			.@qtd = 1;
			
			announce strcharinfo(0) + " obteve um item LENDÁRIO no Gacha!", bc_all;
			specialeffect2 EF_ANGEL;
			break;
		
		case 4:  // Épico
			mes "^FF00FF★★★★★★★★★★^000000";
			mes "^FF00FF   ÉPICO!   ^000000";
			mes "^FF00FF★★★★★★★★★★^000000";
			
			setarray .@itens[0], 603, 604, 605;  // Old Blue Box, Branch of Dead Tree, Anodyne
			.@idx = rand(getarraysize(.@itens));
			.@item_id = .@itens[.@idx];
			.@qtd = rand(1, 3);
			
			specialeffect2 EF_MAGNIFICAT;
			break;
		
		case 3:  // Raro
			mes "^00FFFF★★★★★★^000000";
			mes "^00FFFF RARO! ^000000";
			mes "^00FFFF★★★★★★^000000";
			
			setarray .@itens[0], 505, 506, 507;  // Blue Potion, Green Potion, Red Herb
			.@idx = rand(getarraysize(.@itens));
			.@item_id = .@itens[.@idx];
			.@qtd = rand(3, 5);
			
			specialeffect2 EF_BLESSING;
			break;
		
		case 2:  // Incomum
			mes "^00FF00★★★^000000";
			mes "^00FF00INCOMUM^000000";
			
			setarray .@itens[0], 502, 503, 504;  // Orange Potion, Yellow Potion, White Potion
			.@idx = rand(getarraysize(.@itens));
			.@item_id = .@itens[.@idx];
			.@qtd = rand(5, 10);
			break;
		
		case 1:  // Comum
			mes "Comum";
			
			setarray .@itens[0], 501, 507, 508;  // Red Potion, Red Herb, Yellow Herb
			.@idx = rand(getarraysize(.@itens));
			.@item_id = .@itens[.@idx];
			.@qtd = rand(10, 20);
			break;
	}
	
	mes " ";
	mes "Você recebeu:";
	mes "^FFD700" + getitemname(.@item_id) + " x" + .@qtd + "^000000";
	
	getitem .@item_id, .@qtd;
	
	next;
	
	// Estatísticas
	mes "[Gacha System]";
	mes "^777777Chances:^000000";
	mes "Comum:    70.0%";
	mes "Incomum:  20.0%";
	mes "Raro:      8.0%";
	mes "Épico:     1.9%";
	mes "Lendário:  0.1%";
	
	close;
}
```

**Cálculo de Probabilidade Cumulativa:**

```
GACHA ROLL (0-999):

0-0      (1)    = Lendário  0.1%
1-19     (19)   = Épico     1.9%
20-99    (80)   = Raro      8.0%
100-299  (200)  = Incomum  20.0%
300-999  (700)  = Comum    70.0%
         ════     ═════════════
         1000       100.0%

VERIFICAÇÃO:
if (roll < 1)        → Lendário
else if (roll < 20)  → Épico (inclui 1-19)
else if (roll < 100) → Raro (inclui 20-99)
else if (roll < 300) → Incomum
else                 → Comum
```

---

## 📚 Biblioteca de Probabilidade

```javascript
//═══════════════════════════════════════════════════════════
// FUNÇÕES DE PROBABILIDADE REUTILIZÁVEIS
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: CHANCE (Testar porcentagem)
// Retorna: 1 (sucesso), 0 (falha)
// ═══════════════════════════════════════════════════════════
function	script	Chance	{
	.@chance = getarg(0);  // 0-100
	
	.@roll = rand(100);
	return (.@roll < .@chance) ? 1 : 0;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: CHANCE_PRECISE (Porcentagem com 2 casas decimais)
// Exemplo: ChancePrecise(0.5) = 0.5% de chance
// ═══════════════════════════════════════════════════════════
function	script	ChancePrecise	{
	.@chance_x100 = getarg(0);  // Chance * 100 (ex: 50 = 0.5%)
	
	.@roll = rand(10000);
	return (.@roll < .@chance_x100) ? 1 : 0;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: WEIGHTED_RANDOM (Escolha ponderada)
// Exemplo: WeightedRandom(10, 30, 60) 
//          → 10% item 0, 30% item 1, 60% item 2
// ═══════════════════════════════════════════════════════════
function	script	WeightedRandom	{
	// Somar todos os pesos
	.@total = 0;
	for (.@i = 0; .@i < getargcount(); .@i++) {
		.@total += getarg(.@i);
	}
	
	// Roll
	.@roll = rand(.@total);
	
	// Encontrar índice
	.@acumulado = 0;
	for (.@i = 0; .@i < getargcount(); .@i++) {
		.@acumulado += getarg(.@i);
		if (.@roll < .@acumulado) {
			return .@i;
		}
	}
	
	return 0;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: RAND_RANGE_FLOAT (Float simulation com 2 decimais)
// Exemplo: RandRangeFloat(10, 50) → 10.00 a 50.99
// ═══════════════════════════════════════════════════════════
function	script	RandRangeFloat	{
	.@min = getarg(0) * 100;
	.@max = getarg(1) * 100;
	
	.@result = rand(.@min, .@max);
	return .@result;  // Dividir por 100 quando usar
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: SHUFFLE_ARRAY (Embaralhar array)
// Fisher-Yates shuffle
// ═══════════════════════════════════════════════════════════
function	script	ShuffleArray	{
	// Passar array por referência seria ideal,
	// mas rAthena não suporta diretamente
	// Esta é uma versão simplificada
	
	.@size = getarg(0);
	
	for (.@i = .@size - 1; .@i > 0; .@i--) {
		.@j = rand(.@i + 1);
		// Trocar [i] e [j]
		// (implementação específica depende do array)
	}
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// USO DAS FUNÇÕES
// ═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Prob Lib Demo	4_M_SAGE_C	{
	
	// ══════════════════════════════════════════════════════
	// CHANCE
	// ══════════════════════════════════════════════════════
	
	if (callfunc("Chance", 50)) {
		mes "50% - SUCESSO!";
	}
	else {
		mes "50% - Falhou";
	}
	
	next;
	
	// ══════════════════════════════════════════════════════
	// CHANCE PRECISA
	// ══════════════════════════════════════════════════════
	
	if (callfunc("ChancePrecise", 5)) {  // 0.05%
		mes "0.05% - ULTRA RARO!";
	}
	
	next;
	
	// ══════════════════════════════════════════════════════
	// WEIGHTED RANDOM
	// ══════════════════════════════════════════════════════
	
	.@escolha = callfunc("WeightedRandom", 10, 30, 60);
	// 10% chance de 0
	// 30% chance de 1
	// 60% chance de 2
	
	switch (.@escolha) {
		case 0: mes "Raro (10%)"; break;
		case 1: mes "Incomum (30%)"; break;
		case 2: mes "Comum (60%)"; break;
	}
	
	next;
	
	// ══════════════════════════════════════════════════════
	// FLOAT SIMULATION
	// ══════════════════════════════════════════════════════
	
	.@valor = callfunc("RandRangeFloat", 10, 50);
	.@inteiro = .@valor / 100;
	.@decimal = .@valor % 100;
	
	mes "Valor float: " + .@inteiro + "." + .@decimal;
	
	close;
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **rand() sintaxe** - Duas formas de uso  
✅ **Probabilidades básicas** - Moeda, dados, porcentagens  
✅ **Drop table** - Sistema realista de drops  
✅ **Gacha system** - Lootbox com raridades  
✅ **Chance()** - Função para testar %  
✅ **ChancePrecise()** - 2 casas decimais (0.01%)  
✅ **WeightedRandom()** - Escolha ponderada  
✅ **Matemática de probabilidade** - Cumulativa  

### Checklist de Maestria

- [ ] Entendo a diferença entre `rand(10)` e `rand(1, 10)`?
- [ ] Sei calcular probabilidades cumulativas?
- [ ] Drop table funciona corretamente?
- [ ] Gacha system tem raridades balanceadas?
- [ ] Uso funções reutilizáveis?
- [ ] Testo probabilidades (matemática vs prática)?
- [ ] Documentei chances claramente?

### Fórmulas Importantes

```javascript
// ═══════════════════════════════════════════════════════════
// CONVERSÃO DE PORCENTAGEM PARA RAND
// ═══════════════════════════════════════════════════════════

// Para X%:
if (rand(100) < X)  // 0-99

// Para 0.X%:
if (rand(1000) < X)  // 0-999

// Para 0.0X%:
if (rand(10000) < X)  // 0-9999

// ═══════════════════════════════════════════════════════════
// MÚLTIPLAS CHANCES INDEPENDENTES
// ═══════════════════════════════════════════════════════════

// Chance A OU B acontecer:
// P(A ou B) = P(A) + P(B) - P(A e B)

// Se independentes:
// P(A ou B) = P(A) + P(B)

// ═══════════════════════════════════════════════════════════
// CHANCE CUMULATIVA (N TENTATIVAS)
// ═══════════════════════════════════════════════════════════

// Chance de PELO MENOS 1 sucesso em N tentativas:
// P = 1 - (1 - p)^N

// Exemplo: 1% de chance, 100 tentativas
// P = 1 - (0.99)^100 = 63.4%
```

### Aplicações Práticas

```
✅ Sistema de drops de monstros
✅ Gacha/Lootbox/Caixa misteriosa
✅ Crítico/Miss em combate
✅ Sorteios e eventos
✅ Spawn aleatório de NPCs/Monstros
✅ Recompensas de quest variáveis
✅ Crafting com chance de sucesso/falha
```

---

**[→ Próxima Aula: Funções de String Avançadas](aula-11-string-functions.md)**

[← Aula Anterior](aula-09-calendario.md) | [Voltar ao Módulo](README.md)

