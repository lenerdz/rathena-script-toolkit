# Aula 06: Refino e Upgrade de Equipamentos

## 🎯 Objetivo da Aula

Dominar completamente o sistema de refino de equipamentos do rAthena, implementando sistemas realistas com chances de sucesso/falha, custos progressivos, validações robustas e feedback adequado ao jogador.

**Duração estimada:** 3h  
**Nível:** Intermediário/Avançado  
**Pré-requisito:** Aula 05 (Equipamentos e Slots)

---

## 📖 O Que É Refino?

### Analogia do Mundo Real

```
AFIANDO UMA FACA:

Primeiro afia (fácil):
├─ Sempre melhora
├─ Baixo risco
└─ Barato

Refinos avançados (difícil):
├─ Pode falhar
├─ Pode quebrar a lâmina
├─ Muito caro
└─ Requer mestres especialistas

RAGNAROK = Mesma ideia!
├─ +0 a +7: Seguro (100%)
├─ +7 a +10: Arriscado
└─ Falhar = Equipamento QUEBRA!
```

---

## 💡 Sistema de Refino do rAthena

### Visualização do Processo

```
FLUXO DO REFINO:
═══════════════════════════════════════════════════════

┌──────────────────────────────────────────────────────┐
│ 1. VERIFICAÇÃO                                       │
│    ├─ Tem equipamento no slot?                       │
│    ├─ Refino atual < 10?                             │
│    ├─ Tem Zeny suficiente?                           │
│    └─ Tem material (Elunium/Oridecon)?               │
└──────────────────────────────────────────────────────┘
            │
            ↓
┌──────────────────────────────────────────────────────┐
│ 2. CALCULAR CHANCE                                   │
│    ├─ Nível atual (+0, +5, +7, etc)                  │
│    ├─ Weapon Level (1-4)                             │
│    └─ Aplicar fórmula de taxa                        │
└──────────────────────────────────────────────────────┘
            │
            ↓
┌──────────────────────────────────────────────────────┐
│ 3. COBRAR                                            │
│    ├─ Remover Zeny                                   │
│    └─ Remover Material                               │
└──────────────────────────────────────────────────────┘
            │
            ↓
┌──────────────────────────────────────────────────────┐
│ 4. ROLAR DADO                                        │
│    rand(1, 100) ≤ chance?                            │
└──────────────────────────────────────────────────────┘
         │              │
    SUCESSO         FALHA
         │              │
         ↓              ↓
┌─────────────┐   ┌─────────────┐
│ +1 refino   │   │ +7 ou mais? │
│ successref  │   │  Sim = Quebra│
└─────────────┘   │  Não = Nada │
                  └─────────────┘
```

### Tabelas de Chance Oficiais

```javascript
//═══════════════════════════════════════════════════════════
// TABELAS DE CHANCE DE SUCESSO POR WEAPON LEVEL
//═══════════════════════════════════════════════════════════

/*
┌─────────────────────────────────────────────────────────────┐
│ WEAPON LEVEL 1 (Armas/Armaduras Básicas)                   │
├────────────┬────────────┬──────────────┬──────────────────┤
│ Refino     │ Chance     │ Ao Falhar    │ Material         │
├────────────┼────────────┼──────────────┼──────────────────┤
│ +0 → +7    │ 100%       │ Nada         │ Phracon/Emveretarcon│
│ +7 → +8    │ 60%        │ QUEBRA       │ Elunium          │
│ +8 → +9    │ 40%        │ QUEBRA       │ Elunium          │
│ +9 → +10   │ 20%        │ QUEBRA       │ Elunium          │
└────────────┴────────────┴──────────────┴──────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ WEAPON LEVEL 2 (Armas de Duas Mãos)                        │
├────────────┬────────────┬──────────────┬──────────────────┤
│ Refino     │ Chance     │ Ao Falhar    │ Material         │
├────────────┼────────────┼──────────────┼──────────────────┤
│ +0 → +7    │ 100%       │ Nada         │ Phracon          │
│ +7 → +8    │ 40%        │ QUEBRA       │ Elunium x2       │
│ +8 → +9    │ 20%        │ QUEBRA       │ Elunium x2       │
│ +9 → +10   │ 20%        │ QUEBRA       │ Elunium x2       │
└────────────┴────────────┴──────────────┴──────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ WEAPON LEVEL 3/4 (Armas Superiores)                        │
├────────────┬────────────┬──────────────┬──────────────────┤
│ Refino     │ Chance     │ Ao Falhar    │ Material         │
├────────────┼────────────┼──────────────┼──────────────────┤
│ +0 → +7    │ 100%       │ Nada         │ Oridecon         │
│ +7 → +8    │ 20%        │ QUEBRA       │ Oridecon         │
│ +8 → +9    │ 20%        │ QUEBRA       │ Oridecon         │
│ +9 → +10   │ 10%        │ QUEBRA       │ Oridecon         │
└────────────┴────────────┴──────────────┴──────────────────┘

IMPORTANTE:
• Até +7 = 100% de sucesso (zona segura)
• +7 em diante = Pode quebrar ao falhar!
• Quanto maior o Weapon Level, mais difícil refinar
*/
```

