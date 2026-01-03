# Aula 07: Consumíveis e Efeitos de Itens

## 🎯 Objetivo da Aula

Dominar completamente a criação e gerenciamento de itens consumíveis, implementando sistemas de cura, buffs temporários, cooldowns inteligentes e efeitos especiais customizados, criando experiências únicas para os jogadores.

**Duração estimada:** 2h30  
**Nível:** Intermediário  
**Pré-requisito:** Aula 06 (Refino)

---

## 📖 O Que São Consumíveis?

### Analogia do Mundo Real

```
FARMÁCIA:

Remédios diferentes:
├─ Analgésico (cura dor = HP)
├─ Energético (energia = SP)
├─ Vitamina (buff temporário)
└─ Cada um tem tempo de espera

RAGNAROK = Mesma ideia!
├─ Potions curam HP/SP
├─ Buffs temporários
├─ Cooldowns (tempo de recarga)
└─ Restrições de uso
```

---

## 💡 Sistema de Consumíveis

### Visualização do Processo

```
FLUXO DE USO DE CONSUMÍVEL:
═══════════════════════════════════════════════════════

┌──────────────────────────────────────────────────────┐
│ 1. PLAYER USA ITEM                                   │
│    ├─ Clica no item no inventário                    │
│    └─ Executa script do item                         │
└──────────────────────────────────────────────────────┘
            │
            ↓
┌──────────────────────────────────────────────────────┐
│ 2. VERIFICAÇÕES                                      │
│    ├─ Está em cooldown?                              │
│    ├─ Está no mapa certo?                            │
│    ├─ Nível suficiente?                              │
│    └─ Outras restrições?                             │
└──────────────────────────────────────────────────────┘
            │
       ┌────┴────┐
    FALHA      SUCESSO
       │          │
       ↓          ↓
┌─────────┐  ┌─────────────────────────────────┐
│ Mensagem│  │ 3. APLICAR EFEITO              │
│ de erro │  │    ├─ itemheal (HP/SP)          │
│         │  │    ├─ sc_start (buffs)          │
│         │  │    └─ Outros efeitos            │
└─────────┘  └─────────────────────────────────┘
                      │
                      ↓
            ┌──────────────────────────┐
            │ 4. CONSUMIR ITEM         │
            │    └─ Remover 1 unidade  │
            └──────────────────────────┘
                      │
                      ↓
            ┌──────────────────────────┐
            │ 5. INICIAR COOLDOWN      │
            │    └─ Salvar timestamp   │
            └──────────────────────────┘
```

---

## 🎮 Comandos de Cura

### 1. itemheal - Cura Fixa

```javascript
//═══════════════════════════════════════════════════════════
// SINTAXE: itemheal
//═══════════════════════════════════════════════════════════

itemheal <hp>, <sp>;

// EFEITO:
// - Cura HP e/ou SP em valores FIXOS
// - Respeita HP/SP máximo (não ultrapassa)
// - Valores negativos causam dano!

//═══════════════════════════════════════════════════════════
// EXEMPLO 1: Cura apenas HP
//═══════════════════════════════════════════════════════════

itemheal 100, 0;
// Cura 100 HP, 0 SP

/*
ANTES:           DEPOIS:
HP: 500/1000 →   HP: 600/1000
SP: 50/100   →   SP: 50/100
*/

//═══════════════════════════════════════════════════════════
// EXEMPLO 2: Cura apenas SP
//═══════════════════════════════════════════════════════════

itemheal 0, 50;
// Cura 0 HP, 50 SP

/*
ANTES:           DEPOIS:
HP: 600/1000 →   HP: 600/1000
SP: 50/100   →   SP: 100/100 (máximo atingido)
*/

//═══════════════════════════════════════════════════════════
// EXEMPLO 3: Cura HP e SP
//═══════════════════════════════════════════════════════════

itemheal 200, 100;
// Cura 200 HP e 100 SP

/*
ANTES:           DEPOIS:
HP: 500/1000 →   HP: 700/1000
SP: 50/100   →   SP: 100/100
*/

//═══════════════════════════════════════════════════════════
// EXEMPLO 4: Valores negativos (DANO)
//═══════════════════════════════════════════════════════════

itemheal -50, -20;
// Remove 50 HP e 20 SP (como veneno!)

/*
ANTES:           DEPOIS:
HP: 500/1000 →   HP: 450/1000
SP: 50/100   →   SP: 30/100
*/

//═══════════════════════════════════════════════════════════
// EXEMPLO 5: Item com mensagem
//═══════════════════════════════════════════════════════════

// Script de uma Red Potion customizada
itemheal 45, 0;
dispbottom "Você se sente revigorado!";
specialeffect2 EF_HEAL;

//═══════════════════════════════════════════════════════════
// IMPORTANTE: itemheal é afetado por VIT!
//═══════════════════════════════════════════════════════════

/*
Fórmula real:
HP curado = valor_base * (100 + VIT) / 100

Exemplo: itemheal 100, 0;
- Player com VIT 50: cura 150 HP (100 * 150 / 100)
- Player com VIT 100: cura 200 HP (100 * 200 / 100)
*/
```

