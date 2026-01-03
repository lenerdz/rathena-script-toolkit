# Aula 05: checkquest Avançado - Domínio Completo

## 🎯 Objetivo da Aula

Dominar completamente o comando `checkquest` com todas as suas flags (HUNTING, PLAYTIME) para criar sistemas complexos de tracking e validação.

**Duração estimada:** 2h  
**Nível:** Intermediário-Avançado  
**Pré-requisito:** Aulas 01-04 completas

---

## 📖 Por Que Isso Importa?

`checkquest` é o **coração do sistema de quests**! Sem ele, impossible ter tracking preciso:

**checkquest básico:**
- ✅ Verifica se quest existe
- ✅ Verifica status geral
- ⚠️ Mas não vê detalhes

**checkquest + FLAGS:**
- ✅ Tracking preciso de kills
- ✅ Verificação de tempo expirado
- ✅ Cooldowns de daily
- ✅ Controle total!

### Analogia do Mundo Real

```
checkquest BÁSICO:           checkquest + FLAGS:
┌────────────────────┐      ┌──────────────────────────┐
│ "Tarefa existe?"   │      │ "Tarefa existe?"         │
│ Resposta: Sim/Não  │  VS  │ + "Quantos % completo?"  │
└────────────────────┘      │ + "Expirou?"             │
                            │ + "Cooldown ativo?"      │
                            └──────────────────────────┘
```

**Flags** = Detalhes precisos do status!

---

## 💡 Sintaxe Completa

### Forma Básica

```javascript
.@status = checkquest(<quest_id>);

// Retorna:
// -1 = Quest não iniciada (nunca deu setquest)
//  0 = Quest ativa (sem objetivos ou objetivos sem flag)
//  1 = Quest ativa (objetivos incompletos)
//  2 = Quest completa OU cooldown ativo
```

### Com FLAGS

```javascript
.@status = checkquest(<quest_id>, <FLAG>);

// FLAGS disponíveis:
// HUNTING  - Verificar kill count
// PLAYTIME - Verificar tempo decorrido
```

---

## 📝 Tabela de Retornos Completa

| Retorno | Sem Flag | HUNTING | PLAYTIME |
|---------|----------|---------|----------|
| **-1** | Não iniciada | Não iniciada | Não iniciada |
| **0** | Ativa (sem objetivo) | Ativa (sem caça) | Ativa (tempo OK) |
| **1** | Ativa (incompleta) | Caça incompleta | Tempo passou |
| **2** | Completa | Caça completa | Cooldown ativo |

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Intermediário - Quest com Limite de Tempo

**Objetivo:** Quest que expira após 1 hora.

