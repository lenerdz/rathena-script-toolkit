# Aula 03: Quest Log - Sistema Oficial do Cliente

## 🎯 Objetivo da Aula

Dominar o sistema oficial de Quest Log do rAthena: setquest, completequest, erasequest e checkquest para integração perfeita com o cliente.

**Duração estimada:** 2h  
**Nível:** Intermediário  
**Pré-requisito:** Aula 02 (Variáveis de Quest) completa

---

## 📖 Por Que Isso Importa?

O Quest Log oficial é a **interface visual** entre servidor e jogador! Transforma dados em experiência:

**Sem Quest Log:**
- ❌ Player não vê progresso
- ❌ Tem que perguntar NPCs
- ❌ Não sabe o que fazer
- ❌ Experiência confusa

**Com Quest Log:**
- ✅ Progresso visual (Alt+U)
- ✅ Objetivos claros
- ✅ Tracking automático
- ✅ Experiência profissional!
- ✅ Igual MMOs AAA

### Analogia do Mundo Real

```
SEM QUEST LOG:               COM QUEST LOG:
┌────────────────────┐      ┌──────────────────────────┐
│ To-do mental       │      │ App de tarefas           │
│ • Esqueço tudo     │  VS  │ • Tudo listado           │
│ • Sem tracking     │      │ • Progresso visual       │
│ • Confusão         │      │ • Notificações           │
└────────────────────┘      │ • Organização perfeita   │
                            └──────────────────────────┘
```

**Quest Log** = TODO list visual no jogo!

---

## 💡 Comandos do Quest Log

### Fluxo Completo

```
CICLO DE VIDA DE UMA QUEST:
═══════════════════════════

[NÃO INICIADA] (checkquest = -1)
       ↓
   setquest
       ↓
[ATIVA] (checkquest = 1)
       ↓ (player completa objetivos)
   completequest
       ↓
[COMPLETA] (checkquest = 2)
       ↓ (opcional)
   erasequest
       ↓
[REMOVIDA] (checkquest = -1)
```

### Comandos Principais

```javascript
// 1. ADICIONAR QUEST
setquest <quest_id>;
// Adiciona quest ao log (Alt+U)

// 2. COMPLETAR QUEST
completequest <quest_id>;
// Marca como completa (some do log ativo)

// 3. REMOVER QUEST
erasequest <quest_id>;
// Remove totalmente (volta a -1)

// 4. VERIFICAR STATUS
.@status = checkquest(<quest_id>);
// Retorna: -1, 0, 1 ou 2
```

---

## 📝 quest_db.yml - Configuração

Quests devem estar definidas em `db/quest_db.yml`:

```yaml
# Exemplo de quest no database
- Id: 60000
  Title: Poring Hunter
  TimeLimit: 3600  # 1 hora (opcional)
  Targets:
    - Mob: PORING
      Count: 10
  Drops:
    - Item: Jellopy
      Count: 20
      Rate: 100
```

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Básico - Quest de Hunting Simples

**Objetivo:** Quest de caça com tracking automático.