### 2. percentheal - Cura Percentual

```javascript
//═══════════════════════════════════════════════════════════
// SINTAXE: percentheal
//═══════════════════════════════════════════════════════════

percentheal <hp%>, <sp%>;

// EFEITO:
// - Cura PORCENTAGEM do HP/SP máximo
// - Sempre proporcional ao status do player
// - Mais justo para todos os níveis!

//═══════════════════════════════════════════════════════════
// EXEMPLO 1: Cura total (100%)
//═══════════════════════════════════════════════════════════

percentheal 100, 100;
// Cura 100% HP e 100% SP

/*
Player Level 1:
HP: 50/50   → 100% = +50 HP
SP: 20/20   → 100% = +20 SP

Player Level 99:
HP: 5000/10000 → 100% = +5000 HP
SP: 500/1000   → 100% = +500 SP

SEMPRE cura completamente!
*/

//═══════════════════════════════════════════════════════════
// EXEMPLO 2: Cura parcial
//═══════════════════════════════════════════════════════════

percentheal 50, 25;
// Cura 50% HP e 25% SP

/*
Player com MaxHP=1000, MaxSP=200:
HP: 300/1000 → +500 → 800/1000
SP: 100/200  → +50  → 150/200
*/

//═══════════════════════════════════════════════════════════
// EXEMPLO 3: Apenas HP
//═══════════════════════════════════════════════════════════

percentheal 75, 0;
// Cura 75% HP, 0% SP

/*
VANTAGEM: Funciona para qualquer nível!
- Level 10: 75% de 500 = 375 HP
- Level 99: 75% de 10000 = 7500 HP
*/

//═══════════════════════════════════════════════════════════
// COMPARAÇÃO: itemheal vs percentheal
//═══════════════════════════════════════════════════════════

/*
┌──────────────────────────────────────────────────────────┐
│ ITEM              │ Level 1  │ Level 50 │ Level 99      │
├───────────────────┼──────────┼──────────┼───────────────┤
│ itemheal 100, 0   │ +100 HP  │ +100 HP  │ +100 HP       │
│ (sempre igual)    │          │          │               │
├───────────────────┼──────────┼──────────┼───────────────┤
│ percentheal 10, 0 │ +5 HP    │ +300 HP  │ +1000 HP      │
│ (proporcional)    │ (de 50)  │ (de 3000)│ (de 10000)    │
└──────────────────────────────────────────────────────────┘

QUANDO USAR:
• itemheal: Itens de baixo nível, cura específica
• percentheal: Itens de alto nível, cura universal
*/
```

### 3. recovery - Cura Direta (Sem Item)

```javascript
//═══════════════════════════════════════════════════════════
// SINTAXE: recovery
//═══════════════════════════════════════════════════════════

recovery <account_id>, <hp>, <sp>;

// DIFERENÇA:
// itemheal  = Usado em scripts de ITENS
// recovery  = Usado em NPCs/Scripts para curar OUTROS players

//═══════════════════════════════════════════════════════════
// EXEMPLO 1: Curar a si mesmo
//═══════════════════════════════════════════════════════════

.@my_aid = getcharid(3);
recovery .@my_aid, 500, 250;

// Equivalente a: itemheal 500, 250;
// Mas pode ser usado fora de scripts de item!

//═══════════════════════════════════════════════════════════
// EXEMPLO 2: Curar outro player (sistema de party)
//═══════════════════════════════════════════════════════════

// Obter members da party
getpartymember getcharid(1), 1;  // Account IDs
getpartymember getcharid(1), 2;  // Nomes

// Curar todos
for (.@i = 0; .@i < $@partymembercount; .@i++) {
	.@aid = $@partymemberaid[.@i];
	recovery .@aid, 1000, 500;
}

mes "Todos da party foram curados!";

//═══════════════════════════════════════════════════════════
// EXEMPLO 3: NPC Healer usando recovery
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Curandeiro	4_F_SISTER	{
	mes "[Curandeiro]";
	mes "Posso te curar!";
	mes "Custo: 500z";
	next;
	
	if (select("Curar:Cancelar") == 2) {
		close;
	}
	
	if (Zeny < 500) {
		mes "[Curandeiro]";
		mes "Você não tem 500z!";
		close;
	}
	
	Zeny -= 500;
	
	.@my_aid = getcharid(3);
	recovery .@my_aid, MaxHp, MaxSp;
	// Cura completamente!
	
	mes "[Curandeiro]";
	mes "Você foi curado!";
	specialeffect2 EF_HEAL;
	
	close;
}
```

