# Aula 20: Achievements - Sistema de Conquistas e Títulos

## 🎯 Objetivo da Aula

Dominar a criação de sistemas de conquistas (achievements) e títulos baseados em progresso de quests, criando meta-progressão engajante.

**Duração estimada:** 2h  
**Nível:** Avançado  
**Pré-requisito:** Aulas 01-19 completas

---

## 📖 Por Que Isso Importa?

Achievements criam **meta-progressão** e motivação de longo prazo!

**Sem achievements:**
- ⚠️ Sem objetivos de longo prazo
- ⚠️ Baixo replay value
- ⚠️ Players se cansam
- ⚠️ Sem recognition

**Com achievements profissionais:**
- ✅ Objetivos de longo prazo
- ✅ Colecionáveis
- ✅ Status e recognition
- ✅ Títulos exclusivos
- ✅ Players investem!

### Analogia do Mundo Real

```
SEM ACHIEVEMENTS:            COM ACHIEVEMENTS:
┌────────────────────┐      ┌──────────────────────────┐
│ Completou quest    │      │ ✓ 1 quest                │
│ ...e daí?          │  VS  │ ✓ 10 quests → 🏅         │
│                    │      │ ✓ 50 quests → 🏆         │
│ Sem meta           │      │ ✓ 100 quests → 👑        │
└────────────────────┘      │ → COLECIONÁVEIS!         │
                            └──────────────────────────┘
```

**Achievements** = Meta-progressão e motivação!

---

## 💡 Tipos de Achievements

```
CATEGORIAS DE ACHIEVEMENTS:
═══════════════════════════

1. QUANTIDADE
   → Complete X quests
   → Mate X monstros
   → Colete X itens

2. VELOCIDADE
   → Complete em < X tempo
   → Rank S em X quests

3. STREAK
   → X dias seguidos
   → X semanas seguidas

4. ESPECIAIS
   → Complete sem morrer
   → Complete solo
   → Complete em party

5. COLEÇÃO
   → Complete todas de uma categoria
   → Complete toda uma chain

6. HIDDEN
   → Easter eggs
   → Descobertas secretas
```

### Estrutura de Achievement

```
ACHIEVEMENT:
════════════

ID único
Nome
Descrição
Requisitos
Progresso atual
Recompensas
   ↓
Título (opcional)
Efeito visual (opcional)
```

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Básico - Sistema de Conquistas Simples

**Objetivo:** Achievements por quantidade de quests.

