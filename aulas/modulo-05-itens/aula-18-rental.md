# Aula 18: Sistema de Rental (Aluguel de Itens)

## 🎯 Objetivo da Aula

Dominar sistemas de aluguel de itens com tempo limitado, implementando rental shops, extensões de tempo, tracking avançado de aluguéis, notificações de expiração, e criando economias de aluguel que oferecem alternativas acessíveis para equipamentos caros e testes antes de comprar.

**Duração estimada:** 2h  
**Nível:** Avançado  
**Pré-requisito:** Aula 17 (Trade Systems)

---

## 📖 O Que É Sistema de Rental?

### Analogia do Mundo Real

```
COMPRAR vs ALUGAR:

COMPRAR:
├─ Custo: 1,000,000z
├─ Permanente
├─ Pode revender
└─ Investimento alto

ALUGAR:
├─ Custo: 50,000z / dia
├─ Temporário
├─ Auto-remove ao expirar
└─ Teste antes de comprar!

QUANDO ALUGAR?
├─ Testar equipamento
├─ Evento temporário
├─ Não tem Zeny total
├─ Item raro para MVP
└─ = FLEXIBILIDADE!

RAGNAROK = Aluguel com rentitem!
```

---

## 💡 Comando rentitem

### Sintaxe e Funcionamento

```javascript
//═══════════════════════════════════════════════════════════
// COMANDO: rentitem
//═══════════════════════════════════════════════════════════

rentitem <item_id>, <time_in_seconds>;

/*
PARÂMETROS:
- item_id: ID do item a alugar
- time_in_seconds: Tempo em segundos

COMPORTAMENTO:
1. Item é adicionado ao inventário
2. Timer interno começa a contar
3. Quando tempo expira, item é REMOVIDO
4. Mesmo se equipado, é removido!
5. Mesmo se offline, conta o tempo!
*/

//═══════════════════════════════════════════════════════════
// EXEMPLO 1: Básico
//═══════════════════════════════════════════════════════════

// Alugar Knife por 1 hora (3600 segundos)
rentitem 1201, 3600;

dispbottom "Knife alugado por 1 hora!";

/*
FLUXO:
┌────────────────┐
│ rentitem 1201  │
│   (3600s)      │
└────────┬───────┘
         │
    [Timer Start]
         │
    ┌────▼────┐
    │  3599s  │
    │  3598s  │
    │   ...   │
    │    1s   │
    │    0s   │
    └────┬────┘
         │
  [Item Removed]
*/

//═══════════════════════════════════════════════════════════
// EXEMPLO 2: Com Validação
//═══════════════════════════════════════════════════════════

.@item_id = 1201;  // Knife
.@time = 3600;     // 1 hora
.@cost = 5000;     // 5k zeny

// Validar Zeny
if (Zeny < .@cost) {
	mes "Zeny insuficiente!";
	close;
}

// Validar peso
if (!checkweight(.@item_id, 1)) {
	mes "Peso insuficiente!";
	close;
}

// Cobrar
Zeny -= .@cost;

// Alugar
rentitem .@item_id, .@time;

// Feedback
mes "Item alugado!";
dispbottom "Expira em: " + (.@time / 60) + " minutos";

//═══════════════════════════════════════════════════════════
// EXEMPLO 3: Múltiplos Tempos
//═══════════════════════════════════════════════════════════

mes "Escolha a duração:";

switch(select("1 hora - 5k:3 horas - 12k:1 dia - 30k")) {
case 1:
	.@time = 3600;    // 1h
	.@cost = 5000;
	break;
case 2:
	.@time = 10800;   // 3h
	.@cost = 12000;
	break;
case 3:
	.@time = 86400;   // 24h
	.@cost = 30000;
	break;
}

Zeny -= .@cost;
rentitem 1201, .@time;

dispbottom "Alugado por " + (.@time / 3600) + " hora(s)!";

//═══════════════════════════════════════════════════════════
// IMPORTANTE: Diferenças de getitem2
//═══════════════════════════════════════════════════════════

/*
rentitem vs getitem2:

getitem2:
- Item permanente
- Pode ter refine/cards
- Pode trocar/vender
- Fica no inventário sempre

rentitem:
- Item temporário
- Sem refine/cards (item base)
- NÃO pode trocar/vender
- É REMOVIDO automaticamente

VISUAL NO INVENTÁRIO:
Items alugados aparecem com ícone de relógio/tempo!
*/
```