---

## ⏱️ Sistema de Cooldown

### Conceito de Cooldown

```javascript
//═══════════════════════════════════════════════════════════
// O QUE É COOLDOWN?
//═══════════════════════════════════════════════════════════

/*
Cooldown = Tempo de Recarga

Exemplo da vida real:
├─ Você toma um remédio
├─ Precisa esperar 4 horas
├─ Antes de tomar outro
└─ = COOLDOWN de 4 horas

No jogo:
├─ Player usa Red Potion
├─ Precisa esperar 3 segundos
├─ Antes de usar outra
└─ = COOLDOWN de 3 segundos

VISUALIZAÇÃO:

Uso 1:    [✓] ────────────────────> Tempo
          (usado)   3s de espera

Tentativa:[✗] ──> COOLDOWN ATIVO!
          (bloqueado)

Uso 2:              [✓] ───────────> Tempo
                   (pode usar)
*/

//═══════════════════════════════════════════════════════════
// IMPLEMENTAÇÃO BÁSICA
//═══════════════════════════════════════════════════════════

// PASSO 1: Verificar se está em cooldown
if (#item_cooldown > gettimetick(2)) {
	// Ainda em cooldown!
	.@remaining = #item_cooldown - gettimetick(2);
	dispbottom "Aguarde " + .@remaining + " segundos!";
	end;  // Bloqueia uso
}

// PASSO 2: Aplicar efeito
itemheal 100, 0;

// PASSO 3: Iniciar cooldown
#item_cooldown = gettimetick(2) + 3;  // 3 segundos

//═══════════════════════════════════════════════════════════
// EXPLICAÇÃO LINHA POR LINHA:
//═══════════════════════════════════════════════════════════

gettimetick(2)
// Retorna timestamp UNIX atual (segundos desde 1970)
// Exemplo: 1704067200

#item_cooldown = gettimetick(2) + 3;
// Salva: timestamp_atual + 3 segundos
// Exemplo: 1704067200 + 3 = 1704067203

if (#item_cooldown > gettimetick(2))
// Verifica: timestamp_salvo > timestamp_atual?
// Se SIM = ainda em cooldown
// Se NÃO = cooldown expirou
```

### Sistema de Cooldown Individual

```javascript
//═══════════════════════════════════════════════════════════
// PROBLEMA: Cooldown compartilhado
//═══════════════════════════════════════════════════════════

/*
Se usar apenas 1 variável (#item_cooldown):

Player usa Red Potion (ID 501)
└─ #item_cooldown = agora + 3s

Player tenta Orange Potion (ID 502)
└─ BLOQUEADO! (mesma variável)

Isso NÃO é justo! Cada item deveria ter cooldown próprio!
*/

//═══════════════════════════════════════════════════════════
// SOLUÇÃO: Cooldown individual por item
//═══════════════════════════════════════════════════════════

// Red Potion (501)
if (#cooldown_501 > gettimetick(2)) {
	dispbottom "Red Potion em cooldown!";
	end;
}
itemheal 45, 0;
#cooldown_501 = gettimetick(2) + 3;

// Orange Potion (502)
if (#cooldown_502 > gettimetick(2)) {
	dispbottom "Orange Potion em cooldown!";
	end;
}
itemheal 105, 0;
#cooldown_502 = gettimetick(2) + 5;  // Cooldown diferente!

//═══════════════════════════════════════════════════════════
// VERSÃO DINÂMICA (para usar em funções)
//═══════════════════════════════════════════════════════════

function	script	F_ItemCooldown	{
	// getarg(0) = item_id
	// getarg(1) = cooldown_time (segundos)
	
	.@item_id = getarg(0);
	.@cooldown_time = getarg(1);
	
	// Construir nome da variável dinamicamente
	.@var$ = "#cooldown_" + .@item_id;
	
	// Verificar cooldown
	if (getd(.@var$) > gettimetick(2)) {
		.@remaining = getd(.@var$) - gettimetick(2);
		dispbottom "Aguarde " + .@remaining + " segundos!";
		return 0;  // Em cooldown
	}
	
	// Iniciar cooldown
	setd .@var$, gettimetick(2) + .@cooldown_time;
	
	return 1;  // Pode usar
}

//═══════════════════════════════════════════════════════════
// USO DA FUNÇÃO:
//═══════════════════════════════════════════════════════════

// No script do item (Red Potion):
if (!callfunc("F_ItemCooldown", 501, 3)) {
	end;  // Bloqueado
}
itemheal 45, 0;
dispbottom "Red Potion usada!";
```

