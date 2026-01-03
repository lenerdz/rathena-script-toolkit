# Aula 11: NPC Timer Management Avançado

## 🎯 Objetivo da Aula

Dominar técnicas avançadas de gerenciamento de NPC Timers: `attachnpctimer`, sincronização de múltiplos timers, sistemas de queue e controle centralizado para criar arquiteturas complexas e eficientes.

**Duração estimada:** 2h  
**Nível:** Avançado  
**Pré-requisito:** Aula 10 (initnpctimer) completa

---

## 📖 Por Que Isso Importa?

Gerenciamento avançado de timers permite criar **sistemas complexos e coordenados**:

**Timers simples:**
- ✓ Auto-events periódicos
- ✓ Spawns programados

**Gerenciamento avançado:**
- ✅ Timers pessoais com NPC timers
- ✅ Sincronização master-slave
- ✅ Controle centralizado
- ✅ Sistemas de queue
- ✅ Prioridades e coordenação
- ✅ Arquitetura profissional!

### Analogia do Mundo Real

```
TIMER ISOLADO:               GERENCIAMENTO CENTRALIZADO:
┌────────────────┐           ┌──────────────────────────┐
│ Alarme único   │           │ Sistema de Automação     │
│ Toca sozinho   │     VS    │ • Master controla todos  │
│ Sem coordenação│           │ • Sincronização          │
└────────────────┘           │ • Prioridades            │
                             │ • Start/Stop global      │
                             └──────────────────────────┘
```

**Timer Management** = Orquestração de sistemas complexos!

---

## 💡 attachnpctimer e detachnpctimer

Comandos especiais que permitem **vincular NPC timer a um jogador específico**:

### Funcionamento

```
FLUXO DE attachnpctimer
=======================

Player fala com NPC:
  ↓
attachnpctimer;
  ↓
┌────────────────────────────┐
│ Timer do NPC é vinculado   │
│ ao jogador atual (RID)     │
└──────────┬─────────────────┘
           ↓
initnpctimer;
  ↓
┌────────────────────────────┐
│ OnTimer labels executam    │
│ COM contexto do player     │
│ (pode usar mes, getitem)   │
└──────────┬─────────────────┘
           ↓ (ao terminar)
detachnpctimer;
  ↓
Timer desvincula do player
```

**IMPORTANTE:** Um NPC timer pode estar vinculado a APENAS 1 jogador por vez!

---

## 📝 Sintaxe

```javascript
// Vincular timer ao jogador atual
attachnpctimer;

// Desvincular timer
detachnpctimer;

// Verificar informações
getnpctimer(tipo);
  // 0 = tempo atual (ms)
  // 1 = status (0=parado, 1=rodando)
  // 2 = número de OnTimer labels

// Especificar NPC (opcional)
attachnpctimer "NomeDo NPC";
detachnpctimer "NomeDoNPC";
getnpctimer(tipo, "NomeDoNPC");
```

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Intermediário - Timer Pessoal com NPC Timer

