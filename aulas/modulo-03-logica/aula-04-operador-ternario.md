# Aula 04: Operador Ternário - Condicionais Compactos

## 🎯 Objetivo da Aula

Dominar o operador ternário para criar condicionais compactos e elegantes em situações simples, entendendo quando usar essa técnica ao invés de if/else completo, e como combinar múltiplos ternários de forma legível.

**Duração estimada:** 1h  
**Nível:** Intermediário  
**Pré-requisito:** Aulas 01-03

---

## 📖 O Que É o Operador Ternário?

O operador ternário é uma forma **COMPACTA** de escrever if/else quando você quer apenas **ATRIBUIR UM VALOR** baseado em uma condição.

### Analogia do Mundo Real

```
PERGUNTA SIMPLES:

"Você tem 18 anos ou mais?"
├─ SIM → "Adulto"
└─ NÃO → "Menor"

vs.

CÓDIGO NORMAL:
if (idade >= 18) {
    .@status$ = "Adulto";
} else {
    .@status$ = "Menor";
}

CÓDIGO TERNÁRIO:
.@status$ = (idade >= 18) ? "Adulto" : "Menor";
```

**Uma linha vs cinco linhas!**

---

## 💡 Sintaxe do Ternário

### Estrutura Básica

```javascript
VARIÁVEL = (CONDIÇÃO) ? VALOR_SE_VERDADE : VALOR_SE_FALSO;
```

### Componentes

```
(condição)           → Teste booleano
?                    → "então" (if)
valor_verdadeiro     → Retorna se verdade
:                    → "senão" (else)
valor_falso          → Retorna se falso
```

### Visualização

```
         ┌──────────┐
         │ CONDIÇÃO │
         └────┬─────┘
              │
      ┌───────┴───────┐
      │               │
   VERDADE          FALSO
      │               │
      ▼               ▼
  Valor A         Valor B
      │               │
      └───────┬───────┘
              ▼
          RESULTADO
```

---

## 📊 Comparação: if/else vs Ternário

### Exemplo 1: Atribuição Simples

```javascript
// ❌ COM IF/ELSE (Verboso)
if (BaseLevel >= 50) {
    .@categoria$ = "Alto";
} else {
    .@categoria$ = "Baixo";
}

// ✅ COM TERNÁRIO (Compacto)
.@categoria$ = (BaseLevel >= 50) ? "Alto" : "Baixo";
```

### Exemplo 2: Preço com Desconto

```javascript
// ❌ COM IF/ELSE
if (#vip == 1) {
    .@preco = 80;
} else {
    .@preco = 100;
}

// ✅ COM TERNÁRIO
.@preco = (#vip == 1) ? 80 : 100;
```

### Exemplo 3: Mensagem Personalizada

```javascript
// ❌ COM IF/ELSE
if (Sex == 1) {
    .@pronome$ = "Bem-vindo";
} else {
    .@pronome$ = "Bem-vinda";
}

// ✅ COM TERNÁRIO
.@pronome$ = (Sex == 1) ? "Bem-vindo" : "Bem-vinda";
```

---

## 🎮 Exemplos Práticos

### Exemplo 1: Loja com Desconto VIP

```javascript
prontera,150,150,4	script	Loja VIP	4_M_04	{
	
	mes "[Lojista]";
	mes "Bem-vindo!";
	next;
	
	// ══════════════════════════════════════════════════════
	// PREÇO BASEADO EM VIP (TERNÁRIO)
	// ══════════════════════════════════════════════════════
	
	// Preço: VIP paga 80z, normal paga 100z
	.@preco = (#vip == 1) ? 80 : 100;
	
	// Mensagem: diferente para VIP
	.@msg$ = (#vip == 1) ? "^00FF00(Desconto VIP!)^000000" : "";
	
	mes "[Lojista]";
	mes "Red Potion: ^FFD700" + .@preco + "z^000000 " + .@msg$;
	next;
	
	if (select("Comprar:Sair") == 2) {
		mes "[Lojista]";
		mes "Volte sempre!";
		close;
	}
	
	// Verificar Zeny
	if (Zeny < .@preco) {
		mes "[Lojista]";
		mes "Zeny insuficiente!";
		close;
	}
	
	// Comprar
	Zeny -= .@preco;
	getitem 501, 1;
	
	mes "[Lojista]";
	mes "Obrigado!";
	
	// Economia mostrada (ternário)
	.@economia = (#vip == 1) ? 20 : 0;
	
	if (.@economia > 0) {
		mes "^00FF00Você economizou " + .@economia + "z!^000000";
	}
	
	close;
}
```

### Exemplo 2: Guarda que Trata Diferente

