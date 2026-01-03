# Aula 19: Debugging e Testes - Encontrar e Corrigir Bugs

## 🎯 Objetivo da Aula

Dominar técnicas de debugging, criar sistemas de log robustos, implementar testes automatizados, usar ferramentas de diagnóstico, identificar e corrigir bugs rapidamente, e desenvolver práticas de desenvolvimento preventivo de erros.

**Duração estimada:** 2h  
**Nível:** Avançado  
**Pré-requisito:** Aulas 01-18

---

## 📖 O Que É Debugging?

**Debugging** = Encontrar e ELIMINAR bugs (erros) no código!

### Analogia do Mundo Real

```
DESENVOLVIMENTO:

SEM DEBUGGING:            COM DEBUGGING:
══════════════            ══════════════

"Não funciona!"           1. Identificar problema
*frustração*              2. Isolar causa
*tenta aleatoriamente*    3. Reproduzir bug
*mais frustração*         4. Corrigir
                          5. Verificar fix
Resultado: ???            
                          Resultado: ✓ FUNCIONA!
```

---

## 💡 Técnicas de Debugging

### 1. Print Debugging (dispbottom/announce)

```javascript
prontera,150,150,4	script	Debug Demo	4_M_SAGE_C	{
	
	// ══════════════════════════════════════════════════════
	// DEBUG COM dispbottom
	// ══════════════════════════════════════════════════════
	
	.@valor = 100;
	dispbottom "DEBUG: .@valor = " + .@valor;  // ← Mostra para player
	
	.@valor *= 2;
	dispbottom "DEBUG: Após multiplicar = " + .@valor;
	
	// ══════════════════════════════════════════════════════
	// DEBUG COM announce
	// ══════════════════════════════════════════════════════
	
	announce "DEBUG: Checkpoint 1 atingido!", bc_self;  // ← Só para você
	
	// ══════════════════════════════════════════════════════
	// DEBUG CONDICIONAL
	// ══════════════════════════════════════════════════════
	
	if ($debug_mode) {
		announce "DEBUG: Sistema em modo debug!", bc_all;
	}
	
	close;
}
```

### 2. Sistema de Log Completo

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE LOG PROFISSIONAL
//═══════════════════════════════════════════════════════════

function	script	Log	{
	.@nivel$ = getarg(0);   // "DEBUG", "INFO", "WARN", "ERROR"
	.@sistema$ = getarg(1); // "Quest", "Shop", "Combat"
	.@msg$ = getarg(2);     // Mensagem
	
	// ══════════════════════════════════════════════════════
	// TIMESTAMP
	// ══════════════════════════════════════════════════════
	
	.@ano = gettime(7);
	.@mes = gettime(6);
	.@dia = gettime(5);
	.@hora = gettime(3);
	.@min = gettime(2);
	.@seg = gettime(1);
	
	// Formatar: YYYY-MM-DD HH:MM:SS
	.@timestamp$ = .@ano + "-" +
	               ((.@mes < 10) ? "0" : "") + .@mes + "-" +
	               ((.@dia < 10) ? "0" : "") + .@dia + " " +
	               ((.@hora < 10) ? "0" : "") + .@hora + ":" +
	               ((.@min < 10) ? "0" : "") + .@min + ":" +
	               ((.@seg < 10) ? "0" : "") + .@seg;
	
	// ══════════════════════════════════════════════════════
	// FORMATAR LOG
	// ══════════════════════════════════════════════════════
	
	.@player$ = strcharinfo(0);
	.@map$ = strcharinfo(3);
	
	.@log$ = "[" + .@timestamp$ + "] [" + .@nivel$ + "] [" + .@sistema$ + "] " +
	         .@player$ + " @ " + .@map$ + ": " + .@msg$;
	
	// ══════════════════════════════════════════════════════
	// SALVAR LOG
	// ══════════════════════════════════════════════════════
	
	logmes .@log$;  // Salva em npc_log.log
	
	// ══════════════════════════════════════════════════════
	// MOSTRAR NO JOGO (SE DEBUG ATIVO)
	// ══════════════════════════════════════════════════════
	
	if ($debug_mode || .@nivel$ == "ERROR") {
		// Cores por nível
		if (.@nivel$ == "DEBUG") .@cor$ = "^999999";
		else if (.@nivel$ == "INFO") .@cor$ = "^00FF00";
		else if (.@nivel$ == "WARN") .@cor$ = "^FFD700";
		else if (.@nivel$ == "ERROR") .@cor$ = "^FF0000";
		
		dispbottom .@cor$ + "[" + .@nivel$ + "] " + .@msg$ + "^000000";
	}
	
	return;
}

