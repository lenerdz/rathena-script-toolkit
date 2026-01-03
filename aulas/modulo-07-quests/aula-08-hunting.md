# Aula 08: Hunting Quests Avançadas - Tracking de Mobs

## 🎯 Objetivo da Aula

Dominar quests de caça com tracking automático e manual, múltiplos mobs, contadores personalizados e sistemas progressivos de hunting.

**Duração estimada:** 2h  
**Nível:** Intermediário-Avançado  
**Pré-requisito:** Aulas 01-07 completas

---

## 📖 Por Que Isso Importa?

Hunting quests são o **tipo mais comum** de quest em MMOs! Mas podem ser chatas ou engajantes:

**Hunting simples:**
- ⚠️ "Mate 100 mobs"
- ⚠️ Repetitivo
- ⚠️ Sem variedade

**Hunting profissional:**
- ✅ Múltiplos mobs
- ✅ Tracking visual
- ✅ Bônus por velocidade
- ✅ Sistema progressivo
- ✅ Recompensas por kill!

### Analogia do Mundo Real

```
HUNTING BÁSICO:              HUNTING AVANÇADO:
┌────────────────────┐      ┌──────────────────────────┐
│ "Mate 50 mobs"     │      │ "Caça Variada"           │
│                    │  VS  │ • 10 Porings ✓           │
│ Contador: 23/50    │      │ • 15 Drops (progresso)   │
│                    │      │ • 5 Bosses               │
│ Chato...           │      │ → +EXP por cada kill!    │
└────────────────────┘      └──────────────────────────┘
```

**Hunting avançado** = Engajamento e variedade!

---

## 💡 Tipos de Hunting Tracking

```
MÉTODOS DE TRACKING:
════════════════════

1. AUTOMÁTICO (quest_db.yml + HUNTING flag)
   → Tracking pelo servidor
   → Aparece em Alt+U
   → Mais simples

2. MANUAL (OnNPCKillEvent + variáveis)
   → Controle total
   → Lógica personalizada
   → Mais flexível

3. HÍBRIDO
   → Automático para alguns
   → Manual para outros
   → Melhor dos dois mundos
```

### Fluxo de Hunting Quest

```
CICLO DE HUNTING:
═════════════════

setquest → [Quest Ativa]
    ↓
Player mata mobs
    ↓
┌─────────────────────────────┐
│ AUTOMÁTICO: quest_db        │
│ • Servidor conta            │
│ • checkquest(ID, HUNTING)   │
│                             │
│ MANUAL: OnNPCKillEvent      │
│ • Script conta              │
│ • @variable++               │
└─────────────────────────────┘
    ↓
Objetivo completo → completequest
```

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Básico - Hunting Automático (quest_db)

**Objetivo:** Hunting simples com tracking do servidor.

```javascript
//═══════════════════════════════════════════════════════════
// HUNTING QUEST AUTOMÁTICA (ID: 60800)
//═══════════════════════════════════════════════════════════
// quest_db.yml:
// - Id: 60800
//   Targets:
//     - Mob: PORING
//       Count: 20

prontera,150,150,4	script	Auto Hunter	4_M_BARBER	{
	mes "[Caçador Automático]";
	
	.@status = checkquest(60800);
	.@hunt = checkquest(60800, HUNTING);
	
	if (.@status == -1) {
		// ═══════════════════════════════════════
		// OFERECER QUEST
		// ═══════════════════════════════════════
		
		mes "Quest de caça simples!";
		mes " ";
		mes "^FFD700Objetivo:^000000";
		mes "• Matar 20 Porings";
		mes " ";
		mes "^00FF00Recompensa:^000000";
		mes "• 10,000 Base EXP";
		mes "• 5,000 Job EXP";
		mes "• 10 Apples";
		next;
		
		if (select("Aceitar:Recusar") == 2) {
			mes "Volte quando quiser!";
			close;
		}
		
		setquest 60800;
		
		mes "^00FF00Quest aceita!^000000";
		mes " ";
		mes "^808080Dica: Veja progresso em Alt+U^000000";
		close;
	}
	
	// ═══════════════════════════════════════
	// EM PROGRESSO
	// ═══════════════════════════════════════
	
	if (.@status == 0 || .@status == 1) {
		if (.@hunt == 2) {
			// ✓ CAÇA COMPLETA!
			
			mes "^00FF00Excelente trabalho!^000000";
			mes "Todos os Porings foram mortos!";
			next;
			
			// Recompensas
			getexp 10000, 5000;
			getitem 512, 10;
			
			completequest 60800;
			
			mes "^00FF00Quest completa!^000000";
			mes " ";
			mes "Recompensas recebidas!";
			
			announce "━━ Hunting Quest completa! ━━", bc_self | bc_green;
			
		} else {
			mes "Continue caçando Porings!";
			mes " ";
			mes "Verifique o progresso em:";
			mes "^0000FFAlt+U → Quest Log^000000";
		}
		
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
```

