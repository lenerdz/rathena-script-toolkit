# Aula 12: Navegação por Quest

## 🎯 Objetivo da Aula

Criar sistemas de navegação que se desbloqueiam conforme o jogador progride nas quests da história principal.

**Duração estimada:** 1 hora e 15 minutos  
**Nível:** Avançado

---

## 📖 Navegação Baseada em História

### Conceito: Progressão Narrativa

Em vez de liberar tudo desde o início, desbloqueie locais conforme o jogador avança na história:

```
História:
Quest 1: Conhecer Prontera
    ↓ (completa)
✓ Desbloqueado: Warp para Geffen

Quest 2: Investigar Geffen
    ↓ (completa)
✓ Desbloqueado: Warp para Dungeon A

Quest 3: Derrotar Boss
    ↓ (completa)
✓ Desbloqueado: Warp para Área Secreta
```

---

## 🎓 Sistema Básico

```javascript
//═══════════════════════════════════════════════════════════
// WARPER BASEADO EM QUESTS
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Story Warper	4_M_SAGE_C	{
	
	mes "[Story Warper]";
	mes "Teleporte desbloqueado";
	mes "por progresso de história!";
	next;
	
	// Definir quests e destinos
	setarray .@quest_ids[0], 1000, 1001, 1002, 1003;
	setarray .@quest_names$[0],
		"Capítulo 1: Primeiros Passos",
		"Capítulo 2: A Torre",
		"Capítulo 3: O Deserto",
		"Capítulo 4: Batalha Final";
	
	setarray .@dest_maps$[0], "geffen", "pay_dun01", "moc_pryd01", "boss_room";
	setarray .@dest_names$[0], "Geffen", "Payon Dungeon", "Pyramid", "Boss Room";
	setarray .@dest_x[0], 120, 21, 192, 100;
	setarray .@dest_y[0], 100, 183, 9, 100;
	
	while (1) {
		mes "[Story Warper]";
		mes "Destinos disponíveis:";
		next;
		
		.@menu$ = "";
		.@available = 0;
		
		for (.@i = 0; .@i < 4; .@i++) {
			// Verificar se quest está completa
			if (checkquest(.@quest_ids[.@i]) == 2) {
				.@menu$ += .@dest_names$[.@i] + ":";
				.@available++;
			}
		}
		
		if (.@available == 0) {
			mes "^FF0000Nenhum destino desbloqueado!^000000";
			mes " ";
			mes "Complete quests da história";
			mes "para desbloquear viagens!";
			close;
		}
		
		.@menu$ += "Ver Progresso:Sair";
		
		mes "Total desbloqueado: ^00FF00" + .@available + "/4^000000";
		next;
		
		mes "[Story Warper]";
		mes "Escolha o destino:";
		next;
		
		.@choice = select(.@menu$) - 1;
		
		// Ver progresso
		if (.@choice == .@available) {
			callsub(L_ShowProgress, .@quest_ids, .@quest_names$);
			continue;
		}
		
		// Sair
		if (.@choice == .@available + 1) {
			mes "Até mais!";
			close;
		}
		
		// Teleportar
		.@wp_index = 0;
		for (.@i = 0; .@i < 4; .@i++) {
			if (checkquest(.@quest_ids[.@i]) == 2) {
				if (.@wp_index == .@choice) {
					mes "[Story Warper]";
					mes "Teleportando para:";
					mes "^0000FF" + .@dest_names$[.@i] + "^000000";
					close2;
					
					warp .@dest_maps$[.@i], .@dest_x[.@i], .@dest_y[.@i];
					end;
				}
				.@wp_index++;
			}
		}
	}

L_ShowProgress:
	copyarray .@qids[0], getarg(0), 4;
	copyarray .@qnames$[0], getarg(1), 4;
	
	mes "[Progresso da História]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	for (.@i = 0; .@i < 4; .@i++) {
		.@status = checkquest(.@qids[.@i]);
		
		mes .@qnames$[.@i];
		
		switch (.@status) {
			case -1:
				mes "Status: ^808080Não iniciada^000000";
				break;
			case 0:
			case 1:
				mes "Status: ^FF8000Em progresso^000000";
				break;
			case 2:
				mes "Status: ^00FF00Completa! ✓^000000";
				break;
		}
		
		mes " ";
	}
	
	next;
	return;
}
```

---

## 🎨 Sistema com Mensagens de Desbloqueio

```javascript
//═══════════════════════════════════════════════════════════
// AUTO-UNLOCK AO COMPLETAR QUEST
//═══════════════════════════════════════════════════════════

-	script	QuestUnlockSystem	-1,{
end;

OnQuestComplete:
	// Recebe: @completed_quest_id
	
	// Verificar qual quest foi completa
	switch (@completed_quest_id) {
		case 1000:  // Quest 1
			announce "════════════════════════════════", bc_self | bc_blue;
			announce "  🔓 NOVO DESTINO DESBLOQUEADO!", bc_self | bc_blue;
			announce "  Warp para Geffen liberado!", bc_self | bc_blue;
			announce "════════════════════════════════", bc_self | bc_blue;
			break;
			
		case 1001:  // Quest 2
			announce "════════════════════════════════", bc_self | bc_blue;
			announce "  🔓 NOVO DESTINO DESBLOQUEADO!", bc_self | bc_blue;
			announce "  Warp para Payon Dungeon liberado!", bc_self | bc_blue;
			announce "════════════════════════════════", bc_self | bc_blue;
			break;
			
		case 1002:  // Quest 3
			announce "════════════════════════════════", bc_self | bc_blue;
			announce "  🔓 NOVO DESTINO DESBLOQUEADO!", bc_self | bc_blue;
			announce "  Warp para Pyramid liberado!", bc_self | bc_blue;
			announce "════════════════════════════════", bc_self | bc_blue;
			break;
			
		case 1003:  // Quest 4 (Final)
			announce "════════════════════════════════", bc_self | bc_yellow;
			announce "  🏆 HISTÓRIA COMPLETA!", bc_self | bc_yellow;
			announce "  Warp para Boss Room liberado!", bc_self | bc_yellow;
			announce "  Recompensa especial recebida!", bc_self | bc_yellow;
			announce "════════════════════════════════", bc_self | bc_yellow;
			
			// Recompensa por completar história
			getexp 500000, 250000;
			getitem 512, 500;
			Zeny += 100000;
			break;
	}
	
	end;
}
```

