# Aula 05: Equipamentos e Slots

## 🎯 Objetivo da Aula

Dominar completamente o sistema de equipamentos do rAthena, aprendendo a verificar, manipular e gerenciar todos os slots de equipamento, incluindo detecção de refino, cartas e criação de sistemas inteligentes de gerenciamento.

**Duração estimada:** 2h30  
**Nível:** Intermediário  
**Pré-requisito:** Aula 04 (getinventorylist)

---

## 📖 Sistema de Equipamentos

### Analogia do Mundo Real

```
BONECO DE RPG:

Você tem slots para equipar:
├─ Cabeça (chapéu)
├─ Corpo (armadura)
├─ Mãos (armas/escudo)
├─ Pés (sapatos)
└─ Acessórios (anéis)

RAGNAROK = Mesma estrutura!
Cada slot tem um código (EQP_*)
```

---

## 🎮 Slots de Equipamento (EQP Constantes)

### Tabela Completa de Slots

```javascript
//═══════════════════════════════════════════════════════════
// CONSTANTES DE LOCALIZAÇÃO DE EQUIPAMENTO
//═══════════════════════════════════════════════════════════

/*
┌──────────────────────────┬────────┬──────────────────────┐
│ CONSTANTE                │ VALOR  │ DESCRIÇÃO            │
├──────────────────────────┼────────┼──────────────────────┤
│ EQP_HEAD_LOW             │ 1      │ Boca/Lower Head      │
│ EQP_HAND_R               │ 2      │ Mão Direita          │
│ EQP_GARMENT              │ 4      │ Manto/Capa           │
│ EQP_ACC_L                │ 8      │ Acessório Esquerdo   │
│ EQP_ARMOR                │ 16     │ Armadura/Corpo       │
│ EQP_HAND_L               │ 32     │ Mão Esquerda/Escudo  │
│ EQP_SHOES                │ 64     │ Sapatos/Botas        │
│ EQP_ACC_R                │ 128    │ Acessório Direito    │
│ EQP_HEAD_TOP             │ 256    │ Topo da Cabeça       │
│ EQP_HEAD_MID             │ 512    │ Meio da Cabeça       │
│ EQP_COSTUME_HEAD_TOP     │ 1024   │ Visual Cabeça Topo   │
│ EQP_COSTUME_HEAD_MID     │ 2048   │ Visual Cabeça Meio   │
│ EQP_COSTUME_HEAD_LOW     │ 4096   │ Visual Cabeça Baixo  │
│ EQP_COSTUME_GARMENT      │ 8192   │ Visual Manto         │
│ EQP_AMMO                 │ 32768  │ Munição/Flechas      │
│ EQP_SHADOW_ARMOR         │ 65536  │ Shadow Armadura      │
│ EQP_SHADOW_WEAPON        │ 131072 │ Shadow Arma          │
│ EQP_SHADOW_SHIELD        │ 262144 │ Shadow Escudo        │
│ EQP_SHADOW_SHOES         │ 524288 │ Shadow Sapatos       │
│ EQP_SHADOW_ACC_R         │1048576 │ Shadow Acessório D   │
│ EQP_SHADOW_ACC_L         │2097152 │ Shadow Acessório E   │
└──────────────────────────┴────────┴──────────────────────┘
*/

//═══════════════════════════════════════════════════════════
// VISUALIZAÇÃO DO PERSONAGEM
//═══════════════════════════════════════════════════════════

/*
        [EQP_HEAD_TOP]  ← Topo
        [EQP_HEAD_MID]  ← Meio
        [EQP_HEAD_LOW]  ← Boca
              |
    [EQP_GARMENT]       ← Manto (atrás)
              |
      [EQP_ARMOR]       ← Corpo
        /     \
 [EQP_HAND_L] [EQP_HAND_R]  ← Mãos
              |
      [EQP_SHOES]       ← Pés

[EQP_ACC_L]  [EQP_ACC_R]    ← Acessórios
*/
```

---

## 🔍 Comandos de Verificação

### 1. getequipid - Obter ID do Item Equipado

