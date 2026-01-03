# Aula 01: if/else Básico - Fundamentos de Condicionais

## 🎯 Objetivo da Aula

Dominar completamente a estrutura condicional `if/else`, entendendo como criar decisões no código, validar condições e controlar o fluxo de execução baseado em diferentes cenários.

**Duração estimada:** 1h 30min  
**Nível:** Fundamental  
**Pré-requisito:** Módulo 1 completo

---

## 📖 Por Que Condicionais São Fundamentais?

Condicionais são a **ALMA da programação**. Sem elas, seu código faria SEMPRE a mesma coisa, sem exceções!

### Analogia do Mundo Real

```
SEM IF/ELSE:                    COM IF/ELSE:
═══════════════                 ═══════════════

"Todo mundo entra"              "SE tem idade >= 18, entra"
                                "SENÃO, não entra"

"Todo mundo paga 100z"          "SE é VIP, paga 50z"
                                "SENÃO, paga 100z"

"Todo mundo ganha buff"         "SE level >= 50, buff forte"
                                "SENÃO, buff fraco"
```

**Condicionais** = Seu código **PENSA** e **DECIDE**!

---

## 💡 Anatomia do if/else

### Estrutura Básica

```javascript
if (CONDIÇÃO) {
	// CÓDIGO se condição for VERDADEIRA
}
```

### Visualização

```
     ┌──────────┐
     │ CONDIÇÃO │
     └────┬─────┘
          │
    ┌─────┴─────┐
    │           │
 VERDADE     FALSO
    │           │
    ▼           ▼
 EXECUTA     PULA
```

### Com else

```javascript
if (CONDIÇÃO) {
	// Se VERDADEIRO
} else {
	// Se FALSO
}
```

### Visualização Completa

```
       ┌──────────┐
       │ CONDIÇÃO │
       └────┬─────┘
            │
      ┌─────┴─────┐
      │           │
   VERDADE      FALSO
      │           │
      ▼           ▼
 ┌─────────┐ ┌─────────┐
 │ Bloco A │ │ Bloco B │
 └─────────┘ └─────────┘
      │           │
      └─────┬─────┘
            ▼
       CONTINUA
```

---

## 🔍 Operadores de Comparação

### Operadores Básicos

```javascript
==   // Igual a
!=   // Diferente de
>    // Maior que
<    // Menor que
>=   // Maior ou igual
<=   // Menor ou igual
```

### Tabela de Exemplos

```
OPERADOR    EXEMPLO           RESULTADO
════════    ═════════         ═════════
==          5 == 5            true
==          5 == 6            false
!=          5 != 6            true
>           10 > 5            true
<           5 < 10            true
>=          5 >= 5            true
<=          5 <= 4            false
```

---

## 📊 Exemplos Progressivos

### Exemplo 1: if Simples

```javascript
prontera,150,150,4	script	Porteiro	4_M_JOB_KNIGHT1	{
	
	mes "[Porteiro]";
	mes "Idade?";
	next;
	
	input .@idade;
	
	// ══════ IF SIMPLES ══════
	if (.@idade >= 18) {
		mes "[Porteiro]";
		mes "Pode entrar!";
	}
	
	close;
}
```

**Análise:**
- Se idade >= 18: mostra "Pode entrar"
- Se idade < 18: NÃO mostra nada, apenas fecha

### Exemplo 2: if/else Completo

```javascript
prontera,150,150,4	script	Porteiro	4_M_JOB_KNIGHT1	{
	
	mes "[Porteiro]";
	mes "Idade?";
	next;
	
	input .@idade;
	
	// ══════ IF/ELSE ══════
	if (.@idade >= 18) {
		// BLOCO VERDADEIRO
		emotion e_ok;
		mes "[Porteiro]";
		mes "Pode entrar!";
	}
	else {
		// BLOCO FALSO
		emotion e_sry;
		mes "[Porteiro]";
		mes "Muito jovem, desculpe.";
	}
	
	close;
}
```

**Análise:**
- Se idade >= 18: emotion OK + "Pode entrar"
- Se idade < 18: emotion SRY + "Muito jovem"
- SEMPRE executa UM dos blocos

### Exemplo 3: if/else if/else (Múltiplas Condições)

```javascript
prontera,150,150,4	script	Classificador	4_M_SAGE_C	{
	
	mes "[Classificador]";
	mes "Seu level é " + BaseLevel;
	next;
	
	mes "[Classificador]";
	
	// ══════ MÚLTIPLAS CONDIÇÕES ══════
	if (BaseLevel < 20) {
		mes "Você é um ^00FF00NOVATO^000000!";
	}
	else if (BaseLevel < 50) {
		mes "Você é ^0000FFINTERMEDIÁRIO^000000!";
	}
	else if (BaseLevel < 99) {
		mes "Você é ^FFD700AVANÇADO^000000!";
	}
	else {
		mes "Você é um ^FF0000MESTRE^000000!";
	}
	
	close;
}
```

**Fluxo de Execução:**

