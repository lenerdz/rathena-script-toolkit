# Aula 16: Arrays Avançados - Estruturas de Dados

## 🎯 Objetivo da Aula

Dominar arrays multidimensionais, manipulação avançada, arrays dinâmicos, ordenação, busca, filtragem, e técnicas para construir estruturas de dados complexas como inventários, rankings, históricos e sistemas de cache em rAthena.

**Duração estimada:** 2h30  
**Nível:** Avançado  
**Pré-requisito:** Aulas 01-15

---

## 📖 Arrays: Além do Básico

**Arrays** são como **estantes** que guardam múltiplos valores ordenados!

### Analogia do Mundo Real

```
ARRAY SIMPLES:           ARRAY MULTIDIMENSIONAL:
═════════════            ════════════════════════

Prateleira única:        Estante completa:

[0] Livro A              [0][0] [0][1] [0][2]
[1] Livro B              [1][0] [1][1] [1][2]
[2] Livro C              [2][0] [2][1] [2][2]

1 dimensão               2 dimensões (linha×coluna)
Lista simples            Tabela/Grade
```

---

## 💡 Operações Fundamentais

### setarray - Definir Valores

```javascript
// Sintaxe: setarray <array>[índice], val1, val2, ...

setarray .@nums[0], 10, 20, 30, 40, 50;
// .@nums[0] = 10
// .@nums[1] = 20
// .@nums[2] = 30
// .@nums[3] = 40
// .@nums[4] = 50
```

### copyarray - Copiar

```javascript
setarray .@origem[0], 1, 2, 3, 4, 5;

// copyarray <destino>[idx], <origem>[idx], <quantidade>
copyarray .@copia[0], .@origem[0], 5;

// .@copia agora tem: 1, 2, 3, 4, 5
```

### deletearray - Deletar

```javascript
setarray .@nums[0], 10, 20, 30, 40, 50;

// deletearray <array>[índice], <quantidade>
deletearray .@nums[1], 2;  // Remove 20 e 30

// Resultado: [10, 40, 50]
```

### getarraysize - Tamanho

```javascript
setarray .@nums[0], 10, 20, 30;

.@tamanho = getarraysize(.@nums);  // 3
```

### cleararray - Limpar/Preencher

```javascript
setarray .@nums[0], 1, 2, 3, 4, 5;

// cleararray <array>[idx], <valor>, <quantidade>
cleararray .@nums[0], 0, 5;  // Preenche com 0

// Resultado: [0, 0, 0, 0, 0]
```

---