---

## 🔍 Análise Linha por Linha (Auto Tracking)

```javascript
.@hunt = checkquest(60800, HUNTING);

if (.@hunt == 2) {
```
**→** **HUNTING flag** = verifica kill count  
**→** Retorna 2 quando objetivo completo  
**→** Tracking automático pelo servidor

```javascript
// quest_db.yml:
// - Id: 60800
//   Targets:
//     - Mob: PORING
//       Count: 20
```
**→** **IMPORTANTE:** Quest deve estar no quest_db.yml  
**→** Define mob ID e quantidade  
**→** Servidor faz tracking automaticamente

---

### Exemplo 2: Intermediário - Hunting Manual com Múltiplos Mobs

**Objetivo:** Caça de múltiplos tipos com contador manual.

```javascript
//═══════════════════════════════════════════════════════════
// HUNTING QUEST MANUAL (ID: 60801)
//═══════════════════════════════════════════════════════════

prontera,155,150,4	script	Manual Hunter	4_F_SISTER	{
	mes "[Caçadora Manual]";
	
	.@status = checkquest(60801);
	
	if (.@status == -1) {
		// ═══════════════════════════════════════
		// OFERECER QUEST
		// ═══════════════════════════════════════
		
		mes "Quest de caça múltipla!";
		mes " ";
		mes "^FFD700Objetivos:^000000";
		mes "• 20 Porings";
		mes "• 15 Drops";
		mes "• 10 Poppings";
		mes "• 5 Marines";
		mes " ";
		mes "^00FF00Recompensa:^000000";
		mes "• 50,000 Base EXP";
		mes "• 25,000 Job EXP";
		mes "• 50 Apples";
		next;
		
		if (select("Aceitar:Recusar") == 2) {
			mes "Volte depois!";
			close;
		}
		
		setquest 60801;
		
		// Inicializar contadores
		@hunt_poring = 0;
		@hunt_drops = 0;
		@hunt_popping = 0;
		@hunt_marine = 0;
		
		mes "^00FF00Quest aceita!^000000";
		mes "Boa caçada!";
		close;
	}
	
	// ═══════════════════════════════════════
	// EM PROGRESSO
	// ═══════════════════════════════════════
	
	if (.@status == 0 || .@status == 1) {
		mes "^FFD700Progresso da Caça:^000000";
		mes "━━━━━━━━━━━━━━━━━━━━";
		mes " ";
		
		// ─────────────────────────────────
		// PORING
		// ─────────────────────────────────
		
		if (@hunt_poring >= 20) {
			mes "^00FF00✓ Porings: 20/20^000000";
			.@obj1 = 1;
		} else {
			mes "^FFFF00○ Porings: " + @hunt_poring + "/20^000000";
		}
		
		// ─────────────────────────────────
		// DROPS
		// ─────────────────────────────────
		
		if (@hunt_drops >= 15) {
			mes "^00FF00✓ Drops: 15/15^000000";
			.@obj2 = 1;
		} else {
			mes "^FFFF00○ Drops: " + @hunt_drops + "/15^000000";
		}
		
		// ─────────────────────────────────
		// POPPING
		// ─────────────────────────────────
		
		if (@hunt_popping >= 10) {
			mes "^00FF00✓ Poppings: 10/10^000000";
			.@obj3 = 1;
		} else {
			mes "^FFFF00○ Poppings: " + @hunt_popping + "/10^000000";
		}
		
		// ─────────────────────────────────
		// MARINE
		// ─────────────────────────────────
		
		if (@hunt_marine >= 5) {
			mes "^00FF00✓ Marines: 5/5^000000";
			.@obj4 = 1;
		} else {
			mes "^FFFF00○ Marines: " + @hunt_marine + "/5^000000";
		}
		
		.@total = .@obj1 + .@obj2 + .@obj3 + .@obj4;
		
		mes " ";
		mes "^0000FFTotal: " + .@total + "/4 objetivos^000000";
		mes "━━━━━━━━━━━━━━━━━━━━";
		next;
		
		// ─────────────────────────────────
		// VERIFICAR COMPLETUDE
		// ─────────────────────────────────
		
		if (.@total < 4) {
			mes "Continue caçando!";
			close;
		}
		
		// ✓ TODOS COMPLETOS!
		
		mes "^00FF00TODOS OS MOBS MORTOS!^000000";
		mes " ";
		mes "Entregar quest?";
		next;
		
		if (select("Sim:Não") == 2) {
			mes "Continue caçando!";
			close;
		}
		
		// Recompensas épicas
		getexp 50000, 25000;
		getitem 512, 50;
		Zeny += 30000;
		
		completequest 60801;
		
		// Limpar contadores
		@hunt_poring = 0;
		@hunt_drops = 0;
		@hunt_popping = 0;
		@hunt_marine = 0;
		
		mes "^00FF00QUEST COMPLETA!^000000";
		mes "Recompensas épicas recebidas!";
		
		announce "━━ Hunting Quest completa! ━━", bc_self | bc_green;
		
		close;
	}
	
	// ═══════════════════════════════════════
	// COMPLETA
	// ═══════════════════════════════════════
	
	if (.@status == 2) {
		mes "Quest já completa!";
		close;
	}
}

// ═══════════════════════════════════════════════════════════
// TRACKER MANUAL
// ═══════════════════════════════════════════════════════════

-	script	ManualHuntTracker	-1,{
end;

OnNPCKillEvent:
	if (checkquest(60801) != 1 && checkquest(60801) != 0) end;
	
	.@name$ = "";
	
	switch (killedrid) {
		case 1002:  // Poring
			if (@hunt_poring < 20) {
				@hunt_poring++;
				.@name$ = "Porings";
				.@current = @hunt_poring;
				.@max = 20;
			}
			break;
			
		case 1113:  // Drop
			if (@hunt_drops < 15) {
				@hunt_drops++;
				.@name$ = "Drops";
				.@current = @hunt_drops;
				.@max = 15;
			}
			break;
			
		case 1031:  // Popping
			if (@hunt_popping < 10) {
				@hunt_popping++;
				.@name$ = "Poppings";
				.@current = @hunt_popping;
				.@max = 10;
			}
			break;
			
		case 1242:  // Marine
			if (@hunt_marine < 5) {
				@hunt_marine++;
				.@name$ = "Marines";
				.@current = @hunt_marine;
				.@max = 5;
			}
			break;
	}
	
	// ─────────────────────────────────
	// FEEDBACK VISUAL
	// ─────────────────────────────────
	
	if (.@name$ != "") {
		dispbottom .@name$ + ": " + .@current + "/" + .@max;
		
		if (.@current >= .@max) {
			announce "━━ " + .@name$ + " completo! ━━", bc_self | bc_blue;
		}
	}
	
	// ─────────────────────────────────
	// VERIFICAR SE TODOS COMPLETOS
	// ─────────────────────────────────
	
	if (@hunt_poring >= 20 && @hunt_drops >= 15 && 
	    @hunt_popping >= 10 && @hunt_marine >= 5) {
		announce "━━ TODOS OS OBJETIVOS COMPLETOS! Volte ao NPC! ━━", bc_self | bc_green;
	}
	
	end;
}
```

