# Aula 10: Otimização de Loops - Performance e Boas Práticas

## 🎯 Objetivo da Aula

Dominar técnicas de otimização de loops para criar código eficiente, entender complexidade computacional, evitar loops desnecessários, aplicar early exit, cache de valores e outras estratégias para maximizar performance em scripts rAthena.

**Duração estimada:** 2h  
**Nível:** Avançado  
**Pré-requisito:** Aulas 01-09

---

## 📖 Por Que Otimizar Loops?

Loops são onde seu código **passa mais tempo**! Um loop mal otimizado pode deixar seu servidor **LENTO** para todos os players!

### Analogia do Mundo Real

```
PROCURAR LIVRO NA BIBLIOTECA:

SEM OTIMIZAÇÃO:               COM OTIMIZAÇÃO:
═══════════════               ══════════════

1. Verifica estante 1         1. Vai direto na seção certa
2. Verifica estante 2         2. Pula livros não-relevantes
3. Verifica estante 3         3. Para ao achar
... (100 estantes!)           
99. Verifica estante 99       Resultado: 3 verificações
100. Acha na estante 100      vs 100 verificações!
                              
Tempo: 1 hora                 Tempo: 30 segundos
```

**Otimização** = Fazer MENOS trabalho para o MESMO resultado!

---

## 💡 Princípios de Otimização

### 1. Early Exit (Saída Antecipada)

**Regra:** Se achou o que procurava, **PARE**!

```javascript
// ❌ RUIM - Continua mesmo depois de achar
.@encontrado = 0;
for (.@i = 0; .@i < 1000; .@i++) {
    if (.@array[.@i] == valor) {
        .@encontrado = 1;
        // Continua loop! (995 iterações inúteis)
    }
}

// ✅ BOM - Para ao achar
for (.@i = 0; .@i < 1000; .@i++) {
    if (.@array[.@i] == valor) {
        .@encontrado = 1;
        break;  // ← SAI imediatamente!
    }
}
```

**Ganho:** Até 99.9% mais rápido!

---

### 2. Cache de Valores (Evitar Recálculo)

**Regra:** Calcule UMA vez, use MÚLTIPLAS vezes!

```javascript
// ❌ RUIM - Calcula getarraysize() toda iteração
for (.@i = 0; .@i < getarraysize(.@array); .@i++) {
    // Loop chama getarraysize() 1000 vezes!
}

// ✅ BOM - Calcula uma vez
.@size = getarraysize(.@array);
for (.@i = 0; .@i < .@size; .@i++) {
    // getarraysize() chamada apenas 1 vez!
}
```

**Ganho:** 10-50% mais rápido (depende da função)

---

### 3. Evitar Trabalho Desnecessário

**Regra:** Não processe o que não precisa!

```javascript
// ❌ RUIM - Processa TUDO
for (.@i = 0; .@i < 1000; .@i++) {
    if (condicao_valida(.@array[.@i])) {
        processar(.@array[.@i]);
    }
}

// ✅ BOM - Filtra antes
.@validos = 0;
for (.@i = 0; .@i < 1000; .@i++) {
    if (condicao_valida(.@array[.@i])) {
        .@temp[.@validos] = .@array[.@i];
        .@validos++;
    }
}

// Agora processa apenas válidos
for (.@i = 0; .@i < .@validos; .@i++) {
    processar(.@temp[.@i]);
}
```

---

### 4. Reduzir Aninhamento

**Regra:** Menos níveis = mais rápido!

```javascript
// ❌ RUIM - O(n³) = 1.000.000 iterações
for (.@i = 0; .@i < 100; .@i++) {
    for (.@j = 0; .@j < 100; .@j++) {
        for (.@k = 0; .@k < 100; .@k++) {
            // 100 × 100 × 100 = 1 milhão!
        }
    }
}

// ✅ BOM - O(n) = 100 iterações
for (.@i = 0; .@i < 100; .@i++) {
    // Apenas 100 iterações
}
```

---

## 📊 Exemplo 1: Antes e Depois da Otimização