```javascript
//═══════════════════════════════════════════════════════════
// SINTAXE: getequipid
//═══════════════════════════════════════════════════════════

.@item_id = getequipid(<slot>);

// RETORNA:
// - ID do item (> 0) se houver algo equipado
// - -1 se o slot estiver vazio
// - 0 em caso de erro

//═══════════════════════════════════════════════════════════
// EXEMPLO 1: Verificar arma
//═══════════════════════════════════════════════════════════

.@weapon_id = getequipid(EQP_HAND_R);

if (.@weapon_id > 0) {
	.@name$ = getitemname(.@weapon_id);
	mes "Arma equipada: " + .@name$;
}
else {
	mes "Você não tem arma equipada.";
}

//═══════════════════════════════════════════════════════════
// EXEMPLO 2: Verificar todos os equipamentos principais
//═══════════════════════════════════════════════════════════

mes "[Seus Equipamentos]";
mes "━━━━━━━━━━━━━━━━━━━━━━━━";
mes " ";

// Verificar cada slot
.@weapon = getequipid(EQP_HAND_R);
.@shield = getequipid(EQP_HAND_L);
.@armor = getequipid(EQP_ARMOR);
.@shoes = getequipid(EQP_SHOES);

mes "^00FF00Arma:^000000 " + ((.@weapon > 0) ? getitemname(.@weapon) : "(Vazio)");
mes "^00FF00Escudo:^000000 " + ((.@shield > 0) ? getitemname(.@shield) : "(Vazio)");
mes "^00FF00Armadura:^000000 " + ((.@armor > 0) ? getitemname(.@armor) : "(Vazio)");
mes "^00FF00Sapatos:^000000 " + ((.@shoes > 0) ? getitemname(.@shoes) : "(Vazio)");

//═══════════════════════════════════════════════════════════
// EXEMPLO 3: Verificar usando arrays
//═══════════════════════════════════════════════════════════

setarray .@slots[0],
	EQP_HEAD_TOP,
	EQP_ARMOR,
	EQP_HAND_R,
	EQP_HAND_L,
	EQP_SHOES;

setarray .@names$[0],
	"Cabeça",
	"Armadura",
	"Arma",
	"Escudo",
	"Sapatos";

mes "[Verificação Completa]";
mes " ";

for (.@i = 0; .@i < getarraysize(.@slots); .@i++) {
	.@id = getequipid(.@slots[.@i]);
	
	mes "^FFD700" + .@names$[.@i] + ":^000000";
	
	if (.@id > 0) {
		mes "  " + getitemname(.@id);
	}
	else {
		mes "  ^777777(Vazio)^000000";
	}
}
```

### 2. getequipname - Nome Direto (Shortcut)

```javascript
//═══════════════════════════════════════════════════════════
// SINTAXE: getequipname
//═══════════════════════════════════════════════════════════

.@name$ = getequipname(<slot>);

// RETORNA:
// - Nome do item equipado
// - String vazia se slot vazio

//═══════════════════════════════════════════════════════════
// COMPARAÇÃO: getequipid vs getequipname
//═══════════════════════════════════════════════════════════

// MÉTODO 1: Com getequipid (2 passos)
.@id = getequipid(EQP_ARMOR);
.@name$ = getitemname(.@id);

// MÉTODO 2: Com getequipname (1 passo)
.@name$ = getequipname(EQP_ARMOR);

// AMBOS retornam o mesmo resultado!

//═══════════════════════════════════════════════════════════
// EXEMPLO: Uso prático
//═══════════════════════════════════════════════════════════

mes "[Equipamentos]";
mes "Armadura: " + getequipname(EQP_ARMOR);
mes "Sapatos: " + getequipname(EQP_SHOES);
mes "Manto: " + getequipname(EQP_GARMENT);

// IMPORTANTE: Use getequipid quando precisar do ID!
// Use getequipname apenas quando precisar do nome.
```

### 3. getequiprefinerycnt - Nível de Refino

```javascript
//═══════════════════════════════════════════════════════════
// SINTAXE: getequiprefinerycnt
//═══════════════════════════════════════════════════════════

.@refine = getequiprefinerycnt(<slot>);

// RETORNA:
// - Nível de refino (0-10 ou mais)
// - 0 se não tiver refino OU se slot estiver vazio

//═══════════════════════════════════════════════════════════
// EXEMPLO 1: Verificar refino da arma
//═══════════════════════════════════════════════════════════

.@refine = getequiprefinerycnt(EQP_HAND_R);
.@weapon = getequipid(EQP_HAND_R);

if (.@weapon > 0) {
	.@name$ = getitemname(.@weapon);
	
	if (.@refine > 0) {
		mes "Sua arma: ^FFD700+" + .@refine + " " + .@name$ + "^000000";
	}
	else {
		mes "Sua arma: " + .@name$ + " (sem refino)";
	}
}
else {
	mes "Você não tem arma equipada.";
}

//═══════════════════════════════════════════════════════════
// EXEMPLO 2: Calcular refino total
//═══════════════════════════════════════════════════════════

mes "[Refino Total]";
mes " ";

.@total_refine = 0;

// Slots que podem ser refinados
setarray .@slots[0],
	EQP_HEAD_TOP,
	EQP_ARMOR,
	EQP_HAND_R,
	EQP_HAND_L,
	EQP_GARMENT,
	EQP_SHOES;

for (.@i = 0; .@i < getarraysize(.@slots); .@i++) {
	.@refine = getequiprefinerycnt(.@slots[.@i]);
	.@total_refine += .@refine;
	
	if (.@refine > 0) {
		.@name$ = getequipname(.@slots[.@i]);
		mes "• +" + .@refine + " " + .@name$;
	}
}

mes " ";
mes "^FFD700Refino Total: +" + .@total_refine + "^000000";

//═══════════════════════════════════════════════════════════
// EXEMPLO 3: Bônus por refino alto
//═══════════════════════════════════════════════════════════

.@weapon_refine = getequiprefinerycnt(EQP_HAND_R);

mes "[Quest: Arma Poderosa]";
mes " ";

if (.@weapon_refine >= 7) {
	mes "^00FF00Sua arma está +" + .@weapon_refine + "!^000000";
	mes "Você é elegível para a quest!";
	next;
	
	// Dar recompensa
	getitem 501, 100;
	mes "Recompensa: 100 Red Potions!";
}
else {
	mes "Você precisa de uma arma +7 ou superior.";
	mes "Sua arma: +" + .@weapon_refine;
}
```

