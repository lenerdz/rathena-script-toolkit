# Aula 08: break e continue - Controle de Loops

## 🎯 Objetivo da Aula

Dominar os comandos `break` e `continue` para controlar o fluxo dentro de loops, sair de loops antecipadamente quando necessário, pular iterações específicas, e criar lógicas de loop mais sofisticadas e eficientes.

**Duração estimada:** 1h 30min  
**Nível:** Intermediário/Avançado  
**Pré-requisito:** Aulas 01-07

---

## 📖 O Que São break e continue?

São comandos especiais para **CONTROLAR** loops enquanto eles executam:

```
break     → SAI do loop imediatamente
continue  → PULA para próxima iteração
```

### Analogia do Mundo Real

```
PROCURANDO CHAVES NO CARRO:

SEM break/continue:              COM break/continue:
════════════════════            ═══════════════════

Procurar no banco 1              Procurar no banco 1
Procurar no banco 2              Procurar no banco 2
Procurar no banco 3              ACHOU! ← break (para aqui)
Procurar no banco 4              [não procura resto]
Procurar no porta-malas

↑ Procura TUDO                   ↑ Para ao ACHAR
  (desnecessário)                  (eficiente!)
```

---

## 💡 break - Sair do Loop

### Sintaxe

```javascript
while (condição) {
    if (condição_saida) {
        break;  // ← SAI do loop AGORA
    }
}
// Continua aqui depois do break
```

### Visualização do Fluxo

```
   ┌──────────┐
   │  LOOP    │
   │          │
   │  código  │
   │          │
   │ if(cond)?│
   │    ↓     │
   │  break ──┼──→ SAI DO LOOP
   │          │        ↓
   │  código  │   [Pula tudo]
   │          │        ↓
   └──────────┘   Continua aqui
```

### Quando Usar break

```
✅ Encontrou o que procurava
✅ Erro detectado, precisa parar
✅ Condição especial atingida
✅ Otimização (não precisa continuar)
```

---

## 📊 Exemplo 1: break - Procurar Item

```javascript
prontera,150,150,4	script	Procurador	4_M_SAGE_C	{
	
	mes "[Procurador]";
	mes "Vou procurar um item específico!";
	next;
	
	// ══════════════════════════════════════════════════════
	// ARRAY DE ITENS
	// ══════════════════════════════════════════════════════
	
	setarray .@itens[0], 501, 502, 503, 714, 505, 506;
	.@tamanho = getarraysize(.@itens);
	
	.@procurar = 714;  // Emperium
	
	// ══════════════════════════════════════════════════════
	// PROCURAR COM BREAK
	// ══════════════════════════════════════════════════════
	
	mes "[Procurador]";
	mes "Procurando: ^FFD700" + getitemname(.@procurar) + "^000000";
	next;
	
	.@encontrado = 0;
	.@posicao = -1;
	
	for (.@i = 0; .@i < .@tamanho; .@i++) {
		mes "[Procurador]";
		mes "Verificando posição " + .@i + "...";
		mes "Item: " + getitemname(.@itens[.@i]);
		next;
		
		if (.@itens[.@i] == .@procurar) {
			// ✅ ACHOU!
			.@encontrado = 1;
			.@posicao = .@i;
			
			emotion e_no1;
			specialeffect2 EF_CONE;
			
			mes "[Procurador]";
			mes "^00FF00ENCONTRADO!^000000";
			mes "Posição: " + .@posicao;
			
			break;  // ← SAI DO LOOP (não procura resto)
		}
	}
	
	next;
	
	// ══════════════════════════════════════════════════════
	// RESULTADO
	// ══════════════════════════════════════════════════════
	
	if (.@encontrado) {
		mes "[Procurador]";
		mes "Item encontrado na posição " + .@posicao + "!";
		mes "Economizei " + (.@tamanho - .@posicao - 1) + " verificações!";
	}
	else {
		mes "[Procurador]";
		mes "Item não encontrado!";
	}
	
	close;
}
```

**Execução com break:**

```
SEM BREAK:                   COM BREAK:
Verifica pos 0               Verifica pos 0
Verifica pos 1               Verifica pos 1
Verifica pos 2               Verifica pos 2
Verifica pos 3 ← ACHOU!      Verifica pos 3 ← ACHOU!
Verifica pos 4 (inútil)      break → SAI
Verifica pos 5 (inútil)      [economiza 2 verificações]
```

---

## 💡 continue - Pular Iteração

### Sintaxe

```javascript
for (.@i = 0; .@i < 10; .@i++) {
    if (condição_pular) {
        continue;  // ← PULA para próxima iteração
    }
    // Código aqui só executa se não pulou
}
```

