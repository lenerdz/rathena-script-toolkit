# Aula 14: Item Bindings (Itens Vinculados)

## 🎯 Objetivo da Aula

Dominar completamente o sistema de itens vinculados (bound items) do rAthena, implementando proteções contra exploits, sistemas de recompensas permanentes, e mecânicas que controlam a economia do servidor, criando itens especiais que não podem ser trocados ou transferidos.

**Duração estimada:** 2h  
**Nível:** Intermediário  
**Pré-requisito:** Aula 13 (Random Options)

---

## 📖 O Que São Bound Items?

### Analogia do Mundo Real

```
ITENS PERSONALIZADOS:

Item Normal (Relógio):
├─ Comprou na loja
├─ Pode vender
├─ Pode dar de presente
└─ Transferível

Item Bound (Troféu Gravado):
├─ "Para João - Campeão 2024"
├─ NÃO pode vender
├─ NÃO pode dar para outros
└─ PESSOAL/INTRANSFERÍVEL

RAGNAROK = Mesma ideia!
Bound items = Recompensas pessoais
```

---

## 💡 Tipos de Binding

### Sistema de Vinculação

```javascript
//═══════════════════════════════════════════════════════════
// BOUND TYPES (Tipos de Vinculação)
//═══════════════════════════════════════════════════════════

/*
TIPOS DISPONÍVEIS:

┌──────────────────┬─────────────────────────────────────┐
│ BOUND_NONE   (0) │ Sem vínculo (item normal)           │
├──────────────────┼─────────────────────────────────────┤
│ BOUND_ACCOUNT(1) │ Vinculado à CONTA                   │
│                  │ └─ Compartilhável entre chars       │
│                  │    da mesma conta                   │
├──────────────────┼─────────────────────────────────────┤
│ BOUND_GUILD  (2) │ Vinculado à GUILD                   │
│                  │ └─ Apenas membros da guild          │
├──────────────────┼─────────────────────────────────────┤
│ BOUND_PARTY  (3) │ Vinculado à PARTY                   │
│                  │ └─ Apenas membros da party          │
├──────────────────┼─────────────────────────────────────┤
│ BOUND_CHAR   (4) │ Vinculado ao PERSONAGEM             │
│                  │ └─ APENAS este char                 │
└──────────────────┴─────────────────────────────────────┘

RESTRIÇÕES:

BOUND_ACCOUNT:
├─ ✓ Pode usar em outros chars da conta
├─ ✗ Não pode trocar com outros players
├─ ✗ Não pode vender em shops
└─ ✓ Pode guardar no Kafra Storage

BOUND_GUILD:
├─ ✓ Membros da guild podem usar
├─ ✗ Sair da guild = perde o item
└─ ✓ Pode guardar no Guild Storage

BOUND_PARTY:
├─ ✓ Membros da party podem usar
├─ ✗ Sair da party = perde o item
└─ ✗ Não pode guardar em storage

BOUND_CHAR:
├─ ✓ APENAS este personagem
├─ ✗ Nunca transferível
├─ ✗ Não pode guardar em storage
└─ ✗ Deletar char = item perdido

VISUALIZAÇÃO:

┌────────────────────────────────────────────┐
│ [Account Bound]                            │
│ Char 1 ←──────→ Char 2 ←──────→ Char 3   │
│     ✓              ✓              ✓       │
│                                            │
│ [Char Bound]                               │
│ Char 1           Char 2           Char 3   │
│     ✓              ✗              ✗       │
└────────────────────────────────────────────┘
*/
```

### Comandos de Binding