---

## 🔍 Análise Linha por Linha (Manual Tracking)

```javascript
OnNPCKillEvent:
	if (checkquest(60801) != 1 && checkquest(60801) != 0) end;
```
**→** **CRÍTICO:** Label executado ao matar qualquer mob  
**→** Verificar se quest está ativa primeiro  
**→** Se não ativa, end imediatamente

```javascript
switch (killedrid) {
	case 1002:  // Poring
		if (@hunt_poring < 20) {
			@hunt_poring++;
```
**→** `killedrid` = ID do mob morto  
**→** Switch para identificar qual mob foi  
**→** Incrementar contador apropriado

```javascript
dispbottom .@name$ + ": " + .@current + "/" + .@max;
```
**→** **FEEDBACK VISUAL:** mostrar progresso ao player  
**→** Aparece na parte inferior da tela  
**→** Essencial para boa UX!

---

### Exemplo 3: Avançado - Sistema Progressivo com Recompensas por Kill

**Objetivo:** Hunting com níveis progressivos e bônus instantâneo.

```javascript
//═══════════════════════════════════════════════════════════
// PROGRESSIVE HUNTING SYSTEM (ID: 60802+)
//═══════════════════════════════════════════════════════════

prontera,160,150,4	script	Progressive Hunter	4_M_SAGE_C	{
	mes "[Caçador Progressivo]";
	
	// Verificar nível de progresso
	if (#hunt_level < 1) #hunt_level = 1;
	
	.@level = #hunt_level;
	.@quest_id = 60802 + .@level - 1;
	
	mes "^0000FFNível: " + .@level + "^000000";
	mes " ";
	
	.@status = checkquest(.@quest_id);
	
	if (.@status == -1) {
		// ═══════════════════════════════════════
		// OFERECER QUEST DO NÍVEL
		// ═══════════════════════════════════════
		
		switch (.@level) {
			case 1:
				mes "Nível 1: Mate 10 Porings";
				.@exp = 5000;
				.@goal = 10;
				break;
			case 2:
				mes "Nível 2: Mate 25 Drops";
				.@exp = 15000;
				.@goal = 25;
				break;
			case 3:
				mes "Nível 3: Mate 50 Poppings";
				.@exp = 35000;
				.@goal = 50;
				break;
			case 4:
				mes "Nível 4: Mate 100 Marines";
				.@exp = 75000;
				.@goal = 100;
				break;
			case 5:
				mes "Nível 5: Mate 200 Ghostrings";
				.@exp = 150000;
				.@goal = 200;
				break;
			default:
				mes "^FF0000Máximo nível atingido!^000000";
				mes "Parabéns, Caçador Mestre!";
				close;
		}
		
		mes " ";
		mes "^00FF00Recompensa:^000000";
		mes "• " + .@exp + " Base EXP";
		mes "• " + (.@goal * 10) + " Apples";
		mes "• ^0000FF+100 EXP por kill^000000";
		next;
		
		if (select("Aceitar:Não") == 2) {
			mes "Volte depois!";
			close;
		}
		
		setquest .@quest_id;
		
		mes "^00FF00Quest aceita!^000000";
		mes " ";
		mes "^0000FF+100 EXP por cada mob morto!^000000";
		close;
	}
	
	// ═══════════════════════════════════════
	// EM PROGRESSO
	// ═══════════════════════════════════════
	
	if (.@status == 0 || .@status == 1) {
		mes "Quest em progresso!";
		next;
		
		.@hunt = checkquest(.@quest_id, HUNTING);
		
		if (.@hunt != 2) {
			mes "Continue caçando!";
			mes "Veja progresso em Alt+U";
			mes " ";
			mes "^0000FF+100 EXP por kill^000000";
			close;
		}
		
		// ✓ NÍVEL COMPLETO!
		
		mes "^00FF00Nível " + .@level + " completo!^000000";
		next;
		
		// Recompensas
		switch (.@level) {
			case 1: getexp 5000, 2500; getitem 512, 10; break;
			case 2: getexp 15000, 7500; getitem 512, 25; break;
			case 3: getexp 35000, 17500; getitem 512, 50; break;
			case 4: getexp 75000, 37500; getitem 512, 100; break;
			case 5: getexp 150000, 75000; getitem 512, 200; break;
		}
		
		completequest .@quest_id;
		
		// Avançar nível
		#hunt_level++;
		
		if (#hunt_level <= 5) {
			mes "^0000FFNível " + #hunt_level + " desbloqueado!^000000";
		} else {
			mes "^FF0000NÍVEL MÁXIMO ATINGIDO!^000000";
			mes " ";
			mes "Você é um Caçador Mestre!";
		}
		
		close;
	}
	
	// ═══════════════════════════════════════
	// COMPLETA
	// ═══════════════════════════════════════
	
	if (.@status == 2) {
		mes "Nível " + .@level + " completo!";
		mes " ";
		mes "Fale comigo para desbloquear";
		mes "o próximo nível!";
		close;
	}
}

// ═══════════════════════════════════════════════════════════
// RECOMPENSA INSTANTÂNEA POR KILL
// ═══════════════════════════════════════════════════════════

-	script	InstantRewardTracker	-1,{
end;

OnNPCKillEvent:
	// Verificar se alguma quest progressive está ativa
	for (.@i = 1; .@i <= 5; .@i++) {
		.@quest_id = 60802 + .@i - 1;
		.@status = checkquest(.@quest_id);
		
		if (.@status == 1 || .@status == 0) {
			// ─────────────────────────────────
			// RECOMPENSA INSTANTÂNEA!
			// ─────────────────────────────────
			
			getexp 100, 0;
			
			dispbottom "+100 EXP! Continue caçando!";
			
			break;
		}
	}
	
	end;
}
```

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Esquecer quest_db.yml

