# Aula 10: initnpctimer - Timers de NPC

## 🎯 Objetivo da Aula

Dominar `initnpctimer` e NPC Timers para criar sistemas automáticos independentes de jogadores: auto-events, spawns periódicos, countdowns de manutenção e automações server-wide.

**Duração estimada:** 2h  
**Nível:** Intermediário-Avançado  
**Pré-requisito:** Aulas 08-09 (addtimer) completas

---

## 📖 Por Que Isso Importa?

NPC Timers são **essenciais para automação**! Diferente de `addtimer` (por jogador), NPC Timers rodam **independentemente**:

**Sem NPC Timers:**
- ❌ Eventos manuais (GM precisa iniciar)
- ❌ Spawns inconsistentes
- ❌ Sem countdowns automáticos
- ❌ Servidor "morto" sem atividade

**Com NPC Timers:**
- ✅ Auto-events periódicos
- ✅ Spawns programados
- ✅ Countdowns de manutenção
- ✅ Relógio do servidor
- ✅ Automação profissional!

### Analogia do Mundo Real

```
addtimer (Player):           initnpctimer (NPC):
┌────────────────────┐      ┌──────────────────────────┐
│ Timer do celular   │      │ Sistema de irrigação     │
│ Cada pessoa tem o  │  VS  │ Funciona sozinho         │
│ seu próprio        │      │ Rega jardim a cada 6h    │
│ Desliga se dormir  │      │ 24/7, independente       │
└────────────────────┘      └──────────────────────────┘
```

**NPC Timer** = Automação independente do servidor!

---

## 💡 O Que é initnpctimer?

`initnpctimer` inicia um timer **do próprio NPC**, independente de jogadores, com labels especiais `OnTimer<tempo>`.

### Fluxo de Funcionamento

```
FLUXO DE NPC TIMER
==================

OnInit:
    initnpctimer;  ← Inicia timer
    end;

┌────────────────────────────┐
│ Timer do NPC começa        │
│ Contador: 0ms              │
└──────────┬─────────────────┘
           ↓ (após 1000ms)
┌────────────────────────────┐
│ OnTimer1000: executa       │ ← Label automático
└──────────┬─────────────────┘
           ↓ (após 5000ms total)
┌────────────────────────────┐
│ OnTimer5000: executa       │
└──────────┬─────────────────┘
           ↓ (continua...)
```

**Importante:** Timer é do NPC, não do player!

---

## 📝 Comandos de NPC Timer

```javascript
// Iniciar/Reiniciar timer do zero
initnpctimer;

// Continuar timer pausado (mantém contador)
startnpctimer;

// Pausar timer (mantém contador)
stopnpctimer;

// Definir tempo manualmente (em ms)
setnpctimer 0;
setnpctimer 5000;  // Pular para 5 segundos

// Obter informações do timer
getnpctimer(tipo);
  // 0 = tempo atual (ms)
  // 1 = status (0=parado, 1=rodando)
  // 2 = número de labels OnTimer
```

### Labels Especiais

```javascript
OnTimer1000:    // Executa após 1 segundo
OnTimer5000:    // Executa após 5 segundos
OnTimer60000:   // Executa após 1 minuto
OnTimer300000:  // Executa após 5 minutos
```

**IMPORTANTE:** Tempo é em **milissegundos** e **cumulativo**!

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Básico - Relógio do Servidor

**Objetivo:** Anunciar horas cheias automaticamente.

