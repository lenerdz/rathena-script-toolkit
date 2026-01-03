# Aula 05: Biblioteca de Funções Úteis - Construindo Seu Arsenal

## 🎯 Objetivo da Aula

Construir uma biblioteca completa de funções utilitárias reutilizáveis, organizar funções por categoria, criar APIs consistentes, e estabelecer um arsenal de ferramentas que aceleram desenvolvimento de qualquer script rAthena.

**Duração estimada:** 2h30  
**Nível:** Intermediário/Avançado  
**Pré-requisito:** Aulas 01-04

---

## 📖 O Que É Uma Biblioteca de Funções?

**Biblioteca** = Coleção organizada de funções reutilizáveis que resolvem problemas comuns!

### Analogia do Mundo Real

```
CAIXA DE FERRAMENTAS:

Sem Biblioteca:              Com Biblioteca:
═══════════════             ═══════════════

"Preciso cortar madeira"    "Preciso cortar madeira"
*procura ferramenta*        *abre caixa de ferramentas*
*improvisa*                 *pega serra*
*resultado ruim*            *trabalho perfeito*

Cada NPC reinventa          Todos usam mesmas
a roda                      ferramentas testadas
```

---

## 💡 Organização da Biblioteca

### Estrutura de Arquivos

```
npc/functions/
├── math.txt          (Matemática)
├── string.txt        (Strings)
├── array.txt         (Arrays)
├── validation.txt    (Validações)
├── format.txt        (Formatação)
├── time.txt          (Tempo/Data)
├── random.txt        (Aleatoriedade)
└── utility.txt       (Utilidades gerais)
```

---

## 📊 Categoria 1: Matemática

```javascript
//═══════════════════════════════════════════════════════════
// Arquivo: npc/functions/math.txt
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: MIN (Mínimo entre dois valores)
// ═══════════════════════════════════════════════════════════
function	script	Min	{
	.@a = getarg(0);
	.@b = getarg(1);
	return ((.@a < .@b) ? .@a : .@b);
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: MAX (Máximo entre dois valores)
// ═══════════════════════════════════════════════════════════
function	script	Max	{
	.@a = getarg(0);
	.@b = getarg(1);
	return ((.@a > .@b) ? .@a : .@b);
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: CLAMP (Limitar valor entre min e max)
// ═══════════════════════════════════════════════════════════
function	script	Clamp	{
	.@valor = getarg(0);
	.@min = getarg(1);
	.@max = getarg(2);
	
	if (.@valor < .@min) return .@min;
	if (.@valor > .@max) return .@max;
	return .@valor;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: ABS (Valor absoluto)
// ═══════════════════════════════════════════════════════════
function	script	Abs	{
	.@n = getarg(0);
	return ((.@n < 0) ? -.@n : .@n);
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: SIGN (Sinal do número: -1, 0, ou 1)
// ═══════════════════════════════════════════════════════════
function	script	Sign	{
	.@n = getarg(0);
	if (.@n < 0) return -1;
	if (.@n > 0) return 1;
	return 0;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: DISTANCE (Distância euclidiana)
// ═══════════════════════════════════════════════════════════
function	script	Distance	{
	.@x1 = getarg(0);
	.@y1 = getarg(1);
	.@x2 = getarg(2);
	.@y2 = getarg(3);
	
	.@dx = .@x2 - .@x1;
	.@dy = .@y2 - .@y1;
	
	// Sem sqrt no rAthena, usar aproximação
	// distance = sqrt(dx² + dy²)
	// Aproximação: max(|dx|, |dy|) + min(|dx|, |dy|) / 2
	
	.@dx = callfunc("Abs", .@dx);
	.@dy = callfunc("Abs", .@dy);
	
	.@maior = callfunc("Max", .@dx, .@dy);
	.@menor = callfunc("Min", .@dx, .@dy);
	
	return .@maior + (.@menor / 2);
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: LERP (Interpolação linear)
// lerp(a, b, t) = a + (b - a) * t
// t = 0 → retorna a
// t = 1 → retorna b
// t = 0.5 → retorna meio termo
// ═══════════════════════════════════════════════════════════
function	script	Lerp	{
	.@a = getarg(0);
	.@b = getarg(1);
	.@t = getarg(2);  // 0 a 100 (porcentagem)
	
	return .@a + ((.@b - .@a) * .@t) / 100;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: PERCENTAGE (Calcular porcentagem)
// ═══════════════════════════════════════════════════════════
function	script	Percentage	{
	.@valor = getarg(0);
	.@total = getarg(1);
	
	if (.@total == 0) return 0;
	
	return (.@valor * 100) / .@total;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: ROUND (Arredondar)
// ═══════════════════════════════════════════════════════════
function	script	Round	{
	.@valor = getarg(0);
	.@decimais = getarg(1, 0);  // Quantos decimais simular
	
	// rAthena não tem float, mas podemos simular
	// Multiplicar por 10^decimais, arredondar, dividir
	
	if (.@decimais == 0) return .@valor;
	
	.@mult = 1;
	for (.@i = 0; .@i < .@decimais; .@i++) {
		.@mult *= 10;
	}
	
	.@temp = .@valor * .@mult;
	.@temp = (.@temp + 5) / 10;  // Arredondar
	
	return .@temp / (.@mult / 10);
}
```