```javascript
// ✗ PROBLEMA:
setquest 60800;
.@hunt = checkquest(60800, HUNTING);
// Retorna 0 se não está no quest_db!
```

```javascript
// ✓ CORRETO:
// 1. Adicionar ao quest_db.yml:
// - Id: 60800
//   Targets:
//     - Mob: PORING
//       Count: 20
// 2. Então usar no script
```

---

### Erro 2: Não Mostrar Progresso

```javascript
// ✗ PROBLEMA:
OnNPCKillEvent:
	@kills++;
	// Player não vê nada!
```

```javascript
// ✓ CORRETO:
OnNPCKillEvent:
	@kills++;
	dispbottom "Mortes: " + @kills + "/" + .@max;
```

---

### Erro 3: Não Limpar Contadores

```javascript
// ✗ PROBLEMA:
completequest 60801;
// @hunt_poring ainda tem valor!
// Na próxima vez, começa com valor antigo
```

```javascript
// ✓ CORRETO:
completequest 60801;
@hunt_poring = 0;
@hunt_drops = 0;
// etc...
```

---

## 🎮 Exercícios Práticos

### Desafio 1: Básico - Hunting Simples

**Objetivo:** Quest automática básica

**Requisitos:**
- 1 tipo de mob
- Usar quest_db.yml
- Tracking automático

