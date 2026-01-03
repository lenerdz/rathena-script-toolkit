# Aula 17: Performance e Otimização - Código Rápido e Eficiente

## 🎯 Objetivo da Aula

Entender conceitos de performance, identificar gargalos, aplicar técnicas de otimização, implementar cache inteligente, reduzir complexidade algorítmica, otimizar loops e arrays, e criar código eficiente sem sacrificar legibilidade.

**Duração estimada:** 2h30  
**Nível:** Avançado  
**Pré-requisito:** Aulas 01-16

---

## 📖 O Que É Performance?

**Performance** = Quão rápido e eficientemente seu código executa!

### Analogia do Mundo Real

```
DOIS CAMINHOS PARA O TRABALHO:

Caminho Lento:             Caminho Rápido:
══════════════            ═══════════════

├─ Rua com semáforos      ├─ Via expressa
├─ Trânsito pesado        ├─ Sem paradas
├─ 30 km, 1 hora          ├─ 25 km, 20 min
└─ Chega atrasado         └─ Chega cedo

Ineficiente               Otimizado!
```

**Otimização** = Encontrar o caminho mais rápido sem perder qualidade!

---

## 💡 Regras de Otimização

```javascript
//═══════════════════════════════════════════════════════════
// REGRAS DE OURO DA OTIMIZAÇÃO
//═══════════════════════════════════════════════════════════

// ══════════════════════════════════════════════════════
// REGRA 1: "Premature optimization is the root of all evil"
// ══════════════════════════════════════════════════════

1. Escreva código CORRETO primeiro
2. Escreva código LEGÍVEL
3. Só então otimize SE NECESSÁRIO

// ══════════════════════════════════════════════════════
// REGRA 2: Meça antes de otimizar
// ══════════════════════════════════════════════════════

Use gettimetick() para medir tempo real
Compare ANTES e DEPOIS da otimização

// ══════════════════════════════════════════════════════
// REGRA 3: Otimize gargalos, não tudo
// ══════════════════════════════════════════════════════

80% do tempo é gasto em 20% do código
Encontre esse 20% e otimize!

// ══════════════════════════════════════════════════════
// REGRA 4: Legibilidade > Performance micro
// ══════════════════════════════════════════════════════

Ganhar 0.001s não vale código ilegível
Ganhar 2s sim!
```

---

## 📊 Sistema de Benchmark

