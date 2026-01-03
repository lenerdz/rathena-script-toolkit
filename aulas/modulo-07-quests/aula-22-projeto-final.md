# Aula 22: Projeto Final - Quest Hub System Completo

## 🎯 Objetivo da Aula

Integrar **TODOS** os conceitos aprendidos em um sistema profissional e completo de Quest Hub com múltiplos tipos de quest, achievements, GUI avançada e best practices.

**Duração estimada:** 3h  
**Nível:** Master  
**Pré-requisito:** Aulas 01-21 completas

---

## 📖 Por Que Isso Importa?

Este projeto é o **culminar** de todo seu aprendizado!

**Sem projeto integrado:**
- ⚠️ Conhecimento fragmentado
- ⚠️ Sem prática real
- ⚠️ Não sabe integrar sistemas

**Com projeto completo:**
- ✅ Conhecimento consolidado
- ✅ Experiência hands-on
- ✅ Portfolio profissional
- ✅ Pronto para produção
- ✅ Mestria demonstrada!

### Analogia do Mundo Real

```
AULAS SEPARADAS:             PROJETO INTEGRADO:
┌────────────────────┐      ┌──────────────────────────┐
│ Aula 1: setquest  │      │ Quest Hub v1.0           │
│ Aula 2: tracking  │  VS  │ ├─ 20+ quests            │
│ ...                │      │ ├─ Achievements          │
│ 22 aulas isoladas  │      │ ├─ GUI profissional      │
└────────────────────┘      │ └─ SISTEMA COMPLETO!     │
                            └──────────────────────────┘
```

**Projeto Final** = Prova de mestria!

---

## 🏗️ Especificações do Projeto

### Quest Hub System v1.0

**Funcionalidades:**
```
✅ Hub central com menu profissional
✅ 5+ tipos de quest:
   → Hunting
   → Collection
   → Timed
   → Party
   → Quest chains
✅ Daily/Weekly quests
✅ Sistema de achievements
✅ Títulos desbloqueáveis
✅ Quest board com filtros
✅ Notificações rich
✅ Tracking automático
✅ Performance otimizada
✅ Código documentado
```

### Estrutura de Arquivos

```
npc/custom/quest_hub/
├── main.txt              # NPC hub principal
├── quests_hunt.txt       # Hunting quests (70000-70099)
├── quests_collect.txt    # Collection (70100-70199)
├── quests_timed.txt      # Timed (70200-70299)
├── quests_party.txt      # Party (70300-70399)
├── quest_chain.txt       # Quest chain (70400-70499)
├── daily_quests.txt      # Daily (70500-70599)
├── achievements.txt      # Achievement system
└── config.txt            # Configurações globais
```

---

## 🎓 Projeto Final: Quest Hub System

### Parte 1: Hub Principal