**Objetivo:** Cada jogador tem seu timer pessoal usando NPC timer.

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE TIMER PESSOAL
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Personal Timer	4_M_SAGE_C	{
	mes "[Timer Pessoal]";
	mes "Criar timer exclusivo para você!";
	next;
	
	// ═══════════════════════════════════════
	// VERIFICAR SE JÁ TEM TIMER
	// ═══════════════════════════════════════
	
	.@status = getnpctimer(1, strnpcinfo(3));
	
	if (.@status) {
		mes "Já existe um timer ativo!";
		mes "Aguarde ele terminar.";
		close;
	}
	
	// ═══════════════════════════════════════
	// CONFIGURAR DURAÇÃO
	// ═══════════════════════════════════════
	
	mes "Escolha a duração:";
	next;
	
	switch (select("10 segundos:30 segundos:1 minuto:2 minutos")) {
	case 1: @ptimer_duration = 10; break;
	case 2: @ptimer_duration = 30; break;
	case 3: @ptimer_duration = 60; break;
	case 4: @ptimer_duration = 120; break;
	}
	
	mes "Timer pessoal iniciado!";
	mes "Duração: " + @ptimer_duration + "s";
	close2;
	
	// ═══════════════════════════════════════
	// VINCULAR E INICIAR
	// ═══════════════════════════════════════
	
	// CRÍTICO: Vincular timer a este jogador
	attachnpctimer;
	
	// Iniciar timer
	initnpctimer;
	
	announce "Timer pessoal iniciado!", bc_self | bc_blue;
	
	end;

// ═══════════════════════════════════════
// LABELS DO TIMER
// ═══════════════════════════════════════

OnTimer10000:
	if (@ptimer_duration == 10) {
		donpcevent strnpcinfo(3) + "::OnTimerEnd";
	}
	end;

OnTimer30000:
	if (@ptimer_duration == 30) {
		donpcevent strnpcinfo(3) + "::OnTimerEnd";
	}
	end;

OnTimer60000:
	if (@ptimer_duration == 60) {
		donpcevent strnpcinfo(3) + "::OnTimerEnd";
	}
	end;

OnTimer120000:
	if (@ptimer_duration == 120) {
		donpcevent strnpcinfo(3) + "::OnTimerEnd";
	}
	end;

OnTimerEnd:
	// Este label executa COM contexto do player vinculado
	
	announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_green;
	announce "  ⏰ TIMER COMPLETO!", bc_self | bc_green;
	announce "  Duração: " + @ptimer_duration + "s", bc_self | bc_green;
	announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_green;
	
	// Recompensa
	getexp 10000, 5000;
	specialeffect2 EF_ENHANCE;
	
	// CRÍTICO: Desvincular e parar timer
	stopnpctimer;
	detachnpctimer;
	
	@ptimer_duration = 0;
	
	end;
}
```

**Recursos:**
- Timer vinculado ao jogador
- Múltiplas durações
- Recompensa personalizada
- Desvincula ao terminar

---

### Exemplo 2: Avançado - Gerenciador Central de Timers

**Objetivo:** Sistema que controla múltiplos NPC timers.

```javascript
//═══════════════════════════════════════════════════════════
// GERENCIADOR CENTRAL DE TIMERS
//═══════════════════════════════════════════════════════════

-	script	TimerCentral	-1,{
end;

OnInit:
	// ═══════════════════════════════════════
	// REGISTRAR NPCS COM TIMER
	// ═══════════════════════════════════════
	
	setarray .timer_npcs$[0],
		"AutoEventTimer",
		"ServerClock",
		"PeriodicSpawn",
		"MaintenanceSystem";
	
	.total_timers = getarraysize(.timer_npcs$);
	
	debugmes "[CENTRAL] Timer Central inicializado";
	debugmes "[CENTRAL] " + .total_timers + " timers registrados";
	
	end;

// ═══════════════════════════════════════
// INICIAR TODOS OS TIMERS
// ═══════════════════════════════════════

OnStartAll:
	.@started = 0;
	
	for (.@i = 0; .@i < .total_timers; .@i++) {
		initnpctimer .timer_npcs$[.@i];
		.@started++;
		
		debugmes "[CENTRAL] Iniciado: " + .timer_npcs$[.@i];
	}
	
	announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_all | bc_blue;
	announce "  Timers do servidor iniciados!", bc_all | bc_blue;
	announce "  Total: " + .@started, bc_all | bc_blue;
	announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_all | bc_blue;
	
	debugmes "[CENTRAL] Total iniciado: " + .@started;
	
	end;

// ═══════════════════════════════════════
// PARAR TODOS OS TIMERS
// ═══════════════════════════════════════

OnStopAll:
	.@stopped = 0;
	
	for (.@i = 0; .@i < .total_timers; .@i++) {
		stopnpctimer .timer_npcs$[.@i];
		.@stopped++;
		
		debugmes "[CENTRAL] Parado: " + .timer_npcs$[.@i];
	}
	
	announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_all | bc_red;
	announce "  Timers do servidor parados!", bc_all | bc_red;
	announce "  Total: " + .@stopped, bc_all | bc_red;
	announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_all | bc_red;
	
	debugmes "[CENTRAL] Total parado: " + .@stopped;
	
	end;

// ═══════════════════════════════════════
// REINICIAR TODOS
// ═══════════════════════════════════════

OnResetAll:
	for (.@i = 0; .@i < .total_timers; .@i++) {
		setnpctimer 0, .timer_npcs$[.@i];
		
		debugmes "[CENTRAL] Reset: " + .timer_npcs$[.@i];
	}
	
	announce "Timers resetados!", bc_all | bc_yellow;
	
	end;

// ═══════════════════════════════════════
// VERIFICAR STATUS DE TODOS
// ═══════════════════════════════════════

OnCheckAll:
	.@running = 0;
	.@stopped = 0;
	
	debugmes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	debugmes "STATUS DE TIMERS DO SERVIDOR";
	debugmes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	
	for (.@i = 0; .@i < .total_timers; .@i++) {
		.@status = getnpctimer(1, .timer_npcs$[.@i]);
		.@time = getnpctimer(0, .timer_npcs$[.@i]);
		.@time_sec = .@time / 1000;
		
		if (.@status) {
			.@running++;
			.@status$ = "^00FF00RUNNING^000000";
		} else {
			.@stopped++;
			.@status$ = "^FF0000STOPPED^000000";
		}
		
		debugmes "[" + (.@i+1) + "] " + .timer_npcs$[.@i];
		debugmes "    Status: " + (.@status ? "RUNNING" : "STOPPED");
		debugmes "    Tempo: " + .@time_sec + "s";
	}
	
	debugmes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	debugmes "Total Running: " + .@running;
	debugmes "Total Stopped: " + .@stopped;
	debugmes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	
	end;

// ═══════════════════════════════════════
// CONTROLE INDIVIDUAL
// ═══════════════════════════════════════

OnControlTimer:
	// Recebe: $@timer_name$ e $@timer_action$ (start/stop/reset)
	
	.@found = 0;
	
	// Verificar se timer existe
	for (.@i = 0; .@i < .total_timers; .@i++) {
		if (.timer_npcs$[.@i] == $@timer_name$) {
			.@found = 1;
			break;
		}
	}
	
	if (!.@found) {
		debugmes "[CENTRAL] Timer não encontrado: " + $@timer_name$;
		end;
	}
	
	// Executar ação
	switch ($@timer_action$) {
	case "start":
		initnpctimer $@timer_name$;
		debugmes "[CENTRAL] Iniciado: " + $@timer_name$;
		break;
		
	case "stop":
		stopnpctimer $@timer_name$;
		debugmes "[CENTRAL] Parado: " + $@timer_name$;
		break;
		
	case "reset":
		setnpctimer 0, $@timer_name$;
		debugmes "[CENTRAL] Reset: " + $@timer_name$;
		break;
	}
	
	end;
}

