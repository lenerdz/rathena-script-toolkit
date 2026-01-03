# Aula 04: questinfo - Indicadores Visuais nos NPCs

## 🎯 Objetivo da Aula

Dominar o comando `questinfo` para criar indicadores visuais dinâmicos sobre NPCs, melhorando drasticamente a experiência do jogador.

**Duração estimada:** 1h 45min  
**Nível:** Intermediário  
**Pré-requisito:** Aula 03 (Quest Log) completa

---

## 📖 Por Que Isso Importa?

Indicadores visuais são a **descoberta de quests**! Transformam procura em intuição:

**Sem indicadores:**
- ❌ Player tem que clicar em todos os NPCs
- ❌ Não sabe quem tem quest
- ❌ Perde tempo procurando
- ❌ Frustrante e tedioso

**Com indicadores profissionais:**
- ✅ Ícone mostra quest disponível (!)
- ✅ Player vê de longe
- ✅ Navegação intuitiva
- ✅ Experiência como MMO AAA!

### Analogia do Mundo Real

```
SEM INDICADORES:             COM INDICADORES:
┌────────────────────┐      ┌──────────────────────────┐
│ Lojas sem placa    │      │ Lojas com placas         │
│ • Tem que entrar   │  VS  │ • Vê de longe o que é    │
│   em todas         │      │ • Sabe se está aberto    │
│ • Perde tempo      │      │ • Navegação eficiente    │
└────────────────────┘      └──────────────────────────┘
```

**questinfo** = Placas luminosas sobre NPCs!

---

## 💡 Sintaxe e Tipos de Ícones

### Sintaxe Básica

```javascript
questinfo <quest_id>, <icon_type>;

// Mostra ícone sobre o NPC no cliente
```

### Tipos de Ícones Disponíveis

```
ÍCONES DO QUEST SYSTEM:
═══════════════════════

QTYPE_QUEST        → ! amarelo (quest normal disponível)
QTYPE_QUEST2       → ? amarelo (quest normal em progresso)

QTYPE_JOB          → ! verde (job quest disponível)
QTYPE_JOB2         → ? verde (job quest em progresso)

QTYPE_EVENT        → ! laranja (evento disponível)
QTYPE_EVENT2       → ? laranja (evento em progresso)

QTYPE_DAILYQUEST   → ! azul (daily quest)

QTYPE_CLICKME      → ... (clique aqui)
QTYPE_NONE         → (sem ícone)
```

### Visual dos Ícones

```
     !                ?              !              ?
   amarelo          amarelo        verde          verde
  ┌─────┐         ┌─────┐        ┌─────┐        ┌─────┐
  │ NPC │         │ NPC │        │ NPC │        │ NPC │
  └─────┘         └─────┘        └─────┘        └─────┘
QTYPE_QUEST    QTYPE_QUEST2   QTYPE_JOB     QTYPE_JOB2

     !                              !
   laranja                        azul
  ┌─────┐                       ┌─────┐
  │ NPC │                       │ NPC │
  └─────┘                       └─────┘
QTYPE_EVENT                 QTYPE_DAILYQUEST
```

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Básico - Indicador Simples

**Objetivo:** Ícone que aparece quando quest disponível.

```javascript
prontera,150,150,4	script	Simple Quest	4_M_BARBER	{
	// ═══════════════════════════════════════
	// MOSTRAR INDICADOR
	// ═══════════════════════════════════════
	
	.@status = checkquest(60000);
	
	if (.@status == -1 || .@status == 0) {
		// Quest disponível - mostrar !
		questinfo 60000, QTYPE_QUEST;
	}
	
	// ═══════════════════════════════════════
	// LÓGICA DO NPC
	// ═══════════════════════════════════════
	
	mes "[Simple Quest]";
	
	if (.@status == -1) {
		mes "Quer uma quest?";
		next;
		
		if (select("Sim:Não") == 2) {
			mes "Volte depois!";
			close;
		}
		
		setquest 60000;
		questinfo_refresh;  // Atualizar ícone
		
		mes "Quest aceita!";
		close;
		
	} else if (.@status == 1) {
		mes "Complete a quest!";
		close;
		
	} else if (.@status == 2) {
		mes "Quest completa!";
		close;
	}
}
```

---

### Exemplo 2: Intermediário - Indicadores Dinâmicos

**Objetivo:** Ícone muda conforme status (! → ?).

