# Aula 16: Quest Notifications - Sistemas de Feedback Visual

## 🎯 Objetivo da Aula

Dominar sistemas de notificações e feedback visual para criar experiências de quest com comunicação clara e profissional ao player.

**Duração estimada:** 1h 30min  
**Nível:** Intermediário  
**Pré-requisito:** Aulas 01-15 completas

---

## 📖 Por Que Isso Importa?

Feedback visual é a **diferença** entre quest profissional e amadora!

**Sem feedback:**
- ⚠️ Player não sabe progresso
- ⚠️ Sem confirmação de ações
- ⚠️ Confusão constante
- ⚠️ Abandono de quest

**Com feedback profissional:**
- ✅ Clareza total
- ✅ Confirmação imediata
- ✅ Senso de progresso
- ✅ Motivação constante
- ✅ Experiência polida!

### Analogia do Mundo Real

```
SEM FEEDBACK:                COM FEEDBACK:
┌────────────────────┐      ┌──────────────────────────┐
│ [Silêncio]         │      │ "✓ 10/30 completos!"     │
│ ???                │  VS  │ "━━ Progresso: 33% ━━"   │
│ Funcionou?         │      │ "Continue assim!"        │
│                    │      │ → COMUNICAÇÃO CLARA!     │
└────────────────────┘      └──────────────────────────┘
```

**Feedback** = Comunicação e engajamento!

---

## 💡 Tipos de Notificações

```
COMANDOS DE NOTIFICAÇÃO:
════════════════════════

1. announce
   → Mensagem para múltiplos players
   → bc_all, bc_self, bc_map, bc_party
   → Cores: bc_blue, bc_red, bc_green, bc_yellow

2. dispbottom
   → Mensagem inferior da tela
   → Apenas para o player
   → Não interrompe gameplay

3. mes
   → Diálogo NPC tradicional
   → Interrompe gameplay
   → Para informações importantes

4. npctalk
   → NPC "fala" visível no mapa
   → Todos os players veem
   → Atmosfera e imersão

5. showscript
   → Texto flutuante sobre NPC
   → Visual e temporário
   → Efeitos especiais
```

### Hierarquia de Feedback

```
NÍVEIS DE IMPORTÂNCIA:
══════════════════════

CRÍTICO (announce bc_red):
   ↓
   → Quest falhou
   → Tempo esgotado
   → Erro fatal
   ↓
IMPORTANTE (announce bc_blue):
   ↓
   → Quest completa
   → Objetivo alcançado
   → Milestone
   ↓
INFORMATIVO (dispbottom):
   ↓
   → Progresso
   → Pequenas confirmações
   → Dicas
   ↓
DETALHADO (mes):
   ↓
   → Explicações
   → Narrativa
   → Escolhas
```

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Básico - Feedback Essencial

**Objetivo:** Quest com feedback mínimo mas completo.

