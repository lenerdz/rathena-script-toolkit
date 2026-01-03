# Aula 13: callfunc - Funções Globais Reutilizáveis

## 🎯 Objetivo da Aula

Dominar o uso de `callfunc` para criar e usar funções globais compartilhadas entre múltiplos NPCs, entender a diferença entre `callsub` e `callfunc`, implementar bibliotecas de funções, e construir sistemas modulares escaláveis.

**Duração estimada:** 2h  
**Nível:** Avançado  
**Pré-requisito:** Aulas 01-12

---

## 📖 O Que É callfunc?

**callfunc** chama uma **função global** definida em outro arquivo que pode ser usada por **QUALQUER NPC**!

### Analogia do Mundo Real

```
BIBLIOTECA DE LIVROS:

callsub (Local):          callfunc (Global):
════════════════          ═══════════════════

Anotações no SEU          Livros na BIBLIOTECA
caderno pessoal           pública

✓ Só você usa             ✓ Todos podem usar
✓ No mesmo arquivo        ✓ Arquivo separado
✓ Específico              ✓ Genérico
✓ Rápido acesso           ✓ Reutilizável

Exemplo:                  Exemplo:
Receita da sua vó         Enciclopédia
(só na sua família)       (toda cidade usa)
```

**callfunc** = Biblioteca compartilhada de funções!

---

## 💡 Diferença: callsub vs callfunc

```
╔══════════════╦═══════════════════╦═══════════════════╗
║ ASPECTO      ║ callsub           ║ callfunc          ║
╠══════════════╬═══════════════════╬═══════════════════╣
║ Escopo       ║ Local (mesmo NPC) ║ Global (qualquer) ║
║ Arquivo      ║ Mesmo arquivo     ║ Arquivo separado  ║
║ Velocidade   ║ Mais rápido       ║ Pouco mais lento  ║
║ Reutilização ║ Apenas esse NPC   ║ Todos os NPCs     ║
║ Sintaxe      ║ callsub(L_Nome)   ║ callfunc("Nome")  ║
║ Definição    ║ Label: L_Nome     ║ function script   ║
╚══════════════╩═══════════════════╩═══════════════════╝
```

---

## 📊 Sintaxe Básica

### Definir Função Global

```javascript
//═══════════════════════════════════════════════════════════
// Arquivo: functions/utils.txt
//═══════════════════════════════════════════════════════════

function	script	MinhaFuncao	{
	// Código da função
	return valor;  // Opcional
}
```

### Chamar Função

```javascript
// De qualquer NPC:
callfunc("MinhaFuncao");

// Com parâmetros:
callfunc("MinhaFuncao", param1, param2);

// Capturar retorno:
.@resultado = callfunc("MinhaFuncao", 10, 20);
```

---

## 🎮 Exemplo 1: Função Simples

```javascript
//═══════════════════════════════════════════════════════════
// Arquivo: npc/functions/matematica.txt
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: SOMAR DOIS NÚMEROS
// ═══════════════════════════════════════════════════════════
function	script	Somar	{
	.@a = getarg(0);
	.@b = getarg(1);
	
	return .@a + .@b;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: MULTIPLICAR
// ═══════════════════════════════════════════════════════════
function	script	Multiplicar	{
	.@a = getarg(0);
	.@b = getarg(1);
	
	return .@a * .@b;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: POTÊNCIA
// ═══════════════════════════════════════════════════════════
function	script	Potencia	{
	.@base = getarg(0);
	.@exp = getarg(1);
	
	.@result = 1;
	for (.@i = 0; .@i < .@exp; .@i++) {
		.@result *= .@base;
	}
	
	return .@result;
}

//═══════════════════════════════════════════════════════════
// Arquivo: npc/npcs/calculadora.txt
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Calculadora	4_M_SAGE_C	{
	
	mes "[Calculadora]";
	mes "Testando funções globais!";
	next;
	
	// ══════════════════════════════════════════════════════
	// USAR FUNÇÕES
	// ══════════════════════════════════════════════════════
	
	.@soma = callfunc("Somar", 10, 20);
	mes "[Calculadora]";
	mes "10 + 20 = ^00FF00" + .@soma + "^000000";
	next;
	
	.@mult = callfunc("Multiplicar", 5, 7);
	mes "[Calculadora]";
	mes "5 × 7 = ^00FF00" + .@mult + "^000000";
	next;
	
	.@pot = callfunc("Potencia", 2, 10);
	mes "[Calculadora]";
	mes "2^10 = ^00FF00" + .@pot + "^000000";
	
	close;
}
```