```javascript
//═══════════════════════════════════════════════════════════
// QUEST HUB SYSTEM v1.0 - MAIN HUB
//═══════════════════════════════════════════════════════════
// Sistema completo de quests profissional
// Integra todos os conceitos do Módulo 7
//
// Autor: [Seu Nome]
// Data: 2025
// Módulo: 7 - Sistema de Quests
//═══════════════════════════════════════════════════════════

prontera,150,180,4	script	Quest Hub	4_M_SAGE_C	{
	// ═══════════════════════════════════════
	// CONFIGURAÇÃO
	// ═══════════════════════════════════════
	
	.hub_name$ = "Central de Quests";
	.version$ = "v1.0";
	
	// ═══════════════════════════════════════
	// HEADER
	// ═══════════════════════════════════════
	
	mes "[" + .hub_name$ + "]";
	mes "^0000FF━━━━━━━━━━━━━━━━━━━━^000000";
	mes "  " + .hub_name$ + " " + .version$;
	mes "^0000FF━━━━━━━━━━━━━━━━━━━━^000000";
	next;
	
	// ═══════════════════════════════════════
	// ESTATÍSTICAS DO PLAYER
	// ═══════════════════════════════════════
	
	mes "[Seu Progresso]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Quests completas: ^0000FF" + #total_quests_complete + "^000000";
	mes "Achievements: ^FFFF00" + #total_achievements + "^000000";
	mes "Títulos: ^00FF00" + #total_titles + "^000000";
	next;
	
	// ═══════════════════════════════════════
	// MENU PRINCIPAL
	// ═══════════════════════════════════════
	
	while (1) {
		mes "[Menu Principal]";
		mes "O que deseja fazer?";
		next;
		
		switch (select(
			"🗡️ Hunting Quests:📦 Collection Quests:⏱️ Timed Quests:👥 Party Quests:📖 Quest Chain:⏰ Daily Quests:🏆 Achievements:📊 Quest Board:❌ Sair"
		)) {
			case 1:
				callsub(L_HuntingQuests);
				break;
			case 2:
				callsub(L_CollectionQuests);
				break;
			case 3:
				callsub(L_TimedQuests);
				break;
			case 4:
				callsub(L_PartyQuests);
				break;
			case 5:
				callsub(L_QuestChain);
				break;
			case 6:
				callsub(L_DailyQuests);
				break;
			case 7:
				callsub(L_Achievements);
				break;
			case 8:
				callsub(L_QuestBoard);
				break;
			case 9:
				mes "[" + .hub_name$ + "]";
				mes "Até logo!";
				close;
		}
	}
	end;
	
	// ═══════════════════════════════════════
	// SUB-MENU: HUNTING QUESTS
	// ═══════════════════════════════════════
	
L_HuntingQuests:
	mes "[🗡️ Hunting Quests]";
	mes "Quests de caça!";
	mes " ";
	
	// Contar disponíveis
	.@available = 0;
	.@progress = 0;
	.@complete = 0;
	
	for (.@i = 70000; .@i <= 70005; .@i++) {
		.@s = checkquest(.@i);
		if (.@s == -1) .@available++;
		else if (.@s == 0 || .@s == 1) .@progress++;
		else if (.@s == 2) .@complete++;
	}
	
	mes "Disponíveis: ^00FF00" + .@available + "^000000";
	mes "Em progresso: ^FFFF00" + .@progress + "^000000";
	mes "Completas: ^808080" + .@complete + "^000000";
	next;
	
	// Listar quests
	.@menu$ = "";
	
	for (.@i = 70000; .@i <= 70005; .@i++) {
		.@s = checkquest(.@i);
		
		if (.@s == -1) {
			.@menu$ += "^00FF00[Disponível]^000000 ";
		} else if (.@s == 0 || .@s == 1) {
			.@menu$ += "^FFFF00[Progresso]^000000 ";
		} else {
			.@menu$ += "^808080[Completa]^000000 ";
		}
		
		.@menu$ += "Hunt #" + (.@i - 70000 + 1) + ":";
	}
	
	.@menu$ += "◀ Voltar";
	
	.@choice = select(.@menu$);
	
	if (.@choice == 7) {
		return;
	}
	
	.@quest_id = 70000 + .@choice - 1;
	callsub(L_HandleHuntQuest, .@quest_id);
	
	return;
	
	// ═══════════════════════════════════════
	// HANDLER: HUNTING QUEST
	// ═══════════════════════════════════════
	
L_HandleHuntQuest:
	.@quest_id = getarg(0);
	.@status = checkquest(.@quest_id);
	.@hunt = checkquest(.@quest_id, HUNTING);
	
	mes "[Hunting Quest #" + (.@quest_id - 70000 + 1) + "]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	// NÃO INICIADA
	if (.@status == -1) {
		mes "^FFFF00Objetivo:^000000 Mate monstros";
		mes " ";
		mes "^0000FFRecompensas:^000000";
		mes "• " + ((.@quest_id - 70000 + 1) * 10000) + " Base EXP";
		mes "• " + ((.@quest_id - 70000 + 1) * 5000) + " Job EXP";
		mes "• " + ((.@quest_id - 70000 + 1) * 10) + " Red Potions";
		next;
		
		if (select("Aceitar:Cancelar") == 2) {
			return;
		}
		
		setquest .@quest_id;
		
		mes "^00FF00Quest aceita!^000000";
		announce "━━ Quest aceita! ━━", bc_self | bc_blue;
		
		debugmes "[QUEST " + .@quest_id + "] Aceita por " + strcharinfo(0);
		
		next;
		return;
	}
	
	// EM PROGRESSO
	if (.@status == 0 || .@status == 1) {
		if (.@hunt != 2) {
			mes "Continue caçando!";
			mes "Veja progresso em Alt+U";
			next;
			return;
		}
		
		// COMPLETO
		mes "^00FF00OBJETIVO COMPLETO!^000000";
		next;
		
		.@exp_base = (.@quest_id - 70000 + 1) * 10000;
		.@exp_job = (.@quest_id - 70000 + 1) * 5000;
		.@item_amount = (.@quest_id - 70000 + 1) * 10;
		
		getexp .@exp_base, .@exp_job;
		getitem 512, .@item_amount;
		
		completequest .@quest_id;
		
		mes "^00FF00Recompensas recebidas!^000000";
		announce "━━ Quest completa! ━━", bc_self | bc_green;
		
		debugmes "[QUEST " + .@quest_id + "] Completa por " + strcharinfo(0);
		
		// Trigger achievement
		#total_quests_complete++;
		doevent "AchievementSystem::OnQuestComplete";
		
		next;
		return;
	}
	
	// COMPLETA
	if (.@status == 2) {
		mes "^808080Quest já completa!^000000";
		next;
		return;
	}
	
	return;
	
	// ═══════════════════════════════════════
	// OUTROS SUB-MENUS (PLACEHOLDER)
	// ═══════════════════════════════════════
	
L_CollectionQuests:
	mes "[📦 Collection Quests]";
	mes "Quests de coleta!";
	mes " ";
	mes "^FFFF00Em breve!^000000";
	next;
	return;
	
L_TimedQuests:
	mes "[⏱️ Timed Quests]";
	mes "Quests cronometradas!";
	mes " ";
	mes "^FFFF00Em breve!^000000";
	next;
	return;
	
L_PartyQuests:
	mes "[👥 Party Quests]";
	mes "Quests de party!";
	mes " ";
	mes "^FFFF00Em breve!^000000";
	next;
	return;
	
L_QuestChain:
	mes "[📖 Quest Chain]";
	mes "Cadeia de quests narrativa!";
	mes " ";
	mes "^FFFF00Em breve!^000000";
	next;
	return;
	
L_DailyQuests:
	mes "[⏰ Daily Quests]";
	mes "Quests diárias!";
	mes " ";
	mes "^FFFF00Em breve!^000000";
	next;
	return;
	
	// ═══════════════════════════════════════
	// ACHIEVEMENTS
	// ═══════════════════════════════════════
	
L_Achievements:
	mes "[🏆 Achievements]";
	mes "Suas conquistas!";
	mes " ";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	.@total = #total_quests_complete;
	
	// Achievement 1
	if (.@total >= 1) {
		mes "^00FF00✓ Primeiro Passo^000000";
	} else {
		mes "^808080○ Primeiro Passo^000000 (0/1)";
	}
	
	// Achievement 2
	if (.@total >= 10) {
		mes "^00FF00✓ Entusiasta^000000";
	} else {
		mes "^808080○ Entusiasta^000000 (" + .@total + "/10)";
	}
	
	// Achievement 3
	if (.@total >= 50) {
		mes "^0000FF✓ Mestre de Quests^000000";
	} else {
		mes "^808080○ Mestre de Quests^000000 (" + .@total + "/50)";
	}
	
	// Achievement 4
	if (.@total >= 100) {
		mes "^FF0000★★★ LENDA ★★★^000000";
	} else {
		mes "^808080○ Lenda^000000 (" + .@total + "/100)";
	}
	
	next;
	return;
	
	// ═══════════════════════════════════════
	// QUEST BOARD
	// ═══════════════════════════════════════
	
L_QuestBoard:
	mes "[📊 Quest Board]";
	mes "Visão geral de todas as quests!";
	mes " ";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	// Estatísticas gerais
	.@total_available = 0;
	.@total_progress = 0;
	.@total_complete = 0;
	
	// Contar todas (70000-70599)
	for (.@i = 70000; .@i <= 70599; .@i++) {
		.@s = checkquest(.@i);
		if (.@s == -1) .@total_available++;
		else if (.@s == 0 || .@s == 1) .@total_progress++;
		else if (.@s == 2) .@total_complete++;
	}
	
	mes "^00FF00Disponíveis: " + .@total_available + "^000000";
	mes "^FFFF00Em progresso: " + .@total_progress + "^000000";
	mes "^808080Completas: " + .@total_complete + "^000000";
	mes " ";
	mes "Total: " + (.@total_available + .@total_progress + .@total_complete);
	
	next;
	return;
}

// ═══════════════════════════════════════════════════════════
// ACHIEVEMENT SYSTEM
// ═══════════════════════════════════════════════════════════

-	script	AchievementSystem	-1,{
end;

OnQuestComplete:
	.@total = #total_quests_complete;
	
	// Check milestones
	switch (.@total) {
		case 1:
			if (#achievement_first == 0) {
				#achievement_first = 1;
				#total_achievements++;
				
				announce "🏅 CONQUISTA: Primeiro Passo!", bc_self | bc_blue;
				getexp 5000, 2500;
			}
			break;
			
		case 10:
			if (#achievement_enthusiast == 0) {
				#achievement_enthusiast = 1;
				#total_achievements++;
				
				announce "🏅 CONQUISTA: Entusiasta!", bc_self | bc_blue;
				getexp 20000, 10000;
			}
			break;
			
		case 50:
			if (#achievement_master == 0) {
				#achievement_master = 1;
				#title_quest_master = 1;
				#total_achievements++;
				#total_titles++;
				
				announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_green;
				announce "🏆 CONQUISTA ÉPICA!", bc_self | bc_green;
				announce "Mestre de Quests!", bc_self | bc_green;
				announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_green;
				
				getexp 100000, 50000;
				
				announce "━━ " + strcharinfo(0) + " é um Mestre! ━━", bc_all | bc_blue;
			}
			break;
			
		case 100:
			if (#achievement_legend == 0) {
				#achievement_legend = 1;
				#title_quest_legend = 1;
				#total_achievements++;
				#total_titles++;
				
				announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_red;
				announce "★★★ LENDÁRIO! ★★★", bc_all | bc_red;
				announce strcharinfo(0) + " - Lenda!", bc_all | bc_red;
				announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_red;
				
				getexp 1000000, 500000;
			}
			break;
	}
	
	end;
}
```

