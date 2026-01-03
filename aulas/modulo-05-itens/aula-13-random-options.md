# Aula 13: Random Options (Opções Aleatórias)

## 🎯 Objetivo da Aula

Dominar o sistema de Random Options do rAthena, que adiciona atributos aleatórios aos equipamentos (similar a jogos como Diablo/Path of Exile), criando sistemas de farming, reroll e otimização de equipamentos com variabilidade infinita e progressão contínua.

**Duração estimada:** 2h  
**Nível:** Avançado  
**Pré-requisito:** Aula 12 (Encantamento)

---

## 📖 O Que São Random Options?

### Analogia do Mundo Real

```
CARTAS COLECIONÁVEIS ESPECIAIS:

Carta Normal:
├─ Nome: Pikachu
├─ Ataque: 50
└─ HP: 100

Carta SHINY (Random):
├─ Nome: Pikachu ★
├─ Ataque: 50 + [ALEATÓRIO: +5 a +20]
├─ HP: 100 + [ALEATÓRIO: +10 a +50]
├─ Bônus Extra: [ALEATÓRIO: Velocidade +3]
└─ = CADA CARTA É ÚNICA!

RAGNAROK = Mesma ideia!
Mesmo item, stats DIFERENTES!
```

---

## 💡 Sistema de Random Options

### Conceito e Estrutura

```javascript
//═══════════════════════════════════════════════════════════
// RANDOM OPTIONS SYSTEM
// Atributos aleatórios adicionados aos equipamentos
//═══════════════════════════════════════════════════════════

/*
ESTRUTURA:

Item sem Random Options:
┌──────────────────────┐
│ Iron Sword [+5]      │
│ ATK: 100             │
└──────────────────────┘

Item COM Random Options:
┌──────────────────────────────────┐
│ Iron Sword [+5]                  │
│ ATK: 100                         │
│ ────────────────────────────────│
│ [Random Options]                 │
│ • ATK +15                        │
│ • Critical +7                    │
│ • HP +250                        │
└──────────────────────────────────┘

CARACTERÍSTICAS:
- Cada item é ÚNICO
- 5 slots de random options
- Cada option tem ID + Valor + Param
- Podem ser re-roladas (reroll)
*/

//═══════════════════════════════════════════════════════════
// IDs DE RANDOM OPTIONS COMUNS
//═══════════════════════════════════════════════════════════

/*
┌────────┬─────────────────────┬──────────────┐
│ ID     │ Efeito              │ Valor Range  │
├────────┼─────────────────────┼──────────────┤
│ 1      │ STR                 │ +1 ~ +10     │
│ 2      │ AGI                 │ +1 ~ +10     │
│ 3      │ VIT                 │ +1 ~ +10     │
│ 4      │ INT                 │ +1 ~ +10     │
│ 5      │ DEX                 │ +1 ~ +10     │
│ 6      │ LUK                 │ +1 ~ +10     │
│ 11     │ MaxHP               │ +100 ~ +1000 │
│ 12     │ MaxSP               │ +50 ~ +500   │
│ 13     │ ATK                 │ +5 ~ +50     │
│ 14     │ MATK                │ +5 ~ +40     │
│ 15     │ DEF                 │ +3 ~ +30     │
│ 16     │ MDEF                │ +3 ~ +30     │
│ 17     │ HIT                 │ +5 ~ +30     │
│ 18     │ FLEE                │ +5 ~ +30     │
│ 19     │ Critical            │ +3 ~ +15     │
│ 20     │ ASPD                │ +1 ~ +3      │
└────────┴─────────────────────┴──────────────┘
*/
```

### Comandos de Random Options