### Visualização do Fluxo

```
   ┌──────────┐
   │  LOOP    │
   │          │
   │  código  │←──────┐
   │          │       │
   │ if(cond)?│       │
   │    ↓     │       │
   │ continue─┼───────┘
   │  [pula]  │ (volta testar)
   │          │
   │  código  │ ← NÃO executa
   │          │   se continuou
   └──────────┘
```

### Quando Usar continue

```
✅ Pular elementos inválidos
✅ Filtrar dados
✅ Ignorar casos especiais
✅ Processar apenas alguns elementos
```

---

## 📊 Exemplo 2: continue - Filtrar Números

```javascript
prontera,155,155,4	script	Filtrador	4_M_SAGE_A	{
	
	mes "[Filtrador]";
	mes "Vou mostrar apenas números PARES de 1 a 10!";
	next;
	
	// ══════════════════════════════════════════════════════
	// LOOP COM CONTINUE
	// ══════════════════════════════════════════════════════
	
	mes "[Filtrador]";
	mes "^00FF00Números Pares:^000000";
	
	for (.@i = 1; .@i <= 10; .@i++) {
		// Se for ÍMPAR, pula
		if (.@i % 2 != 0) {
			continue;  // ← PULA para próximo .@i
		}
		
		// Só chega aqui se for PAR
		mes "→ ^FFD700" + .@i + "^000000";
	}
	
	next;
	
	mes "[Filtrador]";
	mes "Mostrei apenas os pares!";
	mes "(2, 4, 6, 8, 10)";
	
	close;
}
```

**Execução com continue:**

```
.@i=1 → 1%2!=0? TRUE → continue (PULA)
.@i=2 → 2%2!=0? FALSE → mostra 2
.@i=3 → 3%2!=0? TRUE → continue (PULA)
.@i=4 → 4%2!=0? FALSE → mostra 4
.@i=5 → 5%2!=0? TRUE → continue (PULA)
.@i=6 → 6%2!=0? FALSE → mostra 6
.@i=7 → 7%2!=0? TRUE → continue (PULA)
.@i=8 → 8%2!=0? FALSE → mostra 8
.@i=9 → 9%2!=0? TRUE → continue (PULA)
.@i=10 → 10%2!=0? FALSE → mostra 10
```

---

## 🔀 break vs continue

### Comparação Visual

```
LOOP COM BREAK:              LOOP COM CONTINUE:

for(i=0; i<5; i++) {         for(i=0; i<5; i++) {
  código A                     código A
  if(i==2) break;              if(i==2) continue;
  código B                     código B
}                            }
código C                     código C

EXECUÇÃO:                    EXECUÇÃO:
i=0: A B                     i=0: A B
i=1: A B                     i=1: A B
i=2: A → SAI                 i=2: A → PULA B
                             i=3: A B
                             i=4: A B
→ código C                   → código C

break = SAI DO LOOP          continue = PULA RESTO
```

---