---

## 💡 Sistema de Capítulos

```javascript
prontera,155,150,4	script	Chapter Progress	4_F_SISTER	{
	mes "[Guardião da História]";
	mes "Progresso dos Capítulos!";
	next;
	
	// Definir capítulos
	setarray .@chapters$[0],
		"Capítulo 1: O Despertar",
		"Capítulo 2: A Busca",
		"Capítulo 3: O Confronto",
		"Capítulo 4: O Destino";
	
	setarray .@chapter_quests[0], 1000, 1001, 1002, 1003;
	
	mes "[Capítulos da História]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	.@completed = 0;
	
	for (.@i = 0; .@i < 4; .@i++) {
		mes .@chapters$[.@i];
		
		if (checkquest(.@chapter_quests[.@i]) == 2) {
			mes "^00FF00✓ Completo^000000";
			.@completed++;
		} else if (checkquest(.@chapter_quests[.@i]) >= 0) {
			mes "^FF8000→ Em progresso^000000";
		} else {
			mes "^808080✗ Bloqueado^000000";
		}
		
		mes " ";
	}
	
	mes "Progresso: ^0000FF" + .@completed + "/4 capítulos^000000";
	next;
	
	// Recompensa final
	if (.@completed == 4 && #story_complete_reward == 0) {
		mes "[Guardião da História]";
		mes "^FFD700PARABÉNS!^000000";
		mes " ";
		mes "Você completou toda";
		mes "a história principal!";
		mes " ";
		mes "Recompensa Final:";
		mes "• 1.000.000 EXP";
		mes "• 500.000 Zeny";
		mes "• Item Especial";
		next;
		
		getexp 1000000, 500000;
		Zeny += 500000;
		getitem 607, 1;  // Yggdrasil Berry
		#story_complete_reward = 1;
		
		announce strcharinfo(0) + " completou a história principal!", bc_all | bc_blue;
	}
	
	close;
}
```

---

## 🏆 Desbloqueio com Requisitos Múltiplos

```javascript
prontera,160,150,4	script	Advanced Unlock	4_M_BARBER	{
	mes "[Advanced Unlock]";
	mes "Área que requer múltiplos requisitos!";
	next;
	
	// Verificar requisitos
	.@req_met = 0;
	.@req_total = 0;
	
	mes "[Requisitos]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	// Requisito 1: Quest
	.@req_total++;
	if (checkquest(1000) == 2) {
		mes "✓ Quest Principal Completa";
		.@req_met++;
	} else {
		mes "✗ Complete a Quest Principal";
	}
	
	// Requisito 2: Level
	.@req_total++;
	if (BaseLevel >= 75) {
		mes "✓ Base Level 75+";
		.@req_met++;
	} else {
		mes "✗ Alcance Base Level 75";
	}
	
	// Requisito 3: Waypoints
	.@req_total++;
	.@waypoints_count = 0;
	for (.@i = 0; .@i < 5; .@i++) {
		if (#waypoints & (1 << .@i)) {
			.@waypoints_count++;
		}
	}
	
	if (.@waypoints_count >= 3) {
		mes "✓ Descubra 3+ Waypoints (" + .@waypoints_count + "/3)";
		.@req_met++;
	} else {
		mes "✗ Descubra 3+ Waypoints (" + .@waypoints_count + "/3)";
	}
	
	mes " ";
	mes "Progresso: ^0000FF" + .@req_met + "/" + .@req_total + "^000000";
	next;
	
	if (.@req_met < .@req_total) {
		mes "[Advanced Unlock]";
		mes "Complete todos os requisitos!";
		close;
	}
	
	mes "[Advanced Unlock]";
	mes "^00FF00Todos os requisitos atendidos!^000000";
	mes "Teleportar para área secreta?";
	next;
	
	if (select("Sim:Não") == 1) {
		warp "secret_area", 100, 100;
		end;
	}
	
	close;
}
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ Navegação baseada em progresso de quest  
✅ Sistema de capítulos da história  
✅ Auto-unlock ao completar quests  
✅ Mensagens de desbloqueio  
✅ Progresso visual  
✅ Recompensas por completar história  
✅ Requisitos múltiplos combinados  

---

## 🔜 Próxima Aula

Parabéns! Você completou 12/18 aulas (66.7%) do Módulo 8! 🎉

Faltam 6 aulas focadas em projetos práticos. Deseja que eu continue agora ou fazer uma pausa?

---

**[→ Próxima Aula: Mapa Fog of War](aula-13-fog-of-war.md)**

[← Aula Anterior](aula-11-waypoints.md) | [Voltar ao Módulo](README.md)