```javascript
//═══════════════════════════════════════════════════════════
// QUEST COM INDICADORES DINÂMICOS
//═══════════════════════════════════════════════════════════

prontera,155,150,4	script	Dynamic Quest	4_F_SISTER	{
	// ═══════════════════════════════════════
	// INDICADOR DINÂMICO
	// ═══════════════════════════════════════
	
	.@status = checkquest(60001);
	
	if (.@status == -1 || .@status == 0) {
		// Quest disponível → ! amarelo
		questinfo 60001, QTYPE_QUEST;
		
	} else if (.@status == 1) {
		// Quest em progresso → ? amarelo
		questinfo 60001, QTYPE_QUEST2;
	}
	// Se completa (2), não mostra nada
	
	// ═══════════════════════════════════════
	// LÓGICA DO NPC
	// ═══════════════════════════════════════
	
	mes "[Dynamic Quest]";
	
	if (.@status == -1) {
		mes "Quest disponível!";
		mes "(Veja o ! sobre mim)";
		next;
		
		if (select("Aceitar:Não") == 2) {
			mes "Volte depois!";
			close;
		}
		
		setquest 60001;
		questinfo_refresh;
		
		mes "Quest aceita!";
		mes "(Agora veja o ? sobre mim)";
		close;
		
	} else if (.@status == 1) {
		mes "Complete a quest!";
		mes "(? indica em progresso)";
		next;
		
		.@hunt = checkquest(60001, HUNTING);
		
		if (.@hunt == 2) {
			getexp 10000, 5000;
			completequest 60001;
			questinfo_refresh;
			
			mes "Quest completa!";
			mes "(Ícone sumiu)";
		} else {
			mes "Continue!";
		}
		
		close;
		
	} else if (.@status == 2) {
		mes "Quest completa!";
		close;
	}
}
```

---

### Exemplo 3: Avançado - Sistema Multi-Ícone com Requisitos

**Objetivo:** NPCs com múltiplos tipos de ícones e validações.

```javascript
//═══════════════════════════════════════════════════════════
// NPC COM MÚLTIPLAS QUESTS E ÍCONES
//═══════════════════════════════════════════════════════════

prontera,160,150,4	script	Multi Quest NPC	4_M_SAGE_C	{
	// ═══════════════════════════════════════
	// INDICADORES COM VALIDAÇÃO
	// ═══════════════════════════════════════
	
	// QUEST 1: Level Quest (normal)
	if (BaseLevel >= 30) {
		.@q1 = checkquest(60010);
		
		if (.@q1 == -1 || .@q1 == 0) {
			questinfo 60010, QTYPE_QUEST;
		} else if (.@q1 == 1) {
			questinfo 60010, QTYPE_QUEST2;
		}
	}
	
	// QUEST 2: Job Quest (verde)
	if (Class == Job_Swordman && BaseLevel >= 40) {
		.@q2 = checkquest(60011);
		
		if (.@q2 == -1 || .@q2 == 0) {
			questinfo 60011, QTYPE_JOB;
		} else if (.@q2 == 1) {
			questinfo 60011, QTYPE_JOB2;
		}
	}
	
	// QUEST 3: Daily (azul)
	.@q3 = checkquest(60012, PLAYTIME);
	
	if (.@q3 != 2) {  // Não está em cooldown
		questinfo 60012, QTYPE_DAILYQUEST;
	}
	
	// ═══════════════════════════════════════
	// LÓGICA DO NPC
	// ═══════════════════════════════════════
	
	mes "[Multi Quest NPC]";
	mes "Tenho várias quests!";
	next;
	
	mes "[Escolha]";
	next;
	
	.@menu$ = "";
	.@opt = 0;
	
	// Construir menu dinâmico
	if (BaseLevel >= 30) {
		.@menu$ += "Level Quest (30+):";
		.@opt++;
	}
	
	if (Class == Job_Swordman && BaseLevel >= 40) {
		.@menu$ += "Job Quest (Swordman):";
		.@opt++;
	}
	
	.@menu$ += "Daily Quest:Sair";
	
	if (.@opt == 0) {
		mes "Você ainda não atende";
		mes "os requisitos de nenhuma quest.";
		close;
	}
	
	.@choice = select(.@menu$);
	
	// Processar escolha...
	mes "Quest selecionada!";
	close;
}
```

---

## 🔍 Análise Linha por Linha (Indicadores)

```javascript
if (BaseLevel >= 30) {
```
**→** **IMPORTANTE:** Só mostra ícone se atende requisito  
**→** Não mostra ! se player não pode fazer