```javascript
//═══════════════════════════════════════════════════════════
// QUEST COM FEEDBACK BÁSICO (ID: 61600)
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Feedback Quest	4_M_BARBER	{
	mes "[Quest com Feedback]";
	
	.@status = checkquest(61600);
	
	if (.@status == -1) {
		// ═══════════════════════════════════════
		// OFERECER QUEST
		// ═══════════════════════════════════════
		
		mes "Quest com feedback completo!";
		mes " ";
		mes "^FFFF00Objetivo:^000000";
		mes "• Matar 30 Porings";
		next;
		
		if (select("Aceitar:Recusar") == 2) {
			mes "Volte depois!";
			close;
		}
		
		setquest 61600;
		@feedback_kills = 0;
		
		// ─────────────────────────────────
		// FEEDBACK DE INÍCIO
		// ─────────────────────────────────
		
		mes "^00FF00Quest aceita!^000000";
		
		announce "━━ Quest iniciada! ━━", bc_self | bc_blue;
		dispbottom "Objetivo: Mate 30 Porings";
		dispbottom "Dica: Veja progresso em Alt+U";
		
		close;
	}
	
	// ═══════════════════════════════════════
	// EM PROGRESSO
	// ═══════════════════════════════════════
	
	if (.@status == 0 || .@status == 1) {
		mes "Quest em progresso!";
		mes " ";
		mes "Progresso: ^0000FF" + @feedback_kills + "/30^000000";
		mes " ";
		
		// Barra de progresso visual
		.@percent = @feedback_kills * 100 / 30;
		.@bars = .@percent / 10;
		
		mes "^00FF00[";
		
		for (.@i = 0; .@i < 10; .@i++) {
			if (.@i < .@bars) {
				mes "█";
			} else {
				mes "░";
			}
		}
		
		mes "]^000000 " + .@percent + "%";
		next;
		
		if (@feedback_kills < 30) {
			mes "Continue caçando!";
			close;
		}
		
		// ✓ COMPLETO!
		
		mes "^00FF00OBJETIVO COMPLETO!^000000";
		next;
		
		// Recompensas
		getexp 30000, 15000;
		getitem 512, 30;
		
		completequest 61600;
		@feedback_kills = 0;
		
		// ─────────────────────────────────
		// FEEDBACK DE CONCLUSÃO
		// ─────────────────────────────────
		
		mes "^00FF00Quest completa!^000000";
		mes "Recompensas recebidas!";
		
		announce "━━ Quest completa! ━━", bc_self | bc_green;
		dispbottom "+30,000 Base EXP";
		dispbottom "+15,000 Job EXP";
		dispbottom "+30 Red Potions";
		
		close;
	}
	
	// ═══════════════════════════════════════
	// COMPLETA
	// ═══════════════════════════════════════
	
	if (.@status == 2) {
		mes "Quest já completa!";
		mes "Obrigado pela ajuda!";
		close;
	}
}

// ═══════════════════════════════════════════════════════════
// SISTEMA DE FEEDBACK AUTOMÁTICO
// ═══════════════════════════════════════════════════════════

-	script	FeedbackQuestTracker	-1,{
end;

OnNPCKillEvent:
	if (checkquest(61600) != 1 && checkquest(61600) != 0) end;
	
	if (killedrid == 1002) {  // Poring
		if (@feedback_kills < 30) {
			@feedback_kills++;
			
			// ─────────────────────────────────
			// FEEDBACK PROGRESSIVO
			// ─────────────────────────────────
			
			// A cada 5 kills
			if (@feedback_kills % 5 == 0) {
				dispbottom "Porings: " + @feedback_kills + "/30";
			}
			
			// Milestones
			if (@feedback_kills == 10) {
				announce "━━ 1/3 completo! ━━", bc_self | bc_blue;
				
			} else if (@feedback_kills == 20) {
				announce "━━ 2/3 completo! ━━", bc_self | bc_blue;
				
			} else if (@feedback_kills >= 30) {
				announce "━━ OBJETIVO COMPLETO! Volte ao NPC! ━━", bc_self | bc_green;
			}
		}
	}
	
	end;
}
```

---

## 🔍 Análise Linha por Linha (Feedback System)

```javascript
announce "━━ Quest iniciada! ━━", bc_self | bc_blue;
dispbottom "Objetivo: Mate 30 Porings";
dispbottom "Dica: Veja progresso em Alt+U";
```
**→** **PADRÃO PROFISSIONAL:** Feedback em múltiplos níveis  
**→** announce = Destaque (topo da tela)  
**→** dispbottom = Info adicional (não intrusivo)  
**→** 2-3 mensagens para clareza

```javascript
if (@feedback_kills % 5 == 0) {
	dispbottom "Porings: " + @feedback_kills + "/30";
}
```
**→** **BOA PRÁTICA:** Feedback periódico (não a cada kill)  
**→** Módulo 5 (%) para evitar spam  
**→** Balance entre informação e ruído

```javascript
if (@feedback_kills == 10) {
	announce "━━ 1/3 completo! ━━", bc_self | bc_blue;
```
**→** **MILESTONES:** Feedback em marcos importantes  
**→** 33%, 50%, 66%, 100%  
**→** Cria senso de progresso e motivação

