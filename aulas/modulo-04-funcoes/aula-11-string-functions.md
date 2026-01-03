# Aula 11: Funções de String Avançadas - Manipulação de Texto

## 🎯 Objetivo da Aula

Dominar todas as funções de manipulação de strings, criar sistema de formatação de texto, implementar parsing avançado, construir templates dinâmicos, desenvolver sistema de comandos customizados, e criar ferramentas de validação de texto.

**Duração estimada:** 2h30  
**Nível:** Avançado  
**Pré-requisito:** Aulas 01-10

---

## 📖 Funções de String no rAthena

### Principais Funções

```javascript
//═══════════════════════════════════════════════════════════
// FUNÇÕES DE STRING
//═══════════════════════════════════════════════════════════

// ══════════════════════════════════════════════════════
// MEDIÇÃO E COMPARAÇÃO
// ══════════════════════════════════════════════════════

getstrlen("texto")           // Tamanho da string
strcmp("a", "b")             // Comparar (0 = iguais)
strnstr("texto", "ex")       // Encontrar substring (retorna índice ou -1)

// ══════════════════════════════════════════════════════
// EXTRAÇÃO
// ══════════════════════════════════════════════════════

substr("Ragnarok", 0, 3)     // Retorna "Rag"
charat("Texto", 0)           // Retorna "T" (primeiro char)

// ══════════════════════════════════════════════════════
// TRANSFORMAÇÃO
// ══════════════════════════════════════════════════════

strtoupper("texto")          // "TEXTO"
strtolower("TEXTO")          // "texto"
replacestr("abc", "b", "x")  // "axc"

// ══════════════════════════════════════════════════════
// EXPLOSÃO E IMPLOSÃO
// ══════════════════════════════════════════════════════

explode(.@arr$, "a,b,c", ",")  // Array: ["a", "b", "c"]
implode(.@arr$, ":")           // String: "a:b:c"

// ══════════════════════════════════════════════════════
// VERIFICAÇÃO
// ══════════════════════════════════════════════════════

isstr(.@var)                 // É string?
```

---

## 💡 Exemplo 1: Sistema de Formatação

