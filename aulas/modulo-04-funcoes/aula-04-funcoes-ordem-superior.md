# Aula 04: Funções de Ordem Superior - Callbacks e Estratégias

## 🎯 Objetivo da Aula

Entender funções de ordem superior (que recebem/retornam funções), implementar padrões callback no rAthena, criar sistemas de estratégia plugáveis, e construir frameworks flexíveis usando função como dados.

**Duração estimada:** 2h  
**Nível:** Avançado  
**Pré-requisito:** Aulas 01-03

---

## 📖 O Que São Funções de Ordem Superior?

**Funções de Ordem Superior** = Funções que recebem OUTRAS FUNÇÕES como parâmetro ou as retornam!

### Analogia do Mundo Real

```
FÁBRICA DE MÁQUINAS:

Máquina Normal:             Máquina de Ordem Superior:
═══════════════             ═══════════════════════════

[ENTRADA] → PROCESSA → [SAÍDA]    [ENTRADA + MÉTODO] → [SAÍDA]
                                             ↑
Exemplo:                            Método passado como parâmetro!
Café → [MOER] → Pó
                                   Café + [MOER] → Pó
                                   Café + [TORRAR] → Torrado
                                   Café + [EMBALAR] → Embalado

MESMA MÁQUINA, COMPORTAMENTOS DIFERENTES!
```

---

## 💡 Callbacks no rAthena (Simulado)

rAthena não tem funções de primeira classe, mas podemos simular com **strings de nome** + `callfunc`!

### Padrão Callback Básico

```javascript
//═══════════════════════════════════════════════════════════
// FUNÇÃO QUE RECEBE CALLBACK
//═══════════════════════════════════════════════════════════

function	script	ProcessarArray	{
	// Parâmetros:
	// 0: Nome do callback (string)
	// 1+: Array elements
	
	.@callback$ = getarg(0);
	
	// Processar cada elemento
	.@resultado = 0;
	.@idx = 1;
	
	while (getarg(.@idx, -999) != -999) {
		.@elemento = getarg(.@idx);
		
		// CHAMAR CALLBACK para cada elemento
		.@valor = callfunc(.@callback$, .@elemento);
		
		.@resultado += .@valor;
		.@idx++;
	}
	
	return .@resultado;
}

//═══════════════════════════════════════════════════════════
// CALLBACKS ESPECÍFICOS
//═══════════════════════════════════════════════════════════

function	script	Dobrar	{
	return getarg(0) * 2;
}

function	script	Quadrado	{
	.@n = getarg(0);
	return .@n * .@n;
}

function	script	Cubo	{
	.@n = getarg(0);
	return .@n * .@n * .@n;
}

//═══════════════════════════════════════════════════════════
// USO
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Callback Demo	4_M_SAGE_C	{
	
	mes "[Callback Demo]";
	mes "Processamento com callbacks!";
	next;
	
	// Array: [1, 2, 3, 4, 5]
	
	// ══════════════════════════════════════════════════════
	// CALLBACK: DOBRAR
	// ══════════════════════════════════════════════════════
	
	.@resultado1 = callfunc("ProcessarArray", "Dobrar", 1, 2, 3, 4, 5, -999);
	
	mes "[Callback Demo]";
	mes "^00FF00Dobrar:^000000";
	mes "Soma de [2, 4, 6, 8, 10]";
	mes "Resultado: ^FFD700" + .@resultado1 + "^000000";
	next;
	
	// ══════════════════════════════════════════════════════
	// CALLBACK: QUADRADO
	// ══════════════════════════════════════════════════════
	
	.@resultado2 = callfunc("ProcessarArray", "Quadrado", 1, 2, 3, 4, 5, -999);
	
	mes "[Callback Demo]";
	mes "^00FF00Quadrado:^000000";
	mes "Soma de [1, 4, 9, 16, 25]";
	mes "Resultado: ^FFD700" + .@resultado2 + "^000000";
	next;
	
	// ══════════════════════════════════════════════════════
	// CALLBACK: CUBO
	// ══════════════════════════════════════════════════════
	
	.@resultado3 = callfunc("ProcessarArray", "Cubo", 1, 2, 3, 4, 5, -999);
	
	mes "[Callback Demo]";
	mes "^00FF00Cubo:^000000";
	mes "Soma de [1, 8, 27, 64, 125]";
	mes "Resultado: ^FFD700" + .@resultado3 + "^000000";
	
	close;
}
```

