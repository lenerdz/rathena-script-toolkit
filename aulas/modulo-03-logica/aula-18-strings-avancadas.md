# Aula 18: Strings Avançadas - Manipulação de Texto

## 🎯 Objetivo da Aula

Dominar manipulação avançada de strings, formatação de texto, parsing, validação, substituição, comparação, funções de string do rAthena e técnicas para construir sistemas robustos de processamento de texto.

**Duração estimada:** 2h  
**Nível:** Avançado  
**Pré-requisito:** Aulas 01-17

---

## 📖 Strings: Poder do Texto

**Strings** são sequências de caracteres - a base da comunicação com o player!

### Analogia do Mundo Real

```
STRING = TEXTO:

"Hello World"
 ↓
[H][e][l][l][o][ ][W][o][r][l][d]
 0  1  2  3  4  5  6  7  8  9  10

Cada letra tem uma POSIÇÃO (índice)!
```

---

## 💡 Funções Fundamentais de String

### getstrlen - Tamanho

```javascript
.@texto$ = "Hello World";
.@tamanho = getstrlen(.@texto$);  // 11
```

### charat - Caractere na Posição

```javascript
.@texto$ = "Hello";
.@char$ = charat(.@texto$, 0);  // "H"
.@char$ = charat(.@texto$, 1);  // "e"
```

### setchar - Modificar Caractere

```javascript
.@texto$ = "Hello";
.@texto$ = setchar(.@texto$, "a", 4);  // "Hella"
```

### substr - Substring

```javascript
// substr(<string>, <start>, <length>)
.@texto$ = "Hello World";
.@sub$ = substr(.@texto$, 0, 5);   // "Hello"
.@sub$ = substr(.@texto$, 6, 5);   // "World"
```

### explode - Dividir String

```javascript
.@texto$ = "Apple,Banana,Orange";

// explode(<array>, <string>, <delimiter>)
explode(.@frutas$, .@texto$, ",");

// .@frutas$[0] = "Apple"
// .@frutas$[1] = "Banana"
// .@frutas$[2] = "Orange"
```

### implode - Juntar Array

```javascript
setarray .@frutas$[0], "Apple", "Banana", "Orange";

// implode(<array>, <delimiter>)
.@texto$ = implode(.@frutas$, ", ");

// "Apple, Banana, Orange"
```

### strtoupper / strtolower - Maiúsculas/Minúsculas

```javascript
.@texto$ = "Hello World";

.@upper$ = strtoupper(.@texto$);  // "HELLO WORLD"
.@lower$ = strtolower(.@texto$);  // "hello world"
```

### compare - Comparar Strings

```javascript
// compare(<str1>, <str2>)
// Retorna: 0 (iguais), -1 (str1 < str2), 1 (str1 > str2)

compare("abc", "abc");  // 0
compare("abc", "xyz");  // -1
compare("xyz", "abc");  // 1
```

---

## 📊 Exemplo 1: Sistema de Validação de Nome