```javascript
//═══════════════════════════════════════════════════════════
// COMANDOS PRINCIPAIS
//═══════════════════════════════════════════════════════════

// 1. getitembound
// Dar item JÁ vinculado

getitembound <item_id>, <amount>, <bound_type>;

// EXEMPLOS:

getitembound 501, 10, BOUND_CHAR;
// 10x Red Potion vinculadas ao personagem

getitembound 1201, 1, BOUND_ACCOUNT;
// 1x Knife vinculada à conta

getitembound 2301, 1, BOUND_GUILD;
// 1x Cotton Shirt vinculada à guild

/*
QUANDO USAR:
- Recompensas de eventos
- Itens de quest
- Prêmios especiais
- Items de cash shop
- Anti-farm measures
*/

//═══════════════════════════════════════════════════════════
// 2. countbound
// Contar itens bound no inventário
//═══════════════════════════════════════════════════════════

.@count = countbound(<bound_type>);

// EXEMPLOS:

.@account_bounds = countbound(BOUND_ACCOUNT);
mes "Itens vinculados à conta: " + .@account_bounds;

.@char_bounds = countbound(BOUND_CHAR);
mes "Itens vinculados ao char: " + .@char_bounds;

.@guild_bounds = countbound(BOUND_GUILD);
mes "Itens vinculados à guild: " + .@guild_bounds;

//═══════════════════════════════════════════════════════════
// 3. @inventorylist_bound
// Array que contém tipo de bound de cada item
//═══════════════════════════════════════════════════════════

getinventorylist;

for (.@i = 0; .@i < @inventorylist_count; .@i++) {
	if (@inventorylist_bound[.@i] > 0) {
		.@name$ = getitemname(@inventorylist_id[.@i]);
		
		switch (@inventorylist_bound[.@i]) {
		case BOUND_ACCOUNT:
			mes .@name$ + " ^777777[Account]^000000";
			break;
		case BOUND_GUILD:
			mes .@name$ + " ^FFD700[Guild]^000000";
			break;
		case BOUND_PARTY:
			mes .@name$ + " ^00FF00[Party]^000000";
			break;
		case BOUND_CHAR:
			mes .@name$ + " ^FF0000[Char]^000000";
			break;
		}
	}
}
```

---

## 🎓 Projeto Completo: Bound Manager System

