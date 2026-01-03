# Aula 11: Quest Requirements - Sistema de Requisitos

## 🎯 Objetivo da Aula

Dominar sistemas de requisitos para controlar acesso a quests: level, classe, itens, prerequisites, party e equipment, criando progressão estruturada.

**Duração estimada:** 2h  
**Nível:** Intermediário-Avançado  
**Pré-requisito:** Aulas 01-10 completas

---

## 📖 Por Que Isso Importa?

Requisitos criam **progressão e estrutura**! Sem eles, caos total:

**Sem requisitos:**
- ❌ Newbies fazem quests finais
- ❌ Desbalanceamento
- ❌ Sem sensação de progresso
- ❌ Economia quebrada

**Com requisitos profissionais:**
- ✅ Progressão natural
- ✅ Gating apropriado
- ✅ Sensação de conquista
- ✅ Economia balanceada
- ✅ Estrutura clara!

### Analogia do Mundo Real

```
SEM REQUISITOS:              COM REQUISITOS:
┌────────────────────┐      ┌──────────────────────────┐
│ Qualquer um pode   │      │ Para dirigir caminhão:   │
│ dirigir caminhão   │  VS  │ 1. Ter 21+ anos ✓        │
│                    │      │ 2. Carteira B ✓          │
│ Caos!              │      │ 3. Curso específico ✓    │
└────────────────────┘      │ → PROGRESSÃO!            │
                            └──────────────────────────┘
```

**Requirements** = Estrutura e progressão!

---

## 💡 Tipos de Requisitos

```
TIPOS DE REQUISITOS:
════════════════════

1. LEVEL
   → BaseLevel >= X
   → JobLevel >= X

2. CLASSE
   → Class == Job_Knight
   → BaseClass == Job_Swordman

3. ITENS
   → countitem(ID) >= Amount

4. ZENY
   → Zeny >= Amount

5. QUEST ANTERIOR
   → checkquest(ID) == 2

6. PARTY
   → getcharid(1) > 0
   → Party size >= X

7. EQUIPAMENTO
   → getequipid(slot) != 0
   → getequiprefinerycnt >= X

8. TEMPORAL
   → gettime(DT_HOUR) >= X
   → gettime(DT_DAYOFWEEK) == X

9. LOCALIZAÇÃO
   → strcharinfo(3) == "map"

10. VARIÁVEIS CUSTOM
    → #achievements >= X
    → #reputation >= X
```

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Básico - Requisitos de Level e Classe

**Objetivo:** Quest exclusiva para Knights level 50+.

```javascript
//═══════════════════════════════════════════════════════════
// QUEST COM REQUISITOS BÁSICOS (ID: 61100)
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Knight Quest	4_M_JOB_KNIGHT1	{
	mes "[Quest de Cavaleiro]";
	
	.@status = checkquest(61100);
	
	// ═══════════════════════════════════════
	// MOSTRAR ÍCONE APENAS SE ATENDE REQUISITOS
	// ═══════════════════════════════════════
	
	if (Class == Job_Knight && BaseLevel >= 50) {
		if (.@status == -1 || .@status == 0) {
			questinfo 61100, QTYPE_JOB;
		}
	}
	
	if (.@status == -1) {
		// ═══════════════════════════════════════
		// VALIDAR REQUISITOS
		// ═══════════════════════════════════════
		
		mes "Quest exclusiva para Knights!";
		mes " ";
		mes "^0000FFRequisitos:^000000";
		next;
		
		// ─────────────────────────────────
		// REQUISITO 1: Classe
		// ─────────────────────────────────
		
		if (Class == Job_Knight) {
			mes "^00FF00✓ Classe: Knight^000000";
			.@req1 = 1;
		} else {
			mes "^FF0000✗ Classe: Knight^000000";
			mes "  Sua classe: " + jobname(Class);
		}
		
		// ─────────────────────────────────
		// REQUISITO 2: Level
		// ─────────────────────────────────
		
		if (BaseLevel >= 50) {
			mes "^00FF00✓ Base Level 50+^000000";
			.@req2 = 1;
		} else {
			mes "^FF0000✗ Base Level 50+^000000";
			mes "  Seu level: " + BaseLevel;
		}
		
		// ─────────────────────────────────
		// REQUISITO 3: Job Level
		// ─────────────────────────────────
		
		if (JobLevel >= 30) {
			mes "^00FF00✓ Job Level 30+^000000";
			.@req3 = 1;
		} else {
			mes "^FF0000✗ Job Level 30+^000000";
			mes "  Seu job level: " + JobLevel;
		}
		
		.@total = .@req1 + .@req2 + .@req3;
		
		mes " ";
		mes "Total: ^0000FF" + .@total + "/3^000000";
		next;
		
		// ─────────────────────────────────
		// VERIFICAR SE ATENDE TODOS
		// ─────────────────────────────────
		
		if (.@total < 3) {
			mes "^FF0000Requisitos não atendidos!^000000";
			mes " ";
			mes "Volte quando atender";
			mes "todos os requisitos!";
			close;
		}
		
		// ✓ TODOS ATENDIDOS!
		
		mes "^00FF00Todos requisitos atendidos!^000000";
		next;
		
		if (select("Aceitar:Recusar") == 2) {
			mes "Volte depois!";
			close;
		}
		
		setquest 61100;
		
		mes "^00FF00Quest aceita!^000000";
		close;
	}
	
	// ═══════════════════════════════════════
	// EM PROGRESSO / COMPLETA
	// ═══════════════════════════════════════
	
	if (.@status == 1 || .@status == 0) {
		mes "Complete a quest!";
		close;
	}
	
	if (.@status == 2) {
		mes "Quest completa!";
		close;
	}
}
```

