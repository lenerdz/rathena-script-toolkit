# Aula 09: addtimer Avançado - Técnicas Complexas

## 🎯 Objetivo da Aula

Dominar técnicas avançadas com `addtimer`: timers recursivos complexos, sistemas coordenados, combos, chains e timers pausáveis para criar mecânicas sofisticadas.

**Duração estimada:** 2h  
**Nível:** Avançado  
**Pré-requisito:** Aula 08 (addtimer básico) completa

---

## 📖 Por Que Isso Importa?

Timers avançados permitem criar **mecânicas de gameplay únicas**:

**Timers simples:**
- ✓ Buff por X segundos
- ✓ Cooldown básico

**Timers avançados:**
- ✅ Combos com janelas de tempo
- ✅ Chain events sequenciais
- ✅ Timers que pausam/resumem
- ✅ Múltiplos timers coordenados
- ✅ Sistemas complexos e dinâmicos!

### Analogia do Mundo Real

```
TIMER SIMPLES:               TIMER AVANÇADO:
┌────────────────┐           ┌────────────────────────┐
│ Alarme fixo    │           │ Pomodoro Timer         │
│ Toca em 5min   │     VS    │ - 25min trabalho       │
│ Fim            │           │ - 5min pausa           │
└────────────────┘           │ - Repetir 4x           │
                             │ - Pausa longa          │
                             │ - Pausável/Resumível   │
                             └────────────────────────┘
```

**Timers Avançados** = Mecânicas complexas e interativas!

---

## 💡 Timer Recursivo - Conceito

Timer recursivo é quando um label **reagenda a si mesmo**, criando loop:

```
FLUXO RECURSIVO
===============

OnStart:
    @counter = 0;
    addtimer 1000, "NPC::OnRecursive";
    end;

OnRecursive:
    @counter++;
    announce "Iteração: " + @counter, bc_self;
    
    if (@counter < 10) {
        addtimer 1000, "NPC::OnRecursive";  ← RECURSÃO!
    } else {
        announce "Completo!", bc_self;
    }
    end;

RESULTADO:
• OnRecursive executa
• Se @counter < 10, agenda si mesmo novamente
• Loop continua até condição parar
```

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Intermediário - Sistema de Combo

**Objetivo:** Combo que aumenta com kills rápidos.

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE COMBO COM TIMER
//═══════════════════════════════════════════════════════════

-	script	ComboSystem	-1,{
end;

OnNPCKillEvent:
	// ═══════════════════════════════════════
	// INICIAR OU INCREMENTAR COMBO
	// ═══════════════════════════════════════
	
	if (!@combo_active) {
		// Iniciar novo combo
		@combo_active = 1;
		@combo_count = 1;
		@combo_window_end = gettimetick(2) + 5;  // 5 segundos de janela
		
		announce "━━ COMBO STARTED! ━━", bc_self | bc_yellow;
		
		// Timer para resetar combo
		addtimer 5000, "ComboSystem::OnComboReset";
		
	} else {
		// Incrementar combo existente
		@combo_count++;
		@combo_window_end = gettimetick(2) + 5;  // Renovar janela
		
		// IMPORTANTE: Cancelar timer antigo e criar novo
		deltimer "ComboSystem::OnComboReset";
		addtimer 5000, "ComboSystem::OnComboReset";
		
		// Anúncio especial para combos altos
		if (@combo_count % 5 == 0) {
			announce "★━━ COMBO: x" + @combo_count + "! ━━★", bc_self | bc_red;
			specialeffect2 EF_LORD;
			
			// Bônus por combo alto
			.@bonus = @combo_count * 200;
			getexp .@bonus, .@bonus / 2;
			
		} else {
			announce "━━ COMBO: x" + @combo_count + " ━━", bc_self | bc_yellow;
		}
	}
	
	// ═══════════════════════════════════════
	// APLICAR BÔNUS DE COMBO
	// ═══════════════════════════════════════
	
	// Multiplicador de EXP baseado no combo
	.@multiplier = 100 + (@combo_count * 10);  // +10% por combo
	if (.@multiplier > 300) .@multiplier = 300;  // Max 300%
	
	dispbottom "Multiplicador de Combo: " + .@multiplier + "%";
	
	end;

OnComboReset:
	// Verificar se realmente deve resetar
	if (@combo_window_end <= gettimetick(2)) {
		// Tempo esgotado - resetar combo
		
		if (@combo_count >= 10) {
			announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_green;
			announce "  COMBO FINALIZADO!", bc_self | bc_green;
			announce "  Total: x" + @combo_count, bc_self | bc_green;
			announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_green;
			
			// Recompensa final
			.@reward = @combo_count * 500;
			getexp .@reward, .@reward / 2;
			
			announce "Bônus Final: " + .@reward + " EXP!", bc_self | bc_green;
		} else {
			announce "Combo perdido: x" + @combo_count, bc_self | bc_red;
		}
		
		@combo_active = 0;
		@combo_count = 0;
	}
	
	end;
}