// ═══════════════════════════════════════
// NPC DE CONTROLE (GM)
// ═══════════════════════════════════════

prontera,155,150,4	script	Central Control	4_M_BARBER	{
	if (getgmlevel() < 90) {
		mes "Acesso restrito a GMs!";
		close;
	}
	
	mes "[Controle Central]";
	mes "Gerenciar timers do servidor";
	next;
	
	while (1) {
		mes "[Menu Principal]";
		next;
		
		switch (select("Iniciar Todos:Parar Todos:Resetar Todos:Ver Status:Controle Individual:Sair")) {
		case 1:
			mes "Iniciar todos os timers?";
			next;
			
			if (select("Sim:Não") == 1) {
				donpcevent "TimerCentral::OnStartAll";
				mes "Todos iniciados!";
			}
			break;
			
		case 2:
			mes "Parar todos os timers?";
			next;
			
			if (select("Sim:Não") == 1) {
				donpcevent "TimerCentral::OnStopAll";
				mes "Todos parados!";
			}
			break;
			
		case 3:
			mes "Resetar todos os timers?";
			next;
			
			if (select("Sim:Não") == 1) {
				donpcevent "TimerCentral::OnResetAll";
				mes "Todos resetados!";
			}
			break;
			
		case 4:
			donpcevent "TimerCentral::OnCheckAll";
			mes "Verifique o console!";
			next;
			break;
			
		case 5:
			mes "Controle individual";
			mes " ";
			mes "Selecione o timer:";
			next;
			
			// Lista de timers (simplificado)
			switch (select("AutoEventTimer:ServerClock:PeriodicSpawn:MaintenanceSystem:Voltar")) {
			case 1: .@timer$ = "AutoEventTimer"; break;
			case 2: .@timer$ = "ServerClock"; break;
			case 3: .@timer$ = "PeriodicSpawn"; break;
			case 4: .@timer$ = "MaintenanceSystem"; break;
			case 5: continue;
			}
			
			// Status do timer
			.@status = getnpctimer(1, .@timer$);
			.@time = getnpctimer(0, .@timer$);
			
			mes "[" + .@timer$ + "]";
			mes " ";
			mes "Status: " + (.@status ? "^00FF00Rodando^000000" : "^FF0000Parado^000000");
			mes "Tempo: " + (.@time/1000) + "s";
			next;
			
			mes "Ação:";
			next;
			
			switch (select("Iniciar:Parar:Resetar:Voltar")) {
			case 1: $@timer_action$ = "start"; break;
			case 2: $@timer_action$ = "stop"; break;
			case 3: $@timer_action$ = "reset"; break;
			case 4: continue;
			}
			
			$@timer_name$ = .@timer$;
			donpcevent "TimerCentral::OnControlTimer";
			
			mes "Ação executada!";
			next;
			break;
			
		case 6:
			mes "Até mais!";
			close;
		}
	}
}
```

---

### Exemplo 3: Expert - Sistema de Sincronização Master-Slave

**Objetivo:** Timer master que coordena múltiplos slaves.

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE SINCRONIZAÇÃO MASTER-SLAVE
//═══════════════════════════════════════════════════════════

-	script	SyncMaster	-1,{
end;

OnInit:
	.sync_interval = 60;  // Sincronizar a cada 60 segundos
	
	debugmes "[SYNC MASTER] Inicializado";
	debugmes "[SYNC MASTER] Intervalo: " + .sync_interval + "s";
	
	// Iniciar timer master
	initnpctimer;
	
	end;

OnTimer60000:  // A cada 1 minuto
	// ═══════════════════════════════════════
	// SINCRONIZAR TODOS OS SLAVES
	// ═══════════════════════════════════════
	
	.@sync_time = gettimetick(2);
	
	donpcevent "SyncSlave1::OnSync";
	donpcevent "SyncSlave2::OnSync";
	donpcevent "SyncSlave3::OnSync";
	
	debugmes "[SYNC MASTER] Sincronização executada";
	debugmes "[SYNC MASTER] Timestamp: " + .@sync_time;
	
	// Broadcast para todos slaves
	$sync_timestamp = .@sync_time;
	
	// Reiniciar timer
	initnpctimer;
	
	end;
}

// ═══════════════════════════════════════
// SLAVE 1: SPAWN SYSTEM
// ═══════════════════════════════════════

-	script	SyncSlave1	-1,{
end;

OnSync:
	// Executado quando master sincroniza
	
	.@now = gettimetick(2);
	.@time_diff = .@now - $sync_timestamp;
	
	debugmes "[SLAVE 1] Sincronizado";
	debugmes "[SLAVE 1] Diff: " + .@time_diff + "ms";
	
	// Executar ação específica deste slave
	announce "Slave 1: Spawning mobs...", bc_all | bc_blue;
	
	// Spawn coordenado
	monster "prontera", 0, 0, "Sync Mob", 1002, 5;
	
	end;
}

// ═══════════════════════════════════════
// SLAVE 2: BUFF SYSTEM
// ═══════════════════════════════════════

-	script	SyncSlave2	-1,{
end;

OnSync:
	debugmes "[SLAVE 2] Sincronizado";
	
	// Aplicar buff global a cada sincronização
	announce "Slave 2: Global buff applied!", bc_all | bc_green;
	
	// Todos online recebem buff
	.@online = getunits(BL_PC, .@players);
	
	for (.@i = 0; .@i < .@online; .@i++) {
		if (attachrid(.@players[.@i])) {
			sc_start SC_BLESSING, 30000, 5;
		}
	}
	
	end;
}

// ═══════════════════════════════════════
// SLAVE 3: ANNOUNCEMENT SYSTEM
// ═══════════════════════════════════════

-	script	SyncSlave3	-1,{
end;

OnSync:
	debugmes "[SLAVE 3] Sincronizado";
	
	// Anúncio sincronizado
	.@hour = gettime(DT_HOUR);
	.@minute = gettime(DT_MINUTE);
	
	announce "Slave 3: Server time: " + .@hour + ":" + .@minute, bc_all | bc_yellow;
	
	// Estatísticas
	.@online = getusers(1);
	announce "Players online: " + .@online, bc_all | bc_yellow;
	
	end;
}
```

