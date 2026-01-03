# Aula 16: Event Synchronization - Sincronização Avançada

## 🎯 Objetivo da Aula

Dominar técnicas de sincronização avançadas para prevenir race conditions, criar locks/mutexes, semáforos, barriers e sistemas concorrentes seguros.

**Duração estimada:** 2h  
**Nível:** Avançado  
**Pré-requisito:** Aulas 01-15 completas

---

## 📖 Por Que Isso Importa?

Sincronização é **crítica em sistemas concorrentes**! Previne bugs sutis e difíceis de reproduzir:

**Sem sincronização:**
- ❌ Race conditions
- ❌ Dados inconsistentes
- ❌ Bugs aleatórios
- ❌ Difícil de debugar

**Com sincronização adequada:**
- ✅ Acesso ordenado a recursos
- ✅ Dados sempre consistentes
- ✅ Comportamento previsível
- ✅ Sistemas robustos
- ✅ Zero bugs de concorrência!

### Analogia do Mundo Real

```
SEM SINCRONIZAÇÃO:           COM SINCRONIZAÇÃO:
┌────────────────────┐      ┌──────────────────────────┐
│ Banheiro público   │      │ Banheiro com trava       │
│ sem trava          │  VS  │ • Só 1 pessoa por vez    │
│ Múltiplas pessoas  │      │ • Fila ordenada          │
│ entram ao mesmo    │      │ • Sem conflitos          │
│ tempo = CAOS!      │      │ • Acesso controlado      │
└────────────────────┘      └──────────────────────────┘
```

**Sincronização** = Controle de acesso a recursos compartilhados!

---

## 💡 Problemas de Concorrência

### Race Condition
```
RACE CONDITION EXAMPLE:
═══════════════════════

$counter = 0;

NPC_A:                  NPC_B:
  read $counter (0)       read $counter (0)
  add 1                   add 1
  write $counter (1)      write $counter (1)

RESULTADO: $counter = 1 (ERRADO!)
ESPERADO: $counter = 2
```

### Solução: Lock/Mutex
```
COM LOCK:
═════════

NPC_A:                  NPC_B:
  acquire lock ✓          acquire lock ✗ (espera)
  read $counter (0)       ...
  add 1                   ...
  write $counter (1)      acquire lock ✓
  release lock            read $counter (1)
                          add 1
                          write $counter (2)
                          release lock

RESULTADO: $counter = 2 (CORRETO!)
```

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Intermediário - Sistema de Lock/Mutex

**Objetivo:** Criar lock básico para proteger seção crítica.

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE LOCK/MUTEX
//═══════════════════════════════════════════════════════════

-	script	LockSystem	-1,{
end;

OnInit:
	// ═══════════════════════════════════════
	// ESTADO DO LOCK
	// ═══════════════════════════════════════
	
	$lock_resource = 0;  // 0 = livre, 1 = bloqueado
	$lock_owner$ = "";
	$lock_acquired_time = 0;
	
	debugmes "[LOCK] Sistema inicializado";
	
	end;

// ═══════════════════════════════════════
// ADQUIRIR LOCK
// ═══════════════════════════════════════

OnAcquireLock:
	// Recebe: $@lock_requester$ (nome do requerente)
	// Retorna: $@lock_acquired (0 = falhou, 1 = sucesso)
	
	if ($lock_resource == 0) {
		// Lock livre - adquirir!
		$lock_resource = 1;
		$lock_owner$ = $@lock_requester$;
		$lock_acquired_time = gettimetick(2);
		
		$@lock_acquired = 1;
		
		debugmes "[LOCK] Adquirido por: " + $lock_owner$;
		
	} else {
		// Lock ocupado - negado
		$@lock_acquired = 0;
		
		debugmes "[LOCK] Negado para: " + $@lock_requester$ + " (Owner: " + $lock_owner$ + ")";
	}
	
	end;

// ═══════════════════════════════════════
// LIBERAR LOCK
// ═══════════════════════════════════════

OnReleaseLock:
	if ($lock_resource == 1) {
		.@old_owner$ = $lock_owner$;
		
		$lock_resource = 0;
		$lock_owner$ = "";
		$lock_acquired_time = 0;
		
		debugmes "[LOCK] Liberado por: " + .@old_owner$;
	} else {
		debugmes "[LOCK] Tentativa de liberar lock não adquirido";
	}
	
	end;

// ═══════════════════════════════════════
// VERIFICAR ESTADO
// ═══════════════════════════════════════

OnCheckLock:
	// Retorna: $@lock_status, $@lock_owner$
	$@lock_status = $lock_resource;
	$@lock_owner$ = $lock_owner$;
	end;

// ═══════════════════════════════════════
// AUTO-RELEASE (timeout de 60s)
// ═══════════════════════════════════════

OnTimer60000:
	if ($lock_resource == 1) {
		.@now = gettimetick(2);
		.@elapsed = .@now - $lock_acquired_time;
		
		if (.@elapsed >= 60) {
			// Lock travado há mais de 60s - force release
			debugmes "[LOCK] TIMEOUT! Force release de: " + $lock_owner$;
			
			announce "⚠️ Lock timeout! Forçado release.", bc_all | bc_yellow;
			
			$lock_resource = 0;
			$lock_owner$ = "";
		}
	}
	
	initnpctimer;
	end;
}

