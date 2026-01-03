# Aula 16: Debug e Testes - Encontrar e Corrigir Bugs

## 🎯 Objetivo da Aula

Dominar técnicas de debugging, criar testes automatizados, implementar sistema de assertions, desenvolver ferramentas de diagnóstico, construir test suites, e garantir qualidade de código.

**Duração estimada:** 2h30  
**Nível:** Avançado  
**Pré-requisito:** Aulas 01-15

---

## 📖 O Que É Debug?

**Debug** = Processo de encontrar e corrigir bugs (erros) no código!

### Analogia do Mundo Real

```
MÉDICO INVESTIGANDO DOENÇA:

Sem Debug:                Com Debug:
══════════               ══════════

"Está doente"            1. SINTOMAS (o que dói?)
└─ Remédio aleatório     2. EXAMES (testes)
   └─ Não funciona       3. DIAGNÓSTICO (causa)
      └─ Desiste         4. TRATAMENTO (correção)
                         5. VERIFICAR cura

Chute no escuro          Metodologia científica!
```

**Debug** = Detetive investigando um crime no código!

---

## 💡 Técnicas de Debug

```javascript
//═══════════════════════════════════════════════════════════
// TÉCNICAS DE DEBUG
//═══════════════════════════════════════════════════════════

// ══════════════════════════════════════════════════════
// 1. PRINT DEBUGGING (debugmes)
// ══════════════════════════════════════════════════════

debugmes "Valor de .@x: " + .@x;
debugmes "Chegou aqui!";

// ══════════════════════════════════════════════════════
// 2. MENSAGENS VISUAIS (mes)
// ══════════════════════════════════════════════════════

mes "[DEBUG] .@x = " + .@x;
mes "[DEBUG] Estado: " + .@estado$;

// ══════════════════════════════════════════════════════
// 3. DISPMES (mensagem flutuante)
// ══════════════════════════════════════════════════════

dispbottom "DEBUG: Valor = " + .@valor;

// ══════════════════════════════════════════════════════
// 4. ASSERTIONS (verificar condições)
// ══════════════════════════════════════════════════════

if (.@valor < 0) {
	debugmes "ERRO: Valor negativo detectado!";
	end;
}

// ══════════════════════════════════════════════════════
// 5. BREAKPOINTS SIMULADOS (pausar execução)
// ══════════════════════════════════════════════════════

mes "BREAKPOINT: Verificar variáveis";
mes ".@x = " + .@x;
mes ".@y = " + .@y;
next;  // Pausa aqui
```

---

## 📊 Sistema de Assertions

