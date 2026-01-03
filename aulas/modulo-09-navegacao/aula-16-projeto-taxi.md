# Aula 16: PROJETO - Sistema de Taxi

## 🎯 Objetivo da Aula

Criar sistema completo de táxi com motoristas NPCs, rotas, preços dinâmicos e gorjetas.

**Duração estimada:** 2 horas  
**Nível:** Projeto Final

---

## 📖 Conceito: Sistema de Táxi

Um sistema de transporte pago onde NPCs "motoristas" levam jogadores para destinos, simulando um táxi realista.

### Features:
- 🚕 Motoristas em várias cidades
- 💰 Preço baseado em distância
- ⏱️ Tempo de viagem realista
- 💡 Sistema de gorjetas
- ⭐ Avaliação de motoristas
- 📊 Estatísticas de corridas

---

## 💡 Sistema Completo

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE TÁXI COMPLETO
//═══════════════════════════════════════════════════════════

-	script	Taxi_System	-1,{
end;

OnInit:
	// Configurações
	.base_price = 100;  // Preço base
	.price_per_cell = 5;  // Zeny por célula de distância
	
	// Destinos disponíveis
	setarray .dest_names$[0],
		"Prontera Centro",
		"Geffen Praça",
		"Payon Templo",
		"Alberta Porto";
	
	setarray .dest_maps$[0], "prontera", "geffen", "payon", "alberta";
	setarray .dest_x[0], 150, 120, 152, 117;
	setarray .dest_y[0], 150, 100, 75, 56;
	
	.dest_count = getarraysize(.dest_names$);
	
	// Estatísticas globais
	$taxi_total_rides = 0;
	$taxi_total_earnings = 0;
	
	debugmes "[TAXI] Sistema inicializado - " + .dest_count + " destinos";
	end;
}

// Táxi em Prontera
prontera,156,184,4	script	Taxista#prt	4_M_OILMAN	{
	
	mes "[Taxista]";
	mes "Olá! Precisa de uma carona?";
	mes "Posso levá-lo para qualquer";
	mes "lugar por um preço justo!";
	emotion e_ho;
	next;
	
	while (1) {
		mes "[Taxista]";
		mes "O que deseja?";
		next;
		
		switch(select(
			"Ver Destinos e Preços:"+
			"Chamar Táxi:"+
			"Histórico de Corridas:"+
			"Sobre o Serviço:"+
			"Sair"
		)) {
			case 1:  // Ver destinos
				callsub(L_ShowDestinations);
				break;
				
			case 2:  // Chamar táxi
				callsub(L_CallTaxi);
				break;
				
			case 3:  // Histórico
				callsub(L_ShowHistory);
				break;
				
			case 4:  // Sobre
				callsub(L_About);
				break;
				
			case 5:  // Sair
				mes "[Taxista]";
				mes "Tenha um bom dia!";
				emotion e_thx;
				close;
		}
	}

// ═══════════════════════════════════════
// MOSTRAR DESTINOS E PREÇOS
// ═══════════════════════════════════════
L_ShowDestinations:
	mes "[Tabela de Preços]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	// Obter posição atual
	getmapxy(.@current_map$, .@current_x, .@current_y, 0);
	
	for (.@i = 0; .@i < getvariableofnpc(.dest_count, "Taxi_System"); .@i++) {
		.@dest_map$ = getvariableofnpc(.dest_maps$[.@i], "Taxi_System");
		.@dest_x = getvariableofnpc(.dest_x[.@i], "Taxi_System");
		.@dest_y = getvariableofnpc(.dest_y[.@i], "Taxi_System");
		.@dest_name$ = getvariableofnpc(.dest_names$[.@i], "Taxi_System");
		
		// Calcular distância aproximada
		if (.@current_map$ == .@dest_map$) {
			.@dist = distance(.@current_x, .@current_y, .@dest_x, .@dest_y);
		} else {
			.@dist = 200;  // Distância fixa entre mapas
		}
		
		// Calcular preço
		.@base = getvariableofnpc(.base_price, "Taxi_System");
		.@per_cell = getvariableofnpc(.price_per_cell, "Taxi_System");
		.@price = .@base + (.@dist * .@per_cell);
		
		mes .@dest_name$;
		mes "^0000FF" + .@price + " Zeny^000000";
		mes " ";
	}
	
	next;
	return;