```javascript
//═══════════════════════════════════════════════════════════
// VALIDADOR DE NOME DE PERSONAGEM
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Validador	4_M_SAGE_C	{
	
	mes "[Validador]";
	mes "Digite um nome para validar:";
	input .@nome$;
	
	// ══════════════════════════════════════════════════════
	// VALIDAÇÕES
	// ══════════════════════════════════════════════════════
	
	.@erros = 0;
	.@msg$ = "";
	
	// 1. Tamanho mínimo e máximo
	.@len = getstrlen(.@nome$);
	
	if (.@len < 3) {
		.@msg$ += "^FF0000✗^000000 Muito curto (mín: 3 chars)\n";
		.@erros++;
	}
	else if (.@len > 20) {
		.@msg$ += "^FF0000✗^000000 Muito longo (máx: 20 chars)\n";
		.@erros++;
	}
	else {
		.@msg$ += "^00FF00✓^000000 Tamanho OK (" + .@len + " chars)\n";
	}
	
	// 2. Primeiro caractere alfabético
	.@primeiro$ = charat(.@nome$, 0);
	
	if (.@primeiro$ >= "A" && .@primeiro$ <= "Z" ||
	    .@primeiro$ >= "a" && .@primeiro$ <= "z") {
		.@msg$ += "^00FF00✓^000000 Começa com letra\n";
	}
	else {
		.@msg$ += "^FF0000✗^000000 Deve começar com letra\n";
		.@erros++;
	}
	
	// 3. Sem caracteres especiais
	.@especiais = 0;
	
	for (.@i = 0; .@i < .@len; .@i++) {
		.@char$ = charat(.@nome$, .@i);
		
		// Permitido: A-Z, a-z, 0-9, _
		if (!(.@char$ >= "A" && .@char$ <= "Z" ||
		      .@char$ >= "a" && .@char$ <= "z" ||
		      .@char$ >= "0" && .@char$ <= "9" ||
		      .@char$ == "_")) {
			.@especiais++;
		}
	}
	
	if (.@especiais == 0) {
		.@msg$ += "^00FF00✓^000000 Sem caracteres inválidos\n";
	}
	else {
		.@msg$ += "^FF0000✗^000000 " + .@especiais + " caractere(s) inválido(s)\n";
		.@erros++;
	}
	
	// 4. Não pode ser nome reservado
	setarray .@reservados$[0], "admin", "gm", "system", "server";
	.@nome_lower$ = strtolower(.@nome$);
	.@reservado = 0;
	
	.@size = getarraysize(.@reservados$);
	for (.@i = 0; .@i < .@size; .@i++) {
		if (.@nome_lower$ == .@reservados$[.@i]) {
			.@reservado = 1;
			break;
		}
	}
	
	if (.@reservado) {
		.@msg$ += "^FF0000✗^000000 Nome reservado do sistema\n";
		.@erros++;
	}
	else {
		.@msg$ += "^00FF00✓^000000 Não é nome reservado\n";
	}
	
	// ══════════════════════════════════════════════════════
	// RESULTADO
	// ══════════════════════════════════════════════════════
	
	mes "[Validador]";
	mes "^FFD700═══ RESULTADO ═══^000000";
	mes " ";
	mes "Nome: ^0000FF" + .@nome$ + "^000000";
	mes " ";
	mes .@msg$;
	mes " ";
	
	if (.@erros == 0) {
		emotion e_no1;
		mes "^00FF00✓ NOME VÁLIDO!^000000";
	}
	else {
		emotion e_sob;
		mes "^FF0000✗ " + .@erros + " ERRO(S) ENCONTRADO(S)^000000";
	}
	
	close;
}
```

---