// NPC para testar combo
prontera,150,150,4	script	Combo Tester	4_M_BARBER	{
	mes "[Teste de Combo]";
	mes " ";
	
	if (@combo_active) {
		.@remaining = @combo_window_end - gettimetick(2);
		
		mes "Combo Ativo: ^FF0000x" + @combo_count + "^000000";
		mes "Janela: ^0000FF" + .@remaining + "s^000000";
	} else {
		mes "Nenhum combo ativo";
	}
	
	next;
	
	mes "Simular um kill?";
	next;
	
	if (select("Sim:Não") == 1) {
		mes "Kill!";
		close2;
		
		donpcevent "ComboSystem::OnNPCKillEvent";
		end;
	}
	
	close;
}
```

**Recursos:**
- Janela de tempo renovável
- Cancelar e reagendar timer
- Multiplicador crescente
- Recompensa por combo alto

---

### Exemplo 2: Avançado - Chain Timer System

**Objetivo:** Eventos encadeados com timers.

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE CHAIN TIMERS
//═══════════════════════════════════════════════════════════

-	script	ChainTimerSystem	-1,{
end;

OnStartChain:
	// Recebe: @chain_type (1=buff, 2=heal, 3=mixed)
	
	@chain_active = 1;
	@chain_step = 0;
	@chain_type = (@chain_type > 0 ? @chain_type : 1);
	@chain_start_time = gettimetick(2);
	
	announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_blue;
	announce "  ⚡ CHAIN EVENT!", bc_self | bc_blue;
	announce "  Tipo: " + @chain_type, bc_self | bc_blue;
	announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_blue;
	
	// Iniciar primeira etapa
	addtimer 2000, "ChainTimerSystem::OnChainStep";
	
	end;

OnChainStep:
	if (!@chain_active) {
		end;
	}
	
	@chain_step++;
	
	announce "Etapa: " + @chain_step + "/5", bc_self | bc_yellow;
	
	// ═══════════════════════════════════════
	// EXECUTAR EFEITO DA ETAPA
	// ═══════════════════════════════════════
	
	switch (@chain_type) {
	case 1:
		// Buff chain
		sc_start SC_BLESSING, 10000, @chain_step * 2;
		sc_start SC_INCREASEAGI, 10000, @chain_step * 2;
		dispbottom "Buff Level: " + (@chain_step * 2);
		break;
		
	case 2:
		// Heal chain
		percentheal 10 * @chain_step, 10 * @chain_step;
		dispbottom "Heal: +" + (10 * @chain_step) + "% HP/SP";
		break;
		
	case 3:
		// Mixed chain
		if (@chain_step % 2 == 1) {
			// Ímpar = buff
			sc_start SC_CONCENTRATION, 10000, @chain_step;
			dispbottom "Buff aplicado!";
		} else {
			// Par = heal
			percentheal 15, 15;
			dispbottom "Heal: +15% HP/SP";
		}
		break;
	}
	
	// Efeito visual
	specialeffect2 EF_ENHANCE;
	
	// ═══════════════════════════════════════
	// CONTINUAR OU FINALIZAR
	// ═══════════════════════════════════════
	
	if (@chain_step < 5) {
		// Próxima etapa
		.@delay = 2000 + (@chain_step * 500);  // Delay crescente
		addtimer .@delay, "ChainTimerSystem::OnChainStep";
		
	} else {
		// Chain completo
		addtimer 2000, "ChainTimerSystem::OnChainComplete";
	}
	
	end;

OnChainComplete:
	.@duration = gettimetick(2) - @chain_start_time;
	
	announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_green;
	announce "  ✓ CHAIN COMPLETO!", bc_self | bc_green;
	announce "  Duração: " + .@duration + "s", bc_self | bc_green;
	announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_green;
	
	// Recompensa final
	getexp 50000, 25000;
	getitem 512, 20;
	
	specialeffect2 EF_MAXPOWER;
	
	@chain_active = 0;
	@chain_step = 0;
	
	end;
}

prontera,155,150,4	script	Chain Starter	4_F_SISTER	{
	mes "[Chain Timer]";
	mes "Iniciar sequência de timers!";
	next;
	
	if (@chain_active) {
		mes "Chain já ativo!";
		mes "Etapa: " + @chain_step + "/5";
		close;
	}
	
	mes "Escolha o tipo de chain:";
	next;
	
	switch (select("Buff Chain:Heal Chain:Mixed Chain:Cancelar")) {
	case 1: @chain_type = 1; break;
	case 2: @chain_type = 2; break;
	case 3: @chain_type = 3; break;
	case 4:
		mes "Cancelado!";
		close;
	}
	
	mes "Chain iniciado!";
	close2;
	
	donpcevent "ChainTimerSystem::OnStartChain";
	
	end;
}
```