```javascript
//═══════════════════════════════════════════════════════════
// RELÓGIO DO SERVIDOR
//═══════════════════════════════════════════════════════════

-	script	ServerClock	-1,{
end;

OnInit:
	debugmes "[CLOCK] Relógio do servidor inicializado";
	
	// Iniciar timer
	initnpctimer;
	end;

OnTimer60000:  // A cada 1 minuto (60000ms)
	// Pegar hora e minuto atuais
	.@hour = gettime(DT_HOUR);
	.@minute = gettime(DT_MINUTE);
	
	// ═══════════════════════════════════════
	// ANUNCIAR HORAS CHEIAS
	// ═══════════════════════════════════════
	
	if (.@minute == 0) {
		announce "⏰ Agora são " + .@hour + ":00", bc_all | bc_blue;
		
		debugmes "[CLOCK] Hora cheia: " + .@hour + ":00";
	}
	
	// ═══════════════════════════════════════
	// EVENTOS ESPECIAIS POR HORÁRIO
	// ═══════════════════════════════════════
	
	if (.@hour == 12 && .@minute == 0) {
		announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_all;
		announce "  🌞 MEIO-DIA!", bc_all;
		announce "  Bônus de EXP: +10%", bc_all;
		announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_all;
		
		// Ativar bônus de meio-dia
		$midday_bonus = 1;
	}
	
	if (.@hour == 0 && .@minute == 0) {
		announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_all;
		announce "  🌙 MEIA-NOITE!", bc_all;
		announce "  Novo dia começou!", bc_all;
		announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_all;
		
		// Resetar bônus diários
		$midday_bonus = 0;
	}
	
	// ═══════════════════════════════════════
	// REINICIAR TIMER
	// ═══════════════════════════════════════
	
	// IMPORTANTE: Reiniciar para continuar loop
	initnpctimer;
	end;
}
```

**Recursos:**
- Loop infinito com `initnpctimer`
- Anúncios automáticos
- Eventos por horário
- Independente de jogadores

---

### Exemplo 2: Intermediário - Auto-Event System

**Objetivo:** Evento automático a cada hora com avisos.

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE AUTO-EVENT
//═══════════════════════════════════════════════════════════

