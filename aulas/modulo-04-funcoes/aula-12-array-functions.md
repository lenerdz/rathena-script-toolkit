# Aula 12: Funções de Array Avançadas - Manipulação de Listas

## 🎯 Objetivo da Aula

Dominar manipulação avançada de arrays, implementar algoritmos de ordenação e busca, criar estruturas de dados complexas, desenvolver sistemas de inventário dinâmico, e construir ferramentas de análise de dados.

**Duração estimada:** 2h30  
**Nível:** Avançado  
**Pré-requisito:** Aulas 01-11

---

## 📖 Arrays no rAthena

### Conceitos Básicos

```javascript
//═══════════════════════════════════════════════════════════
// ARRAYS NO RATHENA
//═══════════════════════════════════════════════════════════

// ══════════════════════════════════════════════════════
// DECLARAÇÃO E INICIALIZAÇÃO
// ══════════════════════════════════════════════════════

setarray .@arr[0], 10, 20, 30;     // Array de inteiros
setarray .@nomes$[0], "A", "B", "C";  // Array de strings

// ══════════════════════════════════════════════════════
// OPERAÇÕES BÁSICAS
// ══════════════════════════════════════════════════════

getarraysize(.@arr)               // Tamanho do array
deletearray .@arr[0], 3;          // Deletar elementos
copyarray .@dest[0], .@src[0], 3; // Copiar elementos
cleararray .@arr[0], 0, 5;        // Limpar com valor padrão

// ══════════════════════════════════════════════════════
// ACESSO
// ══════════════════════════════════════════════════════

.@valor = .@arr[0];               // Primeiro elemento
.@valor = .@arr[getarraysize(.@arr) - 1];  // Último elemento
```

### Analogia do Mundo Real

```
PRATELEIRA DE LIVROS:

Sem Array:                Array:
══════════              ═════════

.@livro1$ = "A"         .@livros$[0] = "A"
.@livro2$ = "B"         .@livros$[1] = "B"
.@livro3$ = "C"         .@livros$[2] = "C"

Difícil processar        Fácil iterar:
todos de uma vez         for (.@i = 0; .@i < 3; .@i++)
```

---

## 💡 Exemplo 1: Funções de Busca