---

### Exemplo 3: Expert - Timer Pausável

**Objetivo:** Timer que pode pausar e resumir.

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE TIMER PAUSÁVEL
//═══════════════════════════════════════════════════════════

prontera,160,150,4	script	Pausable Timer	4_M_SAGE_C	{
	mes "[Timer Pausável]";
	mes " ";
	
	// ═══════════════════════════════════════
	// VERIFICAR STATUS
	// ═══════════════════════════════════════
	
	if (@ptimer_active) {
		.@now = gettimetick(2);
		
		if (@ptimer_paused) {
			// Pausado
			mes "Status: ^FF0000PAUSADO^000000";
			mes " ";
			mes "Tempo restante: " + @ptimer_remaining + "s";
			
		} else {
			// Rodando
			.@elapsed = .@now - @ptimer_start;
			.@remaining = @ptimer_duration - .@elapsed;
			
			mes "Status: ^00FF00RODANDO^000000";
			mes " ";
			mes "Tempo restante: " + .@remaining + "s";
		}
	} else {
		mes "Nenhum timer ativo";
	}
	
	next;
	
	// ═══════════════════════════════════════
	// MENU DE AÇÕES
	// ═══════════════════════════════════════
	
	if (!@ptimer_active) {
		// Iniciar novo timer
		mes "Iniciar timer de quantos segundos?";
		next;
		
		input .@seconds;
		
		if (.@seconds <= 0 || .@seconds > 300) {
			mes "Tempo inválido! (1-300)";
			close;
		}
		
		mes "Timer iniciado: " + .@seconds + "s";
		close2;
		
		// Iniciar timer
		@ptimer_active = 1;
		@ptimer_paused = 0;
		@ptimer_start = gettimetick(2);
		@ptimer_duration = .@seconds;
		@ptimer_remaining = .@seconds;
		
		// Agendar fim
		addtimer .@seconds * 1000, strnpcinfo(3) + "::OnTimerEnd";
		
		end;
		
	} else if (@ptimer_paused) {
		// Timer pausado - pode resumir ou cancelar
		switch (select("Resumir:Cancelar")) {
		case 1:
			// Resumir
			mes "Timer resumido!";
			close2;
			
			@ptimer_paused = 0;
			@ptimer_start = gettimetick(2);
			
			// Reagendar com tempo restante
			addtimer @ptimer_remaining * 1000, strnpcinfo(3) + "::OnTimerEnd";
			
			end;
			
		case 2:
			// Cancelar
			@ptimer_active = 0;
			@ptimer_paused = 0;
			
			mes "Timer cancelado!";
			close;
		}
		
	} else {
		// Timer rodando - pode pausar ou cancelar
		switch (select("Pausar:Cancelar")) {
		case 1:
			// Pausar
			mes "Timer pausado!";
			close2;
			
			// Cancelar timer atual
			deltimer strnpcinfo(3) + "::OnTimerEnd";
			
			// Calcular tempo restante
			.@now = gettimetick(2);
			.@elapsed = .@now - @ptimer_start;
			@ptimer_remaining = @ptimer_duration - .@elapsed;
			
			@ptimer_paused = 1;
			
			dispbottom "Tempo restante salvo: " + @ptimer_remaining + "s";
			
			end;
			
		case 2:
			// Cancelar
			deltimer strnpcinfo(3) + "::OnTimerEnd";
			
			@ptimer_active = 0;
			@ptimer_paused = 0;
			
			mes "Timer cancelado!";
			close;
		}
	}
	
	close;

OnTimerEnd:
	// Verificar se não foi pausado
	if (!@ptimer_paused) {
		@ptimer_active = 0;
		
		announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_green;
		announce "  ⏰ TIMER COMPLETO!", bc_self | bc_green;
		announce "  Duração: " + @ptimer_duration + "s", bc_self | bc_green;
		announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_green;
		
		// Recompensa
		getexp 10000, 5000;
		specialeffect2 EF_ENHANCE;
	}
	
	end;
}
```

---

## 🔍 Análise Linha por Linha (Combo com Reset)

```javascript
deltimer "ComboSystem::OnComboReset";
```
**→** **CRÍTICO:** Remove timer antigo antes de adicionar novo  
**→** Previne múltiplos timers de reset simultâneos

```javascript
addtimer 5000, "ComboSystem::OnComboReset";
```
**→** Adiciona novo timer de 5 segundos  
**→** Efeito: "renova" a janela de combo

```javascript
@combo_window_end = gettimetick(2) + 5;
```
**→** Atualiza timestamp de fim da janela  
**→** Usado para verificação no OnComboReset

```javascript
if (@combo_window_end <= gettimetick(2)) {
```
**→** Verifica se janela realmente expirou  
**→** Proteção contra race conditions

---

## 🎯 Casos de Uso Reais

### Quando Usar Timers Avançados?

✅ **Combos de Ação**
```javascript
// Kills rápidos = combo maior
```

✅ **Quick Time Events**
```javascript
// Player deve agir em janela de tempo
```

✅ **Sistemas de Fases**
```javascript
// Chain timers para eventos multi-fase
```

✅ **Mecânicas Pausáveis**
```javascript
// Minigames que pausam
```

✅ **Cooldowns Coordenados**
```javascript
// Múltiplas habilidades sincronizadas
```

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Não Cancelar Timer ao Renovar

```javascript
// ✗ PROBLEMA:
addtimer 5000, "NPC::OnReset";
// ... depois ...
addtimer 5000, "NPC::OnReset";
// Agora tem 2 timers!
```

```javascript
// ✓ CORRETO:
deltimer "NPC::OnReset";  // Cancelar antigo
addtimer 5000, "NPC::OnReset";  // Novo timer
```

---

### Erro 2: Timer Pausável Sem Salvar Tempo Restante

```javascript
// ✗ PROBLEMA:
deltimer "NPC::OnEnd";
@paused = 1;
// Perdeu o tempo restante!
```

```javascript
// ✓ CORRETO:
.@elapsed = gettimetick(2) - @start_time;
@remaining = @duration - .@elapsed;

deltimer "NPC::OnEnd";
@paused = 1;

// Ao resumir:
addtimer @remaining * 1000, "NPC::OnEnd";
```

---

## 🎮 Exercícios Práticos

### Desafio 1: Básico - Contador Regressivo Recursivo

**Objetivo:** Countdown de 10 até 0

**Requisitos:**
- Anunciar cada segundo
- Timer recursivo
- Efeito especial ao chegar em 0

---

### Desafio 2: Intermediário - Sistema de Phases

**Objetivo:** Evento com 3 fases temporais

**Requisitos:**
- Fase 1 (30s): Spawnar mobs comuns
- Fase 2 (30s): Spawnar mobs élite
- Fase 3 (60s): Boss fight
- Chain timers entre fases

---

### Desafio 3: Avançado - Quick Time Event System

**Objetivo:** QTE com múltiplas janelas

**Requisitos:**
- Player deve pressionar NPC em janela de 2s
- 5 QTEs seguidos
- Falhar = reinicia do começo
- Sucesso = recompensa grande

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **Timers recursivos** = reagendar si mesmo  
✅ **Combo system** = janela renovável  
✅ **deltimer + addtimer** = renovar timer  
✅ **Chain timers** = eventos sequenciais  
✅ **Timer pausável** = salvar tempo restante  
✅ **Múltiplos timers coordenados**  
✅ **Verificações de race conditions**  

### Checklist de Verificação

- [ ] Sei criar timer recursivo?
- [ ] Entendo combo com janela renovável?
- [ ] Posso implementar chain timers?
- [ ] Sei pausar e resumir timers?
- [ ] Entendo quando cancelar timers?

---

## 🔗 Próximos Passos

**Próxima Aula:** [initnpctimer - Timers de NPC](aula-10-initnpctimer.md)

Na próxima aula você aprenderá:
- `initnpctimer` para timers independentes
- `OnTimer<tempo>` labels especiais
- Timers de NPC vs timers de player
- Auto-events periódicos
- Countdown de manutenção

**Prepare-se para:** Criar automações server-wide!

---

**[→ Próxima Aula: initnpctimer](aula-10-initnpctimer.md)**

[← Aula Anterior: addtimer Básico](aula-08-addtimer.md) | [Voltar ao Módulo 6](README.md) | [📚 Índice Geral](../README.md)