```javascript
//═══════════════════════════════════════════════════════════
// BIBLIOTECA DE BENCHMARK
//═══════════════════════════════════════════════════════════

-	script	BenchmarkLib	-1	{

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: BENCHMARK_START
// ═══════════════════════════════════════════════════════════
function	script	BenchmarkStart	{
	@benchmark_start = gettimetick(2);
	return 1;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: BENCHMARK_END
// Retorna tempo decorrido em millisegundos
// ═══════════════════════════════════════════════════════════
function	script	BenchmarkEnd	{
	.@end = gettimetick(2);
	.@elapsed = .@end - @benchmark_start;
	
	// gettimetick retorna segundos, converter para ms
	.@ms = .@elapsed * 1000;
	
	return .@ms;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: BENCHMARK (Executa e mede automaticamente)
// ═══════════════════════════════════════════════════════════
function	script	Benchmark	{
	.@label$ = getarg(0);
	
	debugmes "═══════════════════════════════════════";
	debugmes "BENCHMARK: " + .@label$;
	debugmes "═══════════════════════════════════════";
	
	return 1;
}
}

//═══════════════════════════════════════════════════════════
// EXEMPLO: COMPARAÇÃO DE PERFORMANCE
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Performance Demo	4_M_SAGE_C	{
	
	mes "[Performance Demo]";
	mes "Comparação de Performance!";
	next;
	
	// ══════════════════════════════════════════════════════
	// TESTE 1: LOOP vs ARRAY NATIVO
	// ══════════════════════════════════════════════════════
	
	mes "[Performance Demo]";
	mes "^FFD700TESTE 1: Loop Ineficiente vs Eficiente^000000";
	next;
	
	// INEFICIENTE: Recalcular a cada iteração
	callfunc("BenchmarkStart");
	
	for (.@i = 0; .@i < 100; .@i++) {
		.@size = getarraysize(.@arr);  // RUIM: Calculado 100x!
		// ...
	}
	
	.@time_slow = callfunc("BenchmarkEnd");
	
	// EFICIENTE: Calcular uma vez
	callfunc("BenchmarkStart");
	
	.@size = getarraysize(.@arr);  // BOM: Calculado 1x!
	for (.@i = 0; .@i < 100; .@i++) {
		// ...
	}
	
	.@time_fast = callfunc("BenchmarkEnd");
	
	mes "[Performance Demo]";
	mes "Ineficiente: " + .@time_slow + "ms";
	mes "Eficiente: " + .@time_fast + "ms";
	mes " ";
	
	if (.@time_slow > .@time_fast) {
		.@improvement = ((.@time_slow - .@time_fast) * 100) / .@time_slow;
		mes "^00FF00Melhoria: " + .@improvement + "%^000000";
	}
	
	next;
	
	// ══════════════════════════════════════════════════════
	// TESTE 2: STRING CONCATENATION
	// ══════════════════════════════════════════════════════
	
	mes "[Performance Demo]";
	mes "^FFD700TESTE 2: Concatenação de Strings^000000";
	next;
	
	// INEFICIENTE: Múltiplas concatenações pequenas
	callfunc("BenchmarkStart");
	
	.@str$ = "";
	for (.@i = 0; .@i < 50; .@i++) {
		.@str$ = .@str$ + "x";  // Cria nova string a cada vez
	}
	
	.@time_slow = callfunc("BenchmarkEnd");
	
	// EFICIENTE: Construir de uma vez (quando possível)
	callfunc("BenchmarkStart");
	
	.@str$ = callfunc("Repeat", "x", 50);
	
	.@time_fast = callfunc("BenchmarkEnd");
	
	mes "[Performance Demo]";
	mes "Loop: " + .@time_slow + "ms";
	mes "Função: " + .@time_fast + "ms";
	mes " ";
	
	if (.@time_slow > .@time_fast) {
		.@improvement = ((.@time_slow - .@time_fast) * 100) / .@time_slow;
		mes "^00FF00Melhoria: " + .@improvement + "%^000000";
	}
	
	next;
	
	// ══════════════════════════════════════════════════════
	// TESTE 3: EARLY RETURN
	// ══════════════════════════════════════════════════════
	
	mes "[Performance Demo]";
	mes "^FFD700TESTE 3: Early Return^000000";
	mes " ";
	mes "Retornar cedo evita processamento desnecessário!";
	next;
	
	mes "[Performance Demo]";
	mes "^FF0000Ruim:^000000";
	mes " ";
	mes "if (condition) {";
	mes "  // 100 linhas";
	mes "}";
	mes "else {";
	mes "  return;  // Tarde demais!";
	mes "}";
	next;
	
	mes "[Performance Demo]";
	mes "^00FF00Bom:^000000";
	mes " ";
	mes "if (!condition) {";
	mes "  return;  // Early return!";
	mes "}";
	mes "// 100 linhas";
	mes "// Só executa se necessário";
	
	close;
}
```

---

## 🎮 Técnicas de Otimização