```javascript
//═══════════════════════════════════════════════════════════
// QUEST: PORING HUNTER (ID: 60000)
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Hunter Master	4_M_BARBER	{
	mes "[Mestre Caçador]";
	
	// ═══════════════════════════════════════
	// VERIFICAR STATUS NO QUEST LOG
	// ═══════════════════════════════════════
	
	.@quest_status = checkquest(60000);
	
	switch (.@quest_status) {
	case -1:  // Não existe no log
	case 0:   // Existe mas sem objetivos
		callsub(L_OfferQuest);
		break;
		
	case 1:   // Ativa (objetivos incompletos)
		callsub(L_CheckProgress);
		break;
		
	case 2:   // Completa
		callsub(L_AlreadyComplete);
		break;
	}
	
	close;

// ═══════════════════════════════════════
// SUB: OFERECER QUEST
// ═══════════════════════════════════════

L_OfferQuest:
	mes "Preciso de um caçador!";
	next;
	
	mes "[Mestre Caçador]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes "^00FF00QUEST: Poring Hunter^000000";
	mes " ";
	mes "^FFD700Objetivo:^000000";
	mes "• Matar 10 Porings";
	mes " ";
	mes "^00FF00Recompensa:^000000";
	mes "• 5,000 Base EXP";
	mes "• 2,500 Job EXP";
	mes "━━━━━━━━━━━━━━━━━━━━";
	next;
	
	mes "[Mestre Caçador]";
	mes "Aceita a missão?";
	
	if (select("Aceitar:Recusar") == 2) {
		mes "Volte quando quiser!";
		return;
	}
	
	// ─────────────────────────────────
	// ADICIONAR AO QUEST LOG
	// ─────────────────────────────────
	
	setquest 60000;
	
	mes "^00FF00Quest aceita!^000000";
	mes " ";
	mes "Abra seu ^0000FFQuest Log^000000 (Alt+U)";
	mes "para ver o progresso!";
	mes " ";
	mes "O contador será atualizado";
	mes "automaticamente!";
	
	return;

// ═══════════════════════════════════════
// SUB: VERIFICAR PROGRESSO
// ═══════════════════════════════════════

L_CheckProgress:
	mes "Como está a caçada?";
	next;
	
	// ─────────────────────────────────
	// VERIFICAR KILL COUNT
	// ─────────────────────────────────
	
	.@hunt_status = checkquest(60000, HUNTING);
	
	if (.@hunt_status == 2) {
		// ✓ OBJETIVO COMPLETO!
		
		mes "[Mestre Caçador]";
		mes "^00FF00Excelente trabalho!^000000";
		mes "Você matou todos os Porings!";
		next;
		
		// ─────────────────────────────────
		// DAR RECOMPENSA
		// ─────────────────────────────────
		
		getexp 5000, 2500;
		
		// ─────────────────────────────────
		// COMPLETAR QUEST
		// ─────────────────────────────────
		
		completequest 60000;
		
		mes "[Mestre Caçador]";
		mes "^00FF00Quest Completa!^000000";
		mes " ";
		mes "Recompensas recebidas!";
		mes "Obrigado pela ajuda!";
		
		announce "━━ Quest completa: Poring Hunter ━━", bc_self | bc_green;
		
	} else {
		// Ainda não completou
		
		mes "[Mestre Caçador]";
		mes "Continue caçando!";
		mes " ";
		mes "Veja seu progresso em:";
		mes "^0000FFAlt+U → Quest Log^000000";
	}
	
	return;

// ═══════════════════════════════════════
// SUB: JÁ COMPLETA
// ═══════════════════════════════════════

L_AlreadyComplete:
	mes "Obrigado pela ajuda";
	mes "com os Porings!";
	return;
}
```

---

### Exemplo 2: Intermediário - Daily Quest com Cooldown

**Objetivo:** Quest diária que reseta todo dia.

```javascript
//═══════════════════════════════════════════════════════════
// DAILY QUEST (ID: 60001)
//═══════════════════════════════════════════════════════════

prontera,155,150,4	script	Daily Master	4_F_SISTER	{
	mes "[Mestre Daily]";
	
	// ═══════════════════════════════════════
	// VERIFICAR STATUS
	// ═══════════════════════════════════════
	
	.@status = checkquest(60001);
	.@time_status = checkquest(60001, PLAYTIME);
	
	// ═══════════════════════════════════════
	// PRIMEIRA VEZ
	// ═══════════════════════════════════════
	
	if (.@status == -1) {
		mes "Quest diária disponível!";
		mes " ";
		mes "^FFD700Objetivo:^000000";
		mes "• Matar 30 Porings";
		mes " ";
		mes "^00FF00Recompensa:^000000";
		mes "• 3,000 EXP";
		mes "• 10 Apples";
		mes " ";
		mes "^0000FFReset: Diário^000000";
		next;
		
		if (select("Aceitar:Não") == 2) {
			mes "Volte amanhã!";
			close;
		}
		
		setquest 60001;
		
		mes "^00FF00Daily quest aceita!^000000";
		close;
	}
	
	// ═══════════════════════════════════════
	// EM COOLDOWN (já fez hoje)
	// ═══════════════════════════════════════
	
	if (.@time_status == 2) {
		mes "^FF0000Daily já completa hoje!^000000";
		mes " ";
		mes "Volte amanhã para fazer";
		mes "novamente!";
		close;
	}
	
	// ═══════════════════════════════════════
	// EM PROGRESSO
	// ═══════════════════════════════════════
	
	if (.@status == 0 || .@status == 1) {
		mes "Como está a caçada diária?";
		next;
		
		.@hunt = checkquest(60001, HUNTING);
		
		if (.@hunt == 2) {
			// COMPLETO!
			
			mes "^00FF00Perfeito!^000000";
			mes "Daily completa!";
			next;
			
			// Recompensa
			getexp 3000, 1500;
			getitem 512, 10;
			
			// ─────────────────────────────────
			// RESET PARA COOLDOWN DIÁRIO
			// ─────────────────────────────────
			
			erasequest 60001;   // Remove atual
			setquest 60001;     // Adiciona com cooldown
			
			mes "^00FF00Recompensas recebidas!^000000";
			mes " ";
			mes "Volte ^0000FFamanhã^000000 para";
			mes "fazer novamente!";
			
			announce "━━ Daily Quest completa! ━━", bc_self | bc_green;
			
		} else {
			mes "Continue caçando!";
			mes " ";
			mes "Progresso: Veja em Alt+U";
		}
		
		close;
	}
	
	// ═══════════════════════════════════════
	// COMPLETA
	// ═══════════════════════════════════════
	
	if (.@status == 2) {
		mes "Daily já completa!";
		mes "Volte amanhã!";
		close;
	}
}
```

