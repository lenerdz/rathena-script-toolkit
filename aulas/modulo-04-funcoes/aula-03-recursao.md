# Aula 03: Recursão - Funções que Chamam a Si Mesmas

## 🎯 Objetivo da Aula

Dominar recursão, entender a pilha de chamadas (call stack), implementar algoritmos recursivos clássicos, criar soluções elegantes para problemas complexos, e saber quando usar recursão vs iteração no rAthena.

**Duração estimada:** 2h30  
**Nível:** Avançado  
**Pré-requisito:** Aulas 01-02

---

## 📖 O Que É Recursão?

**Recursão** = Função que **chama a si mesma** para resolver um problema menor!

### Analogia do Mundo Real

```
BONECAS RUSSAS (MATRYOSHKA):

┌─────────────┐
│   Grande    │  "Abra a próxima boneca"
│ ┌─────────┐ │    ↓
│ │  Média  │ │  "Abra a próxima boneca"
│ │ ┌─────┐ │ │    ↓
│ │ │Pequena│ │ │  "Abra a próxima boneca"
│ │ │ ┌─┐ │ │ │    ↓
│ │ │ │•│ │ │ │  "Fim! Não há mais bonecas"
│ │ │ └─┘ │ │ │    ↑
│ │ └─────┘ │ │  Volta montando...
│ └─────────┘ │
└─────────────┘

Cada boneca repete a MESMA ação:
1. Se tem boneca dentro → Abrir e repetir
2. Se não tem → Parar (caso base)
```

---

## 💡 Anatomia de uma Função Recursiva

### Componentes Essenciais

```javascript
function	script	FuncaoRecursiva	{
	// ══════════════════════════════════════════════════════
	// 1. CASO BASE (Condição de parada)
	// ══════════════════════════════════════════════════════
	
	if (condicao_parada) {
		return valor_base;
	}
	
	// ══════════════════════════════════════════════════════
	// 2. CHAMADA RECURSIVA (Problema menor)
	// ══════════════════════════════════════════════════════
	
	.@resultado = callfunc("FuncaoRecursiva", parametro_menor);
	
	// ══════════════════════════════════════════════════════
	// 3. PROCESSAMENTO (Combinar resultados)
	// ══════════════════════════════════════════════════════
	
	return resultado_final;
}
```

**SEM caso base = LOOP INFINITO!** ⚠️

---

## 📊 Exemplo 1: Fatorial (Clássico)

```javascript
//═══════════════════════════════════════════════════════════
// FATORIAL RECURSIVO
// n! = n × (n-1)!
//═══════════════════════════════════════════════════════════

function	script	Fatorial	{
	.@n = getarg(0);
	
	// ══════════════════════════════════════════════════════
	// CASO BASE: 0! = 1, 1! = 1
	// ══════════════════════════════════════════════════════
	
	if (.@n <= 1) {
		return 1;
	}
	
	// ══════════════════════════════════════════════════════
	// CASO RECURSIVO: n! = n × (n-1)!
	// ══════════════════════════════════════════════════════
	
	.@resultado = .@n * callfunc("Fatorial", .@n - 1);
	
	return .@resultado;
}

//═══════════════════════════════════════════════════════════
// DEMONSTRAÇÃO
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Fatorial Demo	4_M_SAGE_C	{
	
	mes "[Fatorial Demo]";
	mes "Calcular fatorial!";
	mes " ";
	mes "Digite um número (1-10):";
	input .@num, 1, 10;
	
	// Calcular
	.@resultado = callfunc("Fatorial", .@num);
	
	mes "[Fatorial Demo]";
	mes "^00FF00" + .@num + "! = " + .@resultado + "^000000";
	next;
	
	// Mostrar passo a passo
	mes "[Fatorial Demo]";
	mes "^FFD700═══ PASSO A PASSO ═══^000000";
	mes " ";
	mes "Fatorial(" + .@num + ")";
	
	for (.@i = .@num; .@i >= 1; .@i--) {
		if (.@i == .@num) {
			mes "= " + .@i + " × Fatorial(" + (.@i - 1) + ")";
		}
		else if (.@i > 1) {
			mes "= " + .@i + " × ...";
		}
		else {
			mes "= 1 (caso base)";
		}
	}
	
	close;
}
```

**Visualização da Pilha:**