---

## 🎮 Comandos de Refino

### 1. successrefitem - Sucesso no Refino

```javascript
//═══════════════════════════════════════════════════════════
// SINTAXE: successrefitem
//═══════════════════════════════════════════════════════════

successrefitem <slot>;

// EFEITO:
// - Aumenta o refino do item em +1
// - Máximo +10 (ou +20 em servidores customizados)
// - NÃO remove o item

//═══════════════════════════════════════════════════════════
// EXEMPLO 1: Refino garantido
//═══════════════════════════════════════════════════════════

mes "[NPC]";
mes "Vou refinar sua arma em +1!";
next;

// Verificar se tem arma
if (getequipid(EQP_HAND_R) <= 0) {
	mes "[NPC]";
	mes "Você não tem arma equipada!";
	close;
}

// Verificar refino atual
.@current_refine = getequiprefinerycnt(EQP_HAND_R);

if (.@current_refine >= 10) {
	mes "[NPC]";
	mes "Sua arma já está no máximo (+10)!";
	close;
}

// REFINAR!
successrefitem EQP_HAND_R;

mes "[NPC]";
mes "^00FF00Refino bem-sucedido!^000000";
mes "Sua arma agora está +" + (.@current_refine + 1) + "!";

close;

//═══════════════════════════════════════════════════════════
// EXEMPLO 2: Refino com custo
//═══════════════════════════════════════════════════════════

mes "[Ferreiro]";
mes "Refino de arma:";
mes "Custo: 10,000z + 1 Elunium";
next;

if (select("Refinar:Cancelar") == 2) {
	close;
}

// Validar
if (Zeny < 10000) {
	mes "[Ferreiro]";
	mes "Zeny insuficiente!";
	close;
}

if (countitem(985) < 1) {  // Elunium
	mes "[Ferreiro]";
	mes "Falta Elunium!";
	close;
}

// Cobrar
Zeny -= 10000;
delitem 985, 1;

// Refinar
successrefitem EQP_HAND_R;

mes "[Ferreiro]";
mes "Refinado com sucesso!";
specialeffect2 EF_REPAIRWEAPON;

close;
```

### 2. failedrefitem - Falha no Refino (Quebra)

```javascript
//═══════════════════════════════════════════════════════════
// SINTAXE: failedrefitem
//═══════════════════════════════════════════════════════════

failedrefitem <slot>;

// EFEITO:
// - REMOVE o equipamento do slot
// - Item é DESTRUÍDO permanentemente
// - NÃO reduz refino, QUEBRA o item!

//═══════════════════════════════════════════════════════════
// ⚠️ MUITO IMPORTANTE: Use com cuidado!
//═══════════════════════════════════════════════════════════

/*
VISUALIZAÇÃO:

ANTES:                          DEPOIS:
┌──────────────┐                ┌──────────────┐
│ EQP_HAND_R   │  failedref →   │ EQP_HAND_R   │
│ Sword +8     │                │ (VAZIO)      │
└──────────────┘                └──────────────┘
                                     ↓
                                (Item perdido
                                 para sempre!)
*/

//═══════════════════════════════════════════════════════════
// EXEMPLO: Refino com risco
//═══════════════════════════════════════════════════════════

mes "[Ferreiro]";
mes "Tentar refinar de +7 para +8?";
mes " ";
mes "^FF0000AVISO: Pode quebrar!^000000";
mes "Chance: 60%";
next;

if (select("Sim:Não") == 2) {
	close;
}

// Cobrar materiais
Zeny -= 50000;
delitem 985, 1;

mes "[Ferreiro]";
mes "Refinando...";
next;

// Rolar dado
.@roll = rand(1, 100);

if (.@roll <= 60) {
	// SUCESSO!
	successrefitem EQP_HAND_R;
	
	mes "[Ferreiro]";
	mes "^00FF00SUCESSO!^000000";
	mes "Sua arma está +8!";
}
else {
	// FALHOU! QUEBROU!
	.@item_name$ = getequipname(EQP_HAND_R);
	
	failedrefitem EQP_HAND_R;
	
	mes "[Ferreiro]";
	mes "^FF0000FALHOU!^000000";
	mes " ";
	mes "Sua " + .@item_name$ + " quebrou!";
	mes "Sinto muito...";
	
	// Log para admins
	logmes "Refino falhou: " + .@item_name$ + " quebrou";
}

close;
```