```javascript
//═══════════════════════════════════════════════════════════
// ACHIEVEMENT SYSTEM (Quantidade)
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Achievement Board	4_M_SAGE_C	{
	mes "[Quadro de Conquistas]";
	mes "^0000FF━━━━━━━━━━━━━━━━━━━━^000000";
	mes "^FF0000   ACHIEVEMENTS   ^000000";
	mes "^0000FF━━━━━━━━━━━━━━━━━━━━^000000";
	next;
	
	.@total = #total_quests_complete;
	
	mes "[Suas Conquistas]";
	mes "Total de quests: ^0000FF" + .@total + "^000000";
	mes " ";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	// ═══════════════════════════════════════
	// ACHIEVEMENT 1: Primeiro Passo
	// ═══════════════════════════════════════
	
	if (.@total >= 1) {
		mes "^00FF00✓ Primeiro Passo^000000";
		mes "  Complete sua primeira quest";
		
		if (#achievement_first_step == 0) {
			next;
			mes "^0000FF🏅 NOVA CONQUISTA! 🏅^000000";
			mes " ";
			mes "^00FF00Primeiro Passo^000000 desbloqueado!";
			
			#achievement_first_step = 1;
			
			getexp 5000, 2500;
			
			announce "━━ Conquista desbloqueada: Primeiro Passo! ━━", bc_self | bc_blue;
		}
	} else {
		mes "^808080○ Primeiro Passo^000000";
		mes "  Complete 1 quest (" + .@total + "/1)";
	}
	
	mes " ";
	
	// ═══════════════════════════════════════
	// ACHIEVEMENT 2: Entusiasta
	// ═══════════════════════════════════════
	
	if (.@total >= 10) {
		mes "^00FF00✓ Entusiasta de Quests^000000";
		mes "  Complete 10 quests";
		
		if (#achievement_enthusiast == 0) {
			next;
			mes "^0000FF🏅 NOVA CONQUISTA! 🏅^000000";
			mes " ";
			mes "^00FF00Entusiasta^000000 desbloqueado!";
			
			#achievement_enthusiast = 1;
			
			getexp 20000, 10000;
			getitem 512, 20;
			
			announce "━━ Conquista: Entusiasta! ━━", bc_self | bc_blue;
		}
	} else {
		mes "^808080○ Entusiasta de Quests^000000";
		mes "  Complete 10 quests (" + .@total + "/10)";
	}
	
	mes " ";
	
	// ═══════════════════════════════════════
	// ACHIEVEMENT 3: Mestre
	// ═══════════════════════════════════════
	
	if (.@total >= 50) {
		mes "^0000FF✓ Mestre de Quests^000000";
		mes "  Complete 50 quests";
		
		if (#achievement_master == 0) {
			next;
			mes "^0000FF🏆 CONQUISTA ÉPICA! 🏆^000000";
			mes " ";
			mes "^0000FFMestre de Quests^000000 desbloqueado!";
			
			#achievement_master = 1;
			#title_quest_master = 1;  // Título!
			
			getexp 100000, 50000;
			getitem 512, 100;
			Zeny += 100000;
			
			announce "━━ Conquista ÉPICA: Mestre de Quests! ━━", bc_self | bc_green;
			announce "━━ " + strcharinfo(0) + " é um Mestre de Quests! ━━", bc_all | bc_blue;
		}
	} else {
		mes "^808080○ Mestre de Quests^000000";
		mes "  Complete 50 quests (" + .@total + "/50)";
	}
	
	mes " ";
	
	// ═══════════════════════════════════════
	// ACHIEVEMENT 4: Lenda
	// ═══════════════════════════════════════
	
	if (.@total >= 100) {
		mes "^FF0000★★★ LENDA DAS QUESTS ★★★^000000";
		mes "  Complete 100 quests";
		
		if (#achievement_legend == 0) {
			next;
			mes "^FF0000━━━━━━━━━━━━━━━━━━━━^000000";
			mes "^FFFF00  ★★★ LENDÁRIO! ★★★  ^000000";
			mes "^FF0000━━━━━━━━━━━━━━━━━━━━^000000";
			mes " ";
			mes "^FF0000Lenda das Quests^000000 desbloqueado!";
			
			#achievement_legend = 1;
			#title_quest_legend = 1;  // Título lendário!
			
			getexp 1000000, 500000;
			getitem 512, 500;
			getitem 1101, 1;  // Item especial
			Zeny += 1000000;
			
			announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_red;
			announce "★★★ " + strcharinfo(0) + " é uma LENDA! ★★★", bc_all | bc_red;
			announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_red;
		}
	} else {
		mes "^808080○ Lenda das Quests^000000";
		mes "  Complete 100 quests (" + .@total + "/100)";
	}
	
	next;
	
	// ═══════════════════════════════════════
	// MOSTRAR TÍTULOS DESBLOQUEADOS
	// ═══════════════════════════════════════
	
	mes "[Títulos Desbloqueados]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	.@titles = 0;
	
	if (#title_quest_master) {
		mes "• ^0000FF[Mestre de Quests]^000000";
		.@titles++;
	}
	
	if (#title_quest_legend) {
		mes "• ^FF0000[Lenda das Quests]^000000";
		.@titles++;
	}
	
	if (.@titles == 0) {
		mes "^808080Nenhum título ainda^000000";
		mes " ";
		mes "Complete quests para desbloquear!";
	} else {
		mes " ";
		mes "Total: ^0000FF" + .@titles + "^000000 título(s)";
	}
	
	close;
}

// ═══════════════════════════════════════════════════════════
// TRACKER DE CONQUISTAS
// ═══════════════════════════════════════════════════════════

-	script	AchievementTracker	-1,{
end;

// ─────────────────────────────────
// Hook quando quest é completa
// ─────────────────────────────────

OnQuestComplete:
	// Incrementar contador global
	#total_quests_complete++;
	
	.@total = #total_quests_complete;
	
	// ─────────────────────────────────
	// VERIFICAR MILESTONES
	// ─────────────────────────────────
	
	switch (.@total) {
		case 1:
			if (#achievement_first_step == 0) {
				#achievement_first_step = 1;
				
				announce "━━ 🏅 CONQUISTA: Primeiro Passo! ━━", bc_self | bc_blue;
				getexp 5000, 2500;
			}
			break;
			
		case 10:
			if (#achievement_enthusiast == 0) {
				#achievement_enthusiast = 1;
				
				announce "━━ 🏅 CONQUISTA: Entusiasta! ━━", bc_self | bc_blue;
				getexp 20000, 10000;
				getitem 512, 20;
			}
			break;
			
		case 50:
			if (#achievement_master == 0) {
				#achievement_master = 1;
				#title_quest_master = 1;
				
				announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_green;
				announce "🏆 CONQUISTA ÉPICA! 🏆", bc_self | bc_green;
				announce "Mestre de Quests!", bc_self | bc_green;
				announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_green;
				
				getexp 100000, 50000;
				getitem 512, 100;
				Zeny += 100000;
				
				announce "━━ " + strcharinfo(0) + " é um Mestre de Quests! ━━", bc_all | bc_blue;
			}
			break;
			
		case 100:
			if (#achievement_legend == 0) {
				#achievement_legend = 1;
				#title_quest_legend = 1;
				
				announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_red;
				announce "★★★ LENDÁRIO! ★★★", bc_all | bc_red;
				announce strcharinfo(0) + " - Lenda das Quests!", bc_all | bc_red;
				announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_red;
				
				getexp 1000000, 500000;
				getitem 512, 500;
				getitem 1101, 1;
				Zeny += 1000000;
			}
			break;
	}
	
	end;
}
```