### 4. isequipped - Verificar Item/Carta Equipada

```javascript
//═══════════════════════════════════════════════════════════
// SINTAXE: isequipped
//═══════════════════════════════════════════════════════════

isequipped(<item_id>)
isequipped(<item_id1>, <item_id2>, ...)

// RETORNA:
// - 1 (true) se TODOS os itens/cartas estiverem equipados
// - 0 (false) caso contrário

//═══════════════════════════════════════════════════════════
// IMPORTANTE: Detecta tanto equipamentos quanto cartas!
//═══════════════════════════════════════════════════════════

//═══════════════════════════════════════════════════════════
// EXEMPLO 1: Verificar carta específica
//═══════════════════════════════════════════════════════════

if (isequipped(4001)) {  // Poring Card
	mes "^00FF00Você tem Poring Card equipada!^000000";
	mes "Bônus: LUK +2, FLEE +1";
}
else {
	mes "Você não tem Poring Card equipada.";
}

//═══════════════════════════════════════════════════════════
// EXEMPLO 2: Combo de cartas (2 cartas)
//═══════════════════════════════════════════════════════════

if (isequipped(4001, 4002)) {  // Poring + Fabre
	mes "^FFD700COMBO ATIVADO!^000000";
	mes "Poring + Fabre Card";
	mes " ";
	mes "Bônus Especial:";
	mes "ATK +10, MATK +10";
	
	// Aplicar bônus (exemplo)
	// bonus bAtk, 10;
	// bonus bMatk, 10;
}

//═══════════════════════════════════════════════════════════
// EXEMPLO 3: Verificar set completo
//═══════════════════════════════════════════════════════════

// Set Eden (exemplo)
if (isequipped(13041, 2589, 2424, 2115)) {
	// Arma + Armadura + Sapatos + Escudo
	mes "^00FF00SET COMPLETO EDEN!^000000";
	mes " ";
	mes "Bônus de Set:";
	mes "• HP +1000";
	mes "• DEF +50";
	mes "• FLEE +10";
}

//═══════════════════════════════════════════════════════════
// EXEMPLO 4: Quest que requer equipamento específico
//═══════════════════════════════════════════════════════════

mes "[Guarda Real]";
mes "Apenas membros com o Set Real";
mes "podem entrar no castelo!";
next;

// Verificar set
.@has_helm = isequipped(5024);   // Crown
.@has_armor = isequipped(2353);  // Holy Robe
.@has_shoes = isequipped(2428);  // Shoes

if (.@has_helm && .@has_armor && .@has_shoes) {
	mes "[Guarda]";
	mes "^00FF00Identificado! Pode entrar!^000000";
	warp "prt_castle", 100, 100;
	close;
}
else {
	mes "[Guarda]";
	mes "^FF0000Você não tem o Set Real completo!^000000";
	mes " ";
	mes "Faltam:";
	if (!.@has_helm) mes "• Crown";
	if (!.@has_armor) mes "• Holy Robe";
	if (!.@has_shoes) mes "• Shoes";
	close;
}
```

### 5. isequippedcnt - Contar Itens/Cartas

```javascript
//═══════════════════════════════════════════════════════════
// SINTAXE: isequippedcnt
//═══════════════════════════════════════════════════════════

.@count = isequippedcnt(<item_id1>, <item_id2>, ...);

// RETORNA:
// - Quantos dos itens listados estão equipados

//═══════════════════════════════════════════════════════════
// EXEMPLO 1: Contar cartas de uma lista
//═══════════════════════════════════════════════════════════

// Contar quantas dessas cartas estão equipadas
.@count = isequippedcnt(4001, 4002, 4003, 4004);
// Poring, Fabre, Pupa, Drops

mes "[Análise de Cartas]";
mes "Você tem ^00FF00" + .@count + "^000000 cartas";
mes "da série Básica equipadas!";

//═══════════════════════════════════════════════════════════
// EXEMPLO 2: Bônus progressivo
//═══════════════════════════════════════════════════════════

.@card_count = isequippedcnt(4001, 4002, 4003);

mes "[Bônus Progressivo]";
mes " ";
mes "Cartas equipadas: " + .@card_count;
mes " ";

switch (.@card_count) {
case 0:
	mes "Sem bônus.";
	break;
case 1:
	mes "^00FF00Bônus 1:^000000 ATK +5";
	break;
case 2:
	mes "^FFD700Bônus 2:^000000 ATK +15, DEF +5";
	break;
case 3:
	mes "^FF0000BÔNUS MÁXIMO!^000000";
	mes "ATK +30, DEF +15, HP +500";
	break;
}

//═══════════════════════════════════════════════════════════
// EXEMPLO 3: Sistema de ranking
//═══════════════════════════════════════════════════════════

// Lista de cartas raras
.@rare_count = isequippedcnt(4302, 4128, 4148, 4131);
// MVPs cards

mes "[Ranking de Poder]";
mes " ";

if (.@rare_count >= 3) {
	mes "Rank: ^FF0000S (Lendário)^000000";
}
else if (.@rare_count == 2) {
	mes "Rank: ^FFD700A (Épico)^000000";
}
else if (.@rare_count == 1) {
	mes "Rank: ^00FF00B (Raro)^000000";
}
else {
	mes "Rank: ^777777C (Comum)^000000";
}

mes "MVPs equipados: " + .@rare_count;
```