```javascript
//═══════════════════════════════════════════════════════════
// QUEST COM LIMITE DE TEMPO (ID: 60020)
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Timed Quest NPC	4_M_BARBER	{
	mes "[Desafio Temporal]";
	
	// ═══════════════════════════════════════
	// VERIFICAR STATUS
	// ═══════════════════════════════════════
	
	.@status = checkquest(60020);
	.@time = checkquest(60020, PLAYTIME);
	
	if (.@status == -1) {
		// ─────────────────────────────────
		// OFERECER QUEST
		// ─────────────────────────────────
		
		mes "Quest com limite de tempo!";
		mes " ";
		mes "^FFD700Objetivo:^000000";
		mes "• Coletar 10 Red Potions";
		mes " ";
		mes "^FFFF00LIMITE: 1 hora^000000";
		mes " ";
		mes "^00FF00Recompensa:^000000";
		mes "• 10,000 EXP";
		mes "• 5,000 Zeny";
		next;
		
		mes "[Desafio]";
		mes "Aceitar o desafio?";
		
		if (select("Aceitar:Recusar") == 2) {
			mes "Volte quando estiver pronto!";
			close;
		}
		
		setquest 60020;
		
		mes "^00FF00Desafio aceito!^000000";
		mes " ";
		mes "⏰ Você tem ^FF00001 hora^000000!";
		mes "O timer começou!";
		close;
	}
	
	// ═══════════════════════════════════════
	// EM PROGRESSO
	// ═══════════════════════════════════════
	
	if (.@status == 0 || .@status == 1) {
		// ─────────────────────────────────
		// VERIFICAR SE EXPIROU
		// ─────────────────────────────────
		
		if (.@time == 1) {
			mes "^FF0000⏰ TEMPO ESGOTADO!^000000";
			mes " ";
			mes "Você não completou a";
			mes "quest a tempo!";
			next;
			
			mes "[Desafio]";
			mes "Quest ^FF0000FALHOU^000000!";
			mes " ";
			mes "Quer tentar novamente?";
			next;
			
			if (select("Sim:Não") == 1) {
				erasequest 60020;
				setquest 60020;
				
				mes "Novo desafio iniciado!";
				mes "Boa sorte desta vez!";
			} else {
				erasequest 60020;
				mes "Cancelado.";
			}
			
			close;
		}
		
		// ─────────────────────────────────
		// AINDA TEM TEMPO
		// ─────────────────────────────────
		
		mes "Quest em progresso!";
		mes " ";
		mes "⏰ Ainda tem tempo!";
		mes "(Veja tempo restante em Alt+U)";
		next;
		
		// Verificar itens
		.@potions = countitem(501);
		
		mes "[Progresso]";
		mes "Red Potions: " + .@potions + "/10";
		next;
		
		if (.@potions < 10) {
			mes "Preciso de mais potions!";
			close;
		}
		
		// COMPLETO!
		mes "^00FF00Objetivo completo!^000000";
		mes "Entregar?";
		next;
		
		if (select("Sim:Não") == 2) {
			mes "Volte quando quiser!";
			close;
		}
		
		delitem 501, 10;
		getexp 10000, 5000;
		Zeny += 5000;
		
		completequest 60020;
		
		mes "^00FF00DESAFIO COMPLETO!^000000";
		mes "Dentro do tempo!";
		
		announce "━━ Desafio Temporal completo! ━━", bc_self | bc_green;
		
		close;
	}
	
	// ═══════════════════════════════════════
	// COMPLETA
	// ═══════════════════════════════════════
	
	if (.@status == 2) {
		mes "Você já completou";
		mes "esse desafio!";
		mes " ";
		mes "Parabéns pelo tempo!";
		close;
	}
}
```

---

### Exemplo 2: Avançado - Quest Chain com Múltiplas Verificações

**Objetivo:** Chain de 3 quests com verificações complexas.