```javascript
//═══════════════════════════════════════════════════════════
// BIBLIOTECA DE ASSERTIONS
//═══════════════════════════════════════════════════════════

-	script	AssertLib	-1	{

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: ASSERT (Verificar condição)
// ═══════════════════════════════════════════════════════════
function	script	Assert	{
	.@condition = getarg(0);
	.@message$ = getarg(1);
	
	if (!.@condition) {
		debugmes "╔═══════════════════════════════════════╗";
		debugmes "║ ASSERTION FAILED!                     ║";
		debugmes "╚═══════════════════════════════════════╝";
		debugmes "Message: " + .@message$;
		debugmes "Location: " + getarg(2, "Unknown");
		debugmes "Player: " + strcharinfo(0);
		debugmes "═══════════════════════════════════════";
		
		// Mostrar para player (se em modo debug)
		if ($debug_mode) {
			mes "^FF0000[ASSERT FAILED]^000000";
			mes .@message$;
			next;
		}
		
		return 0;
	}
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: ASSERT_EQUALS
// ═══════════════════════════════════════════════════════════
function	script	AssertEquals	{
	.@expected = getarg(0);
	.@actual = getarg(1);
	.@message$ = getarg(2);
	
	if (.@expected != .@actual) {
		debugmes "ASSERT EQUALS FAILED!";
		debugmes "Message: " + .@message$;
		debugmes "Expected: " + .@expected;
		debugmes "Actual: " + .@actual;
		debugmes "Difference: " + (.@actual - .@expected);
		
		return 0;
	}
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: ASSERT_TRUE / ASSERT_FALSE
// ═══════════════════════════════════════════════════════════
function	script	AssertTrue	{
	.@value = getarg(0);
	.@message$ = getarg(1);
	
	return callfunc("Assert", .@value == 1, .@message$);
}

function	script	AssertFalse	{
	.@value = getarg(0);
	.@message$ = getarg(1);
	
	return callfunc("Assert", .@value == 0, .@message$);
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: ASSERT_RANGE
// ═══════════════════════════════════════════════════════════
function	script	AssertRange	{
	.@value = getarg(0);
	.@min = getarg(1);
	.@max = getarg(2);
	.@message$ = getarg(3);
	
	if (.@value < .@min || .@value > .@max) {
		debugmes "ASSERT RANGE FAILED!";
		debugmes "Message: " + .@message$;
		debugmes "Value: " + .@value;
		debugmes "Expected range: " + .@min + "-" + .@max;
		
		return 0;
	}
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: ASSERT_NOT_NULL
// ═══════════════════════════════════════════════════════════
function	script	AssertNotNull	{
	.@value = getarg(0);
	.@message$ = getarg(1);
	
	return callfunc("Assert", .@value != 0, .@message$ + " (NULL detected)");
}
}

//═══════════════════════════════════════════════════════════
// EXEMPLO DE USO
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Assert Demo	4_M_SAGE_C	{
	
	mes "[Assert Demo]";
	mes "Sistema de Assertions!";
	next;
	
	// ══════════════════════════════════════════════════════
	// TESTE 1: ASSERT BÁSICO
	// ══════════════════════════════════════════════════════
	
	.@x = 10;
	
	callfunc("Assert", .@x > 0, "X deve ser positivo", "Assert Demo");
	
	mes "[Assert Demo]";
	mes "✓ Assert 1 passou!";
	mes "(.@x > 0)";
	next;
	
	// ══════════════════════════════════════════════════════
	// TESTE 2: ASSERT EQUALS
	// ══════════════════════════════════════════════════════
	
	.@expected = 100;
	.@actual = 50 + 50;
	
	if (callfunc("AssertEquals", .@expected, .@actual, "50 + 50 deve ser 100")) {
		mes "[Assert Demo]";
		mes "✓ Assert 2 passou!";
		mes "(50 + 50 == 100)";
		next;
	}
	
	// ══════════════════════════════════════════════════════
	// TESTE 3: ASSERT RANGE
	// ══════════════════════════════════════════════════════
	
	.@level = BaseLevel;
	
	if (callfunc("AssertRange", .@level, 1, 200, "Level deve estar entre 1-200")) {
		mes "[Assert Demo]";
		mes "✓ Assert 3 passou!";
		mes "(Level está em range válido)";
		next;
	}
	
	// ══════════════════════════════════════════════════════
	// TESTE 4: ASSERT FALHA (proposital)
	// ══════════════════════════════════════════════════════
	
	.@impossible = 1 + 1;
	
	if (!callfunc("AssertEquals", 3, .@impossible, "1 + 1 deve ser 3 (TESTE FALHA)")) {
		mes "[Assert Demo]";
		mes "^FF0000✗ Assert 4 falhou!^000000";
		mes "(Como esperado - teste de falha)";
		mes " ";
		mes "Verifique o console para detalhes.";
		next;
	}
	
	mes "[Assert Demo]";
	mes "Testes completos!";
	
	close;
}
```

---

## 🎮 Exemplo 1: Test Suite (Suíte de Testes)