**Poder do Callback:**

```
MESMA FUNÇÃO ProcessarArray:
├─ "Dobrar" → soma dobros
├─ "Quadrado" → soma quadrados
└─ "Cubo" → soma cubos

1 FUNÇÃO, N COMPORTAMENTOS!
```

---

## 📊 Exemplo 1: Sistema de Sorting com Estratégia

```javascript
//═══════════════════════════════════════════════════════════
// ORDENAÇÃO COM COMPARADOR CUSTOMIZÁVEL
//═══════════════════════════════════════════════════════════

function	script	OrdenarArray	{
	// Parâmetros:
	// 0: Nome do comparador
	// Usa arrays globais $sort_*
	
	.@comparador$ = getarg(0);
	.@size = getarraysize($sort_array);
	
	// Bubble Sort com comparador customizado
	for (.@i = 0; .@i < .@size - 1; .@i++) {
		for (.@j = 0; .@j < .@size - .@i - 1; .@j++) {
			// CHAMAR COMPARADOR
			.@deve_trocar = callfunc(.@comparador$, 
			                        $sort_array[.@j], 
			                        $sort_array[.@j + 1]);
			
			if (.@deve_trocar) {
				// Trocar
				.@temp = $sort_array[.@j];
				$sort_array[.@j] = $sort_array[.@j + 1];
				$sort_array[.@j + 1] = .@temp;
			}
		}
	}
	
	return;
}

//═══════════════════════════════════════════════════════════
// COMPARADORES
//═══════════════════════════════════════════════════════════

// Crescente
function	script	CompararCrescente	{
	.@a = getarg(0);
	.@b = getarg(1);
	return (.@a > .@b);  // Trocar se a > b
}

// Decrescente
function	script	CompararDecrescente	{
	.@a = getarg(0);
	.@b = getarg(1);
	return (.@a < .@b);  // Trocar se a < b
}

// Par primeiro
function	script	CompararParPrimeiro	{
	.@a = getarg(0);
	.@b = getarg(1);
	
	.@a_par = (.@a % 2 == 0);
	.@b_par = (.@b % 2 == 0);
	
	// Se a é ímpar e b é par, trocar
	if (!.@a_par && .@b_par) return 1;
	
	// Caso contrário, ordem crescente
	if (.@a_par == .@b_par) return (.@a > .@b);
	
	return 0;
}

//═══════════════════════════════════════════════════════════
// DEMONSTRAÇÃO
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Sort Demo	4_M_SAGE_A	{
	
	mes "[Sort Demo]";
	mes "Ordenação com estratégia!";
	next;
	
	// Array original
	setarray $sort_array[0], 5, 2, 8, 1, 9, 3, 7, 4, 6;
	
	mes "[Sort Demo]";
	mes "Array original:";
	mes "^FFD700[5, 2, 8, 1, 9, 3, 7, 4, 6]^000000";
	next;
	
	// ══════════════════════════════════════════════════════
	// ESTRATÉGIA 1: CRESCENTE
	// ══════════════════════════════════════════════════════
	
	setarray $sort_array[0], 5, 2, 8, 1, 9, 3, 7, 4, 6;
	callfunc("OrdenarArray", "CompararCrescente");
	
	.@resultado$ = "";
	for (.@i = 0; .@i < 9; .@i++) {
		.@resultado$ += $sort_array[.@i];
		if (.@i < 8) .@resultado$ += ", ";
	}
	
	mes "[Sort Demo]";
	mes "^00FF00Crescente:^000000";
	mes "[" + .@resultado$ + "]";
	next;
	
	// ══════════════════════════════════════════════════════
	// ESTRATÉGIA 2: DECRESCENTE
	// ══════════════════════════════════════════════════════
	
	setarray $sort_array[0], 5, 2, 8, 1, 9, 3, 7, 4, 6;
	callfunc("OrdenarArray", "CompararDecrescente");
	
	.@resultado$ = "";
	for (.@i = 0; .@i < 9; .@i++) {
		.@resultado$ += $sort_array[.@i];
		if (.@i < 8) .@resultado$ += ", ";
	}
	
	mes "[Sort Demo]";
	mes "^0000FFDecrescente:^000000";
	mes "[" + .@resultado$ + "]";
	next;
	
	// ══════════════════════════════════════════════════════
	// ESTRATÉGIA 3: PAR PRIMEIRO
	// ══════════════════════════════════════════════════════
	
	setarray $sort_array[0], 5, 2, 8, 1, 9, 3, 7, 4, 6;
	callfunc("OrdenarArray", "CompararParPrimeiro");
	
	.@resultado$ = "";
	for (.@i = 0; .@i < 9; .@i++) {
		.@resultado$ += $sort_array[.@i];
		if (.@i < 8) .@resultado$ += ", ";
	}
	
	mes "[Sort Demo]";
	mes "^FF00FFPar Primeiro:^000000";
	mes "[" + .@resultado$ + "]";
	
	close;
}
```