### 3. downrefitem - Reduzir Refino

```javascript
//═══════════════════════════════════════════════════════════
// SINTAXE: downrefitem
//═══════════════════════════════════════════════════════════

downrefitem <slot>;

// EFEITO:
// - Reduz o refino em -1
// - Mínimo +0 (não pode ficar negativo)
// - NÃO remove o item (diferente de failedrefitem)

//═══════════════════════════════════════════════════════════
// QUANDO USAR:
//═══════════════════════════════════════════════════════════

// 1. Sistema de "refino seguro" que reduz em vez de quebrar
// 2. Penalidade por morte em servidores customizados
// 3. Sistema de "downgrade" intencional
// 4. Eventos especiais

//═══════════════════════════════════════════════════════════
// EXEMPLO 1: Downgrade intencional
//═══════════════════════════════════════════════════════════

mes "[NPC]";
mes "Posso reduzir o refino da sua arma.";
mes "Útil para ajustes.";
mes " ";
mes "Custo: 5,000z";
next;

if (select("Reduzir:Cancelar") == 2) {
	close;
}

.@current_refine = getequiprefinerycnt(EQP_HAND_R);

if (.@current_refine == 0) {
	mes "[NPC]";
	mes "Sua arma já está +0!";
	close;
}

// Cobrar
if (Zeny < 5000) {
	mes "[NPC]";
	mes "Zeny insuficiente!";
	close;
}

Zeny -= 5000;

// Reduzir
downrefitem EQP_HAND_R;

mes "[NPC]";
mes "Refino reduzido para +" + (.@current_refine - 1);

close;

//═══════════════════════════════════════════════════════════
// EXEMPLO 2: Refino "seguro" (reduz em vez de quebrar)
//═══════════════════════════════════════════════════════════

mes "[Ferreiro Seguro]";
mes "Refino especial:";
mes "Se falhar, reduz -1 em vez de quebrar!";
mes " ";
mes "Custo: 100,000z (mais caro)";
next;

if (select("Refinar:Cancelar") == 2) {
	close;
}

// Cobrar
Zeny -= 100000;
delitem 985, 1;

// Rolar
.@roll = rand(1, 100);
.@chance = 60;

if (.@roll <= .@chance) {
	// SUCESSO!
	successrefitem EQP_HAND_R;
	mes "[Ferreiro]";
	mes "^00FF00Sucesso!^000000";
}
else {
	// FALHOU! Mas não quebra!
	downrefitem EQP_HAND_R;
	
	mes "[Ferreiro]";
	mes "^FFD700Falhou!^000000";
	mes "O refino foi reduzido em -1.";
	mes "Mas o item está seguro!";
}

close;
```

---

## 🧮 Cálculo de Chances e Custos

### Função: Calcular Taxa de Sucesso