### Barra de Progresso de Cooldown

```javascript
//═══════════════════════════════════════════════════════════
// FEEDBACK VISUAL: Barra de cooldown
//═══════════════════════════════════════════════════════════

function	script	F_ShowCooldownBar	{
	// getarg(0) = cooldown_timestamp
	// getarg(1) = cooldown_total (segundos)
	
	.@cooldown_end = getarg(0);
	.@cooldown_total = getarg(1);
	
	// Calcular tempo restante
	.@remaining = .@cooldown_end - gettimetick(2);
	
	if (.@remaining <= 0) {
		return "^00FF00[██████████] PRONTO!^000000";
	}
	
	// Calcular percentual
	.@percent = (.@remaining * 100) / .@cooldown_total;
	.@bars_empty = .@percent / 10;  // 0-10
	.@bars_full = 10 - .@bars_empty;
	
	// Construir barra
	.@bar$ = "";
	for (.@i = 0; .@i < .@bars_full; .@i++) {
		.@bar$ += "█";
	}
	for (.@i = 0; .@i < .@bars_empty; .@i++) {
		.@bar$ += "░";
	}
	
	return "^FF0000[" + .@bar$ + "] " + .@remaining + "s^000000";
}

//═══════════════════════════════════════════════════════════
// USO:
//═══════════════════════════════════════════════════════════

mes "[Cooldowns Ativos]";
mes " ";

if (#cooldown_501 > gettimetick(2)) {
	.@bar$ = callfunc("F_ShowCooldownBar", #cooldown_501, 3);
	mes "Red Potion: " + .@bar$;
}

if (#cooldown_502 > gettimetick(2)) {
	.@bar$ = callfunc("F_ShowCooldownBar", #cooldown_502, 5);
	mes "Orange Potion: " + .@bar$;
}

/*
SAÍDA:
Red Potion: [████░░░░░░] 2s
Orange Potion: [██████████] PRONTO!
*/
```

---

## 💫 Buffs e Status Changes

### sc_start - Aplicar Buff/Debuff