// ═══════════════════════════════════════
// NPC TESTADOR
// ═══════════════════════════════════════

prontera,150,150,4	script	Lock Tester	4_M_SAGE_C	{
	if (getgmlevel() < 90) {
		mes "Acesso restrito!";
		close;
	}
	
	mes "[Lock System Tester]";
	mes "Testar sincronização!";
	next;
	
	// Verificar estado
	donpcevent "LockSystem::OnCheckLock";
	
	mes "[Estado Atual]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	if ($@lock_status) {
		mes "Status: ^FF0000BLOQUEADO^000000";
		mes "Owner: " + $@lock_owner$;
	} else {
		mes "Status: ^00FF00LIVRE^000000";
	}
	
	next;
	
	mes "O que fazer?";
	next;
	
	switch (select("Adquirir Lock:Liberar Lock:Testar Seção Crítica:Sair")) {
	case 1:
		$@lock_requester$ = strcharinfo(0);
		donpcevent "LockSystem::OnAcquireLock";
		
		if ($@lock_acquired) {
			mes "✓ Lock adquirido!";
		} else {
			mes "✗ Lock negado!";
			mes "Já está sendo usado.";
		}
		break;
		
	case 2:
		donpcevent "LockSystem::OnReleaseLock";
		mes "Lock liberado!";
		break;
		
	case 3:
		mes "Simulando seção crítica...";
		close2;
		
		// Tentar adquirir lock
		$@lock_requester$ = strcharinfo(0);
		donpcevent "LockSystem::OnAcquireLock";
		
		if (!$@lock_acquired) {
			dispbottom "✗ Não foi possível adquirir lock!";
			end;
		}
		
		// SEÇÃO CRÍTICA
		dispbottom "━━ Entrando na seção crítica...";
		
		$global_counter++;
		
		sleep 3000;  // Simular operação lenta
		
		dispbottom "━━ Contador incrementado: " + $global_counter;
		
		// Liberar lock
		donpcevent "LockSystem::OnReleaseLock";
		
		dispbottom "✓ Lock liberado!";
		
		end;
		
	case 4:
		mes "Até mais!";
		close;
	}
	
	close;
}
```

---

### Exemplo 2: Avançado - Sistema de Semáforo

**Objetivo:** Limitar número de acessos simultâneos a um recurso.

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE SEMÁFORO
//═══════════════════════════════════════════════════════════

-	script	SemaphoreSystem	-1,{
end;

OnInit:
	// ═══════════════════════════════════════
	// CONFIGURAÇÃO DO SEMÁFORO
	// ═══════════════════════════════════════
	
	.semaphore_max = 3;      // Máximo 3 acessos simultâneos
	.semaphore_value = 3;    // Disponíveis atuais
	
	debugmes "[SEMAPHORE] Sistema inicializado (Max: " + .semaphore_max + ")";
	
	end;

// ═══════════════════════════════════════
// ADQUIRIR RECURSO
// ═══════════════════════════════════════

OnAcquire:
	// Retorna: $@semaphore_acquired (0 = falhou, 1 = sucesso)
	
	if (.semaphore_value > 0) {
		// Recurso disponível
		.semaphore_value--;
		
		$@semaphore_acquired = 1;
		
		announce "✓ Recurso adquirido! (Disponíveis: " + .semaphore_value + ")", bc_self | bc_green;
		
		debugmes "[SEMAPHORE] Acquired (" + .semaphore_value + " remaining)";
		
	} else {
		// Sem recursos disponíveis
		$@semaphore_acquired = 0;
		
		announce "✗ Sem recursos disponíveis!", bc_self | bc_red;
		
		debugmes "[SEMAPHORE] Failed (0 available)";
	}
	
	end;

// ═══════════════════════════════════════
// LIBERAR RECURSO
// ═══════════════════════════════════════

OnRelease:
	if (.semaphore_value < .semaphore_max) {
		.semaphore_value++;
		
		announce "✓ Recurso liberado! (Disponíveis: " + .semaphore_value + ")", bc_self | bc_blue;
		
		debugmes "[SEMAPHORE] Released (" + .semaphore_value + " available)";
	} else {
		debugmes "[SEMAPHORE] Warning: Release when full";
	}
	
	end;

// ═══════════════════════════════════════
// OBTER STATUS
// ═══════════════════════════════════════

OnGetStatus:
	// Retorna: $@semaphore_available, $@semaphore_max
	$@semaphore_available = .semaphore_value;
	$@semaphore_max = .semaphore_max;
	end;
}

// ═══════════════════════════════════════
// NPC TESTADOR
// ═══════════════════════════════════════

prontera,155,150,4	script	Semaphore Tester	4_M_BARBER	{
	mes "[Semaphore Tester]";
	mes "Testar limites de acesso!";
	next;
	
	// Obter status
	donpcevent "SemaphoreSystem::OnGetStatus";
	
	mes "[Status]";
	mes " ";
	mes "Disponíveis: ^00FF00" + $@semaphore_available + "^000000/" + $@semaphore_max;
	next;
	
	mes "O que fazer?";
	next;
	
	switch (select("Adquirir:Liberar:Usar Recurso:Sair")) {
	case 1:
		donpcevent "SemaphoreSystem::OnAcquire";
		
		if ($@semaphore_acquired) {
			mes "✓ Recurso adquirido!";
			
			// Salvar que adquiriu
			@has_semaphore = 1;
		} else {
			mes "✗ Sem recursos!";
		}
		break;
		
	case 2:
		if (!@has_semaphore) {
			mes "Você não tem recurso para liberar!";
			close;
		}
		
		donpcevent "SemaphoreSystem::OnRelease";
		
		@has_semaphore = 0;
		
		mes "✓ Recurso liberado!";
		break;
		
	case 3:
		mes "Tentando usar recurso...";
		close2;
		
		// Tentar adquirir
		donpcevent "SemaphoreSystem::OnAcquire";
		
		if (!$@semaphore_acquired) {
			dispbottom "✗ Recurso não disponível!";
			end;
		}
		
		@has_semaphore = 1;
		
		// Usar recurso
		dispbottom "━━ Usando recurso...";
		
		sleep 5000;  // Simular uso
		
		dispbottom "━━ Uso completo!";
		
		// Liberar automaticamente
		donpcevent "SemaphoreSystem::OnRelease";
		
		@has_semaphore = 0;
		
		dispbottom "✓ Recurso liberado automaticamente!";
		
		end;
		
	case 4:
		mes "Até mais!";
		close;
	}
	
	close;
}
```

