# Aula 02: Variáveis de Quest - Fundamentos de Tracking

## 🎯 Objetivo da Aula

Dominar o uso de variáveis para armazenar e gerenciar progresso de quests, entendendo tipos, nomenclatura, padrões e boas práticas.

**Duração estimada:** 1h 45min  
**Nível:** Básico-Intermediário  
**Pré-requisito:** Aula 01 (Introdução a Quests) completa

---

## 📖 Por Que Isso Importa?

Variáveis são a **memória das quests**! Sem elas, impossible ter progresso persistente:

**Sem variáveis adequadas:**
- ❌ Progresso perdido ao deslogar
- ❌ Quests resetam sozinhas
- ❌ Impossível ter etapas
- ❌ Experiência frustrante

**Com variáveis corretas:**
- ✅ Progresso salvo permanentemente
- ✅ Quests complexas com etapas
- ✅ Tracking preciso
- ✅ Experiência profissional!

### Analogia do Mundo Real

```
VARIÁVEIS TEMPORÁRIAS:       VARIÁVEIS PERMANENTES:
┌────────────────────┐      ┌──────────────────────────┐
│ Post-it na geladeira│     │ Caderno de anotações     │
│ • Cai e some        │ VS  │ • Sempre disponível      │
│ • Não confiável     │     │ • Histórico completo     │
│ • Perde informação  │     │ • Dados seguros          │
└────────────────────┘      └──────────────────────────┘
```

**Variáveis permanentes** = Banco de dados do personagem!

---

## 💡 Hierarquia de Variáveis para Quests

```
TIPOS DE VARIÁVEIS:
═══════════════════

.@local        → Label (some ao sair do label)
   ↓ NÃO usar para quests!
   
@temporary     → Sessão (some ao deslogar)
   ↓ Evitar para quests!
   
#permanent     → Character (salva no SQL)
   ↓ ✓ IDEAL PARA QUESTS!
   
##account      → Account (todas chars)
   ↓ Para progresso de conta
   
$global        → Server (temporária)
   ↓ Para eventos globais
```

### Quando Usar Cada Uma?

```javascript
// ✓ QUEST PROGRESS (por character)
#main_quest_chapter = 5;
#poring_kills = 23;
#herb_collected = 10;

// ✓ ACCOUNT-WIDE PROGRESS
##tutorial_complete = 1;  // Todas chars já viram tutorial
##first_time = 0;  // Primeira char criada na conta

// ✗ NUNCA para quests normais
@temp_quest = 1;  // Some ao deslogar!
.@local_quest = 1;  // Some ao sair do NPC!
```

---

## 📝 Convenções de Nomenclatura

### Padrão Profissional

```
NOMENCLATURA CLARA:
═══════════════════

FORMATO: #<sistema>_<nome>_<tipo>

Exemplos:
#main_quest_chapter           // Capítulo da quest principal
#side_quest_01_status         // Status da side quest 01
#daily_poring_kills           // Kills diários
#event_participation_count    // Contador de participações
#quest_cooldown_timestamp     // Timestamp de cooldown

EVITAR:
#q1                           // Muito vago
#quest                        // Genérico demais
#x, #temp, #var               // Sem significado
```

### Sufixos Úteis

```javascript
_status      // Estado atual (0, 1, 2, etc.)
_step        // Etapa/passo atual
_count       // Contador (kills, itens, etc.)
_timestamp   // Timestamp (gettimetick)
_cooldown    // Cooldown até poder fazer
_progress    // Progresso percentual
_complete    // Flag booleano (0/1)
```

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Básico - Quest com Estados

**Objetivo:** Quest simples com 3 estados.