```javascript
//═══════════════════════════════════════════════════════════
// SINTAXE: sc_start
//═══════════════════════════════════════════════════════════

sc_start <status_type>, <duration_ms>, <value>;

// PARÂMETROS:
// status_type = Tipo do status (SC_*)
// duration_ms = Duração em MILISSEGUNDOS (1000 = 1 segundo)
// value = Valor do efeito (depende do status)

//═══════════════════════════════════════════════════════════
// EXEMPLO 1: Aumentar ATK
//═══════════════════════════════════════════════════════════

sc_start SC_INCATKRATE, 300000, 20;
// SC_INCATKRATE = Aumenta ATK%
// 300000 ms = 5 minutos (300000 / 1000 = 300s)
// 20 = +20% ATK

dispbottom "ATK aumentado em 20% por 5 minutos!";
specialeffect2 EF_POTION_BERSERK;

//═══════════════════════════════════════════════════════════
// EXEMPLO 2: Aumentar velocidade
//═══════════════════════════════════════════════════════════

sc_start SC_INCREASEAGI, 240000, 10;
// SC_INCREASEAGI = Increase AGI (como a skill)
// 240000 ms = 4 minutos
// 10 = Level do buff (1-10)

dispbottom "Velocidade aumentada!";
specialeffect2 EF_INCAGILITY;

//═══════════════════════════════════════════════════════════
// EXEMPLO 3: Regeneração contínua
//═══════════════════════════════════════════════════════════

sc_start SC_FOOD_STR, 1200000, 10;
// SC_FOOD_STR = Buff de comida (STR)
// 1200000 ms = 20 minutos
// 10 = +10 STR

dispbottom "Você se sente mais forte! (+10 STR)";

//═══════════════════════════════════════════════════════════
// EXEMPLO 4: Múltiplos buffs
//═══════════════════════════════════════════════════════════

// Potion Super Buff
sc_start SC_INCATKRATE, 300000, 30;    // +30% ATK
sc_start SC_INCMATKRATE, 300000, 30;   // +30% MATK
sc_start SC_INCDEFRATE, 300000, 20;    // +20% DEF
sc_start SC_INCMDEFRATE, 300000, 20;   // +20% MDEF

dispbottom "SUPER BUFF ATIVADO!";
specialeffect2 EF_BLESSING;

//═══════════════════════════════════════════════════════════
// STATUS TYPES COMUNS
//═══════════════════════════════════════════════════════════

/*
┌────────────────────────┬──────────────────────────────┐
│ STATUS TYPE            │ EFEITO                       │
├────────────────────────┼──────────────────────────────┤
│ SC_INCATKRATE          │ +X% ATK                      │
│ SC_INCMATKRATE         │ +X% MATK                     │
│ SC_INCDEFRATE          │ +X% DEF                      │
│ SC_INCMDEFRATE         │ +X% MDEF                     │
│ SC_INCHITRATE          │ +X% HIT                      │
│ SC_INCFLEERATE         │ +X% FLEE                     │
│ SC_INCCRITICALRATE     │ +X% Critical                 │
│ SC_INCASPDRATE         │ +X% ASPD                     │
│ SC_SPEEDUP1            │ Aumenta velocidade movimento │
│ SC_INCREASEAGI         │ Buff Increase AGI            │
│ SC_BLESSING            │ Buff Blessing                │
│ SC_ANGELUS             │ Buff Angelus                 │
│ SC_IMPOSITIO           │ Buff Impositio Manus         │
│ SC_FOOD_STR            │ Buff comida (+STR)           │
│ SC_FOOD_AGI            │ Buff comida (+AGI)           │
│ SC_FOOD_VIT            │ Buff comida (+VIT)           │
│ SC_FOOD_INT            │ Buff comida (+INT)           │
│ SC_FOOD_DEX            │ Buff comida (+DEX)           │
│ SC_FOOD_LUK            │ Buff comida (+LUK)           │
└────────────────────────┴──────────────────────────────┘
*/
```

---

## 🎓 Projeto Completo: Sistema de Poções Avançado

