# Aula 18: Testing e Debug - Testando Sistemas de Quest

## 🎯 Objetivo da Aula

Dominar técnicas de teste e debug para garantir que sistemas de quest funcionem perfeitamente, com ferramentas de GM e estratégias profissionais.

**Duração estimada:** 1h 30min  
**Nível:** Intermediário-Avançado  
**Pré-requisito:** Aulas 01-17 completas

---

## 📖 Por Que Isso Importa?

Testing é o que separa **código funcional** de **código profissional**!

**Sem testes:**
- ❌ Bugs em produção
- ❌ Players frustrados
- ❌ Rollbacks custosos
- ❌ Reputação danificada

**Com testes profissionais:**
- ✅ Bugs encontrados cedo
- ✅ Código confiável
- ✅ Players satisfeitos
- ✅ Deploy seguro
- ✅ Manutenção fácil!

### Analogia do Mundo Real

```
SEM TESTES:                  COM TESTES:
┌────────────────────┐      ┌──────────────────────────┐
│ Deploy direto      │      │ 1. Testar localmente     │
│ ↓                  │  VS  │ 2. Testar edge cases     │
│ Bug em produção!   │      │ 3. QA checklist          │
│ Players reclamam   │      │ 4. Deploy seguro         │
│ Rollback urgente   │      │ → SEM BUGS!              │
└────────────────────┘      └──────────────────────────┘
```

**Testing** = Profissionalismo e confiança!

---

## 💡 Ferramentas de Debug

```javascript
COMANDOS DE DEBUG:
══════════════════

debugmes "mensagem"          → Log no console do servidor
dispbottom "mensagem"        → Debug visual in-game
announce "DEBUG", bc_self    → Debug destacado
mes "DEBUG: " + .@var        → Debug em diálogo

VERIFICAÇÃO DE ESTADOS:
checkquest(ID)               → Status da quest
checkquest(ID, HUNTING)      → Progresso de caça
checkquest(ID, PLAYTIME)     → Status de tempo
getgmlevel()                 → Level GM (restringir acesso)
```

### Checklist de Testes

```
TESTES ESSENCIAIS:
══════════════════

[ ] Quest pode ser aceita?
[ ] Requisitos funcionam?
[ ] Progresso tracked corretamente?
[ ] Recompensas corretas?
[ ] Quest pode ser completada?
[ ] erasequest funciona?
[ ] Variáveis limpas?
[ ] Cooldown funciona?
[ ] Edge cases cobertos?
[ ] Party sync funciona?
```

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Básico - NPC de Teste para GMs

**Objetivo:** Ferramenta básica de teste.