**Fluxo:**

```
NPC: Calculadora
     ↓
callfunc("Somar", 10, 20)
     ↓
     └─→ functions/matematica.txt
         └─→ function Somar
             ├─ getarg(0) = 10
             ├─ getarg(1) = 20
             └─ return 30
     ↓
.@soma = 30
```

---

## 🔢 Exemplo 2: Biblioteca de Validação

```javascript
//═══════════════════════════════════════════════════════════
// Arquivo: npc/functions/validacao.txt
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: VALIDAR LEVEL
// Retorna: 1 (válido) ou 0 (inválido)
// ═══════════════════════════════════════════════════════════
function	script	ValidarLevel	{
	.@level_min = getarg(0);
	.@mostrar_erro = getarg(1, 1);  // Default: 1 (mostrar)
	
	if (BaseLevel < .@level_min) {
		if (.@mostrar_erro) {
			mes "^FF0000Level insuficiente!^000000";
			mes "Mínimo: " + .@level_min;
			mes "Seu level: " + BaseLevel;
		}
		return 0;
	}
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: VALIDAR ZENY
// ═══════════════════════════════════════════════════════════
function	script	ValidarZeny	{
	.@zeny_min = getarg(0);
	.@mostrar_erro = getarg(1, 1);
	
	if (Zeny < .@zeny_min) {
		if (.@mostrar_erro) {
			mes "^FF0000Zeny insuficiente!^000000";
			mes "Mínimo: " + .@zeny_min + "z";
			mes "Você tem: " + Zeny + "z";
		}
		return 0;
	}
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: VALIDAR ITEM
// ═══════════════════════════════════════════════════════════
function	script	ValidarItem	{
	.@item_id = getarg(0);
	.@quantidade = getarg(1);
	.@mostrar_erro = getarg(2, 1);
	
	.@tem = countitem(.@item_id);
	
	if (.@tem < .@quantidade) {
		if (.@mostrar_erro) {
			.@nome$ = getitemname(.@item_id);
			mes "^FF0000Item insuficiente!^000000";
			mes "Precisa: " + .@quantidade + "x " + .@nome$;
			mes "Você tem: " + .@tem + "x";
		}
		return 0;
	}
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: VALIDAR PARTY
// ═══════════════════════════════════════════════════════════
function	script	ValidarParty	{
	.@mostrar_erro = getarg(0, 1);
	
	if (getcharid(1) == 0) {
		if (.@mostrar_erro) {
			mes "^FF0000Você precisa estar em party!^000000";
		}
		return 0;
	}
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: VALIDAR GUILD
// ═══════════════════════════════════════════════════════════
function	script	ValidarGuild	{
	.@mostrar_erro = getarg(0, 1);
	
	if (getcharid(2) == 0) {
		if (.@mostrar_erro) {
			mes "^FF0000Você precisa estar em guild!^000000";
		}
		return 0;
	}
	
	return 1;
}

//═══════════════════════════════════════════════════════════
// Arquivo: npc/npcs/quest_avancada.txt
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Quest Épica	4_M_SAGE_A	{
	
	mes "[Quest Épica]";
	mes "Quest: ^FFD700A Lenda do Cristal^000000";
	next;
	
	// ══════════════════════════════════════════════════════
	// VALIDAÇÕES (USANDO BIBLIOTECA)
	// ══════════════════════════════════════════════════════
	
	mes "[Quest Épica]";
	mes "Verificando requisitos...";
	next;
	
	// Level 80+
	if (!callfunc("ValidarLevel", 80)) {
		close;
	}
	
	// 50,000 Zeny
	if (!callfunc("ValidarZeny", 50000)) {
		close;
	}
	
	// 10 Red Potions
	if (!callfunc("ValidarItem", 501, 10)) {
		close;
	}
	
	// Estar em party
	if (!callfunc("ValidarParty")) {
		close;
	}
	
	// ══════════════════════════════════════════════════════
	// TODAS VALIDAÇÕES PASSARAM
	// ══════════════════════════════════════════════════════
	
	emotion e_no1;
	
	mes "[Quest Épica]";
	mes "^00FF00Todos os requisitos atendidos!^000000";
	mes "Você pode iniciar a quest!";
	
	close;
}

//═══════════════════════════════════════════════════════════
// Outro NPC usando mesmas funções!
//═══════════════════════════════════════════════════════════

alberta,100,100,4	script	Loja Premium	4_M_01	{
	
	mes "[Loja Premium]";
	mes "Apenas para membros VIP!";
	next;
	
	// Mesmas funções, outro NPC!
	if (!callfunc("ValidarLevel", 50)) close;
	if (!callfunc("ValidarGuild")) close;
	
	mes "[Loja Premium]";
	mes "^00FF00Bem-vindo à Loja Premium!^000000";
	
	close;
}
```