---

## 🎮 Categoria 2: Strings

```javascript
//═══════════════════════════════════════════════════════════
// Arquivo: npc/functions/string.txt
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: TRIM (Remover espaços das pontas)
// ═══════════════════════════════════════════════════════════
function	script	Trim	{
	.@str$ = getarg(0);
	.@len = getstrlen(.@str$);
	
	// Remover espaços do início
	.@inicio = 0;
	while (.@inicio < .@len && charat(.@str$, .@inicio) == " ") {
		.@inicio++;
	}
	
	// Remover espaços do fim
	.@fim = .@len - 1;
	while (.@fim >= .@inicio && charat(.@str$, .@fim) == " ") {
		.@fim--;
	}
	
	// Extrair substring
	if (.@inicio > .@fim) return "";
	
	.@nova_len = .@fim - .@inicio + 1;
	return substr(.@str$, .@inicio, .@nova_len);
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: REVERSE (Inverter string)
// ═══════════════════════════════════════════════════════════
function	script	ReverseString	{
	.@str$ = getarg(0);
	.@len = getstrlen(.@str$);
	.@result$ = "";
	
	for (.@i = .@len - 1; .@i >= 0; .@i--) {
		.@result$ += charat(.@str$, .@i);
	}
	
	return .@result$;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: CONTAINS (Verificar se contém substring)
// ═══════════════════════════════════════════════════════════
function	script	Contains	{
	.@texto$ = getarg(0);
	.@buscar$ = getarg(1);
	
	.@len_texto = getstrlen(.@texto$);
	.@len_buscar = getstrlen(.@buscar$);
	
	if (.@len_buscar > .@len_texto) return 0;
	
	for (.@i = 0; .@i <= .@len_texto - .@len_buscar; .@i++) {
		.@sub$ = substr(.@texto$, .@i, .@len_buscar);
		
		if (compare(.@sub$, .@buscar$) == 0) {
			return 1;  // Encontrado!
		}
	}
	
	return 0;  // Não encontrado
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: STARTSWITH (Começa com?)
// ═══════════════════════════════════════════════════════════
function	script	StartsWith	{
	.@texto$ = getarg(0);
	.@prefixo$ = getarg(1);
	
	.@len_prefixo = getstrlen(.@prefixo$);
	
	if (getstrlen(.@texto$) < .@len_prefixo) return 0;
	
	.@inicio$ = substr(.@texto$, 0, .@len_prefixo);
	
	return (compare(.@inicio$, .@prefixo$) == 0);
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: ENDSWITH (Termina com?)
// ═══════════════════════════════════════════════════════════
function	script	EndsWith	{
	.@texto$ = getarg(0);
	.@sufixo$ = getarg(1);
	
	.@len_texto = getstrlen(.@texto$);
	.@len_sufixo = getstrlen(.@sufixo$);
	
	if (.@len_texto < .@len_sufixo) return 0;
	
	.@pos_inicio = .@len_texto - .@len_sufixo;
	.@fim$ = substr(.@texto$, .@pos_inicio, .@len_sufixo);
	
	return (compare(.@fim$, .@sufixo$) == 0);
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: REPEAT (Repetir string N vezes)
// ═══════════════════════════════════════════════════════════
function	script	RepeatString	{
	.@str$ = getarg(0);
	.@vezes = getarg(1);
	.@result$ = "";
	
	for (.@i = 0; .@i < .@vezes; .@i++) {
		.@result$ += .@str$;
	}
	
	return .@result$;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: PADLEFT (Preencher à esquerda)
// ═══════════════════════════════════════════════════════════
function	script	PadLeft	{
	.@str$ = getarg(0);
	.@largura = getarg(1);
	.@char$ = getarg(2, " ");
	
	.@len = getstrlen(.@str$);
	.@falta = .@largura - .@len;
	
	if (.@falta <= 0) return .@str$;
	
	return callfunc("RepeatString", .@char$, .@falta) + .@str$;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: PADRIGHT (Preencher à direita)
// ═══════════════════════════════════════════════════════════
function	script	PadRight	{
	.@str$ = getarg(0);
	.@largura = getarg(1);
	.@char$ = getarg(2, " ");
	
	.@len = getstrlen(.@str$);
	.@falta = .@largura - .@len;
	
	if (.@falta <= 0) return .@str$;
	
	return .@str$ + callfunc("RepeatString", .@char$, .@falta);
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: CAPITALIZE (Primeira letra maiúscula)
// ═══════════════════════════════════════════════════════════
function	script	Capitalize	{
	.@str$ = getarg(0);
	
	if (getstrlen(.@str$) == 0) return "";
	
	.@primeiro$ = strtoupper(charat(.@str$, 0));
	.@resto$ = strtolower(substr(.@str$, 1, getstrlen(.@str$) - 1));
	
	return .@primeiro$ + .@resto$;
}
```

