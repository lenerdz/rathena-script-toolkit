# Aula 07: for Loop - Iteração com Contador

## 🎯 Objetivo da Aula

Dominar o loop `for`, a estrutura mais usada para iterações com contador fixo, entender sua sintaxe compacta, e implementar loops eficientes para processar arrays, gerar sequências e criar sistemas complexos.

**Duração estimada:** 1h 30min  
**Nível:** Intermediário  
**Pré-requisito:** Aulas 01-06

---

## 📖 O Que É o for Loop?

O `for` loop é uma versão **COMPACTA** do while loop, perfeita quando você sabe EXATAMENTE quantas vezes quer repetir algo.

### Analogia do Mundo Real

```
TAREFA: "Dar 10 passos"

COM WHILE:                    COM FOR:
══════════                    ════════

.@passos = 0;                for (.@p = 0; .@p < 10; .@p++) {
while (.@passos < 10) {          Dar um passo
    Dar um passo             }
    .@passos++;
}

↑ 5 linhas                   ↑ 3 linhas (mais limpo!)
```

---

## 💡 Sintaxe do for Loop

### Estrutura Completa

```javascript
for (INICIALIZAÇÃO; CONDIÇÃO; INCREMENTO) {
    // Código que repete
}
```

### Componentes

```
INICIALIZAÇÃO  → Executado UMA VEZ no início
CONDIÇÃO       → Testado ANTES de cada iteração
INCREMENTO     → Executado DEPOIS de cada iteração
```

### Visualização do Fluxo

```
    START
      ↓
 ┌────────────┐
 │INICIALIZA  │  (.@i = 0)
 │  .@i = 0   │
 └─────┬──────┘
       ↓
  ┌────────────┐
  │ CONDIÇÃO?  │←──────────┐
  │  .@i < 10  │           │
  └─────┬──────┘           │
        │                  │
    ┌───┴───┐              │
    │       │              │
   TRUE   FALSE            │
    │       │              │
    ▼       ▼              │
 ┌──────┐  FIM             │
 │BLOCO │                  │
 │CODE  │                  │
 └──┬───┘                  │
    ↓                      │
 ┌──────────┐              │
 │INCREMENT │  (.@i++)     │
 │  .@i++   │              │
 └─────┬────┘              │
       └───────────────────┘
       (volta testar)
```

---

## 📊 Equivalência: while vs for

### Código Equivalente

```javascript
// ══════ COM WHILE ══════
.@i = 0;                    // Inicialização
while (.@i < 10) {          // Condição
    mes "Número: " + .@i;
    .@i++;                  // Incremento
}

// ══════ COM FOR ══════
for (.@i = 0; .@i < 10; .@i++) {
    mes "Número: " + .@i;
}

// Exatamente o mesmo resultado!
```

### Por Que Usar for?

```
✅ Mais compacto
✅ Tudo em uma linha (init, cond, inc)
✅ Padrão da indústria
✅ Menos chance de esquecer incremento
✅ Mais fácil de ler (contador explícito)
```

---

## 🎮 Exemplos Progressivos

### Exemplo 1: Contador Simples (0 a 9)

```javascript
prontera,150,150,4	script	Contador For	4_M_SAGE_C	{
	
	mes "[Contador]";
	mes "Contando de 0 a 9:";
	next;
	
	// ══════════════════════════════════════════════════════
	// FOR LOOP BÁSICO
	// ══════════════════════════════════════════════════════
	
	for (.@i = 0; .@i < 10; .@i++) {
		mes "[Contador]";
		mes "Número: ^FFD700" + .@i + "^000000";
		next;
	}
	
	mes "[Contador]";
	mes "Terminei!";
	
	close;
}
```

**Execução:**

```
.@i=0 → 0<10? TRUE → mostra 0 → .@i++ → .@i=1
.@i=1 → 1<10? TRUE → mostra 1 → .@i++ → .@i=2
.@i=2 → 2<10? TRUE → mostra 2 → .@i++ → .@i=3
...
.@i=9 → 9<10? TRUE → mostra 9 → .@i++ → .@i=10
.@i=10 → 10<10? FALSE → SAI
```

---

### Exemplo 2: Processar Array