---

## 🔍 Análise Linha por Linha (Validation)

```javascript
if (Class == Job_Knight) {
	mes "^00FF00✓ Classe: Knight^000000";
	.@req1 = 1;
} else {
	mes "^FF0000✗ Classe: Knight^000000";
	mes "  Sua classe: " + jobname(Class);
}
```
**→** Verificar requisito  
**→** Se OK, marcar .@req1 = 1  
**→** **IMPORTANTE:** Sempre mostrar o que falta!

```javascript
.@total = .@req1 + .@req2 + .@req3;

if (.@total < 3) {
	mes "^FF0000Requisitos não atendidos!^000000";
```
**→** Somar booleans = contador de requisitos atendidos  
**→** Se < total, bloquear acesso

---

### Exemplo 2: Avançado - Requisitos Múltiplos Complexos

**Objetivo:** Quest com 8 tipos de requisitos.

```javascript
//═══════════════════════════════════════════════════════════
// QUEST COM REQUISITOS COMPLEXOS (ID: 61101)
//═══════════════════════════════════════════════════════════

prontera,155,150,4	script	Epic Requirements	4_M_SAGE_C	{
	mes "[Quest Épica]";
	
	.@status = checkquest(61101);
	
	if (.@status == -1) {
		// ═══════════════════════════════════════
		// VALIDAÇÃO COMPLETA
		// ═══════════════════════════════════════
		
		mes "Quest épica com requisitos rigorosos!";
		next;
		
		mes "^0000FFRequisitos:^000000";
		mes "━━━━━━━━━━━━━━━━━━━━";
		mes " ";
		
		// ─────────────────────────────────
		// 1. LEVEL
		// ─────────────────────────────────
		
		if (BaseLevel >= 60 && JobLevel >= 40) {
			mes "^00FF00✓ Level: 60/40^000000";
			.@req1 = 1;
		} else {
			mes "^FF0000✗ Level: 60/40^000000";
			mes "  Você: " + BaseLevel + "/" + JobLevel;
		}
		
		// ─────────────────────────────────
		// 2. CLASSE (2ª classe)
		// ─────────────────────────────────
		
		if (Class >= Job_Knight && Class < Job_Crusader) {
			mes "^00FF00✓ 2ª Classe^000000";
			.@req2 = 1;
		} else {
			mes "^FF0000✗ 2ª Classe necessária^000000";
		}
		
		// ─────────────────────────────────
		// 3. QUEST ANTERIOR
		// ─────────────────────────────────
		
		if (checkquest(61100) == 2) {
			mes "^00FF00✓ Quest 61100 completa^000000";
			.@req3 = 1;
		} else {
			mes "^FF0000✗ Complete quest 61100 primeiro^000000";
		}
		
		// ─────────────────────────────────
		// 4. ITENS
		// ─────────────────────────────────
		
		if (countitem(909) >= 100 && countitem(501) >= 50) {
			mes "^00FF00✓ Itens: 100 Jellopy + 50 Potions^000000";
			.@req4 = 1;
		} else {
			mes "^FF0000✗ Itens insuficientes^000000";
			mes "  Jellopy: " + countitem(909) + "/100";
			mes "  Potions: " + countitem(501) + "/50";
		}
		
		// ─────────────────────────────────
		// 5. ZENY
		// ─────────────────────────────────
		
		if (Zeny >= 100000) {
			mes "^00FF00✓ Zeny: 100,000^000000";
			.@req5 = 1;
		} else {
			mes "^FF0000✗ Zeny: 100,000^000000";
			mes "  Você tem: " + Zeny;
		}
		
		// ─────────────────────────────────
		// 6. EQUIPAMENTO
		// ─────────────────────────────────
		
		.@weapon = getequipid(EQI_HAND_R);
		.@refine = getequiprefinerycnt(EQI_HAND_R);
		
		if (.@weapon > 0 && .@refine >= 5) {
			mes "^00FF00✓ Arma +5 ou superior^000000";
			.@req6 = 1;
		} else {
			mes "^FF0000✗ Arma +5 ou superior^000000";
			
			if (.@weapon == 0) {
				mes "  Sem arma equipada!";
			} else {
				mes "  Refino atual: +" + .@refine;
			}
		}
		
		// ─────────────────────────────────
		// 7. PARTY
		// ─────────────────────────────────
		
		.@party_id = getcharid(1);
		
		if (.@party_id > 0) {
			.@party_count = getpartysize(.@party_id);
			
			if (.@party_count >= 3) {
				mes "^00FF00✓ Party: 3+ membros^000000";
				.@req7 = 1;
			} else {
				mes "^FF0000✗ Party: 3+ membros^000000";
				mes "  Membros atuais: " + .@party_count;
			}
		} else {
			mes "^FF0000✗ Não está em party^000000";
		}
		
		// ─────────────────────────────────
		// 8. VARIÁVEL CUSTOM (Reputação)
		// ─────────────────────────────────
		
		if (#reputation >= 50) {
			mes "^00FF00✓ Reputação: 50+^000000";
			.@req8 = 1;
		} else {
			mes "^FF0000✗ Reputação: 50+^000000";
			mes "  Sua reputação: " + #reputation;
		}
		
		mes "━━━━━━━━━━━━━━━━━━━━";
		
		// ─────────────────────────────────
		// CALCULAR TOTAL
		// ─────────────────────────────────
		
		.@total = .@req1 + .@req2 + .@req3 + .@req4 + .@req5 + .@req6 + .@req7 + .@req8;
		
		mes " ";
		mes "^0000FFTotal: " + .@total + "/8 requisitos^000000";
		next;
		
		// ─────────────────────────────────
		// VERIFICAR SE ATENDE TODOS
		// ─────────────────────────────────
		
		if (.@total < 8) {
			mes "^FF0000Requisitos insuficientes!^000000";
			mes " ";
			mes "Complete ^FF0000" + (8 - .@total) + "^000000 requisito(s)";
			mes "para acessar esta quest!";
			close;
		}
		
		// ✓ TODOS ATENDIDOS!
		
		mes "╔════════════════════════════════╗";
		mes "║  ✓ TODOS REQUISITOS ATENDIDOS! ║";
		mes "╚════════════════════════════════╝";
		next;
		
		mes "[Quest Épica]";
		mes "Você é digno desta quest!";
		next;
		
		if (select("Aceitar:Recusar") == 2) {
			mes "Volte quando quiser!";
			close;
		}
		
		// ─────────────────────────────────
		// CONSUMIR RECURSOS
		// ─────────────────────────────────
		
		delitem 909, 100;
		delitem 501, 50;
		Zeny -= 100000;
		
		setquest 61101;
		
		mes "^00FF00Quest aceita!^000000";
		mes " ";
		mes "Recursos consumidos como taxa:";
		mes "• 100 Jellopy";
		mes "• 50 Potions";
		mes "• 100,000 Zeny";
		
		announce "━━ Quest Épica aceita! ━━", bc_self | bc_blue;
		
		close;
	}
	
	// ═══════════════════════════════════════
	// EM PROGRESSO / COMPLETA
	// ═══════════════════════════════════════
	
	if (.@status == 1 || .@status == 0) {
		mes "Complete a quest épica!";
		close;
	}
	
	if (.@status == 2) {
		mes "Quest épica completa!";
		mes "Parabéns, cavaleiro!";
		close;
	}
}
```