//═══════════════════════════════════════════════════════════
// USO DO SISTEMA DE LOG
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Logger Demo	4_M_SAGE_A	{
	
	callfunc("Log", "INFO", "Quest", "Player iniciou conversa");
	
	mes "[Logger Demo]";
	mes "Quer iniciar a quest?";
	next;
	
	if (select("Sim:Não") == 2) {
		callfunc("Log", "INFO", "Quest", "Player recusou quest");
		close;
	}
	
	// Validações com log
	if (BaseLevel < 50) {
		callfunc("Log", "WARN", "Quest", "Level insuficiente (Level: " + BaseLevel + ")");
		
		mes "[Logger Demo]";
		mes "^FF0000Level insuficiente!^000000";
		close;
	}
	
	if (countitem(501) < 10) {
		callfunc("Log", "ERROR", "Quest", "Item insuficiente (Tem: " + countitem(501) + ", Precisa: 10)");
		
		mes "[Logger Demo]";
		mes "^FF0000Você precisa de 10 Red Potions!^000000";
		close;
	}
	
	// Sucesso
	delitem 501, 10;
	Zeny += 10000;
	
	callfunc("Log", "INFO", "Quest", "Quest completa! Recompensa: 10000z");
	
	mes "[Logger Demo]";
	mes "^00FF00Quest completa!^000000";
	
	close;
}
```

**Exemplo de Log Gerado:**

```
[2025-12-27 15:30:45] [INFO] [Quest] PlayerName @ prontera: Player iniciou conversa
[2025-12-27 15:30:48] [WARN] [Quest] PlayerName @ prontera: Level insuficiente (Level: 35)
[2025-12-27 15:31:05] [ERROR] [Quest] OtherPlayer @ prontera: Item insuficiente (Tem: 5, Precisa: 10)
[2025-12-27 15:32:10] [INFO] [Quest] PlayerName @ prontera: Quest completa! Recompensa: 10000z
```

---

## 🎮 Exemplo: Assert System

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE ASSERTIONS (VERIFICAÇÕES)
//═══════════════════════════════════════════════════════════

function	script	Assert	{
	.@condicao = getarg(0);
	.@msg$ = getarg(1);
	
	if (!.@condicao) {
		// ASSERTION FALHOU!
		.@stack$ = "Assert Failed: " + .@msg$;
		
		// Log
		callfunc("Log", "ERROR", "Assert", .@stack$);
		
		// Avisar player
		mes "^FF0000═══ ASSERTION ERROR ═══^000000";
		mes .@msg$;
		mes " ";
		mes "Contate um GM!";
		
		// Avisar GMs
		announce "ASSERTION FAILED: " + .@msg$, bc_all;
		
		close;
	}
	
	return;
}

//═══════════════════════════════════════════════════════════
// USO
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Assert Demo	4_M_SAGE_B	{
	
	// ══════════════════════════════════════════════════════
	// VERIFICAÇÕES COM ASSERT
	// ══════════════════════════════════════════════════════
	
	.@item_id = 501;
	.@quantidade = 10;
	
	// Assert: quantidade deve ser > 0
	callfunc("Assert", .@quantidade > 0, "Quantidade deve ser positiva!");
	
	// Assert: item deve existir
	.@nome$ = getitemname(.@item_id);
	callfunc("Assert", .@nome$ != "", "Item ID " + .@item_id + " não existe!");
	
	// Assert: player tem espaço no inventário
	callfunc("Assert", checkweight(.@item_id, .@quantidade), "Inventário cheio!");
	
	// Se chegou aqui, todas assertions passaram!
	getitem .@item_id, .@quantidade;
	
	mes "[Assert Demo]";
	mes "^00FF00Item entregue com sucesso!^000000";
	
	close;
}
```

---

## 🔢 Exemplo: Sistema de Testes Automatizados

