# Aula 02: Parâmetros e Retorno Avançados - Comunicação Entre Funções

## 🎯 Objetivo da Aula

Dominar técnicas avançadas de passagem de parâmetros, múltiplos retornos, parâmetros opcionais com defaults, validação de argumentos, e padrões de comunicação robusta entre funções para criar APIs internas consistentes.

**Duração estimada:** 2h  
**Nível:** Intermediário/Avançado  
**Pré-requisito:** Aula 01

---

## 📖 getarg() - O Coração das Funções

**getarg()** é a função que permite receber parâmetros!

### Analogia do Mundo Real

```
FUNÇÃO = MÁQUINA DE CAFÉ:

Sem parâmetros:           Com parâmetros:
═══════════════           ═══════════════

[CAFÉ] → ☕               [CAFÉ + açúcar + leite] → ☕
Sempre igual              Personalizado!

getarg(0) = açúcar (colheres)
getarg(1) = leite (ml)
getarg(2) = temperatura (°C)
```

---

## 💡 Sintaxe Completa de getarg()

```javascript
getarg(índice)              // Obter argumento (obrigatório)
getarg(índice, default)     // Obter argumento com valor padrão
```

### Índices de Argumentos

```
callfunc("Funcao", 10, 20, 30, 40);
                   ↓   ↓   ↓   ↓
               arg0 arg1 arg2 arg3

Dentro da função:
getarg(0) → 10
getarg(1) → 20
getarg(2) → 30
getarg(3) → 40
```

---

## 📊 Exemplo 1: Parâmetros Básicos e Opcionais

```javascript
//═══════════════════════════════════════════════════════════
// FUNÇÃO: CALCULAR DANO
//═══════════════════════════════════════════════════════════

function	script	CalcularDano	{
	// ══════════════════════════════════════════════════════
	// PARÂMETROS OBRIGATÓRIOS
	// ══════════════════════════════════════════════════════
	
	.@atk_base = getarg(0);      // ATK do atacante
	.@def_alvo = getarg(1);      // DEF do alvo
	
	// ══════════════════════════════════════════════════════
	// PARÂMETROS OPCIONAIS (com default)
	// ══════════════════════════════════════════════════════
	
	.@multiplicador = getarg(2, 100);  // Default: 100%
	.@bonus_elemento = getarg(3, 0);   // Default: 0
	.@bonus_raca = getarg(4, 0);       // Default: 0
	.@critical = getarg(5, 0);         // Default: não crítico
	
	// ══════════════════════════════════════════════════════
	// CÁLCULO
	// ══════════════════════════════════════════════════════
	
	// Dano base
	.@dano = .@atk_base - (.@def_alvo / 2);
	
	if (.@dano < 1) .@dano = 1;  // Dano mínimo
	
	// Aplicar multiplicador (%)
	.@dano = (.@dano * .@multiplicador) / 100;
	
	// Bônus de elemento
	.@dano += .@bonus_elemento;
	
	// Bônus de raça
	.@dano += .@bonus_raca;
	
	// Crítico (dobra dano)
	if (.@critical) {
		.@dano *= 2;
	}
	
	// ══════════════════════════════════════════════════════
	// RETORNAR DANO FINAL
	// ══════════════════════════════════════════════════════
	
	return .@dano;
}

//═══════════════════════════════════════════════════════════
// USO DA FUNÇÃO
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Teste Dano	4_M_SAGE_C	{
	
	mes "[Teste Dano]";
	mes "Simulação de dano!";
	next;
	
	.@atk = 150;
	.@def = 50;
	
	// ══════════════════════════════════════════════════════
	// CHAMADAS COM DIFERENTES PARÂMETROS
	// ══════════════════════════════════════════════════════
	
	// Apenas obrigatórios
	.@dano1 = callfunc("CalcularDano", .@atk, .@def);
	
	mes "[Teste Dano]";
	mes "Dano básico: ^00FF00" + .@dano1 + "^000000";
	next;
	
	// Com multiplicador 150%
	.@dano2 = callfunc("CalcularDano", .@atk, .@def, 150);
	
	mes "[Teste Dano]";
	mes "Dano com skill 150%: ^00FF00" + .@dano2 + "^000000";
	next;
	
	// Com bônus de elemento +50
	.@dano3 = callfunc("CalcularDano", .@atk, .@def, 100, 50);
	
	mes "[Teste Dano]";
	mes "Dano com elemento: ^00FF00" + .@dano3 + "^000000";
	next;
	
	// Ataque crítico
	.@dano4 = callfunc("CalcularDano", .@atk, .@def, 100, 0, 0, 1);
	
	mes "[Teste Dano]";
	mes "Dano crítico: ^FFD700" + .@dano4 + "^000000";
	
	close;
}
```

