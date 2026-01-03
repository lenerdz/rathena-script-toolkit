# Aula 12: callsub - Subrotinas e Reutilização de Código

## 🎯 Objetivo da Aula

Dominar o uso de `callsub` para criar subrotinas reutilizáveis, organizar código complexo, passar parâmetros, retornar valores e construir funções locais dentro de NPCs para maximizar modularidade e manutenibilidade.

**Duração estimada:** 2h  
**Nível:** Intermediário/Avançado  
**Pré-requisito:** Aulas 01-11

---

## 📖 O Que É callsub?

**callsub** chama uma **subrotina** (label) e depois **VOLTA** ao ponto de chamada!

### Analogia do Mundo Real

```
RECEITA DE BOLO:

SEM SUBROTINA:              COM SUBROTINA:
═══════════════             ══════════════

1. Pegar 3 ovos             1. Preparar ovos (chama sub)
2. Quebrar ovo 1                └─→ Quebrar 3 ovos
3. Quebrar ovo 2                    Retorna ←─┘
4. Quebrar ovo 3            2. Adicionar farinha
5. Adicionar farinha        3. Preparar ovos (chama sub)
6. Pegar 3 ovos NOVAMENTE       └─→ Quebrar 3 ovos
7. Quebrar ovo 1                    Retorna ←─┘
8. Quebrar ovo 2            4. Misturar
9. Quebrar ovo 3
10. Misturar                MENOS REPETIÇÃO!
                            MAIS ORGANIZADO!
```

**callsub** = "Faça isso, depois VOLTE aqui!"

---

## 💡 Sintaxe Básica

### Chamar Subrotina

```javascript
callsub(L_NomeSubrotina);
```

### Definir Subrotina

```javascript
L_NomeSubrotina:
	// Código da subrotina
	return;  // ← Volta ao ponto de chamada
```

### Diferença: goto vs callsub

```
goto:               callsub:
═════              ════════

A → goto B          A → callsub B
    B                   B
    C                   return
    D               A (continua)
                    C
(NUNCA volta)       D

                    (VOLTA!)
```

---

## 📊 Exemplo 1: Subrotina Simples

```javascript
//═══════════════════════════════════════════════════════════
// CALLSUB BÁSICO
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Demo callsub	4_M_SAGE_C	{
	
	mes "[Demo]";
	mes "Vou chamar subrotina!";
	next;
	
	// Chama subrotina
	callsub(L_MostrarInfo);
	
	mes "[Demo]";
	mes "Voltei da subrotina!";
	next;
	
	// Chama novamente
	callsub(L_MostrarInfo);
	
	mes "[Demo]";
	mes "Chamei 2 vezes a mesma subrotina!";
	close;

// ═══════════════════════════════════════════════════════════
// SUBROTINA
// ═══════════════════════════════════════════════════════════

L_MostrarInfo:
	mes "[Subrotina]";
	mes "^00FF00Executando subrotina!^000000";
	mes "Level: " + BaseLevel;
	mes "Zeny: " + Zeny;
	next;
	return;  // ← Volta ao ponto de chamada
}
```

**Fluxo de Execução:**

```
START
  ↓
"Vou chamar"
  ↓
callsub(L_MostrarInfo) ───┐
  ↓                        │
  │ (aguarda)              ↓
  │                   L_MostrarInfo:
  │                   "Executando"
  │                        ↓
  │                      return
  ↓ ←──────────────────────┘
"Voltei"
  ↓
callsub(L_MostrarInfo) ───┐
  ↓                        │
  │ (aguarda)              ↓
  │                   L_MostrarInfo:
  │                   "Executando"
  │                        ↓
  │                      return
  ↓ ←──────────────────────┘
"Chamei 2 vezes"
  ↓
CLOSE
```

---

## 🎮 Exemplo 2: Passar Parâmetros