```javascript
//═══════════════════════════════════════════════════════════
// FUNÇÕES DE BUSCA EM ARRAY
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: FIND (Buscar elemento)
// Retorna índice ou -1
// ═══════════════════════════════════════════════════════════
function	script	ArrayFind	{
	// getarg(0) = valor a buscar
	// getarg(1..N) = array
	
	.@search = getarg(0);
	.@size = getargcount() - 1;
	
	for (.@i = 0; .@i < .@size; .@i++) {
		if (getarg(.@i + 1) == .@search) {
			return .@i;
		}
	}
	
	return -1;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: FIND_STRING
// ═══════════════════════════════════════════════════════════
function	script	ArrayFindString	{
	.@search$ = getarg(0);
	.@size = getargcount() - 1;
	
	for (.@i = 0; .@i < .@size; .@i++) {
		if (strcmp(getarg(.@i + 1), .@search$) == 0) {
			return .@i;
		}
	}
	
	return -1;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: CONTAINS (Verificar existência)
// ═══════════════════════════════════════════════════════════
function	script	ArrayContains	{
	.@search = getarg(0);
	.@size = getargcount() - 1;
	
	for (.@i = 0; .@i < .@size; .@i++) {
		if (getarg(.@i + 1) == .@search) {
			return 1;
		}
	}
	
	return 0;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: FIND_MIN/MAX
// ═══════════════════════════════════════════════════════════
function	script	ArrayMin	{
	if (getargcount() == 0) return 0;
	
	.@min = getarg(0);
	
	for (.@i = 1; .@i < getargcount(); .@i++) {
		.@val = getarg(.@i);
		if (.@val < .@min) {
			.@min = .@val;
		}
	}
	
	return .@min;
}

function	script	ArrayMax	{
	if (getargcount() == 0) return 0;
	
	.@max = getarg(0);
	
	for (.@i = 1; .@i < getargcount(); .@i++) {
		.@val = getarg(.@i);
		if (.@val > .@max) {
			.@max = .@val;
		}
	}
	
	return .@max;
}

// ═══════════════════════════════════════════════════════════
// DEMO: BUSCA
// ═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Array Search Demo	4_M_SAGE_C	{
	
	setarray .@numeros[0], 10, 25, 30, 15, 40;
	setarray .@nomes$[0], "Arthur", "Beatriz", "Carlos";
	
	mes "[Array Search]";
	mes "Array: 10, 25, 30, 15, 40";
	mes " ";
	
	// Find
	.@idx = callfunc("ArrayFind", 30, 
		.@numeros[0], .@numeros[1], .@numeros[2], 
		.@numeros[3], .@numeros[4]);
	
	if (.@idx >= 0) {
		mes "30 encontrado no índice: " + .@idx;
	}
	
	// Contains
	if (callfunc("ArrayContains", 15,
		.@numeros[0], .@numeros[1], .@numeros[2], 
		.@numeros[3], .@numeros[4])) {
		mes "15 está no array!";
	}
	
	// Min/Max
	.@min = callfunc("ArrayMin",
		.@numeros[0], .@numeros[1], .@numeros[2], 
		.@numeros[3], .@numeros[4]);
	
	.@max = callfunc("ArrayMax",
		.@numeros[0], .@numeros[1], .@numeros[2], 
		.@numeros[3], .@numeros[4]);
	
	mes " ";
	mes "Mínimo: " + .@min;
	mes "Máximo: " + .@max;
	
	next;
	
	// String search
	mes "[Array Search]";
	mes "Array: Arthur, Beatriz, Carlos";
	mes " ";
	
	.@idx = callfunc("ArrayFindString", "Beatriz",
		.@nomes$[0], .@nomes$[1], .@nomes$[2]);
	
	if (.@idx >= 0) {
		mes "Beatriz encontrada no índice: " + .@idx;
	}
	
	close;
}
```

---

## 📊 Exemplo 2: Ordenação (Bubble Sort)

```javascript
//═══════════════════════════════════════════════════════════
// BUBBLE SORT
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: BUBBLE_SORT
// Ordena array em ordem crescente
// ═══════════════════════════════════════════════════════════
function	script	BubbleSort	{
	// Esta função recebe um NOME de array como referência
	// pois rAthena não suporta passar arrays diretamente
	
	// Na prática, ordena arrays globais ou NPC
	// Uso: callsub(L_BubbleSort, array_name$, size)
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// IMPLEMENTAÇÃO DIRETA (NO PRÓPRIO NPC)
// ═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Bubble Sort Demo	4_M_SAGE_A	{
	
	mes "[Bubble Sort]";
	mes "Array original:";
	
	setarray .@arr[0], 64, 34, 25, 12, 22, 11, 90;
	.@size = getarraysize(.@arr);
	
	.@str$ = "";
	for (.@i = 0; .@i < .@size; .@i++) {
		.@str$ += .@arr[.@i] + " ";
	}
	mes .@str$;
	
	next;
	
	// ══════════════════════════════════════════════════════
	// BUBBLE SORT ALGORITHM
	// ══════════════════════════════════════════════════════
	
	mes "[Bubble Sort]";
	mes "Ordenando...";
	mes " ";
	
	.@trocas = 0;
	
	for (.@i = 0; .@i < .@size - 1; .@i++) {
		for (.@j = 0; .@j < .@size - .@i - 1; .@j++) {
			if (.@arr[.@j] > .@arr[.@j + 1]) {
				// Trocar
				.@temp = .@arr[.@j];
				.@arr[.@j] = .@arr[.@j + 1];
				.@arr[.@j + 1] = .@temp;
				
				.@trocas++;
			}
		}
	}
	
	mes "Trocas realizadas: " + .@trocas;
	next;
	
	mes "[Bubble Sort]";
	mes "Array ordenado:";
	
	.@str$ = "";
	for (.@i = 0; .@i < .@size; .@i++) {
		.@str$ += .@arr[.@i] + " ";
	}
	mes .@str$;
	
	close;
}
```