```javascript
//═══════════════════════════════════════════════════════════
// FUNÇÕES DE FORMATAÇÃO
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: PAD_LEFT (Preencher à esquerda)
// ═══════════════════════════════════════════════════════════
function	script	PadLeft	{
	.@str$ = getarg(0);
	.@length = getarg(1);
	.@char$ = (getargcount() >= 3) ? getarg(2) : " ";
	
	.@current_len = getstrlen(.@str$);
	.@needed = .@length - .@current_len;
	
	if (.@needed <= 0) {
		return .@str$;
	}
	
	.@padding$ = "";
	for (.@i = 0; .@i < .@needed; .@i++) {
		.@padding$ += .@char$;
	}
	
	return .@padding$ + .@str$;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: PAD_RIGHT (Preencher à direita)
// ═══════════════════════════════════════════════════════════
function	script	PadRight	{
	.@str$ = getarg(0);
	.@length = getarg(1);
	.@char$ = (getargcount() >= 3) ? getarg(2) : " ";
	
	.@current_len = getstrlen(.@str$);
	.@needed = .@length - .@current_len;
	
	if (.@needed <= 0) {
		return .@str$;
	}
	
	.@padding$ = "";
	for (.@i = 0; .@i < .@needed; .@i++) {
		.@padding$ += .@char$;
	}
	
	return .@str$ + .@padding$;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: CENTER (Centralizar texto)
// ═══════════════════════════════════════════════════════════
function	script	Center	{
	.@str$ = getarg(0);
	.@length = getarg(1);
	.@char$ = (getargcount() >= 3) ? getarg(2) : " ";
	
	.@current_len = getstrlen(.@str$);
	.@total_padding = .@length - .@current_len;
	
	if (.@total_padding <= 0) {
		return .@str$;
	}
	
	.@left_pad = .@total_padding / 2;
	.@right_pad = .@total_padding - .@left_pad;
	
	.@result$ = "";
	
	// Padding esquerdo
	for (.@i = 0; .@i < .@left_pad; .@i++) {
		.@result$ += .@char$;
	}
	
	.@result$ += .@str$;
	
	// Padding direito
	for (.@i = 0; .@i < .@right_pad; .@i++) {
		.@result$ += .@char$;
	}
	
	return .@result$;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: TRUNCATE (Truncar com...)
// ═══════════════════════════════════════════════════════════
function	script	Truncate	{
	.@str$ = getarg(0);
	.@max_len = getarg(1);
	.@suffix$ = (getargcount() >= 3) ? getarg(2) : "...";
	
	.@len = getstrlen(.@str$);
	
	if (.@len <= .@max_len) {
		return .@str$;
	}
	
	.@truncate_at = .@max_len - getstrlen(.@suffix$);
	.@result$ = substr(.@str$, 0, .@truncate_at) + .@suffix$;
	
	return .@result$;
}

// ═══════════════════════════════════════════════════════════
// DEMO: FORMATAÇÃO
// ═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Format Demo	4_M_SAGE_C	{
	
	mes "[Format Demo]";
	mes "^FFD700════════════════════════════^000000";
	
	// PadLeft
	.@num$ = "42";
	.@padded$ = callfunc("PadLeft", .@num$, 5, "0");
	mes "PadLeft:  '" + .@padded$ + "'";  // "00042"
	
	// PadRight
	.@nome$ = "Link";
	.@padded$ = callfunc("PadRight", .@nome$, 10, ".");
	mes "PadRight: '" + .@padded$ + "'";  // "Link......"
	
	// Center
	.@titulo$ = "MENU";
	.@centered$ = callfunc("Center", .@titulo$, 20, "=");
	mes "Center:   '" + .@centered$ + "'";  // "========MENU========"
	
	// Truncate
	.@longo$ = "Esta é uma mensagem muito longa que precisa ser truncada";
	.@short$ = callfunc("Truncate", .@longo$, 30);
	mes "Truncate: '" + .@short$ + "'";
	
	mes "^FFD700════════════════════════════^000000";
	
	close;
}
```

---

## 📊 Exemplo 2: Sistema de Tabelas Formatadas

```javascript
//═══════════════════════════════════════════════════════════
// TABELA FORMATADA
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Table Demo	4_M_SAGE_A	{
	
	mes "[Table Demo]";
	
	// ══════════════════════════════════════════════════════
	// DADOS DA TABELA
	// ══════════════════════════════════════════════════════
	
	setarray .@nomes$[0], "Arthur", "Beatriz", "Carlos", "Diana";
	setarray .@levels[0], 99, 85, 127, 50;
	setarray .@classes$[0], "Swordsman", "Mage", "Archer", "Acolyte";
	
	.@total = 4;
	
	// ══════════════════════════════════════════════════════
	// RENDERIZAR TABELA
	// ══════════════════════════════════════════════════════
	
	mes "^FFD700╔════════════════════════════════════╗^000000";
	mes "^FFD700║          RANKING DE PLAYERS        ║^000000";
	mes "^FFD700╠════════════════════════════════════╣^000000";
	
	// Header
	.@header$ = "║ ";
	.@header$ += callfunc("PadRight", "Nome", 12) + " │ ";
	.@header$ += callfunc("PadRight", "Level", 6) + " │ ";
	.@header$ += callfunc("PadRight", "Classe", 10) + " ";
	.@header$ += "║";
	
	mes .@header$;
	mes "^FFD700╠════════════════════════════════════╣^000000";
	
	// Linhas
	for (.@i = 0; .@i < .@total; .@i++) {
		.@nome$ = callfunc("PadRight", .@nomes$[.@i], 12);
		.@level$ = callfunc("PadLeft", .@levels[.@i] + "", 6);
		.@classe$ = callfunc("PadRight", .@classes$[.@i], 10);
		
		.@row$ = "║ " + .@nome$ + " │ " + .@level$ + " │ " + .@classe$ + " ║";
		
		mes .@row$;
	}
	
	mes "^FFD700╚════════════════════════════════════╝^000000";
	
	close;
}
```

**Resultado:**

