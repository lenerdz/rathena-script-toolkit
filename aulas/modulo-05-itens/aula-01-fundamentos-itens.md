# Aula 01: Fundamentos do Sistema de Itens

## 🎯 Objetivo da Aula

Compreender completamente como funcionam os itens no rAthena, desde a estrutura da database até a manipulação em scripts, criando bases sólidas para trabalhar com inventário, equipamentos, consumíveis e sistemas complexos de itens.

**Duração estimada:** 2h30  
**Nível:** Iniciante/Intermediário  
**Pré-requisito:** Módulos 1-3

---

## 📖 O Que São Itens?

**Itens** = Objetos que os players podem obter, guardar, usar e equipar no jogo!

### Analogia do Mundo Real

```
LOJA FÍSICA:

Cada produto tem:
├─ CÓDIGO DE BARRAS (ID único)
├─ NOME (Red Potion)
├─ TIPO (Bebida, Comida, Roupa...)
├─ PREÇO (50z)
├─ PESO (70g)
└─ EFEITO (Cura 45 HP)

RAGNAROK = Mesma estrutura!
```

---

## 💡 Estrutura de um Item

### Item Database (`db/item_db.yml`)

Todos os itens do jogo são definidos em um arquivo YAML:

```yaml
- Id: 501
  AegisName: Red_Potion
  Name: Red Potion
  Type: Healing
  Buy: 50
  Weight: 70
  Script: |
    itemheal 45,0;
```

**Explicação linha por linha:**

```yaml
- Id: 501
  # ID único do item (como código de barras)
  # SEMPRE use o ID em scripts!

AegisName: Red_Potion
  # Nome interno (constante)
  # Usado em databases e logs

Name: Red Potion
  # Nome exibido no jogo
  # O que o player vê

Type: Healing
  # Tipo do item
  # Define como ele se comporta

Buy: 50
  # Preço de compra em Zeny
  # Venda é automática (Buy/2 = 25z)

Weight: 70
  # Peso do item
  # Afeta quanto o player pode carregar

Script: |
  itemheal 45,0;
  # O que acontece ao usar
  # itemheal = cura HP,SP
```

---

## 📊 Tipos de Itens

### Visualização dos Tipos

```
TIPOS DE ITENS NO RATHENA:
═══════════════════════════

┌─────────────────────────────────┐
│ IT_HEALING (0)                  │
│ Consumíveis que curam           │
│ Ex: Potions, Foods              │
├─────────────────────────────────┤
│ IT_USABLE (2)                   │
│ Itens usáveis (efeito especial)│
│ Ex: Fly Wing, Butterfly Wing   │
├─────────────────────────────────┤
│ IT_ETC (3)                      │
│ Materiais e miscelânea          │
│ Ex: Jellopy, Fluff              │
├─────────────────────────────────┤
│ IT_WEAPON (4)                   │
│ Armas para combate              │
│ Ex: Knife, Sword                │
├─────────────────────────────────┤
│ IT_ARMOR (5)                    │
│ Equipamentos de defesa          │
│ Ex: Cotton Shirt, Sandals       │
├─────────────────────────────────┤
│ IT_CARD (6)                     │
│ Cartas para encantar equips     │
│ Ex: Poring Card                 │
├─────────────────────────────────┤
│ IT_PETEGG (7)                   │
│ Ovos de Pet                     │
│ Ex: Poring Egg                  │
├─────────────────────────────────┤
│ IT_PETARMOR (8)                 │
│ Equipamentos de Pet             │
│ Ex: Backpack                    │
├─────────────────────────────────┤
│ IT_AMMO (10)                    │
│ Munição para armas              │
│ Ex: Arrow, Bullet               │
└─────────────────────────────────┘
```

### Exemplo Prático de Cada Tipo

```javascript
//═══════════════════════════════════════════════════════════
// EXEMPLOS DE CADA TIPO
//═══════════════════════════════════════════════════════════

// IT_HEALING - Cura HP/SP
501  // Red Potion - Cura 45 HP
502  // Orange Potion - Cura 105 HP
503  // Yellow Potion - Cura 175 HP

// IT_USABLE - Efeito especial
601  // Fly Wing - Teleport aleatório no mapa
602  // Butterfly Wing - Teleport para save point

// IT_ETC - Materiais
909  // Jellopy - Drop de Poring
914  // Fluff - Material de craft

// IT_WEAPON - Armas
1201  // Knife - ATK 17
1101  // Sword - ATK 25

// IT_ARMOR - Equipamentos
2301  // Cotton Shirt - DEF 10
2401  // Sandals - DEF 5

// IT_CARD - Cartas
4001  // Poring Card - LUK+2, FLEE+1

// IT_PETEGG - Pets
9001  // Poring Egg

// IT_AMMO - Munição
1750  // Arrow - ATK 25
```