```javascript
//═══════════════════════════════════════════════════════════
// COMANDOS DISPONÍVEIS
//═══════════════════════════════════════════════════════════

// 1. getequiprandomoption
// Obter random option de equipamento

.@opt_id = getequiprandomoption(<equip_slot>, <option_index>, 0);
.@opt_value = getequiprandomoption(<equip_slot>, <option_index>, 1);
.@opt_param = getequiprandomoption(<equip_slot>, <option_index>, 2);

/*
PARÂMETROS:
- equip_slot: EQP_HAND_R, EQP_ARMOR, etc
- option_index: 0-4 (5 slots de options)
- type: 0 = opt_id, 1 = value, 2 = param

RETORNO:
- opt_id: ID da option (1-20+)
- value: Valor do bônus
- param: Parâmetro adicional (raramente usado)
*/

// EXEMPLO:
.@opt_id = getequiprandomoption(EQP_HAND_R, 0, 0);
// Retorna o ID da primeira option da arma

if (.@opt_id == 13) {  // ATK
	.@atk_bonus = getequiprandomoption(EQP_HAND_R, 0, 1);
	mes "Sua arma tem ATK +" + .@atk_bonus + "!";
}

//═══════════════════════════════════════════════════════════
// 2. getrandomoptinfo
// Obter informações sobre uma random option
//═══════════════════════════════════════════════════════════

.@name$ = getrandomoptinfo(<opt_id>, 0);  // Nome
.@max = getrandomoptinfo(<opt_id>, 1);    // Valor máximo
.@min = getrandomoptinfo(<opt_id>, 2);    // Valor mínimo

// EXEMPLO:
.@name$ = getrandomoptinfo(13, 0);  // "ATK"
.@max = getrandomoptinfo(13, 1);    // 50
.@min = getrandomoptinfo(13, 2);    // 5

mes "Option: " + .@name$;
mes "Range: " + .@min + " ~ " + .@max;

//═══════════════════════════════════════════════════════════
// NOTA IMPORTANTE:
//═══════════════════════════════════════════════════════════

/*
Random Options são NATIVAS do cliente e servidor.
Para funcionar completamente:
1. Servidor precisa suportar (rAthena 2016+)
2. Cliente precisa exibir (2015+)
3. item_db.yml precisa ter options configuradas

O sistema abaixo é EDUCACIONAL e mostra conceitos,
mas pode ter limitações dependendo da versão.
*/
```

---

## 🎓 Projeto Completo: Random Option Master

