# Aula 17: Sistemas de Troca e Vending

## 🎯 Objetivo da Aula

Dominar sistemas de comércio entre jogadores, implementando trocas seguras, leilões dinâmicos, sistemas de vending inteligentes, e criando economias de mercado completas que protegem contra scams e incentivam o comércio justo e próspero entre a comunidade.

**Duração estimada:** 2h30  
**Nível:** Avançado  
**Pré-requisito:** Aula 16 (Item Scripts)

---

## 📖 O Que São Sistemas de Troca?

### Analogia do Mundo Real

```
FORMAS DE COMÉRCIO:

1. TROCA DIRETA (Player to Player):
   ├─ Você: Espada
   ├─ Outro: 1000z
   └─ = Troca imediata

2. VENDING (Loja Portátil):
   ├─ Você abre barraquinha
   ├─ Define preços
   ├─ Fica AFK vendendo
   └─ = Como mercado de rua

3. LEILÃO (Auction):
   ├─ Item em leilão
   ├─ Players dão lances
   ├─ Maior lance ganha
   └─ = Como leilão de arte

RAGNAROK = Todos os tipos!
```

---

## 💡 Comandos de Trade

### Sistema Nativo

```javascript
//═══════════════════════════════════════════════════════════
// COMANDOS DE TRADE NATIVOS
//═══════════════════════════════════════════════════════════

/*
TRADE NATIVO (P2P):
- Sistema built-in do cliente
- Players abrem janela de trade
- Cada um coloca itens/zeny
- Ambos confirmam
- Troca executada

LIMITAÇÕES:
- Não pode adicionar validações
- Sem proteção anti-scam adicional
- Sem logs detalhados
- Sem taxas customizadas

POR ISSO: Criar sistemas CUSTOMIZADOS!
*/

//═══════════════════════════════════════════════════════════
// openvending (Vending System)
//═══════════════════════════════════════════════════════════

// Abrir loja de vending
openvending "<shop_name>", <item_id1>, <price1>, <item_id2>, <price2>, ...;

/*
EXEMPLO:
openvending "Minha Loja", 501, 100, 502, 200, 503, 500;

ISSO ABRE:
┌──────────────────────────┐
│ Minha Loja               │
├──────────────────────────┤
│ Red Potion       100z    │
│ Orange Potion    200z    │
│ Yellow Potion    500z    │
└──────────────────────────┘
*/

// Verificar se está vendendo
if (checkvending()) {
    mes "Você está vendendo!";
}

// Verificar ID do vending
if (checkvending() == getcharid(3)) {
    mes "Sua loja está aberta!";
}

//═══════════════════════════════════════════════════════════
// LIMITAÇÕES DO VENDING:
//═══════════════════════════════════════════════════════════

/*
1. Requer skill "Vending" (Merchant)
2. Limitado a 12 itens diferentes
3. Não pode customizar interface
4. Player precisa ficar online
5. Sem logs avançados

SOLUÇÃO: Sistemas customizados com NPCs!
*/
```

---

## 🎓 Projeto Completo: Advanced Trading System

