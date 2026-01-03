# Aula 15: Tratamento de Erros - Robustez e Confiabilidade

## 🎯 Objetivo da Aula

Implementar tratamento robusto de erros, criar sistemas à prova de falhas, desenvolver logs estruturados, construir recovery automático, prevenir crashes, e garantir experiência do usuário mesmo em situações de erro.

**Duração estimada:** 2h30  
**Nível:** Avançado  
**Pré-requisito:** Aulas 01-14

---

## 📖 O Que São Erros?

**Erro** = Situação inesperada que pode quebrar o fluxo normal do script!

### Analogia do Mundo Real

```
PILOTO DE AVIÃO:

Sem Tratamento:           Com Tratamento:
═══════════════          ═══════════════

Motor falha              Motor falha
└─ PÂNICO!               ├─ DETECTAR problema
   └─ CRASH!             ├─ ATIVAR motor reserva
                         ├─ ALERTAR torre
                         ├─ POUSAR com segurança
                         └─ LOG do incidente

Catástrofe               Problema resolvido!
```

**Tratamento de Erros** = Plano B, C, D... para quando algo dá errado!

---

## 💡 Tipos de Erros

```javascript
//═══════════════════════════════════════════════════════════
// CATEGORIAS DE ERROS
//═══════════════════════════════════════════════════════════

// ══════════════════════════════════════════════════════
// 1. ERROS DE INPUT
// ══════════════════════════════════════════════════════

Usuário digita valor inválido
Valor fora do range esperado
Tipo de dados incorreto

// ══════════════════════════════════════════════════════
// 2. ERROS DE ESTADO
// ══════════════════════════════════════════════════════

Operação em estado inválido
Pré-requisitos não cumpridos
Recursos insuficientes

// ══════════════════════════════════════════════════════
// 3. ERROS DE LÓGICA
// ══════════════════════════════════════════════════════

Divisão por zero
Array out of bounds
Null/undefined access

// ══════════════════════════════════════════════════════
// 4. ERROS DE SISTEMA
// ══════════════════════════════════════════════════════

Variável não existe
Função não encontrada
Comando inválido
```

---

## 📊 Sistema de Tratamento de Erros