---

### Desafio 2: Intermediário - Hunting de 5 Mobs

**Objetivo:** Quest manual multi-mob

**Requisitos:**
- 5 tipos diferentes
- Contadores manuais
- Feedback visual

---

### Desafio 3: Avançado - Sistema de Hunting Ranks

**Objetivo:** 10 níveis progressivos

**Requisitos:**
- 10 quests sequenciais
- Dificuldade crescente
- Recompensas por kill
- Título no nível máximo

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **Hunting automático** com quest_db.yml  
✅ **Hunting manual** com OnNPCKillEvent  
✅ **checkquest + HUNTING** flag  
✅ Múltiplos mobs em uma quest  
✅ **Feedback visual** com dispbottom  
✅ Sistema **progressivo** de níveis  
✅ **Recompensas instantâneas** por kill  
✅ Tracking preciso com variáveis  

### Checklist de Verificação

- [ ] Sei configurar quest_db.yml?
- [ ] Entendo OnNPCKillEvent?
- [ ] Posso fazer tracking manual?
- [ ] Sei dar feedback visual?
- [ ] Lembro de limpar contadores?

---

## 🔗 Próximos Passos

**Próxima Aula:** [Time Limit Quests - Temporizadores e Cooldowns](aula-09-time-limit.md)

Na próxima aula você aprenderá:
- Quests com limite de tempo
- Daily/Weekly quests com cooldown
- checkquest + PLAYTIME
- Countdown visual
- Reset automático

**Prepare-se para:** Dominar mecânicas temporais!

---

**[→ Próxima Aula: Time Limit Quests](aula-09-time-limit.md)**

[← Aula Anterior: Quest Objectives](aula-07-objectives.md) | [Voltar ao Módulo 7](README.md) | [📚 Índice Geral](../README.md)