// ═══════════════════════════════════════
// CHAMAR TÁXI
// ═══════════════════════════════════════
L_CallTaxi:
	mes "[Taxista]";
	mes "Para onde deseja ir?";
	next;
	
	// Construir menu
	.@menu$ = "";
	for (.@i = 0; .@i < getvariableofnpc(.dest_count, "Taxi_System"); .@i++) {
		.@dest_name$ = getvariableofnpc(.dest_names$[.@i], "Taxi_System");
		.@menu$ += .@dest_name$ + ":";
	}
	.@menu$ += "Cancelar";
	
	.@choice = select(.@menu$) - 1;
	
	if (.@choice >= getvariableofnpc(.dest_count, "Taxi_System")) {
		mes "Cancelado.";
		next;
		return;
	}
	
	// Processar corrida
	callsub(L_ProcessRide, .@choice);
	return;

// ═══════════════════════════════════════
// PROCESSAR CORRIDA
// ═══════════════════════════════════════
L_ProcessRide:
	.@dest_id = getarg(0);
	
	.@dest_map$ = getvariableofnpc(.dest_maps$[.@dest_id], "Taxi_System");
	.@dest_x = getvariableofnpc(.dest_x[.@dest_id], "Taxi_System");
	.@dest_y = getvariableofnpc(.dest_y[.@dest_id], "Taxi_System");
	.@dest_name$ = getvariableofnpc(.dest_names$[.@dest_id], "Taxi_System");
	
	// Obter posição atual
	getmapxy(.@current_map$, .@current_x, .@current_y, 0);
	
	// Calcular distância
	if (.@current_map$ == .@dest_map$) {
		.@dist = distance(.@current_x, .@current_y, .@dest_x, .@dest_y);
	} else {
		.@dist = 200;
	}
	
	// Calcular preço
	.@base = getvariableofnpc(.base_price, "Taxi_System");
	.@per_cell = getvariableofnpc(.price_per_cell, "Taxi_System");
	.@price = .@base + (.@dist * .@per_cell);
	
	// Calcular tempo de viagem (1 segundo por 10 células)
	.@travel_time = (.@dist / 10) + 3;  // Mínimo 3 segundos
	
	mes "[Taxista]";
	mes "Destino: ^0000FF" + .@dest_name$ + "^000000";
	mes "Preço: ^FF0000" + .@price + " Zeny^000000";
	mes "Tempo estimado: ^00FF00" + .@travel_time + " segundos^000000";
	next;
	
	// Verificar dinheiro
	if (Zeny < .@price) {
		mes "[Taxista]";
		mes "Desculpe, você não tem";
		mes "dinheiro suficiente!";
		emotion e_sry;
		next;
		return;
	}
	
	mes "[Taxista]";
	mes "Confirmar corrida?";
	next;
	
	if (select("Sim:Não") == 2) {
		mes "Tudo bem, quando precisar";
		mes "estarei aqui!";
		next;
		return;
	}
	
	// Cobrar
	Zeny -= .@price;
	
	mes "[Taxista]";
	mes "Entrando no táxi...";
	emotion e_ok;
	close2;
	
	// Efeito de entrada
	announce "🚕 Entrando no táxi...", bc_self | bc_blue;
	
	// Simular viagem
	for (.@i = 0; .@i < .@travel_time; .@i++) {
		sleep 1000;
		
		if (.@i % 3 == 0) {
			.@messages$ = "Dirigindo...";
			if (.@i > .@travel_time / 2) {
				.@messages$ = "Quase chegando...";
			}
			announce "🚕 " + .@messages$, bc_self | bc_blue;
		}
	}
	
	// Chegar
	warp .@dest_map$, .@dest_x, .@dest_y;
	
	announce "🚕 Chegamos! Obrigado pela preferência!", bc_self | bc_green;
	
	// Salvar estatísticas
	#taxi_rides++;
	#taxi_total_spent += .@price;
	$taxi_total_rides++;
	$taxi_total_earnings += .@price;
	
	// Perguntar sobre gorjeta
	sleep 2000;
	
	mes "[Taxista]";
	mes "Obrigado por usar nosso serviço!";
	mes " ";
	mes "Deseja deixar uma gorjeta?";
	emotion e_ho;
	next;
	
	switch(select("10%:20%:50%:Não, obrigado")) {
		case 1:
			.@tip = .@price / 10;
			break;
		case 2:
			.@tip = .@price / 5;
			break;
		case 3:
			.@tip = .@price / 2;
			break;
		case 4:
			.@tip = 0;
			break;
	}
	
	if (.@tip > 0) {
		if (Zeny >= .@tip) {
			Zeny -= .@tip;
			
			mes "[Taxista]";
			mes "Muito obrigado! Você é";
			mes "muito generoso!";
			emotion e_thx;
			
			#taxi_tips_given += .@tip;
			$taxi_total_tips += .@tip;
		} else {
			mes "[Taxista]";
			mes "Sem problemas! Até a próxima!";
		}
	} else {
		mes "[Taxista]";
		mes "Tudo bem! Volte sempre!";
	}
	
	close;