**Reutilização:**

```
functions/validacao.txt
├─→ quest_avancada.txt (usa 4 funções)
└─→ loja_premium.txt (usa 2 funções)

1 biblioteca → N NPCs!
```

---

## 🎯 Exemplo 3: Sistema de Formatação

```javascript
//═══════════════════════════════════════════════════════════
// Arquivo: npc/functions/formatacao.txt
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: FORMATAR NÚMERO COM SEPARADOR DE MILHARES
// 1000000 → "1,000,000"
// ═══════════════════════════════════════════════════════════
function	script	FormatarNumero	{
	.@num = getarg(0);
	.@str$ = "" + .@num;
	.@len = getstrlen(.@str$);
	.@result$ = "";
	
	for (.@i = 0; .@i < .@len; .@i++) {
		.@pos = .@len - .@i - 1;
		.@char$ = charat(.@str$, .@pos);
		
		if (.@i > 0 && .@i % 3 == 0) {
			.@result$ = "," + .@result$;
		}
		
		.@result$ = .@char$ + .@result$;
	}
	
	return .@result$;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: FORMATAR ZENY
// 50000 → "50,000z"
// ═══════════════════════════════════════════════════════════
function	script	FormatarZeny	{
	.@zeny = getarg(0);
	.@formatado$ = callfunc("FormatarNumero", .@zeny);
	return .@formatado$ + "z";
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: BARRA DE PROGRESSO
// (50, 100) → "[████████▒▒] 50%"
// ═══════════════════════════════════════════════════════════
function	script	BarraProgresso	{
	.@atual = getarg(0);
	.@maximo = getarg(1);
	.@tamanho = getarg(2, 10);  // Default: 10 chars
	
	.@percent = (.@atual * 100) / .@maximo;
	.@preenchido = (.@atual * .@tamanho) / .@maximo;
	
	.@barra$ = "[";
	
	for (.@i = 0; .@i < .@tamanho; .@i++) {
		if (.@i < .@preenchido) {
			.@barra$ += "█";
		} else {
			.@barra$ += "▒";
		}
	}
	
	.@barra$ += "] " + .@percent + "%";
	
	return .@barra$;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: TEMPO DECORRIDO
// 3661 segundos → "1h 1m 1s"
// ═══════════════════════════════════════════════════════════
function	script	FormatarTempo	{
	.@segundos = getarg(0);
	
	.@h = .@segundos / 3600;
	.@m = (.@segundos % 3600) / 60;
	.@s = .@segundos % 60;
	
	.@result$ = "";
	
	if (.@h > 0) .@result$ += .@h + "h ";
	if (.@m > 0) .@result$ += .@m + "m ";
	if (.@s > 0 || .@result$ == "") .@result$ += .@s + "s";
	
	return .@result$;
}

//═══════════════════════════════════════════════════════════
// Arquivo: npc/npcs/info_player.txt
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Info Player	4_M_SAGE_B	{
	
	mes "[Info Player]";
	mes "^FFD700═══ SUAS INFORMAÇÕES ═══^000000";
	next;
	
	// ══════════════════════════════════════════════════════
	// USAR FUNÇÕES DE FORMATAÇÃO
	// ══════════════════════════════════════════════════════
	
	mes "[Info Player]";
	mes "^00FF00Nome:^000000 " + strcharinfo(0);
	mes " ";
	
	// Zeny formatado
	.@zeny$ = callfunc("FormatarZeny", Zeny);
	mes "^FFD700Zeny:^000000 " + .@zeny$;
	mes " ";
	
	// EXP com barra
	.@exp_base = callfunc("FormatarNumero", BaseExp);
	.@exp_needed = callfunc("FormatarNumero", NextBaseExp);
	.@barra$ = callfunc("BarraProgresso", BaseExp, NextBaseExp);
	
	mes "^0000FFEXP Base:^000000";
	mes .@exp_base + " / " + .@exp_needed;
	mes .@barra$;
	mes " ";
	
	// Tempo online
	.@tempo_online = getarg(3);  // Segundos online
	.@tempo$ = callfunc("FormatarTempo", .@tempo_online);
	mes "^00FF00Online:^000000 " + .@tempo$;
	
	close;
}
```