---

### Exemplo 3: Expert - Sistema de Barrier

**Objetivo:** Sincronizar grupo de N participantes esperando todos chegarem.

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE BARRIER (SINCRONIZAÇÃO DE GRUPO)
//═══════════════════════════════════════════════════════════

-	script	BarrierSystem	-1,{
end;

OnInit:
	.barrier_threshold = 0;
	.barrier_count = 0;
	
	debugmes "[BARRIER] Sistema inicializado";
	
	end;

// ═══════════════════════════════════════
// CRIAR BARRIER
// ═══════════════════════════════════════

OnCreateBarrier:
	// Recebe: $@barrier_threshold (número de participantes necessários)
	
	.barrier_threshold = $@barrier_threshold;
	.barrier_count = 0;
	
	cleararray .barrier_waiters$[0], "", 50;
	
	announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_blue;
	announce "  🚧 BARRIER CRIADO!", bc_all | bc_blue;
	announce "  Aguardando: " + .barrier_threshold + " participantes", bc_all | bc_blue;
	announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_blue;
	
	debugmes "[BARRIER] Criado com threshold: " + .barrier_threshold;
	
	end;

// ═══════════════════════════════════════
// ESPERAR NO BARRIER
// ═══════════════════════════════════════

OnWait:
	// Recebe: $@waiter_name$ (nome do participante)
	
	if (.barrier_threshold == 0) {
		dispbottom "✗ Nenhum barrier ativo!";
		end;
	}
	
	// Adicionar à lista de waiters
	.barrier_waiters$[.barrier_count] = $@waiter_name$;
	.barrier_count++;
	
	announce $@waiter_name$ + " chegou na barrier! (" + .barrier_count + "/" + .barrier_threshold + ")", bc_all | bc_yellow;
	
	debugmes "[BARRIER] " + $@waiter_name$ + " waiting (" + .barrier_count + "/" + .barrier_threshold + ")";
	
	// Verificar se atingiu o threshold
	if (.barrier_count >= .barrier_threshold) {
		// TODOS CHEGARAM!
		donpcevent "BarrierSystem::OnRelease";
	}
	
	end;

// ═══════════════════════════════════════
// LIBERAR BARRIER
// ═══════════════════════════════════════

OnRelease:
	announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_green;
	announce "  ✓ BARRIER LIBERADO!", bc_all | bc_green;
	announce "  Todos (" + .barrier_count + ") podem prosseguir!", bc_all | bc_green;
	announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_green;
	
	debugmes "[BARRIER] Released! " + .barrier_count + " waiters";
	
	// Notificar todos os waiters
	for (.@i = 0; .@i < .barrier_count; .@i++) {
		debugmes "[BARRIER] Notifying: " + .barrier_waiters$[.@i];
		
		// Em implementação real, usar donpcevent para cada waiter
	}
	
	// Reset barrier
	.barrier_threshold = 0;
	.barrier_count = 0;
	
	end;
}

