# Aula 06: while e do-while Loops - Repetição Controlada

## 🎯 Objetivo da Aula

Dominar os loops `while` e `do-while` para criar repetições controladas, entender quando usar cada tipo, e implementar sistemas que precisam executar código múltiplas vezes até uma condição ser atendida.

**Duração estimada:** 1h 30min  
**Nível:** Intermediário  
**Pré-requisito:** Aulas 01-05

---

## 📖 O Que São Loops?

Loops são estruturas que **REPETEM** código múltiplas vezes. Ao invés de escrever o mesmo código 100 vezes, você escreve UMA vez e repete!

### Analogia do Mundo Real

```
SEM LOOP:                      COM LOOP:
═════════                      ══════════

Lavar prato 1                  Enquanto (tem prato sujo) {
Lavar prato 2                      Lavar prato
Lavar prato 3                  }
Lavar prato 4
... (100 vezes)                ← 3 linhas vs 100!
Lavar prato 100
```

**Loop** = Automação de tarefas repetitivas!

---

## 💡 while Loop - Enquanto

### Sintaxe

```javascript
while (CONDIÇÃO) {
    // Código que repete
}
```

### Fluxo de Execução

```
    START
      ↓
  ┌───────────┐
  │ CONDIÇÃO? │←─────┐
  └─────┬─────┘      │
        │            │
    ┌───┴───┐        │
    │       │        │
   TRUE   FALSE      │
    │       │        │
    ▼       ▼        │
  EXECUTA  FIM       │
    │                │
    └────────────────┘
    (volta a testar)
```

### Características

```
1. Testa ANTES de executar
2. Pode NÃO executar nenhuma vez
3. Continua enquanto condição for TRUE
4. PRECISA de algo que mude a condição!
```

---

## 📊 Exemplo 1: while Básico

```javascript
prontera,150,150,4	script	Contador	4_M_SAGE_C	{
	
	mes "[Contador]";
	mes "Vou contar até 5!";
	next;
	
	// ══════════════════════════════════════════════════════
	// WHILE LOOP
	// ══════════════════════════════════════════════════════
	
	.@i = 1;  // Inicializar contador
	
	while (.@i <= 5) {
		mes "[Contador]";
		mes "Número: ^FFD700" + .@i + "^000000";
		
		.@i++;  // ← IMPORTANTE! Incrementar
		
		next;
	}
	
	mes "[Contador]";
	mes "Terminei de contar!";
	
	close;
}
```

**Execução Passo a Passo:**

```
Iteração 1: .@i=1 → 1≤5? TRUE → Mostra "1" → .@i=2
Iteração 2: .@i=2 → 2≤5? TRUE → Mostra "2" → .@i=3
Iteração 3: .@i=3 → 3≤5? TRUE → Mostra "3" → .@i=4
Iteração 4: .@i=4 → 4≤5? TRUE → Mostra "4" → .@i=5
Iteração 5: .@i=5 → 5≤5? TRUE → Mostra "5" → .@i=6
            .@i=6 → 6≤5? FALSE → SAI DO LOOP
```

---

## 🔄 do-while Loop - Faça Enquanto

### Sintaxe

```javascript
do {
    // Código que repete
} while (CONDIÇÃO);
```

### Fluxo de Execução

```
    START
      ↓
  ┌────────┐
  │EXECUTA │←─────┐
  └───┬────┘      │
      ↓           │
  ┌───────────┐   │
  │ CONDIÇÃO? │   │
  └─────┬─────┘   │
        │         │
    ┌───┴───┐     │
    │       │     │
   TRUE   FALSE   │
    │       │     │
    └───────┘     │
    (volta)      FIM
```

### Características

```
1. Executa ANTES de testar
2. Sempre executa PELO MENOS UMA VEZ
3. Continua enquanto condição for TRUE
4. Útil para menus que precisam executar uma vez
```

---

## 📊 Exemplo 2: do-while - Menu que Repete

```javascript
prontera,155,155,4	script	Menu Loop	4_M_04	{
	
	mes "[Vendedor]";
	mes "Bem-vindo!";
	next;
	
	// ══════════════════════════════════════════════════════
	// DO-WHILE LOOP
	// ══════════════════════════════════════════════════════
	
	do {
		mes "[Vendedor]";
		mes "O que deseja?";
		next;
		
		.@escolha = select("Red Potion:Blue Potion:Sair");
		
		switch (.@escolha) {
			case 1:
				mes "[Vendedor]";
				mes "Red Potion - 50z";
				
				if (Zeny >= 50) {
					Zeny -= 50;
					getitem 501, 1;
					mes "Comprado!";
				} else {
					mes "Zeny insuficiente!";
				}
				next;
				break;
			
			case 2:
				mes "[Vendedor]";
				mes "Blue Potion - 150z";
				
				if (Zeny >= 150) {
					Zeny -= 150;
					getitem 505, 1;
					mes "Comprado!";
				} else {
					mes "Zeny insuficiente!";
				}
				next;
				break;
			
			case 3:
				mes "[Vendedor]";
				mes "Volte sempre!";
				break;
		}
		
	} while (.@escolha != 3);  // Repete até escolher "Sair"
	
	close;
}
```