```
╔════════════════════════════════════╗
║          RANKING DE PLAYERS        ║
╠════════════════════════════════════╣
║ Nome         │ Level  │ Classe     ║
╠════════════════════════════════════╣
║ Arthur       │     99 │ Swordsman  ║
║ Beatriz      │     85 │ Mage       ║
║ Carlos       │    127 │ Archer     ║
║ Diana        │     50 │ Acolyte    ║
╚════════════════════════════════════╝
```

---

## 🎮 Exemplo 3: Parser de Comandos

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE COMANDOS CUSTOMIZADOS
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Command Parser	4_M_SAGE_B	{
	
	mes "[Command Parser]";
	mes "Digite um comando:";
	mes " ";
	mes "^777777Exemplos:^000000";
	mes "  ^00FF00add 10 20^000000";
	mes "  ^00FF00greet João^000000";
	mes "  ^00FF00roll 1d20^000000";
	next;
	
	input .@comando$;
	
	// ══════════════════════════════════════════════════════
	// PARSEAR COMANDO
	// ══════════════════════════════════════════════════════
	
	// Explodir em espaços
	.@count = explode(.@parts$, .@comando$, " ");
	
	if (.@count == 0) {
		mes "[Command Parser]";
		mes "^FF0000Comando vazio!^000000";
		close;
	}
	
	.@cmd$ = strtolower(.@parts$[0]);
	
	mes "[Command Parser]";
	mes "^00FF00Executando: " + .@cmd$ + "^000000";
	mes " ";
	
	// ══════════════════════════════════════════════════════
	// EXECUTAR COMANDO
	// ══════════════════════════════════════════════════════
	
	switch (.@cmd$) {
		case "add":
			if (.@count < 3) {
				mes "^FF0000Uso: add <num1> <num2>^000000";
				close;
			}
			
			.@num1 = atoi(.@parts$[1]);
			.@num2 = atoi(.@parts$[2]);
			.@result = .@num1 + .@num2;
			
			mes "Resultado: " + .@num1 + " + " + .@num2 + " = ^FFD700" + .@result + "^000000";
			break;
		
		case "greet":
			if (.@count < 2) {
				mes "^FF0000Uso: greet <nome>^000000";
				close;
			}
			
			.@nome$ = "";
			for (.@i = 1; .@i < .@count; .@i++) {
				.@nome$ += .@parts$[.@i];
				if (.@i < .@count - 1) {
					.@nome$ += " ";
				}
			}
			
			mes "Olá, ^FFD700" + .@nome$ + "^000000!";
			mes "Seja bem-vindo(a)!";
			break;
		
		case "roll":
			if (.@count < 2) {
				mes "^FF0000Uso: roll <dice> (ex: 1d20)^000000";
				close;
			}
			
			// Parsear "XdY" (ex: 2d6)
			.@dice$ = .@parts$[1];
			.@d_pos = strnstr(.@dice$, "d");
			
			if (.@d_pos == -1) {
				mes "^FF0000Formato inválido! Use XdY (ex: 1d20)^000000";
				close;
			}
			
			.@num_dice$ = substr(.@dice$, 0, .@d_pos);
			.@num_sides$ = substr(.@dice$, .@d_pos + 1, getstrlen(.@dice$));
			
			.@num_dice = atoi(.@num_dice$);
			.@num_sides = atoi(.@num_sides$);
			
			if (.@num_dice <= 0 || .@num_sides <= 0) {
				mes "^FF0000Valores inválidos!^000000";
				close;
			}
			
			mes "Rolando ^FFD700" + .@num_dice + "d" + .@num_sides + "^000000...";
			mes " ";
			
			.@total = 0;
			for (.@i = 0; .@i < .@num_dice; .@i++) {
				.@roll = rand(1, .@num_sides);
				mes "Dado " + (.@i + 1) + ": [" + .@roll + "]";
				.@total += .@roll;
			}
			
			mes " ";
			mes "Total: ^FFD700" + .@total + "^000000";
			break;
		
		default:
			mes "^FF0000Comando desconhecido: " + .@cmd$ + "^000000";
			mes " ";
			mes "Comandos disponíveis:";
			mes "  • add";
			mes "  • greet";
			mes "  • roll";
			break;
	}
	
	close;
}
```

---

## 🔢 Exemplo 4: Sistema de Templates

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE TEMPLATES
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: RENDER_TEMPLATE
// Substitui {var} por valores
// ═══════════════════════════════════════════════════════════
function	script	RenderTemplate	{
	.@template$ = getarg(0);
	// getarg(1..N) = pares de chave, valor
	
	.@result$ = .@template$;
	
	// Processar cada par de substituição
	.@pairs = (getargcount() - 1) / 2;
	
	for (.@i = 0; .@i < .@pairs; .@i++) {
		.@key$ = "{" + getarg(1 + (.@i * 2)) + "}";
		.@value$ = getarg(2 + (.@i * 2));
		
		.@result$ = replacestr(.@result$, .@key$, .@value$);
	}
	
	return .@result$;
}

// ═══════════════════════════════════════════════════════════
// DEMO: TEMPLATES
// ═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Template Demo	4_M_SAGE_C	{
	
	mes "[Template Demo]";
	
	// ══════════════════════════════════════════════════════
	// TEMPLATE 1: MENSAGEM DE BOAS-VINDAS
	// ══════════════════════════════════════════════════════
	
	.@template$ = "Olá, {nome}! Você tem {level} níveis e {zeny}z.";
	
	.@rendered$ = callfunc("RenderTemplate", .@template$,
		"nome", strcharinfo(0),
		"level", BaseLevel + "",
		"zeny", Zeny + ""
	);
	
	mes .@rendered$;
	
	next;
	
	// ══════════════════════════════════════════════════════
	// TEMPLATE 2: MENSAGEM DE QUEST
	// ══════════════════════════════════════════════════════
	
	.@template$ = "Derrote {quantidade} {monstro} em {local} para receber {recompensa}!";
	
	.@rendered$ = callfunc("RenderTemplate", .@template$,
		"quantidade", "10",
		"monstro", "Porings",
		"local", "Prontera Field",
		"recompensa", "5000 EXP"
	);
	
	mes "[Template Demo]";
	mes .@rendered$;
	
	next;
	
	// ══════════════════════════════════════════════════════
	// TEMPLATE 3: ANÚNCIO
	// ══════════════════════════════════════════════════════
	
	.@template$ = "╔══════════════════════════╗\n";
	.@template$ += "║  EVENTO: {evento}  ║\n";
	.@template$ += "╠══════════════════════════╣\n";
	.@template$ += "║  Horário: {hora}         ║\n";
	.@template$ += "║  Local: {local}          ║\n";
	.@template$ += "╚══════════════════════════╝";
	
	.@rendered$ = callfunc("RenderTemplate", .@template$,
		"evento", "Boss Semanal",
		"hora", "15:00",
		"local", "Prontera"
	);
	
	mes "[Template Demo]";
	mes .@rendered$;
	
	close;
}
```