---

## ⚙️ Comandos de Manipulação

### equip - Equipar Item

```javascript
//═══════════════════════════════════════════════════════════
// SINTAXE: equip
//═══════════════════════════════════════════════════════════

equip <item_id>;

// Equipa o item automaticamente no slot correto

//═══════════════════════════════════════════════════════════
// EXEMPLO 1: Equipar armadura
//═══════════════════════════════════════════════════════════

if (countitem(2301) > 0) {  // Cotton Shirt
	equip 2301;
	mes "Cotton Shirt equipada!";
}
else {
	mes "Você não tem Cotton Shirt!";
}

//═══════════════════════════════════════════════════════════
// EXEMPLO 2: Trocar arma automaticamente
//═══════════════════════════════════════════════════════════

mes "[NPC]";
mes "Vou te dar uma Sword e equipá-la!";
next;

// Dar item
getitem 1101, 1;  // Sword

// Equipar automaticamente
equip 1101;

mes "[NPC]";
mes "^00FF00Sword equipada automaticamente!^000000";

//═══════════════════════════════════════════════════════════
// EXEMPLO 3: Verificar se já tem algo equipado
//═══════════════════════════════════════════════════════════

.@current_weapon = getequipid(EQP_HAND_R);

if (.@current_weapon > 0) {
	mes "Você já tem arma equipada:";
	mes getitemname(.@current_weapon);
	mes " ";
	mes "Deseja trocar por Sword?";
	next;
	
	if (select("Sim:Não") == 2) {
		close;
	}
}

// Equipar nova arma (desequipa a antiga automaticamente)
if (countitem(1101) > 0) {
	equip 1101;
	mes "Sword equipada!";
}
```

### unequip - Desequipar Slot

```javascript
//═══════════════════════════════════════════════════════════
// SINTAXE: unequip
//═══════════════════════════════════════════════════════════

unequip <slot>;

// Remove o item do slot especificado

//═══════════════════════════════════════════════════════════
// EXEMPLO 1: Remover arma
//═══════════════════════════════════════════════════════════

if (getequipid(EQP_HAND_R) > 0) {
	unequip EQP_HAND_R;
	mes "Arma removida!";
}
else {
	mes "Você não tem arma equipada.";
}

//═══════════════════════════════════════════════════════════
// EXEMPLO 2: Remover todos os equipamentos
//═══════════════════════════════════════════════════════════

mes "[NPC]";
mes "Vou remover todos os seus equipamentos!";
next;

setarray .@slots[0],
	EQP_HEAD_TOP,
	EQP_HEAD_MID,
	EQP_HEAD_LOW,
	EQP_ARMOR,
	EQP_HAND_R,
	EQP_HAND_L,
	EQP_GARMENT,
	EQP_SHOES,
	EQP_ACC_R,
	EQP_ACC_L;

.@removed = 0;

for (.@i = 0; .@i < getarraysize(.@slots); .@i++) {
	if (getequipid(.@slots[.@i]) > 0) {
		unequip .@slots[.@i];
		.@removed++;
	}
}

mes "[NPC]";
mes "Removidos: " + .@removed + " equipamentos!";

//═══════════════════════════════════════════════════════════
// EXEMPLO 3: Quest que requer remover equipamentos
//═══════════════════════════════════════════════════════════

mes "[Monge]";
mes "Para entrar no templo sagrado,";
mes "você deve remover suas armas.";
next;

.@weapon = getequipid(EQP_HAND_R);
.@shield = getequipid(EQP_HAND_L);

if (.@weapon > 0 || .@shield > 0) {
	mes "[Monge]";
	mes "Vou guardar suas armas.";
	next;
	
	// Salvar o que estava equipado
	#temp_weapon = .@weapon;
	#temp_shield = .@shield;
	
	// Remover
	if (.@weapon > 0) unequip EQP_HAND_R;
	if (.@shield > 0) unequip EQP_HAND_L;
	
	mes "[Monge]";
	mes "Pronto! Pode entrar.";
	warp "temple", 100, 100;
	close;
}

mes "[Monge]";
mes "Você já está desarmado. Entre!";
close;
```

---

## 🎓 Projeto Completo: Equipment Manager