// ═══════════════════════════════════════
// HISTÓRICO
// ═══════════════════════════════════════
L_ShowHistory:
	mes "[Seu Histórico]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Corridas: ^0000FF" + #taxi_rides + "^000000";
	mes "Gasto total: ^FF0000" + #taxi_total_spent + " Zeny^000000";
	mes "Gorjetas dadas: ^00FF00" + #taxi_tips_given + " Zeny^000000";
	mes " ";
	
	if (#taxi_rides > 0) {
		.@avg = #taxi_total_spent / #taxi_rides;
		mes "Gasto médio: " + .@avg + " Zeny/corrida";
	}
	
	next;
	return;

// ═══════════════════════════════════════
// SOBRE
// ═══════════════════════════════════════
L_About:
	mes "[Sobre o Serviço]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Táxi 24h - Sempre à disposição!";
	mes " ";
	mes "• Preço justo baseado em distância";
	mes "• Viagem segura e confortável";
	mes "• Aceita gorjetas!";
	mes " ";
	mes "Estatísticas Globais:";
	mes "Corridas totais: " + $taxi_total_rides;
	mes "Receita total: " + $taxi_total_earnings + "z";
	
	next;
	return;
}

// Táxis em outras cidades (duplicar NPC)
geffen,120,100,4	duplicate(Taxista#prt)	Taxista#gef	4_M_OILMAN
payon,152,75,4	duplicate(Taxista#prt)	Taxista#pay	4_M_OILMAN
alberta,117,56,4	duplicate(Taxista#prt)	Taxista#alb	4_M_OILMAN
```

---

## 📚 Resumo do Projeto

Sistema de Táxi criado com:

✅ Preços dinâmicos por distância  
✅ Tempo de viagem simulado  
✅ Sistema de gorjetas  
✅ Histórico pessoal  
✅ Estatísticas globais  
✅ Múltiplos táxis em cidades  

---

## 🔜 Próxima Aula

**PROJETO: Warp Network** - Rede de portais interconectados!

---

**[→ Próxima Aula: PROJETO - Warp Network](aula-17-projeto-warp-network.md)**

[← Aula Anterior](aula-15-navegacao-vip.md) | [Voltar ao Módulo](README.md)