```javascript
prontera,150,150,4	script	Herb Collector	4_F_SISTER	{
	mes "[Coletora de Ervas]";
	
	// ═══════════════════════════════════════
	// MÁQUINA DE ESTADOS
	// ═══════════════════════════════════════
	// 0 = Não iniciada
	// 1 = Em progresso (coletando)
	// 2 = Completa
	
	switch (#herb_quest_status) {
	case 0:  // NÃO INICIADA
		mes "Preciso de ervas medicinais!";
		mes " ";
		mes "^FFD700Objetivo:^000000";
		mes "• Coletar 10 Red Herbs";
		mes " ";
		mes "^00FF00Recompensa:^000000";
		mes "• 3,000 EXP";
		mes "• 1,500 Job EXP";
		next;
		
		mes "[Coletora]";
		mes "Pode me ajudar?";
		
		if (select("Aceitar:Recusar") == 2) {
			mes "Volte quando quiser!";
			close;
		}
		
		// Aceitar quest
		#herb_quest_status = 1;
		#herb_collected = 0;  // Inicializar contador
		
		mes "^00FF00Quest aceita!^000000";
		mes "Colete Red Herbs!";
		close;
		
	case 1:  // EM PROGRESSO
		mes "Conseguiu as ervas?";
		next;
		
		// Verificar itens
		.@has = countitem(507);  // Red Herb
		
		mes "[Progresso]";
		mes "Red Herbs: " + .@has + "/10";
		next;
		
		if (.@has < 10) {
			mes "Ainda faltam!";
			mes "Continue coletando!";
			close;
		}
		
		// Itens completos!
		mes "^00FF00Perfeito!^000000";
		mes "Obrigada!";
		next;
		
		// Recompensar
		delitem 507, 10;
		getexp 3000, 1500;
		
		// Marcar como completa
		#herb_quest_status = 2;
		
		mes "^00FF00Quest completa!^000000";
		mes " ";
		mes "Recompensas recebidas!";
		close;
		
	case 2:  // COMPLETA
		mes "Obrigada pelas ervas!";
		mes "Foram muito úteis!";
		close;
	}
}
```

---

### Exemplo 2: Intermediário - Quest com Sub-Etapas

**Objetivo:** Quest com múltiplas etapas sequenciais.

```javascript
//═══════════════════════════════════════════════════════════
// QUEST COM SUB-ETAPAS
//═══════════════════════════════════════════════════════════

prontera,155,150,4	script	Adventure Guide	4_M_BARBER	{
	mes "[Guia de Aventura]";
	
	// ═══════════════════════════════════════
	// SISTEMA DE ETAPAS
	// ═══════════════════════════════════════
	// 0  = Não iniciada
	// 1  = Etapa 1: Falar com Mago
	// 2  = Etapa 2: Coletar cristais
	// 3  = Etapa 3: Retornar para recompensa
	// 99 = Completa
	
	switch (#adventure_quest_step) {
	case 0:  // INÍCIO
		mes "Quer uma grande aventura?";
		mes " ";
		mes "^FFD700Etapas:^000000";
		mes "1. Falar com Mago em Geffen";
		mes "2. Coletar 5 Crystal Blues";
		mes "3. Retornar para recompensa";
		mes " ";
		mes "^00FF00Recompensa:^000000";
		mes "• 10,000 EXP";
		mes "• 5,000 Zeny";
		next;
		
		if (select("Aceitar:Recusar") == 2) {
			mes "Volte quando estiver pronto!";
			close;
		}
		
		#adventure_quest_step = 1;
		#quest_start_time = gettimetick(2);
		
		mes "^00FF00Aventura iniciada!^000000";
		mes " ";
		mes "Vá para Geffen e fale";
		mes "com o Mago no centro!";
		close;
		
	case 1:  // ETAPA 1: IR PARA GEFFEN
		mes "Vá para Geffen!";
		mes "Fale com o Mago lá.";
		mes " ";
		mes "Mapa: geffen";
		mes "Coords: 120, 59";
		close;
		
	case 2:  // ETAPA 2: COLETAR CRISTAIS
		mes "Colete 5 Crystal Blues!";
		mes " ";
		
		.@count = countitem(991);  // Crystal Blue
		mes "Progresso: " + .@count + "/5";
		mes " ";
		
		if (.@count >= 5) {
			mes "^00FF00Cristais coletados!^000000";
			mes "Retorne para recompensa!";
			
			#adventure_quest_step = 3;
		} else {
			mes "Continue coletando!";
		}
		
		close;
		
	case 3:  // ETAPA 3: ENTREGAR
		mes "Trouxe os cristais?";
		next;
		
		if (countitem(991) < 5) {
			mes "Você precisa de 5 Crystal Blues!";
			mes "Você tem: " + countitem(991);
			close;
		}
		
		mes "^00FF00Perfeito!^000000";
		mes "Obrigado pela ajuda!";
		next;
		
		// Recompensar
		delitem 991, 5;
		getexp 10000, 5000;
		Zeny += 5000;
		
		#adventure_quest_step = 99;  // Marcar como completa
		
		// Calcular tempo total
		.@total_time = gettimetick(2) - #quest_start_time;
		.@mins = .@total_time / 60;
		.@secs = .@total_time % 60;
		
		mes "^00FF00AVENTURA COMPLETA!^000000";
		mes " ";
		mes "Tempo total: " + .@mins + "m " + .@secs + "s";
		mes " ";
		mes "Recompensas recebidas!";
		close;
		
	case 99:  // COMPLETA
		mes "Obrigado pela grande ajuda!";
		mes "Foi uma aventura incrível!";
		close;
	}
}

// NPC em Geffen (Etapa 1)
geffen,120,59,4	script	Mage Helper	2_M_MAGE_NPC	{
	mes "[Mago]";
	
	if (#adventure_quest_step == 1) {
		mes "Ah, o Guia te enviou!";
		mes " ";
		mes "Preciso de 5 Crystal Blues!";
		mes "Pode conseguir?";
		next;
		
		mes "[Mago]";
		mes "Você encontra em monstros";
		mes "ou pode comprar na loja!";
		
		// Avançar para etapa 2
		#adventure_quest_step = 2;
		
		mes " ";
		mes "^00FF00Etapa 1 completa!^000000";
		close;
		
	} else if (#adventure_quest_step == 2) {
		mes "Colete os cristais!";
		mes " ";
		mes "Progresso: " + countitem(991) + "/5";
		close;
		
	} else {
		mes "Olá, aventureiro!";
		close;
	}
}
```