```javascript
//═══════════════════════════════════════════════════════════
// SUBROTINA COM PARÂMETROS
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Calculadora	4_M_SAGE_A	{
	
	mes "[Calculadora]";
	mes "Demonstração de parâmetros!";
	next;
	
	// ══════════════════════════════════════════════════════
	// SOMAR DOIS NÚMEROS
	// ══════════════════════════════════════════════════════
	
	.@a = 10;
	.@b = 20;
	
	callsub(L_Somar, .@a, .@b);
	
	mes "[Calculadora]";
	mes .@a + " + " + .@b + " = ^00FF00" + @resultado + "^000000";
	next;
	
	// ══════════════════════════════════════════════════════
	// MULTIPLICAR
	// ══════════════════════════════════════════════════════
	
	.@x = 5;
	.@y = 7;
	
	callsub(L_Multiplicar, .@x, .@y);
	
	mes "[Calculadora]";
	mes .@x + " × " + .@y + " = ^00FF00" + @resultado + "^000000";
	next;
	
	// ══════════════════════════════════════════════════════
	// POTÊNCIA
	// ══════════════════════════════════════════════════════
	
	callsub(L_Potencia, 2, 8);  // 2^8
	
	mes "[Calculadora]";
	mes "2^8 = ^00FF00" + @resultado + "^000000";
	
	close;

// ═══════════════════════════════════════════════════════════
// SUBROTINAS
// ═══════════════════════════════════════════════════════════

L_Somar:
	// getarg(0) = primeiro parâmetro
	// getarg(1) = segundo parâmetro
	@resultado = getarg(0) + getarg(1);
	return;

L_Multiplicar:
	@resultado = getarg(0) * getarg(1);
	return;

L_Potencia:
	.@base = getarg(0);
	.@exp = getarg(1);
	
	@resultado = 1;
	for (.@i = 0; .@i < .@exp; .@i++) {
		@resultado *= .@base;
	}
	
	return;
}
```

**Como Funciona getarg():**

```
callsub(L_Subrotina, 10, 20, 30);
                     ↓   ↓   ↓
                    arg  arg  arg
                     0    1    2

Dentro da subrotina:
getarg(0) → 10
getarg(1) → 20
getarg(2) → 30
```

---