```javascript
//═══════════════════════════════════════════════════════════
// QUEST CHAIN AVANÇADA (IDs: 60030, 60031, 60032)
//═══════════════════════════════════════════════════════════

prontera,155,150,4	script	Chain Master	4_M_SAGE_C	{
	mes "[Mestre da Chain]";
	
	// ═══════════════════════════════════════
	// VERIFICAR TODAS AS QUESTS
	// ═══════════════════════════════════════
	
	.@q1_status = checkquest(60030);
	.@q1_hunt = checkquest(60030, HUNTING);
	
	.@q2_status = checkquest(60031);
	.@q2_hunt = checkquest(60031, HUNTING);
	
	.@q3_status = checkquest(60032);
	.@q3_time = checkquest(60032, PLAYTIME);
	
	// ═══════════════════════════════════════
	// QUEST 1: Mate 10 Porings
	// ═══════════════════════════════════════
	
	if (.@q1_status == -1) {
		mes "^0000FF【 Quest 1 de 3 】^000000";
		mes " ";
		mes "Mate 10 Porings!";
		next;
		
		if (select("Aceitar:Não") == 2) {
			mes "Volte depois!";
			close;
		}
		
		setquest 60030;
		
		mes "Quest 1 aceita!";
		close;
		
	} else if (.@q1_status == 1) {
		if (.@q1_hunt == 2) {
			// Completo!
			mes "^0000FF【 Quest 1 】^000000";
			mes "^00FF00Completa!^000000";
			next;
			
			getexp 5000, 2500;
			completequest 60030;
			
			mes "Próxima quest disponível!";
			close;
		} else {
			mes "Continue na Quest 1!";
			mes "Mate os Porings!";
			close;
		}
	}
	
	// ═══════════════════════════════════════
	// QUEST 2: Mate 20 Drops (só após Q1)
	// ═══════════════════════════════════════
	
	if (.@q1_status == 2 && .@q2_status == -1) {
		mes "^0000FF【 Quest 2 de 3 】^000000";
		mes " ";
		mes "Mate 20 Drops!";
		mes "(Mais difícil)";
		next;
		
		if (select("Aceitar:Não") == 2) {
			mes "Volte depois!";
			close;
		}
		
		setquest 60031;
		
		mes "Quest 2 aceita!";
		close;
		
	} else if (.@q2_status == 1) {
		if (.@q2_hunt == 2) {
			mes "^0000FF【 Quest 2 】^000000";
			mes "^00FF00Completa!^000000";
			next;
			
			getexp 10000, 5000;
			completequest 60031;
			
			mes "Quest final disponível!";
			close;
		} else {
			mes "Continue na Quest 2!";
			mes "Mate os Drops!";
			close;
		}
	}
	
	// ═══════════════════════════════════════
	// QUEST 3: FINAL com Tempo (só após Q2)
	// ═══════════════════════════════════════
	
	if (.@q2_status == 2 && .@q3_status == -1) {
		mes "^FF0000【 Quest 3 de 3 】^000000";
		mes "^FF0000(QUEST FINAL!)^000000";
		mes " ";
		mes "Colete 50 Jellopy!";
		mes "^FFFF00Tempo: 30 minutos^000000";
		next;
		
		if (select("Aceitar:Não") == 2) {
			mes "Volte quando estiver pronto!";
			close;
		}
		
		setquest 60032;
		
		mes "^FF0000Quest Final aceita!^000000";
		mes "Boa sorte!";
		close;
		
	} else if (.@q3_status == 0 || .@q3_status == 1) {
		// Verificar tempo
		if (.@q3_time == 1) {
			mes "^FF0000Tempo esgotado!^000000";
			mes "Quest falhou!";
			
			erasequest 60032;
			close;
		}
		
		// Verificar itens
		.@jellopy = countitem(909);
		
		mes "^FF0000【 Quest Final 】^000000";
		mes "Jellopy: " + .@jellopy + "/50";
		next;
		
		if (.@jellopy >= 50) {
			mes "^00FF00CHAIN COMPLETA!^000000";
			next;
			
			delitem 909, 50;
			
			getexp 50000, 25000;
			getitem 512, 50;
			Zeny += 50000;
			
			completequest 60032;
			
			mes "╔════════════════════════════════╗";
			mes "║  ✓ QUEST CHAIN COMPLETA!       ║";
			mes "╠════════════════════════════════╣";
			mes "║  Todas as 3 quests finalizadas!║";
			mes "║  Recompensas massivas!         ║";
			mes "╚════════════════════════════════╝";
			
			announce "━━ Quest Chain completa! ━━", bc_self | bc_green;
			
		} else {
			mes "Colete os Jellopy!";
		}
		
		close;
		
	} else if (.@q3_status == 2) {
		mes "^00FF00Quest Chain completa!^000000";
		mes "Parabéns!";
		close;
	}
}
```

---

## 🔍 Análise Linha por Linha (Tracking Complexo)

```javascript
.@q1_status = checkquest(60030);
.@q1_hunt = checkquest(60030, HUNTING);
```
**→** **IMPORTANTE:** Verificar status geral E hunting  
**→** Dois checks para informação completa

```javascript
if (.@q1_status == 1) {
	if (.@q1_hunt == 2) {
```
**→** Status 1 = ativa  
**→** Hunt 2 = caça completa  
**→** Condições aninhadas para precisão

```javascript
if (.@time == 1) {
	// Tempo passou!
	erasequest 60032;
```
**→** PLAYTIME retorna 1 = expirou  
**→** **CRÍTICO:** Remover quest falhada

```javascript
if (.@q1_status == 2 && .@q2_status == -1) {
```
**→** **PADRÃO CHAIN:** Q1 completa E Q2 não iniciada  
**→** Só oferece Q2 após Q1 completa

---