**Como Bubble Sort Funciona:**

```
ARRAY: [64, 34, 25, 12, 22, 11, 90]

PASSAGEM 1:
64 vs 34 → TROCA → [34, 64, 25, 12, 22, 11, 90]
64 vs 25 → TROCA → [34, 25, 64, 12, 22, 11, 90]
64 vs 12 → TROCA → [34, 25, 12, 64, 22, 11, 90]
64 vs 22 → TROCA → [34, 25, 12, 22, 64, 11, 90]
64 vs 11 → TROCA → [34, 25, 12, 22, 11, 64, 90]
64 vs 90 → OK     → [34, 25, 12, 22, 11, 64, 90]

(90 está na posição correta!)

PASSAGEM 2:
34 vs 25 → TROCA → [25, 34, 12, 22, 11, 64, 90]
34 vs 12 → TROCA → [25, 12, 34, 22, 11, 64, 90]
...

CONTINUA ATÉ ORDENAR COMPLETAMENTE
```

---

## 🎮 Exemplo 3: Sistema de Ranking

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE RANKING DINÂMICO
//═══════════════════════════════════════════════════════════

-	script	RankingSystem	-1	{

OnInit:
	// ══════════════════════════════════════════════════════
	// DADOS DE TESTE
	// ══════════════════════════════════════════════════════
	
	setarray $rank_nome$[0], "Arthur", "Beatriz", "Carlos", "Diana", "Eduardo";
	setarray $rank_pontos[0], 1500, 2300, 800, 1900, 1200;
	
	$rank_total = 5;
	
	end;
}