---

## 🔍 Análise Linha por Linha (attachnpctimer)

```javascript
attachnpctimer;
```
**→** Vincula timer do NPC ao jogador atual (RID)  
**→** Timer passa a ter contexto de player

```javascript
initnpctimer;
```
**→** Inicia timer do NPC  
**→** Como está attached, labels executam para o player vinculado

```javascript
OnTimer10000:
	// Este código executa COM contexto do player
	announce "Mensagem!", bc_self;  // Funciona!
	getitem 512, 1;  // Funciona!
	end;
```
**→** Labels OnTimer têm acesso ao player vinculado  
**→** Pode usar comandos que precisam de RID

```javascript
detachnpctimer;
```
**→** **CRÍTICO:** Desvincula timer do player  
**→** Libera timer para próximo uso  
**→** Sem isso, timer fica "travado" com player

---

## 🎯 Casos de Uso Reais

### Quando Usar Timer Management Avançado?

✅ **Controle Centralizado**
```javascript
// Um sistema controla todos os timers
```

✅ **Sincronização**
```javascript
// Master coordena slaves
```

✅ **Timers Pessoais**
```javascript
// attachnpctimer para player-specific
```

✅ **Dashboard de Monitoramento**
```javascript
// Ver status de todos os timers
```

✅ **Start/Stop Global**
```javascript
// Manutenção, restart, etc.
```

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Não Desvincular Timer