```javascript
prontera,155,155,4	script	Guarda Educado	4_M_JOB_KNIGHT1	{
	
	// ══════════════════════════════════════════════════════
	// SAUDAÇÃO BASEADA EM SEXO (TERNÁRIO)
	// ══════════════════════════════════════════════════════
	
	.@saudacao$ = (Sex == 1) ? "Bem-vindo" : "Bem-vinda";
	.@tratamento$ = (Sex == 1) ? "senhor" : "senhora";
	
	mes "[Guarda]";
	mes .@saudacao$ + " a Prontera!";
	next;
	
	// ══════════════════════════════════════════════════════
	// TRATAMENTO BASEADO EM LEVEL (TERNÁRIO)
	// ══════════════════════════════════════════════════════
	
	.@titulo$ = (BaseLevel >= 70) ? "veterano" : "aventureiro";
	
	mes "[Guarda]";
	mes "Como posso ajudá-lo, " + .@titulo$ + "?";
	next;
	
	// ══════════════════════════════════════════════════════
	// ACESSO BASEADO EM LEVEL (TERNÁRIO)
	// ══════════════════════════════════════════════════════
	
	.@pode_entrar = (BaseLevel >= 50) ? 1 : 0;
	
	if (.@pode_entrar == 1) {
		emotion e_ok;
		mes "[Guarda]";
		mes "Pode passar, " + .@tratamento$ + "!";
		warp "prt_are01", 100, 100;
		end;
	}
	else {
		emotion e_sry;
		mes "[Guarda]";
		mes "Desculpe, " + .@tratamento$ + ".";
		mes "Level mínimo: 50";
		mes "Seu level: " + BaseLevel;
	}
	
	close;
}
```

### Exemplo 3: Sistema de Classificação

```javascript
prontera,160,160,4	script	Classificador	4_M_SAGE_C	{
	
	mes "[Classificador]";
	mes "Vou avaliar seu personagem!";
	next;
	
	// ══════════════════════════════════════════════════════
	// MÚLTIPLOS TERNÁRIOS
	// ══════════════════════════════════════════════════════
	
	// Level
	.@level_cat$ = (BaseLevel >= 99) ? "MAX" : 
	               (BaseLevel >= 70) ? "Alto" : 
	               (BaseLevel >= 40) ? "Médio" : "Baixo";
	
	// STR
	.@str_cat$ = (Str >= 80) ? "Forte" : "Normal";
	
	// INT
	.@int_cat$ = (Int >= 80) ? "Inteligente" : "Normal";
	
	// DEX
	.@dex_cat$ = (Dex >= 80) ? "Ágil" : "Normal";
	
	// Zeny
	.@zeny_cat$ = (Zeny >= 1000000) ? "Rico" : 
	              (Zeny >= 100000) ? "Estável" : "Pobre";
	
	mes "[Classificador]";
	mes "^00FF00═══ AVALIAÇÃO ═══^000000";
	mes " ";
	mes "Level: ^FFD700" + .@level_cat$ + "^000000 (" + BaseLevel + ")";
	mes "Força: ^FFD700" + .@str_cat$ + "^000000 (STR " + Str + ")";
	mes "Intel: ^FFD700" + .@int_cat$ + "^000000 (INT " + Int + ")";
	mes "Dex: ^FFD700" + .@dex_cat$ + "^000000 (DEX " + Dex + ")";
	mes "Status: ^FFD700" + .@zeny_cat$ + "^000000 (" + Zeny + "z)";
	next;
	
	// Classificação geral (ternário aninhado)
	.@pontos = 0;
	.@pontos += (BaseLevel >= 70) ? 1 : 0;
	.@pontos += (Str >= 80) ? 1 : 0;
	.@pontos += (Int >= 80) ? 1 : 0;
	.@pontos += (Dex >= 80) ? 1 : 0;
	.@pontos += (Zeny >= 100000) ? 1 : 0;
	
	.@classe$ = (.@pontos >= 4) ? "^FFD700ELITE^000000" :
	            (.@pontos >= 3) ? "^00FF00AVANÇADO^000000" :
	            (.@pontos >= 2) ? "^0000FFINTERMEDIÁRIO^000000" : "^777777INICIANTE^000000";
	
	mes "[Classificador]";
	mes "Classificação geral: " + .@classe$;
	mes "Pontuação: " + .@pontos + "/5";
	
	close;
}
```

---

## 🔀 Ternários Aninhados

### Simples (Recomendado)

```javascript
// 3 níveis - OK
.@msg$ = (val >= 100) ? "Alto" :
         (val >= 50)  ? "Médio" : "Baixo";
```

### Complexo (Evitar!)