---

## 🔍 Análise Linha por Linha (Daily Reset)

```javascript
.@status = checkquest(60001);
.@time_status = checkquest(60001, PLAYTIME);
```
**→** Verifica status geral E status de tempo  
**→** Dois checks necessários para daily!

```javascript
if (.@time_status == 2) {
```
**→** **CRÍTICO:** Cooldown ativo (já fez hoje)  
**→** PLAYTIME retorna 2 quando cooldown

```javascript
erasequest 60001;
setquest 60001;
```
**→** **PADRÃO DAILY:** Erase + Set  
**→** Remove atual e adiciona com cooldown  
**→** Cooldown definido no `quest_db.yml` (TimeLimit)

---

## 🎯 Flags de checkquest

### HUNTING - Verificar Kill Count

```javascript
.@hunt = checkquest(60000, HUNTING);

// Retorna:
// -1 = Quest não existe
//  0 = Quest sem objetivo de caça
//  1 = Caça incompleta
//  2 = Caça completa
```

### PLAYTIME - Verificar Tempo

```javascript
.@time = checkquest(60000, PLAYTIME);

// Retorna:
// -1 = Quest não existe
//  0 = Tempo não passou (ainda válida)
//  1 = Tempo passou (expirou)
//  2 = Cooldown ativo (daily já feita)
```

---

## 🎓 Exemplo Avançado: Quest Complexa Multi-Objetivo