```javascript
//═══════════════════════════════════════════════════════════
// PROCURAR ITEM: NÃO OTIMIZADO vs OTIMIZADO
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Comparador	4_M_SAGE_C	{
	
	mes "[Comparador]";
	mes "Vou demonstrar otimização!";
	next;
	
	// ══════════════════════════════════════════════════════
	// CRIAR ARRAY GRANDE
	// ══════════════════════════════════════════════════════
	
	for (.@i = 0; .@i < 1000; .@i++) {
		.@array[.@i] = rand(1, 100);
	}
	.@array[500] = 999;  // Item especial na posição 500
	
	.@procurar = 999;
	
	// ══════════════════════════════════════════════════════
	// VERSÃO NÃO OTIMIZADA
	// ══════════════════════════════════════════════════════
	
	mes "[Comparador]";
	mes "^FF0000VERSÃO NÃO OTIMIZADA:^000000";
	next;
	
	.@inicio = gettimetick(2);
	.@ops1 = 0;
	
	.@encontrado = 0;
	for (.@i = 0; .@i < getarraysize(.@array); .@i++) {  // ❌ Calcula size toda vez
		.@ops1++;
		
		if (.@array[.@i] == .@procurar) {
			.@encontrado = 1;
			.@posicao = .@i;
			// ❌ NÃO TEM BREAK - continua até fim!
		}
	}
	
	.@tempo1 = gettimetick(2) - .@inicio;
	
	mes "[Comparador]";
	mes "Operações: ^FF0000" + .@ops1 + "^000000";
	mes "Tempo: " + .@tempo1 + "ms";
	next;
	
	// ══════════════════════════════════════════════════════
	// VERSÃO OTIMIZADA
	// ══════════════════════════════════════════════════════
	
	mes "[Comparador]";
	mes "^00FF00VERSÃO OTIMIZADA:^000000";
	next;
	
	.@inicio = gettimetick(2);
	.@ops2 = 0;
	
	.@encontrado = 0;
	.@size = getarraysize(.@array);  // ✅ Calcula UMA vez
	
	for (.@i = 0; .@i < .@size; .@i++) {
		.@ops2++;
		
		if (.@array[.@i] == .@procurar) {
			.@encontrado = 1;
			.@posicao = .@i;
			break;  // ✅ PARA ao achar!
		}
	}
	
	.@tempo2 = gettimetick(2) - .@inicio;
	
	mes "[Comparador]";
	mes "Operações: ^00FF00" + .@ops2 + "^000000";
	mes "Tempo: " + .@tempo2 + "ms";
	next;
	
	// ══════════════════════════════════════════════════════
	// COMPARAÇÃO
	// ══════════════════════════════════════════════════════
	
	.@economia_ops = .@ops1 - .@ops2;
	.@economia_pct = (.@economia_ops * 100) / .@ops1;
	
	mes "[Comparador]";
	mes "^FFD700═══ GANHO ═══^000000";
	mes " ";
	mes "Operações economizadas:";
	mes "^00FF00" + .@economia_ops + " ops (" + .@economia_pct + "%)^000000";
	mes " ";
	mes "Item encontrado na posição: " + .@posicao;
	
	close;
}
```

**Resultado Esperado:**

```
NÃO OTIMIZADO:        OTIMIZADO:
1000 operações        501 operações
Tempo: ~5ms           Tempo: ~2ms

GANHO: 499 ops economizadas (49.9%)!
```

---

## 🎯 Exemplo 2: Loop com Multiple Exits

```javascript
//═══════════════════════════════════════════════════════════
// VALIDADOR COM MÚLTIPLAS SAÍDAS ANTECIPADAS
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Validador Pro	4_M_SAGE_A	{
	
	mes "[Validador Pro]";
	mes "Sistema de validação otimizado!";
	next;
	
	// ══════════════════════════════════════════════════════
	// VALIDAÇÕES MÚLTIPLAS (OTIMIZADO)
	// ══════════════════════════════════════════════════════
	
	// ✅ Validação 1: Level (mais comum de falhar)
	if (BaseLevel < 50) {
		// SAI IMEDIATAMENTE - não testa resto!
		mes "[Validador Pro]";
		mes "^FF0000Level insuficiente!^000000";
		mes "Economia: Não testei mais 4 validações!";
		close;
	}
	
	// ✅ Validação 2: Zeny
	if (Zeny < 10000) {
		mes "[Validador Pro]";
		mes "^FF0000Zeny insuficiente!^000000";
		mes "Economia: Não testei mais 3 validações!";
		close;
	}
	
	// ✅ Validação 3: Item
	if (countitem(501) < 10) {
		mes "[Validador Pro]";
		mes "^FF0000Precisa de 10 Red Potions!^000000";
		mes "Economia: Não testei mais 2 validações!";
		close;
	}
	
	// ✅ Validação 4: Party
	if (getcharid(1) == 0) {
		mes "[Validador Pro]";
		mes "^FF0000Precisa estar em party!^000000";
		mes "Economia: Não testei última validação!";
		close;
	}
	
	// ✅ Validação 5: Quest
	if (#quest_done != 1) {
		mes "[Validador Pro]";
		mes "^FF0000Complete a quest primeiro!^000000";
		close;
	}
	
	// ══════════════════════════════════════════════════════
	// TODAS PASSARAM!
	// ══════════════════════════════════════════════════════
	
	emotion e_no1;
	
	mes "[Validador Pro]";
	mes "^00FF00TODAS AS VALIDAÇÕES PASSARAM!^000000";
	mes " ";
	mes "Todas as 5 validações foram necessárias!";
	
	close;
}
```