**Fluxo:**

```
1ª Vez: EXECUTA menu → escolhe opção → testa (!=3?)
2ª Vez: Se não foi "Sair", REPETE
3ª Vez: REPETE novamente
...
Última: Escolhe "Sair" → testa (==3) → FALSE → SAI
```

---

## 🎮 Exemplo 3: Coletar Múltiplos Itens

```javascript
//═══════════════════════════════════════════════════════════
// QUEST: COLETAR VÁRIOS ITENS
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Quest Coletora	4_F_SISTER	{
	
	mes "[Quest Giver]";
	mes "Preciso de vários itens!";
	mes "Aceita ajudar?";
	next;
	
	if (select("Sim:Não") == 2) {
		mes "[Quest Giver]";
		mes "Tudo bem...";
		close;
	}
	
	// ══════════════════════════════════════════════════════
	// LISTA DE ITENS NECESSÁRIOS
	// ══════════════════════════════════════════════════════
	
	setarray .@itens_id[0], 909, 914, 705, 507;  // IDs
	setarray .@itens_qtd[0], 10, 5, 3, 2;        // Quantidades
	
	mes "[Quest Giver]";
	mes "Preciso de:";
	
	.@i = 0;
	while (.@i < 4) {
		mes "• " + .@itens_qtd[.@i] + "x " + getitemname(.@itens_id[.@i]);
		.@i++;
	}
	next;
	
	// ══════════════════════════════════════════════════════
	// VERIFICAR SE TEM TODOS
	// ══════════════════════════════════════════════════════
	
	.@tem_todos = 1;
	.@i = 0;
	
	while (.@i < 4 && .@tem_todos == 1) {
		.@tem_atual = countitem(.@itens_id[.@i]);
		
		if (.@tem_atual < .@itens_qtd[.@i]) {
			.@tem_todos = 0;  // Falta algum item
		}
		
		.@i++;
	}
	
	// ══════════════════════════════════════════════════════
	// RESULTADO
	// ══════════════════════════════════════════════════════
	
	if (.@tem_todos == 1) {
		// ✅ TEM TUDO!
		emotion e_no1;
		
		mes "[Quest Giver]";
		mes "^00FF00VOCÊ TEM TUDO!^000000";
		next;
		
		// Remover itens
		.@i = 0;
		while (.@i < 4) {
			delitem .@itens_id[.@i], .@itens_qtd[.@i];
			.@i++;
		}
		
		// Recompensa
		Zeny += 50000;
		getexp 100000, 10000;
		
		mes "[Quest Giver]";
		mes "Obrigada!";
		mes "Recompensa:";
		mes "• 50,000 Zeny";
		mes "• 100,000 EXP";
	}
	else {
		// ❌ FALTA ALGO
		emotion e_dots;
		
		mes "[Quest Giver]";
		mes "Ainda faltam itens:";
		
		// Mostrar o que falta
		.@i = 0;
		while (.@i < 4) {
			.@tem = countitem(.@itens_id[.@i]);
			.@precisa = .@itens_qtd[.@i];
			
			if (.@tem < .@precisa) {
				mes "^FF0000✗ " + getitemname(.@itens_id[.@i]) + ": " + .@tem + "/" + .@precisa + "^000000";
			} else {
				mes "^00FF00✓ " + getitemname(.@itens_id[.@i]) + ": " + .@tem + "/" + .@precisa + "^000000";
			}
			
			.@i++;
		}
	}
	
	close;
}
```

---

## ⚠️ Loop Infinito - CUIDADO!

### Erro Comum: Esquecer de Incrementar

```javascript
// ❌ LOOP INFINITO! (Trava o servidor!)
.@i = 1;
while (.@i <= 5) {
    mes "Número: " + .@i;
    // ESQUECEU: .@i++;
    // .@i nunca muda, sempre ≤5!
}
```

### Como Evitar

```javascript
// ✅ CORRETO - Sempre incrementar/modificar
.@i = 1;
while (.@i <= 5) {
    mes "Número: " + .@i;
    .@i++;  // ← ESSENCIAL!
}
```

### Debug de Loop Infinito