```javascript
//═══════════════════════════════════════════════════════════
// FUNÇÃO: Calcular chance de sucesso baseada no nível
//═══════════════════════════════════════════════════════════

function	script	F_CalculateRefineRate	{
	// getarg(0) = refino atual
	// getarg(1) = weapon level (1-4)
	
	.@current_refine = getarg(0);
	.@weapon_level = getarg(1);
	
	// ═══════════════════════════════════════════════════
	// ZONA SEGURA (até +7)
	// ═══════════════════════════════════════════════════
	
	if (.@current_refine < 7) {
		return 100;  // 100% de sucesso!
	}
	
	// ═══════════════════════════════════════════════════
	// ZONA PERIGOSA (+7 em diante)
	// ═══════════════════════════════════════════════════
	
	.@steps_above_7 = .@current_refine - 7;  // Quantos níveis acima de +7
	
	switch (.@weapon_level) {
	case 1:
		// Weapon Level 1
		// +7→+8: 60%, +8→+9: 40%, +9→+10: 20%
		.@base_rate = 60;
		.@decrease_per_step = 20;
		break;
		
	case 2:
		// Weapon Level 2
		// +7→+8: 40%, +8→+9: 20%, +9→+10: 20%
		.@base_rate = 40;
		.@decrease_per_step = 20;
		break;
		
	case 3:
	case 4:
		// Weapon Level 3/4
		// +7→+8: 20%, +8→+9: 20%, +9→+10: 10%
		.@base_rate = 20;
		.@decrease_per_step = 10;
		break;
		
	default:
		// Padrão (armaduras, etc)
		.@base_rate = 60;
		.@decrease_per_step = 20;
	}
	
	// Calcular taxa final
	.@final_rate = .@base_rate - (.@steps_above_7 * .@decrease_per_step);
	
	// Garantir mínimo de 0%
	if (.@final_rate < 0) {
		.@final_rate = 0;
	}
	
	// Garantir máximo de 100%
	if (.@final_rate > 100) {
		.@final_rate = 100;
	}
	
	return .@final_rate;
}

//═══════════════════════════════════════════════════════════
// USO:
//═══════════════════════════════════════════════════════════

.@refine = 7;
.@weapon_lv = 1;
.@chance = callfunc("F_CalculateRefineRate", .@refine, .@weapon_lv);

mes "Chance de +7 → +8: " + .@chance + "%";
// Resultado: 60%
```

### Função: Calcular Custo de Refino

```javascript
//═══════════════════════════════════════════════════════════
// FUNÇÃO: Calcular custo progressivo de refino
//═══════════════════════════════════════════════════════════

function	script	F_CalculateRefineCost	{
	// getarg(0) = refino atual
	// getarg(1) = weapon level
	
	.@current_refine = getarg(0);
	.@weapon_level = getarg(1);
	
	// ═══════════════════════════════════════════════════
	// CUSTO BASE
	// ═══════════════════════════════════════════════════
	
	// Fórmula: 2000 + (2^refino * 500)
	// Isso cria progressão exponencial:
	// +0→+1: 2,500z
	// +5→+6: 18,000z
	// +9→+10: 258,000z
	
	.@base_cost = 2000 + (pow(2, .@current_refine) * 500);
	
	// ═══════════════════════════════════════════════════
	// MULTIPLICADOR POR WEAPON LEVEL
	// ═══════════════════════════════════════════════════
	
	switch (.@weapon_level) {
	case 1:
		.@multiplier = 1.0;
		break;
	case 2:
		.@multiplier = 1.5;
		break;
	case 3:
		.@multiplier = 2.0;
		break;
	case 4:
		.@multiplier = 3.0;
		break;
	default:
		.@multiplier = 1.0;
	}
	
	.@final_cost = .@base_cost * .@multiplier;
	
	return .@final_cost;
}

//═══════════════════════════════════════════════════════════
// TABELA DE CUSTOS GERADA
//═══════════════════════════════════════════════════════════

/*
WEAPON LEVEL 1:
+0→+1:     2,500z
+1→+2:     3,000z
+2→+3:     4,000z
+3→+4:     6,000z
+4→+5:    10,000z
+5→+6:    18,000z
+6→+7:    34,000z
+7→+8:    66,000z
+8→+9:   130,000z
+9→+10:  258,000z

WEAPON LEVEL 4:
+7→+8:   198,000z
+8→+9:   390,000z
+9→+10:  774,000z
*/
```

### Função: Determinar Material Necessário