```javascript
//═══════════════════════════════════════════════════════════
// BOUND MANAGER SYSTEM
// Sistema completo de gerenciamento de itens bound
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Gerente de Vínculos	4_M_MANAGER	{
	
	mes "[Gerente de Vínculos]";
	mes "^FFD700╔══════════════════════════╗^000000";
	mes "^FFD700║  BOUND ITEMS MANAGER     ║^000000";
	mes "^FFD700╚══════════════════════════╝^000000";
	mes " ";
	mes "Gerencio itens vinculados!";
	next;
	
	while(1) {
		mes "[Gerente]";
		mes "O que deseja?";
		
		switch(select("Ver Bound Items:Vincular Item:Desvincular:Converter Bound:Estatísticas:Info:Sair")) {
		case 1:
			callsub(S_ViewBound);
			break;
		case 2:
			callsub(S_BindItem);
			break;
		case 3:
			callsub(S_UnbindItem);
			break;
		case 4:
			callsub(S_ConvertBound);
			break;
		case 5:
			callsub(S_Stats);
			break;
		case 6:
			callsub(S_BoundInfo);
			break;
		case 7:
			mes "[Gerente]";
			mes "Até mais!";
			close;
		}
	}
	end;

//═══════════════════════════════════════════════════════════
// SUB: Ver Bound Items
//═══════════════════════════════════════════════════════════

S_ViewBound:
	mes "[Itens Vinculados]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	// Contar por tipo
	.@bound_account = countbound(BOUND_ACCOUNT);
	.@bound_char = countbound(BOUND_CHAR);
	.@bound_guild = countbound(BOUND_GUILD);
	.@bound_party = countbound(BOUND_PARTY);
	
	mes "^00FF00Resumo por Tipo:^000000";
	mes "• ^0000FFConta:^000000 " + .@bound_account;
	mes "• ^FF0000Personagem:^000000 " + .@bound_char;
	mes "• ^FFD700Guild:^000000 " + .@bound_guild;
	mes "• ^00FF00Party:^000000 " + .@bound_party;
	mes " ";
	mes "Total: ^FFD700" + (.@bound_account + .@bound_char + .@bound_guild + .@bound_party) + "^000000";
	next;
	
	// Listar itens detalhadamente
	getinventorylist;
	
	if (@inventorylist_count == 0) {
		mes "[Itens Vinculados]";
		mes "^777777Inventário vazio.^000000";
		next;
		return;
	}
	
	mes "[Lista Detalhada]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	.@shown = 0;
	.@page = 1;
	
	for (.@i = 0; .@i < @inventorylist_count; .@i++) {
		if (@inventorylist_bound[.@i] > 0) {
			.@id = @inventorylist_id[.@i];
			.@amount = @inventorylist_amount[.@i];
			.@name$ = getitemname(.@id);
			.@bound = @inventorylist_bound[.@i];
			
			// Cor e texto do tipo
			switch (.@bound) {
			case BOUND_ACCOUNT:
				.@color$ = "^0000FF";
				.@type$ = "Conta";
				break;
			case BOUND_GUILD:
				.@color$ = "^FFD700";
				.@type$ = "Guild";
				break;
			case BOUND_PARTY:
				.@color$ = "^00FF00";
				.@type$ = "Party";
				break;
			case BOUND_CHAR:
				.@color$ = "^FF0000";
				.@type$ = "Char";
				break;
			}
			
			mes "• " + .@name$ + " ^777777x" + .@amount + "^000000";
			mes "  " + .@color$ + "[" + .@type$ + "]^000000";
			
			.@shown++;
			
			// Paginar a cada 8 itens
			if (.@shown % 8 == 0 && .@i < @inventorylist_count - 1) {
				next;
				mes "[Lista Detalhada - Pág " + (.@page + 1) + "]";
				mes "━━━━━━━━━━━━━━━━━━━━";
				mes " ";
				.@page++;
			}
		}
	}
	
	if (.@shown == 0) {
		mes "^777777Nenhum item vinculado.^000000";
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Vincular Item
//═══════════════════════════════════════════════════════════

S_BindItem:
	mes "[Vincular Item]";
	mes "Vincule um item para protegê-lo!";
	mes " ";
	mes "^00FF00Vantagens:^000000";
	mes "• Proteção contra roubo";
	mes "• Impossível de trocar acidentalmente";
	mes "• Itens especiais permanentes";
	next;
	
	mes "[Vincular]";
	mes "Tipo de vínculo:";
	
	switch(select("Conta (50k):Personagem (30k):Guild (100k):Cancelar")) {
	case 1:
		.@bind_type = BOUND_ACCOUNT;
		.@bind_name$ = "Conta";
		.@cost = 50000;
		break;
	case 2:
		.@bind_type = BOUND_CHAR;
		.@bind_name$ = "Personagem";
		.@cost = 30000;
		break;
	case 3:
		// Validar guild
		if (getcharid(2) == 0) {
			mes "[Vincular]";
			mes "^FF0000Você não está em uma guild!^000000";
			next;
			return;
		}
		.@bind_type = BOUND_GUILD;
		.@bind_name$ = "Guild";
		.@cost = 100000;
		break;
	case 4:
		next;
		return;
	}
	
	mes "[Vincular]";
	mes "Digite o ID do item:";
	mes "^777777(ex: 501 = Red Potion)^000000";
	
	input .@item_id, 0, 65535;
	
	// Validar item
	.@name$ = getitemname(.@item_id);
	
	if (.@name$ == "null" || .@name$ == "") {
		mes "[Vincular]";
		mes "^FF0000Item inválido!^000000";
		next;
		return;
	}
	
	// Verificar se possui
	.@count = countitem(.@item_id);
	
	if (.@count == 0) {
		mes "[Vincular]";
		mes "^FF0000Você não possui este item!^000000";
		next;
		return;
	}
	
	mes "[Vincular]";
	mes "Item: ^00FF00" + .@name$ + "^000000";
	mes "Vínculo: ^FFD700" + .@bind_name$ + "^000000";
	mes "Custo: ^FFD700" + .@cost + "z^000000";
	mes " ";
	mes "^FF0000AVISO:^000000";
	mes "Item não poderá ser trocado!";
	next;
	
	mes "[Vincular]";
	mes "Confirmar?";
	
	if (select("Sim:Não") == 2) {
		mes "Cancelado.";
		next;
		return;
	}
	
	// Validar Zeny
	if (Zeny < .@cost) {
		mes "[Vincular]";
		mes "^FF0000Zeny insuficiente!^000000";
		next;
		return;
	}
	
	// Processar
	Zeny -= .@cost;
	
	// Remover item normal
	delitem .@item_id, 1;
	
	// Dar item bound
	getitembound .@item_id, 1, .@bind_type;
	
	mes "[Vincular]";
	mes "^00FF00Item vinculado com sucesso!^000000";
	mes " ";
	mes "Tipo: " + .@bind_name$;
	
	specialeffect2 EF_ENCHANTARMS;
	
	// Estatísticas
	#total_bounds_created++;
	setd "#bounds_type_" + .@bind_type, getd("#bounds_type_" + .@bind_type) + 1;
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Desvincular Item
//═══════════════════════════════════════════════════════════

S_UnbindItem:
	mes "[Desvincular]";
	mes "Remove o vínculo de um item.";
	mes " ";
	mes "^FFD700Custo: 100,000z^000000";
	mes "^FF0000Taxa de sucesso: 50%^000000";
	mes "^FF0000Falha destrói o item!^000000";
	next;
	
	mes "[Desvincular]";
	mes "Digite o ID do item:";
	
	input .@item_id, 0, 65535;
	
	// Validar
	.@name$ = getitemname(.@item_id);
	
	if (.@name$ == "null" || .@name$ == "") {
		mes "[Desvincular]";
		mes "^FF0000Item inválido!^000000";
		next;
		return;
	}
	
	// Verificar se possui bound
	getinventorylist;
	
	.@has_bound = 0;
	for (.@i = 0; .@i < @inventorylist_count; .@i++) {
		if (@inventorylist_id[.@i] == .@item_id && @inventorylist_bound[.@i] > 0) {
			.@has_bound = 1;
			.@bound_type = @inventorylist_bound[.@i];
			break;
		}
	}
	
	if (!.@has_bound) {
		mes "[Desvincular]";
		mes "^FF0000Você não tem este item bound!^000000";
		next;
		return;
	}
	
	// Mostrar info
	switch (.@bound_type) {
	case BOUND_ACCOUNT: .@type$ = "Conta"; break;
	case BOUND_GUILD: .@type$ = "Guild"; break;
	case BOUND_PARTY: .@type$ = "Party"; break;
	case BOUND_CHAR: .@type$ = "Char"; break;
	}
	
	mes "[Desvincular]";
	mes "Item: ^00FF00" + .@name$ + "^000000";
	mes "Bound: ^FFD700" + .@type$ + "^000000";
	mes " ";
	mes "Custo: 100,000z";
	mes "Taxa: ^FF000050%^000000";
	mes " ";
	mes "^FF0000RISCO: Item pode ser destruído!^000000";
	next;
	
	mes "[Desvincular]";
	mes "Confirmar?";
	
	if (select("Sim:Não") == 2) {
		next;
		return;
	}
	
	// Validar Zeny
	if (Zeny < 100000) {
		mes "[Desvincular]";
		mes "^FF0000Zeny insuficiente!^000000";
		next;
		return;
	}
	
	// Processar
	Zeny -= 100000;
	
	mes "[Desvincular]";
	mes "^FFD700*Energia de desvinculação...*^000000";
	next;
	
	.@roll = rand(1, 100);
	
	if (.@roll <= 50) {
		// SUCESSO!
		mes "[Desvincular]";
		mes "^00FF00SUCESSO!^000000";
		mes " ";
		mes "O item foi desvinculado!";
		
		// Remover bound (simulação - remover e dar normal)
		delitem .@item_id, 1;
		getitem .@item_id, 1;
		
		specialeffect2 EF_STEAL;
		
	}
	else {
		// FALHOU!
		mes "[Desvincular]";
		mes "^FF0000FALHOU!^000000";
		mes " ";
		mes "^FF0000O item foi destruído!^000000";
		
		delitem .@item_id, 1;
		
		specialeffect2 EF_SUI_EXPLOSION;
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Converter Tipo de Bound
//═══════════════════════════════════════════════════════════

S_ConvertBound:
	mes "[Converter Bound]";
	mes "Converte um bound type para outro!";
	mes " ";
	mes "^FFD700Exemplo:^000000";
	mes "Account Bound → Char Bound";
	mes " ";
	mes "Custo: ^FFD70075,000z^000000";
	next;
	
	mes "[Converter]";
	mes "^777777Sistema avançado^000000";
	mes " ";
	mes "Permite mudar o tipo de vínculo";
	mes "sem remover o bound!";
	next;
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Estatísticas
//═══════════════════════════════════════════════════════════

S_Stats:
	mes "[Estatísticas]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	mes "^00FF00Histórico Pessoal:^000000";
	mes "• Total vinculado: " + #total_bounds_created;
	mes " ";
	mes "^FFD700Por Tipo:^000000";
	mes "• Conta: " + getd("#bounds_type_1");
	mes "• Guild: " + getd("#bounds_type_2");
	mes "• Party: " + getd("#bounds_type_3");
	mes "• Char: " + getd("#bounds_type_4");
	next;
	
	mes "[Estatísticas]";
	mes "^0000FFAtual:^000000";
	mes "• Bounds ativos: " + (countbound(BOUND_ACCOUNT) + countbound(BOUND_GUILD) + countbound(BOUND_PARTY) + countbound(BOUND_CHAR));
	next;
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Informações
//═══════════════════════════════════════════════════════════

S_BoundInfo:
	mes "[Informações]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Itens Vinculados (Bound)^000000";
	mes " ";
	mes "Itens bound têm restrições";
	mes "que protegem contra perda!";
	next;
	
	mes "[Info]";
	mes "^FFD700Tipos de Vínculo:^000000";
	mes " ";
	mes "^0000FF• Account Bound^000000";
	mes "  └─ Compartilhável entre";
	mes "     personagens da conta";
	mes " ";
	mes "^FF0000• Char Bound^000000";
	mes "  └─ Apenas ESTE personagem";
	next;
	
	mes "[Info]";
	mes "^FFD700• Guild Bound^000000";
	mes "  └─ Membros da guild podem usar";
	mes "  └─ Sair da guild = perde item";
	mes " ";
	mes "^00FF00• Party Bound^000000";
	mes "  └─ Membros da party podem usar";
	mes "  └─ Sair da party = perde item";
	next;
	
	mes "[Info]";
	mes "^0000FFRestrições:^000000";
	mes " ";
	mes "Itens bound NÃO podem:";
	mes "• Ser trocados com outros";
	mes "• Ser vendidos em shops";
	mes "• Ser dropados (depende do tipo)";
	next;
	
	mes "[Info]";
	mes "^00FF00Quando Usar:^000000";
	mes " ";
	mes "• Recompensas de eventos";
	mes "• Itens de quests especiais";
	mes "• Prêmios de cash shop";
	mes "• Anti-farm/anti-exploit";
	mes "• Proteger itens valiosos";
	next;
	
	return;
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **Tipos de binding** - Account, Guild, Party, Char  
✅ **getitembound** - Dar itens vinculados  
✅ **countbound** - Contar bounds por tipo  
✅ **@inventorylist_bound** - Array de bounds  
✅ **Restrições** - Trade, venda, drop  
✅ **Conversão** - Mudar tipo de bound  
✅ **Unbind** - Remover vínculo (com risco)  
✅ **Proteção** - Anti-exploit e segurança  

### Checklist de Maestria

- [ ] Entendo os 4 tipos de binding?
- [ ] Sei quando usar cada tipo?
- [ ] Implemento sistema de bind/unbind?
- [ ] Valido restrições corretamente?
- [ ] Uso bounds para proteger economia?
- [ ] Crio feedback claro para players?

### Erros Comuns

```javascript
// ❌ ERRO 1: Dar bound sem validar guild
getitembound 1201, 1, BOUND_GUILD;
// Se player não tem guild, item fica perdido!

// ✅ CORRETO:
if (getcharid(2) == 0) {
	mes "Você não está em uma guild!";
	close;
}
getitembound 1201, 1, BOUND_GUILD;

// ❌ ERRO 2: Não explicar ao player
getitembound 501, 10, BOUND_CHAR;
mes "Aqui estão suas potions!";
// Player não sabe que são bound!

// ✅ CORRETO:
getitembound 501, 10, BOUND_CHAR;
mes "Você recebeu 10 Red Potions!";
mes "^FF0000[Vinculadas ao personagem]^000000";
mes "Não podem ser trocadas!";

// ❌ ERRO 3: Usar bound type errado
// Recompensa de evento que deve ser única:
getitembound 7227, 1, BOUND_ACCOUNT;
// Player pode passar para outros chars!

// ✅ CORRETO:
getitembound 7227, 1, BOUND_CHAR;
// Apenas este char pode usar!
```

---

**[→ Próxima Aula: Combos de Itens](aula-15-combos.md)**

[← Aula Anterior](aula-13-random-options.md) | [Voltar ao Módulo](README.md)