**Flexibilidade:**

```
MESMA FUNÇÃO, USOS DIFERENTES:

CalcularDano(150, 50)
└─ Usa todos os defaults
   Resultado: 125 dano

CalcularDano(150, 50, 150)
└─ Multiplicador 150%
   Resultado: 187 dano

CalcularDano(150, 50, 100, 50)
└─ Bônus elemento +50
   Resultado: 175 dano

CalcularDano(150, 50, 100, 0, 0, 1)
└─ Crítico!
   Resultado: 250 dano
```

---

## 🎮 Exemplo 2: Múltiplos Retornos (Simulado)

rAthena não suporta retorno de múltiplos valores nativamente, mas podemos usar **variáveis temporárias**!

```javascript
//═══════════════════════════════════════════════════════════
// FUNÇÃO: ANALISAR ITEM
// Retorna múltiplos valores via @temp
//═══════════════════════════════════════════════════════════

function	script	AnalisarItem	{
	.@item_id = getarg(0);
	
	// Obter informações do item
	.@nome$ = getitemname(.@item_id);
	
	// Simular obtenção de dados
	// (em produção, consultaria database)
	
	// "Retornar" múltiplos valores
	@item_nome$ = .@nome$;
	@item_tipo = 0;         // 0=consumível, 1=equipamento
	@item_peso = 10;
	@item_preco = 1000;
	@item_nivel_req = 1;
	
	// Identificar tipo básico
	.@primeiro_digito = .@item_id / 1000;
	
	if (.@primeiro_digito == 0) {
		@item_tipo = 0;      // Consumível
	}
	else if (.@primeiro_digito == 1) {
		@item_tipo = 1;      // Arma
		@item_nivel_req = 10;
	}
	else if (.@primeiro_digito == 2) {
		@item_tipo = 1;      // Armadura
		@item_nivel_req = 5;
	}
	
	return 1;  // Sucesso
}

//═══════════════════════════════════════════════════════════
// USO
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Info Item	4_M_SAGE_A	{
	
	mes "[Info Item]";
	mes "Digite Item ID:";
	input .@item_id;
	
	// Chamar função (preenche @item_*)
	if (!callfunc("AnalisarItem", .@item_id)) {
		mes "[Info Item]";
		mes "^FF0000Item inválido!^000000";
		close;
	}
	
	// Usar valores "retornados"
	mes "[Info Item]";
	mes "^FFD700═══ " + @item_nome$ + " ═══^000000";
	mes " ";
	
	// Tipo
	if (@item_tipo == 0) {
		mes "Tipo: ^00FF00Consumível^000000";
	}
	else {
		mes "Tipo: ^0000FFEquipamento^000000";
	}
	
	mes "Peso: " + @item_peso;
	mes "Preço: " + @item_preco + "z";
	mes "Level req: " + @item_nivel_req;
	
	close;
}
```

**Padrão de Múltiplos Retornos:**

```
FUNÇÃO:                    VARIÁVEIS @temp:
callfunc("Analisar...")    └─→ Preenche @var1, @var2, @var3
       ↓                       ↓
    return 1              NPC usa @var1, @var2, @var3

CONVENÇÃO:
- Prefixo comum (@item_, @quest_, @calc_)
- Documentar quais variáveis são preenchidas
- return 1 (sucesso) ou 0 (falha)
```

---

## 🔢 Exemplo 3: Validação de Parâmetros