## 🎮 Exemplo 2: Parser de Comandos

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE COMANDOS (/comando arg1 arg2)
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Command Parser	4_M_SAGE_A	{
	
	mes "[Command Parser]";
	mes "Digite um comando:";
	mes "(ex: /give 501 10)";
	input .@input$;
	
	// ══════════════════════════════════════════════════════
	// PARSING
	// ══════════════════════════════════════════════════════
	
	// Dividir por espaços
	explode(.@parts$, .@input$, " ");
	
	.@comando$ = .@parts$[0];
	.@size = getarraysize(.@parts$);
	
	// ══════════════════════════════════════════════════════
	// PROCESSAR COMANDO
	// ══════════════════════════════════════════════════════
	
	if (.@comando$ == "/give") {
		// /give <item_id> <quantidade>
		
		if (.@size < 3) {
			mes "[Command Parser]";
			mes "^FF0000Uso: /give <item_id> <quantidade>^000000";
			close;
		}
		
		.@item_id = atoi(.@parts$[1]);  // String → Int
		.@qtd = atoi(.@parts$[2]);
		
		if (.@item_id <= 0 || .@qtd <= 0) {
			mes "[Command Parser]";
			mes "^FF0000Valores inválidos!^000000";
			close;
		}
		
		.@nome$ = getitemname(.@item_id);
		getitem .@item_id, .@qtd;
		
		mes "[Command Parser]";
		mes "^00FF00Comando executado!^000000";
		mes " ";
		mes "Item: " + .@nome$;
		mes "Quantidade: " + .@qtd;
	}
	else if (.@comando$ == "/heal") {
		// /heal [valor]
		
		.@valor = (.@size >= 2) ? atoi(.@parts$[1]) : 9999;
		
		heal .@valor, .@valor;
		
		mes "[Command Parser]";
		mes "^00FF00Curado!^000000";
		mes "HP/SP restaurados: " + .@valor;
	}
	else if (.@comando$ == "/info") {
		// /info
		
		mes "[Command Parser]";
		mes "^FFD700═══ SUAS INFORMAÇÕES ═══^000000";
		mes " ";
		mes "Nome: " + strcharinfo(0);
		mes "Level: " + BaseLevel + " / " + JobLevel;
		mes "HP: " + Hp + " / " + MaxHp;
		mes "SP: " + Sp + " / " + MaxSp;
		mes "Zeny: " + Zeny + "z";
	}
	else if (.@comando$ == "/help") {
		// /help
		
		mes "[Command Parser]";
		mes "^FFD700═══ COMANDOS DISPONÍVEIS ═══^000000";
		mes " ";
		mes "^00FF00/give^000000 <id> <qtd>";
		mes "  - Dar item";
		mes " ";
		mes "^00FF00/heal^000000 [valor]";
		mes "  - Curar HP/SP";
		mes " ";
		mes "^00FF00/info^000000";
		mes "  - Ver informações";
		mes " ";
		mes "^00FF00/help^000000";
		mes "  - Esta mensagem";
	}
	else {
		mes "[Command Parser]";
		mes "^FF0000Comando não reconhecido:^000000";
		mes .@comando$;
		mes " ";
		mes "Use ^00FF00/help^000000 para ver comandos.";
	}
	
	close;
}
```

**Parsing de Comando:**

```
INPUT: "/give 501 10"
       ↓
explode() por " "
       ↓
.@parts$[0] = "/give"
.@parts$[1] = "501"
.@parts$[2] = "10"
       ↓
atoi() converte strings → números
       ↓
.@item_id = 501
.@qtd = 10
       ↓
EXECUTAR!
```

---

## 🔢 Exemplo 3: Formatação de Texto

```javascript
//═══════════════════════════════════════════════════════════
// FUNÇÕES DE FORMATAÇÃO
//═══════════════════════════════════════════════════════════

function	script	PadLeft	{
	.@str$ = getarg(0);
	.@largura = getarg(1);
	.@char$ = getarg(2, " ");  // Default: espaço
	
	.@len = getstrlen(.@str$);
	.@falta = .@largura - .@len;
	
	for (.@i = 0; .@i < .@falta; .@i++) {
		.@str$ = .@char$ + .@str$;
	}
	
	return .@str$;
}

function	script	PadRight	{
	.@str$ = getarg(0);
	.@largura = getarg(1);
	.@char$ = getarg(2, " ");
	
	.@len = getstrlen(.@str$);
	.@falta = .@largura - .@len;
	
	for (.@i = 0; .@i < .@falta; .@i++) {
		.@str$ += .@char$;
	}
	
	return .@str$;
}

function	script	FormatarTabela	{
	.@nome$ = getarg(0);
	.@valor = getarg(1);
	
	.@nome_pad$ = callfunc("PadRight", .@nome$, 20, ".");
	.@valor_pad$ = callfunc("PadLeft", "" + .@valor, 10, " ");
	
	return .@nome_pad$ + .@valor_pad$;
}