```javascript
//═══════════════════════════════════════════════════════════
// FRAMEWORK DE TESTES
//═══════════════════════════════════════════════════════════

function	script	TestEqual	{
	.@esperado = getarg(0);
	.@obtido = getarg(1);
	.@nome_teste$ = getarg(2);
	
	if (.@esperado == .@obtido) {
		$testes_passaram++;
		dispbottom "^00FF00✓ PASS:^000000 " + .@nome_teste$;
		return 1;
	}
	else {
		$testes_falharam++;
		dispbottom "^FF0000✗ FAIL:^000000 " + .@nome_teste$;
		dispbottom "  Esperado: " + .@esperado + ", Obtido: " + .@obtido;
		return 0;
	}
}

function	script	TestTrue	{
	.@condicao = getarg(0);
	.@nome_teste$ = getarg(1);
	
	if (.@condicao) {
		$testes_passaram++;
		dispbottom "^00FF00✓ PASS:^000000 " + .@nome_teste$;
		return 1;
	}
	else {
		$testes_falharam++;
		dispbottom "^FF0000✗ FAIL:^000000 " + .@nome_teste$;
		return 0;
	}
}

//═══════════════════════════════════════════════════════════
// TESTES
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Test Runner	4_M_SAGE_C	{
	
	mes "[Test Runner]";
	mes "Executando testes...";
	next;
	
	$testes_passaram = 0;
	$testes_falharam = 0;
	
	// ══════════════════════════════════════════════════════
	// TESTES DE MATEMÁTICA
	// ══════════════════════════════════════════════════════
	
	callfunc("TestEqual", 5, 2 + 3, "Soma 2 + 3");
	callfunc("TestEqual", 10, 5 * 2, "Multiplicação 5 * 2");
	callfunc("TestEqual", 3, 9 / 3, "Divisão 9 / 3");
	callfunc("TestEqual", 1, 10 % 3, "Módulo 10 % 3");
	
	// ══════════════════════════════════════════════════════
	// TESTES DE STRING
	// ══════════════════════════════════════════════════════
	
	.@str$ = "Hello";
	callfunc("TestEqual", 5, getstrlen(.@str$), "Tamanho de 'Hello'");
	callfunc("TestEqual", "H", charat(.@str$, 0), "Primeiro char de 'Hello'");
	
	// ══════════════════════════════════════════════════════
	// TESTES DE LÓGICA
	// ══════════════════════════════════════════════════════
	
	callfunc("TestTrue", 1 && 1, "AND verdadeiro");
	callfunc("TestTrue", !(0 && 1), "AND falso");
	callfunc("TestTrue", 1 || 0, "OR verdadeiro");
	
	// ══════════════════════════════════════════════════════
	// TESTES DE ARRAY
	// ══════════════════════════════════════════════════════
	
	setarray .@arr[0], 10, 20, 30;
	callfunc("TestEqual", 3, getarraysize(.@arr), "Tamanho do array");
	callfunc("TestEqual", 10, .@arr[0], "Array[0]");
	callfunc("TestEqual", 30, .@arr[2], "Array[2]");
	
	// ══════════════════════════════════════════════════════
	// RESULTADO
	// ══════════════════════════════════════════════════════
	
	.@total = $testes_passaram + $testes_falharam;
	.@taxa = ($testes_passaram * 100) / .@total;
	
	mes "[Test Runner]";
	mes "^FFD700═══ RESULTADO DOS TESTES ═══^000000";
	mes " ";
	mes "^00FF00Passou:^000000 " + $testes_passaram;
	mes "^FF0000Falhou:^000000 " + $testes_falharam;
	mes "^FFD700Total:^000000 " + .@total;
	mes " ";
	mes "Taxa de sucesso: " + .@taxa + "%";
	mes " ";
	
	if ($testes_falharam == 0) {
		emotion e_no1;
		mes "^00FF00✓ TODOS OS TESTES PASSARAM!^000000";
	}
	else {
		emotion e_sob;
		mes "^FF0000✗ ALGUNS TESTES FALHARAM!^000000";
	}
	
	close;
}
```

**Saída dos Testes:**

```
✓ PASS: Soma 2 + 3
✓ PASS: Multiplicação 5 * 2
✓ PASS: Divisão 9 / 3
✓ PASS: Módulo 10 % 3
✓ PASS: Tamanho de 'Hello'
✓ PASS: Primeiro char de 'Hello'
✓ PASS: AND verdadeiro
✓ PASS: AND falso
✓ PASS: OR verdadeiro
✓ PASS: Tamanho do array
✓ PASS: Array[0]
✓ PASS: Array[2]

═══ RESULTADO DOS TESTES ═══

Passou: 12
Falhou: 0
Total: 12

Taxa de sucesso: 100%

✓ TODOS OS TESTES PASSARAM!
```

---

## 🎯 Técnicas de Diagnóstico

### 1. Variável Watchdog

```javascript
// Monitora mudanças em variável
prontera,155,155,4	script	Watchdog	4_M_SAGE_A	{
	
	.@antigo = #minha_var;
	
	// ... código que pode modificar #minha_var ...
	
	#minha_var = 100;
	
	if (#minha_var != .@antigo) {
		callfunc("Log", "DEBUG", "Watchdog", 
			"#minha_var mudou de " + .@antigo + " para " + #minha_var);
	}
	
	close;
}
```

### 2. Checkpoint System

```javascript
prontera,160,160,4	script	Checkpoint	4_M_SAGE_B	{
	
	callfunc("Log", "DEBUG", "Flow", "Checkpoint 1");
	
	// Código 1
	
	callfunc("Log", "DEBUG", "Flow", "Checkpoint 2");
	
	// Código 2
	
	callfunc("Log", "DEBUG", "Flow", "Checkpoint 3");
	
	// Se log para em Checkpoint 2, problema está no Código 2!
	
	close;
}
```