```javascript
//═══════════════════════════════════════════════════════════
// PROJETO: ADVANCED POTION SYSTEM
// Sistema completo de poções com cooldowns, buffs e validações
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Mestre de Poções	4_F_SISTER	{
	
	mes "[Mestre de Poções]";
	mes "^FFD700╔══════════════════════════╗^000000";
	mes "^FFD700║  POTION MASTER           ║^000000";
	mes "^FFD700╚══════════════════════════╝^000000";
	mes " ";
	mes "Vendo poções especiais!";
	mes "Cada uma com efeitos únicos!";
	next;
	
	while(1) {
		mes "[Mestre]";
		mes "O que deseja?";
		
		switch(select("Catálogo:Comprar:Usar Poção:Cooldowns:Info:Sair")) {
		case 1:
			callsub(S_ShowCatalog);
			break;
		case 2:
			callsub(S_BuyPotion);
			break;
		case 3:
			callsub(S_UsePotion);
			break;
		case 4:
			callsub(S_ShowCooldowns);
			break;
		case 5:
			callsub(S_Info);
			break;
		case 6:
			mes "[Mestre]";
			mes "Volte sempre!";
			close;
		}
	}
	end;

//═══════════════════════════════════════════════════════════
// SUB: Catálogo
//═══════════════════════════════════════════════════════════

S_ShowCatalog:
	mes "[Catálogo de Poções]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	next;
	
	mes "[1. Poção de Cura Rápida]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Efeito:^000000 Cura 500 HP";
	mes "^FFD700Cooldown:^000000 3 segundos";
	mes "^777777Preço: 1,000z^000000";
	next;
	
	mes "[2. Poção de Energia]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Efeito:^000000 Recupera 300 SP";
	mes "^FFD700Cooldown:^000000 5 segundos";
	mes "^777777Preço: 1,500z^000000";
	next;
	
	mes "[3. Poção Completa]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Efeito:^000000 Cura 100% HP/SP";
	mes "^FFD700Cooldown:^000000 60 segundos";
	mes "^777777Preço: 10,000z^000000";
	next;
	
	mes "[4. Poção de Força]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Efeito:^000000 +20% ATK por 5 min";
	mes "^FFD700Cooldown:^000000 10 minutos";
	mes "^777777Preço: 5,000z^000000";
	next;
	
	mes "[5. Elixir Místico]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Efeito:^000000";
	mes "• Cura 100% HP/SP";
	mes "• +30% ATK/MATK por 10 min";
	mes "• +20% DEF/MDEF por 10 min";
	mes "^FFD700Cooldown:^000000 30 minutos";
	mes "^777777Preço: 50,000z^000000";
	next;
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Comprar
//═══════════════════════════════════════════════════════════

S_BuyPotion:
	mes "[Comprar Poção]";
	mes "Qual poção deseja?";
	
	switch(select("Cura Rápida (1k):Energia (1.5k):Completa (10k):Força (5k):Elixir (50k):Cancelar")) {
	case 1:
		.@id = 501;
		.@price = 1000;
		.@name$ = "Poção de Cura Rápida";
		break;
	case 2:
		.@id = 502;
		.@price = 1500;
		.@name$ = "Poção de Energia";
		break;
	case 3:
		.@id = 503;
		.@price = 10000;
		.@name$ = "Poção Completa";
		break;
	case 4:
		.@id = 505;
		.@price = 5000;
		.@name$ = "Poção de Força";
		break;
	case 5:
		.@id = 506;
		.@price = 50000;
		.@name$ = "Elixir Místico";
		break;
	case 6:
		return;
	}
	
	mes "[Comprar]";
	mes "Quantidade? (1-100)";
	input .@amount, 1, 100;
	
	.@total = .@price * .@amount;
	
	mes "[Comprar]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Item: ^00FF00" + .@name$ + "^000000";
	mes "Quantidade: " + .@amount;
	mes "Total: ^FFD700" + .@total + "z^000000";
	next;
	
	if (select("Confirmar:Cancelar") == 2) {
		mes "Compra cancelada.";
		next;
		return;
	}
	
	// Validações
	if (Zeny < .@total) {
		mes "[Mestre]";
		mes "^FF0000Zeny insuficiente!^000000";
		mes " ";
		mes "Necessário: " + .@total + "z";
		mes "Você tem: " + Zeny + "z";
		next;
		return;
	}
	
	if (!checkweight(.@id, .@amount)) {
		mes "[Mestre]";
		mes "^FF0000Peso insuficiente!^000000";
		next;
		return;
	}
	
	// Transação
	Zeny -= .@total;
	getitem .@id, .@amount;
	
	mes "[Mestre]";
	mes "^00FF00Compra realizada!^000000";
	mes " ";
	mes "Você recebeu:";
	mes .@amount + "x " + .@name$;
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Usar Poção
//═══════════════════════════════════════════════════════════

S_UsePotion:
	mes "[Usar Poção]";
	mes "Qual poção usar?";
	next;
	
	// Verificar quais poções o player tem
	cleararray .@has_potions[0], 0, 10;
	.@potion_count = 0;
	
	setarray .@potion_ids[0], 501, 502, 503, 505, 506;
	setarray .@potion_names$[0],
		"Cura Rápida",
		"Energia",
		"Completa",
		"Força",
		"Elixir Místico";
	
	.@menu$ = "";
	
	for (.@i = 0; .@i < getarraysize(.@potion_ids); .@i++) {
		.@count = countitem(.@potion_ids[.@i]);
		
		if (.@count > 0) {
			.@menu$ += .@potion_names$[.@i] + " (x" + .@count + "):";
			.@has_potions[.@potion_count] = .@potion_ids[.@i];
			.@potion_count++;
		}
	}
	
	if (.@potion_count == 0) {
		mes "[Usar]";
		mes "^FF0000Você não tem poções!^000000";
		next;
		return;
	}
	
	.@menu$ += "Cancelar";
	
	.@choice = select(.@menu$) - 1;
	
	if (.@choice >= .@potion_count) {
		next;
		return;
	}
	
	.@potion_id = .@has_potions[.@choice];
	
	// Aplicar efeito baseado no ID
	callsub(S_ApplyPotionEffect, .@potion_id);
	
	next;
	return;

//───────────────────────────────────────────────────────────
// SUB AUXILIAR: Aplicar Efeito
//───────────────────────────────────────────────────────────

S_ApplyPotionEffect:
	.@potion_id = getarg(0);
	
	switch (.@potion_id) {
	case 501:  // Cura Rápida
		// Verificar cooldown
		if (#cd_501 > gettimetick(2)) {
			.@wait = #cd_501 - gettimetick(2);
			mes "[Usar]";
			mes "^FF0000Aguarde " + .@wait + " segundos!^000000";
			return;
		}
		
		// Aplicar
		itemheal 500, 0;
		delitem 501, 1;
		#cd_501 = gettimetick(2) + 3;
		
		mes "[Usar]";
		mes "^00FF00Curou 500 HP!^000000";
		specialeffect2 EF_HEAL;
		break;
		
	case 502:  // Energia
		if (#cd_502 > gettimetick(2)) {
			.@wait = #cd_502 - gettimetick(2);
			mes "[Usar]";
			mes "^FF0000Aguarde " + .@wait + " segundos!^000000";
			return;
		}
		
		itemheal 0, 300;
		delitem 502, 1;
		#cd_502 = gettimetick(2) + 5;
		
		mes "[Usar]";
		mes "^00FF00Recuperou 300 SP!^000000";
		specialeffect2 EF_HEAL;
		break;
		
	case 503:  // Completa
		if (#cd_503 > gettimetick(2)) {
			.@wait = #cd_503 - gettimetick(2);
			mes "[Usar]";
			mes "^FF0000Aguarde " + .@wait + " segundos!^000000";
			return;
		}
		
		percentheal 100, 100;
		delitem 503, 1;
		#cd_503 = gettimetick(2) + 60;
		
		mes "[Usar]";
		mes "^00FF00HP/SP completamente recuperados!^000000";
		specialeffect2 EF_HEAL3;
		break;
		
	case 505:  // Força
		if (#cd_505 > gettimetick(2)) {
			.@wait = #cd_505 - gettimetick(2);
			.@minutes = .@wait / 60;
			.@seconds = .@wait % 60;
			mes "[Usar]";
			mes "^FF0000Aguarde " + .@minutes + "m " + .@seconds + "s!^000000";
			return;
		}
		
		sc_start SC_INCATKRATE, 300000, 20;
		delitem 505, 1;
		#cd_505 = gettimetick(2) + 600;
		
		mes "[Usar]";
		mes "^FFD700+20% ATK por 5 minutos!^000000";
		specialeffect2 EF_POTION_BERSERK;
		break;
		
	case 506:  // Elixir Místico
		if (#cd_506 > gettimetick(2)) {
			.@wait = #cd_506 - gettimetick(2);
			.@minutes = .@wait / 60;
			mes "[Usar]";
			mes "^FF0000Aguarde " + .@minutes + " minutos!^000000";
			return;
		}
		
		// Cura completa
		percentheal 100, 100;
		
		// Múltiplos buffs
		sc_start SC_INCATKRATE, 600000, 30;
		sc_start SC_INCMATKRATE, 600000, 30;
		sc_start SC_INCDEFRATE, 600000, 20;
		sc_start SC_INCMDEFRATE, 600000, 20;
		
		delitem 506, 1;
		#cd_506 = gettimetick(2) + 1800;
		
		mes "[Usar]";
		mes "^FF0000ELIXIR MÍSTICO ATIVADO!^000000";
		mes " ";
		mes "^00FF00Efeitos:^000000";
		mes "• HP/SP: 100%";
		mes "• ATK/MATK: +30%";
		mes "• DEF/MDEF: +20%";
		mes "• Duração: 10 minutos";
		
		specialeffect2 EF_BLESSING;
		specialeffect2 EF_ANGELUS;
		
		announce strcharinfo(0) + " usou Elixir Místico!", bc_self;
		break;
	}
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Mostrar Cooldowns
//═══════════════════════════════════════════════════════════

S_ShowCooldowns:
	mes "[Cooldowns Ativos]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	.@has_cd = 0;
	
	// Verificar cada poção
	setarray .@cd_vars[0], #cd_501, #cd_502, #cd_503, #cd_505, #cd_506;
	setarray .@cd_names$[0],
		"Cura Rápida",
		"Energia",
		"Completa",
		"Força",
		"Elixir Místico";
	setarray .@cd_max[0], 3, 5, 60, 600, 1800;
	
	for (.@i = 0; .@i < getarraysize(.@cd_vars); .@i++) {
		if (.@cd_vars[.@i] > gettimetick(2)) {
			.@remaining = .@cd_vars[.@i] - gettimetick(2);
			
			// Formatar tempo
			if (.@remaining >= 60) {
				.@minutes = .@remaining / 60;
				.@seconds = .@remaining % 60;
				.@time$ = .@minutes + "m " + .@seconds + "s";
			}
			else {
				.@time$ = .@remaining + "s";
			}
			
			// Criar barra
			.@percent = (.@remaining * 100) / .@cd_max[.@i];
			.@bars = (100 - .@percent) / 10;
			.@bar$ = "";
			
			for (.@j = 0; .@j < 10; .@j++) {
				.@bar$ += (.@j < .@bars) ? "█" : "░";
			}
			
			mes "^FFD700" + .@cd_names$[.@i] + ":^000000";
			mes "[" + .@bar$ + "] " + .@time$;
			mes " ";
			
			.@has_cd = 1;
		}
	}
	
	if (!.@has_cd) {
		mes "^00FF00Nenhum cooldown ativo!^000000";
		mes "Todas as poções estão prontas!";
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Informações
//═══════════════════════════════════════════════════════════

S_Info:
	mes "[Sistema de Cooldown]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Cada poção tem um ^FFD700cooldown^000000";
	mes "individual (tempo de recarga).";
	next;
	
	mes "[Info]";
	mes "Isso significa que você pode:";
	mes " ";
	mes "^00FF00✓^000000 Usar poções diferentes";
	mes "   simultaneamente";
	mes " ";
	mes "^FF0000✗^000000 Usar a MESMA poção";
	mes "   antes do cooldown acabar";
	next;
	
	mes "[Info]";
	mes "^FFD700Exemplo:^000000";
	mes " ";
	mes "1. Usa Cura Rápida (CD: 3s)";
	mes "2. Imediatamente usa Energia (OK!)";
	mes "3. Tenta Cura Rápida de novo";
	mes "   → BLOQUEADO até CD acabar";
	next;
	
	mes "[Info]";
	mes "Use o menu ^00FF00Cooldowns^000000 para";
	mes "ver quais poções estão prontas!";
	next;
	
	return;
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **itemheal** - Cura HP/SP em valores fixos  
✅ **percentheal** - Cura HP/SP em porcentagem  
✅ **recovery** - Cura direta (para NPCs)  
✅ **Cooldowns** - Sistema de tempo de recarga  
✅ **sc_start** - Aplicar buffs/debuffs temporários  
✅ **Sistema completo** - Poções com efeitos variados  
✅ **Validações** - Peso, cooldown, materiais  
✅ **Feedback visual** - Barras de progresso, efeitos  

### Checklist de Maestria

- [ ] Entendo a diferença entre itemheal e percentheal?
- [ ] Sei implementar cooldowns individuais?
- [ ] Uso sc_start para buffs temporários?
- [ ] Valido cooldowns ANTES de aplicar efeitos?
- [ ] Implemento feedback visual adequado?
- [ ] Crio barras de progresso para cooldowns?
- [ ] Sei quando usar cada tipo de cura?

### Erros Comuns

```javascript
// ❌ ERRO 1: Cooldown compartilhado
#cooldown = gettimetick(2) + 3;
// Todas as poções usam a mesma variável!

// ✅ CORRETO:
#cooldown_501 = gettimetick(2) + 3;
#cooldown_502 = gettimetick(2) + 5;

// ❌ ERRO 2: Não consumir o item
itemheal 100, 0;
// Item usado mas não removido!

// ✅ CORRETO:
itemheal 100, 0;
delitem 501, 1;

// ❌ ERRO 3: Duração em segundos (errado!)
sc_start SC_INCATKRATE, 300, 20;
// 300 segundos? NÃO! É em milissegundos!

// ✅ CORRETO:
sc_start SC_INCATKRATE, 300000, 20;
// 300000 ms = 300 segundos = 5 minutos

// ❌ ERRO 4: Iniciar cooldown ANTES de verificar
#cd_501 = gettimetick(2) + 3;
if (#cd_501 > gettimetick(2)) {
	// Sempre vai estar em cooldown!
}

// ✅ CORRETO:
if (#cd_501 > gettimetick(2)) {
	// Verificar primeiro
	end;
}
// Depois iniciar
#cd_501 = gettimetick(2) + 3;
```

---

**[→ Próxima Aula: Sistemas de Loot](aula-08-loot.md)**

[← Aula Anterior](aula-06-refino.md) | [Voltar ao Módulo](README.md)