```javascript
// ❌ MUITO ANINHADO - Difícil de ler
.@msg$ = (a > 5) ? ((b > 3) ? "A" : "B") : ((c > 2) ? "C" : "D");

// ✅ MELHOR - Usar if/else
if (a > 5) {
    .@msg$ = (b > 3) ? "A" : "B";
} else {
    .@msg$ = (c > 2) ? "C" : "D";
}
```

### Regra de Ouro

```
TERNÁRIO:                      IF/ELSE:
├─ Atribuição simples          ├─ Múltiplas ações
├─ Uma linha                   ├─ Lógica complexa
├─ Fácil de ler                ├─ Debugging necessário
└─ Máximo 2-3 níveis           └─ Mais de 3 níveis
```

---

## 🎯 Casos de Uso Comuns

### 1. Preço com Desconto

```javascript
.@preco = (vip) ? 80 : 100;
```

### 2. Pronome de Gênero

```javascript
.@pronome$ = (Sex == 1) ? "ele" : "ela";
```

### 3. Cor Baseada em Condição

```javascript
.@cor$ = (hp > 50) ? "^00FF00" : "^FF0000";
```

### 4. Acesso Permitido/Negado

```javascript
.@acesso = (level >= 50) ? 1 : 0;
```

### 5. Quantidade com Bônus

```javascript
.@qtd = (evento_ativo) ? 2 : 1;
getitem 501, .@qtd;
```

### 6. Texto de Status

```javascript
.@status$ = (online) ? "Online" : "Offline";
```

### 7. Icon/Emoji

```javascript
.@icon$ = (completo) ? "✓" : "✗";
```

### 8. Valor Mínimo/Máximo

```javascript
.@val = (input > 100) ? 100 : input;  // Cap em 100
.@val = (input < 1) ? 1 : input;      // Mínimo 1
```

---

## ⚠️ Erros Comuns

### Erro 1: Esquecer Parênteses

```javascript
// ❌ ERRO - Precedência incorreta
.@msg$ = BaseLevel >= 50 ? "Alto" : "Baixo";

// ✅ CORRETO - Com parênteses
.@msg$ = (BaseLevel >= 50) ? "Alto" : "Baixo";
```

### Erro 2: Múltiplas Ações

```javascript
// ❌ ERRO - Ternário não suporta múltiplas ações
.@val = (cond) ? (a = 1; b = 2) : (a = 3; b = 4);

// ✅ CORRETO - Use if/else
if (cond) {
    a = 1;
    b = 2;
} else {
    a = 3;
    b = 4;
}
```

### Erro 3: Ternário Muito Aninhado

```javascript
// ❌ DIFÍCIL DE LER
.@x = (a) ? (b ? (c ? 1 : 2) : 3) : 4;

// ✅ MAIS CLARO
if (a) {
    if (b) {
        .@x = (c) ? 1 : 2;
    } else {
        .@x = 3;
    }
} else {
    .@x = 4;
}
```

### Erro 4: Tipos Incompatíveis

```javascript
// ⚠️ CUIDADO - Misturar tipos
.@val = (cond) ? "texto" : 123;  // String ou Int?

// ✅ MELHOR - Mesmo tipo
.@val = (cond) ? 1 : 0;  // Ambos Int
```

---

## 📊 Exemplo Completo: Sistema de Buff Dinâmico