---

### Exemplo 2: Avançado - Sistema Completo de Notificações

**Objetivo:** Quest com todos os tipos de feedback.

```javascript
//═══════════════════════════════════════════════════════════
// QUEST COM FEEDBACK AVANÇADO (ID: 61601)
//═══════════════════════════════════════════════════════════

prontera,155,150,4	script	Advanced Feedback	4_F_SISTER	{
	mes "[Quest Avançada]";
	
	.@status = checkquest(61601);
	
	if (.@status == -1) {
		setquest 61601;
		@adv_kills = 0;
		@adv_start = gettimetick(2);
		
		// Feedback multi-canal
		mes "^00FF00Quest aceita!^000000";
		announce "━━ Quest Épica iniciada! ━━", bc_self | bc_blue;
		dispbottom "Objetivo: Mate 100 monstros em 30 minutos";
		dispbottom "Bônus por velocidade!";
		
		// NPC fala (visível para outros)
		npctalk "Mais um corajoso aceitou a quest!";
		
		close;
	}
	
	if (.@status == 0 || .@status == 1) {
		// Verificar tempo
		.@elapsed = gettimetick(2) - @adv_start;
		.@remaining = 1800 - .@elapsed;
		
		if (.@remaining < 0) {
			mes "^FF0000Tempo esgotado!^000000";
			
			announce "━━ QUEST FALHOU! ━━", bc_self | bc_red;
			dispbottom "Tempo limite excedido!";
			
			erasequest 61601;
			@adv_kills = 0;
			@adv_start = 0;
			
			close;
		}
		
		.@min = .@remaining / 60;
		.@sec = .@remaining % 60;
		
		mes "Progresso: ^0000FF" + @adv_kills + "/100^000000";
		mes "Tempo: ^FFFF00" + .@min + ":" + (.@sec < 10 ? "0" : "") + .@sec + "^000000";
		next;
		
		if (@adv_kills < 100) {
			mes "Continue!";
			close;
		}
		
		// ✓ COMPLETO!
		
		// Calcular rank
		if (.@elapsed < 600) {
			.@rank$ = "S";
			.@multiplier = 200;
			.@color$ = "^FF0000";
		} else if (.@elapsed < 900) {
			.@rank$ = "A";
			.@multiplier = 175;
			.@color$ = "^0000FF";
		} else if (.@elapsed < 1200) {
			.@rank$ = "B";
			.@multiplier = 150;
			.@color$ = "^00FF00";
		} else {
			.@rank$ = "C";
			.@multiplier = 125;
			.@color$ = "^FFFF00";
		}
		
		.@exp = 100000 * .@multiplier / 100;
		
		getexp .@exp, .@exp / 2;
		getitem 512, 50;
		
		completequest 61601;
		@adv_kills = 0;
		@adv_start = 0;
		
		// ─────────────────────────────────
		// FEEDBACK ÉPICO DE CONCLUSÃO
		// ─────────────────────────────────
		
		mes "╔════════════════════════════════╗";
		mes "║  " + .@color$ + "✓ RANK " + .@rank$ + "!^000000                     ║";
		mes "╠════════════════════════════════╣";
		mes "║  EXP: " + .@exp + "            ║";
		mes "╚════════════════════════════════╝";
		
		announce "━━ QUEST COMPLETA - RANK " + .@rank$ + "! ━━", bc_self | bc_green;
		announce "━━ " + strcharinfo(0) + " conseguiu rank " + .@rank$ + "! ━━", bc_map | bc_blue;
		
		dispbottom "+" + .@exp + " Base EXP recebido!";
		dispbottom "Rank " + .@rank$ + " conquistado!";
		
		npctalk "Parabéns " + strcharinfo(0) + " pelo rank " + .@rank$ + "!";
		
		close;
	}
}

// Tracker com feedback rico
-	script	AdvFeedbackTracker	-1,{
end;

OnNPCKillEvent:
	if (checkquest(61601) != 1 && checkquest(61601) != 0) end;
	
	if (@adv_kills < 100) {
		@adv_kills++;
		
		// Feedback periódico
		if (@adv_kills % 10 == 0) {
			dispbottom "━━ " + @adv_kills + "/100 ━━";
		}
		
		// Milestones
		if (@adv_kills == 25) {
			announce "━━ 25% completo! ━━", bc_self | bc_blue;
			
		} else if (@adv_kills == 50) {
			announce "━━ METADE COMPLETA! ━━", bc_self | bc_blue;
			
		} else if (@adv_kills == 75) {
			announce "━━ 75% completo! Quase lá! ━━", bc_self | bc_yellow;
			
		} else if (@adv_kills >= 100) {
			announce "━━ OBJETIVO COMPLETO! Volte ao NPC! ━━", bc_self | bc_green;
		}
	}
	
	end;
}
```

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Spam de Notificações