---

## 🔢 Categoria 3: Arrays

```javascript
//═══════════════════════════════════════════════════════════
// Arquivo: npc/functions/array.txt
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: ARRAY_SUM (Somar todos elementos)
// ═══════════════════════════════════════════════════════════
function	script	ArraySum	{
	// Usa $arr_temp
	.@size = getarraysize($arr_temp);
	.@soma = 0;
	
	for (.@i = 0; .@i < .@size; .@i++) {
		.@soma += $arr_temp[.@i];
	}
	
	return .@soma;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: ARRAY_AVG (Média)
// ═══════════════════════════════════════════════════════════
function	script	ArrayAvg	{
	.@size = getarraysize($arr_temp);
	
	if (.@size == 0) return 0;
	
	.@soma = callfunc("ArraySum");
	
	return .@soma / .@size;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: ARRAY_MIN (Menor valor)
// ═══════════════════════════════════════════════════════════
function	script	ArrayMin	{
	.@size = getarraysize($arr_temp);
	
	if (.@size == 0) return 0;
	
	.@min = $arr_temp[0];
	
	for (.@i = 1; .@i < .@size; .@i++) {
		if ($arr_temp[.@i] < .@min) {
			.@min = $arr_temp[.@i];
		}
	}
	
	return .@min;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: ARRAY_MAX (Maior valor)
// ═══════════════════════════════════════════════════════════
function	script	ArrayMax	{
	.@size = getarraysize($arr_temp);
	
	if (.@size == 0) return 0;
	
	.@max = $arr_temp[0];
	
	for (.@i = 1; .@i < .@size; .@i++) {
		if ($arr_temp[.@i] > .@max) {
			.@max = $arr_temp[.@i];
		}
	}
	
	return .@max;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: ARRAY_CONTAINS (Verificar se contém valor)
// ═══════════════════════════════════════════════════════════
function	script	ArrayContains	{
	.@valor = getarg(0);
	.@size = getarraysize($arr_temp);
	
	for (.@i = 0; .@i < .@size; .@i++) {
		if ($arr_temp[.@i] == .@valor) {
			return 1;  // Encontrado
		}
	}
	
	return 0;  // Não encontrado
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: ARRAY_INDEXOF (Encontrar índice)
// ═══════════════════════════════════════════════════════════
function	script	ArrayIndexOf	{
	.@valor = getarg(0);
	.@size = getarraysize($arr_temp);
	
	for (.@i = 0; .@i < .@size; .@i++) {
		if ($arr_temp[.@i] == .@valor) {
			return .@i;  // Retorna índice
		}
	}
	
	return -1;  // Não encontrado
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: ARRAY_COUNT (Contar ocorrências)
// ═══════════════════════════════════════════════════════════
function	script	ArrayCount	{
	.@valor = getarg(0);
	.@size = getarraysize($arr_temp);
	.@count = 0;
	
	for (.@i = 0; .@i < .@size; .@i++) {
		if ($arr_temp[.@i] == .@valor) {
			.@count++;
		}
	}
	
	return .@count;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: ARRAY_REVERSE (Inverter ordem)
// Inverte in-place
// ═══════════════════════════════════════════════════════════
function	script	ArrayReverse	{
	.@size = getarraysize($arr_temp);
	.@metade = .@size / 2;
	
	for (.@i = 0; .@i < .@metade; .@i++) {
		.@j = .@size - 1 - .@i;
		
		// Trocar
		.@temp = $arr_temp[.@i];
		$arr_temp[.@i] = $arr_temp[.@j];
		$arr_temp[.@j] = .@temp;
	}
	
	return;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: ARRAY_UNIQUE (Remover duplicados)
// Resultado em $arr_result
// ═══════════════════════════════════════════════════════════
function	script	ArrayUnique	{
	.@size = getarraysize($arr_temp);
	deletearray $arr_result[0], getarraysize($arr_result);
	
	.@idx_result = 0;
	
	for (.@i = 0; .@i < .@size; .@i++) {
		.@valor = $arr_temp[.@i];
		.@encontrado = 0;
		
		// Verificar se já está em result
		for (.@j = 0; .@j < .@idx_result; .@j++) {
			if ($arr_result[.@j] == .@valor) {
				.@encontrado = 1;
				break;
			}
		}
		
		// Se não encontrado, adicionar
		if (!.@encontrado) {
			$arr_result[.@idx_result] = .@valor;
			.@idx_result++;
		}
	}
	
	return .@idx_result;  // Tamanho do array único
}
```