// ═══════════════════════════════════════
// NPC TESTADOR
// ═══════════════════════════════════════

prontera,160,150,4	script	Barrier Tester	4_F_SISTER	{
	mes "[Barrier Tester]";
	mes "Testar sincronização de grupo!";
	next;
	
	mes "[Menu]";
	next;
	
	switch (select("Criar Barrier:Entrar na Barrier:Sair")) {
	case 1:
		if (getgmlevel() < 90) {
			mes "Apenas GMs podem criar barriers!";
			close;
		}
		
		mes "Quantos participantes?";
		next;
		
		input .@threshold;
		
		if (.@threshold < 2 || .@threshold > 10) {
			mes "Threshold inválido! (2-10)";
			close;
		}
		
		$@barrier_threshold = .@threshold;
		donpcevent "BarrierSystem::OnCreateBarrier";
		
		mes "Barrier criado!";
		mes "Aguardando " + .@threshold + " participantes.";
		break;
		
	case 2:
		.@threshold = getvariableofnpc(.barrier_threshold, "BarrierSystem");
		
		if (.@threshold == 0) {
			mes "Nenhum barrier ativo!";
			close;
		}
		
		mes "Entrando na barrier...";
		close2;
		
		$@waiter_name$ = strcharinfo(0);
		donpcevent "BarrierSystem::OnWait";
		
		dispbottom "Você entrou na barrier!";
		dispbottom "Aguardando outros participantes...";
		
		end;
		
	case 3:
		mes "Até mais!";
		close;
	}
	
	close;
}
```

---

## 🔍 Análise Linha por Linha (Lock System)

```javascript
if ($lock_resource == 0) {
```
**→** Verifica se lock está livre (0 = livre)

```javascript
	$lock_resource = 1;
	$lock_owner$ = $@lock_requester$;
```
**→** Adquire lock (1 = bloqueado)  
**→** Registra quem é o dono

```javascript
	$lock_acquired_time = gettimetick(2);
```
**→** **IMPORTANTE:** Timestamp para timeout  
**→** Previne locks eternos se script crashar

```javascript
	$@lock_acquired = 1;
```
**→** Retorna sucesso para quem chamou

---

## 🎯 Casos de Uso Reais

### Quando Usar Lock?

✅ **Seção Crítica**
```javascript
// Incremento atômico de contador
acquire_lock();
$counter++;
release_lock();
```

✅ **Acesso a Recurso Único**
```javascript
// Apenas 1 evento por vez
acquire_lock();
start_event();
release_lock();
```

### Quando Usar Semáforo?

✅ **Limite de Acessos**
```javascript
// Máx 10 players em dungeon
semaphore_acquire();  // Entra
// ... jogar ...
semaphore_release();  // Sai
```

### Quando Usar Barrier?

✅ **Sincronizar Grupo**
```javascript
// Aguardar todos players chegarem
barrier_wait();
// Quando todos chegarem, iniciar juntos
```

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Esquecer de Liberar Lock

```javascript
// ✗ PROBLEMA:
acquire_lock();
// ... fazer algo ...
// Esqueceu de liberar!
// Lock travado para sempre!
```

```javascript
// ✓ CORRETO:
acquire_lock();
// ... fazer algo ...
release_lock();  // SEMPRE liberar!
```

---

### Erro 2: Deadlock (2 locks travando um ao outro)

```javascript
// ✗ PROBLEMA:
// NPC_A:
acquire_lock(resource1);
acquire_lock(resource2);  // Espera B liberar

// NPC_B:
acquire_lock(resource2);
acquire_lock(resource1);  // Espera A liberar
// DEADLOCK!
```

```javascript
// ✓ CORRETO:
// Sempre adquirir locks na MESMA ORDEM
// NPC_A e NPC_B:
acquire_lock(resource1);  // Primeiro 1
acquire_lock(resource2);  // Depois 2
// Ordem consistente = sem deadlock
```

---

## 🎮 Exercícios Práticos

### Desafio 1: Básico - Lock com Timeout Automático

**Objetivo:** Lock que se libera automaticamente após 30s

**Requisitos:**
- Timestamp ao adquirir
- Timer para checar timeout
- Force release se expirado

---

### Desafio 2: Intermediário - Queue com Lock

**Objetivo:** Fila com acesso sincronizado

**Requisitos:**
- Enqueue com lock
- Dequeue com lock
- Sem race conditions

---

### Desafio 3: Avançado - Reader-Writer Lock

**Objetivo:** Múltiplos leitores, 1 escritor

**Requisitos:**
- N leitores simultâneos
- Apenas 1 escritor por vez
- Escritor espera leitores terminarem

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **Lock/Mutex** para seção crítica  
✅ **Semáforo** para limitar acessos  
✅ **Barrier** para sincronizar grupos  
✅ Prevenir **race conditions**  
✅ Timeout automático de locks  
✅ Verificação de estado  
✅ Padrões de sincronização  
✅ Debugging de concorrência  

### Checklist de Verificação

- [ ] Sei implementar lock básico?
- [ ] Entendo semáforos?
- [ ] Posso criar barriers?
- [ ] Sei prevenir race conditions?
- [ ] Entendo deadlocks?
- [ ] Posso debugar problemas de sync?

---

## 🔗 Próximos Passos

**Próxima Aula:** [Projeto - Sistema de Auto-Events](aula-17-projeto-auto-events.md)

Na próxima aula você aprenderá:
- Integrar todos os conceitos
- Auto-events programados
- Sistema de participação
- Recompensas automáticas
- Painel de controle completo

**Prepare-se para:** Projeto prático grande integrando TUDO!

---

**[→ Próxima Aula: Projeto Auto-Events](aula-17-projeto-auto-events.md)**

[← Aula Anterior: Variáveis Globais](aula-15-global-vars.md) | [Voltar ao Módulo 6](README.md) | [📚 Índice Geral](../README.md)