```javascript
//═══════════════════════════════════════════════════════════
// FUNÇÃO: Determinar qual material é necessário
//═══════════════════════════════════════════════════════════

function	script	F_GetRefineMaterial	{
	// getarg(0) = refino atual
	// getarg(1) = weapon level
	// getarg(2) = é arma? (1) ou armadura? (0)
	
	.@current_refine = getarg(0);
	.@weapon_level = getarg(1);
	.@is_weapon = getarg(2);
	
	// ═══════════════════════════════════════════════════
	// MATERIAIS:
	// 985 = Elunium (armas level 1-2, armaduras)
	// 984 = Oridecon (armas level 3-4)
	// 1010 = Phracon (até +7, opcional)
	// 1011 = Emveretarcon (até +7, opcional)
	// ═══════════════════════════════════════════════════
	
	if (.@is_weapon) {
		// ARMAS
		if (.@weapon_level >= 3) {
			$@refine_material_id = 984;      // Oridecon
			$@refine_material_name$ = "Oridecon";
			$@refine_material_amount = 1;
		}
		else {
			if (.@weapon_level == 2) {
				$@refine_material_id = 985;      // Elunium
				$@refine_material_name$ = "Elunium";
				$@refine_material_amount = 2;    // Level 2 usa 2x
			}
			else {
				$@refine_material_id = 985;      // Elunium
				$@refine_material_name$ = "Elunium";
				$@refine_material_amount = 1;
			}
		}
	}
	else {
		// ARMADURAS
		$@refine_material_id = 985;          // Elunium
		$@refine_material_name$ = "Elunium";
		$@refine_material_amount = 1;
	}
	
	return 1;
}

//═══════════════════════════════════════════════════════════
// USO:
//═══════════════════════════════════════════════════════════

.@refine = 7;
.@wlv = 3;
.@is_weapon = 1;

callfunc("F_GetRefineMaterial", .@refine, .@wlv, .@is_weapon);

mes "Material: " + $@refine_material_name$;
mes "Quantidade: " + $@refine_material_amount;
// Resultado: Oridecon x1
```

---

## 🎓 Projeto Completo: Sistema de Refino Realista