```javascript
//═══════════════════════════════════════════════════════════
// QUEST TESTER (GM ONLY)
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Quest Tester	4_M_BARBER	{
	// ═══════════════════════════════════════
	// RESTRINGIR A GMs
	// ═══════════════════════════════════════
	
	if (getgmlevel() < 99) {
		mes "[Sistema]";
		mes "^FF0000Acesso restrito a GMs!^000000";
		close;
	}
	
	mes "[Quest Tester]";
	mes "^0000FFFERRAMENTAS DE TESTE^000000";
	next;
	
	while (1) {
		mes "[Menu de Teste]";
		mes "O que deseja fazer?";
		next;
		
		switch (select("✓ Aceitar Quest:✓ Completar Quest:✗ Resetar Quest:📊 Ver Status:⚡ Simular Progresso:❌ Sair")) {
			case 1:
				callsub(L_AcceptQuest);
				break;
			case 2:
				callsub(L_CompleteQuest);
				break;
			case 3:
				callsub(L_ResetQuest);
				break;
			case 4:
				callsub(L_CheckStatus);
				break;
			case 5:
				callsub(L_SimulateProgress);
				break;
			case 6:
				mes "Até mais!";
				close;
		}
	}
	end;
	
	// ═══════════════════════════════════════
	// ACEITAR QUEST
	// ═══════════════════════════════════════
	
L_AcceptQuest:
	mes "[Aceitar Quest]";
	mes "Digite o Quest ID:";
	next;
	
	input .@quest_id;
	
	if (.@quest_id < 60000 || .@quest_id > 69999) {
		mes "^FF0000ID inválido!^000000";
		mes "Use IDs entre 60000-69999";
		next;
		return;
	}
	
	.@status = checkquest(.@quest_id);
	
	if (.@status != -1) {
		mes "^FFFF00Quest já iniciada!^000000";
		mes "Status atual: " + .@status;
		next;
		return;
	}
	
	setquest .@quest_id;
	
	mes "^00FF00Quest " + .@quest_id + " aceita!^000000";
	
	debugmes "[TEST] Quest " + .@quest_id + " aceita por " + strcharinfo(0);
	
	next;
	return;
	
	// ═══════════════════════════════════════
	// COMPLETAR QUEST
	// ═══════════════════════════════════════
	
L_CompleteQuest:
	mes "[Completar Quest]";
	mes "Digite o Quest ID:";
	next;
	
	input .@quest_id;
	
	.@status = checkquest(.@quest_id);
	
	if (.@status == -1) {
		mes "^FF0000Quest não iniciada!^000000";
		next;
		return;
	}
	
	if (.@status == 2) {
		mes "^FFFF00Quest já completa!^000000";
		next;
		return;
	}
	
	completequest .@quest_id;
	
	mes "^00FF00Quest " + .@quest_id + " completa!^000000";
	
	debugmes "[TEST] Quest " + .@quest_id + " completa (forced)";
	
	next;
	return;
	
	// ═══════════════════════════════════════
	// RESETAR QUEST
	// ═══════════════════════════════════════
	
L_ResetQuest:
	mes "[Resetar Quest]";
	mes "Digite o Quest ID:";
	next;
	
	input .@quest_id;
	
	.@status = checkquest(.@quest_id);
	
	if (.@status == -1) {
		mes "^FFFF00Quest não iniciada!^000000";
		mes "Nada para resetar.";
		next;
		return;
	}
	
	erasequest .@quest_id;
	
	mes "^00FF00Quest " + .@quest_id + " resetada!^000000";
	mes " ";
	mes "Pode ser aceita novamente.";
	
	debugmes "[TEST] Quest " + .@quest_id + " resetada";
	
	next;
	return;
	
	// ═══════════════════════════════════════
	// VER STATUS
	// ═══════════════════════════════════════
	
L_CheckStatus:
	mes "[Ver Status]";
	mes "Digite o Quest ID:";
	next;
	
	input .@quest_id;
	
	.@status = checkquest(.@quest_id);
	.@hunt = checkquest(.@quest_id, HUNTING);
	.@time = checkquest(.@quest_id, PLAYTIME);
	
	mes "^0000FFQuest ID: " + .@quest_id + "^000000";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	// Status principal
	if (.@status == -1) {
		mes "Status: ^808080Não iniciada^000000";
	} else if (.@status == 0) {
		mes "Status: ^FFFF00Em progresso (incompleta)^000000";
	} else if (.@status == 1) {
		mes "Status: ^FFFF00Em progresso (ativa)^000000";
	} else if (.@status == 2) {
		mes "Status: ^00FF00Completa^000000";
	}
	
	mes " ";
	
	// Hunting status
	if (.@hunt == -1) {
		mes "Hunt: ^808080Sem objetivo de caça^000000";
	} else if (.@hunt == 0) {
		mes "Hunt: ^FFFF00Iniciada (sem progresso)^000000";
	} else if (.@hunt == 1) {
		mes "Hunt: ^FFFF00Em progresso^000000";
	} else if (.@hunt == 2) {
		mes "Hunt: ^00FF00Completa^000000";
	}
	
	mes " ";
	
	// Time status
	if (.@time == 0) {
		mes "Time: ^00FF00OK / Sem limite^000000";
	} else if (.@time == 1) {
		mes "Time: ^FF0000Tempo esgotado^000000";
	} else if (.@time == 2) {
		mes "Time: ^FF0000Cooldown ativo^000000";
	}
	
	debugmes "[TEST] Quest " + .@quest_id + " - Status: " + .@status + " Hunt: " + .@hunt + " Time: " + .@time;
	
	next;
	return;
	
	// ═══════════════════════════════════════
	// SIMULAR PROGRESSO
	// ═══════════════════════════════════════
	
L_SimulateProgress:
	mes "[Simular Progresso]";
	mes "Digite o Quest ID:";
	next;
	
	input .@quest_id;
	
	.@status = checkquest(.@quest_id);
	
	if (.@status == -1) {
		mes "^FF0000Quest não iniciada!^000000";
		mes "Aceite a quest primeiro!";
		next;
		return;
	}
	
	mes "Simular qual variável?";
	next;
	
	switch (select("@kills:@items:@visited:@deaths:Cancelar")) {
		case 1:
			mes "Quantidade de kills:";
			input .@amount;
			
			@kills = .@amount;
			mes "^00FF00@kills = " + .@amount + "^000000";
			break;
			
		case 2:
			mes "Quantidade de itens:";
			input .@amount;
			
			@items = .@amount;
			mes "^00FF00@items = " + .@amount + "^000000";
			break;
			
		case 3:
			mes "Flag de visitado (0/1):";
			input .@flag;
			
			#visited = .@flag;
			mes "^00FF00#visited = " + .@flag + "^000000";
			break;
			
		case 4:
			mes "Quantidade de mortes:";
			input .@amount;
			
			@deaths = .@amount;
			mes "^00FF00@deaths = " + .@amount + "^000000";
			break;
			
		case 5:
			return;
	}
	
	debugmes "[TEST] Variável simulada para Quest " + .@quest_id;
	
	next;
	return;
}
```

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Não Testar Edge Cases