```javascript
//═══════════════════════════════════════════════════════════
// QUEST COMPLEXA (ID: 60002)
//═══════════════════════════════════════════════════════════

prontera,160,150,4	script	Complex Quest	4_M_SAGE_C	{
	mes "[Quest Complexa]";
	
	// ═══════════════════════════════════════
	// VERIFICAÇÕES MÚLTIPLAS
	// ═══════════════════════════════════════
	
	.@status = checkquest(60002);
	.@hunt = checkquest(60002, HUNTING);
	.@time = checkquest(60002, PLAYTIME);
	
	if (.@status == -1) {
		// ─────────────────────────────────
		// OFERECER QUEST
		// ─────────────────────────────────
		
		mes "Quest épica com múltiplos objetivos!";
		next;
		
		mes "[Quest Complexa]";
		mes "━━━━━━━━━━━━━━━━━━━━";
		mes "^00FF00OBJETIVOS:^000000";
		mes " ";
		mes "1. Matar 50 Porings";
		mes "2. Coletar 20 Jellopy";
		mes "3. Ter level 30+";
		mes " ";
		mes "^FFFF00LIMITE: 2 horas^000000";
		mes " ";
		mes "^00FF00RECOMPENSA:^000000";
		mes "• 50,000 Base EXP";
		mes "• 25,000 Job EXP";
		mes "• 20 Apples + 10 Bananas";
		mes "• 10,000 Zeny";
		mes "━━━━━━━━━━━━━━━━━━━━";
		next;
		
		// Validar requisitos
		if (BaseLevel < 30) {
			mes "^FF0000Requisito não atendido!^000000";
			mes " ";
			mes "Level mínimo: 30";
			mes "Seu level: " + BaseLevel;
			close;
		}
		
		mes "[Quest Complexa]";
		mes "Aceitar a missão?";
		
		if (select("Aceitar:Recusar") == 2) {
			mes "Volte quando estiver pronto!";
			close;
		}
		
		setquest 60002;
		
		mes "^00FF00Quest aceita!^000000";
		mes " ";
		mes "Limite de tempo: 2 horas";
		mes "Veja progresso em Alt+U";
		close;
	}
	
	// ═══════════════════════════════════════
	// EM PROGRESSO
	// ═══════════════════════════════════════
	
	if (.@status == 0 || .@status == 1) {
		// ─────────────────────────────────
		// VERIFICAR TEMPO
		// ─────────────────────────────────
		
		if (.@time == 1) {
			mes "^FF0000⏰ TEMPO ESGOTADO!^000000";
			mes " ";
			mes "A quest falhou!";
			mes "Você pode tentar novamente.";
			
			erasequest 60002;
			
			announce "━━ Quest falhou: Tempo esgotado ━━", bc_self | bc_red;
			
			close;
		}
		
		mes "Quest em progresso!";
		next;
		
		// ─────────────────────────────────
		// MOSTRAR PROGRESSO
		// ─────────────────────────────────
		
		mes "[Progresso]";
		mes "━━━━━━━━━━━━━━━━━━━━";
		mes " ";
		
		// 1. Caça (tracking automático)
		if (.@hunt == 2) {
			mes "^00FF00✓ Porings mortos (50/50)^000000";
		} else {
			mes "^FFFF00○ Porings (veja Alt+U)^000000";
		}
		
		// 2. Itens (manual)
		.@jellopy = countitem(909);
		
		if (.@jellopy >= 20) {
			mes "^00FF00✓ Jellopy coletados (20/20)^000000";
		} else {
			mes "^FFFF00○ Jellopy (" + .@jellopy + "/20)^000000";
		}
		
		mes "━━━━━━━━━━━━━━━━━━━━";
		next;
		
		// ─────────────────────────────────
		// VERIFICAR COMPLETUDE
		// ─────────────────────────────────
		
		if (.@hunt != 2) {
			mes "Continue matando Porings!";
			mes "Progresso em Alt+U";
			close;
		}
		
		if (.@jellopy < 20) {
			mes "Preciso de mais Jellopy!";
			mes "Você tem: " + .@jellopy;
			close;
		}
		
		// ─────────────────────────────────
		// TODOS OS OBJETIVOS COMPLETOS!
		// ─────────────────────────────────
		
		mes "^00FF00TODOS OS OBJETIVOS COMPLETOS!^000000";
		mes " ";
		mes "Entregar quest?";
		next;
		
		if (select("Sim, entregar:Não, ainda não") == 2) {
			mes "Volte quando quiser entregar!";
			close;
		}
		
		// ─────────────────────────────────
		// RECOMPENSAR
		// ─────────────────────────────────
		
		delitem 909, 20;
		
		getexp 50000, 25000;
		getitem 512, 20;  // 20 Apples
		getitem 513, 10;  // 10 Bananas
		Zeny += 10000;
		
		completequest 60002;
		
		mes "╔════════════════════════════════╗";
		mes "║  ✓ QUEST COMPLETA!             ║";
		mes "╠════════════════════════════════╣";
		mes "║  Base EXP: +50,000             ║";
		mes "║  Job EXP: +25,000              ║";
		mes "║  Itens: +30                    ║";
		mes "║  Zeny: +10,000                 ║";
		mes "╚════════════════════════════════╝";
		
		announce "━━ Quest completa: Quest Complexa ━━", bc_self | bc_green;
		
		close;
	}
	
	// ═══════════════════════════════════════
	// JÁ COMPLETA
	// ═══════════════════════════════════════
	
	if (.@status == 2) {
		mes "Quest já completa!";
		mes "Obrigado pela ajuda!";
		close;
	}

L_OfferQuest:
	return;
L_CheckProgress:
	return;
L_AlreadyComplete:
	return;
}
```

---

## 🎯 Quest Board - Sistema de Visualização