//═══════════════════════════════════════════════════════════
// USO
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Formatador	4_M_SAGE_B	{
	
	mes "[Formatador]";
	mes "^FFD700═══ EXEMPLO DE TABELA ═══^000000";
	mes " ";
	
	mes callfunc("FormatarTabela", "Red Potion", 50);
	mes callfunc("FormatarTabela", "Blue Potion", 2500);
	mes callfunc("FormatarTabela", "White Potion", 1200);
	mes callfunc("FormatarTabela", "Yggdrasil Berry", 5000);
	
	/*
	Saída:
	Red Potion..........        50
	Blue Potion.........      2500
	White Potion........      1200
	Yggdrasil Berry.....      5000
	*/
	
	close;
}
```

---

## 🎯 Exemplo 4: Sistema de Busca/Substituição

```javascript
//═══════════════════════════════════════════════════════════
// BUSCAR E SUBSTITUIR EM STRING
//═══════════════════════════════════════════════════════════

function	script	StrReplace	{
	.@original$ = getarg(0);
	.@buscar$ = getarg(1);
	.@substituir$ = getarg(2);
	
	.@len_orig = getstrlen(.@original$);
	.@len_buscar = getstrlen(.@buscar$);
	.@resultado$ = "";
	
	.@i = 0;
	while (.@i < .@len_orig) {
		// Extrair substring do tamanho de .@buscar$
		.@sub$ = substr(.@original$, .@i, .@len_buscar);
		
		if (.@sub$ == .@buscar$) {
			// Encontrou! Substituir
			.@resultado$ += .@substituir$;
			.@i += .@len_buscar;
		}
		else {
			// Não encontrou, copiar caractere
			.@resultado$ += charat(.@original$, .@i);
			.@i++;
		}
	}
	
	return .@resultado$;
}

//═══════════════════════════════════════════════════════════
// USO
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Replacer	4_M_SAGE_C	{
	
	.@texto$ = "Hello World, Hello Universe!";
	
	mes "[Replacer]";
	mes "Original:";
	mes .@texto$;
	next;
	
	.@novo$ = callfunc("StrReplace", .@texto$, "Hello", "Hi");
	
	mes "[Replacer]";
	mes "Substituído:";
	mes .@novo$;
	// "Hi World, Hi Universe!"
	
	close;
}
```

---

## 🔄 Exemplo 5: Template System

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE TEMPLATES
//═══════════════════════════════════════════════════════════

function	script	ProcessarTemplate	{
	.@template$ = getarg(0);
	
	// Variáveis disponíveis
	.@nome$ = strcharinfo(0);
	.@level = BaseLevel;
	.@classe$ = jobname(Class);
	.@hp = Hp;
	.@maxhp = MaxHp;
	.@zeny = Zeny;
	
	// Substituir placeholders
	.@result$ = .@template$;
	.@result$ = callfunc("StrReplace", .@result$, "{nome}", .@nome$);
	.@result$ = callfunc("StrReplace", .@result$, "{level}", "" + .@level);
	.@result$ = callfunc("StrReplace", .@result$, "{classe}", .@classe$);
	.@result$ = callfunc("StrReplace", .@result$, "{hp}", "" + .@hp);
	.@result$ = callfunc("StrReplace", .@result$, "{maxhp}", "" + .@maxhp);
	.@result$ = callfunc("StrReplace", .@result$, "{zeny}", "" + .@zeny);
	
	return .@result$;
}

//═══════════════════════════════════════════════════════════
// USO
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Template Demo	4_M_SAGE_A	{
	
	.@template$ = "Olá {nome}! Você é um {classe} level {level}. HP: {hp}/{maxhp}. Zeny: {zeny}z.";
	
	.@resultado$ = callfunc("ProcessarTemplate", .@template$);
	
	mes "[Template Demo]";
	mes .@resultado$;
	// "Olá PlayerName! Você é um Swordman level 50. HP: 1234/2000. Zeny: 50000z."
	
	close;
}
```

---

## 📚 Técnicas Avançadas

### 1. Contar Ocorrências