---

## 📚 Funções Úteis Adicionais

```javascript
//═══════════════════════════════════════════════════════════
// MAIS FUNÇÕES DE STRING
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: STARTS_WITH
// ═══════════════════════════════════════════════════════════
function	script	StartsWith	{
	.@str$ = getarg(0);
	.@prefix$ = getarg(1);
	
	.@len = getstrlen(.@prefix$);
	.@sub$ = substr(.@str$, 0, .@len);
	
	return (strcmp(.@sub$, .@prefix$) == 0) ? 1 : 0;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: ENDS_WITH
// ═══════════════════════════════════════════════════════════
function	script	EndsWith	{
	.@str$ = getarg(0);
	.@suffix$ = getarg(1);
	
	.@str_len = getstrlen(.@str$);
	.@suf_len = getstrlen(.@suffix$);
	
	if (.@suf_len > .@str_len) return 0;
	
	.@start = .@str_len - .@suf_len;
	.@sub$ = substr(.@str$, .@start, .@str_len);
	
	return (strcmp(.@sub$, .@suffix$) == 0) ? 1 : 0;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: CONTAINS
// ═══════════════════════════════════════════════════════════
function	script	Contains	{
	.@str$ = getarg(0);
	.@search$ = getarg(1);
	
	return (strnstr(.@str$, .@search$) != -1) ? 1 : 0;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: REPEAT
// ═══════════════════════════════════════════════════════════
function	script	Repeat	{
	.@str$ = getarg(0);
	.@times = getarg(1);
	
	.@result$ = "";
	for (.@i = 0; .@i < .@times; .@i++) {
		.@result$ += .@str$;
	}
	
	return .@result$;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: REVERSE
// ═══════════════════════════════════════════════════════════
function	script	Reverse	{
	.@str$ = getarg(0);
	.@len = getstrlen(.@str$);
	
	.@result$ = "";
	for (.@i = .@len - 1; .@i >= 0; .@i--) {
		.@result$ += charat(.@str$, .@i);
	}
	
	return .@result$;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: COUNT_CHAR (Contar ocorrências de char)
// ═══════════════════════════════════════════════════════════
function	script	CountChar	{
	.@str$ = getarg(0);
	.@char$ = getarg(1);
	
	.@len = getstrlen(.@str$);
	.@count = 0;
	
	for (.@i = 0; .@i < .@len; .@i++) {
		if (charat(.@str$, .@i) == .@char$) {
			.@count++;
		}
	}
	
	return .@count;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: SLUGIFY (Texto para URL-friendly)
// ═══════════════════════════════════════════════════════════
function	script	Slugify	{
	.@str$ = strtolower(getarg(0));
	
	// Substituir espaços por hífens
	.@str$ = replacestr(.@str$, " ", "-");
	
	// Remover caracteres especiais (simplificado)
	.@str$ = replacestr(.@str$, "!", "");
	.@str$ = replacestr(.@str$, "?", "");
	.@str$ = replacestr(.@str$, ".", "");
	.@str$ = replacestr(.@str$, ",", "");
	
	return .@str$;
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **Funções nativas** - getstrlen, substr, explode, etc  
✅ **PadLeft/PadRight** - Preencher strings  
✅ **Center** - Centralizar texto  
✅ **Truncate** - Cortar com "..."  
✅ **Tabelas formatadas** - Renderização complexa  
✅ **Parser de comandos** - Interpretar input  
✅ **Sistema de templates** - Substituição dinâmica  
✅ **Funções úteis** - StartsWith, EndsWith, Contains, Repeat, Reverse  

### Checklist de Maestria

- [ ] Domino todas as funções nativas de string?
- [ ] Consigo formatar tabelas corretamente?
- [ ] Parser de comandos funciona robustamente?
- [ ] Sistema de templates é flexível?
- [ ] Valido input do usuário?
- [ ] Funções são reutilizáveis?
- [ ] Trato edge cases (string vazia, null, etc)?

### Funções Nativas Importantes

```javascript
// MEDIÇÃO
getstrlen("texto")           → 5

// BUSCA
strnstr("ragnarok", "naro")  → 3 (índice)
strnstr("ragnarok", "xyz")   → -1 (não encontrado)

// EXTRAÇÃO
substr("Ragnarok", 0, 3)     → "Rag"
charat("Texto", 0)           → "T"

// TRANSFORMAÇÃO
strtoupper("texto")          → "TEXTO"
strtolower("TEXTO")          → "texto"
replacestr("abc", "b", "x")  → "axc"

// ARRAYS
explode(.@arr$, "a,b,c", ",")  → ["a", "b", "c"]
implode(.@arr$, ":")           → "a:b:c"

// CONVERSÃO
atoi("123")                  → 123 (string → int)
```

### Aplicações Práticas

```
✅ Formatação de mensagens
✅ Tabelas e rankings
✅ Parser de comandos de chat
✅ Sistema de templates para NPCs
✅ Validação de input
✅ Geração de relatórios
✅ Logs formatados
✅ Slugs para URLs/IDs
```

---

**[→ Próxima Aula: Funções de Array Avançadas](aula-12-array-functions.md)**

[← Aula Anterior](aula-10-rand-probabilidades.md) | [Voltar ao Módulo](README.md)

