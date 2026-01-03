# Aula 09: Loops Aninhados - Estruturas Multidimensionais

## 🎯 Objetivo da Aula

Dominar loops aninhados (nested loops) para processar estruturas bidimensionais, criar padrões complexos, manipular matrizes, e implementar algoritmos que requerem múltiplas iterações simultâneas.

**Duração estimada:** 2h  
**Nível:** Avançado  
**Pré-requisito:** Aulas 01-08

---

## 📖 O Que São Loops Aninhados?

Loops aninhados são **loops dentro de loops** - quando cada iteração do loop externo executa TODO o loop interno!

### Analogia do Mundo Real

```
VARRER UMA SALA COM GRID:

SEM ANINHAMENTO:              COM ANINHAMENTO:
════════════════              ═══════════════

Varrer linha 1                Para cada LINHA:
Varrer linha 2                    Para cada COLUNA:
Varrer linha 3                        Varrer célula
...                           
Varrer linha 10               ↑ 3 linhas vs 10+

PROBLEMA: E se mudar          VANTAGEM: Automático
o número de linhas?           para qualquer tamanho!
```

---

## 💡 Estrutura Básica

### Loop Duplo (2D)

```javascript
for (.@linha = 0; .@linha < LINHAS; .@linha++) {
    for (.@coluna = 0; .@coluna < COLUNAS; .@coluna++) {
        // Código executa LINHAS × COLUNAS vezes
    }
}
```

### Visualização de Execução

```
GRID 3x3:

Externo(.@i)  Interno(.@j)   Célula
═══════════   ════════════   ══════
    0             0          [0,0]
    0             1          [0,1]
    0             2          [0,2]
    ↓ incrementa .@i
    1             0          [1,0]
    1             1          [1,1]
    1             2          [1,2]
    ↓ incrementa .@i
    2             0          [2,0]
    2             1          [2,1]
    2             2          [2,2]

Total: 3 × 3 = 9 iterações
```

### Fluxo de Execução

```
    START
      ↓
  ┌─────────┐
  │i < MAX? │←──────────────┐
  └────┬────┘               │
       │                    │
     TRUE                   │
       ↓                    │
   ┌─────────┐              │
   │j < MAX? │←────────┐    │
   └────┬────┘         │    │
        │              │    │
      TRUE           FALSE  │
        ↓              │    │
    PROCESSA       ┌───┘    │
     [i,j]         │        │
        │          │        │
        ↓          ↓        │
      j++         i++       │
        │          └────────┘
        └──────────┘
     (volta j)
```

---

## 📊 Exemplo 1: Grade Simples

```javascript
prontera,150,150,4	script	Grade Maker	4_M_SAGE_C	{
	
	mes "[Grade Maker]";
	mes "Vou criar uma grade 5x5!";
	next;
	
	// ══════════════════════════════════════════════════════
	// LOOPS ANINHADOS - GRADE 5x5
	// ══════════════════════════════════════════════════════
	
	mes "[Grade Maker]";
	mes "^00FF00Grade 5x5:^000000";
	
	for (.@linha = 0; .@linha < 5; .@linha++) {
		.@texto$ = "";
		
		for (.@coluna = 0; .@coluna < 5; .@coluna++) {
			.@numero = (.@linha * 5) + .@coluna + 1;
			
			// Formatação: 01, 02, ..., 10, 11, ...
			if (.@numero < 10) {
				.@texto$ += "0" + .@numero + " ";
			} else {
				.@texto$ += .@numero + " ";
			}
		}
		
		mes .@texto$;
	}
	
	next;
	
	mes "[Grade Maker]";
	mes "25 células (5×5) preenchidas!";
	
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

## 🎮 Exemplo 2: Tabuada Completa

```javascript
prontera,155,155,4	script	Tabuada Master	4_M_SAGE_A	{
	
	mes "[Tabuada Master]";
	mes "Tabuada de 1 a 10!";
	next;
	
	// ══════════════════════════════════════════════════════
	// LOOPS ANINHADOS - TODAS AS TABUADAS
	// ══════════════════════════════════════════════════════
	
	for (.@num = 1; .@num <= 10; .@num++) {
		mes "[Tabuada Master]";
		mes "^FFD700Tabuada do " + .@num + ":^000000";
		mes "════════════";
		
		for (.@mult = 1; .@mult <= 10; .@mult++) {
			.@resultado = .@num * .@mult;
			mes .@num + " × " + .@mult + " = ^00FF00" + .@resultado + "^000000";
		}
		
		next;
	}
	
	mes "[Tabuada Master]";
	mes "100 multiplicações completas!";
	mes "(10 tabuadas × 10 operações cada)";
	
	close;
}
```

**Iterações:**

```
num=1: mult=1,2,3...10  (10 ops)
num=2: mult=1,2,3...10  (10 ops)
num=3: mult=1,2,3...10  (10 ops)
...
num=10: mult=1,2,3...10 (10 ops)