```
Fatorial(5):

CHAMADAS (Empilhando):        RETORNOS (Desempilhando):
═══════════════════           ═══════════════════════════

Fatorial(5)                   Fatorial(5) = 5 × 24 = 120
  ↓                                ↑
Fatorial(4)                   Fatorial(4) = 4 × 6 = 24
  ↓                                ↑
Fatorial(3)                   Fatorial(3) = 3 × 2 = 6
  ↓                                ↑
Fatorial(2)                   Fatorial(2) = 2 × 1 = 2
  ↓                                ↑
Fatorial(1) → return 1        Fatorial(1) = 1 (base)

5 chamadas empilhadas         5 retornos desempilhando
```

---

## 🎮 Exemplo 2: Fibonacci (Recursão Múltipla)

```javascript
//═══════════════════════════════════════════════════════════
// FIBONACCI RECURSIVO
// F(n) = F(n-1) + F(n-2)
//═══════════════════════════════════════════════════════════

function	script	Fibonacci	{
	.@n = getarg(0);
	
	// ══════════════════════════════════════════════════════
	// CASOS BASE
	// ══════════════════════════════════════════════════════
	
	if (.@n == 0) return 0;
	if (.@n == 1) return 1;
	
	// ══════════════════════════════════════════════════════
	// CASO RECURSIVO: F(n) = F(n-1) + F(n-2)
	// ══════════════════════════════════════════════════════
	
	.@fib1 = callfunc("Fibonacci", .@n - 1);
	.@fib2 = callfunc("Fibonacci", .@n - 2);
	
	return .@fib1 + .@fib2;
}

//═══════════════════════════════════════════════════════════
// FIBONACCI OTIMIZADO (Memoization)
//═══════════════════════════════════════════════════════════

function	script	FibonacciMemo	{
	.@n = getarg(0);
	
	// Verificar cache
	if ($fib_cache[.@n] != 0 || .@n == 0) {
		return $fib_cache[.@n];
	}
	
	// Casos base
	if (.@n == 1) {
		$fib_cache[1] = 1;
		return 1;
	}
	
	// Recursão com cache
	.@resultado = callfunc("FibonacciMemo", .@n - 1) + 
	              callfunc("FibonacciMemo", .@n - 2);
	
	$fib_cache[.@n] = .@resultado;
	
	return .@resultado;
}

//═══════════════════════════════════════════════════════════
// COMPARAÇÃO DE PERFORMANCE
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Fibonacci Demo	4_M_SAGE_A	{
	
	mes "[Fibonacci Demo]";
	mes "Calcular Fibonacci!";
	mes " ";
	mes "Digite n (1-20):";
	input .@n, 1, 20;
	
	// ══════════════════════════════════════════════════════
	// VERSÃO RECURSIVA PURA
	// ══════════════════════════════════════════════════════
	
	mes "[Fibonacci Demo]";
	mes "Calculando (versão recursiva)...";
	
	.@inicio = gettimetick(2);
	.@resultado1 = callfunc("Fibonacci", .@n);
	.@tempo1 = gettimetick(2) - .@inicio;
	
	next;
	
	mes "[Fibonacci Demo]";
	mes "Resultado: ^00FF00" + .@resultado1 + "^000000";
	mes "Tempo: " + .@tempo1 + "ms";
	next;
	
	// ══════════════════════════════════════════════════════
	// VERSÃO COM MEMOIZATION
	// ══════════════════════════════════════════════════════
	
	// Limpar cache
	deletearray $fib_cache[0], getarraysize($fib_cache);
	
	mes "[Fibonacci Demo]";
	mes "Calculando (versão otimizada)...";
	
	.@inicio = gettimetick(2);
	.@resultado2 = callfunc("FibonacciMemo", .@n);
	.@tempo2 = gettimetick(2) - .@inicio;
	
	next;
	
	mes "[Fibonacci Demo]";
	mes "Resultado: ^00FF00" + .@resultado2 + "^000000";
	mes "Tempo: " + .@tempo2 + "ms";
	next;
	
	// ══════════════════════════════════════════════════════
	// COMPARAÇÃO
	// ══════════════════════════════════════════════════════
	
	.@economia = 0;
	if (.@tempo1 > 0) {
		.@economia = ((.@tempo1 - .@tempo2) * 100) / .@tempo1;
	}
	
	mes "[Fibonacci Demo]";
	mes "^FFD700═══ COMPARAÇÃO ═══^000000";
	mes " ";
	mes "Recursão pura: " + .@tempo1 + "ms";
	mes "Com cache: " + .@tempo2 + "ms";
	mes " ";
	mes "^00FF00Economia: " + .@economia + "%^000000";
	
	close;
}
```