---

## 🔍 Análise Linha por Linha (Validation Flow)

```javascript
if (Class == Job_Knight && BaseLevel >= 50) {
	if (.@status == -1 || .@status == 0) {
		questinfo 61100, QTYPE_JOB;
	}
}
```
**→** **CRÍTICO:** Só mostrar ícone se atende requisitos!  
**→** Evita frustração do player  
**→** Validação ANTES de mostrar quest disponível

```javascript
delitem 909, 100;
delitem 501, 50;
Zeny -= 100000;
```
**→** **IMPORTANTE:** Consumir recursos como "taxa"  
**→** Cria economia de sink  
**→** Requisitos não são apenas verificação, podem custar!

---

### Exemplo 2: Avançado - Sistema de Prerequisite Chain

**Objetivo:** Chain de quests onde cada uma requer a anterior.

```javascript
//═══════════════════════════════════════════════════════════
// PREREQUISITE CHAIN SYSTEM (IDs: 61110-61114)
//═══════════════════════════════════════════════════════════

prontera,160,150,4	script	Chain Prerequisites	4_M_SAGE_C	{
	mes "[Mestre da Cadeia]";
	
	// ═══════════════════════════════════════
	// VERIFICAR QUAL QUEST ESTÁ DISPONÍVEL
	// ═══════════════════════════════════════
	
	.@current_level = 1;
	
	// Encontrar último nível completo
	for (.@i = 1; .@i <= 5; .@i++) {
		.@quest_id = 61110 + .@i - 1;
		
		if (checkquest(.@quest_id) == 2) {
			.@current_level = .@i + 1;
		}
	}
	
	// Se passou de 5, já completou tudo
	if (.@current_level > 5) {
		mes "^00FF00Você completou toda a cadeia!^000000";
		mes "Parabéns, mestre!";
		close;
	}
	
	.@quest_id = 61110 + .@current_level - 1;
	.@status = checkquest(.@quest_id);
	
	mes "^0000FFNível atual: " + .@current_level + "/5^000000";
	mes " ";
	
	if (.@status == -1) {
		// ═══════════════════════════════════════
		// OFERECER QUEST DO NÍVEL
		// ═══════════════════════════════════════
		
		switch (.@current_level) {
			case 1:
				mes "Nível 1: Iniciante";
				mes "• Mate 10 Porings";
				.@exp = 5000;
				break;
			case 2:
				mes "Nível 2: Aprendiz";
				mes "• Mate 25 Drops";
				mes "^808080(Requer nível 1 completo)^000000";
				.@exp = 15000;
				break;
			case 3:
				mes "Nível 3: Aventureiro";
				mes "• Mate 50 Poppings";
				mes "^808080(Requer nível 2 completo)^000000";
				.@exp = 35000;
				break;
			case 4:
				mes "Nível 4: Veterano";
				mes "• Mate 100 Marines";
				mes "^808080(Requer nível 3 completo)^000000";
				.@exp = 75000;
				break;
			case 5:
				mes "Nível 5: Mestre";
				mes "• Mate 200 Ghostrings";
				mes "^808080(Requer nível 4 completo)^000000";
				.@exp = 150000;
				break;
		}
		
		mes " ";
		mes "^00FF00Recompensa: " + .@exp + " EXP^000000";
		next;
		
		// ─────────────────────────────────
		// VALIDAR PREREQUISITO
		// ─────────────────────────────────
		
		if (.@current_level > 1) {
			.@prev_quest = 61110 + .@current_level - 2;
			
			if (checkquest(.@prev_quest) != 2) {
				mes "^FF0000Prerequisito não atendido!^000000";
				mes " ";
				mes "Complete o nível " + (.@current_level - 1) + " primeiro!";
				close;
			}
		}
		
		if (select("Aceitar:Recusar") == 2) {
			mes "Volte depois!";
			close;
		}
		
		setquest .@quest_id;
		
		mes "^00FF00Nível " + .@current_level + " aceito!^000000";
		close;
	}
	
	// ═══════════════════════════════════════
	// EM PROGRESSO
	// ═══════════════════════════════════════
	
	if (.@status == 1 || .@status == 0) {
		.@hunt = checkquest(.@quest_id, HUNTING);
		
		if (.@hunt != 2) {
			mes "Complete o nível " + .@current_level + "!";
			close;
		}
		
		// Recompensas por nível
		switch (.@current_level) {
			case 1: getexp 5000, 2500; break;
			case 2: getexp 15000, 7500; break;
			case 3: getexp 35000, 17500; break;
			case 4: getexp 75000, 37500; break;
			case 5: getexp 150000, 75000; break;
		}
		
		getitem 512, 10 * .@current_level;
		
		completequest .@quest_id;
		
		mes "^00FF00Nível " + .@current_level + " completo!^000000";
		
		if (.@current_level < 5) {
			mes " ";
			mes "^0000FFNível " + (.@current_level + 1) + " desbloqueado!^000000";
		} else {
			mes " ";
			mes "^FF0000CADEIA COMPLETA!^000000";
			mes "Você é um mestre!";
		}
		
		close;
	}
	
	// ═══════════════════════════════════════
	// COMPLETA
	// ═══════════════════════════════════════
	
	if (.@status == 2) {
		mes "Nível " + .@current_level + " completo!";
		close;
	}
}
```

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Não Dar Feedback