```
BaseLevel = 15:
├─ if (15 < 20)    → VERDADE! → "NOVATO"
└─ [Para aqui, não testa o resto]

BaseLevel = 35:
├─ if (35 < 20)    → FALSO
├─ else if (35 < 50) → VERDADE! → "INTERMEDIÁRIO"
└─ [Para aqui]

BaseLevel = 99:
├─ if (99 < 20)    → FALSO
├─ else if (99 < 50) → FALSO
├─ else if (99 < 99) → FALSO
└─ else             → "MESTRE"
```

---

## 🎮 Exemplo Completo: Sistema de Acesso

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE ACESSO COM MÚLTIPLAS VALIDAÇÕES
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Guarda VIP	4_M_JOB_KNIGHT1	{
	
	mes "[Guarda VIP]";
	mes "Alto lá!";
	mes "Esta é a área VIP!";
	next;
	
	// ══════════════════════════════════════════════════════
	// VALIDAÇÃO 1: LEVEL MÍNIMO
	// ══════════════════════════════════════════════════════
	
	mes "[Guarda VIP]";
	mes "Verificando level...";
	next;
	
	if (BaseLevel < 50) {
		// LEVEL BAIXO - ACESSO NEGADO
		emotion e_an;
		
		mes "[Guarda VIP]";
		mes "^FF0000ACESSO NEGADO!^000000";
		mes " ";
		mes "Level mínimo: ^FFD70050^000000";
		mes "Seu level: ^FF0000" + BaseLevel + "^000000";
		next;
		
		mes "[Guarda VIP]";
		mes "Volte quando for mais forte!";
		close;
	}
	
	// Se chegou aqui, level >= 50
	emotion e_ok;
	
	mes "[Guarda VIP]";
	mes "✓ Level OK (" + BaseLevel + ")";
	next;
	
	// ══════════════════════════════════════════════════════
	// VALIDAÇÃO 2: TEM TICKET?
	// ══════════════════════════════════════════════════════
	
	mes "[Guarda VIP]";
	mes "Verificando ticket VIP...";
	next;
	
	if (countitem(7227) < 1) {
		// NÃO TEM TICKET
		emotion e_dots;
		
		mes "[Guarda VIP]";
		mes "Você não tem um ^FFD700Ticket VIP^000000!";
		next;
		
		mes "[Guarda VIP]";
		mes "Posso vender um por ^FFD70010,000 Zeny^000000.";
		mes "Quer comprar?";
		next;
		
		if (select("Sim:Não") == 2) {
			mes "[Guarda VIP]";
			mes "Então não pode entrar!";
			close;
		}
		
		// Quer comprar
		if (Zeny < 10000) {
			emotion e_cash;
			
			mes "[Guarda VIP]";
			mes "Você não tem dinheiro!";
			mes " ";
			mes "Necessário: ^FFD70010,000z^000000";
			mes "Você tem: ^FF0000" + Zeny + "z^000000";
			close;
		}
		
		// TEM DINHEIRO!
		Zeny -= 10000;
		getitem 7227, 1;
		
		emotion e_thx;
		
		mes "[Guarda VIP]";
		mes "Ticket VIP adquirido!";
		next;
	}
	
	// Se chegou aqui, tem ticket
	emotion e_ok;
	
	mes "[Guarda VIP]";
	mes "✓ Ticket VIP confirmado!";
	next;
	
	// ══════════════════════════════════════════════════════
	// VALIDAÇÃO 3: COOLDOWN (JÁ ENTROU HOJE?)
	// ══════════════════════════════════════════════════════
	
	.@today = gettime(5);  // Dia do mês
	
	if (#vip_last_day == .@today) {
		// JÁ ENTROU HOJE
		emotion e_sry;
		
		mes "[Guarda VIP]";
		mes "Você já entrou hoje!";
		mes "Apenas ^FFD7001 entrada por dia^000000!";
		next;
		
		mes "[Guarda VIP]";
		mes "Volte amanhã!";
		close;
	}
	
	// Primeira vez hoje
	emotion e_ok;
	
	mes "[Guarda VIP]";
	mes "✓ Primeira entrada de hoje!";
	next;
	
	// ══════════════════════════════════════════════════════
	// TODAS AS VALIDAÇÕES PASSARAM!
	// ══════════════════════════════════════════════════════
	
	emotion e_no1;
	specialeffect2 EF_ANGEL;
	
	mes "[Guarda VIP]";
	mes "^00FF00ACESSO LIBERADO!^000000";
	mes " ";
	mes "✓ Level: " + BaseLevel;
	mes "✓ Ticket: OK";
	mes "✓ Cooldown: OK";
	next;
	
	// Consumir ticket
	delitem 7227, 1;
	
	// Marcar entrada de hoje
	#vip_last_day = .@today;
	
	mes "[Guarda VIP]";
	mes "Bem-vindo à área VIP!";
	mes "*abre o portão*";
	next;
	
	// TELEPORTAR
	warp "prt_are01", 100, 100;
	end;
}
```

### Análise do Fluxo

```
FLUXO DE VALIDAÇÕES:

1. Level < 50?
   ├─ SIM → NEGADO (fecha)
   └─ NÃO → Continua ↓