---

## 🎮 Comandos Fundamentais

### 1. getitem - Dar Item ao Player

```javascript
//═══════════════════════════════════════════════════════════
// SINTAXE: getitem
//═══════════════════════════════════════════════════════════

getitem <item_id>, <quantidade>;
getitem <item_id>, <quantidade>, <account_id>;

// ══════════════════════════════════════════════════════
// EXEMPLO 1: Dar 1 item
// ══════════════════════════════════════════════════════

getitem 501, 1;  
// Dá 1 Red Potion ao player que está conversando com o NPC

// ══════════════════════════════════════════════════════
// EXEMPLO 2: Dar múltiplos itens
// ══════════════════════════════════════════════════════

getitem 501, 10;  
// Dá 10 Red Potions

// ══════════════════════════════════════════════════════
// EXEMPLO 3: Dar para outro player
// ══════════════════════════════════════════════════════

.@target_aid = getcharid(3);  // Account ID do player
getitem 501, 5, .@target_aid;
// Dá 5 Red Potions para o Account ID especificado

// ══════════════════════════════════════════════════════
// FLUXO VISUAL
// ══════════════════════════════════════════════════════

/*
ANTES:                    getitem 501, 3;           DEPOIS:

┌─────────────────┐                           ┌─────────────────┐
│  INVENTÁRIO     │       ───────────>        │  INVENTÁRIO     │
├─────────────────┤                           ├─────────────────┤
│ (vazio)         │                           │ Red Potion x3   │
└─────────────────┘                           └─────────────────┘
*/
```

### 2. delitem - Remover Item do Player

```javascript
//═══════════════════════════════════════════════════════════
// SINTAXE: delitem
//═══════════════════════════════════════════════════════════

delitem <item_id>, <quantidade>;

// ══════════════════════════════════════════════════════
// IMPORTANTE: SEMPRE VERIFICAR ANTES!
// ══════════════════════════════════════════════════════

// ❌ ERRADO - Não verifica se tem o item!
delitem 501, 5;  // Se player não tiver, dá erro!

// ✅ CORRETO - Verifica primeiro
if (countitem(501) >= 5) {
	delitem 501, 5;
	mes "5 Red Potions removidas!";
}
else {
	mes "Você não tem 5 Red Potions!";
}

// ══════════════════════════════════════════════════════
// FLUXO VISUAL
// ══════════════════════════════════════════════════════

/*
ANTES:                    delitem 501, 2;           DEPOIS:

┌─────────────────┐                           ┌─────────────────┐
│  INVENTÁRIO     │       ───────────>        │  INVENTÁRIO     │
├─────────────────┤                           ├─────────────────┤
│ Red Potion x5   │                           │ Red Potion x3   │
└─────────────────┘                           └─────────────────┘
*/
```

### 3. countitem - Contar Quantos Itens o Player Tem

```javascript
//═══════════════════════════════════════════════════════════
// SINTAXE: countitem
//═══════════════════════════════════════════════════════════

.@quantidade = countitem(<item_id>);

// ══════════════════════════════════════════════════════
// EXEMPLO 1: Verificar se tem item
// ══════════════════════════════════════════════════════

.@tem_potions = countitem(501);

if (.@tem_potions > 0) {
	mes "Você tem " + .@tem_potions + " Red Potions!";
}
else {
	mes "Você não tem Red Potions.";
}

// ══════════════════════════════════════════════════════
// EXEMPLO 2: Verificar quantidade específica
// ══════════════════════════════════════════════════════

.@jellopy_count = countitem(909);

if (.@jellopy_count >= 10) {
	mes "Ótimo! Você tem " + .@jellopy_count + " Jellopy!";
	mes "Posso fazer a troca!";
}
else {
	mes "Você precisa de 10 Jellopy.";
	mes "Você tem apenas: " + .@jellopy_count;
}

// ══════════════════════════════════════════════════════
// EXEMPLO 3: Múltiplos itens
// ══════════════════════════════════════════════════════

.@red = countitem(501);
.@orange = countitem(502);
.@yellow = countitem(503);
.@total = .@red + .@orange + .@yellow;

mes "Suas potions:";
mes "Red: " + .@red;
mes "Orange: " + .@orange;
mes "Yellow: " + .@yellow;
mes "Total: " + .@total;
```