```javascript
// ✗ PROBLEMA:
if (BaseLevel < 50) {
	mes "Level muito baixo!";
	// Player não sabe quanto falta
}
```

```javascript
// ✓ CORRETO:
if (BaseLevel < 50) {
	mes "^FF0000Level insuficiente!^000000";
	mes "Atual: " + BaseLevel;
	mes "Necessário: 50";
	mes "Faltam: " + (50 - BaseLevel) + " levels";
}
```

---

### Erro 2: Requisitos Muito Restritivos

```javascript
// ✗ PROBLEMA:
if (BaseLevel >= 99 && JobLevel >= 70 && 
    Class == Job_Lord_Knight && Zeny >= 100000000) {
	// Ninguém vai fazer!
}
```

```javascript
// ✓ CORRETO:
// Requisitos balanceados
if (BaseLevel >= 50 && Zeny >= 50000) {
	// Viável!
}
```

---

### Erro 3: Não Mostrar Progresso

```javascript
// ✗ PROBLEMA:
.@total = .@req1 + .@req2 + .@req3;
if (.@total < 3) { close; }
// Player não vê quais faltam!
```

```javascript
// ✓ CORRETO:
mes "Requisitos: " + .@total + "/3";
mes (.@req1 ? "✓" : "✗") + " Req 1";
mes (.@req2 ? "✓" : "✗") + " Req 2";
mes (.@req3 ? "✓" : "✗") + " Req 3";
```