```javascript
// ✗ PROBLEMA:
OnNPCKillEvent:
	dispbottom "Kill: " + @kills;
	// A CADA kill! Muito spam!
```

```javascript
// ✓ CORRETO:
OnNPCKillEvent:
	@kills++;
	
	if (@kills % 5 == 0) {
		dispbottom "Kills: " + @kills;
	}
```

---

### Erro 2: Feedback Sem Contexto

```javascript
// ✗ PROBLEMA:
announce "Completo!", bc_self;
// O que está completo?
```

```javascript
// ✓ CORRETO:
announce "━━ Quest 'Caçador' completa! ━━", bc_self | bc_green;
// Contexto claro!
```

---

### Erro 3: Cores Inadequadas

```javascript
// ✗ PROBLEMA:
announce "QUEST FALHOU!", bc_self | bc_green;
// Verde para falha? Confuso!
```

```javascript
// ✓ CORRETO:
announce "QUEST FALHOU!", bc_self | bc_red;
// Vermelho = erro/falha
```

---

## 🎮 Exercícios Práticos

### Desafio 1: Básico - Quest com 3 Tipos de Feedback

**Objetivo:** Usar announce, dispbottom, mes

**Requisitos:**
- Feedback no início
- Feedback de progresso
- Feedback de conclusão

---

### Desafio 2: Intermediário - Sistema de Milestones

**Objetivo:** Feedback em 25%, 50%, 75%, 100%

**Requisitos:**
- 4 milestones
- Cores apropriadas
- Mensagens motivadoras

---

### Desafio 3: Avançado - Feedback Épico

**Objetivo:** Sistema completo com todos os canais

**Requisitos:**
- announce para eventos importantes
- dispbottom para progresso
- npctalk para atmosfera
- Barra de progresso visual
- Sistema de ranks

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **announce** - notificações destacadas  
✅ **dispbottom** - feedback não intrusivo  
✅ **npctalk** - atmosfera e imersão  
✅ Cores apropriadas (blue/green/red/yellow)  
✅ **Milestones** (25/50/75/100%)  
✅ Barra de progresso visual  
✅ Feedback periódico (evitar spam)  
✅ Hierarquia de importância  

### Checklist de Verificação

- [ ] Uso feedback apropriado?
- [ ] Evito spam de mensagens?
- [ ] Cores fazem sentido?
- [ ] Milestones implementados?
- [ ] Feedback contextualizado?

---

## 🔗 Próximos Passos

**Próxima Aula:** [Quest GUI - Interfaces Avançadas](aula-17-gui.md)

Na próxima aula você aprenderá:
- Menus complexos
- Quest boards visuais
- Sistemas de filtro
- UI profissional
- Navegação intuitiva

**Prepare-se para:** Criar interfaces profissionais!

---

**[→ Próxima Aula: Quest GUI](aula-17-gui.md)**

[← Aula Anterior: Quest Database](aula-15-quest-db.md) | [Voltar ao Módulo 7](README.md) | [📚 Índice Geral](../README.md)