```javascript
//═══════════════════════════════════════════════════════════
// FUNÇÃO: DAR ITEM COM VALIDAÇÃO COMPLETA
//═══════════════════════════════════════════════════════════

function	script	DarItemSeguro	{
	// ══════════════════════════════════════════════════════
	// OBTER PARÂMETROS
	// ══════════════════════════════════════════════════════
	
	.@item_id = getarg(0);
	.@quantidade = getarg(1);
	.@identificado = getarg(2, 1);    // Default: identificado
	.@refine = getarg(3, 0);          // Default: +0
	.@bound = getarg(4, 0);           // Default: não vinculado
	
	// ══════════════════════════════════════════════════════
	// VALIDAÇÃO 1: ITEM ID VÁLIDO
	// ══════════════════════════════════════════════════════
	
	.@nome$ = getitemname(.@item_id);
	
	if (.@nome$ == "null" || .@nome$ == "") {
		@erro$ = "Item ID inválido: " + .@item_id;
		return 0;
	}
	
	// ══════════════════════════════════════════════════════
	// VALIDAÇÃO 2: QUANTIDADE VÁLIDA
	// ══════════════════════════════════════════════════════
	
	if (.@quantidade <= 0) {
		@erro$ = "Quantidade deve ser > 0";
		return 0;
	}
	
	if (.@quantidade > 30000) {
		@erro$ = "Quantidade muito alta (máx: 30000)";
		return 0;
	}
	
	// ══════════════════════════════════════════════════════
	// VALIDAÇÃO 3: REFINE VÁLIDO
	// ══════════════════════════════════════════════════════
	
	if (.@refine < 0 || .@refine > 10) {
		@erro$ = "Refine deve estar entre 0 e 10";
		return 0;
	}
	
	// ══════════════════════════════════════════════════════
	// VALIDAÇÃO 4: ESPAÇO NO INVENTÁRIO
	// ══════════════════════════════════════════════════════
	
	if (!checkweight(.@item_id, .@quantidade)) {
		@erro$ = "Inventário cheio!";
		return 0;
	}
	
	// ══════════════════════════════════════════════════════
	// TODAS VALIDAÇÕES PASSARAM - DAR ITEM
	// ══════════════════════════════════════════════════════
	
	// Item com refine
	if (.@refine > 0) {
		getitem2 .@item_id, .@quantidade, .@identificado, .@refine, 0, 0, 0, 0, 0, .@bound;
	}
	// Item simples
	else {
		getitem .@item_id, .@quantidade;
	}
	
	// Log
	dispbottom "Recebeu " + .@quantidade + "x " + .@nome$ +
	           ((.@refine > 0) ? " [+" + .@refine + "]" : "");
	
	return 1;  // Sucesso
}

//═══════════════════════════════════════════════════════════
// USO
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Recompensa	4_M_SAGE_B	{
	
	mes "[Recompensa]";
	mes "Escolha sua recompensa:";
	next;
	
	switch(select("100 Red Potions:Espada +5:Armor +3:10000 Itens (teste erro)")) {
		case 1:
			// 100 Red Potions
			if (callfunc("DarItemSeguro", 501, 100)) {
				mes "[Recompensa]";
				mes "^00FF00Recebido!^000000";
			}
			else {
				mes "[Recompensa]";
				mes "^FF0000Erro: " + @erro$ + "^000000";
			}
			break;
		
		case 2:
			// Espada +5
			if (callfunc("DarItemSeguro", 1101, 1, 1, 5)) {
				mes "[Recompensa]";
				mes "^00FF00Recebido!^000000";
			}
			else {
				mes "[Recompensa]";
				mes "^FF0000Erro: " + @erro$ + "^000000";
			}
			break;
		
		case 3:
			// Armor +3
			if (callfunc("DarItemSeguro", 2301, 1, 1, 3)) {
				mes "[Recompensa]";
				mes "^00FF00Recebido!^000000";
			}
			else {
				mes "[Recompensa]";
				mes "^FF0000Erro: " + @erro$ + "^000000";
			}
			break;
		
		case 4:
			// ERRO: quantidade inválida
			if (callfunc("DarItemSeguro", 501, 40000)) {
				mes "[Recompensa]";
				mes "^00FF00Recebido!^000000";
			}
			else {
				mes "[Recompensa]";
				mes "^FF0000Erro: " + @erro$ + "^000000";
			}
			break;
	}
	
	close;
}
```

**Benefícios da Validação:**

```
✅ Previne erros silenciosos
✅ Mensagens de erro claras
✅ Código mais seguro
✅ Fácil debug
✅ Consistência em todo servidor
```

---

## 🎯 Exemplo 4: Sobrecarga de Função (Simulada)

rAthena não tem sobrecarga nativa, mas podemos simular com parâmetros opcionais!