---

## 🎯 Categoria 4: Formatação

```javascript
//═══════════════════════════════════════════════════════════
// Arquivo: npc/functions/format.txt
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: FORMAT_NUMBER (Número com separadores)
// 1000000 → "1,000,000"
// ═══════════════════════════════════════════════════════════
function	script	FormatNumber	{
	.@num = getarg(0);
	.@str$ = "" + .@num;
	.@len = getstrlen(.@str$);
	.@result$ = "";
	.@count = 0;
	
	for (.@i = .@len - 1; .@i >= 0; .@i--) {
		if (.@count == 3) {
			.@result$ = "," + .@result$;
			.@count = 0;
		}
		
		.@result$ = charat(.@str$, .@i) + .@result$;
		.@count++;
	}
	
	return .@result$;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: FORMAT_ZENY
// ═══════════════════════════════════════════════════════════
function	script	FormatZeny	{
	.@zeny = getarg(0);
	return callfunc("FormatNumber", .@zeny) + "z";
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: FORMAT_TIME (Segundos → "Xh Ym Zs")
// ═══════════════════════════════════════════════════════════
function	script	FormatTime	{
	.@segundos = getarg(0);
	
	.@h = .@segundos / 3600;
	.@m = (.@segundos % 3600) / 60;
	.@s = .@segundos % 60;
	
	.@result$ = "";
	
	if (.@h > 0) .@result$ += .@h + "h ";
	if (.@m > 0) .@result$ += .@m + "m ";
	if (.@s > 0 || .@result$ == "") .@result$ += .@s + "s";
	
	return callfunc("Trim", .@result$);
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: PROGRESS_BAR (Barra de progresso)
// ═══════════════════════════════════════════════════════════
function	script	ProgressBar	{
	.@atual = getarg(0);
	.@maximo = getarg(1);
	.@tamanho = getarg(2, 20);
	
	.@preenchido = (.@atual * .@tamanho) / .@maximo;
	.@percent = callfunc("Percentage", .@atual, .@maximo);
	
	.@barra$ = "[";
	
	for (.@i = 0; .@i < .@tamanho; .@i++) {
		if (.@i < .@preenchido) {
			.@barra$ += "█";
		}
		else {
			.@barra$ += "▒";
		}
	}
	
	.@barra$ += "] " + .@percent + "%";
	
	return .@barra$;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: COLOR_TEXT (Adicionar cor)
// ═══════════════════════════════════════════════════════════
function	script	ColorText	{
	.@texto$ = getarg(0);
	.@cor$ = getarg(1, "FFFFFF");  // Branco default
	
	return "^" + .@cor$ + .@texto$ + "^000000";
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: TABLE_ROW (Linha de tabela)
// ═══════════════════════════════════════════════════════════
function	script	TableRow	{
	.@col1$ = getarg(0);
	.@col2$ = getarg(1);
	.@width1 = getarg(2, 20);
	.@width2 = getarg(3, 10);
	
	.@col1_pad$ = callfunc("PadRight", .@col1$, .@width1, ".");
	.@col2_pad$ = callfunc("PadLeft", .@col2$, .@width2, " ");
	
	return .@col1_pad$ + .@col2_pad$;
}
```

---