```javascript
//═══════════════════════════════════════════════════════════
// FRAMEWORK DE TRATAMENTO DE ERROS
//═══════════════════════════════════════════════════════════

-	script	ErrorHandler	-1	{

OnInit:
	// Configurações
	$error_log_enabled = 1;
	$error_notify_gm = 1;
	$error_auto_recover = 1;
	
	end;

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: LOG_ERROR
// ═══════════════════════════════════════════════════════════
function	script	LogError	{
	.@severity$ = getarg(0);  // "INFO", "WARNING", "ERROR", "CRITICAL"
	.@message$ = getarg(1);
	.@location$ = getarg(2);  // Nome do NPC/função
	
	// Timestamp
	.@time$ = "[" + gettime(7) + "-" + gettime(6) + "-" + gettime(5) + " " +
	          gettime(3) + ":" + gettime(2) + ":" + gettime(1) + "]";
	
	// Montar log
	.@log$ = .@time$ + " [" + .@severity$ + "] " + .@location$ + ": " + .@message$;
	
	// Player info (se aplicável)
	if (getcharid(0) > 0) {
		.@log$ += " (Player: " + strcharinfo(0) + " / AID: " + getcharid(3) + ")";
	}
	
	// Log no console
	debugmes .@log$;
	
	// Salvar em arquivo (simulado com variável global)
	$error_log$[$error_log_count] = .@log$;
	$error_log_count++;
	
	// Limitar tamanho do log (últimos 100)
	if ($error_log_count > 100) {
		deletearray $error_log$[0], 1;
		$error_log_count--;
	}
	
	// Notificar GMs se crítico
	if ($error_notify_gm && (.@severity$ == "ERROR" || .@severity$ == "CRITICAL")) {
		announce "[ERROR SYSTEM] " + .@message$ + " (" + .@location$ + ")", bc_all, 0xFF0000;
	}
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: SAFE_DIVIDE (Divisão segura)
// ═══════════════════════════════════════════════════════════
function	script	SafeDivide	{
	.@numerator = getarg(0);
	.@denominator = getarg(1);
	.@default_value = (getargcount() >= 3) ? getarg(2) : 0;
	
	if (.@denominator == 0) {
		callfunc("LogError", "WARNING", "Division by zero attempted", "SafeDivide");
		return .@default_value;
	}
	
	return .@numerator / .@denominator;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: SAFE_ARRAY_GET (Acesso seguro a array)
// ═══════════════════════════════════════════════════════════
function	script	SafeArrayGet	{
	// getarg(0) = índice
	// getarg(1..N) = array
	// getarg(last) = default value
	
	.@index = getarg(0);
	.@size = getargcount() - 2;  // -2 (índice e default)
	.@default = getarg(getargcount() - 1);
	
	if (.@index < 0 || .@index >= .@size) {
		callfunc("LogError", "WARNING", 
			"Array index out of bounds: " + .@index + " (size: " + .@size + ")",
			"SafeArrayGet");
		return .@default;
	}
	
	return getarg(.@index + 1);
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: TRY_EXECUTE (Executar com fallback)
// ═══════════════════════════════════════════════════════════
function	script	TryExecute	{
	.@command$ = getarg(0);
	
	// Executar comando (simulado)
	// Em produção, usar atcommand ou donpcevent
	
	// Se falhar, retornar 0
	// Se sucesso, retornar 1
	
	return 1;
}
}

//═══════════════════════════════════════════════════════════
// EXEMPLO DE USO
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Error Demo	4_M_SAGE_C	{
	
	mes "[Error Demo]";
	mes "Demonstração de Tratamento de Erros";
	next;
	
L_Menu:
	mes "[Error Demo]";
	mes "Escolha um teste:";
	next;
	
	switch(select("Divisão por Zero:Array Out of Bounds:Valor Negativo:Ver Logs:Sair")) {
		case 1: callsub(L_TestDivision); break;
		case 2: callsub(L_TestArray); break;
		case 3: callsub(L_TestNegative); break;
		case 4: callsub(L_ViewLogs); break;
		case 5: close;
	}
	
	goto L_Menu;

L_TestDivision:
	// ══════════════════════════════════════════════════════
	// TESTE: DIVISÃO POR ZERO
	// ══════════════════════════════════════════════════════
	
	mes "[Error Demo]";
	mes "Digite um número para dividir 100:";
	next;
	
	input .@divisor;
	
	// SEM tratamento (PERIGOSO!)
	// .@result = 100 / .@divisor;  // CRASH se .@divisor = 0!
	
	// COM tratamento
	.@result = callfunc("SafeDivide", 100, .@divisor, -1);
	
	mes "[Error Demo]";
	
	if (.@result == -1) {
		mes "^FF0000Erro: Divisão por zero!^000000";
		mes " ";
		mes "Resultado padrão retornado: -1";
	}
	else {
		mes "Resultado: ^00FF00" + .@result + "^000000";
	}
	
	next;
	return;

L_TestArray:
	// ══════════════════════════════════════════════════════
	// TESTE: ARRAY OUT OF BOUNDS
	// ══════════════════════════════════════════════════════
	
	setarray .@itens$[0], "Espada", "Escudo", "Poção";
	.@size = getarraysize(.@itens$);
	
	mes "[Error Demo]";
	mes "Array: Espada, Escudo, Poção";
	mes "Tamanho: " + .@size;
	mes " ";
	mes "Digite um índice (0-" + (.@size - 1) + "):";
	next;
	
	input .@index;
	
	// SEM tratamento (PERIGOSO!)
	// .@item$ = .@itens$[.@index];  // Pode acessar índice inválido!
	
	// COM tratamento
	.@item$ = callfunc("SafeArrayGet", .@index,
		.@itens$[0], .@itens$[1], .@itens$[2],
		"(não encontrado)");
	
	mes "[Error Demo]";
	
	if (.@item$ == "(não encontrado)") {
		mes "^FF0000Erro: Índice inválido!^000000";
		mes " ";
		mes "Índice: " + .@index;
		mes "Válido: 0-" + (.@size - 1);
	}
	else {
		mes "Item: ^00FF00" + .@item$ + "^000000";
	}
	
	next;
	return;

L_TestNegative:
	// ══════════════════════════════════════════════════════
	// TESTE: VALOR NEGATIVO
	// ══════════════════════════════════════════════════════
	
	mes "[Error Demo]";
	mes "Digite sua idade:";
	next;
	
	input .@idade;
	
	// Validar
	if (.@idade < 0) {
		callfunc("LogError", "WARNING", 
			"Idade negativa informada: " + .@idade,
			"Error Demo");
		
		mes "[Error Demo]";
		mes "^FF0000Erro: Idade não pode ser negativa!^000000";
		mes " ";
		mes "Valor informado: " + .@idade;
		mes "Erro foi registrado no log.";
		next;
		return;
	}
	
	if (.@idade > 150) {
		callfunc("LogError", "INFO",
			"Idade suspeita informada: " + .@idade,
			"Error Demo");
		
		mes "[Error Demo]";
		mes "^FFD700Aviso: Idade muito alta!^000000";
		mes " ";
		mes "Valor informado: " + .@idade;
		mes "Prosseguindo mesmo assim...";
		next;
	}
	
	mes "[Error Demo]";
	mes "Idade registrada: ^00FF00" + .@idade + "^000000";
	
	next;
	return;

L_ViewLogs:
	// ══════════════════════════════════════════════════════
	// VER LOGS DE ERRO
	// ══════════════════════════════════════════════════════
	
	mes "[Error Demo]";
	mes "^FFD700═══ LOGS DE ERRO ═══^000000";
	mes " ";
	
	if ($error_log_count == 0) {
		mes "Nenhum erro registrado.";
	}
	else {
		.@start = ($error_log_count > 5) ? ($error_log_count - 5) : 0;
		mes "Últimos " + ($error_log_count - .@start) + " erros:";
		mes " ";
		
		for (.@i = .@start; .@i < $error_log_count; .@i++) {
			mes "^777777" + $error_log$[.@i] + "^000000";
		}
	}
	
	next;
	return;
}
```