---

## 🎮 Exercícios Práticos

### Desafio 1: Básico - Quest com 3 Requisitos

**Objetivo:** Validação simples

**Requisitos:**
- Level, Classe, Zeny
- Feedback visual (✓/✗)
- Bloquear se não atende

---

### Desafio 2: Intermediário - Quest Chain de 5 Níveis

**Objetivo:** Cada quest requer anterior

**Requisitos:**
- 5 quests sequenciais
- Cada uma verifica anterior
- Progressão de level necessário

---

### Desafio 3: Avançado - Party Quest Completa

**Objetivo:** Quest em grupo com validações

**Requisitos:**
- Party 4+ membros
- Todos level 50+
- Líder tem quest anterior completa
- Todos na mesma localização

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **10 tipos** de requisitos  
✅ Validação com feedback visual  
✅ **Prerequisite chains** (progressão)  
✅ Party requirements  
✅ Equipment validation  
✅ **Consumir recursos** como taxa  
✅ Mostrar progresso (X/Y)  
✅ Gating apropriado  

### Checklist de Verificação

- [ ] Sei validar level/classe?
- [ ] Posso criar prerequisite chain?
- [ ] Entendo party requirements?
- [ ] Sei dar feedback visual?
- [ ] Lembro de validar ANTES de oferecer?

---

## 🔗 Próximos Passos

**Próxima Aula:** [Quest Chains - Cadeias Complexas](aula-12-quest-chains.md)

Na próxima aula você aprenderá:
- Quest chains lineares
- Quest chains ramificadas
- Parallel chains
- Dynamic chains
- Chain management

**Prepare-se para:** Criar narrativas épicas!

---

**[→ Próxima Aula: Quest Chains](aula-12-quest-chains.md)**

[← Aula Anterior: Reward Systems](aula-10-rewards.md) | [Voltar ao Módulo 7](README.md) | [📚 Índice Geral](../README.md)