## 🎮 Exemplo 3: Sistema de Validação com break/continue

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE COMPRA COM VALIDAÇÕES
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Loja Validada	4_M_04	{
	
	mes "[Lojista]";
	mes "Bem-vindo!";
	next;
	
	// ══════════════════════════════════════════════════════
	// LOOP DE COMPRAS
	// ══════════════════════════════════════════════════════
	
	while (1) {  // Loop infinito controlado com break
		mes "[Lojista]";
		mes "O que deseja?";
		next;
		
		.@escolha = select(
			"Red Potion (50z):" +
			"Blue Potion (150z):" +
			"Yellow Potion (100z):" +
			"Ver carrinho:" +
			"Finalizar compra"
		);
		
		// ══════════════════════════════════════════════════
		// OPÇÕES ESPECIAIS
		// ══════════════════════════════════════════════════
		
		if (.@escolha == 4) {
			// Ver carrinho (não compra nada)
			mes "[Lojista]";
			mes "^00FF00Seu carrinho:^000000";
			mes "Red: " + @cart_red;
			mes "Blue: " + @cart_blue;
			mes "Yellow: " + @cart_yellow;
			next;
			
			continue;  // ← PULA resto, volta ao menu
		}
		
		if (.@escolha == 5) {
			// Finalizar
			break;  // ← SAI DO LOOP
		}
		
		// ══════════════════════════════════════════════════
		// PROCESSAR COMPRA
		// ══════════════════════════════════════════════════
		
		switch (.@escolha) {
			case 1:  // Red
				.@item_id = 501;
				.@preco = 50;
				.@nome$ = "Red Potion";
				break;
			
			case 2:  // Blue
				.@item_id = 505;
				.@preco = 150;
				.@nome$ = "Blue Potion";
				break;
			
			case 3:  // Yellow
				.@item_id = 503;
				.@preco = 100;
				.@nome$ = "Yellow Potion";
				break;
		}
		
		// Verificar Zeny
		if (Zeny < .@preco) {
			emotion e_cash;
			mes "[Lojista]";
			mes "^FF0000Zeny insuficiente!^000000";
			mes "Precisa: " + .@preco + "z";
			mes "Tem: " + Zeny + "z";
			next;
			
			continue;  // ← PULA compra, volta ao menu
		}
		
		// Verificar peso
		if (checkweight(.@item_id, 1) == 0) {
			emotion e_dots;
			mes "[Lojista]";
			mes "^FF0000Inventário cheio!^000000";
			next;
			
			continue;  // ← PULA compra, volta ao menu
		}
		
		// ✅ COMPRA VÁLIDA!
		Zeny -= .@preco;
		getitem .@item_id, 1;
		
		// Adicionar ao carrinho (tracking)
		if (.@item_id == 501) @cart_red++;
		else if (.@item_id == 505) @cart_blue++;
		else if (.@item_id == 503) @cart_yellow++;
		
		emotion e_thx;
		mes "[Lojista]";
		mes "^00FF00Comprado: " + .@nome$ + "!^000000";
		next;
		
		// continue implícito (volta ao loop)
	}
	
	// ══════════════════════════════════════════════════════
	// FINALIZAÇÃO (chegou aqui via break)
	// ══════════════════════════════════════════════════════
	
	.@total_itens = @cart_red + @cart_blue + @cart_yellow;
	
	if (.@total_itens == 0) {
		mes "[Lojista]";
		mes "Você não comprou nada...";
	}
	else {
		emotion e_ho;
		
		mes "[Lojista]";
		mes "^00FF00Compra finalizada!^000000";
		mes " ";
		mes "Total de itens: " + .@total_itens;
		mes " ";
		mes "Red: " + @cart_red;
		mes "Blue: " + @cart_blue;
		mes "Yellow: " + @cart_yellow;
	}
	
	// Limpar carrinho
	@cart_red = 0;
	@cart_blue = 0;
	@cart_yellow = 0;
	
	close;
}
```

---

## 🎯 Loops Aninhados com break/continue

### break em Loop Aninhado

```javascript
// break só sai do loop INTERNO
for (.@i = 0; .@i < 3; .@i++) {
    mes "Externo: " + .@i;
    
    for (.@j = 0; .@j < 3; .@j++) {
        mes "  Interno: " + .@j;
        
        if (.@j == 1) {
            break;  // ← Sai apenas do loop interno!
        }
    }
}

// SAÍDA:
// Externo: 0
//   Interno: 0
//   Interno: 1
// Externo: 1
//   Interno: 0
//   Interno: 1
// Externo: 2
//   Interno: 0
//   Interno: 1
```

### Sair de Múltiplos Loops

```javascript
// Usando flag para sair de loops aninhados
.@sair = 0;