```javascript
// ✗ PROBLEMA:
OnTimerEnd:
	// Terminou mas não desvinculou
	stopnpctimer;
	// Timer fica vinculado ao player!
```

```javascript
// ✓ CORRETO:
OnTimerEnd:
	stopnpctimer;
	detachnpctimer;  // Desvincular!
	end;
```

---

### Erro 2: Múltiplos Players em Timer Único

```javascript
// ✗ PROBLEMA:
// Player 1 usa
attachnpctimer;
// Player 2 usa
attachnpctimer;  // Sobrescreve Player 1!
```

```javascript
// ✓ SOLUÇÃO:
// Verificar se timer está livre
.@status = getnpctimer(1);
if (.@status) {
	mes "Timer ocupado!";
	close;
}
attachnpctimer;
```

---

### Erro 3: Esquecer de Iniciar Timer Central

```javascript
// ✗ PROBLEMA:
OnInit:
	// Registra timers mas não inicia
	end;
```

```javascript
// ✓ CORRETO:
OnInit:
	// Registrar
	setarray .timers$[0], "NPC1", "NPC2";
	
	// Iniciar automaticamente
	donpcevent strnpcinfo(3) + "::OnStartAll";
	end;
```

---

## 🎮 Exercícios Práticos

### Desafio 1: Básico - Status Dashboard

**Objetivo:** NPC que mostra status de todos os timers

**Requisitos:**
- Lista todos os timers registrados
- Mostra status (rodando/parado)
- Mostra tempo atual de cada
- Atualiza em tempo real

---

### Desafio 2: Intermediário - Timer Pool

**Objetivo:** Sistema com 3 timers, distribui entre players

**Requisitos:**
- 3 NPCs com timer
- Player solicita timer
- Sistema aloca timer livre
- Libera automaticamente ao terminar

---

### Desafio 3: Avançado - Sistema de Prioridades

**Objetivo:** Timers com diferentes prioridades

**Requisitos:**
- High priority (executa a cada 1s)
- Medium priority (executa a cada 5s)
- Low priority (executa a cada 30s)
- Controle liga/desliga por prioridade
- Painel de controle completo

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **attachnpctimer** = vincular timer a player  
✅ **detachnpctimer** = desvincular timer  
✅ Timer vinculado tem contexto de player  
✅ **Gerenciamento central** de múltiplos timers  
✅ **Start/Stop/Reset global**  
✅ **Sincronização master-slave**  
✅ **Status monitoring** de timers  
✅ Verificar timer livre antes de usar  
✅ Sempre desvincular ao terminar  

### Checklist de Verificação

- [ ] Sei usar attachnpctimer?
- [ ] Entendo quando desvincular?
- [ ] Posso criar gerenciador central?
- [ ] Sei sincronizar timers?
- [ ] Posso verificar status de timers?
- [ ] Entendo limitação de 1 attach por NPC?

---

## 🔗 Próximos Passos

**Próxima Aula:** [Sistemas de Cooldown](aula-12-cooldown.md)

Na próxima aula você aprenderá:
- Cooldowns com variáveis
- Cooldowns compartilhados
- Reset de cooldowns
- Redução de cooldown
- Cooldown visual

**Prepare-se para:** Criar sistemas de cooldown profissionais!

---

**[→ Próxima Aula: Cooldown Systems](aula-12-cooldown.md)**

[← Aula Anterior: initnpctimer](aula-10-initnpctimer.md) | [Voltar ao Módulo 6](README.md) | [📚 Índice Geral](../README.md)