## 📊 Exemplo 1: Sistema de Inventário

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE INVENTÁRIO COM ARRAYS
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Inventário	4_M_SAGE_C	{
	
L_Menu:
	mes "[Inventário]";
	mes "^FFD700═══ MEU INVENTÁRIO ═══^000000";
	mes " ";
	mes "Itens armazenados: ^00FF00" + getarraysize(@inv_item) + "^000000";
	next;
	
	switch(select("Ver itens:Adicionar item:Remover item:Limpar:Sair")) {
		case 1: goto L_Ver;
		case 2: goto L_Adicionar;
		case 3: goto L_Remover;
		case 4: goto L_Limpar;
		case 5: close;
	}

L_Ver:
	// ══════════════════════════════════════════════════════
	// LISTAR TODOS OS ITENS
	// ══════════════════════════════════════════════════════
	
	.@size = getarraysize(@inv_item);
	
	if (.@size == 0) {
		mes "[Inventário]";
		mes "^FF0000Inventário vazio!^000000";
		next;
		goto L_Menu;
	}
	
	mes "[Inventário]";
	mes "^00FF00═══ ITENS ═══^000000";
	
	for (.@i = 0; .@i < .@size; .@i++) {
		.@item_id = @inv_item[.@i];
		.@item_qtd = @inv_quantidade[.@i];
		.@nome$ = getitemname(.@item_id);
		
		mes (.@i + 1) + ". " + .@nome$ + " (x" + .@item_qtd + ")";
	}
	
	next;
	goto L_Menu;

L_Adicionar:
	// ══════════════════════════════════════════════════════
	// ADICIONAR ITEM AO INVENTÁRIO
	// ══════════════════════════════════════════════════════
	
	mes "[Inventário]";
	mes "Digite o Item ID:";
	input .@item_id;
	
	mes "[Inventário]";
	mes "Quantidade:";
	input .@qtd, 1, 999;
	
	// Verificar se já existe
	.@size = getarraysize(@inv_item);
	.@encontrado = 0;
	
	for (.@i = 0; .@i < .@size; .@i++) {
		if (@inv_item[.@i] == .@item_id) {
			@inv_quantidade[.@i] += .@qtd;  // Adiciona à quantidade
			.@encontrado = 1;
			break;
		}
	}
	
	// Se não existe, adiciona novo
	if (.@encontrado == 0) {
		.@idx = getarraysize(@inv_item);
		@inv_item[.@idx] = .@item_id;
		@inv_quantidade[.@idx] = .@qtd;
	}
	
	.@nome$ = getitemname(.@item_id);
	
	mes "[Inventário]";
	mes "^00FF00Item adicionado!^000000";
	mes .@nome$ + " (x" + .@qtd + ")";
	next;
	
	goto L_Menu;

L_Remover:
	// ══════════════════════════════════════════════════════
	// REMOVER ITEM DO INVENTÁRIO
	// ══════════════════════════════════════════════════════
	
	.@size = getarraysize(@inv_item);
	
	if (.@size == 0) {
		mes "[Inventário]";
		mes "^FF0000Inventário vazio!^000000";
		next;
		goto L_Menu;
	}
	
	mes "[Inventário]";
	mes "Qual item remover? (1-" + .@size + ")";
	input .@escolha, 1, .@size;
	
	.@idx = .@escolha - 1;
	.@nome$ = getitemname(@inv_item[.@idx]);
	
	// Remove usando deletearray
	deletearray @inv_item[.@idx], 1;
	deletearray @inv_quantidade[.@idx], 1;
	
	mes "[Inventário]";
	mes "^00FF00Item removido!^000000";
	mes .@nome$;
	next;
	
	goto L_Menu;

L_Limpar:
	// ══════════════════════════════════════════════════════
	// LIMPAR TODO O INVENTÁRIO
	// ══════════════════════════════════════════════════════
	
	mes "[Inventário]";
	mes "^FF0000Limpar todos os itens?^000000";
	next;
	
	if (select("Sim:Não") == 2) goto L_Menu;
	
	deletearray @inv_item[0], getarraysize(@inv_item);
	deletearray @inv_quantidade[0], getarraysize(@inv_quantidade);
	
	mes "[Inventário]";
	mes "^00FF00Inventário limpo!^000000";
	next;
	
	goto L_Menu;
}
```

**Estrutura de Dados:**

```
@inv_item:        [501,  502,  503,  512]
@inv_quantidade:  [10,   5,    20,   15]
                   ↓     ↓     ↓     ↓
               Red   Orange Yellow Apple
               Pot    Pot    Pot