prontera,160,160,4	script	Ranking	4_M_SAGE_B	{
	
	mes "[Ranking]";
	mes "^FFD700╔════════════════════════════╗^000000";
	mes "^FFD700║      TOP 5 PLAYERS         ║^000000";
	mes "^FFD700╚════════════════════════════╝^000000";
	next;
	
	// ══════════════════════════════════════════════════════
	// COPIAR ARRAYS PARA ORDENAR
	// ══════════════════════════════════════════════════════
	
	copyarray .@nomes$[0], $rank_nome$[0], $rank_total;
	copyarray .@pontos[0], $rank_pontos[0], $rank_total;
	
	// ══════════════════════════════════════════════════════
	// ORDENAR POR PONTOS (DECRESCENTE)
	// ══════════════════════════════════════════════════════
	
	for (.@i = 0; .@i < $rank_total - 1; .@i++) {
		for (.@j = 0; .@j < $rank_total - .@i - 1; .@j++) {
			if (.@pontos[.@j] < .@pontos[.@j + 1]) {
				// Trocar pontos
				.@temp_p = .@pontos[.@j];
				.@pontos[.@j] = .@pontos[.@j + 1];
				.@pontos[.@j + 1] = .@temp_p;
				
				// Trocar nomes
				.@temp_n$ = .@nomes$[.@j];
				.@nomes$[.@j] = .@nomes$[.@j + 1];
				.@nomes$[.@j + 1] = .@temp_n$;
			}
		}
	}
	
	// ══════════════════════════════════════════════════════
	// MOSTRAR RANKING
	// ══════════════════════════════════════════════════════
	
	mes "[Ranking]";
	
	for (.@i = 0; .@i < $rank_total; .@i++) {
		// Medalhas para top 3
		.@medal$ = "";
		if (.@i == 0) .@medal$ = "^FFD700🥇^000000";
		else if (.@i == 1) .@medal$ = "^C0C0C0🥈^000000";
		else if (.@i == 2) .@medal$ = "^CD7F32🥉^000000";
		else .@medal$ = ((.@i + 1) + ".");
		
		.@nome$ = callfunc("PadRight", .@nomes$[.@i], 10);
		.@pontos$ = callfunc("PadLeft", .@pontos[.@i] + "", 6);
		
		mes .@medal$ + " " + .@nome$ + " " + .@pontos$ + " pts";
	}
	
	next;
	
	// ══════════════════════════════════════════════════════
	// OPÇÕES
	// ══════════════════════════════════════════════════════
	
	mes "[Ranking]";
	mes "O que deseja fazer?";
	next;
	
	switch(select("Adicionar Pontos:Ver Minha Posição:Sair")) {
		case 1: callsub(L_AdicionarPontos); break;
		case 2: callsub(L_MinhaPosicao); break;
		case 3: close;
	}
	
	close;

L_AdicionarPontos:
	// Verificar se player existe no ranking
	.@idx = -1;
	for (.@i = 0; .@i < $rank_total; .@i++) {
		if (strcmp($rank_nome$[.@i], strcharinfo(0)) == 0) {
			.@idx = .@i;
			break;
		}
	}
	
	if (.@idx == -1) {
		// Adicionar novo player
		$rank_nome$[$rank_total] = strcharinfo(0);
		$rank_pontos[$rank_total] = 100;
		$rank_total++;
		
		mes "[Ranking]";
		mes "^00FF00Você foi adicionado ao ranking!^000000";
		mes "100 pontos iniciais.";
	}
	else {
		// Adicionar pontos
		$rank_pontos[.@idx] += 100;
		
		mes "[Ranking]";
		mes "^00FF00+100 pontos!^000000";
		mes "Total: " + $rank_pontos[.@idx] + " pontos";
	}
	
	next;
	return;

L_MinhaPosicao:
	// Copiar e ordenar
	copyarray .@nomes$[0], $rank_nome$[0], $rank_total;
	copyarray .@pontos[0], $rank_pontos[0], $rank_total;
	
	for (.@i = 0; .@i < $rank_total - 1; .@i++) {
		for (.@j = 0; .@j < $rank_total - .@i - 1; .@j++) {
			if (.@pontos[.@j] < .@pontos[.@j + 1]) {
				.@temp_p = .@pontos[.@j];
				.@pontos[.@j] = .@pontos[.@j + 1];
				.@pontos[.@j + 1] = .@temp_p;
				
				.@temp_n$ = .@nomes$[.@j];
				.@nomes$[.@j] = .@nomes$[.@j + 1];
				.@nomes$[.@j + 1] = .@temp_n$;
			}
		}
	}
	
	// Encontrar posição
	.@posicao = -1;
	for (.@i = 0; .@i < $rank_total; .@i++) {
		if (strcmp(.@nomes$[.@i], strcharinfo(0)) == 0) {
			.@posicao = .@i + 1;
			.@meus_pontos = .@pontos[.@i];
			break;
		}
	}
	
	mes "[Ranking]";
	
	if (.@posicao > 0) {
		mes "Sua posição: ^FFD700#" + .@posicao + "^000000";
		mes "Seus pontos: ^00FF00" + .@meus_pontos + "^000000";
		
		// Mostrar distância para o próximo
		if (.@posicao > 1) {
			.@diff = .@pontos[.@posicao - 2] - .@meus_pontos;
			mes " ";
			mes "Faltam ^FFD700" + .@diff + " pontos^000000";
			mes "para alcançar o #" + (.@posicao - 1);
		}
		else {
			mes " ";
			mes "^00FF00Você é o #1!^000000";
		}
	}
	else {
		mes "Você não está no ranking ainda.";
		mes "Adicione pontos para entrar!";
	}
	
	next;
	return;
}
```

---

## 🔢 Exemplo 4: Filtros e Transformações

```javascript
//═══════════════════════════════════════════════════════════
// FILTROS E TRANSFORMAÇÕES
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Array Transform	4_M_SAGE_C	{
	
	setarray .@numeros[0], 1, 2, 3, 4, 5, 6, 7, 8, 9, 10;
	.@size = getarraysize(.@numeros);
	
	mes "[Array Transform]";
	mes "Array original:";
	mes "1, 2, 3, 4, 5, 6, 7, 8, 9, 10";
	next;
	
	// ══════════════════════════════════════════════════════
	// FILTRO: APENAS PARES
	// ══════════════════════════════════════════════════════
	
	.@count_pares = 0;
	
	for (.@i = 0; .@i < .@size; .@i++) {
		if (.@numeros[.@i] % 2 == 0) {
			.@pares[.@count_pares] = .@numeros[.@i];
			.@count_pares++;
		}
	}
	
	mes "[Array Transform]";
	mes "Apenas pares:";
	
	.@str$ = "";
	for (.@i = 0; .@i < .@count_pares; .@i++) {
		.@str$ += .@pares[.@i] + " ";
	}
	mes .@str$;
	
	next;
	
	// ══════════════════════════════════════════════════════
	// TRANSFORMAÇÃO: MULTIPLICAR POR 2
	// ══════════════════════════════════════════════════════
	
	for (.@i = 0; .@i < .@size; .@i++) {
		.@dobro[.@i] = .@numeros[.@i] * 2;
	}
	
	mes "[Array Transform]";
	mes "Multiplicado por 2:";
	
	.@str$ = "";
	for (.@i = 0; .@i < .@size; .@i++) {
		.@str$ += .@dobro[.@i] + " ";
	}
	mes .@str$;
	
	next;
	
	// ══════════════════════════════════════════════════════
	// AGREGAÇÃO: SOMA TOTAL
	// ══════════════════════════════════════════════════════
	
	.@soma = 0;
	for (.@i = 0; .@i < .@size; .@i++) {
		.@soma += .@numeros[.@i];
	}
	
	mes "[Array Transform]";
	mes "Soma total: " + .@soma;
	mes "Média: " + (.@soma / .@size);
	
	// Produto
	.@produto = 1;
	for (.@i = 0; .@i < .@size; .@i++) {
		.@produto *= .@numeros[.@i];
	}
	mes "Produto: " + .@produto;
	
	close;
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **Operações básicas** - setarray, getarraysize, deletearray  
✅ **Busca** - Find, Contains, Min/Max  
✅ **Ordenação** - Bubble Sort  
✅ **Ranking** - Sistema dinâmico com ordenação  
✅ **Filtros** - Selecionar elementos  
✅ **Transformações** - Map (aplicar função)  
✅ **Agregações** - Soma, média, produto  
✅ **Cópia** - copyarray para manipulação segura  

### Checklist de Maestria

- [ ] Domino todas as funções nativas de array?
- [ ] Sei implementar busca eficientemente?
- [ ] Entendo Bubble Sort?
- [ ] Consigo ordenar múltiplos arrays sincronizados?
- [ ] Sei filtrar e transformar arrays?
- [ ] Sistema de ranking funciona corretamente?
- [ ] Trato edge cases (array vazio, índices inválidos)?

### Complexidade Algorítmica

```
BUSCA LINEAR:
O(n) - Percorre todos os elementos
Melhor caso: O(1) (encontra no primeiro)
Pior caso: O(n) (encontra no último ou não existe)

BUBBLE SORT:
O(n²) - Duas loops aninhados
Melhor caso: O(n) (já ordenado, com otimização)
Pior caso: O(n²) (ordem reversa)

IMPORTANTE: Para arrays grandes (>1000 elementos),
considere otimizações ou algoritmos mais rápidos
(Quick Sort, Merge Sort - mais complexos de implementar)
```

### Funções Nativas Importantes

```javascript
// CRIAR/MODIFICAR
setarray .@arr[0], 10, 20, 30;
deletearray .@arr[0], size;
cleararray .@arr[0], value, size;
copyarray .@dest[0], .@src[0], size;

// INFORMAÇÃO
getarraysize(.@arr)

// NOTA: rAthena não possui funções nativas de
// busca, ordenação ou transformação.
// Implementamos essas funcionalidades!
```

### Aplicações Práticas

```
✅ Sistema de ranking
✅ Inventário dinâmico
✅ Histórico de transações
✅ Lista de amigos/blacklist
✅ Carrinho de compras
✅ Fila de espera (queue)
✅ Pilha (stack)
✅ Análise de dados (estatísticas)
```

---

**[→ Próxima Aula: Matemática e Cálculos](aula-13-matematica.md)**

[← Aula Anterior](aula-11-string-functions.md) | [Voltar ao Módulo](README.md)