```javascript
function	script	ContarOcorrencias	{
	.@texto$ = getarg(0);
	.@buscar$ = getarg(1);
	
	.@len_texto = getstrlen(.@texto$);
	.@len_buscar = getstrlen(.@buscar$);
	.@count = 0;
	
	for (.@i = 0; .@i <= .@len_texto - .@len_buscar; .@i++) {
		.@sub$ = substr(.@texto$, .@i, .@len_buscar);
		if (.@sub$ == .@buscar$) {
			.@count++;
		}
	}
	
	return .@count;
}

// Uso:
.@count = callfunc("ContarOcorrencias", "banana", "na");  // 2
```

### 2. Inverter String

```javascript
function	script	InverterString	{
	.@str$ = getarg(0);
	.@len = getstrlen(.@str$);
	.@result$ = "";
	
	for (.@i = .@len - 1; .@i >= 0; .@i--) {
		.@result$ += charat(.@str$, .@i);
	}
	
	return .@result$;
}

// Uso:
.@inv$ = callfunc("InverterString", "Hello");  // "olleH"
```

### 3. Validar Email

```javascript
function	script	ValidarEmail	{
	.@email$ = getarg(0);
	
	// Verificar se contém @
	.@tem_arroba = 0;
	.@len = getstrlen(.@email$);
	
	for (.@i = 0; .@i < .@len; .@i++) {
		if (charat(.@email$, .@i) == "@") {
			.@tem_arroba = 1;
			.@pos_arroba = .@i;
			break;
		}
	}
	
	if (!.@tem_arroba) return 0;  // Inválido
	
	// Verificar se tem texto antes e depois do @
	if (.@pos_arroba == 0 || .@pos_arroba == .@len - 1) {
		return 0;  // Inválido
	}
	
	// Verificar se tem ponto depois do @
	.@tem_ponto = 0;
	for (.@i = .@pos_arroba + 1; .@i < .@len; .@i++) {
		if (charat(.@email$, .@i) == ".") {
			.@tem_ponto = 1;
			break;
		}
	}
	
	return .@tem_ponto;  // 1 (válido) ou 0 (inválido)
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **Funções básicas** - getstrlen, charat, substr  
✅ **Dividir/Juntar** - explode, implode  
✅ **Maiúsculas** - strtoupper, strtolower  
✅ **Validação** - Nome, email, comandos  
✅ **Parsing** - Comandos /comando arg1 arg2  
✅ **Formatação** - PadLeft, PadRight, tabelas  
✅ **Busca/Substituição** - StrReplace  
✅ **Templates** - Placeholders {var}  

### Checklist de Maestria

- [ ] Domino funções básicas de string?
- [ ] Sei validar entrada de usuário?
- [ ] Consigo fazer parsing de comandos?
- [ ] Formato texto adequadamente?
- [ ] Implemento busca/substituição?
- [ ] Crio sistemas de templates?
- [ ] Trato edge cases (string vazia, etc)?

### Boas Práticas

```
✅ Valide sempre entrada do usuário
✅ Use getstrlen() fora de loops
✅ Trate strings vazias
✅ Documente formato esperado
✅ Mensagens de erro claras
✅ Escape caracteres especiais
✅ Teste com casos extremos
```

### Templates Úteis

```javascript
// TEMPLATE: Validar tamanho
.@len = getstrlen(.@input$);
if (.@len < MIN || .@len > MAX) {
	// Inválido
}

// TEMPLATE: Iterar caracteres
.@len = getstrlen(.@str$);
for (.@i = 0; .@i < .@len; .@i++) {
	.@char$ = charat(.@str$, .@i);
	// Processar
}

// TEMPLATE: Buscar substring
.@found = 0;
.@len = getstrlen(.@texto$);
for (.@i = 0; .@i <= .@len - .@buscar_len; .@i++) {
	.@sub$ = substr(.@texto$, .@i, .@buscar_len);
	if (.@sub$ == .@buscar$) {
		.@found = 1;
		break;
	}
}
```

---

**[→ Próxima Aula: Debugging e Testes](aula-19-debugging-testes.md)**

[← Aula Anterior](aula-17-tratamento-erros.md) | [Voltar ao Módulo](README.md)