```javascript
	.@q1 = checkquest(60010);
	
	if (.@q1 == -1 || .@q1 == 0) {
		questinfo 60010, QTYPE_QUEST;
```
**→** Quest disponível = ícone !  
**→** -1 (nunca fez) ou 0 (existe mas não ativa)

```javascript
	} else if (.@q1 == 1) {
		questinfo 60010, QTYPE_QUEST2;
```
**→** Quest em progresso = ícone ?

```javascript
questinfo_refresh;
```
**→** **CRÍTICO:** Atualizar ícones após mudanças  
**→** Sem isso, ícone não atualiza até reload

---

## 🎯 Casos de Uso Reais

### Quando Usar Cada Ícone?

✅ **QTYPE_QUEST** (! amarelo)
```javascript
// Quests normais e side quests
questinfo 60000, QTYPE_QUEST;
```

✅ **QTYPE_JOB** (! verde)
```javascript
// Quests relacionadas a classe
if (Class == Job_Knight) {
	questinfo 60010, QTYPE_JOB;
}
```

✅ **QTYPE_EVENT** (! laranja)
```javascript
// Quests de eventos temporários
if ($event_active) {
	questinfo 60020, QTYPE_EVENT;
}
```

✅ **QTYPE_DAILYQUEST** (! azul)
```javascript
// Quests diárias
questinfo 60030, QTYPE_DAILYQUEST;
```

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Mostrar Ícone Sem Validar

```javascript
// ✗ PROBLEMA:
questinfo 60000, QTYPE_QUEST;
// Mostra para todos, mesmo quem não pode fazer
```

```javascript
// ✓ CORRETO:
if (BaseLevel >= 50 && Class == Job_Knight) {
	questinfo 60000, QTYPE_QUEST;
}
```

---

### Erro 2: Esquecer questinfo_refresh

```javascript
// ✗ PROBLEMA:
setquest 60000;
// Ícone não atualiza!
```

```javascript
// ✓ CORRETO:
setquest 60000;
questinfo_refresh;  // Atualizar!
```

---

### Erro 3: Múltiplos Ícones no Mesmo NPC

```javascript
// ✗ PROBLEMA:
questinfo 60000, QTYPE_QUEST;
questinfo 60001, QTYPE_QUEST;
questinfo 60002, QTYPE_QUEST;
// Cliente só mostra 1!
```

```javascript
// ✓ CORRETO:
// Mostrar apenas 1 ícone por vez
if (.@q1 == -1) {
	questinfo 60000, QTYPE_QUEST;
} else if (.@q1 == 2 && .@q2 == -1) {
	questinfo 60001, QTYPE_QUEST;
}
```

---

## 🎮 Exercícios Práticos

### Desafio 1: Básico - Quest com ! e ?

**Objetivo:** NPC com indicador que muda

**Requisitos:**
- ! quando disponível
- ? quando em progresso
- Nada quando completa

---

### Desafio 2: Intermediário - Quest Chain Visual

**Objetivo:** 3 quests sequenciais com indicadores

**Requisitos:**
- Só mostra ícone da próxima quest
- ! para disponível
- ? para progresso

---

### Desafio 3: Avançado - Hub de Quests

**Objetivo:** NPC central com indicador inteligente

**Requisitos:**
- Mostra ! se qualquer quest disponível
- Mostra ? se alguma em progresso
- Menu dinâmico de quests

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **questinfo** - mostra ícone no NPC  
✅ Tipos de ícones: QUEST, JOB, EVENT, DAILY  
✅ **! = disponível, ? = em progresso**  
✅ **questinfo_refresh** - atualizar ícones  
✅ Validação de requisitos antes de mostrar  
✅ Indicadores dinâmicos por status  
✅ Melhor UX com feedback visual  

### Checklist de Verificação

- [ ] Sei usar questinfo?
- [ ] Entendo diferença entre ! e ?
- [ ] Posso criar indicadores dinâmicos?
- [ ] Sei quando usar cada tipo de ícone?
- [ ] Lembro de usar questinfo_refresh?

---

## 🔗 Próximos Passos

**Próxima Aula:** [checkquest Avançado - Flags e Tracking](aula-05-checkquest.md)

Na próxima aula você aprenderá:
- checkquest com HUNTING detalhado
- checkquest com PLAYTIME avançado
- Quest chains complexas
- Múltiplas verificações simultâneas

**Prepare-se para:** Dominar completamente o tracking!

---

**[→ Próxima Aula: checkquest Avançado](aula-05-checkquest.md)**

[← Aula Anterior: Quest Log](aula-03-quest-log.md) | [Voltar ao Módulo 7](README.md) | [📚 Índice Geral](../README.md)