---

## 🔍 Análise Linha por Linha (Achievement System)

```javascript
#total_quests_complete++;

.@total = #total_quests_complete;
```
**→** **TRACKING GLOBAL:** Variável permanente (#)  
**→** Persiste entre logins  
**→** Base para todos os achievements

```javascript
switch (.@total) {
	case 1:
	case 10:
	case 50:
	case 100:
```
**→** **MILESTONES:** Switch para números específicos  
**→** Eficiente para múltiplos checkpoints  
**→** Fácil de adicionar novos

```javascript
if (#achievement_first_step == 0) {
	#achievement_first_step = 1;
	// Dar recompensa
```
**→** **IMPORTANTE:** Flag para não dar múltiplas vezes  
**→** Sempre verificar antes de recompensar  
**→** Evita exploits

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Recompensar Múltiplas Vezes

```javascript
// ✗ PROBLEMA:
if (#total_quests >= 10) {
	getexp 10000, 5000;
	// Toda vez que checka!
}
```

```javascript
// ✓ CORRETO:
if (#total_quests >= 10 && #achievement_10 == 0) {
	#achievement_10 = 1;  // Flag!
	getexp 10000, 5000;
}
```

---

### Erro 2: Não Dar Feedback

```javascript
// ✗ PROBLEMA:
#achievement_master = 1;
// Player não sabe que desbloqueou!
```

```javascript
// ✓ CORRETO:
#achievement_master = 1;
announce "━━ CONQUISTA: Mestre! ━━", bc_self | bc_blue;
mes "^00FF00Título desbloqueado!^000000";
```

---

### Erro 3: Títulos Sem Tracking

```javascript
// ✗ PROBLEMA:
#title_master = 1;
// Mas não tem sistema para mostrar títulos!
```

```javascript
// ✓ CORRETO:
// Criar NPC para ver títulos:
mes "Títulos:";
if (#title_master) mes "• [Mestre]";
if (#title_legend) mes "• [Lenda]";
```

---

## 🎮 Exercícios Práticos

### Desafio 1: Básico - 5 Achievements por Quantidade

**Objetivo:** Sistema simples de conquistas

**Requisitos:**
- 1, 10, 25, 50, 100 quests
- Recompensas crescentes
- Flags para evitar repetição
- Feedback visual

---

### Desafio 2: Intermediário - Achievements Especiais

**Objetivo:** Conquistas por condições únicas

**Requisitos:**
- "Sem mortes" (50 quests sem morrer)
- "Speedrunner" (10 quests rank S)
- "Socialite" (20 party quests)
- Títulos exclusivos

---

### Desafio 3: Avançado - Sistema Completo com UI

**Objetivo:** Achievement system profissional

**Requisitos:**
- 20+ achievements
- 5+ categorias
- Sistema de pontos
- Níveis de raridade
- UI completa para visualizar
- Títulos equipáveis

---

## 📚 Resumo da Aula

Você aprendeu:

✅ Tracking de **progresso global** (#total)  
✅ **Milestones** com switch  
✅ **Flags** para evitar repetição  
✅ Sistema de **títulos**  
✅ Recompensas épicas  
✅ **Announce** global para legendários  
✅ Categorias de achievements  
✅ Meta-progressão  

### Checklist de Verificação

- [ ] Tracking global funciona?
- [ ] Uso flags para achievements?
- [ ] Feedback de desbloqueio?
- [ ] Títulos implementados?
- [ ] Sistema escalável?

---

## 🔗 Próximos Passos

**Próxima Aula:** [Best Practices - Melhores Práticas](aula-21-best-practices.md)

Na próxima aula você aprenderá:
- Padrões de código
- Convenções de nomenclatura
- Organização de arquivos
- Documentação
- Code review checklist

**Prepare-se para:** Consolidar todo conhecimento!

---

**[→ Próxima Aula: Best Practices](aula-21-best-practices.md)**

[← Aula Anterior: Optimization](aula-19-optimization.md) | [Voltar ao Módulo 7](README.md) | [📚 Índice Geral](../README.md)