```javascript
prontera,155,155,4	script	Listador	4_M_04	{
	
	mes "[Listador]";
	mes "Itens disponíveis:";
	next;
	
	// ══════════════════════════════════════════════════════
	// ARRAY DE ITENS
	// ══════════════════════════════════════════════════════
	
	setarray .@itens_id[0], 501, 502, 503, 504, 505;
	setarray .@itens_preco[0], 50, 200, 500, 100, 150;
	
	.@total = getarraysize(.@itens_id);
	
	// ══════════════════════════════════════════════════════
	// FOR LOOP PARA MOSTRAR TODOS
	// ══════════════════════════════════════════════════════
	
	mes "[Listador]";
	mes "^00FF00═══ LISTA DE ITENS ═══^000000";
	
	for (.@i = 0; .@i < .@total; .@i++) {
		mes "[" + (.@i+1) + "] " + getitemname(.@itens_id[.@i]);
		mes "    Preço: ^FFD700" + .@itens_preco[.@i] + "z^000000";
	}
	
	next;
	
	// ══════════════════════════════════════════════════════
	// ESCOLHER ITEM
	// ══════════════════════════════════════════════════════
	
	mes "[Listador]";
	mes "Qual item? (1-" + .@total + ")";
	next;
	
	input .@escolha, 1, .@total;
	
	.@index = .@escolha - 1;  // Array começa em 0
	.@item_id = .@itens_id[.@index];
	.@preco = .@itens_preco[.@index];
	
	mes "[Listador]";
	mes "Item: ^00FF00" + getitemname(.@item_id) + "^000000";
	mes "Preço: ^FFD700" + .@preco + "z^000000";
	next;
	
	if (Zeny < .@preco) {
		emotion e_cash;
		mes "[Listador]";
		mes "Zeny insuficiente!";
		close;
	}
	
	Zeny -= .@preco;
	getitem .@item_id, 1;
	
	emotion e_thx;
	mes "[Listador]";
	mes "Obrigado pela compra!";
	
	close;
}
```

---

### Exemplo 3: Tabuada

```javascript
prontera,160,160,4	script	Professor	4_M_SAGE_A	{
	
	mes "[Professor]";
	mes "Quer ver uma tabuada?";
	next;
	
	mes "[Professor]";
	mes "Qual número? (1-10)";
	next;
	
	input .@numero, 1, 10;
	
	// ══════════════════════════════════════════════════════
	// FOR LOOP - TABUADA
	// ══════════════════════════════════════════════════════
	
	mes "[Professor]";
	mes "^FFD700Tabuada do " + .@numero + ":^000000";
	mes "════════════";
	
	for (.@i = 1; .@i <= 10; .@i++) {
		.@resultado = .@numero * .@i;
		mes .@numero + " x " + .@i + " = ^00FF00" + .@resultado + "^000000";
	}
	
	next;
	
	mes "[Professor]";
	mes "Entendeu?";
	
	close;
}
```

---

### Exemplo 4: Loops Aninhados (Matriz)

```javascript
//═══════════════════════════════════════════════════════════
// LOOPS ANINHADOS - GRADE 2D
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Grade	4_M_SAGE_B	{
	
	mes "[Grade]";
	mes "Vou desenhar uma grade 5x5!";
	next;
	
	// ══════════════════════════════════════════════════════
	// LOOPS ANINHADOS
	// ══════════════════════════════════════════════════════
	
	mes "[Grade]";
	
	// Loop externo: linhas
	for (.@linha = 0; .@linha < 5; .@linha++) {
		.@texto$ = "";
		
		// Loop interno: colunas
		for (.@coluna = 0; .@coluna < 5; .@coluna++) {
			.@numero = (.@linha * 5) + .@coluna + 1;
			
			if (.@numero < 10) {
				.@texto$ += "0" + .@numero + " ";
			} else {
				.@texto$ += .@numero + " ";
			}
		}
		
		mes .@texto$;
	}
	
	next;
	
	mes "[Grade]";
	mes "Grade 5x5 completa!";
	mes "(25 números: 01-25)";
	
	close;
}
```

**Saída:**

```
01 02 03 04 05
06 07 08 09 10
11 12 13 14 15
16 17 18 19 20
21 22 23 24 25
```

---

## 🔄 Variações do for Loop

### 1. Decremento (Contagem Regressiva)

```javascript
// Contar de 10 até 1
for (.@i = 10; .@i >= 1; .@i--) {
    mes "Contagem: " + .@i;
}
mes "BOOM!";
```

### 2. Pular Números (Incremento > 1)