**Resultado:**

```
═══ SUAS INFORMAÇÕES ═══

Nome: PlayerName

Zeny: 1,234,567z

EXP Base:
450,000 / 1,000,000
[████▒▒▒▒▒▒] 45%

Online: 2h 15m 30s
```

---

## 🔄 Exemplo 4: Sistema de Log Centralizado

```javascript
//═══════════════════════════════════════════════════════════
// Arquivo: npc/functions/log.txt
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: LOG GERAL
// ═══════════════════════════════════════════════════════════
function	script	Log	{
	.@tipo$ = getarg(0);     // "INFO", "WARN", "ERROR"
	.@sistema$ = getarg(1);  // "Quest", "Shop", etc
	.@msg$ = getarg(2);      // Mensagem
	
	.@timestamp$ = callfunc("GetTimestamp");
	.@player$ = strcharinfo(0);
	
	// Formato: [TIMESTAMP] [TIPO] [SISTEMA] Player: Mensagem
	.@log$ = "[" + .@timestamp$ + "] [" + .@tipo$ + "] [" + .@sistema$ + "] " + .@player$ + ": " + .@msg$;
	
	// Salvar em arquivo
	logmes .@log$;
	
	// Debug (opcional)
	if ($debug_mode) {
		announce .@log$, bc_self;
	}
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: TIMESTAMP
// ═══════════════════════════════════════════════════════════
function	script	GetTimestamp	{
	.@ano = gettime(7);
	.@mes = gettime(6);
	.@dia = gettime(5);
	.@hora = gettime(3);
	.@min = gettime(2);
	.@seg = gettime(1);
	
	// Formato: YYYY-MM-DD HH:MM:SS
	return .@ano + "-" + 
	       ((.@mes < 10) ? "0" : "") + .@mes + "-" +
	       ((.@dia < 10) ? "0" : "") + .@dia + " " +
	       ((.@hora < 10) ? "0" : "") + .@hora + ":" +
	       ((.@min < 10) ? "0" : "") + .@min + ":" +
	       ((.@seg < 10) ? "0" : "") + .@seg;
}

//═══════════════════════════════════════════════════════════
// Uso em NPCs
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Shop Logger	4_M_01	{
	
	mes "[Shop]";
	mes "Comprar Red Potion por 500z?";
	next;
	
	if (select("Sim:Não") == 2) {
		callfunc("Log", "INFO", "Shop", "Cancelou compra");
		close;
	}
	
	if (Zeny < 500) {
		callfunc("Log", "WARN", "Shop", "Zeny insuficiente para Red Potion");
		mes "[Shop]";
		mes "^FF0000Zeny insuficiente!^000000";
		close;
	}
	
	Zeny -= 500;
	getitem 501, 1;
	
	callfunc("Log", "INFO", "Shop", "Comprou Red Potion por 500z");
	
	mes "[Shop]";
	mes "^00FF00Compra realizada!^000000";
	close;
}
```