**Árvore de Recursão (Fibonacci):**

```
Fibonacci(5):

                    F(5)
                   /    \
                 F(4)    F(3)
                /  \     /  \
              F(3) F(2) F(2) F(1)
              / \   / \  / \
            F(2)F(1)F(1)F(0)F(1)F(0)
            / \
          F(1)F(0)

15 chamadas para calcular F(5)!
(Muita duplicação sem cache)

Com MEMOIZATION:
F(5) → calcula F(4), F(3), F(2), F(1), F(0) uma vez
     → reutiliza valores do cache
     → Apenas 6 chamadas!
```

---

## 🔢 Exemplo 3: Potência Recursiva

```javascript
//═══════════════════════════════════════════════════════════
// POTÊNCIA RECURSIVA (Exponenciação)
// base^exp = base × base^(exp-1)
//═══════════════════════════════════════════════════════════

function	script	Potencia	{
	.@base = getarg(0);
	.@exp = getarg(1);
	
	// ══════════════════════════════════════════════════════
	// CASO BASE: base^0 = 1
	// ══════════════════════════════════════════════════════
	
	if (.@exp == 0) {
		return 1;
	}
	
	// ══════════════════════════════════════════════════════
	// CASO BASE: base^1 = base
	// ══════════════════════════════════════════════════════
	
	if (.@exp == 1) {
		return .@base;
	}
	
	// ══════════════════════════════════════════════════════
	// CASO RECURSIVO: base^exp = base × base^(exp-1)
	// ══════════════════════════════════════════════════════
	
	return .@base * callfunc("Potencia", .@base, .@exp - 1);
}

//═══════════════════════════════════════════════════════════
// POTÊNCIA OTIMIZADA (Exponenciação Rápida)
// Se exp é par: base^exp = (base^2)^(exp/2)
// Se exp é ímpar: base^exp = base × base^(exp-1)
//═══════════════════════════════════════════════════════════

function	script	PotenciaRapida	{
	.@base = getarg(0);
	.@exp = getarg(1);
	
	// Caso base
	if (.@exp == 0) return 1;
	if (.@exp == 1) return .@base;
	
	// Se expoente é par
	if (.@exp % 2 == 0) {
		.@metade = callfunc("PotenciaRapida", .@base, .@exp / 2);
		return .@metade * .@metade;
	}
	// Se expoente é ímpar
	else {
		return .@base * callfunc("PotenciaRapida", .@base, .@exp - 1);
	}
}

//═══════════════════════════════════════════════════════════
// DEMONSTRAÇÃO
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Potência Demo	4_M_SAGE_B	{
	
	mes "[Potência Demo]";
	mes "Calcular base^expoente!";
	next;
	
	mes "[Potência Demo]";
	mes "Base:";
	input .@base, 1, 10;
	
	mes "[Potência Demo]";
	mes "Expoente:";
	input .@exp, 0, 10;
	
	// ══════════════════════════════════════════════════════
	// MÉTODO 1: RECURSÃO SIMPLES
	// ══════════════════════════════════════════════════════
	
	.@inicio1 = gettimetick(2);
	.@resultado1 = callfunc("Potencia", .@base, .@exp);
	.@tempo1 = gettimetick(2) - .@inicio1;
	
	mes "[Potência Demo]";
	mes "^00FF00Recursão Simples:^000000";
	mes .@base + "^" + .@exp + " = " + .@resultado1;
	mes "Tempo: " + .@tempo1 + "ms";
	next;
	
	// ══════════════════════════════════════════════════════
	// MÉTODO 2: EXPONENCIAÇÃO RÁPIDA
	// ══════════════════════════════════════════════════════
	
	.@inicio2 = gettimetick(2);
	.@resultado2 = callfunc("PotenciaRapida", .@base, .@exp);
	.@tempo2 = gettimetick(2) - .@inicio2;
	
	mes "[Potência Demo]";
	mes "^FFD700Exponenciação Rápida:^000000";
	mes .@base + "^" + .@exp + " = " + .@resultado2;
	mes "Tempo: " + .@tempo2 + "ms";
	next;
	
	// ══════════════════════════════════════════════════════
	// COMPARAÇÃO
	// ══════════════════════════════════════════════════════
	
	mes "[Potência Demo]";
	mes "^FFD700═══ COMPLEXIDADE ═══^000000";
	mes " ";
	mes "Simples: O(n) = " + .@exp + " chamadas";
	
	// Calcular log2(exp) aproximadamente
	.@rapida = 0;
	.@temp = .@exp;
	while (.@temp > 0) {
		.@temp /= 2;
		.@rapida++;
	}
	
	mes "Rápida: O(log n) ≈ " + .@rapida + " chamadas";
	
	close;
}
```