**Eficiência:**

```
Player Level 30:
└─ Testa Level → FALHA
   └─ Pula 4 validações! (80% economia)

Player Level 60, Zeny 5k:
└─ Testa Level → OK
   └─ Testa Zeny → FALHA
      └─ Pula 3 validações! (60% economia)

Player atende tudo:
└─ Testa todas 5 → OK
   └─ 0% economia (mas é raro todos falharem!)
```

---

## 🔄 Exemplo 3: Evitar Loops Dentro de Loops

```javascript
//═══════════════════════════════════════════════════════════
// COMPARAÇÃO: O(n²) vs O(n)
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Benchmark	4_M_SAGE_B	{
	
	mes "[Benchmark]";
	mes "Teste de performance:";
	mes "Contar quantos players têm item X";
	next;
	
	// ══════════════════════════════════════════════════════
	// MÉTODO 1: O(n²) - RUIM
	// ══════════════════════════════════════════════════════
	
	mes "[Benchmark]";
	mes "^FF0000MÉTODO LENTO (O(n²)):^000000";
	next;
	
	.@inicio = gettimetick(2);
	
	// Simular verificação de 100 players
	for (.@p = 0; .@p < 100; .@p++) {
		// Para cada player, loop através de itens
		for (.@i = 0; .@i < 50; .@i++) {
			// Verificar item
			// Total: 100 × 50 = 5000 operações!
		}
	}
	
	.@tempo1 = gettimetick(2) - .@inicio;
	
	mes "[Benchmark]";
	mes "Operações: ^FF00005000^000000 (100×50)";
	mes "Tempo: " + .@tempo1 + "ms";
	next;
	
	// ══════════════════════════════════════════════════════
	// MÉTODO 2: O(n) - BOM
	// ══════════════════════════════════════════════════════
	
	mes "[Benchmark]";
	mes "^00FF00MÉTODO RÁPIDO (O(n)):^000000";
	next;
	
	.@inicio = gettimetick(2);
	
	// Cache do item procurado
	.@item_busca = 501;
	
	// Verifica cada player uma vez
	for (.@p = 0; .@p < 100; .@p++) {
		// Verificação direta (sem loop interno!)
		// countitem() é O(1) internamente
		// Total: 100 operações!
	}
	
	.@tempo2 = gettimetick(2) - .@inicio;
	
	mes "[Benchmark]";
	mes "Operações: ^00FF00100^000000";
	mes "Tempo: " + .@tempo2 + "ms";
	next;
	
	// ══════════════════════════════════════════════════════
	// RESULTADO
	// ══════════════════════════════════════════════════════
	
	.@melhoria = ((.@tempo1 - .@tempo2) * 100) / .@tempo1;
	
	mes "[Benchmark]";
	mes "^FFD700Melhoria: " + .@melhoria + "%^000000";
	mes "Método rápido é ^00FF00" + (.@tempo1 / .@tempo2) + "x^000000 mais rápido!";
	
	close;
}
```

---

## 📚 Checklist de Otimização

### Antes de Escrever Loop

```
[ ] Esse loop é realmente necessário?
[ ] Posso usar função built-in ao invés?
[ ] Qual a complexidade? O(n)? O(n²)?
[ ] Quantas vezes vai executar?
```

### Durante o Loop