**Log Gerado:**

```
[2025-12-27 15:30:45] [INFO] [Shop] PlayerName: Comprou Red Potion por 500z
[2025-12-27 15:31:12] [WARN] [Shop] OtherPlayer: Zeny insuficiente para Red Potion
[2025-12-27 15:32:05] [INFO] [Shop] PlayerName: Cancelou compra
```

---

## 📚 Boas Práticas

### ✅ Faça

```
✅ Agrupe funções por categoria (utils, validacao, formatacao)
✅ Nome descritivo (ValidarLevel, não VL)
✅ Documente parâmetros
✅ Use getarg() com valores default
✅ Retorne valores úteis
✅ Teste isoladamente
✅ Versione suas bibliotecas
```

### ❌ Evite

```
❌ Funções muito complexas (quebre em menores)
❌ Funções que fazem múltiplas coisas
❌ Dependências circulares
❌ Modificar variáveis globais sem necessidade
❌ Funções específicas demais
❌ Duplicação de código
```

---

## 📚 Resumo

Você aprendeu:

✅ **callfunc** - Funções globais  
✅ **function script** - Definir funções  
✅ **Biblioteca compartilhada** - Reutilização máxima  
✅ **callsub vs callfunc** - Diferenças e usos  
✅ **Modularidade** - Código organizado  
✅ **Parâmetros default** - getarg(N, default)  
✅ **return** - Retornar valores  
✅ **Boas práticas** - Organização e documentação  

### Checklist de Maestria

- [ ] Entende diferença callfunc vs callsub?
- [ ] Cria funções globais reutilizáveis?
- [ ] Usa getarg() com defaults?
- [ ] Retorna valores apropriados?
- [ ] Organiza funções em bibliotecas?
- [ ] Documenta parâmetros e retornos?
- [ ] Testa funções isoladamente?

### Estrutura de Arquivos Recomendada

```
npc/
├─ functions/
│  ├─ validacao.txt      (ValidarLevel, ValidarZeny, etc)
│  ├─ matematica.txt     (Somar, Multiplicar, etc)
│  ├─ formatacao.txt     (FormatarNumero, BarraProgresso, etc)
│  ├─ log.txt            (Log, GetTimestamp, etc)
│  └─ utils.txt          (Funções gerais)
│
└─ npcs/
   ├─ prontera/
   ├─ alberta/
   └─ ...
```

### Template de Função

```javascript
// ═══════════════════════════════════════════════════════════
// FUNÇÃO: NomeDaFuncao
// 
// Descrição: O que a função faz
//
// Parâmetros:
//   0: tipo - descrição
//   1: tipo - descrição (opcional, default: X)
//
// Retorno: tipo - descrição
// ═══════════════════════════════════════════════════════════
function	script	NomeDaFuncao	{
	.@param1 = getarg(0);
	.@param2 = getarg(1, valor_default);
	
	// Lógica
	
	return resultado;
}
```

---

**[→ Próxima Aula: Escopo de Variáveis](aula-14-escopo-variaveis.md)**

[← Aula Anterior](aula-12-callsub.md) | [Voltar ao Módulo](README.md)