-	script	AutoEventTimer	-1,{
end;

OnInit:
	// ═══════════════════════════════════════
	// CONFIGURAÇÕES
	// ═══════════════════════════════════════
	
	.event_interval = 3600;  // 1 hora (segundos)
	.event_duration = 600;   // 10 minutos
	.event_map$ = "prontera";
	.event_mob_id = 1002;
	.event_mob_amount = 50;
	
	debugmes "[AUTO-EVENT] Sistema inicializado";
	debugmes "[AUTO-EVENT] Intervalo: " + .event_interval + "s (" + (.event_interval/60) + " minutos)";
	debugmes "[AUTO-EVENT] Duração: " + .event_duration + "s (" + (.event_duration/60) + " minutos)";
	
	// Iniciar timer
	initnpctimer;
	end;

// ═══════════════════════════════════════
// AVISOS ANTES DO EVENTO
// ═══════════════════════════════════════

OnTimer3300000:  // 55 minutos (3600 - 300 segundos = 5 min antes)
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all;
	announce "  Auto-Event em 5 minutos!", bc_all;
	announce "  Local: " + .event_map$, bc_all;
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all;
	
	debugmes "[AUTO-EVENT] Aviso: 5 minutos";
	end;

OnTimer3540000:  // 59 minutos (1 min antes)
	announce "⏰ Auto-Event em 1 minuto!", bc_all | bc_yellow;
	
	debugmes "[AUTO-EVENT] Aviso: 1 minuto";
	end;

OnTimer3570000:  // 59:30 (30 seg antes)
	announce "⏰ Auto-Event em 30 segundos!", bc_all | bc_yellow;
	end;

OnTimer3590000:  // 59:50 (10 seg antes)
	announce "⏰ Auto-Event em 10 segundos!", bc_all | bc_red;
	end;

// ═══════════════════════════════════════
// INÍCIO DO EVENTO
// ═══════════════════════════════════════

OnTimer3600000:  // 1 hora exata (60 minutos)
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all;
	announce "  🎉 AUTO-EVENT INICIADO!", bc_all;
	announce "  Local: " + .event_map$, bc_all;
	announce "  Duração: " + (.event_duration/60) + " minutos", bc_all;
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all;
	
	// Marcar evento ativo
	$auto_event_active = 1;
	$auto_event_map$ = .event_map$;
	
	// Spawnar monstros especiais
	monster .event_map$, 0, 0, "Event Monster", .event_mob_id, .event_mob_amount, "AutoEventTimer::OnEventMobKilled";
	
	debugmes "[AUTO-EVENT] Evento iniciado";
	debugmes "[AUTO-EVENT] Spawned: " + .event_mob_amount + "x " + .event_mob_id + " em " + .event_map$;
	end;

// ═══════════════════════════════════════
// AVISOS DURANTE O EVENTO
// ═══════════════════════════════════════

OnTimer3900000:  // 1h 5min (5 min restantes do evento)
	announce "⏰ Auto-Event termina em 5 minutos!", bc_all | bc_yellow;
	
	debugmes "[AUTO-EVENT] Aviso fim: 5 minutos";
	end;

OnTimer4140000:  // 1h 9min (1 min restante)
	announce "⏰ Auto-Event termina em 1 minuto!", bc_all | bc_red;
	
	debugmes "[AUTO-EVENT] Aviso fim: 1 minuto";
	end;

// ═══════════════════════════════════════
// FIM DO EVENTO
// ═══════════════════════════════════════

OnTimer4200000:  // 1h 10min (fim do evento)
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all;
	announce "  🏆 AUTO-EVENT FINALIZADO!", bc_all;
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all;
	
	// Desmarcar evento
	$auto_event_active = 0;
	
	// Limpar monstros restantes
	killmonster .event_map$, "AutoEventTimer::OnEventMobKilled";
	
	debugmes "[AUTO-EVENT] Evento finalizado";
	
	// ═══════════════════════════════════════
	// REINICIAR TIMER PARA PRÓXIMO EVENTO
	// ═══════════════════════════════════════
	
	initnpctimer;
	
	debugmes "[AUTO-EVENT] Timer reiniciado para próximo evento";
	end;

OnEventMobKilled:
	// Mob do evento morto
	// Dar recompensa aumentada
	getexp 10000, 5000;
	dispbottom "Event Monster Kill: +10,000 EXP!";
	end;
}
```

**Recursos:**
- Loop infinito automático
- Avisos progressivos (5min, 1min, 30s, 10s)
- Spawn de monstros
- Cleanup automático
- Reinicia sozinho

---

### Exemplo 3: Avançado - Sistema de Manutenção

**Objetivo:** Countdown de manutenção programada com avisos.

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE COUNTDOWN DE MANUTENÇÃO
//═══════════════════════════════════════════════════════════

-	script	MaintenanceSystem	-1,{
end;

OnStartCountdown:
	// Acionado via GM command ou schedule
	
	.countdown_duration = 600;  // 10 minutos
	.countdown_start = gettimetick(2);
	
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all;
	announce "  ⚠️ MANUTENÇÃO EM 10 MINUTOS!", bc_all;
	announce "  Por favor, salve seu progresso!", bc_all;
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all;
	
	debugmes "[MAINTENANCE] Countdown iniciado: 10 minutos";
	
	// Iniciar timer
	initnpctimer;
	end;

OnTimer300000:  // 5 minutos (5 min restantes)
	announce "⚠️ MANUTENÇÃO EM 5 MINUTOS!", bc_all | bc_yellow;
	
	debugmes "[MAINTENANCE] Aviso: 5 minutos";
	end;

OnTimer420000:  // 7 minutos (3 min restantes)
	announce "⚠️ MANUTENÇÃO EM 3 MINUTOS!", bc_all | bc_yellow;
	end;

OnTimer480000:  // 8 minutos (2 min restantes)
	announce "⚠️ MANUTENÇÃO EM 2 MINUTOS!", bc_all | bc_yellow;
	
	// Bloquear criação de novas salas/parties
	$maintenance_mode = 1;
	
	end;

OnTimer540000:  // 9 minutos (1 min restante)
	announce "⚠️ MANUTENÇÃO EM 1 MINUTO!", bc_all | bc_red;
	
	debugmes "[MAINTENANCE] Aviso: 1 minuto";
	end;

OnTimer570000:  // 9:30 (30 seg)
	announce "⚠️ MANUTENÇÃO EM 30 SEGUNDOS!", bc_all | bc_red;
	end;

OnTimer580000:  // 9:40 (20 seg)
	announce "⚠️ 20 SEGUNDOS!", bc_all | bc_red;
	end;

OnTimer590000:  // 9:50 (10 seg)
	announce "⚠️ 10 SEGUNDOS!", bc_all | bc_red;
	end;

// Countdown final
OnTimer595000: announce "⚠️ 5...", bc_all | bc_red; end;
OnTimer596000: announce "⚠️ 4...", bc_all | bc_red; end;
OnTimer597000: announce "⚠️ 3...", bc_all | bc_red; end;
OnTimer598000: announce "⚠️ 2...", bc_all | bc_red; end;
OnTimer599000: announce "⚠️ 1...", bc_all | bc_red; end;

OnTimer600000:  // 10 minutos (fim)
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all;
	announce "  SERVIDOR ENTRANDO EM MANUTENÇÃO!", bc_all;
	announce "  Desconectando em 5 segundos...", bc_all;
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all;
	
	debugmes "[MAINTENANCE] Countdown completo";
	
	// Aqui você poderia fazer @servershutdown ou similar
	// Por segurança, apenas parar timer
	
	stopnpctimer;
	end;
}

// ═══════════════════════════════════════
// NPC DE CONTROLE (GM)
// ═══════════════════════════════════════

prontera,150,150,4	script	Maintenance Control	4_M_SAGE_C	{
	if (getgmlevel() < 99) {
		mes "Acesso restrito!";
		close;
	}
	
	mes "[Controle de Manutenção]";
	mes "Gerenciar countdown";
	next;
	
	// Verificar status do timer
	.@status = getnpctimer(1, "MaintenanceSystem");
	.@time = getnpctimer(0, "MaintenanceSystem");
	
	mes "[Status]";
	mes " ";
	
	if (.@status) {
		mes "Countdown: ^FF0000ATIVO^000000";
		mes " ";
		
		.@elapsed_sec = .@time / 1000;
		.@remaining_sec = 600 - .@elapsed_sec;
		
		.@min = .@remaining_sec / 60;
		.@sec = .@remaining_sec % 60;
		
		mes "Tempo decorrido: " + (.@elapsed_sec / 60) + " min";
		mes "Tempo restante: ^FF0000" + .@min + "m " + .@sec + "s^000000";
	} else {
		mes "Countdown: ^808080Inativo^000000";
	}
	
	next;
	
	if (.@status) {
		switch (select("Cancelar Countdown:Sair")) {
		case 1:
			mes "Cancelar countdown de manutenção?";
			next;
			
			if (select("Sim:Não") == 1) {
				stopnpctimer "MaintenanceSystem";
				setnpctimer 0, "MaintenanceSystem";
				
				$maintenance_mode = 0;
				
				announce "⚠️ MANUTENÇÃO CANCELADA!", bc_all | bc_green;
				
				mes "Countdown cancelado!";
				
				debugmes "[MAINTENANCE] Countdown cancelado por GM";
			}
			break;
			
		case 2:
			mes "Até mais!";
			close;
		}
	} else {
		switch (select("Iniciar Countdown:Sair")) {
		case 1:
			mes "Iniciar countdown de 10 minutos?";
			next;
			
			if (select("Sim:Não") == 1) {
				donpcevent "MaintenanceSystem::OnStartCountdown";
				
				mes "Countdown iniciado!";
				
				debugmes "[MAINTENANCE] Countdown iniciado por GM";
			}
			break;
			
		case 2:
			mes "Até mais!";
			close;
		}
	}
	
	close;
}
```