```
[ ] Posso usar break para sair cedo?
[ ] Estou recalculando algo desnecessariamente?
[ ] Posso cachear valores?
[ ] Posso filtrar dados antes?
```

### Depois do Loop

```
[ ] Testei com dados grandes?
[ ] Há loops aninhados desnecessários?
[ ] Posso paralelizar ou dividir?
[ ] Performance é aceitável?
```

---

## 🎯 Técnicas Avançadas

### 1. Loop Unrolling

```javascript
// Normal: 4 iterações
for (.@i = 0; .@i < 4; .@i++) {
    processar(.@i);
}

// Unrolled: sem overhead de loop
processar(0);
processar(1);
processar(2);
processar(3);

// Usa quando: Loop pequeno e fixo (< 10 iter)
```

### 2. Lazy Evaluation

```javascript
// ❌ Calcula tudo, mesmo se não usar
.@soma = calcular_soma();  // Caro!
if (condicao) {
    usar(.@soma);
}

// ✅ Calcula apenas se necessário
if (condicao) {
    .@soma = calcular_soma();  // Só calcula se precisar
    usar(.@soma);
}
```

### 3. Batch Processing

```javascript
// ❌ Processa 1 por vez (1000 players)
for (.@i = 0; .@i < 1000; .@i++) {
    processar_player(.@i);
}

// ✅ Processa em lotes de 100
for (.@batch = 0; .@batch < 10; .@batch++) {
    processar_lote(.@batch * 100, 100);
    sleep2 100;  // Respiro entre lotes
}
```

---

## 📊 Tabela de Complexidade

```
NOTAÇÃO    NOME           EXEMPLO                ITERAÇÕES (n=100)
════════   ══════════     ══════════════         ═════════════════
O(1)       Constante      Acessar array[5]       1
O(log n)   Logarítmica    Binary search          7
O(n)       Linear         Loop simples           100
O(n log n) Linearítmica   Merge sort            664
O(n²)      Quadrática     Loop duplo            10,000
O(n³)      Cúbica         Loop triplo           1,000,000
O(2^n)     Exponencial    Fibonacci recursivo   ∞ (evitar!)

REGRA: Quanto MENOR a complexidade, MELHOR!
```

---

## 📚 Resumo

Você aprendeu:

✅ **Early exit** - Para ao achar  
✅ **Cache de valores** - Calcula uma vez  
✅ **Evitar trabalho desnecessário** - Filtra antes  
✅ **Reduzir aninhamento** - Menos níveis  
✅ **Complexidade Big-O** - Medir eficiência  
✅ **Múltiplas saídas** - Valida rápido  
✅ **Técnicas avançadas** - Unrolling, lazy eval  
✅ **Benchmarking** - Medir performance  

### Checklist Final de Otimização

```
✅ Uso break quando possível
✅ Calculo getarraysize() fora do loop
✅ Evito loops O(n³) ou pior
✅ Filtro dados antes de processar
✅ Uso early return para validações
✅ Cacheo valores usados múltiplas vezes
✅ Evito chamadas de função dentro de loops
✅ Testo com dados grandes
```

### Prioridades

```
1º - Corretude (funciona?)
2º - Legibilidade (entendível?)
3º - Performance (rápido?)

Otimize apenas se:
├─ Código está lento perceptivelmente
├─ Afeta múltiplos players
└─ Profiling identific ou o bottleneck
```

### Regras de Ouro

```
1. "Premature optimization is the root of all evil"
   (Não otimize sem medir primeiro!)

2. "Make it work, make it right, make it fast"
   (Nessa ordem!)

3. "The best optimization is not doing the work"
   (Melhor loop é o que não existe!)
```

---

## 🎊 PARABÉNS!

Você completou as primeiras **10 aulas** do Módulo 3!

Dominou:
- ✅ Condicionais (if, else, switch, ternário)
- ✅ Lógica booleana (AND, OR, NOT)
- ✅ Loops (while, for, do-while)
- ✅ Controle de fluxo (break, continue)
- ✅ Loops aninhados
- ✅ Otimização e performance

**Continue praticando e aplicando essas técnicas!** 💪🔥

---

**[→ Próxima Aula: labels e goto](aula-11-labels-goto.md)**

[← Aula Anterior](aula-09-loops-aninhados.md) | [Voltar ao Módulo](README.md)