**Comparação de Complexidade:**

```
2^10 (1024):

RECURSÃO SIMPLES:        EXPONENCIAÇÃO RÁPIDA:
═════════════════        ═══════════════════════

2^10 = 2 × 2^9           2^10 = (2^5)^2
2^9 = 2 × 2^8            2^5 = 2 × 2^4
2^8 = 2 × 2^7            2^4 = (2^2)^2
...                      2^2 = (2^1)^2
2^1 = 2                  2^1 = 2

10 chamadas              4 chamadas!
O(n)                     O(log n)
```

---

## 🎯 Exemplo 4: Soma de Dígitos

```javascript
//═══════════════════════════════════════════════════════════
// SOMA DOS DÍGITOS DE UM NÚMERO
// 1234 → 1 + 2 + 3 + 4 = 10
//═══════════════════════════════════════════════════════════

function	script	SomaDigitos	{
	.@num = getarg(0);
	
	// ══════════════════════════════════════════════════════
	// CASO BASE: Número de 1 dígito
	// ══════════════════════════════════════════════════════
	
	if (.@num < 10) {
		return .@num;
	}
	
	// ══════════════════════════════════════════════════════
	// CASO RECURSIVO
	// ══════════════════════════════════════════════════════
	
	// Último dígito: num % 10
	// Resto: num / 10
	
	.@ultimo_digito = .@num % 10;
	.@resto = .@num / 10;
	
	return .@ultimo_digito + callfunc("SomaDigitos", .@resto);
}

//═══════════════════════════════════════════════════════════
// RAIZ DIGITAL (Soma até ficar 1 dígito)
//═══════════════════════════════════════════════════════════

function	script	RaizDigital	{
	.@num = getarg(0);
	
	// Caso base: número de 1 dígito
	if (.@num < 10) {
		return .@num;
	}
	
	// Somar dígitos
	.@soma = callfunc("SomaDigitos", .@num);
	
	// Recursão: continuar somando até 1 dígito
	return callfunc("RaizDigital", .@soma);
}

//═══════════════════════════════════════════════════════════
// DEMO
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Dígitos Demo	4_M_SAGE_C	{
	
	mes "[Dígitos Demo]";
	mes "Digite um número:";
	input .@num;
	
	// Soma dos dígitos
	.@soma = callfunc("SomaDigitos", .@num);
	
	mes "[Dígitos Demo]";
	mes "Número: ^00FF00" + .@num + "^000000";
	mes "Soma dos dígitos: ^00FF00" + .@soma + "^000000";
	next;
	
	// Raiz digital
	.@raiz = callfunc("RaizDigital", .@num);
	
	mes "[Dígitos Demo]";
	mes "Raiz digital: ^FFD700" + .@raiz + "^000000";
	mes " ";
	mes "Exemplo passo a passo:";
	
	.@temp = .@num;
	.@passo = 1;
	
	while (.@temp >= 10) {
		.@temp = callfunc("SomaDigitos", .@temp);
		mes "Passo " + .@passo + ": " + .@temp;
		.@passo++;
	}
	
	close;
}
```

**Exemplo de Execução:**

```
SomaDigitos(1234):

1234
 ↓ último dígito = 4, resto = 123
4 + SomaDigitos(123)
      ↓ último dígito = 3, resto = 12
    3 + SomaDigitos(12)
          ↓ último dígito = 2, resto = 1
        2 + SomaDigitos(1)
              ↓ caso base
            1

Retorna: 4 + 3 + 2 + 1 = 10

RaizDigital(9875):
9875 → 29 → 11 → 2
```

---

## ⚠️ Recursão vs Iteração

### Quando Usar Recursão

```
✅ Estruturas naturalmente recursivas
   - Árvores
   - Grafos
   - Problemas "dividir e conquistar"

✅ Código mais limpo/elegante
   - Fatorial
   - Fibonacci
   - Torre de Hanói

✅ Backtracking
   - Labirintos
   - Permutações
   - Sudoku
```

### Quando Usar Iteração

```
✅ Performance crítica
   - Loops são mais rápidos

✅ Grandes quantidades de dados
   - Evita stack overflow

✅ Lógica simples
   - Loop for é mais claro

✅ rAthena específico
   - Stack limitado (~100 níveis)
```