```javascript
//═══════════════════════════════════════════════════════════
// PROJETO: COMPLETE REFINE SYSTEM
// Sistema profissional de refino com todas as features
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Mestre Refinador	4_M_REPAIR	{
	
	mes "[Mestre Refinador]";
	mes "^FFD700╔══════════════════════════╗^000000";
	mes "^FFD700║  MASTER REFINER          ║^000000";
	mes "^FFD700╚══════════════════════════╝^000000";
	mes " ";
	mes "Posso refinar seus equipamentos!";
	mes "Mas tome cuidado...";
	next;
	
	while(1) {
		mes "[Refinador]";
		mes "O que deseja?";
		
		switch(select("Refinar Equipamento:Ver Taxas de Sucesso:Refino Seguro:Downgrade:Estatísticas:Sair")) {
		case 1:
			callsub(S_RefineEquipment);
			break;
		case 2:
			callsub(S_ShowRates);
			break;
		case 3:
			callsub(S_SafeRefine);
			break;
		case 4:
			callsub(S_Downgrade);
			break;
		case 5:
			callsub(S_Statistics);
			break;
		case 6:
			mes "[Refinador]";
			mes "Boa sorte nas aventuras!";
			close;
		}
	}
	end;

//═══════════════════════════════════════════════════════════
// SUB: Refinar Equipamento
//═══════════════════════════════════════════════════════════

S_RefineEquipment:
	mes "[Refinar]";
	mes "Qual equipamento refinar?";
	next;
	
	// ═══════════════════════════════════════════════════
	// PASSO 1: Selecionar Slot
	// ═══════════════════════════════════════════════════
	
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
		"Arma (Direita)",
		"Arma/Escudo (Esquerda)",
		"Manto",
		"Sapatos";
	
	// Construir menu com slots equipados
	cleararray .@valid_slots[0], 0, 10;
	.@valid_count = 0;
	.@menu$ = "";
	
	for (.@i = 0; .@i < getarraysize(.@slots); .@i++) {
		.@id = getequipid(.@slots[.@i]);
		
		if (.@id > 0) {
			.@refine = getequiprefinerycnt(.@slots[.@i]);
			.@name$ = getitemname(.@id);
			
			.@menu$ += .@names$[.@i] + " (+" + .@refine + " " + .@name$ + "):";
			.@valid_slots[.@valid_count] = .@slots[.@i];
			.@valid_count++;
		}
	}
	
	if (.@valid_count == 0) {
		mes "[Refinador]";
		mes "^FF0000Você não tem nada equipado!^000000";
		next;
		return;
	}
	
	.@menu$ += "Cancelar";
	
	.@choice = select(.@menu$) - 1;
	
	if (.@choice >= .@valid_count) {
		mes "Cancelado.";
		next;
		return;
	}
	
	// ═══════════════════════════════════════════════════
	// PASSO 2: Obter Informações do Item
	// ═══════════════════════════════════════════════════
	
	.@target_slot = .@valid_slots[.@choice];
	.@item_id = getequipid(.@target_slot);
	.@item_name$ = getitemname(.@item_id);
	.@current_refine = getequiprefinerycnt(.@target_slot);
	.@item_type = getiteminfo(.@item_id, 2);
	.@weapon_level = getiteminfo(.@item_id, 13);
	.@is_weapon = (.@item_type == IT_WEAPON) ? 1 : 0;
	
	// ═══════════════════════════════════════════════════
	// PASSO 3: Verificar Limite
	// ═══════════════════════════════════════════════════
	
	if (.@current_refine >= 10) {
		mes "[Refinador]";
		mes "^FF0000Este item já está +10!^000000";
		mes "Não posso refinar mais.";
		next;
		return;
	}
	
	// ═══════════════════════════════════════════════════
	// PASSO 4: Calcular Chance e Custo
	// ═══════════════════════════════════════════════════
	
	.@success_rate = callfunc("F_CalculateRefineRate", .@current_refine, .@weapon_level);
	.@zeny_cost = callfunc("F_CalculateRefineCost", .@current_refine, .@weapon_level);
	
	// Determinar material
	callfunc("F_GetRefineMaterial", .@current_refine, .@weapon_level, .@is_weapon);
	
	// ═══════════════════════════════════════════════════
	// PASSO 5: Mostrar Informações
	// ═══════════════════════════════════════════════════
	
	mes "[Refinar]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^FFD700Item:^000000";
	mes "+" + .@current_refine + " " + .@item_name$;
	mes " ";
	mes "^00FF00Custo:^000000";
	mes "• Zeny: " + .@zeny_cost + "z";
	mes "• " + $@refine_material_name$ + " x" + $@refine_material_amount;
	mes " ";
	mes "^FFD700Chance:^000000 " + .@success_rate + "%";
	
	if (.@current_refine >= 7) {
		mes " ";
		mes "^FF0000⚠ ATENÇÃO:^000000";
		mes "^FF0000Ao falhar, o equipamento QUEBRA!^000000";
	}
	
	next;
	
	// ═══════════════════════════════════════════════════
	// PASSO 6: Confirmação
	// ═══════════════════════════════════════════════════
	
	mes "[Refinador]";
	mes "Confirmar refino?";
	mes "+" + .@current_refine + " → +" + (.@current_refine + 1);
	
	if (select("^00FF00Confirmar^000000:^FF0000Cancelar^000000") == 2) {
		mes "Refino cancelado.";
		next;
		return;
	}
	
	// ═══════════════════════════════════════════════════
	// PASSO 7: Validações
	// ═══════════════════════════════════════════════════
	
	// Zeny
	if (Zeny < .@zeny_cost) {
		mes "[Refinador]";
		mes "^FF0000Zeny insuficiente!^000000";
		mes " ";
		mes "Necessário: " + .@zeny_cost + "z";
		mes "Você tem: " + Zeny + "z";
		next;
		return;
	}
	
	// Material
	if (countitem($@refine_material_id) < $@refine_material_amount) {
		mes "[Refinador]";
		mes "^FF0000Material insuficiente!^000000";
		mes " ";
		mes "Necessário: " + $@refine_material_name$ + " x" + $@refine_material_amount;
		mes "Você tem: " + countitem($@refine_material_id);
		next;
		return;
	}
	
	// ═══════════════════════════════════════════════════
	// PASSO 8: Cobrar
	// ═══════════════════════════════════════════════════
	
	Zeny -= .@zeny_cost;
	delitem $@refine_material_id, $@refine_material_amount;
	
	// ═══════════════════════════════════════════════════
	// PASSO 9: Processo de Refino
	// ═══════════════════════════════════════════════════
	
	mes "[Refinador]";
	mes "^FFD700*Marteladas intensas*^000000";
	mes "^FFD700*Faíscas voam*^000000";
	mes "^FFD700*Calor intenso*^000000";
	next;
	
	// Rolar dado
	.@roll = rand(1, 100);
	
	// ═══════════════════════════════════════════════════
	// RESULTADO: SUCESSO
	// ═══════════════════════════════════════════════════
	
	if (.@roll <= .@success_rate) {
		successrefitem .@target_slot;
		
		mes "[Refinador]";
		mes "^00FF00╔══════════════════════════╗^000000";
		mes "^00FF00║      SUCESSO!            ║^000000";
		mes "^00FF00╚══════════════════════════╝^000000";
		mes " ";
		mes "Seu equipamento foi refinado!";
		mes " ";
		mes "^FFD700+" + (.@current_refine + 1) + " " + .@item_name$ + "^000000";
		
		specialeffect2 EF_REFINEOK;
		
		// Anúncio local
		announce strcharinfo(0) + " refinou +" + (.@current_refine + 1) + " " + .@item_name$ + "!", bc_self;
		
		// Anúncio global para refinos altos
		if ((.@current_refine + 1) >= 9) {
			announce "[Refinação] " + strcharinfo(0) + " refinou +" + (.@current_refine + 1) + " " + .@item_name$ + "!", bc_all;
		}
		
		// Salvar estatística
		#refine_success_count++;
	}
	
	// ═══════════════════════════════════════════════════
	// RESULTADO: FALHA
	// ═══════════════════════════════════════════════════
	
	else {
		// Se +7 ou mais, QUEBRA!
		if (.@current_refine >= 7) {
			failedrefitem .@target_slot;
			
			mes "[Refinador]";
			mes "^FF0000╔══════════════════════════╗^000000";
			mes "^FF0000║      FALHOU!             ║^000000";
			mes "^FF0000╚══════════════════════════╝^000000";
			mes " ";
			mes "^FF0000O equipamento QUEBROU!^000000";
			mes " ";
			mes "^777777" + .@item_name$ + " foi destruído...^000000";
			mes " ";
			mes "Sinto muito pela sua perda.";
			
			specialeffect2 EF_REFINEFAIL;
			
			// Log
			logmes "Refino falhou: +" + .@current_refine + " " + .@item_name$ + " quebrou";
			
			// Estatística
			#refine_fail_count++;
			#refine_broken_count++;
		}
		// Até +7, não quebra
		else {
			mes "[Refinador]";
			mes "^FFD700╔══════════════════════════╗^000000";
			mes "^FFD700║      FALHOU!             ║^000000";
			mes "^FFD700╚══════════════════════════╝^000000";
			mes " ";
			mes "O refino falhou...";
			mes "Mas o equipamento está seguro!";
			mes " ";
			mes "Tente novamente!";
			
			// Estatística
			#refine_fail_count++;
		}
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Ver Taxas
//═══════════════════════════════════════════════════════════

S_ShowRates:
	mes "[Tabelas de Taxa]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	next;
	
	mes "[Weapon Level 1]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00+0 a +7: 100% (seguro)^000000";
	mes "+7 → +8: 60%";
	mes "+8 → +9: 40%";
	mes "+9 → +10: 20%";
	mes " ";
	mes "Material: Elunium";
	next;
	
	mes "[Weapon Level 2]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00+0 a +7: 100% (seguro)^000000";
	mes "+7 → +8: 40%";
	mes "+8 → +9: 20%";
	mes "+9 → +10: 20%";
	mes " ";
	mes "Material: Elunium x2";
	next;
	
	mes "[Weapon Level 3/4]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00+0 a +7: 100% (seguro)^000000";
	mes "+7 → +8: 20%";
	mes "+8 → +9: 20%";
	mes "+9 → +10: 10%";
	mes " ";
	mes "Material: Oridecon";
	next;
	
	mes "[IMPORTANTE]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^FF0000⚠ De +7 em diante:^000000";
	mes "Ao falhar, o equipamento";
	mes "será DESTRUÍDO!";
	mes " ";
	mes "Refine com cuidado!";
	next;
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Refino Seguro (não quebra, reduz)
//═══════════════════════════════════════════════════════════

S_SafeRefine:
	mes "[Refino Seguro]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Este é um método especial!";
	mes " ";
	mes "^00FF00Se FALHAR:^000000";
	mes "• Refino reduz -1";
	mes "• Equipamento NÃO quebra";
	mes " ";
	mes "^FFD700Custo: 3x mais caro^000000";
	next;
	
	mes "[Refino Seguro]";
	mes "Deseja usar este método?";
	
	if (select("Sim:Não") == 2) {
		return;
	}
	
	mes "[Refino Seguro]";
	mes "^777777(Implementação similar ao refino normal)^000000";
	mes "^777777(Usar downrefitem em vez de failedrefitem)^000000";
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Downgrade
//═══════════════════════════════════════════════════════════

S_Downgrade:
	mes "[Downgrade]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Posso reduzir o refino";
	mes "do seu equipamento em -1.";
	mes " ";
	mes "Útil para ajustes.";
	mes " ";
	mes "Custo: 10,000z";
	next;
	
	if (select("Reduzir:Cancelar") == 2) {
		return;
	}
	
	// Selecionar slot (similar ao refino)
	mes "[Downgrade]";
	mes "Qual equipamento?";
	// ... (implementação similar)
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Estatísticas
//═══════════════════════════════════════════════════════════

S_Statistics:
	mes "[Suas Estatísticas]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Total de refinos:";
	mes "• Sucessos: ^00FF00" + #refine_success_count + "^000000";
	mes "• Falhas: ^FFD700" + #refine_fail_count + "^000000";
	mes "• Quebrados: ^FF0000" + #refine_broken_count + "^000000";
	mes " ";
	
	.@total = #refine_success_count + #refine_fail_count;
	
	if (.@total > 0) {
		.@success_rate = (#refine_success_count * 100) / .@total;
		mes "Taxa de sucesso: " + .@success_rate + "%";
	}
	
	next;
	return;
}

//═══════════════════════════════════════════════════════════
// FUNÇÕES AUXILIARES (incluir no arquivo functions.txt)
//═══════════════════════════════════════════════════════════

// F_CalculateRefineRate (já definida acima)
// F_CalculateRefineCost (já definida acima)
// F_GetRefineMaterial (já definida acima)
```