```javascript
//═══════════════════════════════════════════════════════════
// PROJETO: EQUIPMENT MANAGER
// Sistema completo de gerenciamento de equipamentos
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Gerente de Equipamentos	4_M_SMITH	{
	
	mes "[Gerente de Equipamentos]";
	mes "^FFD700╔══════════════════════════╗^000000";
	mes "^FFD700║  EQUIPMENT MANAGER       ║^000000";
	mes "^FFD700╚══════════════════════════╝^000000";
	mes " ";
	mes "Gerenciamento completo";
	mes "dos seus equipamentos!";
	next;
	
	while(1) {
		mes "[Gerente]";
		mes "O que deseja fazer?";
		
		switch(select("Ver Equipados:Análise de Refino:Verificar Cartas:Trocar Rápido:Remover Tudo:Estatísticas:Sair")) {
		case 1:
			callsub(S_ShowEquipped);
			break;
		case 2:
			callsub(S_RefineAnalysis);
			break;
		case 3:
			callsub(S_CardCheck);
			break;
		case 4:
			callsub(S_QuickSwap);
			break;
		case 5:
			callsub(S_RemoveAll);
			break;
		case 6:
			callsub(S_Statistics);
			break;
		case 7:
			mes "[Gerente]";
			mes "Até logo!";
			close;
		}
	}
	end;

//═══════════════════════════════════════════════════════════
// SUB: Ver Equipados
//═══════════════════════════════════════════════════════════

S_ShowEquipped:
	mes "[Equipamentos Atuais]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	next;
	
	// Arrays de slots
	setarray .@slots[0],
		EQP_HEAD_TOP,
		EQP_HEAD_MID,
		EQP_HEAD_LOW,
		EQP_ARMOR,
		EQP_HAND_R,
		EQP_HAND_L,
		EQP_GARMENT,
		EQP_SHOES,
		EQP_ACC_R,
		EQP_ACC_L;
	
	setarray .@names$[0],
		"Cabeça (Topo)",
		"Cabeça (Meio)",
		"Cabeça (Baixo)",
		"Armadura",
		"Mão Direita",
		"Mão Esquerda",
		"Manto",
		"Sapatos",
		"Acessório (D)",
		"Acessório (E)";
	
	.@equipped_count = 0;
	
	mes "[Seus Equipamentos]";
	mes " ";
	
	for (.@i = 0; .@i < getarraysize(.@slots); .@i++) {
		.@id = getequipid(.@slots[.@i]);
		
		mes "^FFD700" + .@names$[.@i] + ":^000000";
		
		if (.@id > 0) {
			.@name$ = getitemname(.@id);
			.@refine = getequiprefinerycnt(.@slots[.@i]);
			
			// Adicionar refino se tiver
			if (.@refine > 0) {
				.@name$ = "^00FF00+" + .@refine + "^000000 " + .@name$;
			}
			
			mes "  " + .@name$;
			.@equipped_count++;
		}
		else {
			mes "  ^777777(Vazio)^000000";
		}
		
		// Paginação
		if (.@i == 4 || .@i == 7) {
			next;
			mes "[Equipamentos - Cont.]";
			mes " ";
		}
	}
	
	next;
	
	mes "[Resumo]";
	mes "Slots ocupados: ^00FF00" + .@equipped_count + "/10^000000";
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Análise de Refino
//═══════════════════════════════════════════════════════════

S_RefineAnalysis:
	mes "[Análise de Refino]";
	mes "Analisando equipamentos...";
	next;
	
	// Slots que podem ter refino
	setarray .@slots[0],
		EQP_HEAD_TOP,
		EQP_ARMOR,
		EQP_HAND_R,
		EQP_HAND_L,
		EQP_GARMENT,
		EQP_SHOES;
	
	setarray .@names$[0],
		"Cabeça",
		"Armadura",
		"Arma (D)",
		"Escudo/Arma (E)",
		"Manto",
		"Sapatos";
	
	.@total_refine = 0;
	.@equipped_count = 0;
	.@refined_count = 0;
	.@max_refine = 0;
	.@max_item$ = "";
	
	mes "[Equipamentos Refinados]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	for (.@i = 0; .@i < getarraysize(.@slots); .@i++) {
		.@id = getequipid(.@slots[.@i]);
		
		if (.@id > 0) {
			.@equipped_count++;
			.@refine = getequiprefinerycnt(.@slots[.@i]);
			.@total_refine += .@refine;
			
			if (.@refine > 0) {
				.@name$ = getitemname(.@id);
				mes "• " + .@names$[.@i] + ": ^00FF00+" + .@refine + "^000000 " + .@name$;
				.@refined_count++;
				
				// Rastrear maior
				if (.@refine > .@max_refine) {
					.@max_refine = .@refine;
					.@max_item$ = .@name$;
				}
			}
		}
	}
	
	if (.@refined_count == 0) {
		mes "^777777Nenhum equipamento refinado.^000000";
	}
	
	next;
	
	// Estatísticas
	mes "[Estatísticas de Refino]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Equipados: " + .@equipped_count;
	mes "Refinados: ^00FF00" + .@refined_count + "^000000";
	mes "Refino total: ^FFD700+" + .@total_refine + "^000000";
	
	if (.@equipped_count > 0) {
		.@average = .@total_refine / .@equipped_count;
		mes "Média: ^00FF00+" + .@average + "^000000";
	}
	
	if (.@max_refine > 0) {
		mes " ";
		mes "Maior refino:";
		mes "^FF0000+" + .@max_refine + " " + .@max_item$ + "^000000";
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Verificar Cartas
//═══════════════════════════════════════════════════════════

S_CardCheck:
	mes "[Verificação de Cartas]";
	mes "Analisando cartas equipadas...";
	next;
	
	getinventorylist;
	
	.@total_cards = 0;
	
	mes "[Cartas Equipadas]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	// Procurar equipamentos com cartas
	for (.@i = 0; .@i < @inventorylist_count; .@i++) {
		// Se está equipado E tem carta
		if (@inventorylist_equip[.@i] > 0 && @inventorylist_card1[.@i] > 0) {
			.@id = @inventorylist_id[.@i];
			.@name$ = getitemname(.@id);
			
			// Mostrar refino se tiver
			.@refine = @inventorylist_refine[.@i];
			if (.@refine > 0) {
				.@name$ = "+" + .@refine + " " + .@name$;
			}
			
			mes "^FFD700" + .@name$ + ":^000000";
			
			// Listar todas as cartas
			if (@inventorylist_card1[.@i] > 0) {
				.@card$ = getitemname(@inventorylist_card1[.@i]);
				mes "  • " + .@card$;
				.@total_cards++;
			}
			if (@inventorylist_card2[.@i] > 0) {
				.@card$ = getitemname(@inventorylist_card2[.@i]);
				mes "  • " + .@card$;
				.@total_cards++;
			}
			if (@inventorylist_card3[.@i] > 0) {
				.@card$ = getitemname(@inventorylist_card3[.@i]);
				mes "  • " + .@card$;
				.@total_cards++;
			}
			if (@inventorylist_card4[.@i] > 0) {
				.@card$ = getitemname(@inventorylist_card4[.@i]);
				mes "  • " + .@card$;
				.@total_cards++;
			}
			
			mes " ";
		}
	}
	
	if (.@total_cards == 0) {
		mes "^777777Nenhuma carta equipada.^000000";
	}
	else {
		mes "Total de cartas: ^00FF00" + .@total_cards + "^000000";
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Trocar Rápido
//═══════════════════════════════════════════════════════════

S_QuickSwap:
	mes "[Troca Rápida]";
	mes "O que deseja trocar?";
	
	switch(select("Arma:Armadura:Acessórios:Voltar")) {
	case 1:
		callsub(S_SwapWeapon);
		break;
	case 2:
		callsub(S_SwapArmor);
		break;
	case 3:
		callsub(S_SwapAccessories);
		break;
	case 4:
		return;
	}
	
	next;
	return;

//───────────────────────────────────────────────────────────
// SUB: Trocar Arma
//───────────────────────────────────────────────────────────

S_SwapWeapon:
	.@current = getequipid(EQP_HAND_R);
	
	mes "[Trocar Arma]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Equipada:";
	
	if (.@current > 0) {
		.@refine = getequiprefinerycnt(EQP_HAND_R);
		.@name$ = getitemname(.@current);
		
		if (.@refine > 0) {
			mes "^FFD700+" + .@refine + " " + .@name$ + "^000000";
		}
		else {
			mes .@name$;
		}
	}
	else {
		mes "^777777(Nenhuma)^000000";
	}
	
	next;
	
	// Listar armas disponíveis
	getinventorylist;
	
	cleararray .@weapons[0], 0, 100;
	cleararray .@weapon_idx[0], 0, 100;
	.@weapon_count = 0;
	
	for (.@i = 0; .@i < @inventorylist_count; .@i++) {
		.@type = getiteminfo(@inventorylist_id[.@i], 2);
		
		// Se é arma E não está equipada
		if (.@type == IT_WEAPON && @inventorylist_equip[.@i] == 0) {
			.@weapons[.@weapon_count] = @inventorylist_id[.@i];
			.@weapon_idx[.@weapon_count] = .@i;
			.@weapon_count++;
		}
	}
	
	if (.@weapon_count == 0) {
		mes "[Trocar Arma]";
		mes "^FF0000Nenhuma arma disponível!^000000";
		next;
		return;
	}
	
	// Criar menu
	mes "[Escolha uma Arma]";
	mes " ";
	
	.@menu$ = "";
	
	for (.@i = 0; .@i < .@weapon_count; .@i++) {
		.@idx = .@weapon_idx[.@i];
		.@name$ = getitemname(.@weapons[.@i]);
		
		// Adicionar refino se tiver
		if (@inventorylist_refine[.@idx] > 0) {
			.@name$ = "+" + @inventorylist_refine[.@idx] + " " + .@name$;
		}
		
		// Adicionar carta se tiver
		if (@inventorylist_card1[.@idx] > 0) {
			.@name$ += " [C]";
		}
		
		mes (.@i + 1) + ". " + .@name$;
		.@menu$ += .@name$ + ":";
	}
	
	.@menu$ += "Cancelar";
	
	.@choice = select(.@menu$) - 1;
	
	if (.@choice >= .@weapon_count) {
		mes "Cancelado.";
		next;
		return;
	}
	
	// Equipar
	equip .@weapons[.@choice];
	
	mes "[Trocar Arma]";
	mes "^00FF00Arma equipada!^000000";
	specialeffect2 EF_REPAIRWEAPON;
	
	next;
	return;

//───────────────────────────────────────────────────────────
// SUB: Trocar Armadura (similar à arma)
//───────────────────────────────────────────────────────────

S_SwapArmor:
	.@current = getequipid(EQP_ARMOR);
	
	mes "[Trocar Armadura]";
	mes "Atual: " + ((.@current > 0) ? getitemname(.@current) : "(Nenhuma)");
	next;
	
	// Listar armaduras
	getinventorylist;
	
	cleararray .@armors[0], 0, 100;
	.@armor_count = 0;
	
	for (.@i = 0; .@i < @inventorylist_count; .@i++) {
		.@id = @inventorylist_id[.@i];
		.@equip_loc = getiteminfo(.@id, 5);
		
		// Se é armadura (EQP_ARMOR = 16) E não está equipada
		if (.@equip_loc & EQP_ARMOR && @inventorylist_equip[.@i] == 0) {
			.@armors[.@armor_count] = .@id;
			.@armor_count++;
		}
	}
	
	if (.@armor_count == 0) {
		mes "Nenhuma armadura disponível!";
		next;
		return;
	}
	
	// Criar menu
	.@menu$ = "";
	for (.@i = 0; .@i < .@armor_count; .@i++) {
		.@menu$ += getitemname(.@armors[.@i]) + ":";
	}
	.@menu$ += "Cancelar";
	
	.@choice = select(.@menu$) - 1;
	
	if (.@choice >= .@armor_count) {
		next;
		return;
	}
	
	equip .@armors[.@choice];
	mes "Armadura equipada!";
	
	next;
	return;

//───────────────────────────────────────────────────────────
// SUB: Trocar Acessórios
//───────────────────────────────────────────────────────────

S_SwapAccessories:
	mes "[Trocar Acessórios]";
	mes "Escolha o slot:";
	
	switch(select("Acessório Direito:Acessório Esquerdo:Voltar")) {
	case 1:
		.@slot = EQP_ACC_R;
		.@slot_name$ = "Direito";
		break;
	case 2:
		.@slot = EQP_ACC_L;
		.@slot_name$ = "Esquerdo";
		break;
	case 3:
		return;
	}
	
	.@current = getequipid(.@slot);
	
	mes "[Acessório " + .@slot_name$ + "]";
	mes "Atual: " + ((.@current > 0) ? getitemname(.@current) : "(Vazio)");
	next;
	
	// Listar acessórios
	getinventorylist;
	
	cleararray .@accessories[0], 0, 100;
	.@acc_count = 0;
	
	for (.@i = 0; .@i < @inventorylist_count; .@i++) {
		.@id = @inventorylist_id[.@i];
		.@equip_loc = getiteminfo(.@id, 5);
		
		// Se é acessório E não está equipado
		if ((.@equip_loc & EQP_ACC_R || .@equip_loc & EQP_ACC_L) && 
		    @inventorylist_equip[.@i] == 0) {
			.@accessories[.@acc_count] = .@id;
			.@acc_count++;
		}
	}
	
	if (.@acc_count == 0) {
		mes "Nenhum acessório disponível!";
		next;
		return;
	}
	
	// Menu
	.@menu$ = "";
	for (.@i = 0; .@i < .@acc_count; .@i++) {
		.@menu$ += getitemname(.@accessories[.@i]) + ":";
	}
	.@menu$ += "Cancelar";
	
	.@choice = select(.@menu$) - 1;
	
	if (.@choice >= .@acc_count) {
		next;
		return;
	}
	
	equip .@accessories[.@choice];
	mes "Acessório equipado!";
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Remover Tudo
//═══════════════════════════════════════════════════════════

S_RemoveAll:
	mes "[Remover Todos]";
	mes "^FF0000ATENÇÃO!^000000";
	mes " ";
	mes "Isso removerá TODOS os seus";
	mes "equipamentos!";
	next;
	
	if (select("Confirmar:Cancelar") == 2) {
		mes "Cancelado.";
		next;
		return;
	}
	
	setarray .@slots[0],
		EQP_HEAD_TOP,
		EQP_HEAD_MID,
		EQP_HEAD_LOW,
		EQP_ARMOR,
		EQP_HAND_R,
		EQP_HAND_L,
		EQP_GARMENT,
		EQP_SHOES,
		EQP_ACC_R,
		EQP_ACC_L;
	
	.@removed = 0;
	
	for (.@i = 0; .@i < getarraysize(.@slots); .@i++) {
		if (getequipid(.@slots[.@i]) > 0) {
			unequip .@slots[.@i];
			.@removed++;
		}
	}
	
	mes "[Remover Todos]";
	mes "^00FF00Removidos: " + .@removed + " equipamentos!^000000";
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Estatísticas
//═══════════════════════════════════════════════════════════

S_Statistics:
	mes "[Estatísticas Completas]";
	mes "Calculando...";
	next;
	
	// Contar equipados
	setarray .@slots[0],
		EQP_HEAD_TOP, EQP_HEAD_MID, EQP_HEAD_LOW,
		EQP_ARMOR, EQP_HAND_R, EQP_HAND_L,
		EQP_GARMENT, EQP_SHOES, EQP_ACC_R, EQP_ACC_L;
	
	.@total_equipped = 0;
	.@total_refine = 0;
	.@total_def = 0;
	.@total_atk = 0;
	
	for (.@i = 0; .@i < getarraysize(.@slots); .@i++) {
		.@id = getequipid(.@slots[.@i]);
		
		if (.@id > 0) {
			.@total_equipped++;
			.@total_refine += getequiprefinerycnt(.@slots[.@i]);
			.@total_def += getiteminfo(.@id, 8);
			.@total_atk += getiteminfo(.@id, 7);
		}
	}
	
	// Contar cartas
	getinventorylist;
	.@total_cards = 0;
	
	for (.@i = 0; .@i < @inventorylist_count; .@i++) {
		if (@inventorylist_equip[.@i] > 0) {
			if (@inventorylist_card1[.@i] > 0) .@total_cards++;
			if (@inventorylist_card2[.@i] > 0) .@total_cards++;
			if (@inventorylist_card3[.@i] > 0) .@total_cards++;
			if (@inventorylist_card4[.@i] > 0) .@total_cards++;
		}
	}
	
	// Exibir
	mes "[Estatísticas Completas]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Geral:^000000";
	mes "• Equipados: " + .@total_equipped + "/10";
	mes "• Refino total: +" + .@total_refine;
	mes "• Cartas equipadas: " + .@total_cards;
	next;
	
	mes "[Estatísticas]";
	mes "^FFD700Atributos:^000000";
	mes "• ATK de equips: " + .@total_atk;
	mes "• DEF de equips: " + .@total_def;
	mes " ";
	mes "^777777(Valores base dos equipamentos)^000000";
	
	next;
	return;
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **EQP Constantes** - 21 slots diferentes de equipamento  
✅ **getequipid()** - Obter ID do item equipado  
✅ **getequipname()** - Obter nome do item equipado  
✅ **getequiprefinerycnt()** - Verificar nível de refino  
✅ **isequipped()** - Verificar se item/carta está equipado  
✅ **isequippedcnt()** - Contar quantos itens estão equipados  
✅ **equip** - Equipar item automaticamente  
✅ **unequip** - Remover item do slot  
✅ **Equipment Manager** - Sistema completo (~600 linhas)  

### Checklist de Maestria

- [ ] Sei todos os principais slots (EQP_*)?
- [ ] Uso getequipid para verificar slots?
- [ ] Verifico refino com getequiprefinerycnt?
- [ ] Uso isequipped para combos de cartas?
- [ ] Implemento sistemas de troca de equipamentos?
- [ ] Valido slots antes de equipar/desequipar?
- [ ] Crio estatísticas de equipamentos?

### Erros Comuns

```javascript
// ❌ ERRO 1: Não verificar se slot está vazio
.@name$ = getequipname(EQP_HAND_R);
mes "Arma: " + .@name$;  // Pode estar vazio!