---

## 🎮 Exemplo 1: Sistema de Transação Segura

```javascript
//═══════════════════════════════════════════════════════════
// TRANSAÇÃO ATÔMICA (TUDO OU NADA)
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Safe Transaction	4_M_SAGE_A	{
	
	mes "[Safe Transaction]";
	mes "Crafting seguro!";
	mes " ";
	mes "^FFD700Receita: Espada +5^000000";
	mes " ";
	mes "Materiais:";
	mes "  • 10x Iron";
	mes "  • 5x Steel";
	mes "  • 1000z";
	next;
	
	// ══════════════════════════════════════════════════════
	// FASE 1: VALIDAÇÃO (TUDO ANTES DE EXECUTAR)
	// ══════════════════════════════════════════════════════
	
	.@iron_needed = 10;
	.@steel_needed = 5;
	.@zeny_needed = 1000;
	
	.@errors = 0;
	.@error_msg$ = "";
	
	// Validar Iron
	if (countitem(998) < .@iron_needed) {
		.@errors++;
		.@error_msg$ += "^FF0000✗ Iron insuficiente^000000\n";
		.@error_msg$ += "  Necessário: " + .@iron_needed + "\n";
		.@error_msg$ += "  Você tem: " + countitem(998) + "\n";
		
		callfunc("LogError", "INFO", 
			"Craft falhou: Iron insuficiente (" + strcharinfo(0) + ")",
			"Safe Transaction");
	}
	else {
		.@error_msg$ += "^00FF00✓ Iron^000000\n";
	}
	
	// Validar Steel
	if (countitem(999) < .@steel_needed) {
		.@errors++;
		.@error_msg$ += "^FF0000✗ Steel insuficiente^000000\n";
		.@error_msg$ += "  Necessário: " + .@steel_needed + "\n";
		.@error_msg$ += "  Você tem: " + countitem(999) + "\n";
		
		callfunc("LogError", "INFO",
			"Craft falhou: Steel insuficiente (" + strcharinfo(0) + ")",
			"Safe Transaction");
	}
	else {
		.@error_msg$ += "^00FF00✓ Steel^000000\n";
	}
	
	// Validar Zeny
	if (Zeny < .@zeny_needed) {
		.@errors++;
		.@error_msg$ += "^FF0000✗ Zeny insuficiente^000000\n";
		.@error_msg$ += "  Necessário: " + .@zeny_needed + "z\n";
		.@error_msg$ += "  Você tem: " + Zeny + "z\n";
		
		callfunc("LogError", "INFO",
			"Craft falhou: Zeny insuficiente (" + strcharinfo(0) + ")",
			"Safe Transaction");
	}
	else {
		.@error_msg$ += "^00FF00✓ Zeny^000000\n";
	}
	
	// Validar peso
	if (checkweight(1108, 1) == 0) {
		.@errors++;
		.@error_msg$ += "^FF0000✗ Peso insuficiente^000000\n";
		
		callfunc("LogError", "INFO",
			"Craft falhou: Peso insuficiente (" + strcharinfo(0) + ")",
			"Safe Transaction");
	}
	else {
		.@error_msg$ += "^00FF00✓ Peso^000000\n";
	}
	
	// ══════════════════════════════════════════════════════
	// MOSTRAR VALIDAÇÃO
	// ══════════════════════════════════════════════════════
	
	mes "[Safe Transaction]";
	mes "^FFD700Validação:^000000";
	mes .@error_msg$;
	
	if (.@errors > 0) {
		mes " ";
		mes "^FF0000Craft não pode ser realizado!^000000";
		mes "Corrija os erros acima.";
		close;
	}
	
	next;
	
	// ══════════════════════════════════════════════════════
	// FASE 2: CONFIRMAÇÃO
	// ══════════════════════════════════════════════════════
	
	mes "[Safe Transaction]";
	mes "Tudo validado!";
	mes " ";
	mes "Confirmar craft?";
	next;
	
	if (select("Sim:Não") == 2) {
		mes "[Safe Transaction]";
		mes "Craft cancelado.";
		close;
	}
	
	// ══════════════════════════════════════════════════════
	// FASE 3: TRANSAÇÃO (ATÔMICA)
	// ══════════════════════════════════════════════════════
	
	// Verificar NOVAMENTE antes de executar
	// (pode ter mudado entre validação e confirmação)
	
	if (countitem(998) < .@iron_needed ||
	    countitem(999) < .@steel_needed ||
	    Zeny < .@zeny_needed) {
		
		callfunc("LogError", "ERROR",
			"Estado mudou entre validação e execução!",
			"Safe Transaction");
		
		mes "[Safe Transaction]";
		mes "^FF0000Erro: Estado mudou!^000000";
		mes " ";
		mes "Seus recursos mudaram desde a validação.";
		mes "Tente novamente.";
		close;
	}
	
	// Executar transação (TUDO OU NADA)
	.@success = 1;
	
	// Remover materiais
	if (delitem(998, .@iron_needed) == 0) {
		.@success = 0;
		callfunc("LogError", "CRITICAL",
			"Falha ao remover Iron!",
			"Safe Transaction");
	}
	
	if (.@success && delitem(999, .@steel_needed) == 0) {
		.@success = 0;
		// ROLLBACK: Devolver Iron
		getitem 998, .@iron_needed;
		
		callfunc("LogError", "CRITICAL",
			"Falha ao remover Steel! Rollback executado.",
			"Safe Transaction");
	}
	
	if (.@success) {
		Zeny -= .@zeny_needed;
	}
	else {
		// Rollback completo já feito
		mes "[Safe Transaction]";
		mes "^FF0000Erro crítico na transação!^000000";
		mes " ";
		mes "Rollback executado.";
		mes "Seus itens foram devolvidos.";
		close;
	}
	
	// Dar recompensa
	getitem 1108, 1;  // Blade
	
	// ══════════════════════════════════════════════════════
	// SUCESSO!
	// ══════════════════════════════════════════════════════
	
	callfunc("LogError", "INFO",
		"Craft realizado com sucesso: Blade (" + strcharinfo(0) + ")",
		"Safe Transaction");
	
	mes "[Safe Transaction]";
	mes "^00FF00╔═══════════════════════════╗^000000";
	mes "^00FF00║  CRAFT REALIZADO!         ║^000000";
	mes "^00FF00╚═══════════════════════════╝^000000";
	mes " ";
	mes "Você recebeu:";
	mes "^FFD700Blade [2]^000000";
	
	specialeffect2 EF_ANGEL;
	
	close;
}
```