## 📚 Categoria 5: Validação

```javascript
//═══════════════════════════════════════════════════════════
// Arquivo: npc/functions/validation.txt
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: VALIDATE_LEVEL
// ═══════════════════════════════════════════════════════════
function	script	ValidateLevel	{
	.@level_min = getarg(0);
	.@level_max = getarg(1, 999);
	.@mostrar_erro = getarg(2, 1);
	
	if (BaseLevel < .@level_min || BaseLevel > .@level_max) {
		if (.@mostrar_erro) {
			@erro$ = "Level fora do intervalo (" + .@level_min + "-" + .@level_max + ")";
			mes "^FF0000" + @erro$ + "^000000";
		}
		return 0;
	}
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: VALIDATE_ZENY
// ═══════════════════════════════════════════════════════════
function	script	ValidateZeny	{
	.@zeny_min = getarg(0);
	.@mostrar_erro = getarg(1, 1);
	
	if (Zeny < .@zeny_min) {
		if (.@mostrar_erro) {
			.@falta = .@zeny_min - Zeny;
			@erro$ = "Faltam " + callfunc("FormatZeny", .@falta);
			mes "^FF0000Zeny insuficiente!^000000";
			mes @erro$;
		}
		return 0;
	}
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: VALIDATE_ITEM
// ═══════════════════════════════════════════════════════════
function	script	ValidateItem	{
	.@item_id = getarg(0);
	.@quantidade = getarg(1);
	.@mostrar_erro = getarg(2, 1);
	
	.@tem = countitem(.@item_id);
	
	if (.@tem < .@quantidade) {
		if (.@mostrar_erro) {
			.@nome$ = getitemname(.@item_id);
			.@falta = .@quantidade - .@tem;
			@erro$ = "Faltam " + .@falta + "x " + .@nome$;
			mes "^FF0000Item insuficiente!^000000";
			mes @erro$;
		}
		return 0;
	}
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: VALIDATE_WEIGHT
// ═══════════════════════════════════════════════════════════
function	script	ValidateWeight	{
	.@item_id = getarg(0);
	.@quantidade = getarg(1);
	.@mostrar_erro = getarg(2, 1);
	
	if (!checkweight(.@item_id, .@quantidade)) {
		if (.@mostrar_erro) {
			@erro$ = "Inventário muito pesado!";
			mes "^FF0000" + @erro$ + "^000000";
		}
		return 0;
	}
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: VALIDATE_ALL (Validação completa de compra)
// ═══════════════════════════════════════════════════════════
function	script	ValidateAll	{
	.@item_id = getarg(0);
	.@quantidade = getarg(1);
	.@custo = getarg(2);
	
	// Zeny
	if (!callfunc("ValidateZeny", .@custo)) return 0;
	
	// Weight
	if (!callfunc("ValidateWeight", .@item_id, .@quantidade)) return 0;
	
	return 1;
}
```

---

## 🎊 Exemplo de Uso Completo