```javascript
// ✗ PROBLEMA:
if (countitem(909) >= 50) {
	delitem 909, 50;
	// E se player tiver exatamente 50?
	// E se tiver 10000?
}
```

```javascript
// ✓ CORRETO:
// Testar:
// - Exatamente 50
// - 49 (insuficiente)
// - 51 (suficiente)
// - 10000 (muito)
```

---

### Erro 2: Não Usar debugmes

```javascript
// ✗ PROBLEMA:
// Código sem logs
// Difícil de debugar
```

```javascript
// ✓ CORRETO:
debugmes "[QUEST " + .@id + "] Status: " + .@status;
debugmes "[QUEST " + .@id + "] Player: " + strcharinfo(0);
debugmes "[QUEST " + .@id + "] Action: Complete";
```

---

### Erro 3: Não Testar Cooldowns

```javascript
// ✗ PROBLEMA:
// Testar apenas accept + complete
// Não testar cooldown
```

```javascript
// ✓ CORRETO:
// Testar ciclo completo:
// 1. Accept
// 2. Complete
// 3. Try accept again (cooldown)
// 4. Wait cooldown
// 5. Accept again
```

---

## 🎮 Exercícios Práticos

### Desafio 1: Básico - NPC de Debug

**Objetivo:** Criar ferramenta básica de teste

**Requisitos:**
- Accept/Complete/Reset quest
- Ver status
- Restrito a GMs

---

### Desafio 2: Intermediário - Simulador de Progresso

**Objetivo:** Ferramenta para simular variáveis

**Requisitos:**
- Setar @kills, @items, #flags
- Simular tempo decorrido
- Debug visual

---

### Desafio 3: Avançado - Suite de Testes Completa

**Objetivo:** Sistema completo de QA

**Requisitos:**
- Testar 10+ quests automaticamente
- Report de bugs
- Log detalhado
- Verificar edge cases

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **debugmes** - logs no console  
✅ **getgmlevel()** - restringir a GMs  
✅ NPCs de teste  
✅ Simular progresso  
✅ Verificar estados  
✅ Edge case testing  
✅ Checklist de QA  
✅ Best practices de teste  

### Checklist de Verificação

- [ ] Tenho ferramentas de teste?
- [ ] Uso debugmes?
- [ ] Testo edge cases?
- [ ] Verifico cooldowns?
- [ ] Log de ações importantes?

---

## 🔗 Próximos Passos

**Próxima Aula:** [Optimization - Otimização de Quest Systems](aula-19-optimization.md)

Na próxima aula você aprenderá:
- Otimizar performance
- Cachear resultados
- Reduzir operações custosas
- Best practices de código
- Profiling

**Prepare-se para:** Código eficiente e profissional!

---

**[→ Próxima Aula: Optimization](aula-19-optimization.md)**

[← Aula Anterior: Quest GUI](aula-17-gui.md) | [Voltar ao Módulo 7](README.md) | [📚 Índice Geral](../README.md)