```javascript
prontera,150,155,4	script	Quest Board	4_BOARD1	{
	mes "[📋 Quadro de Quests]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	// ═══════════════════════════════════════
	// LISTAR QUESTS DISPONÍVEIS
	// ═══════════════════════════════════════
	
	mes "^00FF00Quests Disponíveis:^000000";
	mes " ";
	
	// Quest 1
	.@q1 = checkquest(60000);
	mes "1. ^0000FFPoring Hunter^000000";
	
	if (.@q1 == -1) {
		mes "   Status: Disponível";
	} else if (.@q1 == 1) {
		mes "   Status: ^FFFF00Em Progresso^000000";
	} else if (.@q1 == 2) {
		mes "   Status: ^00FF00Completa^000000";
	}
	
	mes " ";
	
	// Quest 2
	.@q2 = checkquest(60001);
	.@q2_time = checkquest(60001, PLAYTIME);
	
	mes "2. ^0000FFDaily Quest^000000";
	
	if (.@q2 == -1) {
		mes "   Status: Disponível";
	} else if (.@q2_time == 2) {
		mes "   Status: ^FF0000Cooldown^000000";
	} else {
		mes "   Status: ^FFFF00Em Progresso^000000";
	}
	
	mes " ";
	
	// Quest 3
	.@q3 = checkquest(60002);
	mes "3. ^0000FFQuest Complexa^000000";
	
	if (.@q3 == -1) {
		mes "   Status: Disponível";
	} else if (.@q3 == 1) {
		mes "   Status: ^FFFF00Em Progresso^000000";
	} else if (.@q3 == 2) {
		mes "   Status: ^00FF00Completa^000000";
	}
	
	mes "━━━━━━━━━━━━━━━━━━━━";
	next;
	
	mes "[Quadro]";
	mes "Fale com os NPCs marcados";
	mes "no mapa para iniciar!";
	
	close;
}
```

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Completar Sem Verificar

```javascript
// ✗ PROBLEMA:
completequest 60000;  // Sem verificar!
// Quest pode não existir
```

```javascript
// ✓ CORRETO:
if (checkquest(60000) == 1) {
	completequest 60000;
}
```

---

### Erro 2: Esquecer erasequest em Daily

```javascript
// ✗ PROBLEMA (Daily):
completequest 60001;  // Não reseta!
// Player não pode fazer novamente
```

```javascript
// ✓ CORRETO (Daily):
erasequest 60001;
setquest 60001;  // Reset com cooldown
```

---

### Erro 3: Não Verificar PLAYTIME

```javascript
// ✗ PROBLEMA:
.@status = checkquest(60001);
if (.@status == 2) {
	// Confunde completa com cooldown!
}
```

```javascript
// ✓ CORRETO:
.@time = checkquest(60001, PLAYTIME);
if (.@time == 2) {
	// Cooldown ativo!
}
```

---

## 🎮 Exercícios Práticos

### Desafio 1: Básico - Quest de Coleta

**Objetivo:** Quest simples com Quest Log

**Requisitos:**
- Coletar 15 Apples
- Usar setquest/completequest
- Verificar com checkquest

---

### Desafio 2: Intermediário - Quest de Caça com Tempo

**Objetivo:** Matar mobs com limite de tempo

**Requisitos:**
- 20 mobs em 30 minutos
- Usar HUNTING e PLAYTIME
- Falhar se expirar

---

### Desafio 3: Avançado - Weekly Quest

**Objetivo:** Quest que reseta toda semana

**Requisitos:**
- Objetivos múltiplos
- Reset semanal (não diário)
- Tracking de semana com variável

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **setquest** - adiciona ao Quest Log  
✅ **completequest** - marca como completa  
✅ **erasequest** - remove do log  
✅ **checkquest** - verifica status  
✅ **HUNTING flag** - tracking de kills  
✅ **PLAYTIME flag** - tracking de tempo  
✅ Daily pattern: erase + set  
✅ Integração com quest_db.yml  

### Checklist de Verificação

- [ ] Sei usar setquest?
- [ ] Entendo checkquest com flags?
- [ ] Posso implementar daily quest?
- [ ] Sei verificar kill count?
- [ ] Entendo PLAYTIME para tempo?
- [ ] Posso criar quest multi-objetivo?

---

## 🔗 Próximos Passos

**Próxima Aula:** [questinfo - Indicadores Visuais](aula-04-questinfo.md)

Na próxima aula você aprenderá:
- questinfo para ícones nos NPCs
- Tipos: QTYPE_QUEST, DAILYQUEST, JOB, EVENT
- Indicadores dinâmicos por status
- questinfo_refresh

**Prepare-se para:** Criar indicadores visuais profissionais!

---

**[→ Próxima Aula: questinfo](aula-04-questinfo.md)**

[← Aula Anterior: Variáveis de Quest](aula-02-variaveis-quest.md) | [Voltar ao Módulo 7](README.md) | [📚 Índice Geral](../README.md)