## 🔢 Exemplo 3: Sistema de Validação

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE VALIDAÇÃO MODULAR
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Quest Giver	4_M_SAGE_B	{
	
	mes "[Quest Giver]";
	mes "Quest: Matar 100 Porings";
	next;
	
	// ══════════════════════════════════════════════════════
	// VALIDAÇÕES (USANDO SUBROTINAS)
	// ══════════════════════════════════════════════════════
	
	// Validar level
	callsub(L_ValidarLevel, 50);
	if (@valido == 0) close;
	
	// Validar zeny
	callsub(L_ValidarZeny, 10000);
	if (@valido == 0) close;
	
	// Validar item
	callsub(L_ValidarItem, 501, 10);  // 10 Red Potions
	if (@valido == 0) close;
	
	// Validar party
	callsub(L_ValidarParty);
	if (@valido == 0) close;
	
	// ══════════════════════════════════════════════════════
	// TODAS VALIDAÇÕES PASSARAM
	// ══════════════════════════════════════════════════════
	
	emotion e_no1;
	
	mes "[Quest Giver]";
	mes "^00FF00Todas as validações passaram!^000000";
	mes "Você pode aceitar a quest!";
	
	close;

// ═══════════════════════════════════════════════════════════
// SUBROTINAS DE VALIDAÇÃO
// ═══════════════════════════════════════════════════════════

L_ValidarLevel:
	.@level_min = getarg(0);
	
	if (BaseLevel < .@level_min) {
		mes "[Quest Giver]";
		mes "^FF0000Level insuficiente!^000000";
		mes "Mínimo: " + .@level_min;
		mes "Seu level: " + BaseLevel;
		@valido = 0;
	} else {
		@valido = 1;
	}
	
	return;

L_ValidarZeny:
	.@zeny_min = getarg(0);
	
	if (Zeny < .@zeny_min) {
		mes "[Quest Giver]";
		mes "^FF0000Zeny insuficiente!^000000";
		mes "Mínimo: " + .@zeny_min + "z";
		mes "Seu zeny: " + Zeny + "z";
		@valido = 0;
	} else {
		@valido = 1;
	}
	
	return;

L_ValidarItem:
	.@item_id = getarg(0);
	.@quantidade = getarg(1);
	.@tem = countitem(.@item_id);
	.@nome$ = getitemname(.@item_id);
	
	if (.@tem < .@quantidade) {
		mes "[Quest Giver]";
		mes "^FF0000Item insuficiente!^000000";
		mes "Precisa: " + .@quantidade + "x " + .@nome$;
		mes "Você tem: " + .@tem + "x";
		@valido = 0;
	} else {
		@valido = 1;
	}
	
	return;

L_ValidarParty:
	if (getcharid(1) == 0) {
		mes "[Quest Giver]";
		mes "^FF0000Você precisa estar em party!^000000";
		@valido = 0;
	} else {
		@valido = 1;
	}
	
	return;
}
```

**Vantagens:**

```
✅ Código organizado
✅ Fácil adicionar novas validações
✅ Cada validação é independente
✅ Reutilizável em outros NPCs
✅ Fácil manutenção
✅ Menos repetição
```

---

## 🎯 Exemplo 4: Sistema de Buff Modular

```javascript
//═══════════════════════════════════════════════════════════
// BUFFER COM SUBROTINAS
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Buffer Pro	4_M_PRIEST	{
	
L_Menu:
	mes "[Buffer Pro]";
	mes "Escolha seu buff:";
	next;
	
	switch(select("Buff Básico:Buff VIP:Buff Premium:Remover:Sair")) {
		case 1: callsub(L_BuffBasico); break;
		case 2: callsub(L_BuffVIP); break;
		case 3: callsub(L_BuffPremium); break;
		case 4: callsub(L_RemoverBuffs); break;
		case 5: close;
	}
	
	goto L_Menu;

// ═══════════════════════════════════════════════════════════
// SUBROTINAS DE BUFF
// ═══════════════════════════════════════════════════════════

L_BuffBasico:
	mes "[Buffer Pro]";
	mes "^00FF00Aplicando Buff Básico...^000000";
	next;
	
	// Lista de buffs básicos
	callsub(L_AplicarBuff, 29, 10);   // Increase AGI
	callsub(L_AplicarBuff, 34, 10);   // Blessing
	
	mes "[Buffer Pro]";
	mes "^00FF00Buff Básico aplicado!^000000";
	next;
	
	return;

L_BuffVIP:
	mes "[Buffer Pro]";
	mes "^FFD700Aplicando Buff VIP...^000000";
	next;
	
	// Valida VIP
	if (#vip_status == 0) {
		mes "[Buffer Pro]";
		mes "^FF0000Você não é VIP!^000000";
		next;
		return;
	}
	
	// Buffs VIP
	callsub(L_AplicarBuff, 29, 10);   // Increase AGI
	callsub(L_AplicarBuff, 34, 10);   // Blessing
	callsub(L_AplicarBuff, 42, 10);   // Angelus
	callsub(L_AplicarBuff, 33, 5);    // Kyrie Eleison
	
	mes "[Buffer Pro]";
	mes "^FFD700Buff VIP aplicado!^000000";
	next;
	
	return;

L_BuffPremium:
	mes "[Buffer Pro]";
	mes "^FF00FFAplicando Buff Premium...^000000";
	next;
	
	// Valida Premium
	if (#premium_status == 0) {
		mes "[Buffer Pro]";
		mes "^FF0000Você não é Premium!^000000";
		next;
		return;
	}
	
	// Buffs Premium (todos!)
	callsub(L_AplicarBuff, 29, 10);   // Increase AGI
	callsub(L_AplicarBuff, 34, 10);   // Blessing
	callsub(L_AplicarBuff, 42, 10);   // Angelus
	callsub(L_AplicarBuff, 33, 5);    // Kyrie Eleison
	callsub(L_AplicarBuff, 357, 5);   // Assumptio
	callsub(L_AplicarBuff, 366, 5);   // Magnificat
	
	// Bonus stats
	callsub(L_AplicarBuff, 414, 10);  // All Stats +20
	
	mes "[Buffer Pro]";
	mes "^FF00FFBuff Premium aplicado!^000000";
	next;
	
	return;

L_RemoverBuffs:
	mes "[Buffer Pro]";
	mes "Removendo todos os buffs...";
	
	sc_end SC_ALL;
	
	next;
	mes "[Buffer Pro]";
	mes "Buffs removidos!";
	next;
	
	return;

// ═══════════════════════════════════════════════════════════
// SUBROTINA AUXILIAR: APLICAR BUFF INDIVIDUAL
// ═══════════════════════════════════════════════════════════

L_AplicarBuff:
	.@skill_id = getarg(0);
	.@skill_lv = getarg(1);
	
	// Aplica buff
	sc_start .@skill_id, 600000, .@skill_lv;  // 10 minutos
	
	// Log (opcional)
	.@nome$ = getskillname(.@skill_id);
	dispbottom "Buff aplicado: " + .@nome$ + " Lv." + .@skill_lv;
	
	return;
}
```

**Modularidade:**

```
L_BuffBasico
├─→ L_AplicarBuff (29, 10)
└─→ L_AplicarBuff (34, 10)