```javascript
//═══════════════════════════════════════════════════════════
// NPC QUE USA TODA A BIBLIOTECA
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Biblioteca Demo	4_M_SAGE_C	{
	
	mes "[Biblioteca Demo]";
	mes "Demonstração da biblioteca!";
	next;
	
	switch(select("Matemática:Strings:Arrays:Formatação:Validação:Sair")) {
		case 1: goto L_Math;
		case 2: goto L_String;
		case 3: goto L_Array;
		case 4: goto L_Format;
		case 5: goto L_Validation;
		case 6: close;
	}

L_Math:
	mes "[Biblioteca Demo]";
	mes "^00FF00Funções Matemáticas:^000000";
	mes " ";
	mes "Min(5, 10) = " + callfunc("Min", 5, 10);
	mes "Max(5, 10) = " + callfunc("Max", 5, 10);
	mes "Clamp(15, 0, 10) = " + callfunc("Clamp", 15, 0, 10);
	mes "Abs(-42) = " + callfunc("Abs", -42);
	mes "Distance(0,0,3,4) = " + callfunc("Distance", 0, 0, 3, 4);
	mes "Lerp(0, 100, 50) = " + callfunc("Lerp", 0, 100, 50);
	close;

L_String:
	.@texto$ = "  Hello World  ";
	.@reversed$ = callfunc("ReverseString", "Hello");
	
	mes "[Biblioteca Demo]";
	mes "^00FF00Funções de String:^000000";
	mes " ";
	mes "Trim('" + .@texto$ + "')";
	mes "→ '" + callfunc("Trim", .@texto$) + "'";
	mes " ";
	mes "Reverse('Hello')";
	mes "→ '" + .@reversed$ + "'";
	mes " ";
	mes "Contains('Hello', 'ell')";
	mes "→ " + callfunc("Contains", "Hello", "ell");
	mes " ";
	mes "Capitalize('hello world')";
	mes "→ '" + callfunc("Capitalize", "hello world") + "'";
	close;

L_Array:
	setarray $arr_temp[0], 5, 2, 8, 2, 10, 2, 3;
	
	mes "[Biblioteca Demo]";
	mes "^00FF00Funções de Array:^000000";
	mes "Array: [5, 2, 8, 2, 10, 2, 3]";
	mes " ";
	mes "Sum = " + callfunc("ArraySum");
	mes "Avg = " + callfunc("ArrayAvg");
	mes "Min = " + callfunc("ArrayMin");
	mes "Max = " + callfunc("ArrayMax");
	mes "Contains(2) = " + callfunc("ArrayContains", 2);
	mes "IndexOf(8) = " + callfunc("ArrayIndexOf", 8);
	mes "Count(2) = " + callfunc("ArrayCount", 2);
	close;

L_Format:
	mes "[Biblioteca Demo]";
	mes "^00FF00Funções de Formatação:^000000";
	mes " ";
	mes "FormatNumber(1234567)";
	mes "→ " + callfunc("FormatNumber", 1234567);
	mes " ";
	mes "FormatZeny(50000)";
	mes "→ " + callfunc("FormatZeny", 50000);
	mes " ";
	mes "FormatTime(3665)";
	mes "→ " + callfunc("FormatTime", 3665);
	mes " ";
	mes "ProgressBar(75, 100, 20)";
	mes callfunc("ProgressBar", 75, 100, 20);
	mes " ";
	mes callfunc("TableRow", "Red Potion", "50z", 20, 10);
	mes callfunc("TableRow", "Blue Potion", "200z", 20, 10);
	close;

L_Validation:
	mes "[Biblioteca Demo]";
	mes "^00FF00Validações:^000000";
	mes " ";
	
	.@v1 = callfunc("ValidateLevel", 10, 100, 0);
	mes "ValidateLevel(10-100): " + ((.@v1) ? "^00FF00OK^000000" : "^FF0000FALHOU^000000");
	
	.@v2 = callfunc("ValidateZeny", 1000, 0);
	mes "ValidateZeny(1000): " + ((.@v2) ? "^00FF00OK^000000" : "^FF0000FALHOU^000000");
	
	.@v3 = callfunc("ValidateItem", 501, 5, 0);
	mes "ValidateItem(501, 5): " + ((.@v3) ? "^00FF00OK^000000" : "^FF0000FALHOU^000000");
	
	close;
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **Organização** - Biblioteca em categorias  
✅ **Matemática** - Min, Max, Clamp, Distance, Lerp  
✅ **Strings** - Trim, Reverse, Contains, Pad, Capitalize  
✅ **Arrays** - Sum, Avg, Min, Max, Unique, Reverse  
✅ **Formatação** - Number, Zeny, Time, ProgressBar  
✅ **Validação** - Level, Zeny, Item, Weight  
✅ **Reutilização** - DRY (Don't Repeat Yourself)  
✅ **APIs consistentes** - Padrões de nomenclatura  

### Checklist de Maestria

- [ ] Organizei funções em arquivos por categoria?
- [ ] Nomeio funções descritivamente?
- [ ] Documento todas as funções?
- [ ] Testo cada função isoladamente?
- [ ] Evito duplicação usando biblioteca?
- [ ] Atualizo biblioteca regularmente?
- [ ] Compartilho biblioteca com equipe?

### Benefícios

```
✅ Desenvolvimento mais rápido
✅ Código mais limpo
✅ Menos bugs (código testado)
✅ Manutenção centralizada
✅ Consistência em todo servidor
✅ Onboarding mais fácil
✅ Reutilização máxima
```

### Próximos Passos

```
1. Testar todas as funções
2. Documentar com exemplos
3. Criar testes automatizados
4. Adicionar mais funções conforme necessidade
5. Versionar biblioteca
6. Compartilhar com comunidade
```

---

**[→ Próxima Aula: gettime e Timestamps](aula-06-gettime-timestamps.md)**

[← Aula Anterior](aula-04-funcoes-ordem-superior.md) | [Voltar ao Módulo](README.md)