---

## 📋 Tarefas do Projeto

### Fase 1: Setup (30min)

- [ ] Criar estrutura de pastas
- [ ] Configurar IDs de quest (70000-70599)
- [ ] Definir recompensas base
- [ ] Criar hub principal

### Fase 2: Hunting Quests (30min)

- [ ] Criar 5 hunting quests
- [ ] Adicionar ao quest_db.yml
- [ ] Testar tracking
- [ ] Validar recompensas

### Fase 3: Collection Quests (30min)

- [ ] Criar 3 collection quests
- [ ] Validação de itens
- [ ] Consumo correto
- [ ] Feedback apropriado

### Fase 4: Daily Quests (30min)

- [ ] Sistema de cooldown
- [ ] 3 daily quests
- [ ] Reset diário
- [ ] Streak bonus

### Fase 5: Achievement System (30min)

- [ ] 10 achievements
- [ ] 3 títulos
- [ ] Tracking automático
- [ ] UI de visualização

### Fase 6: Polish & Testing (30min)

- [ ] Documentar código
- [ ] Testar todos os fluxos
- [ ] Verificar edge cases
- [ ] Checklist de qualidade

---

## 🎮 Desafios Extras

### Desafio 1: Party Quest System

**Objetivo:** Adicionar 3 party quests