2. Tem Ticket?
   ├─ NÃO → Quer comprar?
   │        ├─ NÃO → NEGADO (fecha)
   │        └─ SIM → Tem Zeny?
   │                 ├─ NÃO → NEGADO (fecha)
   │                 └─ SIM → Compra ticket → Continua ↓
   └─ SIM → Continua ↓

3. Já entrou hoje?
   ├─ SIM → NEGADO (fecha)
   └─ NÃO → Continua ↓

4. ACESSO LIBERADO!
   └─ Teleporta para área VIP
```

---

## 🧪 Casos de Uso Comuns

### 1. Validação de Level

```javascript
if (BaseLevel < 10) {
	mes "Muito fraco!";
	close;
}
```

### 2. Verificar Item

```javascript
if (countitem(501) < 10) {
	mes "Precisa de 10 Red Potions!";
	close;
}
```

### 3. Verificar Zeny

```javascript
if (Zeny < 1000) {
	mes "Zeny insuficiente!";
	close;
}
```

### 4. Verificar Classe

```javascript
if (Class != Job_Swordman) {
	mes "Apenas Swordman!";
	close;
}
```

### 5. Verificar Party

```javascript
if (getcharid(1) == 0) {
	mes "Você precisa estar em party!";
	close;
}
```

### 6. Verificar Guild

```javascript
if (getcharid(2) == 0) {
	mes "Você precisa estar em guild!";
	close;
}
```

### 7. Horário

```javascript
.@hour = gettime(3);

if (.@hour >= 20 || .@hour < 6) {
	mes "Fechado! (20h - 6h)";
	close;
}
```

### 8. Peso

```javascript
if (Weight >= MaxWeight * 90 / 100) {
	mes "Inventário quase cheio!";
	close;
}
```

---

## ⚠️ Erros Comuns

### Erro 1: Usar = ao invés de ==

```javascript
// ❌ ERRADO
if (BaseLevel = 50) {  // Isso ATRIBUI 50!
	mes "Level 50!";
}

// ✅ CORRETO
if (BaseLevel == 50) {  // Isso COMPARA
	mes "Level 50!";
}
```

### Erro 2: Esquecer Chaves

```javascript
// ❌ PERIGOSO (funciona mas confuso)
if (BaseLevel < 50)
	mes "Linha 1";
	mes "Linha 2";  // Sempre executa!

// ✅ CORRETO
if (BaseLevel < 50) {
	mes "Linha 1";
	mes "Linha 2";
}
```

### Erro 3: Lógica Invertida

```javascript
// ❌ CONFUSO
if (BaseLevel < 50) {
	// Nada aqui
}
else {
	mes "Level alto!";
}

// ✅ MAIS CLARO
if (BaseLevel >= 50) {
	mes "Level alto!";
}
```

### Erro 4: Não Usar else Quando Necessário

```javascript
// ❌ RUIM (testa duas vezes)
if (BaseLevel >= 50) {
	mes "Alto!";
}
if (BaseLevel < 50) {
	mes "Baixo!";
}

// ✅ BOM (testa uma vez)
if (BaseLevel >= 50) {
	mes "Alto!";
}
else {
	mes "Baixo!";
}
```

---

## 🎯 Exercícios Práticos

### Exercício 1: Porteiro Simples

Crie um NPC que:
- Pergunta a idade
- Se >= 18: permite entrada
- Se < 18: nega entrada

### Exercício 2: Loja com Desconto

Crie um NPC que:
- Vende Red Potion
- Preço normal: 100z
- Se level >= 50: desconto para 80z

### Exercício 3: Validador de Quest

Crie um NPC que:
- Verifica se player tem:
  - Level >= 30
  - 10x Jellopy (909)
  - 5,000 Zeny
- Se SIM: dá recompensa
- Se NÃO: diz o que falta

### Exercício 4: Classificador de Força

Crie um NPC que classifica o player:
- STR < 30: "Fraco"
- STR 30-59: "Médio"
- STR 60-89: "Forte"
- STR >= 90: "Muito Forte"

---

## 📚 Resumo

Você aprendeu:

✅ **Sintaxe do if/else** - Estrutura completa  
✅ **Operadores de comparação** - ==, !=, >, <, >=, <=  
✅ **if simples** - Uma condição  
✅ **if/else** - Duas possibilidades  
✅ **if/else if/else** - Múltiplas condições  
✅ **Validações encadeadas** - Múltiplas checagens  
✅ **Casos de uso comuns** - Level, item, zeny, etc  
✅ **Erros comuns** - O que evitar  
✅ **Fluxo de execução** - Como o código decide  

### Checklist de Maestria

- [ ] Entende a diferença entre = e ==?
- [ ] Sabe quando usar else?
- [ ] Consegue criar validações múltiplas?
- [ ] Entende o fluxo de if/else if/else?
- [ ] Evita os erros comuns?

---

**[→ Próxima Aula: if/else Aninhado](aula-02-if-else-aninhado.md)**

[← Aula Anterior: Módulo 2](../modulo-02-dialogos/README.md) | [Voltar ao Módulo](README.md)