```

---

## 🎮 Exemplo 2: Sistema de Ranking

```javascript
//═══════════════════════════════════════════════════════════
// RANKING COM ORDENAÇÃO
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Ranking	4_M_SAGE_A	{
	
	mes "[Ranking]";
	mes "^FFD700═══ TOP 10 PLAYERS ═══^000000";
	next;
	
	// ══════════════════════════════════════════════════════
	// ORDENAR RANKING (BUBBLE SORT)
	// ══════════════════════════════════════════════════════
	
	callsub(L_OrdenarRanking);
	
	// ══════════════════════════════════════════════════════
	// MOSTRAR TOP 10
	// ══════════════════════════════════════════════════════
	
	.@total = getarraysize($rank_pontos);
	.@mostrar = (.@total < 10) ? .@total : 10;
	
	mes "[Ranking]";
	
	for (.@i = 0; .@i < .@mostrar; .@i++) {
		.@nome$ = $rank_nome$[.@i];
		.@pontos = $rank_pontos[.@i];
		
		// Medalhas
		if (.@i == 0) .@medal$ = "^FFD700🥇^000000";
		else if (.@i == 1) .@medal$ = "^C0C0C0🥈^000000";
		else if (.@i == 2) .@medal$ = "^CD7F32🥉^000000";
		else .@medal$ = "" + (.@i + 1) + ".";
		
		mes .@medal$ + " " + .@nome$ + " - ^00FF00" + .@pontos + " pts^000000";
	}
	
	next;
	
	// ══════════════════════════════════════════════════════
	// ADICIONAR/ATUALIZAR PONTOS
	// ══════════════════════════════════════════════════════
	
	mes "[Ranking]";
	mes "Adicionar 100 pontos para você?";
	next;
	
	if (select("Sim:Não") == 2) close;
	
	callsub(L_AdicionarPontos, strcharinfo(0), 100);
	
	mes "[Ranking]";
	mes "^00FF00+100 pontos!^000000";
	
	close;

// ═══════════════════════════════════════════════════════════
// SUBROTINA: ORDENAR RANKING (BUBBLE SORT)
// ═══════════════════════════════════════════════════════════

L_OrdenarRanking:
	.@size = getarraysize($rank_pontos);
	
	// Bubble sort (decrescente)
	for (.@i = 0; .@i < .@size - 1; .@i++) {
		for (.@j = 0; .@j < .@size - .@i - 1; .@j++) {
			if ($rank_pontos[.@j] < $rank_pontos[.@j + 1]) {
				// Trocar pontos
				.@temp = $rank_pontos[.@j];
				$rank_pontos[.@j] = $rank_pontos[.@j + 1];
				$rank_pontos[.@j + 1] = .@temp;
				
				// Trocar nomes
				.@temp$ = $rank_nome$[.@j];
				$rank_nome$[.@j] = $rank_nome$[.@j + 1];
				$rank_nome$[.@j + 1] = .@temp$;
			}
		}
	}
	
	return;

// ═══════════════════════════════════════════════════════════
// SUBROTINA: ADICIONAR PONTOS
// ═══════════════════════════════════════════════════════════

L_AdicionarPontos:
	.@nome$ = getarg(0);
	.@pontos = getarg(1);
	
	.@size = getarraysize($rank_nome$);
	.@encontrado = 0;
	
	// Procurar player existente
	for (.@i = 0; .@i < .@size; .@i++) {
		if ($rank_nome$[.@i] == .@nome$) {
			$rank_pontos[.@i] += .@pontos;
			.@encontrado = 1;
			break;
		}
	}
	
	// Se não existe, adiciona novo
	if (.@encontrado == 0) {
		.@idx = getarraysize($rank_nome$);
		$rank_nome$[.@idx] = .@nome$;
		$rank_pontos[.@idx] = .@pontos;
	}
	
	return;

// ═══════════════════════════════════════════════════════════
// OnInit: DADOS INICIAIS
// ═══════════════════════════════════════════════════════════

OnInit:
	// Dados de exemplo
	setarray $rank_nome$[0], "Alice", "Bob", "Carol", "Dave", "Eve";
	setarray $rank_pontos[0], 1500, 2000, 1800, 900, 1200;
	end;
}
```

**Visualização de Bubble Sort:**

```
ANTES:        PASSO 1:      PASSO 2:      FINAL:
[1500]        [2000] ↔      [2000]        [2000]
[2000] ↔      [1800]        [1800]        [1800]
[1800]        [1500] ↔      [1500]        [1500]
[900]         [1200]        [1200]        [1200]
[1200] ↔      [900]         [900]         [900]

Maior valor "borbulha" para o topo!
```

---

## 🔢 Exemplo 3: Array Multidimensional (Simulado)

```javascript
//═══════════════════════════════════════════════════════════
// ARRAY 2D SIMULADO (rAthena não tem nativo)
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Array 2D	4_M_SAGE_B	{
	
	mes "[Array 2D]";
	mes "Grade 3x3 simulada!";
	next;
	
	// ══════════════════════════════════════════════════════
	// CRIAR GRADE 3x3 (ARRAY 1D)
	// ══════════════════════════════════════════════════════
	
	.@cols = 3;
	.@rows = 3;
	
	// Preencher com valores
	for (.@i = 0; .@i < .@rows; .@i++) {
		for (.@j = 0; .@j < .@cols; .@j++) {
			.@index = .@i * .@cols + .@j;
			.@grade[.@index] = (.@i * 3) + .@j + 1;
		}
	}
	
	// ══════════════════════════════════════════════════════
	// MOSTRAR GRADE
	// ══════════════════════════════════════════════════════
	
	mes "[Array 2D]";
	mes "^00FF00═══ GRADE 3x3 ═══^000000";
	
	for (.@i = 0; .@i < .@rows; .@i++) {
		.@linha$ = "";
		
		for (.@j = 0; .@j < .@cols; .@j++) {
			.@index = .@i * .@cols + .@j;
			.@linha$ += .@grade[.@index] + " ";
		}
		
		mes .@linha$;
	}
	/*
	Saída:
	1 2 3
	4 5 6
	7 8 9
	*/
	
	next;
	
	// ══════════════════════════════════════════════════════
	// ACESSAR CÉLULA ESPECÍFICA
	// ══════════════════════════════════════════════════════
	
	mes "[Array 2D]";
	mes "Digite linha (0-2):";
	input .@linha, 0, 2;
	
	mes "[Array 2D]";
	mes "Digite coluna (0-2):";
	input .@coluna, 0, 2;
	
	// Calcular índice: linha * colunas + coluna
	.@idx = .@linha * .@cols + .@coluna;
	.@valor = .@grade[.@idx];
	
	mes "[Array 2D]";
	mes "Célula [" + .@linha + "][" + .@coluna + "] = ^00FF00" + .@valor + "^000000";
	
	next;
	
	// ══════════════════════════════════════════════════════
	// MODIFICAR CÉLULA
	// ══════════════════════════════════════════════════════
	
	mes "[Array 2D]";
	mes "Novo valor:";
	input .@novo_valor;
	
	.@grade[.@idx] = .@novo_valor;
	
	// Mostrar grade atualizada
	mes "[Array 2D]";
	mes "^00FF00═══ GRADE ATUALIZADA ═══^000000";
	
	for (.@i = 0; .@i < .@rows; .@i++) {
		.@linha$ = "";
		for (.@j = 0; .@j < .@cols; .@j++) {
			.@index = .@i * .@cols + .@j;
			.@linha$ += .@grade[.@index] + " ";
		}
		mes .@linha$;
	}
	
	close;
}
```

**Conversão 2D → 1D:**

```
GRADE 2D:          ARRAY 1D:

[0][0] [0][1] [0][2]    [0] [1] [2]
[1][0] [1][1] [1][2] →  [3] [4] [5]
[2][0] [2][1] [2][2]    [6] [7] [8]

FÓRMULA: index = linha * colunas + coluna

Exemplo: [1][2] → 1 * 3 + 2 = 5
```

---

## 🎯 Exemplo 4: Sistema de Cache

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE CACHE COM ARRAYS
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Cache System	4_M_SAGE_C	{
	
	mes "[Cache System]";
	mes "Sistema de cache de itens!";
	next;
	
	// ══════════════════════════════════════════════════════
	// BUSCAR ITEM (COM CACHE)
	// ══════════════════════════════════════════════════════
	
	mes "[Cache System]";
	mes "Digite Item ID:";
	input .@item_id;
	
	// Verificar se está no cache
	.@cache_idx = callsub(L_BuscarCache, .@item_id);
	
	if (.@cache_idx >= 0) {
		// CACHE HIT!
		.@nome$ = @cache_nome$[.@cache_idx];
		.@preco = @cache_preco[.@cache_idx];
		
		mes "[Cache System]";
		mes "^00FF00✓ CACHE HIT!^000000";
		mes " ";
		mes "Item: " + .@nome$;
		mes "Preço: " + .@preco + "z";
		mes " ";
		mes "^FFD700(Resposta instantânea!)^000000";
	}
	else {
		// CACHE MISS - Buscar e adicionar
		.@nome$ = getitemname(.@item_id);
		.@preco = 1000;  // Simular busca de preço
		
		// Adicionar ao cache
		callsub(L_AdicionarCache, .@item_id, .@nome$, .@preco);
		
		mes "[Cache System]";
		mes "^FF0000✗ CACHE MISS^000000";
		mes " ";
		mes "Item: " + .@nome$;
		mes "Preço: " + .@preco + "z";
		mes " ";
		mes "^FFD700(Buscado e adicionado ao cache)^000000";
	}
	
	next;
	
	// Mostrar estatísticas
	.@cache_size = getarraysize(@cache_id);
	
	mes "[Cache System]";
	mes "^FFD700═══ CACHE ═══^000000";
	mes "Itens em cache: " + .@cache_size;
	mes "Máximo: 50";
	
	close;

// ═══════════════════════════════════════════════════════════
// SUBROTINA: BUSCAR NO CACHE
// Retorna: índice (se encontrado) ou -1 (não encontrado)
// ═══════════════════════════════════════════════════════════

L_BuscarCache:
	.@item_id = getarg(0);
	.@size = getarraysize(@cache_id);
	
	for (.@i = 0; .@i < .@size; .@i++) {
		if (@cache_id[.@i] == .@item_id) {
			return .@i;  // Encontrado!
		}
	}
	
	return -1;  // Não encontrado

// ═══════════════════════════════════════════════════════════
// SUBROTINA: ADICIONAR AO CACHE
// ═══════════════════════════════════════════════════════════

L_AdicionarCache:
	.@item_id = getarg(0);
	.@nome$ = getarg(1);
	.@preco = getarg(2);
	
	.@size = getarraysize(@cache_id);
	
	// Limite de cache: 50 itens
	if (.@size >= 50) {
		// Remove o mais antigo (índice 0)
		deletearray @cache_id[0], 1;
		deletearray @cache_nome$[0], 1;
		deletearray @cache_preco[0], 1;
		.@size--;
	}
	
	// Adiciona novo item
	@cache_id[.@size] = .@item_id;
	@cache_nome$[.@size] = .@nome$;
	@cache_preco[.@size] = .@preco;
	
	return;
}
```