Total: 10 × 10 = 100 operações
```

---

## 🎯 Exemplo 3: Padrões com Loops Aninhados

```javascript
//═══════════════════════════════════════════════════════════
// CRIADOR DE PADRÕES VISUAIS
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Pattern Maker	4_M_SAGE_B	{
	
	mes "[Pattern Maker]";
	mes "Escolha um padrão:";
	next;
	
	.@tipo = select(
		"Triângulo Crescente:" +
		"Triângulo Decrescente:" +
		"Pirâmide:" +
		"Xadrez"
	);
	
	switch (.@tipo) {
		case 1:  // ═══ TRIÂNGULO CRESCENTE ═══
			mes "[Pattern Maker]";
			mes "^00FF00Triângulo Crescente:^000000";
			
			for (.@i = 1; .@i <= 5; .@i++) {
				.@linha$ = "";
				
				for (.@j = 1; .@j <= .@i; .@j++) {
					.@linha$ += "★ ";
				}
				
				mes .@linha$;
			}
			/*
			★
			★ ★
			★ ★ ★
			★ ★ ★ ★
			★ ★ ★ ★ ★
			*/
			break;
		
		case 2:  // ═══ TRIÂNGULO DECRESCENTE ═══
			mes "[Pattern Maker]";
			mes "^00FF00Triângulo Decrescente:^000000";
			
			for (.@i = 5; .@i >= 1; .@i--) {
				.@linha$ = "";
				
				for (.@j = 1; .@j <= .@i; .@j++) {
					.@linha$ += "★ ";
				}
				
				mes .@linha$;
			}
			/*
			★ ★ ★ ★ ★
			★ ★ ★ ★
			★ ★ ★
			★ ★
			★
			*/
			break;
		
		case 3:  // ═══ PIRÂMIDE ═══
			mes "[Pattern Maker]";
			mes "^00FF00Pirâmide:^000000";
			
			.@altura = 5;
			
			for (.@i = 1; .@i <= .@altura; .@i++) {
				.@linha$ = "";
				
				// Espaços antes
				for (.@s = 0; .@s < (.@altura - .@i); .@s++) {
					.@linha$ += "  ";
				}
				
				// Estrelas
				for (.@j = 0; .@j < (2 * .@i - 1); .@j++) {
					.@linha$ += "★ ";
				}
				
				mes .@linha$;
			}
			/*
			        ★
			      ★ ★ ★
			    ★ ★ ★ ★ ★
			  ★ ★ ★ ★ ★ ★ ★
			★ ★ ★ ★ ★ ★ ★ ★ ★
			*/
			break;
		
		case 4:  // ═══ XADREZ ═══
			mes "[Pattern Maker]";
			mes "^00FF00Padrão Xadrez 8x8:^000000";
			
			for (.@i = 0; .@i < 8; .@i++) {
				.@linha$ = "";
				
				for (.@j = 0; .@j < 8; .@j++) {
					// Alterna entre ■ e □
					if ((.@i + .@j) % 2 == 0) {
						.@linha$ += "■ ";
					} else {
						.@linha$ += "□ ";
					}
				}
				
				mes .@linha$;
			}
			/*
			■ □ ■ □ ■ □ ■ □
			□ ■ □ ■ □ ■ □ ■
			■ □ ■ □ ■ □ ■ □
			□ ■ □ ■ □ ■ □ ■
			■ □ ■ □ ■ □ ■ □
			□ ■ □ ■ □ ■ □ ■
			■ □ ■ □ ■ □ ■ □
			□ ■ □ ■ □ ■ □ ■
			*/
			break;
	}
	
	next;
	
	mes "[Pattern Maker]";
	mes "Padrão completo!";
	
	close;
}
```

---

## 🔢 Exemplo 4: Processamento de Matriz

```javascript
//═══════════════════════════════════════════════════════════
// OPERAÇÕES COM MATRIZES
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Matrix Ops	4_M_SAGE_C	{
	
	mes "[Matrix Ops]";
	mes "Operações com matriz 3x3!";
	next;
	
	// ══════════════════════════════════════════════════════
	// CRIAR MATRIZ 3x3
	// ══════════════════════════════════════════════════════
	
	setarray .@matriz[0],
		1, 2, 3,
		4, 5, 6,
		7, 8, 9;
	
	// ══════════════════════════════════════════════════════
	// MOSTRAR MATRIZ
	// ══════════════════════════════════════════════════════
	
	mes "[Matrix Ops]";
	mes "^00FF00Matriz Original:^000000";
	
	for (.@i = 0; .@i < 3; .@i++) {
		.@linha$ = "";
		for (.@j = 0; .@j < 3; .@j++) {
			.@index = .@i * 3 + .@j;
			.@linha$ += .@matriz[.@index] + " ";
		}
		mes .@linha$;
	}
	
	next;
	
	// ══════════════════════════════════════════════════════
	// OPERAÇÕES
	// ══════════════════════════════════════════════════════
	
	.@escolha = select(
		"Somar todos:" +
		"Multiplicar todos por 2:" +
		"Transpor matriz:" +
		"Diagonal principal"
	);
	
	switch (.@escolha) {
		case 1:  // ═══ SOMAR TODOS ═══
			.@soma = 0;
			
			for (.@i = 0; .@i < 3; .@i++) {
				for (.@j = 0; .@j < 3; .@j++) {
					.@index = .@i * 3 + .@j;
					.@soma += .@matriz[.@index];
				}
			}
			
			mes "[Matrix Ops]";
			mes "^00FF00Soma de todos:^000000 " + .@soma;
			break;
		
		case 2:  // ═══ MULTIPLICAR ×2 ═══
			mes "[Matrix Ops]";
			mes "^00FF00Matriz × 2:^000000";
			
			for (.@i = 0; .@i < 3; .@i++) {
				.@linha$ = "";
				for (.@j = 0; .@j < 3; .@j++) {
					.@index = .@i * 3 + .@j;
					.@valor = .@matriz[.@index] * 2;
					.@linha$ += .@valor + " ";
				}
				mes .@linha$;
			}
			break;
		
		case 3:  // ═══ TRANSPOR ═══
			mes "[Matrix Ops]";
			mes "^00FF00Matriz Transposta:^000000";
			mes "(linhas ↔ colunas)";
			
			for (.@i = 0; .@i < 3; .@i++) {
				.@linha$ = "";
				for (.@j = 0; .@j < 3; .@j++) {
					// Inverte i e j
					.@index = .@j * 3 + .@i;
					.@linha$ += .@matriz[.@index] + " ";
				}
				mes .@linha$;
			}
			/*
			Original:    Transposta:
			1 2 3        1 4 7
			4 5 6   →    2 5 8
			7 8 9        3 6 9
			*/
			break;
		
		case 4:  // ═══ DIAGONAL ═══
			mes "[Matrix Ops]";
			mes "^00FF00Diagonal Principal:^000000";
			
			.@diagonal$ = "";
			for (.@i = 0; .@i < 3; .@i++) {
				.@index = .@i * 3 + .@i;  // [0,0], [1,1], [2,2]
				.@diagonal$ += .@matriz[.@index] + " ";
			}
			
			mes .@diagonal$;
			mes "(1, 5, 9)";
			break;
	}
	
	close;
}
```

---

## 🎮 Exemplo 5: Jogo da Velha (Tic-Tac-Toe)

```javascript
//═══════════════════════════════════════════════════════════
// JOGO DA VELHA COMPLETO
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Tic-Tac-Toe	4_M_04	{
	
	mes "[Jogo da Velha]";
	mes "Vamos jogar!";
	mes "Você (X) vs Computador (O)";
	next;
	
	// ══════════════════════════════════════════════════════
	// INICIALIZAR TABULEIRO 3x3
	// ══════════════════════════════════════════════════════
	
	// 0=vazio, 1=X (player), 2=O (CPU)
	deletearray @board[0], 9;
	
	.@turno = 1;  // Jogador começa
	.@jogadas = 0;
	.@vencedor = 0;
	
	// ══════════════════════════════════════════════════════
	// LOOP DO JOGO
	// ══════════════════════════════════════════════════════
	
	while (.@jogadas < 9 && .@vencedor == 0) {
		// ══════════════════════════════════════════════════
		// MOSTRAR TABULEIRO (LOOPS ANINHADOS)
		// ══════════════════════════════════════════════════
		
		mes "[Jogo da Velha]";
		mes "^00FF00Tabuleiro:^000000";
		mes "═════════";
		
		for (.@i = 0; .@i < 3; .@i++) {
			.@linha$ = "";
			
			for (.@j = 0; .@j < 3; .@j++) {
				.@index = .@i * 3 + .@j;
				
				if (@board[.@index] == 0) {
					.@linha$ += (.@index + 1) + " ";  // Mostra número
				}
				else if (@board[.@index] == 1) {
					.@linha$ += "^0000FFX^000000 ";  // Player
				}
				else {
					.@linha$ += "^FF0000O^000000 ";  // CPU
				}
				
				if (.@j < 2) .@linha$ += "│ ";
			}
			
			mes .@linha$;
			if (.@i < 2) mes "─────────";
		}
		
		next;
		
		// ══════════════════════════════════════════════════
		// TURNO DO JOGADOR
		// ══════════════════════════════════════════════════
		
		if (.@turno == 1) {
			mes "[Jogo da Velha]";
			mes "Seu turno! Escolha posição (1-9):";
			next;
			
			input .@pos, 1, 9;
			.@index = .@pos - 1;
			
			// Verificar se posição está vazia
			if (@board[.@index] != 0) {
				mes "[Jogo da Velha]";
				mes "^FF0000Posição ocupada!^000000";
				next;
				continue;
			}
			
			@board[.@index] = 1;  // X
			.@turno = 2;
			.@jogadas++;
		}
		
		// ══════════════════════════════════════════════════
		// TURNO DO COMPUTADOR
		// ══════════════════════════════════════════════════
		
		else {
			// CPU: Escolhe posição aleatória vazia
			.@tentativas = 0;
			
			do {
				.@cpu_pos = rand(0, 8);
				.@tentativas++;
			} while (@board[.@cpu_pos] != 0 && .@tentativas < 100);
			
			if (.@tentativas < 100) {
				@board[.@cpu_pos] = 2;  // O
				
				mes "[Jogo da Velha]";
				mes "CPU jogou na posição " + (.@cpu_pos + 1) + "!";
				next;
				
				.@turno = 1;
				.@jogadas++;
			}
		}
		
		// ══════════════════════════════════════════════════
		// VERIFICAR VITÓRIA (LOOPS ANINHADOS)
		// ══════════════════════════════════════════════════
		
		// Linhas
		for (.@i = 0; .@i < 3; .@i++) {
			.@a = @board[.@i * 3];
			.@b = @board[.@i * 3 + 1];
			.@c = @board[.@i * 3 + 2];
			
			if (.@a != 0 && .@a == .@b && .@b == .@c) {
				.@vencedor = .@a;
				break;
			}
		}
		
		// Colunas
		if (.@vencedor == 0) {
			for (.@j = 0; .@j < 3; .@j++) {
				.@a = @board[.@j];
				.@b = @board[.@j + 3];
				.@c = @board[.@j + 6];
				
				if (.@a != 0 && .@a == .@b && .@b == .@c) {
					.@vencedor = .@a;
					break;
				}
			}
		}
		
		// Diagonais
		if (.@vencedor == 0) {
			// Principal
			if (@board[0] != 0 && @board[0] == @board[4] && @board[4] == @board[8]) {
				.@vencedor = @board[0];
			}
			// Secundária
			else if (@board[2] != 0 && @board[2] == @board[4] && @board[4] == @board[6]) {
				.@vencedor = @board[2];
			}
		}
	}
	
	// ══════════════════════════════════════════════════════
	// RESULTADO FINAL
	// ══════════════════════════════════════════════════════
	
	// Mostrar tabuleiro final
	mes "[Jogo da Velha]";
	mes "^FFD700JOGO ENCERRADO^000000";
	mes "═════════";
	
	for (.@i = 0; .@i < 3; .@i++) {
		.@linha$ = "";
		for (.@j = 0; .@j < 3; .@j++) {
			.@index = .@i * 3 + .@j;
			if (@board[.@index] == 1) .@linha$ += "^0000FFX^000000 ";
			else if (@board[.@index] == 2) .@linha$ += "^FF0000O^000000 ";
			else .@linha$ += "- ";
			if (.@j < 2) .@linha$ += "│ ";
		}
		mes .@linha$;
		if (.@i < 2) mes "─────────";
	}
	
	next;
	
	if (.@vencedor == 1) {
		emotion e_no1;
		mes "[Jogo da Velha]";
		mes "^00FF00VOCÊ VENCEU!^000000";
	}
	else if (.@vencedor == 2) {
		emotion e_sob;
		mes "[Jogo da Velha]";
		mes "^FF0000CPU VENCEU!^000000";
	}
	else {
		mes "[Jogo da Velha]";
		mes "^FFD700EMPATE!^000000";
	}
	
	close;
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **Loops aninhados** - Loop dentro de loop  
✅ **Estruturas 2D** - Matrizes e grades  
✅ **Padrões visuais** - Triângulos, pirâmides  
✅ **Iterações múltiplas** - N × M vezes  
✅ **Processamento de matriz** - Soma, transposição  
✅ **Jogos complexos** - Tic-tac-toe  
✅ **Performance** - Cuidado com O(n²)  

### Checklist de Maestria

- [ ] Entende execução de loops aninhados?
- [ ] Consegue criar padrões visuais?
- [ ] Processa matrizes corretamente?
- [ ] Usa índices [i][j] corretamente?
- [ ] Sabe complexidade O(n²)?
- [ ] Consegue 3+ níveis de aninhamento?

### Complexidade Computacional

```
Loop simples:         O(n)      - Linear
Loop duplo:           O(n²)     - Quadrática
Loop triplo:          O(n³)     - Cúbica

Exemplo com n=10:
O(n)   = 10 iterações
O(n²)  = 100 iterações
O(n³)  = 1000 iterações

⚠️ Cuidado com loops profundos!
```

### Templates

```javascript
// TEMPLATE: Grade simples
for (.@i = 0; .@i < ROWS; .@i++) {
    for (.@j = 0; .@j < COLS; .@j++) {
        // [.@i, .@j]
    }
}

// TEMPLATE: Matriz em array 1D
.@index = .@i * COLS + .@j;
.@valor = .@matriz[.@index];

// TEMPLATE: Padrão crescente
for (.@i = 1; .@i <= N; .@i++) {
    for (.@j = 1; .@j <= .@i; .@j++) {
        // Imprime .@i vezes
    }
}

// TEMPLATE: 3 níveis
for (.@x = 0; .@x < X; .@x++) {
    for (.@y = 0; .@y < Y; .@y++) {
        for (.@z = 0; .@z < Z; .@z++) {
            // [.@x, .@y, .@z]
        }
    }
}
```

---

**[→ Próxima Aula: Otimização de Loops](aula-10-otimizacao-loops.md)**

[← Aula Anterior](aula-08-break-continue.md) | [Voltar ao Módulo](README.md)