```javascript
//═══════════════════════════════════════════════════════════
// TEST SUITE COMPLETO
//═══════════════════════════════════════════════════════════

-	script	TestSuite	-1	{

OnInit:
	$test_total = 0;
	$test_passed = 0;
	$test_failed = 0;
	
	end;

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: RUN_TEST
// ═══════════════════════════════════════════════════════════
function	script	RunTest	{
	.@test_name$ = getarg(0);
	.@condition = getarg(1);
	
	$test_total++;
	
	if (.@condition) {
		$test_passed++;
		debugmes "[✓] " + .@test_name$;
		return 1;
	}
	else {
		$test_failed++;
		debugmes "[✗] " + .@test_name$ + " FAILED!";
		return 0;
	}
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: PRINT_REPORT
// ═══════════════════════════════════════════════════════════
function	script	PrintTestReport	{
	debugmes "═══════════════════════════════════════";
	debugmes "TEST REPORT";
	debugmes "═══════════════════════════════════════";
	debugmes "Total: " + $test_total;
	debugmes "Passed: " + $test_passed;
	debugmes "Failed: " + $test_failed;
	
	.@success_rate = ($test_total > 0) ? (($test_passed * 100) / $test_total) : 0;
	debugmes "Success Rate: " + .@success_rate + "%";
	debugmes "═══════════════════════════════════════";
	
	return (.@success_rate >= 100) ? 1 : 0;
}
}

prontera,155,155,4	script	Run Tests	4_M_SAGE_A	{
	
	mes "[Run Tests]";
	mes "Executar suíte de testes?";
	next;
	
	if (select("Sim:Não") == 2) {
		close;
	}
	
	// Reset counters
	$test_total = 0;
	$test_passed = 0;
	$test_failed = 0;
	
	mes "[Run Tests]";
	mes "Executando testes...";
	mes " ";
	
	// ══════════════════════════════════════════════════════
	// SUITE 1: TESTES MATEMÁTICOS
	// ══════════════════════════════════════════════════════
	
	debugmes "=== MATHEMATICAL TESTS ===";
	
	// Test 1: Adição
	callfunc("RunTest", "Addition", (2 + 2 == 4));
	
	// Test 2: Subtração
	callfunc("RunTest", "Subtraction", (10 - 5 == 5));
	
	// Test 3: Multiplicação
	callfunc("RunTest", "Multiplication", (3 * 4 == 12));
	
	// Test 4: Divisão
	callfunc("RunTest", "Division", (20 / 4 == 5));
	
	// Test 5: Módulo
	callfunc("RunTest", "Modulo", (10 % 3 == 1));
	
	// Test 6: Pow
	.@pow_result = callfunc("Pow", 2, 3);
	callfunc("RunTest", "Power (2^3)", (.@pow_result == 8));
	
	// Test 7: Sqrt
	.@sqrt_result = callfunc("Sqrt", 16);
	callfunc("RunTest", "Square Root (√16)", (.@sqrt_result == 4));
	
	// ══════════════════════════════════════════════════════
	// SUITE 2: TESTES DE STRING
	// ══════════════════════════════════════════════════════
	
	debugmes "";
	debugmes "=== STRING TESTS ===";
	
	// Test 8: getstrlen
	.@str$ = "Hello";
	callfunc("RunTest", "String Length", (getstrlen(.@str$) == 5));
	
	// Test 9: substr
	.@sub$ = substr("Ragnarok", 0, 3);
	callfunc("RunTest", "Substring", (strcmp(.@sub$, "Rag") == 0));
	
	// Test 10: strtoupper
	.@upper$ = strtoupper("hello");
	callfunc("RunTest", "ToUpper", (strcmp(.@upper$, "HELLO") == 0));
	
	// Test 11: strtolower
	.@lower$ = strtolower("WORLD");
	callfunc("RunTest", "ToLower", (strcmp(.@lower$, "world") == 0));
	
	// Test 12: PadLeft
	.@padded$ = callfunc("PadLeft", "5", 3, "0");
	callfunc("RunTest", "PadLeft", (strcmp(.@padded$, "005") == 0));
	
	// ══════════════════════════════════════════════════════
	// SUITE 3: TESTES DE ARRAY
	// ══════════════════════════════════════════════════════
	
	debugmes "";
	debugmes "=== ARRAY TESTS ===";
	
	// Test 13: setarray
	setarray .@arr[0], 10, 20, 30;
	callfunc("RunTest", "Array Creation", (getarraysize(.@arr) == 3));
	
	// Test 14: Array access
	callfunc("RunTest", "Array Access", (.@arr[1] == 20));
	
	// Test 15: ArrayFind
	.@idx = callfunc("ArrayFind", 30, .@arr[0], .@arr[1], .@arr[2]);
	callfunc("RunTest", "Array Find", (.@idx == 2));
	
	// Test 16: ArrayMin
	.@min = callfunc("ArrayMin", .@arr[0], .@arr[1], .@arr[2]);
	callfunc("RunTest", "Array Min", (.@min == 10));
	
	// Test 17: ArrayMax
	.@max = callfunc("ArrayMax", .@arr[0], .@arr[1], .@arr[2]);
	callfunc("RunTest", "Array Max", (.@max == 30));
	
	// ══════════════════════════════════════════════════════
	// SUITE 4: TESTES DE VALIDAÇÃO
	// ══════════════════════════════════════════════════════
	
	debugmes "";
	debugmes "=== VALIDATION TESTS ===";
	
	// Test 18: ValidateNumber
	callfunc("RunTest", "Validate Number (valid)", 
		callfunc("ValidateNumber", 50, 0, 100));
	
	// Test 19: ValidateNumber (invalid)
	callfunc("RunTest", "Validate Number (invalid)",
		!callfunc("ValidateNumber", 150, 0, 100));
	
	// Test 20: ValidatePositive
	callfunc("RunTest", "Validate Positive",
		callfunc("ValidatePositive", 10));
	
	// Test 21: ValidateStringLength
	callfunc("RunTest", "Validate String Length",
		callfunc("ValidateStringLength", "Hello", 3, 10));
	
	// Test 22: ValidateNotEmpty
	callfunc("RunTest", "Validate Not Empty",
		callfunc("ValidateNotEmpty", "NotEmpty"));
	
	// ══════════════════════════════════════════════════════
	// SUITE 5: TESTES DE PROBABILIDADE
	// ══════════════════════════════════════════════════════
	
	debugmes "";
	debugmes "=== PROBABILITY TESTS ===";
	
	// Test 23: rand range
	.@random = rand(1, 10);
	callfunc("RunTest", "Random Range",
		(.@random >= 1 && .@random <= 10));
	
	// Test 24: Chance sempre true (100%)
	callfunc("RunTest", "Chance 100%",
		callfunc("Chance", 100));
	
	// Test 25: Chance nunca true (0%)
	callfunc("RunTest", "Chance 0%",
		!callfunc("Chance", 0));
	
	// ══════════════════════════════════════════════════════
	// GERAR RELATÓRIO
	// ══════════════════════════════════════════════════════
	
	debugmes "";
	callfunc("PrintTestReport");
	
	mes "[Run Tests]";
	mes "^FFD700═══ RESULTADO ═══^000000";
	mes " ";
	mes "Total: " + $test_total;
	mes "^00FF00Passou: " + $test_passed + "^000000";
	mes "^FF0000Falhou: " + $test_failed + "^000000";
	mes " ";
	
	.@rate = ($test_total > 0) ? (($test_passed * 100) / $test_total) : 0;
	mes "Taxa de sucesso: ^FFD700" + .@rate + "%^000000";
	
	// Barra visual
	mes " ";
	mes callfunc("ProgressBar", .@rate, 100, 20);
	
	if (.@rate >= 100) {
		mes " ";
		mes "^00FF00✓ TODOS OS TESTES PASSARAM!^000000";
		specialeffect2 EF_ANGEL;
	}
	else if (.@rate >= 80) {
		mes " ";
		mes "^FFD700! Alguns testes falharam^000000";
	}
	else {
		mes " ";
		mes "^FF0000✗ MUITOS TESTES FALHARAM!^000000";
	}
	
	mes " ";
	mes "Verifique o console para detalhes.";
	
	close;
}
```