### 3. Stack Trace Manual

```javascript
function	script	MinhaFuncao	{
	callfunc("Log", "DEBUG", "Stack", "Entrou em MinhaFuncao");
	
	// ... código ...
	
	callsub(L_SubRotina);
	
	callfunc("Log", "DEBUG", "Stack", "Saiu de MinhaFuncao");
	return;

L_SubRotina:
	callfunc("Log", "DEBUG", "Stack", "  Entrou em L_SubRotina");
	
	// ... código ...
	
	callfunc("Log", "DEBUG", "Stack", "  Saiu de L_SubRotina");
	return;
}
```

---

## 📚 Bugs Comuns e Soluções

### 1. Variável Não Definida

```javascript
// ❌ PROBLEMA
mes "Valor: " + .@undefined;  // Mostra 0 ou vazio!

// ✅ SOLUÇÃO: Sempre inicialize
.@valor = 0;
mes "Valor: " + .@valor;
```

### 2. Array Out of Bounds

```javascript
// ❌ PROBLEMA
setarray .@arr[0], 10, 20, 30;
mes .@arr[5];  // Índice não existe!

// ✅ SOLUÇÃO: Verifique tamanho
.@size = getarraysize(.@arr);
if (.@indice < .@size) {
	mes .@arr[.@indice];
}
```

### 3. Loop Infinito

```javascript
// ❌ PROBLEMA
.@i = 0;
while (.@i < 10) {
	mes "Loop";
	// Esqueceu de incrementar .@i!
}

// ✅ SOLUÇÃO: Sempre incremente
.@i = 0;
while (.@i < 10) {
	mes "Loop " + .@i;
	.@i++;  // ← CRÍTICO!
}
```

### 4. Escopo de Variável

```javascript
// ❌ PROBLEMA
callsub(L_Calc);
mes .@resultado;  // VAZIO! Variável local morreu

L_Calc:
	.@resultado = 100;
	return;

// ✅ SOLUÇÃO: Use variável apropriada
callsub(L_Calc);
mes @resultado;  // OK! Variável temporária

L_Calc:
	@resultado = 100;
	return;
```

### 5. Divisão por Zero

```javascript
// ❌ PROBLEMA
.@resultado = 100 / .@divisor;  // Se .@divisor = 0, ERRO!

// ✅ SOLUÇÃO: Valide antes
if (.@divisor != 0) {
	.@resultado = 100 / .@divisor;
}
else {
	callfunc("Log", "ERROR", "Math", "Tentativa de divisão por zero!");
	.@resultado = 0;
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **Print debugging** - dispbottom, announce  
✅ **Sistema de log** - Níveis, timestamp, cores  
✅ **Assertions** - Verificações automáticas  
✅ **Testes automatizados** - TestEqual, TestTrue  
✅ **Diagnóstico** - Watchdog, checkpoint, stack  
✅ **Bugs comuns** - E como evitá-los  
✅ **Boas práticas** - Logging profissional  
✅ **Debugging mindset** - Abordagem sistemática  

### Checklist de Maestria

- [ ] Uso logging extensivamente?
- [ ] Implemento testes para funções críticas?
- [ ] Valido entrada do usuário sempre?
- [ ] Inicializo variáveis corretamente?
- [ ] Verifico bounds de arrays?
- [ ] Trato divisão por zero?
- [ ] Uso assertions para garantias?
- [ ] Debug sistematicamente (não aleatoriamente)?

### Fluxo de Debugging

```
1. REPRODUZIR BUG
   └─ Passos exatos para erro ocorrer

2. ISOLAR PROBLEMA
   └─ Binary search (checkpoint)
   └─ Qual parte do código falha?

3. IDENTIFICAR CAUSA
   └─ Adicionar logs
   └─ Inspecionar variáveis

4. FORMULAR FIX
   └─ Como corrigir?
   └─ Há side effects?

5. IMPLEMENTAR FIX
   └─ Fazer mudança mínima

6. TESTAR FIX
   └─ Bug original corrigido?
   └─ Não quebrou outra coisa?

7. PREVENIR RECORRÊNCIA
   └─ Adicionar teste
   └─ Adicionar assertion
```

### Níveis de Log Recomendados

```
DEBUG:  Informação detalhada (desenvolvimento)
INFO:   Eventos normais importantes
WARN:   Situação anormal mas recuperável
ERROR:  Erro que precisa atenção
FATAL:  Sistema não pode continuar
```

---

**[→ Próxima Aula: Projeto Final do Módulo](aula-20-projeto-final.md)**

[← Aula Anterior](aula-18-strings-avancadas.md) | [Voltar ao Módulo](README.md)