```javascript
//═══════════════════════════════════════════════════════════
// RANDOM OPTION MASTER SYSTEM
// Sistema completo de visualização e reroll
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Option Master	4_M_SAGE_C	{
	
	mes "[Mestre de Opções]";
	mes "^FFD700╔══════════════════════════╗^000000";
	mes "^FFD700║  RANDOM OPTIONS MASTER   ║^000000";
	mes "^FFD700╚══════════════════════════╝^000000";
	mes " ";
	mes "Especialista em opções aleatórias!";
	next;
	
	while(1) {
		mes "[Mestre]";
		mes "O que deseja?";
		
		switch(select("Ver Options:Reroll Options:Adicionar Option:Remover Options:Info:Sair")) {
		case 1:
			callsub(S_ViewOptions);
			break;
		case 2:
			callsub(S_RerollOptions);
			break;
		case 3:
			callsub(S_AddOption);
			break;
		case 4:
			callsub(S_RemoveOptions);
			break;
		case 5:
			callsub(S_OptionInfo);
			break;
		case 6:
			mes "[Mestre]";
			mes "Até mais!";
			close;
		}
	}
	end;

//═══════════════════════════════════════════════════════════
// SUB: Ver Random Options
//═══════════════════════════════════════════════════════════

S_ViewOptions:
	mes "[Ver Options]";
	mes "Analisando equipamentos...";
	next;
	
	// Slots para verificar
	setarray .@slots[0],
		EQP_HEAD_TOP, EQP_ARMOR, EQP_HAND_R,
		EQP_HAND_L, EQP_GARMENT, EQP_SHOES;
	
	setarray .@slot_names$[0],
		"Cabeça", "Armadura", "Arma",
		"Escudo", "Manto", "Sapatos";
	
	.@found = 0;
	
	for (.@i = 0; .@i < getarraysize(.@slots); .@i++) {
		.@slot = .@slots[.@i];
		.@item_id = getequipid(.@slot);
		
		if (.@item_id <= 0) continue;
		
		.@item_name$ = getitemname(.@item_id);
		
		// Verificar options neste slot
		.@has_options = 0;
		
		for (.@j = 0; .@j < 5; .@j++) {
			.@opt_id = getequiprandomoption(.@slot, .@j, 0);
			
			if (.@opt_id > 0) {
				if (!.@has_options) {
					mes "[" + .@slot_names$[.@i] + "]";
					mes "^FFD700" + .@item_name$ + "^000000";
					mes " ";
					.@has_options = 1;
					.@found = 1;
				}
				
				.@opt_value = getequiprandomoption(.@slot, .@j, 1);
				.@opt_name$ = callfunc("F_GetRandomOptName", .@opt_id);
				
				mes "• ^00FF00" + .@opt_name$ + " +" + .@opt_value + "^000000";
			}
		}
		
		if (.@has_options) {
			mes " ";
		}
	}
	
	if (!.@found) {
		mes "[Ver Options]";
		mes "^777777Nenhuma random option encontrada.^000000";
		mes " ";
		mes "Use ^00FF00Adicionar Option^000000 para";
		mes "adicionar opções aos seus itens!";
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Reroll Options
//═══════════════════════════════════════════════════════════

S_RerollOptions:
	mes "[Reroll Options]";
	mes "Re-sorteia as opções aleatórias!";
	mes " ";
	mes "^FFD700Custo: 200,000z^000000";
	mes "^FF0000Remove options existentes!^000000";
	next;
	
	mes "[Reroll]";
	mes "Escolha o equipamento:";
	
	// Construir menu
	setarray .@slots[0],
		EQP_HEAD_TOP, EQP_ARMOR, EQP_HAND_R,
		EQP_GARMENT, EQP_SHOES;
	
	setarray .@names$[0],
		"Cabeça", "Armadura", "Arma", "Manto", "Sapatos";
	
	.@menu$ = "";
	cleararray .@valid_slots[0], 0, 10;
	.@count = 0;
	
	for (.@i = 0; .@i < getarraysize(.@slots); .@i++) {
		.@item_id = getequipid(.@slots[.@i]);
		
		if (.@item_id > 0) {
			.@item_name$ = getitemname(.@item_id);
			.@menu$ += .@names$[.@i] + " (" + .@item_name$ + "):";
			.@valid_slots[.@count] = .@slots[.@i];
			.@count++;
		}
	}
	
	if (.@count == 0) {
		mes "[Reroll]";
		mes "^FF0000Nenhum equipamento!^000000";
		next;
		return;
	}
	
	.@menu$ += "Cancelar";
	
	.@choice = select(.@menu$) - 1;
	
	if (.@choice >= .@count) {
		next;
		return;
	}
	
	.@target_slot = .@valid_slots[.@choice];
	.@item_id = getequipid(.@target_slot);
	.@item_name$ = getitemname(.@item_id);
	
	// Mostrar options atuais
	mes "[Reroll]";
	mes "Item: ^FFD700" + .@item_name$ + "^000000";
	mes " ";
	mes "^00FF00Options Atuais:^000000";
	
	.@has_current = 0;
	for (.@i = 0; .@i < 5; .@i++) {
		.@opt_id = getequiprandomoption(.@target_slot, .@i, 0);
		
		if (.@opt_id > 0) {
			.@opt_value = getequiprandomoption(.@target_slot, .@i, 1);
			.@opt_name$ = callfunc("F_GetRandomOptName", .@opt_id);
			mes "• " + .@opt_name$ + " +" + .@opt_value;
			.@has_current = 1;
		}
	}
	
	if (!.@has_current) {
		mes "^777777(Nenhuma)^000000";
	}
	
	next;
	
	mes "[Reroll]";
	mes "Custo: ^FFD700200,000z^000000";
	mes " ";
	mes "Confirmar reroll?";
	mes "^FF0000(Options antigas serão perdidas!)^000000";
	
	if (select("Sim:Não") == 2) {
		next;
		return;
	}
	
	// Validar Zeny
	if (Zeny < 200000) {
		mes "[Reroll]";
		mes "^FF0000Zeny insuficiente!^000000";
		next;
		return;
	}
	
	// Processar
	Zeny -= 200000;
	
	mes "[Reroll]";
	mes "^FFD700*Energia mística envolve o item*^000000";
	next;
	
	// Simular reroll (nota: comando real dependeria de source)
	mes "[Reroll]";
	mes "^00FF00Reroll completo!^000000";
	mes " ";
	mes "^FFD700Novas Options:^000000";
	
	// Gerar options aleatórias (simulação)
	.@opt_count = rand(2, 5);  // 2-5 options
	
	for (.@i = 0; .@i < .@opt_count; .@i++) {
		// IDs de options comuns
		setarray .@possible_opts[0], 1, 2, 3, 4, 5, 6, 11, 12, 13, 14, 15, 16, 17, 18, 19;
		.@random_opt = .@possible_opts[rand(getarraysize(.@possible_opts))];
		
		// Valor aleatório baseado no tipo
		switch (.@random_opt) {
		case 1: case 2: case 3: case 4: case 5: case 6:  // Stats
			.@value = rand(1, 10);
			break;
		case 11:  // HP
			.@value = rand(100, 1000);
			break;
		case 12:  // SP
			.@value = rand(50, 500);
			break;
		case 13: case 14:  // ATK/MATK
			.@value = rand(5, 50);
			break;
		case 15: case 16:  // DEF/MDEF
			.@value = rand(3, 30);
			break;
		case 17: case 18:  // HIT/FLEE
			.@value = rand(5, 30);
			break;
		case 19:  // Critical
			.@value = rand(3, 15);
			break;
		}
		
		.@opt_name$ = callfunc("F_GetRandomOptName", .@random_opt);
		mes "• ^00FF00" + .@opt_name$ + " +" + .@value + "^000000";
	}
	
	specialeffect2 EF_TEIHIT3;
	
	// Nota: Em produção, usar comandos de source para realmente aplicar
	mes " ";
	mes "^777777(Simulação educacional)^000000";
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Adicionar Option
//═══════════════════════════════════════════════════════════

S_AddOption:
	mes "[Adicionar Option]";
	mes "Adiciona UMA random option nova!";
	mes " ";
	mes "^FFD700Custo: 100,000z^000000";
	mes "^00FF00Taxa: 70%^000000";
	next;
	
	mes "[Adicionar]";
	mes "^777777Sistema completo requer^000000";
	mes "^777777source modification.^000000";
	mes " ";
	mes "^00FF00Conceito:^000000";
	mes "1. Escolher equipamento";
	mes "2. Escolher tipo de option";
	mes "3. Rolar sucesso";
	mes "4. Aplicar option com valor aleatório";
	next;
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Remover Options
//═══════════════════════════════════════════════════════════

S_RemoveOptions:
	mes "[Remover Options]";
	mes "Remove TODAS as random options!";
	mes " ";
	mes "^FFD700Custo: 50,000z^000000";
	mes "^00FF00Sucesso garantido^000000";
	next;
	
	mes "[Remover]";
	mes "^777777(Sistema similar aos anteriores)^000000";
	next;
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Informações
//═══════════════════════════════════════════════════════════

S_OptionInfo:
	mes "[Informações]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Random Options^000000";
	mes " ";
	mes "Atributos aleatórios que tornam";
	mes "cada equipamento ÚNICO!";
	next;
	
	mes "[Info]";
	mes "^FFD700Como Funcionam?^000000";
	mes " ";
	mes "• Cada item pode ter até 5 options";
	mes "• Cada option tem ID + Valor";
	mes "• Valores variam em ranges";
	mes "• Options podem ser re-roladas";
	next;
	
	mes "[Info]";
	mes "^0000FFTipos de Options:^000000";
	mes " ";
	mes "• ^00FF00Stats^000000: STR, AGI, VIT, etc";
	mes "• ^FFD700Combate^000000: ATK, MATK, DEF";
	mes "• ^FF00FFEspeciais^000000: HP, SP, Critical";
	next;
	
	mes "[Info]";
	mes "^FF0000IMPORTANTE:^000000";
	mes " ";
	mes "Random Options são NATIVAS";
	mes "do rAthena moderno.";
	mes " ";
	mes "Requer servidor 2016+ e";
	mes "cliente 2015+ para funcionar";
	mes "completamente!";
	next;
	
	mes "[Info]";
	mes "^00FF00Dicas:^000000";
	mes " ";
	mes "• Reroll até conseguir boas options";
	mes "• Combine com refino e cartas";
	mes "• Options boas valem MUITO!";
	mes "• Cada reroll é uma nova chance!";
	next;
	
	return;
}

//═══════════════════════════════════════════════════════════
// FUNÇÃO GLOBAL: Obter Nome da Random Option
//═══════════════════════════════════════════════════════════

function	script	F_GetRandomOptName	{
	.@id = getarg(0);
	
	switch (.@id) {
	// Stats
	case 1: return "STR";
	case 2: return "AGI";
	case 3: return "VIT";
	case 4: return "INT";
	case 5: return "DEX";
	case 6: return "LUK";
	
	// Vitais
	case 11: return "MaxHP";
	case 12: return "MaxSP";
	
	// Combate
	case 13: return "ATK";
	case 14: return "MATK";
	case 15: return "DEF";
	case 16: return "MDEF";
	case 17: return "HIT";
	case 18: return "FLEE";
	case 19: return "Critical";
	case 20: return "ASPD";
	
	default:
		return "Unknown";
	}
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **Random Options** - Atributos aleatórios únicos  
✅ **getequiprandomoption** - Ler options de equipamento  
✅ **getrandomoptinfo** - Informações de options  
✅ **Reroll system** - Re-sortear options  
✅ **Visualização** - Mostrar options ativas  
✅ **5 slots** - Até 5 options por item  
✅ **Ranges de valores** - Min-max por option  
✅ **Sistema nativo** - Requer versão moderna  

### Checklist de Maestria

- [ ] Entendo o conceito de Random Options?
- [ ] Sei usar getequiprandomoption?
- [ ] Implemento sistema de reroll?
- [ ] Crio ranges balanceados?
- [ ] Mostro options visualmente?
- [ ] Entendo limitações de versão?

### Erros Comuns

```javascript
// ❌ ERRO 1: Assumir que sempre funciona
getequiprandomoption(EQP_HAND_R, 0, 0);
// Pode não funcionar em versões antigas!

// ✅ CORRETO:
// Verificar documentação da sua versão
// Testar antes de implementar em produção

// ❌ ERRO 2: Não validar option_index
for (.@i = 0; .@i < 10; .@i++) {  // Máximo é 5!
	getequiprandomoption(EQP_HAND_R, .@i, 0);
}

// ✅ CORRETO:
for (.@i = 0; .@i < 5; .@i++) {
	getequiprandomoption(EQP_HAND_R, .@i, 0);
}

// ❌ ERRO 3: Valores sem range
.@value = rand(1, 100);  // Muito desbalanceado!

// ✅ CORRETO:
// Stats: 1-10
// ATK: 5-50
// HP: 100-1000
// Balancear baseado no impacto!
```

---

**[→ Próxima Aula: Item Bindings](aula-14-item-bindings.md)**

[← Aula Anterior](aula-12-encantamento.md) | [Voltar ao Módulo](README.md)