```javascript
// Números pares: 0, 2, 4, 6, 8
for (.@i = 0; .@i < 10; .@i += 2) {
    mes "Par: " + .@i;
}

// Múltiplos de 5: 0, 5, 10, 15, 20
for (.@i = 0; .@i <= 20; .@i += 5) {
    mes "Múltiplo de 5: " + .@i;
}
```

### 3. Começar de Número Diferente

```javascript
// De 10 a 20
for (.@i = 10; .@i <= 20; .@i++) {
    mes "Número: " + .@i;
}
```

### 4. Loop Infinito com for

```javascript
// ⚠️ Loop infinito (cuidado!)
for (;;) {
    // Sem inicialização, sem condição, sem incremento
    // Roda para sempre!
    
    // Precisa de break para sair
    if (condicao_saida) break;
}
```

---

## 📊 Exemplo Completo: Sistema de Buff em Massa

```javascript
//═══════════════════════════════════════════════════════════
// BUFFER EM MASSA - BUFFA MÚLTIPLOS PLAYERS
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Buffer Master	4_F_SISTER	{
	
	mes "[Buffer Master]";
	mes "Posso buffar todos da party!";
	next;
	
	// ══════════════════════════════════════════════════════
	// VERIFICAR PARTY
	// ══════════════════════════════════════════════════════
	
	if (getcharid(1) == 0) {
		mes "[Buffer Master]";
		mes "Você não está em party!";
		close;
	}
	
	// Obter membros da party
	getpartymember getcharid(1), 0;  // Nomes em $@partymembername$
	getpartymember getcharid(1), 1;  // AIDs em $@partymemberaid
	
	.@party_size = $@partymembercount;
	
	mes "[Buffer Master]";
	mes "Party detectada: ^00FF00" + .@party_size + " membros^000000";
	next;
	
	// Mostrar membros
	mes "[Buffer Master]";
	mes "^00FF00Membros:^000000";
	
	for (.@i = 0; .@i < .@party_size; .@i++) {
		mes "[" + (.@i+1) + "] " + $@partymembername$[.@i];
	}
	
	next;
	
	// ══════════════════════════════════════════════════════
	// ESCOLHER BUFF
	// ══════════════════════════════════════════════════════
	
	mes "[Buffer Master]";
	mes "Qual buff aplicar?";
	next;
	
	.@buff = select("Blessing:Increase AGI:Combo (ambos):Cancelar");
	
	if (.@buff == 4) {
		mes "[Buffer Master]";
		mes "Ok!";
		close;
	}
	
	// ══════════════════════════════════════════════════════
	// APLICAR BUFF EM TODOS (FOR LOOP)
	// ══════════════════════════════════════════════════════
	
	mes "[Buffer Master]";
	mes "Buffando todos...";
	next;
	
	.@buffados = 0;
	.@falhados = 0;
	
	for (.@i = 0; .@i < .@party_size; .@i++) {
		.@aid = $@partymemberaid[.@i];
		.@nome$ = $@partymembername$[.@i];
		
		// Verificar se player está online e no mesmo mapa
		if (isloggedin(.@aid)) {
			attachrid(.@aid);  // Trocar contexto para esse player
			
			// Aplicar buff baseado na escolha
			switch (.@buff) {
				case 1:  // Blessing
					sc_start SC_BLESSING, 600000, 10;
					break;
				
				case 2:  // Increase AGI
					sc_start SC_INC_AGI, 600000, 10;
					break;
				
				case 3:  // Combo
					sc_start SC_BLESSING, 600000, 10;
					sc_start SC_INC_AGI, 600000, 10;
					break;
			}
			
			specialeffect2 EF_BLESSING;
			
			.@buffados++;
			
			detachrid();  // Voltar ao contexto original
		}
		else {
			.@falhados++;
		}
	}
	
	// ══════════════════════════════════════════════════════
	// RESULTADO
	// ══════════════════════════════════════════════════════
	
	mes "[Buffer Master]";
	mes "^00FF00Buff aplicado!^000000";
	mes " ";
	mes "Buffados: ^00FF00" + .@buffados + "^000000";
	
	if (.@falhados > 0) {
		mes "Offline/longe: ^FF0000" + .@falhados + "^000000";
	}
	
	close;
}
```

---

## 🎯 For vs While vs Do-While

### Comparação Rápida

```
FOR LOOP:
├─ Quando sabe QUANTAS vezes
├─ Processar arrays
├─ Contadores fixos
└─ Mais compacto

WHILE LOOP:
├─ Quando NÃO sabe quantas vezes
├─ Validação com retry
├─ Até condição mudar
└─ Pode não executar

DO-WHILE LOOP:
├─ Garantir pelo menos 1x
├─ Menus que repetem
├─ Input com validação
└─ Sempre executa 1x
```