### 4. getitemname - Obter Nome do Item

```javascript
//═══════════════════════════════════════════════════════════
// SINTAXE: getitemname
//═══════════════════════════════════════════════════════════

.@nome$ = getitemname(<item_id>);

// ══════════════════════════════════════════════════════
// POR QUE USAR?
// ══════════════════════════════════════════════════════

// Em vez de escrever o nome manualmente:
mes "Você ganhou Red Potion!";  // ❌ Hardcoded

// Use getitemname:
mes "Você ganhou " + getitemname(501) + "!";  // ✅ Dinâmico

// ══════════════════════════════════════════════════════
// BENEFÍCIOS:
// ══════════════════════════════════════════════════════

// 1. Se o nome mudar na database, seu script continua certo
// 2. Suporta múltiplos idiomas automaticamente
// 3. Mais fácil manutenção

// ══════════════════════════════════════════════════════
// EXEMPLO PRÁTICO
// ══════════════════════════════════════════════════════

.@item_id = 501;
.@quantidade = 5;

mes "Você receberá:";
mes "• " + getitemname(.@item_id) + " x" + .@quantidade;
next;

if (select("Aceitar:Recusar") == 1) {
	getitem .@item_id, .@quantidade;
	mes "Você recebeu " + getitemname(.@item_id) + "!";
}
```

### 5. getiteminfo - Obter Informações Detalhadas

```javascript
//═══════════════════════════════════════════════════════════
// SINTAXE: getiteminfo
//═══════════════════════════════════════════════════════════

.@info = getiteminfo(<item_id>, <type>);

// ══════════════════════════════════════════════════════
// TYPES DISPONÍVEIS:
// ══════════════════════════════════════════════════════

0  = Buy price (preço de compra)
1  = Sell price (preço de venda = buy/2)
2  = Item type (IT_HEALING, IT_WEAPON, etc)
3  = MaxChance (para Steal)
4  = Sex (0=ambos, 1=masculino, 2=feminino)
5  = Equip location (onde equipa)
6  = Weight (peso do item)
7  = ATK (ataque, se for arma)
8  = DEF (defesa, se for armor)
9  = Range (alcance, se for arma)
10 = Slots (quantos slots para cartas)
11 = Look/View (visual do item)
12 = eLV (nível para equipar)
13 = wLV (weapon level: 1-4)
14 = Refineable (pode refinar? 0/1)

// ══════════════════════════════════════════════════════
// EXEMPLOS PRÁTICOS
// ══════════════════════════════════════════════════════

// Informações de Red Potion (501)
.@price = getiteminfo(501, 0);      // 50z
.@sell = getiteminfo(501, 1);       // 25z
.@type = getiteminfo(501, 2);       // 0 (IT_HEALING)
.@weight = getiteminfo(501, 6);     // 70

mes "Red Potion:";
mes "Compra: " + .@price + "z";
mes "Venda: " + .@sell + "z";
mes "Peso: " + .@weight;

// Informações de Knife (1201)
.@atk = getiteminfo(1201, 7);       // 17
.@range = getiteminfo(1201, 9);     // 1
.@slots = getiteminfo(1201, 10);    // 3
.@elv = getiteminfo(1201, 12);      // 1

mes "Knife:";
mes "ATK: " + .@atk;
mes "Range: " + .@range;
mes "Slots: " + .@slots;
mes "Level: " + .@elv;
```

---

## 🔢 Exemplo Completo: Sistema de Troca de Itens