---

## 🔍 Análise Linha por Linha (Loop Infinito)

```javascript
OnTimer60000:
	// ... código ...
	initnpctimer;
	end;
```
**→** Executa após 60 segundos  
**→** `initnpctimer` = **reinicia contador para 0**  
**→** Efeito: loop infinito, executa a cada 60s

```javascript
OnTimer3600000:
	// ... evento ...
	end;

OnTimer4200000:
	// ... fim do evento ...
	initnpctimer;  ← Reinicia aqui
	end;
```
**→** OnTimer3600000 executa após 1 hora  
**→** OnTimer4200000 executa após 1h10min  
**→** Reinicia = volta para OnTimer0, loop continua

**IMPORTANTE:** Só reiniciar no ÚLTIMO OnTimer que você quer executar!

---

## 🎯 Diferença: addtimer vs NPC Timer

| Característica | addtimer | NPC Timer |
|---------------|----------|-----------|
| **Contexto** | Por jogador (RID) | Por NPC (independente) |
| **Persistência** | Cancela ao deslogar | Continua sempre |
| **Uso** | Buffs, cooldowns pessoais | Auto-events, spawns, relógio |
| **Sintaxe** | `addtimer ms, "NPC::Label"` | `initnpctimer` + `OnTimer<ms>` |
| **Múltiplos** | Sim (cada player) | Não (1 por NPC) |