L_BuffVIP
├─→ L_AplicarBuff (29, 10)
├─→ L_AplicarBuff (34, 10)
├─→ L_AplicarBuff (42, 10)
└─→ L_AplicarBuff (33, 5)

L_BuffPremium
├─→ L_AplicarBuff (29, 10)
├─→ L_AplicarBuff (34, 10)
├─→ L_AplicarBuff (42, 10)
├─→ L_AplicarBuff (33, 5)
├─→ L_AplicarBuff (357, 5)
├─→ L_AplicarBuff (366, 5)
└─→ L_AplicarBuff (414, 10)

1 subrotina reutilizada 17 vezes!
```

---

## 🔄 Exemplo 5: Subrotinas Aninhadas

```javascript
//═══════════════════════════════════════════════════════════
// CALLSUB DENTRO DE CALLSUB
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Aninhamento	4_M_SAGE_C	{
	
	mes "[Aninhamento]";
	mes "Demonstração de callsub aninhado!";
	next;
	
	callsub(L_Nivel1);
	
	mes "[Aninhamento]";
	mes "Todas as subrotinas completadas!";
	close;

L_Nivel1:
	mes "[Nível 1]";
	mes "Executando Nível 1...";
	mes "Vou chamar Nível 2!";
	next;
	
	callsub(L_Nivel2);  // ← Chama outra subrotina
	
	mes "[Nível 1]";
	mes "Voltei do Nível 2!";
	next;
	
	return;

L_Nivel2:
	mes "[Nível 2]";
	mes "Executando Nível 2...";
	mes "Vou chamar Nível 3!";
	next;
	
	callsub(L_Nivel3);  // ← Chama outra subrotina
	
	mes "[Nível 2]";
	mes "Voltei do Nível 3!";
	next;
	
	return;

L_Nivel3:
	mes "[Nível 3]";
	mes "Executando Nível 3...";
	mes "Sou o mais profundo!";
	next;
	
	return;
}
```

**Pilha de Chamadas (Call Stack):**

```
INÍCIO:
Main

APÓS callsub(L_Nivel1):
Main
└─ L_Nivel1

APÓS callsub(L_Nivel2):
Main
└─ L_Nivel1
   └─ L_Nivel2

APÓS callsub(L_Nivel3):
Main
└─ L_Nivel1
   └─ L_Nivel2
      └─ L_Nivel3

APÓS return de L_Nivel3:
Main
└─ L_Nivel1
   └─ L_Nivel2

APÓS return de L_Nivel2:
Main
└─ L_Nivel1

APÓS return de L_Nivel1:
Main