**Requisitos:**
- Validação de party
- Progresso sincronizado
- Roles validation
- Warp system

### Desafio 2: Quest Chain Narrativa

**Objetivo:** Cadeia de 5 quests com história

**Requisitos:**
- Progressão linear
- Narrativa coesa
- Prerequisitos
- Boss final

### Desafio 3: Weekly Boss Quest

**Objetivo:** Quest semanal épica

**Requisitos:**
- Boss spawn
- Party recomendado
- Cooldown semanal
- Recompensas épicas

---

## 📚 Resumo Final do Módulo

### Você dominou:

✅ **setquest/completequest/erasequest**  
✅ **checkquest** (status, HUNTING, PLAYTIME)  
✅ **questinfo** e quest_db.yml  
✅ Múltiplos objetivos e tracking  
✅ Time limits e cooldowns  
✅ Sistema de recompensas  
✅ Prerequisites e chains  
✅ Party quests e sync  
✅ Repeatable quests  
✅ GUI profissional  
✅ Testing e debug  
✅ Optimization  
✅ Achievements e títulos  
✅ Best practices  

### Checklist Final

- [ ] Entendo TODOS os comandos?
- [ ] Posso criar qualquer tipo de quest?
- [ ] Sei integrar sistemas?
- [ ] Código profissional?
- [ ] Pronto para produção?

---

## 🎓 Certificado de Conclusão

**Parabéns!** Você completou o **Módulo 7 - Sistema de Quests**!

Você agora é capaz de:
- Criar sistemas complexos de quest
- Integrar múltiplos subsistemas
- Aplicar best practices profissionais
- Desenvolver features completas
- Trabalhar em projetos reais!

---

## 🔗 Próximos Passos

**Próximo Módulo:** [Módulo 8 - Sistema de Monstros](../modulo-08-monstros/aula-01-monster.md)

No próximo módulo você aprenderá:
- Spawn de monstros
- Boss systems
- Drop customizado
- MVP rewards
- Eventos de monstros

**Continue sua jornada!**

---

**[→ Próximo Módulo: Sistema de Monstros](../modulo-08-monstros/aula-01-monster.md)**

[← Aula Anterior: Best Practices](aula-21-best-practices.md) | [Voltar ao Módulo 7](README.md) | [📚 Índice Geral](../README.md)
