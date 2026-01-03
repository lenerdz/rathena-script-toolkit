# Aula 14: Sistema de Fast Travel Completo

## 🎯 Objetivo da Aula

Integrar todos os conceitos aprendidos em um sistema completo de Fast Travel profissional.

**Duração estimada:** 2 horas  
**Nível:** Avançado - Projeto Integrado

---

## 📖 O que Vamos Criar?

Um sistema completo que combina:

✅ Waypoints desbloqueáveis  
✅ Verificações de requisitos  
✅ Cooldown inteligente  
✅ Custo dinâmico  
✅ Fog of War integration  
✅ Quest progression  
✅ VIP benefits  
✅ Admin tools  

---

## 🎓 Arquitetura do Sistema

```
Fast Travel System
├── Core System (gerenciamento central)
├── Waypoint Discovery (descoberta)
├── Travel Interface (interface do jogador)
├── Cost Calculator (cálculo de custos)
├── Cooldown Manager (gerenciamento de cooldown)
├── Privilege System (VIP/Normal)
└── Admin Panel (ferramentas de admin)
```

---

## 💡 Sistema Completo

```javascript
//═══════════════════════════════════════════════════════════
// FAST TRAVEL SYSTEM - SISTEMA COMPLETO
//═══════════════════════════════════════════════════════════

-	script	FastTravel_Core	-1,{
end;

OnInit:
	// ═══════════════════════════════════════
	// CONFIGURAÇÃO DE WAYPOINTS
	// ═══════════════════════════════════════
	
	// Nomes
	setarray .wp_names$[0],
		"Prontera Centro",
		"Geffen Praça",
		"Payon Templo",
		"Alberta Porto",
		"Morocc Oasis";
	
	// Mapas e coordenadas
	setarray .wp_maps$[0], "prontera", "geffen", "payon", "alberta", "morocc";
	setarray .wp_x[0], 150, 120, 152, 117, 159;
	setarray .wp_y[0], 150, 100, 75, 56, 93;
	
	// Requisitos (quest_id necessária, 0 = sem requisito)
	setarray .wp_quest_req[0], 0, 1000, 1001, 1002, 1003;
	
	// Custo base (em Zeny)
	setarray .wp_cost[0], 500, 1000, 1500, 2000, 2500;
	
	// Cooldown individual (em segundos)
	setarray .wp_cooldown[0], 300, 600, 900, 1200, 1800;
	
	.wp_count = getarraysize(.wp_names$);
	
	// ═══════════════════════════════════════
	// CONFIGURAÇÕES GERAIS
	// ═══════════════════════════════════════
	
	// Desconto VIP (%)
	.vip_discount = 50;  // 50% de desconto
	
	// Cooldown VIP reduction (%)
	.vip_cooldown_reduction = 50;  // 50% menos cooldown
	
	// Level mínimo para usar
	.min_level = 10;
	
	debugmes "[FAST TRAVEL] Sistema inicializado - " + .wp_count + " waypoints";
	end;
}

// ═══════════════════════════════════════
// INTERFACE PRINCIPAL
// ═══════════════════════════════════════

prontera,150,150,4	script	Fast Travel Station	4_F_KAFRA6	{
	
	mes "[Fast Travel Station]";
	mes "Sistema de Viagem Rápida!";
	next;
	
	// Verificar level mínimo
	if (BaseLevel < getvariableofnpc(.min_level, "FastTravel_Core")) {
		mes "[Fast Travel Station]";
		mes "^FF0000Nível insuficiente!^000000";
		mes " ";
		mes "Nível mínimo: " + getvariableofnpc(.min_level, "FastTravel_Core");
		mes "Seu nível: " + BaseLevel;
		close;
	}
	
	while (1) {
		mes "[Fast Travel Station]";
		
		// Mostrar status
		if (#vip_status == 1) {
			mes "Status: ^FFD700⭐ VIP^000000";
		} else {
			mes "Status: ^808080Normal^000000";
		}
		
		mes "Dinheiro: ^0000FF" + Zeny + " Zeny^000000";
		mes " ";
		mes "O que deseja fazer?";
		next;
		
		switch(select(
			"Viajar:"+
			"Ver Waypoints:"+
			"Progresso de Exploração:"+
			"Informações:"+
			"Sair"
		)) {
			case 1:  // Viajar
				callsub(L_TravelMenu);
				break;
				
			case 2:  // Ver waypoints
				callsub(L_WaypointList);
				break;
				
			case 3:  // Progresso
				callsub(L_ExplorationProgress);
				break;
				
			case 4:  // Info
				callsub(L_ShowInfo);
				break;
				
			case 5:  // Sair
				mes "[Fast Travel Station]";
				mes "Boa viagem!";
				close;
		}
	}

// ═══════════════════════════════════════
// MENU DE VIAGEM
// ═══════════════════════════════════════
L_TravelMenu:
	mes "[Destinos Disponíveis]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	// Construir menu dinâmico
	.@menu$ = "";
	.@count = 0;
	
	for (.@i = 0; .@i < getvariableofnpc(.wp_count, "FastTravel_Core"); .@i++) {
		// Verificar se está desbloqueado
		if (!(#ft_waypoints & (1 << .@i))) {
			continue;  // Não descoberto
		}
		
		// Verificar requisito de quest
		.@quest_req = getvariableofnpc(.wp_quest_req[.@i], "FastTravel_Core");
		if (.@quest_req > 0 && checkquest(.@quest_req) != 2) {
			continue;  // Quest não completa
		}
		
		// Calcular custo
		.@base_cost = getvariableofnpc(.wp_cost[.@i], "FastTravel_Core");
		
		if (#vip_status == 1) {
			.@discount = getvariableofnpc(.vip_discount, "FastTravel_Core");
			.@final_cost = .@base_cost * (100 - .@discount) / 100;
		} else {
			.@final_cost = .@base_cost;
		}
		
		.@wp_name$ = getvariableofnpc(.wp_names$[.@i], "FastTravel_Core");
		.@menu$ += .@wp_name$ + " (" + .@final_cost + "z):";
		.@count++;
	}
	
	if (.@count == 0) {
		mes "^FF0000Nenhum destino disponível!^000000";
		mes " ";
		mes "Explore o mundo para";
		mes "descobrir waypoints!";
		next;
		return;
	}
	
	.@menu$ += "Voltar";
	
	mes "Escolha o destino:";
	next;
	
	.@choice = select(.@menu$) - 1;
	
	if (.@choice >= .@count) {
		return;  // Voltar
	}
	
	// Mapear escolha para waypoint correto
	.@wp_index = 0;
	for (.@i = 0; .@i < getvariableofnpc(.wp_count, "FastTravel_Core"); .@i++) {
		if (!(#ft_waypoints & (1 << .@i))) continue;
		
		.@quest_req = getvariableofnpc(.wp_quest_req[.@i], "FastTravel_Core");
		if (.@quest_req > 0 && checkquest(.@quest_req) != 2) continue;
		
		if (.@wp_index == .@choice) {
			// Este é o waypoint escolhido!
			callsub(L_ProcessTravel, .@i);
			return;
		}
		.@wp_index++;
	}
	
	return;

// ═══════════════════════════════════════
// PROCESSAR VIAGEM
// ═══════════════════════════════════════
L_ProcessTravel:
	.@wp_id = getarg(0);
	
	.@name$ = getvariableofnpc(.wp_names$[.@wp_id], "FastTravel_Core");
	.@map$ = getvariableofnpc(.wp_maps$[.@wp_id], "FastTravel_Core");
	.@x = getvariableofnpc(.wp_x[.@wp_id], "FastTravel_Core");
	.@y = getvariableofnpc(.wp_y[.@wp_id], "FastTravel_Core");
	.@base_cost = getvariableofnpc(.wp_cost[.@wp_id], "FastTravel_Core");
	.@base_cooldown = getvariableofnpc(.wp_cooldown[.@wp_id], "FastTravel_Core");
	
	mes "[Confirmação]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Destino: ^0000FF" + .@name$ + "^000000";
	
	// Calcular custo
	if (#vip_status == 1) {
		.@discount = getvariableofnpc(.vip_discount, "FastTravel_Core");
		.@final_cost = .@base_cost * (100 - .@discount) / 100;
		mes "Custo: ^FFD700" + .@final_cost + " Zeny^000000 (VIP)";
		mes "^808080Custo normal: " + .@base_cost + "z^000000";
	} else {
		.@final_cost = .@base_cost;
		mes "Custo: ^FF0000" + .@final_cost + " Zeny^000000";
	}
	
	// Calcular cooldown
	if (#vip_status == 1) {
		.@cd_reduction = getvariableofnpc(.vip_cooldown_reduction, "FastTravel_Core");
		.@final_cooldown = .@base_cooldown * (100 - .@cd_reduction) / 100;
	} else {
		.@final_cooldown = .@base_cooldown;
	}
	
	.@cd_minutes = .@final_cooldown / 60;
	mes "Cooldown: " + .@cd_minutes + " minutos";
	next;
	
	// Verificar cooldown
	if (#ft_cooldowns[.@wp_id] > 0) {
		.@elapsed = gettimetick(2) - #ft_cooldowns[.@wp_id];
		.@remaining = .@final_cooldown - .@elapsed;
		
		if (.@remaining > 0) {
			mes "[Fast Travel Station]";
			mes "^FF0000Cooldown Ativo!^000000";
			mes " ";
			
			.@m = .@remaining / 60;
			.@s = .@remaining % 60;
			
			mes "Aguarde: ^FF0000" + .@m + "m " + .@s + "s^000000";
			next;
			return;
		}
	}
	
	// Verificar dinheiro
	if (Zeny < .@final_cost) {
		mes "[Fast Travel Station]";
		mes "^FF0000Dinheiro insuficiente!^000000";
		mes " ";
		mes "Necessário: " + .@final_cost + " Zeny";
		mes "Você tem: " + Zeny + " Zeny";
		next;
		return;
	}
	
	// Confirmar
	mes "[Fast Travel Station]";
	mes "Confirmar viagem?";
	next;
	
	if (select("Sim:Não") == 2) {
		mes "Cancelado.";
		next;
		return;
	}
	
	// Cobrar
	Zeny -= .@final_cost;
	
	// Salvar cooldown
	#ft_cooldowns[.@wp_id] = gettimetick(2);
	
	mes "[Fast Travel Station]";
	mes "Teleportando...";
	close2;
	
	warp .@map$, .@x, .@y;
	end;

// ═══════════════════════════════════════
// LISTA DE WAYPOINTS
// ═══════════════════════════════════════
L_WaypointList:
	mes "[Lista de Waypoints]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	.@discovered = 0;
	
	for (.@i = 0; .@i < getvariableofnpc(.wp_count, "FastTravel_Core"); .@i++) {
		.@name$ = getvariableofnpc(.wp_names$[.@i], "FastTravel_Core");
		
		if (#ft_waypoints & (1 << .@i)) {
			mes "✓ ^00FF00" + .@name$ + "^000000";
			.@discovered++;
		} else {
			mes "✗ ^808080" + .@name$ + " (não descoberto)^000000";
		}
	}
	
	mes " ";
	mes "Total: ^0000FF" + .@discovered + "/" + getvariableofnpc(.wp_count, "FastTravel_Core") + "^000000";
	
	next;
	return;

// ═══════════════════════════════════════
// PROGRESSO DE EXPLORAÇÃO
// ═══════════════════════════════════════
L_ExplorationProgress:
	mes "[Progresso de Exploração]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	.@discovered = 0;
	.@total = getvariableofnpc(.wp_count, "FastTravel_Core");
	
	for (.@i = 0; .@i < .@total; .@i++) {
		if (#ft_waypoints & (1 << .@i)) {
			.@discovered++;
		}
	}
	
	.@percentage = (.@discovered * 100) / .@total;
	
	mes "Descobertos: ^0000FF" + .@discovered + "/" + .@total + "^000000";
	mes "Progresso: ^00FF00" + .@percentage + "%^000000";
	mes " ";
	
	// Barra visual
	.@filled = .@percentage / 10;
	.@empty = 10 - .@filled;
	
	.@bar$ = "[";
	for (.@i = 0; .@i < .@filled; .@i++) {
		.@bar$ += "█";
	}
	for (.@i = 0; .@i < .@empty; .@i++) {
		.@bar$ += "░";
	}
	.@bar$ += "]";
	
	mes .@bar$;
	next;
	
	// Recompensa por 100%
	if (.@percentage == 100 && #ft_complete_reward == 0) {
		#ft_complete_reward = 1;
		
		mes "[Fast Travel Station]";
		mes "^FFD700PARABÉNS!^000000";
		mes " ";
		mes "Você descobriu TODOS";
		mes "os waypoints!";
		mes " ";
		mes "Recompensa:";
		mes "• 500.000 EXP";
		mes "• 250.000 Zeny";
		mes "• Título: Viajante";
		next;
		
		getexp 500000, 250000;
		Zeny += 250000;
		
		announce strcharinfo(0) + " descobriu todos os waypoints!", bc_all | bc_blue;
	}
	
	return;

// ═══════════════════════════════════════
// INFORMAÇÕES
// ═══════════════════════════════════════
L_ShowInfo:
	mes "[Informações]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^0000FFComo funciona:^000000";
	mes " ";
	mes "1. Explore o mundo";
	mes "2. Waypoints são descobertos";
	mes "3. Use Fast Travel para viajar";
	mes "4. Cada viagem tem custo e cooldown";
	mes " ";
	mes "^FFD700Benefícios VIP:^000000";
	mes "• 50% desconto em viagens";
	mes "• 50% menos cooldown";
	next;
	return;
}

// ═══════════════════════════════════════
// AUTO-DESCOBERTA DE WAYPOINTS
// ═══════════════════════════════════════

-	script	FastTravel_Discovery	-1,{
end;

OnPCLoadMapEvent:
	.@current_map$ = strcharinfo(3);
	
	// Verificar se entrou em um mapa de waypoint
	for (.@i = 0; .@i < getvariableofnpc(.wp_count, "FastTravel_Core"); .@i++) {
		.@wp_map$ = getvariableofnpc(.wp_maps$[.@i], "FastTravel_Core");
		
		if (.@current_map$ == .@wp_map$) {
			// Verificar se já descobriu
			if (!(#ft_waypoints & (1 << .@i))) {
				// Descobrir!
				#ft_waypoints |= (1 << .@i);
				
				.@name$ = getvariableofnpc(.wp_names$[.@i], "FastTravel_Core");
				
				announce "════════════════════════════════", bc_self | bc_blue;
				announce "  📍 WAYPOINT DESCOBERTO!", bc_self | bc_blue;
				announce "  " + .@name$, bc_self | bc_blue;
				announce "════════════════════════════════", bc_self | bc_blue;
				
				debugmes "[FAST TRAVEL] " + strcharinfo(0) + " descobriu: " + .@name$;
			}
			
			break;
		}
	}
	
	end;
}

// ═══════════════════════════════════════
// PAINEL DE ADMINISTRAÇÃO
// ═══════════════════════════════════════

prontera,155,150,4	script	FastTravel Admin	4_M_SAGE_C	{
	if (getgmlevel() < 90) {
		mes "Acesso restrito!";
		close;
	}
	
	mes "[FastTravel Admin]";
	mes "Painel de Administração";
	next;
	
	switch(select(
		"Desbloquear Todos:"+
		"Reset Player:"+
		"Ver Estatísticas:"+
		"Sair"
	)) {
		case 1:  // Desbloquear todos
			for (.@i = 0; .@i < getvariableofnpc(.wp_count, "FastTravel_Core"); .@i++) {
				#ft_waypoints |= (1 << .@i);
			}
			mes "Todos os waypoints desbloqueados!";
			break;
			
		case 2:  // Reset
			#ft_waypoints = 0;
			#ft_complete_reward = 0;
			
			for (.@i = 0; .@i < 32; .@i++) {
				#ft_cooldowns[.@i] = 0;
			}
			
			mes "Dados resetados!";
			break;
			
		case 3:  // Estatísticas
			mes "[Estatísticas]";
			mes " ";
			mes "Sistema operacional.";
			// Adicionar mais stats conforme necessário
			break;
			
		case 4:
			mes "Saindo...";
			break;
	}
	
	close;
}
```

---

## 📚 Resumo da Aula

Sistema completo criado com:

✅ Descoberta automática de waypoints  
✅ Requisitos de quest  
✅ Sistema de custos  
✅ Cooldown por waypoint  
✅ Benefícios VIP (desconto + cooldown)  
✅ Progresso visual  
✅ Recompensas por exploração  
✅ Painel de administração  

---

## 🔜 Próxima Aula

Na próxima aula vamos criar **Navegação VIP Avançada** com recursos exclusivos!

---

**[→ Próxima Aula: Navegação VIP](aula-15-navegacao-vip.md)**

[← Aula Anterior](aula-13-fog-of-war.md) | [Voltar ao Módulo](README.md)