for (.@i = 0; .@i < 10 && !.@sair; .@i++) {
    for (.@j = 0; .@j < 10; .@j++) {
        if (condição_saida) {
            .@sair = 1;
            break;  // Sai do interno
        }
    }
    // Se .@sair=1, o externo também para
}
```

---

## 📊 Exemplo 4: Procurar em Matriz 2D

```javascript
//═══════════════════════════════════════════════════════════
// PROCURAR VALOR EM MATRIZ 2D
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Matriz	4_M_SAGE_B	{
	
	mes "[Matriz]";
	mes "Procurando valor 7 em matriz 5x5...";
	next;
	
	// ══════════════════════════════════════════════════════
	// CRIAR MATRIZ 5x5
	// ══════════════════════════════════════════════════════
	
	// Preencher com números aleatórios
	for (.@i = 0; .@i < 5; .@i++) {
		for (.@j = 0; .@j < 5; .@j++) {
			.@matriz[.@i * 5 + .@j] = rand(1, 10);
		}
	}
	
	// Colocar 7 em posição específica (para garantir)
	.@matriz[2 * 5 + 3] = 7;  // Linha 2, Coluna 3
	
	// ══════════════════════════════════════════════════════
	// MOSTRAR MATRIZ
	// ══════════════════════════════════════════════════════
	
	mes "[Matriz]";
	mes "^00FF00Matriz:^000000";
	
	for (.@i = 0; .@i < 5; .@i++) {
		.@linha$ = "";
		for (.@j = 0; .@j < 5; .@j++) {
			.@val = .@matriz[.@i * 5 + .@j];
			.@linha$ += .@val + " ";
		}
		mes .@linha$;
	}
	
	next;
	
	// ══════════════════════════════════════════════════════
	// PROCURAR VALOR 7
	// ══════════════════════════════════════════════════════
	
	.@encontrado = 0;
	.@checks = 0;
	
	mes "[Matriz]";
	mes "Procurando 7...";
	next;
	
	for (.@i = 0; .@i < 5 && !.@encontrado; .@i++) {
		for (.@j = 0; .@j < 5; .@j++) {
			.@checks++;
			.@val = .@matriz[.@i * 5 + .@j];
			
			mes "[" + .@i + "," + .@j + "] = " + .@val;
			
			if (.@val == 7) {
				// ✅ ENCONTROU!
				.@encontrado = 1;
				.@pos_i = .@i;
				.@pos_j = .@j;
				
				emotion e_no1;
				mes "^00FF00ENCONTRADO!^000000";
				
				break;  // Sai do loop interno
			}
		}
		
		// Se encontrou, .@encontrado=1 e loop externo para também
	}
	
	next;
	
	// ══════════════════════════════════════════════════════
	// RESULTADO
	// ══════════════════════════════════════════════════════
	
	mes "[Matriz]";
	mes "Valor 7 encontrado em:";
	mes "Linha: " + .@pos_i;
	mes "Coluna: " + .@pos_j;
	mes " ";
	mes "Verificações necessárias: ^FFD700" + .@checks + "/25^000000";
	mes "Economia: ^00FF00" + (25 - .@checks) + " verificações^000000!";
	
	close;
}
```

---

## ⚠️ Erros Comuns

### Erro 1: break Fora de Loop

```javascript
// ❌ ERRO - break precisa estar dentro de loop
if (condição) {
    break;  // ERRO DE SINTAXE!
}

// ✅ CORRETO
while (condição) {
    if (outra_condição) {
        break;  // OK - dentro de loop
    }
}
```

### Erro 2: continue em Lugar de break

```javascript
// ❌ ERRADO - queria sair, mas continua
while (procurando) {
    if (encontrou) {
        continue;  // PULA, mas continua no loop!
    }
}

// ✅ CORRETO
while (procurando) {
    if (encontrou) {
        break;  // SAI do loop
    }
}
```

### Erro 3: Esquecer Condição de Parada

```javascript
// ❌ PERIGOSO - loop infinito se nunca .@found=1
while (1) {
    // Processa...
    // Esqueceu de colocar condição que define .@found=1
    if (.@found) break;
}

// ✅ SEGURO - com timeout
.@timeout = 0;
while (1 && .@timeout < 1000) {
    // Processa...
    if (.@found) break;
    .@timeout++;
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **break** - Sai do loop imediatamente  
✅ **continue** - Pula para próxima iteração  
✅ **Quando usar cada** - Otimização vs filtro  
✅ **break em aninhados** - Só sai do interno  
✅ **Flags para múltiplos loops** - Técnica avançada  
✅ **Validação com continue** - Pular inválidos  
✅ **Procura eficiente** - Para ao achar  
✅ **Erros comuns** - O que evitar  

### Checklist de Maestria

- [ ] Entende diferença break vs continue?
- [ ] Usa break para sair antecipado?
- [ ] Usa continue para filtrar?
- [ ] Sabe que break só sai do loop interno?
- [ ] Usa flags para múltiplos loops?
- [ ] Evita loops infinitos?

### Guia Rápido

```
USE BREAK:                    USE CONTINUE:
├─ Encontrou o que procurava  ├─ Pular elementos inválidos
├─ Erro detectado             ├─ Filtrar dados
├─ Condição especial atingida ├─ Processar apenas alguns
└─ Não precisa continuar      └─ Ignorar casos especiais
```

### Templates

```javascript
// TEMPLATE: Procurar valor
.@encontrado = 0;
for (.@i = 0; .@i < size && !.@encontrado; .@i++) {
    if (array[.@i] == valor) {
        .@encontrado = 1;
        break;  // Para ao achar
    }
}

// TEMPLATE: Filtrar com continue
for (.@i = 0; .@i < size; .@i++) {
    if (invalido(array[.@i])) {
        continue;  // Pula inválidos
    }
    processar(array[.@i]);
}

// TEMPLATE: Loop com múltiplas saídas
while (1) {
    if (opcao_sair) break;
    if (opcao_pular) continue;
    // Código normal
}
```

---

**[→ Próxima Aula: Loops Aninhados](aula-09-loops-aninhados.md)**

[← Aula Anterior](aula-07-for-loop.md) | [Voltar ao Módulo](README.md)