---

## 🔢 Exemplo 2: Recovery Automático

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE AUTO-RECOVERY
//═══════════════════════════════════════════════════════════

-	script	AutoRecovery	-1	{

OnInit:
	// Sistema de recovery em caso de crash/desconexão
	$recovery_enabled = 1;
	
	end;

// ═══════════════════════════════════════════════════════════
// SALVAR ESTADO (CHECKPOINT)
// ═══════════════════════════════════════════════════════════
function	script	SaveCheckpoint	{
	.@location$ = getarg(0);
	.@data$ = getarg(1);
	
	// Salvar estado atual
	#checkpoint_time = gettimetick(2);
	#checkpoint_location$ = .@location$;
	#checkpoint_data$ = .@data$;
	
	callfunc("LogError", "INFO",
		"Checkpoint salvo: " + .@location$,
		"AutoRecovery");
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// RESTAURAR ESTADO
// ═══════════════════════════════════════════════════════════
function	script	RestoreCheckpoint	{
	if (#checkpoint_time == 0) return 0;
	
	.@now = gettimetick(2);
	.@elapsed = .@now - #checkpoint_time;
	
	// Se checkpoint é muito antigo (> 1 hora), ignorar
	if (.@elapsed > 3600) {
		#checkpoint_time = 0;
		return 0;
	}
	
	callfunc("LogError", "INFO",
		"Checkpoint restaurado: " + #checkpoint_location$,
		"AutoRecovery");
	
	return 1;
}
}

prontera,160,160,4	script	Recovery Demo	4_M_SAGE_B	{
	
	// ══════════════════════════════════════════════════════
	// VERIFICAR RECOVERY
	// ══════════════════════════════════════════════════════
	
	if (callfunc("RestoreCheckpoint")) {
		mes "[Recovery Demo]";
		mes "^FFD700RECOVERY DETECTADO!^000000";
		mes " ";
		mes "Parece que você foi desconectado";
		mes "durante uma operação.";
		mes " ";
		mes "Última localização:";
		mes "^00FF00" + #checkpoint_location$ + "^000000";
		mes " ";
		mes "Dados salvos:";
		mes "^00FF00" + #checkpoint_data$ + "^000000";
		next;
		
		mes "[Recovery Demo]";
		mes "Deseja continuar de onde parou?";
		next;
		
		if (select("Sim:Não") == 1) {
			mes "[Recovery Demo]";
			mes "^00FF00Recuperando estado...^000000";
			mes " ";
			mes "Você pode continuar normalmente!";
			
			// Limpar checkpoint
			#checkpoint_time = 0;
			
			close;
		}
		else {
			// Limpar checkpoint
			#checkpoint_time = 0;
		}
	}
	
	// ══════════════════════════════════════════════════════
	// OPERAÇÃO NORMAL
	// ══════════════════════════════════════════════════════
	
	mes "[Recovery Demo]";
	mes "Iniciar operação longa?";
	next;
	
	if (select("Sim:Não") == 2) {
		close;
	}
	
	// Salvar checkpoint
	callfunc("SaveCheckpoint", "Recovery Demo", "Operação iniciada");
	
	mes "[Recovery Demo]";
	mes "Operação em andamento...";
	mes " ";
	mes "Se você desconectar agora,";
	mes "poderá continuar depois!";
	next;
	
	// Simular operação
	sleep2 2000;
	
	// Limpar checkpoint (operação completa)
	#checkpoint_time = 0;
	
	mes "[Recovery Demo]";
	mes "^00FF00Operação completa!^000000";
	
	close;
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **Tipos de erros** - Input, estado, lógica, sistema  
✅ **LogError()** - Sistema de logging estruturado  
✅ **SafeDivide()** - Prevenir divisão por zero  
✅ **SafeArrayGet()** - Acesso seguro a arrays  
✅ **Validação prévia** - Verificar ANTES de executar  
✅ **Transação atômica** - Tudo ou nada (com rollback)  
✅ **Checkpoints** - Salvar estado para recovery  
✅ **Mensagens claras** - Informar o que deu errado  

### Checklist de Maestria

- [ ] Valido TUDO antes de executar ações irreversíveis?
- [ ] Implemento rollback para transações?
- [ ] Logo erros de forma estruturada?
- [ ] Mensagens de erro são claras e úteis?
- [ ] Trato divisão por zero?
- [ ] Verifico bounds de arrays?
- [ ] Sistema tem recovery em caso de crash?
- [ ] Notifico GMs de erros críticos?

### Padrão de Transação Segura

```javascript
// ═══════════════════════════════════════════════════════════
// PADRÃO RECOMENDADO
// ═══════════════════════════════════════════════════════════

// 1. VALIDAR
if (!ValidateTudo()) {
	// Mostrar erros
	// Retornar sem executar
	return;
}

// 2. CONFIRMAR
if (!ConfirmarComUsuario()) {
	return;
}

// 3. RE-VALIDAR (estado pode ter mudado)
if (!ValidarNovamente()) {
	LogError("Estado mudou!");
	return;
}

// 4. EXECUTAR (com rollback em caso de falha)
if (!ExecutarTransacao()) {
	Rollback();
	LogError("Transação falhou!");
	return;
}

// 5. LOG DE SUCESSO
LogError("INFO", "Transação completa");
```

### Severidades de Log

```
INFO     - Operações normais (registro geral)
WARNING  - Situações suspeitas mas não críticas
ERROR    - Erros que afetam operação mas não crasham
CRITICAL - Erros graves que podem causar problemas sérios
```

---

**[→ Próxima Aula: Debug e Testes](aula-16-debug-testes.md)**

[← Aula Anterior](aula-14-validacao.md) | [Voltar ao Módulo](README.md)