---

## 🔢 Exemplo 2: Debugger Interativo

```javascript
//═══════════════════════════════════════════════════════════
// DEBUGGER INTERATIVO
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Debugger	4_M_SAGE_B	{
	
	mes "[Debugger]";
	mes "^FFD700╔════════════════════════════╗^000000";
	mes "^FFD700║  DEBUGGER INTERATIVO       ║^000000";
	mes "^FFD700╚════════════════════════════╝^000000";
	next;
	
L_Menu:
	mes "[Debugger]";
	mes "Escolha uma opção:";
	next;
	
	switch(select("Variáveis do Player:Variáveis Globais:Estado do Servidor:Logs de Erro:Executar Comando:Sair")) {
		case 1: callsub(L_PlayerVars); break;
		case 2: callsub(L_GlobalVars); break;
		case 3: callsub(L_ServerState); break;
		case 4: callsub(L_ErrorLogs); break;
		case 5: callsub(L_ExecuteCmd); break;
		case 6: close;
	}
	
	goto L_Menu;

L_PlayerVars:
	// ══════════════════════════════════════════════════════
	// VARIÁVEIS DO PLAYER
	// ══════════════════════════════════════════════════════
	
	mes "[Debugger]";
	mes "^00FF00VARIÁVEIS DO PLAYER^000000";
	mes "════════════════════════";
	mes " ";
	mes "Nome: ^FFD700" + strcharinfo(0) + "^000000";
	mes "Account ID: " + getcharid(3);
	mes "Char ID: " + getcharid(0);
	mes " ";
	mes "Base Level: ^00FF00" + BaseLevel + "^000000";
	mes "Job Level: ^00FF00" + JobLevel + "^000000";
	mes "Zeny: ^FFD700" + Zeny + "z^000000";
	mes " ";
	mes "HP: " + Hp + "/" + MaxHp;
	mes "SP: " + Sp + "/" + MaxSp;
	mes " ";
	mes "STR: " + readparam(bStr);
	mes "AGI: " + readparam(bAgi);
	mes "VIT: " + readparam(bVit);
	mes "INT: " + readparam(bInt);
	mes "DEX: " + readparam(bDex);
	mes "LUK: " + readparam(bLuk);
	
	next;
	return;

L_GlobalVars:
	// ══════════════════════════════════════════════════════
	// VARIÁVEIS GLOBAIS (exemplos)
	// ══════════════════════════════════════════════════════
	
	mes "[Debugger]";
	mes "^FFD700VARIÁVEIS GLOBAIS^000000";
	mes "════════════════════════";
	mes " ";
	
	if ($error_log_count > 0) {
		mes "Error Log Count: ^FF0000" + $error_log_count + "^000000";
	}
	else {
		mes "Error Log Count: ^00FF000^000000";
	}
	
	if ($estacao_atual >= 0) {
		setarray .@seasons$[0], "Verão", "Outono", "Inverno", "Primavera";
		mes "Estação Atual: ^00FF00" + .@seasons$[$estacao_atual] + "^000000";
	}
	
	if ($total_eventos > 0) {
		mes "Total Eventos: " + $total_eventos;
	}
	
	if ($rank_total > 0) {
		mes "Total Ranking: " + $rank_total;
	}
	
	next;
	return;

L_ServerState:
	// ══════════════════════════════════════════════════════
	// ESTADO DO SERVIDOR
	// ══════════════════════════════════════════════════════
	
	mes "[Debugger]";
	mes "^00FFFFESTADO DO SERVIDOR^000000";
	mes "════════════════════════";
	mes " ";
	
	// Data/Hora
	.@dia = gettime(5);
	.@mes = gettime(6);
	.@ano = gettime(7);
	.@hora = gettime(3);
	.@min = gettime(2);
	.@seg = gettime(1);
	
	mes "Data: " + .@dia + "/" + .@mes + "/" + .@ano;
	mes "Hora: " + .@hora + ":" + .@min + ":" + .@seg;
	mes " ";
	
	// Dia da semana
	setarray .@dias$[0], "Domingo", "Segunda", "Terça", "Quarta",
	                     "Quinta", "Sexta", "Sábado";
	mes "Dia da semana: " + .@dias$[gettime(4)];
	mes " ";
	
	// Timestamp
	mes "Timestamp: " + gettimetick(2);
	
	next;
	return;

L_ErrorLogs:
	// ══════════════════════════════════════════════════════
	// LOGS DE ERRO
	// ══════════════════════════════════════════════════════
	
	mes "[Debugger]";
	mes "^FF0000LOGS DE ERRO^000000";
	mes "════════════════════════";
	mes " ";
	
	if ($error_log_count == 0) {
		mes "^00FF00Nenhum erro registrado.^000000";
	}
	else {
		mes "Total de erros: ^FF0000" + $error_log_count + "^000000";
		mes " ";
		mes "Últimos 5 erros:";
		mes " ";
		
		.@start = ($error_log_count > 5) ? ($error_log_count - 5) : 0;
		
		for (.@i = .@start; .@i < $error_log_count; .@i++) {
			mes "^777777" + ((.@i - .@start + 1) + ". " + $error_log$[.@i]) + "^000000";
		}
	}
	
	next;
	return;

L_ExecuteCmd:
	// ══════════════════════════════════════════════════════
	// EXECUTAR COMANDO DE DEBUG
	// ══════════════════════════════════════════════════════
	
	mes "[Debugger]";
	mes "Comandos disponíveis:";
	mes " ";
	mes "^00FF00heal^000000 - Curar totalmente";
	mes "^00FF00zeny^000000 - Ganhar 1M zeny";
	mes "^00FF00levelup^000000 - Ganhar 1 level";
	mes "^00FF00reset_errors^000000 - Limpar logs";
	next;
	
	mes "[Debugger]";
	mes "Digite o comando:";
	next;
	
	input .@cmd$;
	
	.@cmd$ = strtolower(.@cmd$);
	
	mes "[Debugger]";
	
	switch (.@cmd$) {
		case "heal":
			percentheal 100, 100;
			mes "^00FF00✓ HP/SP restaurados!^000000";
			break;
		
		case "zeny":
			Zeny += 1000000;
			mes "^00FF00✓ +1.000.000z^000000";
			break;
		
		case "levelup":
			if (BaseLevel < 200) {
				BaseLevel += 1;
				mes "^00FF00✓ Level Up!^000000";
			}
			else {
				mes "^FF0000Level máximo!^000000";
			}
			break;
		
		case "reset_errors":
			$error_log_count = 0;
			deletearray $error_log$[0], 128;
			mes "^00FF00✓ Logs limpos!^000000";
			break;
		
		default:
			mes "^FF0000Comando desconhecido!^000000";
			break;
	}
	
	next;
	return;
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **Técnicas de debug** - Print, visual, breakpoints  
✅ **Assertions** - Assert, AssertEquals, AssertRange  
✅ **Test Suite** - 25 testes automatizados  
✅ **RunTest()** - Framework de testes  
✅ **Debugger interativo** - Inspeção em tempo real  
✅ **Test Report** - Relatório de sucesso/falha  
✅ **debugmes** - Log no console  
✅ **Metodologia** - Científica para encontrar bugs  

### Checklist de Maestria

- [ ] Escrevo testes para código crítico?
- [ ] Uso assertions para verificar condições?
- [ ] debugmes para rastrear execução?
- [ ] Test suite cobre casos importantes?
- [ ] Testo edge cases?
- [ ] Debugger ajuda a diagnosticar problemas?
- [ ] Logs são claros e informativos?

### Metodologia de Debug

```
1. REPRODUZIR o bug
   └─ Passos exatos para causar o erro

2. ISOLAR a causa
   └─ Usar debugmes para rastrear fluxo
   └─ Verificar variáveis em pontos-chave

3. DIAGNOSTICAR o problema
   └─ Qual a causa raiz?
   └─ Por que está acontecendo?

4. CORRIGIR o bug
   └─ Implementar solução
   └─ Testar a correção

5. VERIFICAR que não criou novos bugs
   └─ Executar test suite completo
   └─ Testar casos relacionados

6. DOCUMENTAR a correção
   └─ O que era o bug?
   └─ Como foi corrigido?
   └─ Como prevenir no futuro?
```

### Boas Práticas de Testes

```
✅ Testar código ANTES de deploy
✅ Criar testes para bugs corrigidos
✅ Cobrir casos normais E edge cases
✅ Testes devem ser reproduzíveis
✅ Um teste = uma coisa
✅ Nomes descritivos para testes
✅ Assertions claras
✅ Test suite rápido (< 1 minuto)
```

---

**[→ Próxima Aula: Performance e Otimização](aula-17-performance.md)**

[← Aula Anterior](aula-15-error-handling.md) | [Voltar ao Módulo](README.md)