```javascript
//═══════════════════════════════════════════════════════════
// NPC: TROCADOR DE ITENS
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Trocador	4_M_ORIENT01	{
	
	mes "[Trocador]";
	mes "^FFD700╔════════════════════════════╗^000000";
	mes "^FFD700║   SISTEMA DE TROCA         ║^000000";
	mes "^FFD700╚════════════════════════════╝^000000";
	mes " ";
	mes "Troco ^00FF0010 Jellopy^000000";
	mes "por ^FFD7001 Red Potion^000000!";
	next;
	
	// ══════════════════════════════════════════════════════
	// PASSO 1: VERIFICAR SE TEM OS ITENS
	// ══════════════════════════════════════════════════════
	
	.@jellopy_count = countitem(909);
	
	mes "[Trocador]";
	mes "^00FF00Status do Inventário:^000000";
	mes " ";
	mes "Você tem: ^FFD700" + .@jellopy_count + " Jellopy^000000";
	mes "Necessário: ^00FF0010 Jellopy^000000";
	
	if (.@jellopy_count < 10) {
		mes " ";
		mes "^FF0000Você precisa de mais " + (10 - .@jellopy_count) + " Jellopy!^000000";
		close;
	}
	
	mes " ";
	mes "^00FF00✓ Você tem itens suficientes!^000000";
	next;
	
	// ══════════════════════════════════════════════════════
	// PASSO 2: CONFIRMAR TROCA
	// ══════════════════════════════════════════════════════
	
	mes "[Trocador]";
	mes "^FFD700Confirmar troca?^000000";
	mes " ";
	mes "Você dará:";
	mes "• " + getitemname(909) + " x10";
	mes " ";
	mes "Você receberá:";
	mes "• " + getitemname(501) + " x1";
	next;
	
	if (select("Confirmar:Cancelar") == 2) {
		mes "[Trocador]";
		mes "Troca cancelada!";
		close;
	}
	
	// ══════════════════════════════════════════════════════
	// PASSO 3: VERIFICAR NOVAMENTE (SEGURANÇA)
	// ══════════════════════════════════════════════════════
	
	// IMPORTANTE: Player pode ter usado/dropado items
	// entre a primeira verificação e a confirmação!
	
	if (countitem(909) < 10) {
		mes "[Trocador]";
		mes "^FF0000Erro: Você não tem mais os itens!^000000";
		close;
	}
	
	// ══════════════════════════════════════════════════════
	// PASSO 4: EXECUTAR TROCA (ATÔMICO)
	// ══════════════════════════════════════════════════════
	
	// Remover itens primeiro
	delitem 909, 10;
	
	// Dar recompensa
	getitem 501, 1;
	
	// ══════════════════════════════════════════════════════
	// PASSO 5: FEEDBACK
	// ══════════════════════════════════════════════════════
	
	mes "[Trocador]";
	mes "^00FF00╔════════════════════════════╗^000000";
	mes "^00FF00║  TROCA REALIZADA!          ║^000000";
	mes "^00FF00╚════════════════════════════╝^000000";
	mes " ";
	mes "Você trocou:";
	mes "10x " + getitemname(909);
	mes " ";
	mes "Por:";
	mes "1x " + getitemname(501);
	
	close;
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **Estrutura de itens** - ID, nome, tipo, peso, preço  
✅ **Tipos de itens** - 9 tipos diferentes (IT_HEALING a IT_AMMO)  
✅ **getitem** - Dar itens ao player  
✅ **delitem** - Remover itens (com validação!)  
✅ **countitem** - Contar quantidade de itens  
✅ **getitemname** - Obter nome dinâmico  
✅ **getiteminfo** - 15 tipos de informações detalhadas  
✅ **Troca segura** - Validar → Confirmar → Verificar → Executar  

### Checklist de Maestria

- [ ] Entendo a diferença entre ID e AegisName?
- [ ] Sei quando usar cada tipo de item?
- [ ] SEMPRE verifico com countitem antes de delitem?
- [ ] Uso getitemname em vez de hardcoded?
- [ ] Conheço os 15 types de getiteminfo?
- [ ] Implemento trocas de forma segura?

### Erros Comuns

```javascript
// ❌ ERRO 1: delitem sem verificar
delitem 501, 5;  // CRASH se não tiver!

// ✅ CORRETO:
if (countitem(501) >= 5) {
	delitem 501, 5;
}

// ❌ ERRO 2: Hardcoded name
mes "Você ganhou Red Potion!";

// ✅ CORRETO:
mes "Você ganhou " + getitemname(501) + "!";

// ❌ ERRO 3: Não verificar antes de confirmar
// Player pode usar/dropar entre verificação e execução!

// ✅ CORRETO: Verificar 2x (antes e depois da confirmação)
```

---

**[→ Próxima Aula: getitem e delitem Avançado](aula-02-getitem-delitem.md)**

[← Módulo Anterior](../modulo-04-funcoes/aula-20-projeto-final.md) | [Voltar ao Módulo](README.md)