## 🎯 Casos de Uso Avançados

### Uso 1: Quest com Múltiplas Verificações

```javascript
.@status = checkquest(60000);
.@hunt = checkquest(60000, HUNTING);
.@time = checkquest(60000, PLAYTIME);

// Verificar TUDO:
// • Quest existe?
// • Caça completa?
// • Tempo OK?
// • Itens no inventário?

if (.@hunt == 2 && countitem(909) >= 20 && .@time == 0) {
	// TODOS os requisitos OK!
}
```

### Uso 2: Daily Reset Automático

```javascript
.@status = checkquest(60001, PLAYTIME);

if (.@status == 2) {
	// Em cooldown - já fez hoje
	mes "Volte amanhã!";
} else {
	// Pode fazer
}
```

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Confundir Status 2

```javascript
// ✗ PROBLEMA:
if (checkquest(60001) == 2) {
	// Pode ser completa OU em cooldown!
}
```

```javascript
// ✓ CORRETO:
.@time = checkquest(60001, PLAYTIME);
if (.@time == 2) {
	// COOLDOWN (daily já feita)
} else if (checkquest(60001) == 2) {
	// COMPLETA (quest normal)
}
```

---

### Erro 2: Não Verificar HUNTING

```javascript
// ✗ PROBLEMA:
if (checkquest(60000) == 1) {
	// Quest ativa, mas não sabe % completo
	completequest 60000;  // Premature!
}
```

```javascript
// ✓ CORRETO:
if (checkquest(60000, HUNTING) == 2) {
	// Caça 100% completa!
	completequest 60000;
}
```

---

### Erro 3: Não Verificar PLAYTIME em Timed Quest

```javascript
// ✗ PROBLEMA:
if (checkquest(60000) == 1) {
	// Pode estar expirada!
	// Player coleta itens após tempo
}
```

```javascript
// ✓ CORRETO:
if (checkquest(60000, PLAYTIME) == 1) {
	// EXPIROU!
	mes "Tempo esgotado!";
	erasequest 60000;
	close;
}
```

---

## 🎮 Exercícios Práticos

### Desafio 1: Básico - Quest com HUNTING

**Objetivo:** Quest de caça com tracking

**Requisitos:**
- Matar 25 mobs
- Verificar com HUNTING
- Completar quando 100%

---

### Desafio 2: Intermediário - Quest Timed com Falha

**Objetivo:** Quest que pode falhar por tempo

**Requisitos:**
- Objetivo + limite de tempo
- Verificar PLAYTIME
- Mensagem de falha
- Permitir retry

---

### Desafio 3: Avançado - Quest Complexa Multi-Check

**Objetivo:** Verificação completa

**Requisitos:**
- checkquest sem flag
- checkquest HUNTING
- checkquest PLAYTIME
- countitem manual
- Todos devem passar

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **checkquest** sem flag - status geral  
✅ **checkquest + HUNTING** - kill count  
✅ **checkquest + PLAYTIME** - tempo/cooldown  
✅ Tabela completa de retornos  
✅ Múltiplas verificações simultâneas  
✅ Quest chains com dependências  
✅ Daily reset pattern  
✅ Handling de quest falhada  

### Checklist de Verificação

- [ ] Sei usar checkquest sem flag?
- [ ] Entendo HUNTING flag?
- [ ] Entendo PLAYTIME flag?
- [ ] Posso fazer múltiplas verificações?
- [ ] Sei criar quest chains?
- [ ] Entendo daily reset?

---

## 🔗 Próximos Passos

**Próxima Aula:** [erasequest e changequest - Manipulação Avançada](aula-06-erase-change.md)

Na próxima aula você aprenderá:
- Diferença entre erasequest e completequest
- changequest para alterar objetivos
- Reset de quest falhada
- Modificação dinâmica de quests

**Prepare-se para:** Controle total sobre quests!

---

**[→ Próxima Aula: erasequest e changequest](aula-06-erase-change.md)**

[← Aula Anterior: questinfo](aula-04-questinfo.md) | [Voltar ao Módulo 7](README.md) | [📚 Índice Geral](../README.md)