---

## 📚 Resumo

Você aprendeu:

✅ **successrefitem** - Aumenta refino em +1  
✅ **failedrefitem** - QUEBRA o equipamento (use com cuidado!)  
✅ **downrefitem** - Reduz refino em -1  
✅ **Tabelas de chance** - Por weapon level e refino  
✅ **Cálculos** - Chance, custo, materiais  
✅ **Zona segura** - +0 a +7 (100%)  
✅ **Zona perigosa** - +7 a +10 (quebra ao falhar)  
✅ **Sistema completo** - Validações, feedback, estatísticas  

### Checklist de Maestria

- [ ] Entendo a diferença entre successrefitem, failedrefitem e downrefitem?
- [ ] Sei as taxas de sucesso para cada weapon level?
- [ ] Sempre valido materiais e Zeny ANTES de cobrar?
- [ ] Implemento feedback claro (sucesso/falha)?
- [ ] Uso failedrefitem APENAS quando apropriado (+7+)?
- [ ] Calculo custos progressivos corretamente?
- [ ] Mantenho estatísticas de refinos?

### Erros Comuns

```javascript
// ❌ ERRO 1: Usar failedrefitem antes de +7
if (.@roll > .@chance) {
	failedrefitem EQP_HAND_R;  // QUEBRA até em +3!
}

// ✅ CORRETO:
if (.@roll > .@chance) {
	if (.@current_refine >= 7) {
		failedrefitem EQP_HAND_R;  // Só quebra +7+
	}
	else {
		mes "Falhou, mas está seguro!";
	}
}

// ❌ ERRO 2: Não verificar refino máximo
successrefitem EQP_HAND_R;  // E se já está +10?

// ✅ CORRETO:
.@refine = getequiprefinerycnt(EQP_HAND_R);
if (.@refine < 10) {
	successrefitem EQP_HAND_R;
}

// ❌ ERRO 3: Cobrar DEPOIS de falhar
.@roll = rand(1, 100);
if (.@roll <= .@chance) {
	Zeny -= 10000;  // Só cobra se sucesso?!
	successrefitem EQP_HAND_R;
}

// ✅ CORRETO: Cobrar SEMPRE (antes de tentar)
Zeny -= 10000;
delitem 985, 1;

.@roll = rand(1, 100);
if (.@roll <= .@chance) {
	successrefitem EQP_HAND_R;
}
else {
	failedrefitem EQP_HAND_R;
}

// ❌ ERRO 4: Não salvar nome antes de quebrar
.@roll = rand(1, 100);
if (.@roll > .@chance) {
	failedrefitem EQP_HAND_R;
	.@name$ = getequipname(EQP_HAND_R);  // Vazio! Item foi removido!
	mes "Seu " + .@name$ + " quebrou!";
}

// ✅ CORRETO: Salvar ANTES
.@name$ = getequipname(EQP_HAND_R);
.@roll = rand(1, 100);
if (.@roll > .@chance) {
	failedrefitem EQP_HAND_R;
	mes "Seu " + .@name$ + " quebrou!";
}
```

---

**[→ Próxima Aula: Consumíveis e Efeitos](aula-07-consumiveis.md)**

[← Aula Anterior](aula-05-equipamentos.md) | [Voltar ao Módulo](README.md)