```javascript
//═══════════════════════════════════════════════════════════
// FUNÇÃO: CURAR (MÚLTIPLAS ASSINATURAS)
//═══════════════════════════════════════════════════════════

function	script	Curar	{
	// Detectar quantos parâmetros foram passados
	.@param_count = getargcount();
	
	// ══════════════════════════════════════════════════════
	// ASSINATURA 1: Curar()
	// Cura 100% HP e SP
	// ══════════════════════════════════════════════════════
	
	if (.@param_count == 0) {
		heal MaxHp, MaxSp;
		
		specialeffect2 EF_HEAL;
		
		dispbottom "Totalmente curado!";
		return 1;
	}
	
	// ══════════════════════════════════════════════════════
	// ASSINATURA 2: Curar(valor)
	// Cura valor fixo de HP e SP
	// ══════════════════════════════════════════════════════
	
	if (.@param_count == 1) {
		.@valor = getarg(0);
		
		heal .@valor, .@valor;
		
		specialeffect2 EF_HEAL2;
		
		dispbottom "Curado " + .@valor + " HP/SP!";
		return 1;
	}
	
	// ══════════════════════════════════════════════════════
	// ASSINATURA 3: Curar(hp, sp)
	// Cura HP e SP separadamente
	// ══════════════════════════════════════════════════════
	
	if (.@param_count == 2) {
		.@hp = getarg(0);
		.@sp = getarg(1);
		
		heal .@hp, .@sp;
		
		specialeffect2 EF_HEAL3;
		
		dispbottom "Curado " + .@hp + " HP e " + .@sp + " SP!";
		return 1;
	}
	
	// ══════════════════════════════════════════════════════
	// ASSINATURA 4: Curar(hp, sp, efeito)
	// Cura com efeito visual customizado
	// ══════════════════════════════════════════════════════
	
	if (.@param_count >= 3) {
		.@hp = getarg(0);
		.@sp = getarg(1);
		.@efeito = getarg(2);
		
		heal .@hp, .@sp;
		
		specialeffect2 .@efeito;
		
		dispbottom "Curado " + .@hp + " HP e " + .@sp + " SP!";
		return 1;
	}
	
	return 0;
}

//═══════════════════════════════════════════════════════════
// USO
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Curandeiro	4_M_PRIEST	{
	
	mes "[Curandeiro]";
	mes "Tipo de cura?";
	next;
	
	switch(select("Cura Total:Cura 500:Cura 1000 HP + 500 SP:Cura Especial")) {
		case 1:
			// Assinatura 1
			callfunc("Curar");
			break;
		
		case 2:
			// Assinatura 2
			callfunc("Curar", 500);
			break;
		
		case 3:
			// Assinatura 3
			callfunc("Curar", 1000, 500);
			break;
		
		case 4:
			// Assinatura 4
			callfunc("Curar", 2000, 1000, EF_BLESSING);
			break;
	}
	
	mes "[Curandeiro]";
	mes "^00FF00Curado!^000000";
	
	close;
}
```

**Função Polimórfica:**

```
1 FUNÇÃO, 4 COMPORTAMENTOS:

Curar()              → 100% HP/SP
Curar(500)           → +500 HP/SP
Curar(1000, 500)     → +1000 HP, +500 SP
Curar(1000, 500, EF) → +1000 HP, +500 SP + efeito
```

---

## 📚 Padrões de Documentação

### Template de Função

```javascript
// ═══════════════════════════════════════════════════════════
// FUNÇÃO: NomeDaFuncao
// 
// Descrição:
//   Explicação do que a função faz
//
// Parâmetros:
//   0: tipo - nome (descrição)
//   1: tipo - nome (descrição, opcional, default: X)
//   2: tipo - nome (descrição)
//
// Retorno:
//   tipo - descrição do retorno
//   (ou variáveis @temp preenchidas)
//
// Exemplo:
//   .@resultado = callfunc("NomeDaFuncao", 10, 20);
//
// Versão: 1.0
// Autor: SeuNome
// Data: 2025-12-27
// ═══════════════════════════════════════════════════════════
function	script	NomeDaFuncao	{
	// Implementação
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **getarg()** - Obter parâmetros  
✅ **Parâmetros opcionais** - getarg(N, default)  
✅ **Múltiplos retornos** - Via @temp  
✅ **Validação robusta** - Prevenir erros  
✅ **Sobrecarga simulada** - getargcount()  
✅ **Documentação** - Template profissional  
✅ **Padrões de comunicação** - APIs consistentes  
✅ **Mensagens de erro** - Feedback claro  

### Checklist de Maestria

- [ ] Uso getarg() com defaults apropriados?
- [ ] Valido todos os parâmetros?
- [ ] Retorno valores ou uso @temp consistentemente?
- [ ] Documento parâmetros e retornos?
- [ ] Mensagens de erro são claras?
- [ ] Funções têm assinatura única?
- [ ] Testo edge cases (valores inválidos)?

### Boas Práticas

```
✅ Valide SEMPRE parâmetros
✅ Use defaults para parâmetros opcionais
✅ Retorne 1 (sucesso) ou 0 (erro)
✅ Use @temp com prefixo consistente
✅ Documente TODOS os parâmetros
✅ Trate casos de erro graciosamente
✅ Forneça mensagens de erro úteis
```

### Anti-Padrões

```
❌ Assumir parâmetros sempre válidos
❌ Não documentar defaults
❌ Misturar return values e @temp
❌ Mensagens de erro genéricas
❌ Parâmetros sem validação
❌ Funções com 10+ parâmetros (refatore!)
```

---

**[→ Próxima Aula: Recursão](aula-03-recursao.md)**

[← Aula Anterior](aula-01-funcoes-local-global.md) | [Voltar ao Módulo](README.md)