```javascript
//═══════════════════════════════════════════════════════════
// TÉCNICAS DE OTIMIZAÇÃO
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Optimization Tips	4_M_SAGE_A	{
	
	mes "[Optimization Tips]";
	mes "^FFD700╔════════════════════════════╗^000000";
	mes "^FFD700║  TÉCNICAS DE OTIMIZAÇÃO    ║^000000";
	mes "^FFD700╚════════════════════════════╝^000000";
	next;
	
L_Menu:
	mes "[Optimization Tips]";
	mes "Escolha um tópico:";
	next;
	
	switch(select("Loop Optimization:Cache de Dados:Early Return:Evitar Duplicação:Array Eficiente:Sair")) {
		case 1: callsub(L_LoopOpt); break;
		case 2: callsub(L_Cache); break;
		case 3: callsub(L_EarlyReturn); break;
		case 4: callsub(L_NoDuplication); break;
		case 5: callsub(L_ArrayOpt); break;
		case 6: close;
	}
	
	goto L_Menu;

L_LoopOpt:
	// ══════════════════════════════════════════════════════
	// OTIMIZAÇÃO DE LOOPS
	// ══════════════════════════════════════════════════════
	
	mes "[Optimization Tips]";
	mes "^FFD700OTIMIZAÇÃO DE LOOPS^000000";
	mes " ";
	mes "^FF00001. RUIM - Cálculo repetido:^000000";
	mes " ";
	mes "for (.@i = 0; .@i < getarraysize(.@arr); .@i++) {";
	mes "  // getarraysize() chamado toda iteração!";
	mes "}";
	next;
	
	mes "[Optimization Tips]";
	mes "^00FF002. BOM - Cache do tamanho:^000000";
	mes " ";
	mes ".@size = getarraysize(.@arr);";
	mes "for (.@i = 0; .@i < .@size; .@i++) {";
	mes "  // Tamanho calculado 1x apenas!";
	mes "}";
	next;
	
	mes "[Optimization Tips]";
	mes "^FFD700IMPACTO:^000000";
	mes " ";
	mes "Array de 1000 elementos:";
	mes "Ruim: 1000 chamadas";
	mes "Bom: 1 chamada";
	mes " ";
	mes "^00FF00999x mais eficiente!^000000";
	
	next;
	return;

L_Cache:
	// ══════════════════════════════════════════════════════
	// CACHE DE DADOS
	// ══════════════════════════════════════════════════════
	
	mes "[Optimization Tips]";
	mes "^FFD700CACHE DE DADOS^000000";
	mes " ";
	mes "Guardar resultados de cálculos caros!";
	next;
	
	mes "[Optimization Tips]";
	mes "^FF0000RUIM - Recalcular sempre:^000000";
	mes " ";
	mes "function GetPlayerPower {";
	mes "  .@power = BaseLevel * 10;";
	mes "  .@power += JobLevel * 5;";
	mes "  .@power += readparam(bStr) * 2;";
	mes "  // ... muitos cálculos";
	mes "  return .@power;";
	mes "}";
	mes " ";
	mes "// Chamado 100x no combate!";
	next;
	
	mes "[Optimization Tips]";
	mes "^00FF00BOM - Cache inteligente:^000000";
	mes " ";
	mes "function GetPlayerPower {";
	mes "  // Verificar cache";
	mes "  if (#power_cache_time + 300 > gettimetick(2)) {";
	mes "    return #power_cache;  // Cache válido!";
	mes "  }";
	mes "  ";
	mes "  // Recalcular e cachear";
	mes "  #power_cache = /* cálculo */;";
	mes "  #power_cache_time = gettimetick(2);";
	mes "  return #power_cache;";
	mes "}";
	next;
	
	mes "[Optimization Tips]";
	mes "^FFD700ESTRATÉGIA:^000000";
	mes " ";
	mes "1. Cachear por 5 minutos";
	mes "2. Invalidar quando level up";
	mes "3. Recalcular apenas se necessário";
	mes " ";
	mes "^00FF00100x chamadas → 1 cálculo!^000000";
	
	next;
	return;

L_EarlyReturn:
	// ══════════════════════════════════════════════════════
	// EARLY RETURN
	// ══════════════════════════════════════════════════════
	
	mes "[Optimization Tips]";
	mes "^FFD700EARLY RETURN^000000";
	mes " ";
	mes "Sair cedo de funções quando possível!";
	next;
	
	mes "[Optimization Tips]";
	mes "^FF0000RUIM - Processar tudo:^000000";
	mes " ";
	mes "function ProcessQuest {";
	mes "  if (quest_complete) {";
	mes "    // 200 linhas de código";
	mes "    // ...";
	mes "    return 1;";
	mes "  }";
	mes "  else {";
	mes "    return 0;";
	mes "  }";
	mes "}";
	next;
	
	mes "[Optimization Tips]";
	mes "^00FF00BOM - Early return:^000000";
	mes " ";
	mes "function ProcessQuest {";
	mes "  if (!quest_complete) {";
	mes "    return 0;  // Sair cedo!";
	mes "  }";
	mes "  ";
	mes "  // 200 linhas";
	mes "  // Só executa se quest_complete";
	mes "  return 1;";
	mes "}";
	next;
	
	mes "[Optimization Tips]";
	mes "^FFD700BENEFÍCIO:^000000";
	mes " ";
	mes "Se 90% dos players já completaram:";
	mes "Evita processar 200 linhas 90% do tempo!";
	
	next;
	return;

L_NoDuplication:
	// ══════════════════════════════════════════════════════
	// EVITAR DUPLICAÇÃO
	// ══════════════════════════════════════════════════════
	
	mes "[Optimization Tips]";
	mes "^FFD700EVITAR DUPLICAÇÃO^000000";
	mes " ";
	mes "Não calcule a mesma coisa múltiplas vezes!";
	next;
	
	mes "[Optimization Tips]";
	mes "^FF0000RUIM:^000000";
	mes " ";
	mes ".@result = (BaseLevel * 10 + JobLevel * 5);";
	mes "if (.@result > 100) {";
	mes "  // usar resultado";
	mes "}";
	mes "mes \"Seu poder: \" + (BaseLevel * 10 + JobLevel * 5);";
	mes "// Calculou 2x!";
	next;
	
	mes "[Optimization Tips]";
	mes "^00FF00BOM:^000000";
	mes " ";
	mes ".@power = (BaseLevel * 10 + JobLevel * 5);";
	mes "if (.@power > 100) {";
	mes "  // usar power";
	mes "}";
	mes "mes \"Seu poder: \" + .@power;";
	mes "// Calculou 1x!";
	next;
	
	mes "[Optimization Tips]";
	mes "^FFD700REGRA:^000000";
	mes " ";
	mes "Se você usa um valor 2+ vezes,";
	mes "guarde em variável!";
	
	next;
	return;

L_ArrayOpt:
	// ══════════════════════════════════════════════════════
	// ARRAYS EFICIENTES
	// ══════════════════════════════════════════════════════
	
	mes "[Optimization Tips]";
	mes "^FFD700ARRAYS EFICIENTES^000000";
	mes " ";
	mes "Técnicas para trabalhar com arrays grandes!";
	next;
	
	mes "[Optimization Tips]";
	mes "^00FF001. Pre-alocação:^000000";
	mes " ";
	mes "Se sabe o tamanho final,";
	mes "use setarray para criar de uma vez.";
	mes " ";
	mes "setarray .@arr[0], 0;  // Índice 0";
	mes "cleararray .@arr[0], 0, 1000;  // 1000 slots";
	next;
	
	mes "[Optimization Tips]";
	mes "^00FF002. Evitar realocação:^000000";
	mes " ";
	mes "^FF0000RUIM:^000000";
	mes "for (.@i = 0; .@i < 1000; .@i++) {";
	mes "  .@arr[.@i] = .@i;  // Expande array 1000x";
	mes "}";
	mes " ";
	mes "^00FF00BOM:^000000";
	mes "cleararray .@arr[0], 0, 1000;  // 1x";
	mes "for (.@i = 0; .@i < 1000; .@i++) {";
	mes "  .@arr[.@i] = .@i;";
	mes "}";
	next;
	
	mes "[Optimization Tips]";
	mes "^00FF003. Limitar tamanho:^000000";
	mes " ";
	mes "Arrays muito grandes = problema!";
	mes "Limite a 100-200 elementos quando possível.";
	mes " ";
	mes "Use deletearray para limpar periodicamente.";
	
	next;
	return;
}
```