**Resultado:**

```
Original:       [5, 2, 8, 1, 9, 3, 7, 4, 6]
Crescente:      [1, 2, 3, 4, 5, 6, 7, 8, 9]
Decrescente:    [9, 8, 7, 6, 5, 4, 3, 2, 1]
Par Primeiro:   [2, 4, 6, 8, 1, 3, 5, 7, 9]
```

---

## 🎮 Exemplo 2: Sistema de Filtro

```javascript
//═══════════════════════════════════════════════════════════
// FILTRAR ARRAY COM PREDICADO
//═══════════════════════════════════════════════════════════

function	script	FiltrarArray	{
	// Parâmetros:
	// 0: Nome do predicado
	// Usa $filter_input e preenche $filter_output
	
	.@predicado$ = getarg(0);
	.@size_in = getarraysize($filter_input);
	
	// Limpar output
	deletearray $filter_output[0], getarraysize($filter_output);
	
	.@idx_out = 0;
	
	// Filtrar
	for (.@i = 0; .@i < .@size_in; .@i++) {
		.@elemento = $filter_input[.@i];
		
		// CHAMAR PREDICADO
		.@passa = callfunc(.@predicado$, .@elemento);
		
		if (.@passa) {
			$filter_output[.@idx_out] = .@elemento;
			.@idx_out++;
		}
	}
	
	return .@idx_out;  // Quantidade filtrada
}

//═══════════════════════════════════════════════════════════
// PREDICADOS
//═══════════════════════════════════════════════════════════

function	script	EhPar	{
	.@n = getarg(0);
	return (.@n % 2 == 0);
}

function	script	EhImpar	{
	.@n = getarg(0);
	return (.@n % 2 != 0);
}

function	script	MaiorQue50	{
	.@n = getarg(0);
	return (.@n > 50);
}

function	script	Multiplo5	{
	.@n = getarg(0);
	return (.@n % 5 == 0);
}

//═══════════════════════════════════════════════════════════
// DEMONSTRAÇÃO
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Filter Demo	4_M_SAGE_B	{
	
	mes "[Filter Demo]";
	mes "Sistema de filtros!";
	next;
	
	// Array de teste
	setarray $filter_input[0], 10, 23, 45, 50, 67, 75, 80, 91, 100;
	
	mes "[Filter Demo]";
	mes "Array original:";
	mes "^FFD700[10, 23, 45, 50, 67, 75, 80, 91, 100]^000000";
	next;
	
	// ══════════════════════════════════════════════════════
	// FILTRO: PARES
	// ══════════════════════════════════════════════════════
	
	.@count1 = callfunc("FiltrarArray", "EhPar");
	
	.@resultado$ = "[";
	for (.@i = 0; .@i < .@count1; .@i++) {
		.@resultado$ += $filter_output[.@i];
		if (.@i < .@count1 - 1) .@resultado$ += ", ";
	}
	.@resultado$ += "]";
	
	mes "[Filter Demo]";
	mes "^00FF00Apenas Pares:^000000";
	mes .@resultado$;
	next;
	
	// ══════════════════════════════════════════════════════
	// FILTRO: ÍMPARES
	// ══════════════════════════════════════════════════════
	
	.@count2 = callfunc("FiltrarArray", "EhImpar");
	
	.@resultado$ = "[";
	for (.@i = 0; .@i < .@count2; .@i++) {
		.@resultado$ += $filter_output[.@i];
		if (.@i < .@count2 - 1) .@resultado$ += ", ";
	}
	.@resultado$ += "]";
	
	mes "[Filter Demo]";
	mes "^0000FFApenas Ímpares:^000000";
	mes .@resultado$;
	next;
	
	// ══════════════════════════════════════════════════════
	// FILTRO: > 50
	// ══════════════════════════════════════════════════════
	
	.@count3 = callfunc("FiltrarArray", "MaiorQue50");
	
	.@resultado$ = "[";
	for (.@i = 0; .@i < .@count3; .@i++) {
		.@resultado$ += $filter_output[.@i];
		if (.@i < .@count3 - 1) .@resultado$ += ", ";
	}
	.@resultado$ += "]";
	
	mes "[Filter Demo]";
	mes "^FF00FFMaiores que 50:^000000";
	mes .@resultado$;
	next;
	
	// ══════════════════════════════════════════════════════
	// FILTRO: MÚLTIPLOS DE 5
	// ══════════════════════════════════════════════════════
	
	.@count4 = callfunc("FiltrarArray", "Multiplo5");
	
	.@resultado$ = "[";
	for (.@i = 0; .@i < .@count4; .@i++) {
		.@resultado$ += $filter_output[.@i];
		if (.@i < .@count4 - 1) .@resultado$ += ", ";
	}
	.@resultado$ += "]";
	
	mes "[Filter Demo]";
	mes "^FFD700Múltiplos de 5:^000000";
	mes .@resultado$;
	
	close;
}
```