```javascript
//═══════════════════════════════════════════════════════════
// BUFFER COM PREÇOS E BUFFS DINÂMICOS (TERNÁRIOS)
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Buffer Dinâmico	4_F_SISTER	{
	
	mes "[Buffer]";
	mes "Buffs disponíveis!";
	next;
	
	// ══════════════════════════════════════════════════════
	// PREÇOS DINÂMICOS (TERNÁRIOS)
	// ══════════════════════════════════════════════════════
	
	// VIP paga 50%, Level 70+ paga 70%, outros 100%
	.@desconto = (#vip == 1) ? 50 : 
	             (BaseLevel >= 70) ? 70 : 100;
	
	.@preco_blessing = 1000 * .@desconto / 100;
	.@preco_agi = 1500 * .@desconto / 100;
	.@preco_combo = 2000 * .@desconto / 100;
	
	mes "[Buffer]";
	mes "^00FF00Seus preços:^000000";
	mes "Blessing: ^FFD700" + .@preco_blessing + "z^000000";
	mes "Increase AGI: ^FFD700" + .@preco_agi + "z^000000";
	mes "Combo: ^FFD700" + .@preco_combo + "z^000000";
	next;
	
	// Mostrar desconto
	if (.@desconto < 100) {
		mes "[Buffer]";
		mes "^00FF00Desconto: " + (100 - .@desconto) + "%^000000";
		next;
	}
	
	// ══════════════════════════════════════════════════════
	// MENU
	// ══════════════════════════════════════════════════════
	
	.@escolha = select(
		"Blessing (" + .@preco_blessing + "z):" +
		"Increase AGI (" + .@preco_agi + "z):" +
		"Combo (" + .@preco_combo + "z):" +
		"Sair"
	);
	
	// ══════════════════════════════════════════════════════
	// PROCESSAR ESCOLHA (TERNÁRIOS)
	// ══════════════════════════════════════════════════════
	
	switch (.@escolha) {
		case 1:  // Blessing
			.@preco_atual = .@preco_blessing;
			.@buff_id = SC_BLESSING;
			.@buff_nome$ = "Blessing";
			.@buff_level = (BaseLevel >= 70) ? 10 : 5;
			break;
		
		case 2:  // Increase AGI
			.@preco_atual = .@preco_agi;
			.@buff_id = SC_INC_AGI;
			.@buff_nome$ = "Increase AGI";
			.@buff_level = (BaseLevel >= 70) ? 10 : 5;
			break;
		
		case 3:  // Combo
			.@preco_atual = .@preco_combo;
			.@buff_id = -1;  // Especial
			.@buff_nome$ = "Combo (Blessing + AGI)";
			break;
		
		case 4:  // Sair
			mes "[Buffer]";
			mes "Volte sempre!";
			close;
	}
	
	// ══════════════════════════════════════════════════════
	// VERIFICAR ZENY
	// ══════════════════════════════════════════════════════
	
	if (Zeny < .@preco_atual) {
		emotion e_cash;
		mes "[Buffer]";
		mes "Zeny insuficiente!";
		mes "Necessário: ^FFD700" + .@preco_atual + "z^000000";
		mes "Você tem: ^FF0000" + Zeny + "z^000000";
		close;
	}
	
	// ══════════════════════════════════════════════════════
	// APLICAR BUFF
	// ══════════════════════════════════════════════════════
	
	Zeny -= .@preco_atual;
	
	// Duração: VIP = 30min, Level 70+ = 20min, outros = 10min
	.@duracao = (#vip == 1) ? 1800000 :
	            (BaseLevel >= 70) ? 1200000 : 600000;
	
	if (.@buff_id == -1) {
		// Combo
		sc_start SC_BLESSING, .@duracao, 10;
		sc_start SC_INC_AGI, .@duracao, 10;
	} else {
		// Buff único
		sc_start .@buff_id, .@duracao, .@buff_level;
	}
	
	emotion e_no1;
	specialeffect2 EF_BLESSING;
	
	mes "[Buffer]";
	mes "^00FF00" + .@buff_nome$ + " aplicado!^000000";
	next;
	
	// Informações (ternários)
	.@dur_min = .@duracao / 60000;
	.@dur_text$ = (.@dur_min >= 60) ? (.@dur_min/60) + " horas" : .@dur_min + " minutos";
	
	mes "[Buffer]";
	mes "Level: ^FFD700" + .@buff_level + "^000000";
	mes "Duração: ^FFD700" + .@dur_text$ + "^000000";
	
	close;
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **Sintaxe do ternário** - (cond) ? val1 : val2  
✅ **Quando usar** - Atribuições simples  
✅ **Quando NÃO usar** - Múltiplas ações  
✅ **Ternários aninhados** - Até 2-3 níveis  
✅ **Casos de uso** - Preço, pronome, status  
✅ **Erros comuns** - O que evitar  
✅ **Exemplos práticos** - Loja, guarda, buffer  

### Checklist de Maestria

- [ ] Entende a sintaxe (condição) ? true : false?
- [ ] Sabe quando usar ternário vs if/else?
- [ ] Consegue aninhar 2-3 níveis?
- [ ] Evita ternários complexos demais?
- [ ] Usa para atribuições simples?

### Guia Rápido: Usar ou Não Usar?

```
✅ USE TERNÁRIO:
- Atribuir um valor baseado em condição
- Uma linha, fácil de ler
- Condição simples
- Valores do mesmo tipo

❌ USE IF/ELSE:
- Múltiplas ações por branch
- Lógica complexa
- Mais de 3 níveis
- Debugging necessário
```

### Bônus: Macetes com Ternário

```javascript
// Cap valor em máximo
.@val = (.@val > 100) ? 100 : .@val;

// Valor padrão se zero
.@val = (.@val == 0) ? 10 : .@val;

// Toggle booleano
.@flag = (.@flag == 1) ? 0 : 1;

// Cor por HP%
.@cor$ = (Hp*100/MaxHp > 50) ? "^00FF00" : "^FF0000";

// Plural/Singular
.@texto$ = (.@qtd == 1) ? "item" : "itens";
```

---

**[→ Próxima Aula: Lógica Booleana (AND, OR, NOT)](aula-05-logica-booleana.md)**

[← Aula Anterior](aula-03-switch-case.md) | [Voltar ao Módulo](README.md)