// ✅ CORRETO:
.@id = getequipid(EQP_HAND_R);
if (.@id > 0) {
	mes "Arma: " + getitemname(.@id);
}
else {
	mes "Sem arma.";
}

// ❌ ERRO 2: Equipar sem verificar se tem o item
equip 1101;  // CRASH se não tiver!

// ✅ CORRETO:
if (countitem(1101) > 0) {
	equip 1101;
}

// ❌ ERRO 3: Confundir isequipped com getequipid
if (getequipid(4001)) {  // ERRADO! 4001 não é slot!
	// Isso não funciona para cartas
}

// ✅ CORRETO:
if (isequipped(4001)) {  // Verifica carta
	mes "Poring Card equipada!";
}

// ❌ ERRO 4: Não verificar refino quando slot está vazio
.@refine = getequiprefinerycnt(EQP_HAND_R);
mes "Refino: +" + .@refine;  // Mostra +0 se vazio!

// ✅ CORRETO:
if (getequipid(EQP_HAND_R) > 0) {
	.@refine = getequiprefinerycnt(EQP_HAND_R);
	if (.@refine > 0) {
		mes "Refino: +" + .@refine;
	}
}
```

---

**[→ Próxima Aula: Refino e Upgrade](aula-06-refino.md)**

[← Aula Anterior](aula-04-getinventorylist.md) | [Voltar ao Módulo](README.md)