---

## 🎯 Casos de Uso Reais

### Quando Usar NPC Timer?

✅ **Auto-Events Periódicos**
```javascript
// A cada hora
```

✅ **Spawns Programados**
```javascript
// Boss spawn a cada 3 horas
```

✅ **Relógio do Servidor**
```javascript
// Anúncios automáticos
```

✅ **Countdowns Globais**
```javascript
// Manutenção, eventos especiais
```

✅ **Uptime Counter**
```javascript
// Tempo online do servidor
```

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Esquecer de Reiniciar Timer

```javascript
// ✗ PROBLEMA:
OnTimer60000:
	announce "Executado!", bc_all;
	end;
// Executa UMA VEZ apenas!
```

```javascript
// ✓ CORRETO (loop infinito):
OnTimer60000:
	announce "Executado!", bc_all;
	initnpctimer;  // Reinicia = loop
	end;
```

---

### Erro 2: Múltiplos OnTimer Sem Ordem

```javascript
// ✗ CONFUSO:
OnTimer10000: // 10s
OnTimer5000:  // 5s
OnTimer1000:  // 1s
// Funciona mas dificulta leitura
```

```javascript
// ✓ ORGANIZADO:
OnTimer1000:  // 1s
OnTimer5000:  // 5s
OnTimer10000: // 10s
// Ordem crescente = mais legível
```

---

## 🎮 Exercícios Práticos

### Desafio 1: Básico - Uptime Counter

**Objetivo:** Contador de tempo online

**Requisitos:**
- Incrementar a cada minuto
- Anunciar milestones (1h, 6h, 24h)
- NPC que mostra uptime atual

---

### Desafio 2: Intermediário - Spawn Periódico

**Objetivo:** Boss spawn automático

**Requisitos:**
- Boss spawna a cada 3 horas
- Avisos aos 30min, 10min, 1min antes
- Anúncio ao spawnar
- Reinicia após morte do boss

---

### Desafio 3: Avançado - Sistema de Day/Night

**Objetivo:** Ciclo dia/noite com mecânicas

**Requisitos:**
- Dia: 6h-18h (bônus de EXP)
- Noite: 18h-6h (bônus de Drop)
- Avisos ao mudar
- Efeitos visuais por período

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **initnpctimer** = iniciar timer do NPC  
✅ **OnTimer<ms>** = labels automáticos  
✅ **initnpctimer no fim** = loop infinito  
✅ **stopnpctimer / startnpctimer** = pausar/resumir  
✅ **getnpctimer(tipo)** = obter info  
✅ **Auto-events periódicos**  
✅ **Countdown de manutenção**  
✅ **Independente de jogadores**  

### Checklist de Verificação

- [ ] Sei usar initnpctimer?
- [ ] Entendo OnTimer<ms> labels?
- [ ] Posso criar loop infinito?
- [ ] Sei diferença entre addtimer e NPC timer?
- [ ] Posso criar auto-events?
- [ ] Entendo quando reiniciar timer?

---

## 🔗 Próximos Passos

**Próxima Aula:** [NPC Timer Management Avançado](aula-11-npctimer-management.md)

Na próxima aula você aprenderá:
- `attachnpctimer` / `detachnpctimer`
- Timers pessoais com NPC timers
- Gerenciamento central de timers
- Sincronização master-slave
- Sistemas de queue

**Prepare-se para:** Dominar técnicas avançadas de gerenciamento!

---

**[→ Próxima Aula: NPC Timer Management](aula-11-npctimer-management.md)**

[← Aula Anterior: addtimer Avançado](aula-09-addtimer-avancado.md) | [Voltar ao Módulo 6](README.md) | [📚 Índice Geral](../README.md)