---

## 🔢 Exemplo 3: Padrão Strategy (Comportamento Plugável)

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE COMBATE COM ESTRATÉGIA
//═══════════════════════════════════════════════════════════

function	script	Atacar	{
	// Parâmetros:
	// 0: Nome da estratégia de ataque
	// 1: ATK do atacante
	// 2: DEF do alvo
	
	.@estrategia$ = getarg(0);
	.@atk = getarg(1);
	.@def = getarg(2);
	
	// DELEGAR para estratégia específica
	.@dano = callfunc(.@estrategia$, .@atk, .@def);
	
	return .@dano;
}

//═══════════════════════════════════════════════════════════
// ESTRATÉGIAS DE ATAQUE
//═══════════════════════════════════════════════════════════

function	script	AtaqueNormal	{
	.@atk = getarg(0);
	.@def = getarg(1);
	
	.@dano = .@atk - (.@def / 2);
	
	if (.@dano < 1) .@dano = 1;
	
	return .@dano;
}

function	script	AtaqueCritico	{
	.@atk = getarg(0);
	.@def = getarg(1);
	
	// Ignora 50% da DEF e dobra dano
	.@dano = .@atk - (.@def / 4);
	.@dano *= 2;
	
	if (.@dano < 2) .@dano = 2;
	
	return .@dano;
}

function	script	AtaquePerfurante	{
	.@atk = getarg(0);
	.@def = getarg(1);
	
	// Ignora 100% da DEF
	.@dano = .@atk;
	
	return .@dano;
}

function	script	AtaqueMagico	{
	.@atk = getarg(0);  // Interpretado como MATK
	.@def = getarg(1);  // Interpretado como MDEF
	
	// Fórmula mágica
	.@dano = .@atk - (.@def / 3);
	
	// Dano mágico sempre pelo menos 50% do MATK
	if (.@dano < .@atk / 2) {
		.@dano = .@atk / 2;
	}
	
	return .@dano;
}

//═══════════════════════════════════════════════════════════
// SISTEMA DE COMBATE
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Arena de Combate	4_M_KNIGHT	{
	
	mes "[Arena de Combate]";
	mes "Escolha seu tipo de ataque:";
	next;
	
	.@escolha = select(
		"Ataque Normal:" +
		"Ataque Crítico:" +
		"Ataque Perfurante:" +
		"Ataque Mágico"
	);
	
	// Determinar estratégia
	switch (.@escolha) {
		case 1: .@estrategia$ = "AtaqueNormal"; break;
		case 2: .@estrategia$ = "AtaqueCritico"; break;
		case 3: .@estrategia$ = "AtaquePerfurante"; break;
		case 4: .@estrategia$ = "AtaqueMagico"; break;
	}
	
	// Stats
	.@seu_atk = 150;
	.@inimigo_def = 50;
	
	// ══════════════════════════════════════════════════════
	// EXECUTAR ATAQUE COM ESTRATÉGIA
	// ══════════════════════════════════════════════════════
	
	.@dano = callfunc("Atacar", .@estrategia$, .@seu_atk, .@inimigo_def);
	
	specialeffect2 EF_HIT1;
	
	mes "[Arena de Combate]";
	mes "^FFD700═══ RESULTADO ═══^000000";
	mes " ";
	mes "Estratégia: ^00FF00" + .@estrategia$ + "^000000";
	mes "Seu ATK: " + .@seu_atk;
	mes "DEF Inimigo: " + .@inimigo_def;
	mes " ";
	mes "^FF0000Dano causado: " + .@dano + "^000000";
	
	close;
}
```

**Padrão Strategy:**

```
ATACAR (contexto)
    ↓