---

## 🔢 Exemplo: Sistema de Cache

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE CACHE INTELIGENTE
//═══════════════════════════════════════════════════════════

-	script	CacheSystem	-1	{

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: GET_CACHED (Cache genérico)
// ═══════════════════════════════════════════════════════════
function	script	GetCached	{
	.@cache_key$ = getarg(0);
	.@cache_duration = getarg(1);  // Segundos
	.@recalc_func$ = getarg(2);    // Função para recalcular
	
	// Verificar se existe cache
	.@cache_var$ = "#cache_" + .@cache_key$;
	.@cache_time_var$ = "#cache_time_" + .@cache_key$;
	
	// Simplificado: em produção, usar getd/setd para acesso dinâmico
	
	// Se cache válido, retornar
	.@now = gettimetick(2);
	.@cache_time = 0;  // getd(.@cache_time_var$)
	
	if (.@cache_time + .@cache_duration > .@now) {
		// Cache válido!
		debugmes "[CACHE] HIT: " + .@cache_key$;
		return 0;  // getd(.@cache_var$)
	}
	
	// Cache inválido, recalcular
	debugmes "[CACHE] MISS: " + .@cache_key$ + " (recalculating...)";
	
	// Recalcular (simulado)
	.@new_value = 0;  // callfunc(.@recalc_func$)
	
	// Salvar cache
	// setd(.@cache_var$, .@new_value)
	// setd(.@cache_time_var$, .@now)
	
	return .@new_value;
}
}