```javascript
// Adicionar contador de segurança
.@i = 1;
.@safety = 0;

while (.@i <= 5 && .@safety < 1000) {
    mes "Número: " + .@i;
    .@i++;
    .@safety++;  // Previne loop infinito
}

if (.@safety >= 1000) {
    mes "ERRO: Loop infinito detectado!";
}
```

---

## 🎯 while vs do-while

### Quando Usar Cada Um?

```
USE WHILE:                    USE DO-WHILE:
├─ Pode não executar          ├─ Deve executar pelo menos 1x
├─ Testar antes               ├─ Executar antes
├─ Contadores                 ├─ Menus que repetem
├─ Validações                 ├─ Input com retry
└─ Processar arrays           └─ Confirmações
```

### Exemplo Comparativo

```javascript
// WHILE - Pode não executar
.@hp = 100;
while (.@hp < 50) {
    // Nunca executa se HP >= 50
    mes "HP baixo!";
}

// DO-WHILE - Sempre executa 1x
.@hp = 100;
do {
    // Executa 1x, mesmo se HP >= 50
    mes "Verificando HP...";
} while (.@hp < 50);
```

---

## 📊 Exemplo 4: Sistema de Apostas (while + validação)

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE APOSTAS
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Apostador	4_M_ORIENT01	{
	
	mes "[Apostador]";
	mes "Jogo de dados!";
	mes "Aposte um número (1-6)!";
	next;
	
	// ══════════════════════════════════════════════════════
	// INPUT COM VALIDAÇÃO (WHILE LOOP)
	// ══════════════════════════════════════════════════════
	
	.@aposta = 0;
	
	// Continua pedindo até dar valor válido
	while (.@aposta < 1 || .@aposta > 6) {
		mes "[Apostador]";
		mes "Digite um número de 1 a 6:";
		next;
		
		input .@aposta;
		
		if (.@aposta < 1 || .@aposta > 6) {
			emotion e_dots;
			mes "[Apostador]";
			mes "^FF0000INVÁLIDO!^000000";
			mes "Você digitou: " + .@aposta;
			mes "Precisa ser entre 1 e 6!";
			next;
		}
	}
	
	// ✅ Aposta válida recebida
	emotion e_ok;
	mes "[Apostador]";
	mes "Você apostou: ^FFD700" + .@aposta + "^000000";
	next;
	
	// ══════════════════════════════════════════════════════
	// JOGAR DADOS MÚLTIPLAS VEZES (WHILE LOOP)
	// ══════════════════════════════════════════════════════
	
	.@rodadas = 3;
	.@vitorias = 0;
	.@i = 1;
	
	while (.@i <= .@rodadas) {
		mes "[Apostador]";
		mes "^FFD700Rodada " + .@i + "/" + .@rodadas + "^000000";
		next;
		
		// Jogar dado
		.@resultado = rand(1, 6);
		
		specialeffect2 EF_COIN;
		
		mes "[Apostador]";
		mes "🎲 Resultado: ^FFD700" + .@resultado + "^000000";
		next;
		
		// Verificar vitória
		if (.@resultado == .@aposta) {
			emotion e_no1;
			mes "[Apostador]";
			mes "^00FF00ACERTOU!^000000";
			.@vitorias++;
		} else {
			emotion e_swt;
			mes "[Apostador]";
			mes "^FF0000ERROU!^000000";
			mes "Você apostou: " + .@aposta;
		}
		
		next;
		.@i++;
	}
	
	// ══════════════════════════════════════════════════════
	// RESULTADO FINAL
	// ══════════════════════════════════════════════════════
	
	mes "[Apostador]";
	mes "^00FF00═══ RESULTADO FINAL ═══^000000";
	mes " ";
	mes "Vitórias: ^FFD700" + .@vitorias + "/" + .@rodadas + "^000000";
	next;
	
	// Recompensa baseada em vitórias
	if (.@vitorias == 3) {
		mes "[Apostador]";
		mes "^FFD7003/3 VITÓRIAS!^000000";
		mes "Recompensa: 10,000z!";
		Zeny += 10000;
	}
	else if (.@vitorias >= 2) {
		mes "[Apostador]";
		mes "Bom! 5,000z!";
		Zeny += 5000;
	}
	else {
		mes "[Apostador]";
		mes "Não foi dessa vez!";
	}
	
	close;
}
```

---

## 🔄 Exemplo 5: Sistema de Craft com Tentativas

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE CRAFT COM MÚLTIPLAS TENTATIVAS
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Craftsman	4_M_BARBER	{
	
	mes "[Craftsman]";
	mes "Posso tentar craftar um item!";
	mes "Chance: 30% por tentativa";
	next;
	
	mes "[Craftsman]";
	mes "Quantas tentativas? (1-10)";
	next;
	
	input .@max_tries, 1, 10;
	
	if (Zeny < .@max_tries * 1000) {
		mes "[Craftsman]";
		mes "Cada tentativa custa 1,000z";
		mes "Total: " + (.@max_tries * 1000) + "z";
		mes "Você tem: " + Zeny + "z";
		close;
	}
	
	Zeny -= .@max_tries * 1000;
	
	// ══════════════════════════════════════════════════════
	// WHILE LOOP - TENTATIVAS ATÉ SUCESSO OU ACABAR
	// ══════════════════════════════════════════════════════
	
	.@tentativa = 1;
	.@sucesso = 0;
	
	mes "[Craftsman]";
	mes "Iniciando crafting...";
	next;
	
	while (.@tentativa <= .@max_tries && .@sucesso == 0) {
		mes "[Craftsman]";
		mes "^FFD700Tentativa " + .@tentativa + "/" + .@max_tries + "^000000";
		next;
		
		specialeffect2 EF_REPAIRWEAPON;
		
		// 30% de chance
		.@roll = rand(1, 100);
		
		if (.@roll <= 30) {
			// ✅ SUCESSO!
			.@sucesso = 1;
			
			emotion e_no1;
			specialeffect2 EF_ENHANCE;
			soundeffect "_re01.wav", 0;
			
			mes "[Craftsman]";
			mes "^00FF00SUCESSO!^000000";
			mes "Item craftado na tentativa " + .@tentativa + "!";
			next;
			
			getitem 501, 1;  // Item craftado
			
			// Reembolso das tentativas não usadas
			.@nao_usadas = .@max_tries - .@tentativa;
			if (.@nao_usadas > 0) {
				.@reembolso = .@nao_usadas * 1000;
				Zeny += .@reembolso;
				
				mes "[Craftsman]";
				mes "Reembolso: ^00FF00" + .@reembolso + "z^000000";
				mes "(" + .@nao_usadas + " tentativas não usadas)";
			}
		}
		else {
			// ❌ FALHOU
			emotion e_swt;
			
			mes "[Craftsman]";
			mes "^FF0000FALHOU!^000000";
			mes "Chance: " + .@roll + "% (precisava ≤30%)";
			next;
		}
		
		.@tentativa++;
	}
	
	// ══════════════════════════════════════════════════════
	// RESULTADO FINAL
	// ══════════════════════════════════════════════════════
	
	if (.@sucesso == 0) {
		emotion e_sob;
		
		mes "[Craftsman]";
		mes "^FF0000Todas as tentativas falharam!^000000";
		mes "Que azar...";
		next;
		
		mes "[Craftsman]";
		mes "Tente novamente mais tarde!";
	}
	
	close;
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **while loop** - Testa antes, pode não executar  
✅ **do-while loop** - Executa antes, sempre 1x  
✅ **Fluxo de execução** - Como loops funcionam  
✅ **Loop infinito** - Como evitar  
✅ **Validação com while** - Input correto  
✅ **Múltiplas tentativas** - Sistemas de craft  
✅ **Processar arrays** - Iterar elementos  
✅ **while vs do-while** - Quando usar cada  

### Checklist de Maestria

- [ ] Entende diferença while vs do-while?
- [ ] Lembra de incrementar contador?
- [ ] Evita loops infinitos?
- [ ] Sabe validar input com while?
- [ ] Consegue processar arrays?
- [ ] Usa contador de segurança?

### Template de while Loop

```javascript
// TEMPLATE BÁSICO
.@i = 0;
while (.@i < MAX) {
    // Código que repete
    .@i++;  // ← NÃO ESQUECER!
}

// COM SEGURANÇA
.@i = 0;
.@safety = 0;
while (.@i < MAX && .@safety < 1000) {
    // Código
    .@i++;
    .@safety++;
}
```

### Template de do-while Loop

```javascript
// TEMPLATE MENU
do {
    mes "Menu";
    .@escolha = select("Op1:Op2:Sair");
    
    // Processar escolha
    
} while (.@escolha != 3);  // Até escolher sair
```

### Padrões Comuns

```javascript
// 1. VALIDAR INPUT
.@val = -1;
while (.@val < 1 || .@val > 100) {
    input .@val;
    if (fora_do_range) mes "Inválido!";
}

// 2. PROCESSAR ARRAY
.@i = 0;
while (.@i < getarraysize(.@array)) {
    // Processar .@array[.@i]
    .@i++;
}

// 3. MÚLTIPLAS TENTATIVAS
.@tries = 0;
.@success = 0;
while (.@tries < MAX && .@success == 0) {
    if (tentativa_ok) .@success = 1;
    .@tries++;
}
```

---

**[→ Próxima Aula: for Loop](aula-07-for-loop.md)**

[← Aula Anterior](aula-05-logica-booleana.md) | [Voltar ao Módulo](README.md)