---

### Exemplo 3: Avançado - Sistema Multi-Quest com Contadores

**Objetivo:** Gerenciar múltiplas quests com contadores e timestamps.

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA COMPLETO DE VARIÁVEIS DE QUEST
//═══════════════════════════════════════════════════════════

prontera,160,150,4	script	Quest Master	4_M_SAGE_C	{
	mes "[Mestre de Quests]";
	mes "Sistema completo!";
	next;
	
	while (1) {
		mes "[Menu]";
		next;
		
		switch (select("Ver Quests Ativas:Resetar Quests:Debug Info:Sair")) {
		case 1:
			callsub(L_ViewQuests);
			continue;
			
		case 2:
			callsub(L_ResetQuests);
			continue;
			
		case 3:
			callsub(L_DebugInfo);
			continue;
			
		case 4:
			mes "Até mais!";
			close;
		}
	}
	end;

// ═══════════════════════════════════════
// SUB: VER QUESTS ATIVAS
// ═══════════════════════════════════════

L_ViewQuests:
	mes "[Quests Ativas]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	.@active_count = 0;
	
	// QUEST 1: Herb Collection
	if (#herb_quest_status > 0 && #herb_quest_status < 2) {
		mes "^00FF00📜 Coletor de Ervas^000000";
		
		if (#herb_quest_status == 1) {
			.@count = countitem(507);
			mes "  Status: Coletando (" + .@count + "/10)";
		}
		
		mes " ";
		.@active_count++;
	}
	
	// QUEST 2: Monster Hunt
	if (#hunt_quest_step > 0 && #hunt_quest_step < 99) {
		mes "^00FF00⚔️ Caçador de Porings^000000";
		mes "  Status: Etapa " + #hunt_quest_step + "/3";
		mes "  Kills: " + #poring_kills + "/50";
		mes " ";
		.@active_count++;
	}
	
	// QUEST 3: Timed Quest
	if (#timed_quest_active) {
		.@time_left = #quest_deadline - gettimetick(2);
		
		if (.@time_left > 0) {
			mes "^FFFF00⏰ Desafio Temporal^000000";
			
			.@mins = .@time_left / 60;
			.@secs = .@time_left % 60;
			
			mes "  Tempo: " + .@mins + "m " + .@secs + "s";
			mes "  Progresso: " + #timed_kills + "/20";
			mes " ";
			.@active_count++;
		}
	}
	
	// QUEST 4: Daily Quest
	.@today = gettime(DT_DAYOFYEAR);
	
	if (#daily_quest_day == .@today && #daily_quest_complete == 0) {
		mes "^0000FF📅 Quest Diária^000000";
		mes "  Tipo: Coletar Jellopy";
		mes "  Progresso: " + countitem(909) + "/20";
		mes " ";
		.@active_count++;
	}
	
	if (.@active_count == 0) {
		mes "^777777Nenhuma quest ativa.^000000";
		mes " ";
		mes "Fale com NPCs para";
		mes "iniciar quests!";
	} else {
		mes "━━━━━━━━━━━━━━━━━━━━";
		mes "Total: ^00FF00" + .@active_count + "^000000 quest(s)";
	}
	
	next;
	return;

// ═══════════════════════════════════════
// SUB: RESETAR QUESTS
// ═══════════════════════════════════════

L_ResetQuests:
	mes "[⚠️ RESETAR QUESTS]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^FF0000ATENÇÃO!^000000";
	mes "Isso resetará ^FF0000TODAS^000000 as quests!";
	mes "Todo o progresso será ^FF0000PERDIDO^000000!";
	next;
	
	mes "[Confirmação]";
	mes "Tem ^FF0000ABSOLUTA CERTEZA^000000?";
	
	if (select("Sim, resetar tudo:Não, cancelar") == 2) {
		mes "Cancelado.";
		mes "Progresso mantido!";
		next;
		return;
	}
	
	// Resetar todas as variáveis
	#herb_quest_status = 0;
	#hunt_quest_step = 0;
	#poring_kills = 0;
	#timed_quest_active = 0;
	#quest_deadline = 0;
	#timed_kills = 0;
	#daily_quest_day = 0;
	#daily_quest_complete = 0;
	
	mes "^00FF00Quests resetadas!^000000";
	mes " ";
	mes "Todas as variáveis foram limpas.";
	
	announce "━━ Quests resetadas ━━", bc_self | bc_yellow;
	
	next;
	return;

// ═══════════════════════════════════════
// SUB: DEBUG INFO
// ═══════════════════════════════════════

L_DebugInfo:
	mes "[🔍 Debug - Variáveis]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	mes "^FFD700Herb Quest:^000000";
	mes "• Status: " + #herb_quest_status;
	mes "• Red Herbs: " + countitem(507);
	mes " ";
	
	mes "^FFD700Hunt Quest:^000000";
	mes "• Step: " + #hunt_quest_step;
	mes "• Kills: " + #poring_kills;
	mes " ";
	
	mes "^FFD700Timed Quest:^000000";
	mes "• Active: " + #timed_quest_active;
	
	if (#timed_quest_active) {
		.@left = #quest_deadline - gettimetick(2);
		mes "• Time Left: " + (.@left > 0 ? .@left + "s" : "EXPIRADO");
		mes "• Kills: " + #timed_kills;
	}
	
	mes " ";
	mes "^FFD700Daily Quest:^000000";
	mes "• Today: " + gettime(DT_DAYOFYEAR);
	mes "• Last Day: " + #daily_quest_day;
	mes "• Complete: " + #daily_quest_complete;
	
	next;
	return;
}
```

---

## 🔍 Análise Linha por Linha (Quest com Etapas)

```javascript
switch (#adventure_quest_step) {
```
**→** Máquina de estados baseada na variável de step

```javascript
case 0:  // NÃO INICIADA
	// ... oferecer quest ...
	#adventure_quest_step = 1;
```
**→** Avança de 0 → 1 ao aceitar

```javascript
case 1:  // ETAPA 1
	// ... instrução da etapa ...
	close;
```
**→** **IMPORTANTE:** Cada etapa é um `case` separado  
**→** Facilita manutenção e debugging

```javascript
#quest_start_time = gettimetick(2);
```
**→** Salva timestamp do início  
**→** Usado para calcular tempo total no final

```javascript
case 99:  // COMPLETA
```
**→** Convenção: 99 = completa  
**→** Permite adicionar novas etapas (10, 11, 12...) sem conflito

---

## 🎯 Padrões de Estado Comuns

### Padrão 1: Estados Simples (0, 1, 2)

```javascript
// 0 = Não iniciada
// 1 = Em progresso
// 2 = Completa

if (#quest_status == 0) { /* oferecer */ }
else if (#quest_status == 1) { /* verificar */ }
else if (#quest_status == 2) { /* já completa */ }
```

### Padrão 2: Etapas Numeradas (0, 1, 2, 3..., 99)

```javascript
// 0  = Não iniciada
// 1  = Etapa 1
// 2  = Etapa 2
// 3  = Etapa 3
// ...
// 99 = Completa

switch (#quest_step) {
case 0: /* início */ break;
case 1: /* etapa 1 */ break;
case 2: /* etapa 2 */ break;
case 99: /* completa */ break;
}
```

### Padrão 3: Bits/Flags

```javascript
// Usar bits para sub-objetivos paralelos
// Bit 0: Matou boss
// Bit 1: Coletou item
// Bit 2: Falou com NPC

if (#quest_flags & 1) { /* boss morto */ }
if (#quest_flags & 2) { /* item coletado */ }
if (#quest_flags & 4) { /* NPC falado */ }

// Todos completos = 7 (1+2+4)
if (#quest_flags == 7) { /* tudo completo! */ }
```

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Usar Variável Temporária

```javascript
// ✗ PROBLEMA:
@quest_status = 1;  // Some ao deslogar!
// Player perde progresso
```

```javascript
// ✓ CORRETO:
#quest_status = 1;  // Salva no SQL
```

---

### Erro 2: Reusar Variável para Múltiplas Quests

```javascript
// ✗ PROBLEMA:
#quest_status = 1;  // Quest A
#quest_status = 2;  // Quest B sobrescreve!
```

```javascript
// ✓ CORRETO:
#quest_a_status = 1;
#quest_b_status = 2;
```

---

### Erro 3: Não Validar Valor

```javascript
// ✗ PROBLEMA:
if (#quest_status == 1) { }
// E se for corrompido e vale 999?
```

```javascript
// ✓ CORRETO:
if (#quest_status < 0 || #quest_status > 99) {
	#quest_status = 0;  // Reset
}
```

---

## 🎮 Exercícios Práticos

### Desafio 1: Básico - Quest com Contador

**Objetivo:** Quest de coletar 30 Jellopy

**Requisitos:**
- Variável de status (0/1/2)
- Contador não necessário (usar countitem)
- 3 estados claros

---

### Desafio 2: Intermediário - Quest com 5 Etapas

**Objetivo:** Quest sequencial com 5 steps

**Requisitos:**
- Etapas 1-5 numeradas
- Cada etapa tem objetivo diferente
- Etapa 99 = completa

---

### Desafio 3: Avançado - Quest com Bits

**Objetivo:** Quest com 4 objetivos paralelos

**Requisitos:**
- Usar bits (1, 2, 4, 8)
- Objetivos podem ser feitos em qualquer ordem
- Completa quando todos os bits setados

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **# = permanente** (ideal para quests)  
✅ Nomenclatura clara e consistente  
✅ **Padrões de estado:** simples, etapas, bits  
✅ Máquina de estados com `switch`  
✅ Contadores de progresso  
✅ Timestamps para timing  
✅ Validação de valores  
✅ Debug e reset de variáveis  

### Checklist de Verificação

- [ ] Sei diferença entre @ e #?
- [ ] Entendo nomenclatura clara?
- [ ] Posso criar máquina de estados?
- [ ] Sei usar contadores?
- [ ] Entendo pattern de etapas?
- [ ] Posso debugar variáveis?

---

## 🔗 Próximos Passos

**Próxima Aula:** [Quest Log Básico - Sistema Oficial](aula-03-quest-log.md)

Na próxima aula você aprenderá:
- Sistema oficial de Quest Log
- setquest, completequest, erasequest
- Integração com Alt+U do cliente
- Tracking visual de progresso

**Prepare-se para:** Usar o sistema nativo do rAthena!

---

**[→ Próxima Aula: Quest Log](aula-03-quest-log.md)**

[← Aula Anterior: Introdução a Quests](aula-01-introducao-quests.md) | [Voltar ao Módulo 7](README.md) | [📚 Índice Geral](../README.md)