prontera,160,160,4	script	Cache Demo	4_M_SAGE_B	{
	
	mes "[Cache Demo]";
	mes "Sistema de Cache Inteligente!";
	next;
	
	// ══════════════════════════════════════════════════════
	// EXEMPLO: CÁLCULO CARO
	// ══════════════════════════════════════════════════════
	
	mes "[Cache Demo]";
	mes "Calculando estatísticas do player...";
	mes " ";
	mes "^777777(Operação cara: 500ms)^000000";
	next;
	
	// Primeira vez: Calcular
	callfunc("BenchmarkStart");
	
	.@stats = callsub(L_CalculateStats);
	
	.@time1 = callfunc("BenchmarkEnd");
	
	mes "[Cache Demo]";
	mes "^FFD700Primeira chamada:^000000 " + .@time1 + "ms";
	mes "Stats: " + .@stats;
	next;
	
	// Segunda vez: Cache!
	mes "[Cache Demo]";
	mes "Calculando novamente...";
	next;
	
	callfunc("BenchmarkStart");
	
	// Verificar cache
	if (#stats_cache_time + 300 > gettimetick(2)) {
		.@stats = #stats_cache;
	}
	else {
		.@stats = callsub(L_CalculateStats);
	}
	
	.@time2 = callfunc("BenchmarkEnd");
	
	mes "[Cache Demo]";
	mes "^00FF00Segunda chamada:^000000 " + .@time2 + "ms";
	mes "Stats: " + .@stats;
	mes " ";
	
	if (.@time2 < .@time1) {
		.@speedup = (.@time1 / .@time2);
		mes "^00FF00" + .@speedup + "x mais rápido!^000000";
	}
	
	close;

L_CalculateStats:
	// Simular cálculo caro
	.@result = 0;
	
	for (.@i = 0; .@i < 100; .@i++) {
		.@result += BaseLevel;
		.@result += JobLevel;
		.@result += readparam(bStr);
		// ... muitos cálculos
	}
	
	// Cachear resultado
	#stats_cache = .@result;
	#stats_cache_time = gettimetick(2);
	
	return .@result;
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **Regras de otimização** - Correto > Legível > Rápido  
✅ **Benchmark** - Medir antes e depois  
✅ **Loop optimization** - Cache de tamanho  
✅ **String concatenation** - Evitar múltiplas concatenações  
✅ **Early return** - Sair cedo de funções  
✅ **Cache inteligente** - Guardar resultados caros  
✅ **Evitar duplicação** - Calcular 1x, usar múltiplas vezes  
✅ **Array eficiente** - Pre-alocação e limites  

### Checklist de Maestria

- [ ] Meço performance antes de otimizar?
- [ ] Otimizo apenas gargalos identificados?
- [ ] Uso cache para cálculos caros?
- [ ] Evito cálculos repetidos em loops?
- [ ] Implemento early return?
- [ ] Arrays são pré-alocados quando possível?
- [ ] Código permanece legível após otimização?

### Complexidade Algorítmica

```
O(1)      - Constante     - Acesso direto
O(log n)  - Logarítmica   - Busca binária
O(n)      - Linear        - Loop simples
O(n log n)- Linearítmica  - Merge sort
O(n²)     - Quadrática    - Loop duplo
O(2^n)    - Exponencial   - Recursão sem memoização

OBJETIVO: Manter O(n) ou melhor quando possível!
```

### Checklist de Performance

```
✅ Loops não fazem cálculos repetidos?
✅ Strings são concatenadas eficientemente?
✅ Arrays são pré-alocados?
✅ Cálculos caros são cacheados?
✅ Early returns implementados?
✅ Funções não fazem trabalho desnecessário?
✅ Dados são invalidados corretamente?
✅ Benchmarks confirmam melhoria?
```

### Quando Otimizar?

```
✓ Sim: Código executado 1000+ vezes/segundo
✓ Sim: Gargalo identificado com benchmark
✓ Sim: Players reclamando de lag
✓ Sim: Loops com milhares de iterações

✗ Não: Código executado 1x/dia
✗ Não: Ganho < 10ms
✗ Não: Sacrifica legibilidade significativamente
✗ Não: Antes de ter código funcionando
```

---

**[→ Próxima Aula: Patterns e Best Practices](aula-18-patterns.md)**

[← Aula Anterior](aula-16-debug-testes.md) | [Voltar ao Módulo](README.md)