---

## 🎓 Projeto Completo: Rental Shop Master

```javascript
//═══════════════════════════════════════════════════════════
// RENTAL SHOP MASTER
// Sistema completo de aluguel com tracking e extensões
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Rental Master	4_M_MERCHANT	{
	
	mes "[Mestre de Aluguel]";
	mes "^FFD700╔══════════════════════════╗^000000";
	mes "^FFD700║  RENTAL SHOP             ║^000000";
	mes "^FFD700╚══════════════════════════╝^000000";
	mes " ";
	mes "Alugue equipamentos poderosos!";
	next;
	
	while(1) {
		mes "[Rental Master]";
		mes "O que deseja?";
		
		switch(select("Alugar Item:Meus Aluguéis:Estender Tempo:Catálogo:Info:Sair")) {
		case 1:
			callsub(S_RentItem);
			break;
		case 2:
			callsub(S_MyRentals);
			break;
		case 3:
			callsub(S_ExtendRental);
			break;
		case 4:
			callsub(S_Catalog);
			break;
		case 5:
			callsub(S_RentalInfo);
			break;
		case 6:
			mes "[Rental Master]";
			mes "Volte sempre!";
			close;
		}
	}
	end;

//═══════════════════════════════════════════════════════════
// SUB: Alugar Item
//═══════════════════════════════════════════════════════════

S_RentItem:
	mes "[Alugar Item]";
	mes "Escolha uma categoria:";
	
	switch(select("Armas:Armaduras:Acessórios:Voltar")) {
	case 1:
		callsub(S_RentWeapons);
		break;
	case 2:
		callsub(S_RentArmors);
		break;
	case 3:
		callsub(S_RentAccessories);
		break;
	case 4:
		return;
	}
	
	return;

//───────────────────────────────────────────────────────────
// SUB AUXILIAR: Alugar Armas
//───────────────────────────────────────────────────────────

S_RentWeapons:
	mes "[Armas para Aluguel]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Escolha uma arma:^000000";
	
	.@choice = select(
		"Knife [1h - 5k]",
		"Sword [3h - 12k]",
		"Katana [6h - 20k]",
		"Claymore [12h - 35k]",
		"Holy Avenger [1d - 100k]",
		"Voltar"
	);
	
	switch(.@choice) {
	case 1:  // Knife
		.@item_id = 1201;
		.@time = 3600;     // 1h
		.@cost = 5000;
		.@name$ = "Knife";
		break;
	case 2:  // Sword
		.@item_id = 1101;
		.@time = 10800;    // 3h
		.@cost = 12000;
		.@name$ = "Sword";
		break;
	case 3:  // Katana
		.@item_id = 1151;
		.@time = 21600;    // 6h
		.@cost = 20000;
		.@name$ = "Katana";
		break;
	case 4:  // Claymore
		.@item_id = 1163;
		.@time = 43200;    // 12h
		.@cost = 35000;
		.@name$ = "Claymore";
		break;
	case 5:  // Holy Avenger
		.@item_id = 1187;
		.@time = 86400;    // 24h
		.@cost = 100000;
		.@name$ = "Holy Avenger";
		break;
	case 6:
		return;
	}
	
	// Processar aluguel
	callsub(S_ProcessRental, .@item_id, .@time, .@cost, .@name$);
	
	return;

//───────────────────────────────────────────────────────────
// SUB AUXILIAR: Alugar Armaduras
//───────────────────────────────────────────────────────────

S_RentArmors:
	mes "[Armaduras para Aluguel]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Escolha uma armadura:^000000";
	
	.@choice = select(
		"Cotton Shirt [1h - 3k]",
		"Full Plate [3h - 10k]",
		"Saint Robe [6h - 18k]",
		"Glittering Clothes [12h - 30k]",
		"Voltar"
	);
	
	switch(.@choice) {
	case 1:
		.@item_id = 2301;
		.@time = 3600;
		.@cost = 3000;
		.@name$ = "Cotton Shirt";
		break;
	case 2:
		.@item_id = 2302;
		.@time = 10800;
		.@cost = 10000;
		.@name$ = "Full Plate";
		break;
	case 3:
		.@item_id = 2305;
		.@time = 21600;
		.@cost = 18000;
		.@name$ = "Saint Robe";
		break;
	case 4:
		.@item_id = 2307;
		.@time = 43200;
		.@cost = 30000;
		.@name$ = "Glittering Clothes";
		break;
	case 5:
		return;
	}
	
	callsub(S_ProcessRental, .@item_id, .@time, .@cost, .@name$);
	
	return;

//───────────────────────────────────────────────────────────
// SUB AUXILIAR: Alugar Acessórios
//───────────────────────────────────────────────────────────

S_RentAccessories:
	mes "[Acessórios para Aluguel]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Escolha um acessório:^000000";
	
	.@choice = select(
		"Ring [1h - 2k]",
		"Earring [3h - 8k]",
		"Necklace [6h - 15k]",
		"Glove [12h - 25k]",
		"Voltar"
	);
	
	switch(.@choice) {
	case 1:
		.@item_id = 2601;
		.@time = 3600;
		.@cost = 2000;
		.@name$ = "Ring";
		break;
	case 2:
		.@item_id = 2602;
		.@time = 10800;
		.@cost = 8000;
		.@name$ = "Earring";
		break;
	case 3:
		.@item_id = 2603;
		.@time = 21600;
		.@cost = 15000;
		.@name$ = "Necklace";
		break;
	case 4:
		.@item_id = 2604;
		.@time = 43200;
		.@cost = 25000;
		.@name$ = "Glove";
		break;
	case 5:
		return;
	}
	
	callsub(S_ProcessRental, .@item_id, .@time, .@cost, .@name$);
	
	return;

//───────────────────────────────────────────────────────────
// SUB AUXILIAR: Processar Aluguel
//───────────────────────────────────────────────────────────

S_ProcessRental:
	.@item_id = getarg(0);
	.@time = getarg(1);
	.@cost = getarg(2);
	.@name$ = getarg(3);
	
	mes "[Confirmar Aluguel]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Item:^000000 " + .@name$;
	mes "^FFD700Tempo:^000000 " + callfunc("F_FormatTime", .@time);
	mes "^FF8C00Custo:^000000 " + callfunc("F_FormatNumber", .@cost) + "z";
	mes " ";
	mes "^FF0000O item será removido^000000";
	mes "^FF0000automaticamente ao expirar!^000000";
	next;
	
	mes "[Confirmar]";
	mes "Deseja alugar?";
	
	if (select("Sim:Não") == 2) {
		mes "[Rental Master]";
		mes "Cancelado.";
		next;
		return;
	}
	
	// ═══════════════════════════════
	// VALIDAÇÕES
	// ═══════════════════════════════
	
	// Validar Zeny
	if (Zeny < .@cost) {
		mes "[Rental Master]";
		mes "^FF0000Zeny insuficiente!^000000";
		mes " ";
		mes "Necessário: " + .@cost + "z";
		mes "Você tem: " + Zeny + "z";
		next;
		return;
	}
	
	// Validar peso
	if (!checkweight(.@item_id, 1)) {
		mes "[Rental Master]";
		mes "^FF0000Peso insuficiente!^000000";
		mes " ";
		mes "Peso do item: " + (getiteminfo(.@item_id, 6) / 10) + "";
		mes "Espaço livre: " + ((MaxWeight - Weight) / 10) + "";
		next;
		return;
	}
	
	// Validar slots no inventário
	if (!checkweight(.@item_id, 1)) {
		mes "[Rental Master]";
		mes "^FF0000Inventário cheio!^000000";
		next;
		return;
	}
	
	// ═══════════════════════════════
	// PROCESSAR ALUGUEL
	// ═══════════════════════════════
	
	// Cobrar
	Zeny -= .@cost;
	
	// Alugar
	rentitem .@item_id, .@time;
	
	// Salvar informações do aluguel
	.@rental_id = #rental_count;
	#rental_count++;
	
	setd "#rental_item_" + .@rental_id, .@item_id;
	setd "#rental_name_" + .@rental_id + "$", .@name$;
	setd "#rental_start_" + .@rental_id, gettimetick(2);
	setd "#rental_expire_" + .@rental_id, gettimetick(2) + .@time;
	setd "#rental_cost_" + .@rental_id, .@cost;
	
	// Estatísticas
	#total_rentals++;
	#total_rental_spent += .@cost;
	
	// ═══════════════════════════════
	// FEEDBACK
	// ═══════════════════════════════
	
	mes "[Rental Master]";
	mes "^00FF00Item alugado com sucesso!^000000";
	mes " ";
	mes "Item: " + .@name$;
	mes "Expira em: " + callfunc("F_FormatTime", .@time);
	mes " ";
	mes "^FFD700Você pode estender o tempo^000000";
	mes "^FFD700antes de expirar!^000000";
	
	dispbottom "═════════════════════════════";
	dispbottom "Item alugado: " + .@name$;
	dispbottom "Tempo: " + callfunc("F_FormatTime", .@time);
	dispbottom "═════════════════════════════";
	
	specialeffect2 EF_STEAL;
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Meus Aluguéis
//═══════════════════════════════════════════════════════════

S_MyRentals:
	mes "[Meus Aluguéis]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	.@active = 0;
	.@expired = 0;
	.@current_time = gettimetick(2);
	
	// Contar e exibir aluguéis ativos
	for (.@i = 0; .@i < #rental_count; .@i++) {
		.@expire_time = getd("#rental_expire_" + .@i);
		
		if (.@expire_time > .@current_time) {
			.@item_id = getd("#rental_item_" + .@i);
			.@name$ = getd("#rental_name_" + .@i + "$");
			.@remaining = .@expire_time - .@current_time;
			
			// Calcular tempo restante
			.@days = .@remaining / 86400;
			.@hours = (.@remaining % 86400) / 3600;
			.@minutes = (.@remaining % 3600) / 60;
			
			mes "^FFD700• " + .@name$ + "^000000";
			
			if (.@days > 0) {
				mes "  Expira: ^00FF00" + .@days + "d " + .@hours + "h " + .@minutes + "m^000000";
			}
			else if (.@hours > 0) {
				mes "  Expira: ^00FF00" + .@hours + "h " + .@minutes + "m^000000";
			}
			else {
				mes "  Expira: ^FF0000" + .@minutes + "m^000000 (URGENTE!)";
			}
			
			mes " ";
			.@active++;
		}
		else if (.@expire_time > 0) {
			.@expired++;
		}
	}
	
	if (.@active == 0) {
		mes "^777777Nenhum aluguel ativo.^000000";
	}
	else {
		mes "━━━━━━━━━━━━━━━━━━━━";
		mes "Total ativo: ^00FF00" + .@active + " item(ns)^000000";
		
		if (.@expired > 0) {
			mes "Expirados: ^777777" + .@expired + "^000000";
		}
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Estender Tempo
//═══════════════════════════════════════════════════════════

S_ExtendRental:
	mes "[Estender Aluguel]";
	mes "Prolongue o tempo de um item!";
	mes " ";
	mes "^FFD700Custo: 50% do valor original^000000";
	mes "^FFD700Tempo adicional: +50% do tempo original^000000";
	next;
	
	// Listar aluguéis ativos
	cleararray .@active_rentals[0], 0, 100;
	.@count = 0;
	.@current_time = gettimetick(2);
	
	for (.@i = 0; .@i < #rental_count; .@i++) {
		.@expire_time = getd("#rental_expire_" + .@i);
		
		if (.@expire_time > .@current_time) {
			.@active_rentals[.@count] = .@i;
			.@count++;
		}
	}
	
	if (.@count == 0) {
		mes "[Estender]";
		mes "^FF0000Você não tem aluguéis ativos!^000000";
		next;
		return;
	}
	
	// Construir menu
	mes "[Estender]";
	mes "Escolha qual item estender:";
	
	.@menu$ = "";
	for (.@i = 0; .@i < .@count; .@i++) {
		.@rental_id = .@active_rentals[.@i];
		.@name$ = getd("#rental_name_" + .@rental_id + "$");
		.@menu$ += .@name$ + ":";
	}
	.@menu$ += "Cancelar";
	
	.@choice = select(.@menu$) - 1;
	
	if (.@choice >= .@count) {
		mes "Cancelado.";
		next;
		return;
	}
	
	// Processar extensão
	.@rental_id = .@active_rentals[.@choice];
	.@name$ = getd("#rental_name_" + .@rental_id + "$");
	.@original_cost = getd("#rental_cost_" + .@rental_id);
	.@extend_cost = .@original_cost / 2;
	
	// Calcular tempo a adicionar (50% do tempo total)
	.@start_time = getd("#rental_start_" + .@rental_id);
	.@expire_time = getd("#rental_expire_" + .@rental_id);
	.@total_time = .@expire_time - .@start_time;
	.@extend_time = .@total_time / 2;
	
	mes "[Estender]";
	mes "Item: ^00FF00" + .@name$ + "^000000";
	mes "Custo: ^FFD700" + .@extend_cost + "z^000000";
	mes "Tempo adicional: ^00FF00" + callfunc("F_FormatTime", .@extend_time) + "^000000";
	mes " ";
	mes "Confirmar?";
	
	if (select("Sim:Não") == 2) {
		mes "Cancelado.";
		next;
		return;
	}
	
	// Validar Zeny
	if (Zeny < .@extend_cost) {
		mes "[Estender]";
		mes "^FF0000Zeny insuficiente!^000000";
		next;
		return;
	}
	
	// Cobrar
	Zeny -= .@extend_cost;
	
	// Estender tempo
	.@new_expire = getd("#rental_expire_" + .@rental_id) + .@extend_time;
	setd "#rental_expire_" + .@rental_id, .@new_expire;
	
	// Feedback
	mes "[Estender]";
	mes "^00FF00Tempo estendido com sucesso!^000000";
	mes " ";
	mes "Nova expiração:";
	mes callfunc("F_FormatTime", .@new_expire - gettimetick(2));
	
	dispbottom "Aluguel de " + .@name$ + " estendido!";
	specialeffect2 EF_BLESSING;
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Catálogo
//═══════════════════════════════════════════════════════════

S_Catalog:
	mes "[Catálogo de Itens]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Todos os itens disponíveis:^000000";
	next;
	
	mes "[Armas]";
	mes "• Knife (1h - 5k)";
	mes "• Sword (3h - 12k)";
	mes "• Katana (6h - 20k)";
	mes "• Claymore (12h - 35k)";
	mes "• Holy Avenger (1d - 100k)";
	next;
	
	mes "[Armaduras]";
	mes "• Cotton Shirt (1h - 3k)";
	mes "• Full Plate (3h - 10k)";
	mes "• Saint Robe (6h - 18k)";
	mes "• Glittering Clothes (12h - 30k)";
	next;
	
	mes "[Acessórios]";
	mes "• Ring (1h - 2k)";
	mes "• Earring (3h - 8k)";
	mes "• Necklace (6h - 15k)";
	mes "• Glove (12h - 25k)";
	next;
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Informações
//═══════════════════════════════════════════════════════════

S_RentalInfo:
	mes "[Informações sobre Aluguel]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Sistema de Aluguel^000000";
	mes " ";
	mes "Alugue equipamentos poderosos";
	mes "por um preço acessível!";
	next;
	
	mes "[Info]";
	mes "^FFD700Como funciona:^000000";
	mes "1. Escolha um item";
	mes "2. Escolha a duração";
	mes "3. Pague o aluguel";
	mes "4. Use normalmente";
	mes "5. Item desaparece ao expirar";
	next;
	
	mes "[Info]";
	mes "^0000FFVantagens:^000000";
	mes "• Muito mais barato que comprar";
	mes "• Teste antes de investir";
	mes "• Ideal para eventos temporários";
	mes "• Sem necessidade de revender";
	mes "• Acesso a itens raros";
	next;
	
	mes "[Info]";
	mes "^FF0000Atenção:^000000";
	mes "• Item é removido AUTOMATICAMENTE";
	mes "• Não pode ser trocado/vendido";
	mes "• Não pode refinar item alugado";
	mes "• Tempo conta mesmo offline";
	mes "• Sem reembolso se não usar";
	next;
	
	mes "[Info]";
	mes "^FFD700Dicas:^000000";
	mes "• Acompanhe o tempo restante";
	mes "• Estenda antes de expirar";
	mes "• Alugue para testar builds";
	mes "• Use para MVPs específicos";
	next;
	
	mes "[Info]";
	mes "^00FF00Suas Estatísticas:^000000";
	mes "• Total alugado: " + #total_rentals + " vezes";
	mes "• Zeny gasto: " + #total_rental_spent + "z";
	
	next;
	return;
}

//═══════════════════════════════════════════════════════════
// FUNÇÕES AUXILIARES
//═══════════════════════════════════════════════════════════

function	script	F_FormatTime	{
	// Formata segundos em string legível
	.@seconds = getarg(0);
	
	.@days = .@seconds / 86400;
	.@hours = (.@seconds % 86400) / 3600;
	.@minutes = (.@seconds % 3600) / 60;
	.@secs = .@seconds % 60;
	
	.@result$ = "";
	
	if (.@days > 0)
		.@result$ += .@days + "d ";
	if (.@hours > 0)
		.@result$ += .@hours + "h ";
	if (.@minutes > 0)
		.@result$ += .@minutes + "m ";
	if (.@secs > 0 || .@result$ == "")
		.@result$ += .@secs + "s";
	
	return .@result$;
}

function	script	F_FormatNumber	{
	// Formata número com separadores
	.@num = getarg(0);
	.@num$ = "" + .@num;
	
	// Simplificado - retorna direto
	return .@num$;
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **rentitem** - Alugar itens com tempo limitado  
✅ **Validações** - Zeny, peso, inventário  
✅ **Tracking** - Acompanhar aluguéis ativos  
✅ **Extensão** - Prolongar tempo antes de expirar  
✅ **Auto-remoção** - Sistema automático  
✅ **Feedback** - Notificações e avisos  
✅ **Estatísticas** - Histórico de aluguéis  
✅ **Economia** - Alternativa acessível  

### Checklist de Maestria

- [ ] Implemento rentitem corretamente?
- [ ] Valido todas as condições?
- [ ] Mantenho tracking de aluguéis?
- [ ] Permito extensão de tempo?
- [ ] Forneço feedback adequado?
- [ ] Balanço preços de aluguel?

---

**[→ Próxima Aula: Produção e Manufatura](aula-19-producao.md)**

[← Aula Anterior](aula-17-trade-systems.md) | [Voltar ao Módulo](README.md)