### Escolhendo o Loop Certo

```javascript
// ✅ USE FOR: Processar array (sabe tamanho)
for (.@i = 0; .@i < getarraysize(.@arr); .@i++) {
    // Processar .@arr[.@i]
}

// ✅ USE WHILE: Até condição mudar
while (HP < MaxHP) {
    // Curar
}

// ✅ USE DO-WHILE: Menu que repete
do {
    // Mostrar menu
} while (escolha != "Sair");
```

---

## ⚠️ Erros Comuns no for Loop

### Erro 1: Off-by-One Error

```javascript
// ❌ ERRADO - Perde último elemento
.@size = 10;
for (.@i = 0; .@i <= .@size; .@i++) {
    // Vai de 0 a 10 (11 vezes!) - OVERFLOW!
}

// ✅ CORRETO
for (.@i = 0; .@i < .@size; .@i++) {
    // Vai de 0 a 9 (10 vezes)
}
```

### Erro 2: Modificar Contador Dentro do Loop

```javascript
// ❌ CONFUSO - Incrementa duas vezes
for (.@i = 0; .@i < 10; .@i++) {
    mes .@i;
    .@i++;  // ← Incremento extra! Confuso!
}

// ✅ CORRETO - Incremento apenas no for
for (.@i = 0; .@i < 10; .@i++) {
    mes .@i;
}
```

### Erro 3: Esquecer Parênteses em Loops Aninhados

```javascript
// ❌ AMBÍGUO
for (.@i = 0; .@i < 5; .@i++)
    for (.@j = 0; .@j < 5; .@j++)
        mes .@i + "," + .@j;

// ✅ CLARO - Com chaves
for (.@i = 0; .@i < 5; .@i++) {
    for (.@j = 0; .@j < 5; .@j++) {
        mes .@i + "," + .@j;
    }
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **Sintaxe do for** - (init; cond; inc)  
✅ **Fluxo de execução** - Como funciona  
✅ **for vs while** - Equivalência e diferenças  
✅ **Processar arrays** - Iterar elementos  
✅ **Loops aninhados** - 2D/matriz  
✅ **Variações** - Decremento, pulos, custom  
✅ **Erros comuns** - Off-by-one, etc  
✅ **Casos de uso** - Party buffs, listas  

### Checklist de Maestria

- [ ] Entende sintaxe (init; cond; inc)?
- [ ] Sabe quando usar for vs while?
- [ ] Evita off-by-one errors?
- [ ] Consegue loops aninhados?
- [ ] Processa arrays corretamente?
- [ ] Usa for para contadores fixos?

### Templates Úteis

```javascript
// 1. PROCESSAR ARRAY
for (.@i = 0; .@i < getarraysize(.@arr); .@i++) {
    // .@arr[.@i]
}

// 2. CONTADOR 1 A N
for (.@i = 1; .@i <= N; .@i++) {
    // 1, 2, 3, ..., N
}

// 3. LOOPS ANINHADOS (2D)
for (.@i = 0; .@i < ROWS; .@i++) {
    for (.@j = 0; .@j < COLS; .@j++) {
        // .@matriz[.@i][.@j]
    }
}

// 4. CONTAGEM REGRESSIVA
for (.@i = 10; .@i >= 0; .@i--) {
    // 10, 9, 8, ..., 0
}

// 5. PULAR NÚMEROS
for (.@i = 0; .@i < 100; .@i += 10) {
    // 0, 10, 20, ..., 90
}
```

### Padrões Avançados

```javascript
// Somar todos elementos
.@soma = 0;
for (.@i = 0; .@i < getarraysize(.@arr); .@i++) {
    .@soma += .@arr[.@i];
}

// Encontrar máximo
.@max = .@arr[0];
for (.@i = 1; .@i < getarraysize(.@arr); .@i++) {
    if (.@arr[.@i] > .@max) {
        .@max = .@arr[.@i];
    }
}

// Contar elementos que atendem condição
.@count = 0;
for (.@i = 0; .@i < getarraysize(.@arr); .@i++) {
    if (.@arr[.@i] > 50) {
        .@count++;
    }
}
```

---

**[→ Próxima Aula: break e continue](aula-08-break-continue.md)**

[← Aula Anterior](aula-06-while-loops.md) | [Voltar ao Módulo](README.md)