### Conversão: Recursão → Iteração

```javascript
// RECURSIVO
function	script	FatorialRec	{
	.@n = getarg(0);
	if (.@n <= 1) return 1;
	return .@n * callfunc("FatorialRec", .@n - 1);
}

// ITERATIVO
function	script	FatorialIter	{
	.@n = getarg(0);
	.@resultado = 1;
	
	for (.@i = 2; .@i <= .@n; .@i++) {
		.@resultado *= .@i;
	}
	
	return .@resultado;
}

BENEFÍCIO ITERATIVO:
- Mais rápido (sem overhead de chamadas)
- Não usa pilha
- Não risco de stack overflow
```

---

## 📚 Recursão em Árvores

```javascript
//═══════════════════════════════════════════════════════════
// EXEMPLO: ÁRVORE DE HABILIDADES (SKILL TREE)
// Verificar se pode aprender skill (pré-requisitos recursivos)
//═══════════════════════════════════════════════════════════

function	script	PodeAprenderSkill	{
	.@skill_id = getarg(0);
	
	// ══════════════════════════════════════════════════════
	// CASO BASE: Skill básica (sem pré-requisito)
	// ══════════════════════════════════════════════════════
	
	if (.@skill_id == 1) {
		// Skill básica - sempre pode aprender se level OK
		return (BaseLevel >= 10);
	}
	
	// ══════════════════════════════════════════════════════
	// VERIFICAR SE JÁ APRENDEU
	// ══════════════════════════════════════════════════════
	
	if (getskilllv(.@skill_id) > 0) {
		return 1;  // Já tem
	}
	
	// ══════════════════════════════════════════════════════
	// CASO RECURSIVO: Verificar pré-requisitos
	// ══════════════════════════════════════════════════════
	
	// Simular skill tree
	switch (.@skill_id) {
		case 2:  // Precisa skill 1
			return callfunc("PodeAprenderSkill", 1);
		
		case 3:  // Precisa skill 2
			return callfunc("PodeAprenderSkill", 2);
		
		case 4:  // Precisa skills 2 E 3
			.@req1 = callfunc("PodeAprenderSkill", 2);
			.@req2 = callfunc("PodeAprenderSkill", 3);
			return (.@req1 && .@req2);
		
		default:
			return 0;
	}
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **Recursão** - Função que chama a si mesma  
✅ **Caso base** - Condição de parada (CRÍTICO!)  
✅ **Call stack** - Pilha de chamadas  
✅ **Fatorial** - Exemplo clássico  
✅ **Fibonacci** - Recursão múltipla + memoization  
✅ **Potência** - Exponenciação rápida O(log n)  
✅ **Soma dígitos** - Manipulação de números  
✅ **Recursão vs Iteração** - Quando usar cada um  

### Checklist de Maestria

- [ ] Toda recursão tem caso base?
- [ ] Sei quando usar recursão vs iteração?
- [ ] Uso memoization quando apropriado?
- [ ] Entendo a pilha de chamadas?
- [ ] Testo profundidade máxima?
- [ ] Considero performance?
- [ ] Converto para iteração quando necessário?

### Cuidados

```
⚠️ SEMPRE tenha caso base!
⚠️ Certifique que converge para caso base
⚠️ Stack overflow com muitos níveis (>100)
⚠️ Performance: recursão é mais lenta
⚠️ Fibonacci puro = O(2^n) → use cache!
⚠️ Teste com valores pequenos primeiro
```

### Templates

```javascript
// TEMPLATE: Recursão básica
function	script	RecursaoBasica	{
	.@param = getarg(0);
	
	// CASO BASE (OBRIGATÓRIO!)
	if (condicao_parada) {
		return valor_base;
	}
	
	// CASO RECURSIVO
	return callfunc("RecursaoBasica", param_menor);
}

// TEMPLATE: Com cache (memoization)
function	script	RecursaoCache	{
	.@param = getarg(0);
	
	// Verificar cache
	if ($cache[.@param] != 0) {
		return $cache[.@param];
	}
	
	// Caso base
	if (condicao) return valor;
	
	// Recursão
	.@resultado = callfunc("RecursaoCache", ...);
	
	// Salvar cache
	$cache[.@param] = .@resultado;
	
	return .@resultado;
}
```

---

**[→ Próxima Aula: Funções de Ordem Superior](aula-04-funcoes-ordem-superior.md)**

[← Aula Anterior](aula-02-parametros-retorno.md) | [Voltar ao Módulo](README.md)