```javascript
//═══════════════════════════════════════════════════════════
// ADVANCED TRADING SYSTEM
// Sistema completo de comércio com proteção
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Trade Master	4_M_MANAGER	{
	
	mes "[Mestre de Comércio]";
	mes "^FFD700╔══════════════════════════╗^000000";
	mes "^FFD700║  TRADING CENTER          ║^000000";
	mes "^FFD700╚══════════════════════════╝^000000";
	mes " ";
	mes "Centro de comércio seguro!";
	next;
	
	while(1) {
		mes "[Mestre]";
		mes "Qual serviço deseja?";
		
		switch(select("Troca Segura:Leilão:Market Place:Histórico:Info:Sair")) {
		case 1:
			callsub(S_SecureTrade);
			break;
		case 2:
			callsub(S_AuctionSystem);
			break;
		case 3:
			callsub(S_MarketPlace);
			break;
		case 4:
			callsub(S_TradeHistory);
			break;
		case 5:
			callsub(S_TradingInfo);
			break;
		case 6:
			mes "[Mestre]";
			mes "Até mais!";
			close;
		}
	}
	end;

//═══════════════════════════════════════════════════════════
// SUB: Troca Segura (Escrow)
//═══════════════════════════════════════════════════════════

S_SecureTrade:
	mes "[Troca Segura]";
	mes "Sistema de troca com intermediário!";
	mes " ";
	mes "^00FF00Vantagens:^000000";
	mes "• Proteção contra scam";
	mes "• Ambos depositam itens primeiro";
	mes "• Só executa se ambos confirmarem";
	mes "• Log completo da transação";
	mes " ";
	mes "^FFD700Taxa: 2% do valor^000000";
	next;
	
	mes "[Troca Segura]";
	mes "^0000FFComo Funciona:^000000";
	mes " ";
	mes "1. Você oferece seus itens/zeny";
	mes "2. Parceiro oferece dele";
	mes "3. Ambos revisam e confirmam";
	mes "4. Sistema valida tudo";
	mes "5. Troca executada com segurança";
	next;
	
	mes "[Troca Segura]";
	mes "Deseja iniciar uma troca?";
	
	if (select("Sim:Não") == 2) {
		next;
		return;
	}
	
	mes "[Troca Segura]";
	mes "Digite o nome do parceiro:";
	input .@partner_name$;
	
	// Verificar se existe
	.@partner_aid = getcharid(3, .@partner_name$);
	
	if (.@partner_aid == 0) {
		mes "[Troca]";
		mes "^FF0000Jogador não encontrado!^000000";
		mes "Player precisa estar online.";
		next;
		return;
	}
	
	// Sistema de escrow (simplificado)
	mes "[Troca]";
	mes "Solicitação enviada para ^00FF00" + .@partner_name$ + "^000000!";
	mes " ";
	mes "Aguarde confirmação...";
	mes " ";
	mes "^777777(Sistema completo requer^000000";
	mes "^777777 variáveis globais e timers)^000000";
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Sistema de Leilão
//═══════════════════════════════════════════════════════════

S_AuctionSystem:
	mes "[Sistema de Leilão]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	// Contar leilões ativos
	.@active_auctions = 0;
	for (.@i = 0; .@i < 100; .@i++) {
		if (getd("$auction_active_" + .@i)) {
			.@active_auctions++;
		}
	}
	
	mes "Leilões ativos: ^00FF00" + .@active_auctions + "^000000";
	next;
	
	mes "[Leilão]";
	mes "O que deseja fazer?";
	
	switch(select("Ver Leilões:Criar Leilão:Meus Lances:Meus Leilões:Voltar")) {
	case 1:
		callsub(S_ViewAuctions);
		break;
	case 2:
		callsub(S_CreateAuction);
		break;
	case 3:
		callsub(S_MyBids);
		break;
	case 4:
		callsub(S_MyAuctions);
		break;
	case 5:
		return;
	}
	
	next;
	return;

//───────────────────────────────────────────────────────────
// SUB AUXILIAR: Ver Leilões
//───────────────────────────────────────────────────────────

S_ViewAuctions:
	mes "[Leilões Ativos]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	.@shown = 0;
	
	for (.@i = 0; .@i < 100 && .@shown < 10; .@i++) {
		if (getd("$auction_active_" + .@i)) {
			.@item_id = getd("$auction_item_" + .@i);
			.@current_bid = getd("$auction_bid_" + .@i);
			.@seller$ = getd("$auction_seller_" + .@i + "$");
			.@end_time = getd("$auction_end_" + .@i);
			
			.@remaining = .@end_time - gettimetick(2);
			
			if (.@remaining > 0) {
				.@name$ = getitemname(.@item_id);
				
				mes "^FFD700[#" + .@i + "]^000000 " + .@name$;
				mes "Lance: ^00FF00" + .@current_bid + "z^000000";
				mes "Vendedor: ^777777" + .@seller$ + "^000000";
				mes "Termina: ^FF0000" + (.@remaining / 60) + " min^000000";
				mes "━━━━━━━━━━━━━━━━━━━━";
				.@shown++;
			}
			else {
				// Leilão expirado, finalizar
				callsub(S_FinalizeAuction, .@i);
			}
		}
	}
	
	if (.@shown == 0) {
		mes "^777777Nenhum leilão ativo no momento.^000000";
		next;
		return;
	}
	
	next;
	
	mes "[Leilões]";
	mes "Deseja dar lance?";
	mes "Digite o ID do leilão (ou 999 para voltar):";
	
	input .@auction_id, 0, 999;
	
	if (.@auction_id == 999) {
		return;
	}
	
	// Verificar se existe
	if (!getd("$auction_active_" + .@auction_id)) {
		mes "[Leilão]";
		mes "^FF0000Leilão inválido!^000000";
		next;
		return;
	}
	
	// Dar lance
	callsub(S_PlaceBid, .@auction_id);
	
	return;

//───────────────────────────────────────────────────────────
// SUB AUXILIAR: Dar Lance
//───────────────────────────────────────────────────────────

S_PlaceBid:
	.@auction_id = getarg(0);
	
	.@item_id = getd("$auction_item_" + .@auction_id);
	.@current_bid = getd("$auction_bid_" + .@auction_id);
	.@seller$ = getd("$auction_seller_" + .@auction_id + "$");
	
	// Não pode dar lance no próprio leilão
	if (.@seller$ == strcharinfo(0)) {
		mes "[Lance]";
		mes "^FF0000Você não pode dar lance no seu próprio leilão!^000000";
		return;
	}
	
	mes "[Dar Lance]";
	mes "Item: ^00FF00" + getitemname(.@item_id) + "^000000";
	mes "Lance atual: ^FFD700" + .@current_bid + "z^000000";
	mes " ";
	mes "Lance mínimo: ^FF0000" + (.@current_bid + 1000) + "z^000000";
	mes " ";
	mes "Digite seu lance:";
	
	input .@new_bid, .@current_bid + 1000, 999999999;
	
	mes "[Lance]";
	mes "Seu lance: ^FFD700" + .@new_bid + "z^000000";
	mes " ";
	mes "Confirmar?";
	
	if (select("Sim:Não") == 2) {
		mes "Cancelado.";
		return;
	}
	
	// Validar Zeny
	if (Zeny < .@new_bid) {
		mes "[Lance]";
		mes "^FF0000Zeny insuficiente!^000000";
		return;
	}
	
	// Devolver Zeny do lance anterior
	.@previous_bidder$ = getd("$auction_bidder_" + .@auction_id + "$");
	.@previous_bid = getd("$auction_bid_" + .@auction_id);
	
	if (.@previous_bidder$ != "") {
		// Devolver Zeny (em produção, usar mail system ou storage)
		// Por ora, salvar para retirar depois
		.@prev_aid = getcharid(3, .@previous_bidder$);
		if (.@prev_aid > 0) {
			// Player online, devolver diretamente
			setd "#auction_refund_pending", getd("#auction_refund_pending") + .@previous_bid;
		}
	}
	
	// Cobrar novo lance
	Zeny -= .@new_bid;
	
	// Atualizar leilão
	setd "$auction_bid_" + .@auction_id, .@new_bid;
	setd "$auction_bidder_" + .@auction_id + "$", strcharinfo(0);
	
	mes "[Lance]";
	mes "^00FF00Lance registrado com sucesso!^000000";
	
	// Anunciar
	announce strcharinfo(0) + " deu lance de " + .@new_bid + "z em " + getitemname(.@item_id) + "!", bc_all | bc_blue;
	
	return;

//───────────────────────────────────────────────────────────
// SUB AUXILIAR: Criar Leilão
//───────────────────────────────────────────────────────────

S_CreateAuction:
	mes "[Criar Leilão]";
	mes "Coloque um item em leilão!";
	mes " ";
	mes "^FFD700Taxa: 5% do valor final^000000";
	mes "^00FF00Duração: 24 horas^000000";
	next;
	
	mes "[Criar]";
	mes "Digite o ID do item:";
	input .@item_id, 0, 65535;
	
	.@name$ = getitemname(.@item_id);
	
	if (.@name$ == "null" || .@name$ == "") {
		mes "[Criar]";
		mes "^FF0000Item inválido!^000000";
		next;
		return;
	}
	
	// Verificar se possui
	if (countitem(.@item_id) == 0) {
		mes "[Criar]";
		mes "^FF0000Você não possui este item!^000000";
		next;
		return;
	}
	
	mes "[Criar]";
	mes "Item: ^00FF00" + .@name$ + "^000000";
	mes " ";
	mes "Lance inicial (mínimo 1,000z):";
	input .@initial_bid, 1000, 999999999;
	
	mes "[Criar]";
	mes "Resumo:";
	mes "• Item: " + .@name$;
	mes "• Lance inicial: " + .@initial_bid + "z";
	mes "• Duração: 24 horas";
	mes "• Taxa: 5% do valor final";
	mes " ";
	mes "Confirmar?";
	
	if (select("Sim:Não") == 2) {
		mes "Cancelado.";
		next;
		return;
	}
	
	// Encontrar slot vazio
	.@auction_id = -1;
	for (.@i = 0; .@i < 100; .@i++) {
		if (!getd("$auction_active_" + .@i)) {
			.@auction_id = .@i;
			break;
		}
	}
	
	if (.@auction_id == -1) {
		mes "[Criar]";
		mes "^FF0000Sistema de leilão cheio!^000000";
		mes "Tente novamente mais tarde.";
		next;
		return;
	}
	
	// Remover item
	delitem .@item_id, 1;
	
	// Criar leilão
	setd "$auction_active_" + .@auction_id, 1;
	setd "$auction_item_" + .@auction_id, .@item_id;
	setd "$auction_bid_" + .@auction_id, .@initial_bid;
	setd "$auction_seller_" + .@auction_id + "$", strcharinfo(0);
	setd "$auction_bidder_" + .@auction_id + "$", "";
	setd "$auction_end_" + .@auction_id, gettimetick(2) + 86400;  // 24h
	
	mes "[Criar]";
	mes "^00FF00Leilão criado com sucesso!^000000";
	mes " ";
	mes "ID do leilão: ^FFD700#" + .@auction_id + "^000000";
	
	// Anunciar
	announce "Novo leilão: " + .@name$ + " (Lance inicial: " + .@initial_bid + "z)", bc_all;
	
	next;
	return;

//───────────────────────────────────────────────────────────
// SUB AUXILIAR: Finalizar Leilão
//───────────────────────────────────────────────────────────

S_FinalizeAuction:
	.@auction_id = getarg(0);
	
	.@item_id = getd("$auction_item_" + .@auction_id);
	.@final_bid = getd("$auction_bid_" + .@auction_id);
	.@seller$ = getd("$auction_seller_" + .@auction_id + "$");
	.@winner$ = getd("$auction_bidder_" + .@auction_id + "$");
	
	if (.@winner$ == "") {
		// Sem lances, devolver item ao vendedor
		// (Sistema de mail/storage)
		announce "Leilão #" + .@auction_id + " finalizado sem lances.", bc_all;
	}
	else {
		// Calcular taxa (5%)
		.@tax = .@final_bid * 5 / 100;
		.@seller_gets = .@final_bid - .@tax;
		
		// Dar Zeny ao vendedor
		// Dar item ao vencedor
		// (Sistema de mail/storage em produção)
		
		announce "Leilão #" + .@auction_id + " vencido por " + .@winner$ + " por " + .@final_bid + "z!", bc_all | bc_blue;
	}
	
	// Limpar leilão
	setd "$auction_active_" + .@auction_id, 0;
	
	return;

//───────────────────────────────────────────────────────────
// SUB AUXILIAR: Meus Lances
//───────────────────────────────────────────────────────────

S_MyBids:
	mes "[Meus Lances]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	.@found = 0;
	
	for (.@i = 0; .@i < 100; .@i++) {
		if (getd("$auction_active_" + .@i)) {
			.@bidder$ = getd("$auction_bidder_" + .@i + "$");
			
			if (.@bidder$ == strcharinfo(0)) {
				.@item_id = getd("$auction_item_" + .@i);
				.@bid = getd("$auction_bid_" + .@i);
				.@end_time = getd("$auction_end_" + .@i);
				.@remaining = .@end_time - gettimetick(2);
				
				mes "^FFD700Leilão #" + .@i + "^000000";
				mes "Item: " + getitemname(.@item_id);
				mes "Seu lance: ^00FF00" + .@bid + "z^000000";
				mes "Termina: " + (.@remaining / 60) + " min";
				mes "Status: ^00FF00Vencendo^000000";
				mes " ";
				.@found++;
			}
		}
	}
	
	if (.@found == 0) {
		mes "^777777Você não tem lances ativos.^000000";
	}
	
	next;
	return;

//───────────────────────────────────────────────────────────
// SUB AUXILIAR: Meus Leilões
//───────────────────────────────────────────────────────────

S_MyAuctions:
	mes "[Meus Leilões]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	.@found = 0;
	
	for (.@i = 0; .@i < 100; .@i++) {
		if (getd("$auction_active_" + .@i)) {
			.@seller$ = getd("$auction_seller_" + .@i + "$");
			
			if (.@seller$ == strcharinfo(0)) {
				.@item_id = getd("$auction_item_" + .@i);
				.@bid = getd("$auction_bid_" + .@i);
				.@bidder$ = getd("$auction_bidder_" + .@i + "$");
				
				mes "^FFD700Leilão #" + .@i + "^000000";
				mes "Item: " + getitemname(.@item_id);
				mes "Lance atual: ^00FF00" + .@bid + "z^000000";
				
				if (.@bidder$ != "") {
					mes "Melhor lance: ^FFD700" + .@bidder$ + "^000000";
				}
				else {
					mes "^777777Sem lances ainda^000000";
				}
				mes " ";
				.@found++;
			}
		}
	}
	
	if (.@found == 0) {
		mes "^777777Você não tem leilões ativos.^000000";
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Market Place
//═══════════════════════════════════════════════════════════

S_MarketPlace:
	mes "[Market Place]";
	mes "Mercado global de itens!";
	mes " ";
	mes "^777777(Sistema avançado de mercado)^000000";
	mes "^777777Requer database SQL^000000";
	next;
	
	mes "[Market]";
	mes "Conceitos:";
	mes "• Players listam itens com preços";
	mes "• Sistema global (todos os maps)";
	mes "• Busca por nome/categoria";
	mes "• Histórico de preços";
	mes "• Recomendações de preço";
	next;
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Histórico de Transações
//═══════════════════════════════════════════════════════════

S_TradeHistory:
	mes "[Histórico de Transações]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	mes "^00FF00Suas Estatísticas:^000000";
	mes "• Total de trocas: " + #total_trades;
	mes "• Valor movimentado: " + #total_trade_value + "z";
	mes "• Leilões criados: " + #total_auctions_created;
	mes "• Leilões vencidos: " + #total_auctions_won;
	next;
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Informações
//═══════════════════════════════════════════════════════════

S_TradingInfo:
	mes "[Informações sobre Comércio]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Centro de Comércio^000000";
	mes " ";
	mes "Oferecemos 3 formas de comércio:";
	next;
	
	mes "[Info]";
	mes "^FFD7001. Troca Segura^000000";
	mes "Sistema com intermediário que";
	mes "garante segurança total.";
	mes "Taxa: 2%";
	next;
	
	mes "[Info]";
	mes "^FFD7002. Leilão^000000";
	mes "Coloque itens em leilão e";
	mes "deixe players competirem!";
	mes "Taxa: 5% do valor final";
	mes "Duração: 24 horas";
	next;
	
	mes "[Info]";
	mes "^FFD7003. Market Place^000000";
	mes "Mercado global com busca,";
	mes "histórico de preços e mais!";
	mes "Taxa: 3%";
	next;
	
	mes "[Info]";
	mes "^0000FFDicas de Segurança:^000000";
	mes "• Sempre use sistemas oficiais";
	mes "• Desconfie de preços muito baixos";
	mes "• Verifique itens antes de confirmar";
	mes "• Guarde logs de transações";
	next;
	
	return;
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **Troca segura** - Escrow system com intermediário  
✅ **Sistema de leilão** - Lances competitivos  
✅ **openvending** - Vending nativo  
✅ **checkvending** - Verificar status  
✅ **Market place** - Mercado global  
✅ **Proteção anti-scam** - Validações  
✅ **Histórico** - Tracking de transações  
✅ **Taxas** - Sistema de economia  

### Checklist de Maestria

- [ ] Implemento sistema de escrow?
- [ ] Crio leilões com timers?
- [ ] Valido todas as transações?
- [ ] Protejo contra scams?
- [ ] Mantenho logs detalhados?
- [ ] Balanço taxas adequadamente?

---

**[→ Próxima Aula: Rental System](aula-18-rental.md)**

[← Aula Anterior](aula-16-item-scripts.md) | [Voltar ao Módulo](README.md)