Delega para →  AtaqueNormal
                AtaqueCritico
                AtaquePerfurante
                AtaqueMagico

Vantagens:
✅ Fácil adicionar novas estratégias
✅ Código limpo e modular
✅ Cada estratégia é independente
✅ Mudança de comportamento em runtime
```

---

## 📚 Padrões Avançados

### 1. Map (Transformar)

```javascript
function	script	MapArray	{
	.@funcao$ = getarg(0);
	// Usa $map_input, preenche $map_output
	
	.@size = getarraysize($map_input);
	deletearray $map_output[0], getarraysize($map_output);
	
	for (.@i = 0; .@i < .@size; .@i++) {
		$map_output[.@i] = callfunc(.@funcao$, $map_input[.@i]);
	}
	
	return .@size;
}
```

### 2. Reduce (Acumular)

```javascript
function	script	ReduceArray	{
	.@funcao$ = getarg(0);
	.@inicial = getarg(1, 0);
	// Usa $reduce_array
	
	.@acumulador = .@inicial;
	.@size = getarraysize($reduce_array);
	
	for (.@i = 0; .@i < .@size; .@i++) {
		.@acumulador = callfunc(.@funcao$, .@acumulador, $reduce_array[.@i]);
	}
	
	return .@acumulador;
}
```

### 3. Pipeline (Composição)

```javascript
function	script	Pipeline	{
	// Recebe valor e lista de funções
	.@valor = getarg(0);
	.@funcao1$ = getarg(1, "");
	.@funcao2$ = getarg(2, "");
	.@funcao3$ = getarg(3, "");
	
	// Aplicar funções em sequência
	if (.@funcao1$ != "") {
		.@valor = callfunc(.@funcao1$, .@valor);
	}
	
	if (.@funcao2$ != "") {
		.@valor = callfunc(.@funcao2$, .@valor);
	}
	
	if (.@funcao3$ != "") {
		.@valor = callfunc(.@funcao3$, .@valor);
	}
	
	return .@valor;
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **Funções de ordem superior** - Funções como parâmetros  
✅ **Callbacks** - Comportamento injetável  
✅ **Strategy Pattern** - Estratégias plugáveis  
✅ **Filter** - Filtrar arrays com predicados  
✅ **Map/Reduce** - Transformações funcionais  
✅ **Composição** - Pipeline de funções  
✅ **Flexibilidade** - Código adaptável  
✅ **Modularidade** - Separação de concerns  

### Checklist de Maestria

- [ ] Uso callbacks apropriadamente?
- [ ] Implemento padrão Strategy?
- [ ] Crio funções genéricas com comportamento injetável?
- [ ] Documento qual callback é esperado?
- [ ] Valido nome de função antes de chamar?
- [ ] Uso composição quando apropriado?
- [ ] Mantenho funções callback simples?

### Boas Práticas

```
✅ Nome de callback como string
✅ Documente assinatura esperada do callback
✅ Valide existência da função
✅ Use convenções de nomenclatura
✅ Callbacks devem ser funções puras (sem side effects)
✅ Forneça callbacks padrão
✅ Teste cada callback independentemente
```

### Padrões de Uso

```
QUANDO USAR:

✅ Comportamento variável
   - Ordenação customizada
   - Validação plugável
   - Estratégias de ataque

✅ Extensibilidade
   - Sistema de plugins
   - Event handlers
   - Filtros dinâmicos

✅ Separação de concerns
   - Lógica vs implementação
   - Framework vs aplicação
   - Genérico vs específico
```

---

**[→ Próxima Aula: Biblioteca de Funções Úteis](aula-05-biblioteca-funcoes.md)**

[← Aula Anterior](aula-03-recursao.md) | [Voltar ao Módulo](README.md)