FIM
```

---

## ⚠️ Cuidados Importantes

### 1. Sempre Use return

```javascript
// ❌ ERRO - Sem return
L_Subrotina:
	mes "Fazendo algo";
	// Código continua para próximo label!

L_OutraSubrotina:
	mes "Ops!";
	// Executou duas subrotinas!

// ✅ CORRETO - Com return
L_Subrotina:
	mes "Fazendo algo";
	return;  // ← Para aqui!

L_OutraSubrotina:
	mes "Agora sim!";
	return;
```

### 2. Variáveis @temp vs .@local

```javascript
// @temp = Persiste após return
callsub(L_Calc);
mes @resultado;  // ✅ Funciona!

L_Calc:
	@resultado = 100;
	return;

// .@local = Morre após return
callsub(L_Calc2);
mes .@resultado;  // ❌ VAZIO!

L_Calc2:
	.@resultado = 100;  // Variável local
	return;  // .@resultado SOME!
```

### 3. Limite de Aninhamento

```javascript
// ⚠️ Cuidado com muitos níveis
// Limite: ~10-20 níveis (depende do servidor)

callsub(L_1);
  └─ callsub(L_2);
       └─ callsub(L_3);
            └─ callsub(L_4);
                 └─ ... (Stack overflow!)
```

---

## 📚 callsub vs goto

```
CARACTERÍSTICA        callsub         goto
═══════════════       ═══════         ════
Volta ao ponto        SIM             NÃO
Aninhável             SIM             NÃO
Reutilizável          SIM             LIMITADO
Organização           MELHOR          PIOR
Parâmetros            SIM (getarg)    NÃO
Pilha de chamadas     SIM             NÃO

QUANDO USAR:
callsub → Código reutilizável, modular
goto    → Máquinas de estado, menus simples
```

---

## 📚 Resumo

Você aprendeu:

✅ **callsub** - Chamar subrotinas  
✅ **return** - Voltar ao ponto de chamada  
✅ **getarg()** - Passar parâmetros  
✅ **Variáveis @temp** - Retornar valores  
✅ **Modularidade** - Código reutilizável  
✅ **Aninhamento** - callsub dentro de callsub  
✅ **Organização** - Código limpo e manutenível  
✅ **callsub vs goto** - Diferenças e usos  

### Checklist de Maestria

- [ ] Entende diferença entre callsub e goto?
- [ ] Usa return corretamente?
- [ ] Passa parâmetros com getarg()?
- [ ] Retorna valores com @temp?
- [ ] Cria código modular?
- [ ] Evita aninhamento excessivo?
- [ ] Nomeia subrotinas descritivamente?

### Boas Práticas

```
✅ Uma subrotina = uma responsabilidade
✅ Nome claro (L_ValidarLevel, não L_A)
✅ Sempre use return
✅ Documente parâmetros
✅ Use @temp para retornar valores
✅ Limite aninhamento a 5 níveis
✅ Agrupe subrotinas relacionadas
```

### Templates

```javascript
// TEMPLATE: Subrotina simples
L_NomeSubrotina:
	// Código
	return;

// TEMPLATE: Com parâmetros
L_ProcessarDados:
	.@param1 = getarg(0);
	.@param2 = getarg(1);
	
	// Processar
	@resultado = .@param1 + .@param2;
	
	return;

// TEMPLATE: Validação
L_Validar:
	.@valor = getarg(0);
	
	if (.@valor < 0) {
		@valido = 0;
		@erro$ = "Valor inválido!";
	} else {
		@valido = 1;
	}
	
	return;

// TEMPLATE: Aplicar efeito
L_AplicarEfeito:
	.@tipo = getarg(0);
	.@nivel = getarg(1);
	
	// Lógica
	sc_start .@tipo, 300000, .@nivel;
	
	@aplicado = 1;
	return;
```

---

**[→ Próxima Aula: callfunc e Funções Globais](aula-13-callfunc.md)**

[← Aula Anterior](aula-11-labels-goto.md) | [Voltar ao Módulo](README.md)