**Benefício do Cache:**

```
SEM CACHE:                COM CACHE:
══════════                ═══════════

Busca 1: 50ms             Busca 1: 50ms (miss)
Busca 2: 50ms             Busca 2: 1ms  (hit)
Busca 3: 50ms             Busca 3: 1ms  (hit)
Busca 4: 50ms             Busca 4: 1ms  (hit)

Total: 200ms              Total: 53ms

GANHO: 73.5% mais rápido!
```

---

## 📚 Técnicas Avançadas

### 1. Busca Binária (Array Ordenado)

```javascript
// Pré-requisito: array ORDENADO
function	script	BuscaBinaria	{
	.@valor = getarg(0);
	
	.@inicio = 0;
	.@fim = getarraysize($array) - 1;
	
	while (.@inicio <= .@fim) {
		.@meio = (.@inicio + .@fim) / 2;
		
		if ($array[.@meio] == .@valor) {
			return .@meio;  // Encontrado!
		}
		else if ($array[.@meio] < .@valor) {
			.@inicio = .@meio + 1;
		}
		else {
			.@fim = .@meio - 1;
		}
	}
	
	return -1;  // Não encontrado
}

// COMPLEXIDADE:
// Busca linear:  O(n)     - até 1000 operações
// Busca binária: O(log n) - até 10 operações!
```

### 2. Filtrar Array

```javascript
// Filtrar apenas valores > 50
setarray .@nums[0], 10, 60, 30, 80, 20, 90;

.@size = getarraysize(.@nums);
.@filtrado_idx = 0;

for (.@i = 0; @i < .@size; .@i++) {
	if (.@nums[.@i] > 50) {
		.@filtrado[.@filtrado_idx] = .@nums[.@i];
		.@filtrado_idx++;
	}
}

// .@filtrado: [60, 80, 90]
```

### 3. Mapear Array

```javascript
// Multiplicar todos por 2
setarray .@nums[0], 1, 2, 3, 4, 5;

.@size = getarraysize(.@nums);

for (.@i = 0; .@i < .@size; .@i++) {
	.@nums[.@i] *= 2;
}

// .@nums: [2, 4, 6, 8, 10]
```

---

## 📚 Resumo

Você aprendeu:

✅ **Operações básicas** - setarray, deletearray, copyarray  
✅ **Inventário** - Adicionar, remover, listar  
✅ **Ranking** - Ordenação (bubble sort)  
✅ **Array 2D simulado** - Conversão de índices  
✅ **Cache system** - Hit/miss, performance  
✅ **Busca binária** - O(log n)  
✅ **Filtrar e mapear** - Transformações  
✅ **Boas práticas** - Eficiência e organização  

### Checklist de Maestria

- [ ] Domino operações básicas de arrays?
- [ ] Sei ordenar arrays (bubble sort)?
- [ ] Consigo simular arrays 2D?
- [ ] Entendo busca linear vs binária?
- [ ] Implemento cache eficientemente?
- [ ] Filtro e transformo arrays?
- [ ] Sei quando usar cada técnica?

### Complexidade de Algoritmos

```
OPERAÇÃO           COMPLEXIDADE    EXEMPLO (n=1000)
════════           ════════════    ════════════════
Acesso direto      O(1)            1 operação
Busca linear       O(n)            1000 operações
Busca binária      O(log n)        10 operações
Bubble sort        O(n²)           1,000,000 ops
Insertion sort     O(n²)           1,000,000 ops
Quicksort          O(n log n)      10,000 ops

REGRA: Prefira menor complexidade!
```

### Templates

```javascript
// TEMPLATE: Buscar em array
.@size = getarraysize(.@array);
.@encontrado = -1;

for (.@i = 0; .@i < .@size; .@i++) {
	if (.@array[.@i] == .@valor) {
		.@encontrado = .@i;
		break;
	}
}

// TEMPLATE: Remover item
deletearray .@array[.@index], 1;

// TEMPLATE: Adicionar item
.@idx = getarraysize(.@array);
.@array[.@idx] = .@valor;

// TEMPLATE: Limpar array
deletearray .@array[0], getarraysize(.@array);

// TEMPLATE: Copiar array
copyarray .@dest[0], .@source[0], getarraysize(.@source);
```

---

**[→ Próxima Aula: Tratamento de Erros](aula-17-tratamento-erros.md)**

[← Aula Anterior](aula-15-recursao.md) | [Voltar ao Módulo](README.md)

