# Aula 15: Variáveis Globais em Eventos

## 🎯 Objetivo da Aula

Dominar o uso de variáveis globais para sincronizar estado entre NPCs, criar configurações server-wide, cache compartilhado e estatísticas globais.

**Duração estimada:** 2h  
**Nível:** Intermediário-Avançado  
**Pré-requisito:** Aulas 01-14 completas

---

## 📖 Por Que Isso Importa?

Variáveis globais são **essenciais para coordenação**! Permitem compartilhar estado entre sistemas:

**Sem estado global:**
- ❌ Cada NPC tem dados próprios
- ❌ Sem sincronização
- ❌ Dados duplicados
- ❌ Inconsistências

**Com variáveis globais:**
- ✅ Estado compartilhado
- ✅ Sincronização automática
- ✅ Dados centralizados
- ✅ Consistência garantida
- ✅ Coordenação perfeita!

### Analogia do Mundo Real

```
DADOS LOCAIS:                DADOS GLOBAIS:
┌────────────────────┐      ┌──────────────────────────┐
│ Cada loja tem sua  │      │ Banco de dados central   │
│ planilha Excel     │  VS  │ • Todos conectados       │
│ Sem sincronização  │      │ • Atualização em tempo   │
│ Dados conflitantes │      │   real                   │
└────────────────────┘      │ • Dados consistentes     │
                            └──────────────────────────┘
```

**Variáveis Globais** = Banco de dados compartilhado!

---

## 💡 Tipos de Variáveis Globais

### Hierarquia Completa

```
ESCOPO DE VARIÁVEIS
===================

.@local        → Label (some ao terminar label)
   ↓
@temporary     → Player Sessão (some ao deslogar)
   ↓
#permanent     → Player Permanente (salva no char)
   ↓
.npc_var       → NPC (persiste enquanto servidor roda)
   ↓
$temp_global   → Global Temporária (some ao restart)
   ↓
$@perm_global  → Global Permanente (salva no SQL)
```

### Quando Usar Cada Uma?

```javascript
// Player - Temporária (sessão)
@combo_count = 10;  // Some ao deslogar

// Player - Permanente (salva)
#total_kills = 1000;  // Salva no char

// NPC - Variável do NPC
.event_running = 1;  // Persiste no NPC

// Global - Temporária
$event_active = 1;  // Some ao restart

// Global - Permanente (SQL)
$@server_version$ = "1.0.0";  // Salva no SQL
```

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Intermediário - Estado Global do Servidor

**Objetivo:** Gerenciar estado centralizado do servidor.

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE ESTADO GLOBAL
//═══════════════════════════════════════════════════════════

-	script	GlobalState	-1,{
end;

OnInit:
	// ═══════════════════════════════════════
	// ESTADO DO SERVIDOR
	// ═══════════════════════════════════════
	
	$server_state$ = "normal";  // normal, event, maintenance, woe
	$server_start_time = gettimetick(2);
	$server_version$ = "2.1.0";
	
	// ═══════════════════════════════════════
	// EVENTOS ATIVOS
	// ═══════════════════════════════════════
	
	$event_active = 0;
	$event_type$ = "";
	$event_map$ = "";
	$event_participants = 0;
	$event_start_time = 0;
	
	// ═══════════════════════════════════════
	// RATES DO SERVIDOR
	// ═══════════════════════════════════════
	
	$base_exp_rate = 10;
	$job_exp_rate = 10;
	$drop_rate = 5;
	$quest_exp_rate = 10;
	
	// ═══════════════════════════════════════
	// FLAGS GLOBAIS
	// ═══════════════════════════════════════
	
	$pvp_enabled = 1;
	$gvg_enabled = 1;
	$woe_active = 0;
	$happy_hour_active = 0;
	$maintenance_mode = 0;
	
	// ═══════════════════════════════════════
	// CONTADORES GLOBAIS
	// ═══════════════════════════════════════
	
	$total_server_logins = 0;
	$total_server_kills = 0;
	$total_server_deaths = 0;
	$total_exp_gained = 0;
	$total_zeny_earned = 0;
	
	debugmes "═══════════════════════════════════════";
	debugmes "   GLOBAL STATE INITIALIZED";
	debugmes "═══════════════════════════════════════";
	debugmes "Server State: " + $server_state$;
	debugmes "Version: " + $server_version$;
	debugmes "Base EXP Rate: " + $base_exp_rate + "x";
	debugmes "Drop Rate: " + $drop_rate + "x";
	debugmes "═══════════════════════════════════════";
	
	end;

// ═══════════════════════════════════════
// MUDAR ESTADO DO SERVIDOR
// ═══════════════════════════════════════

OnSetState:
	// Recebe: $@new_state$ (normal, event, maintenance, woe)
	
	.@old_state$ = $server_state$;
	$server_state$ = $@new_state$;
	
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all | bc_yellow;
	announce "  🔄 ESTADO DO SERVIDOR ALTERADO", bc_all | bc_yellow;
	announce "  " + .@old_state$ + " → " + $server_state$, bc_all | bc_yellow;
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all | bc_yellow;
	
	debugmes "[STATE] Mudança: " + .@old_state$ + " → " + $server_state$;
	
	// Notificar outros sistemas
	donpcevent "EventSystem::OnStateChanged";
	donpcevent "SpawnSystem::OnStateChanged";
	
	end;

// ═══════════════════════════════════════
// ALTERAR RATES
// ═══════════════════════════════════════

OnSetRates:
	// Recebe: $@new_exp_rate, $@new_drop_rate
	
	.@old_exp = $base_exp_rate;
	.@old_drop = $drop_rate;
	
	$base_exp_rate = $@new_exp_rate;
	$job_exp_rate = $@new_exp_rate;
	$drop_rate = $@new_drop_rate;
	
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all | bc_blue;
	announce "  RATES ALTERADOS!", bc_all | bc_blue;
	announce "  EXP: " + .@old_exp + "x → " + $base_exp_rate + "x", bc_all | bc_blue;
	announce "  Drop: " + .@old_drop + "x → " + $drop_rate + "x", bc_all | bc_blue;
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all | bc_blue;
	
	debugmes "[RATES] EXP: " + .@old_exp + " → " + $base_exp_rate;
	debugmes "[RATES] Drop: " + .@old_drop + " → " + $drop_rate;
	
	end;

// ═══════════════════════════════════════
// OBTER UPTIME
// ═══════════════════════════════════════

OnGetUptime:
	// Retorna via $@uptime
	$@uptime = gettimetick(2) - $server_start_time;
	end;
}

// ═══════════════════════════════════════
// PAINEL DE CONTROLE GLOBAL
// ═══════════════════════════════════════

prontera,150,150,4	script	Global Control	4_M_SAGE_C	{
	if (getgmlevel() < 99) {
		mes "Acesso restrito!";
		close;
	}
	
	mes "[Controle Global]";
	mes "Gerenciar estado do servidor";
	next;
	
	while (1) {
		mes "[Estado Atual]";
		mes "━━━━━━━━━━━━━━━━━━━━";
		mes " ";
		mes "Server State: ^0000FF" + $server_state$ + "^000000";
		mes "Versão: " + $server_version$;
		mes " ";
		
		// Uptime
		donpcevent "GlobalState::OnGetUptime";
		.@uptime = $@uptime;
		.@days = .@uptime / 86400;
		.@hours = (.@uptime % 86400) / 3600;
		.@mins = (.@uptime % 3600) / 60;
		
		mes "Uptime: " + .@days + "d " + .@hours + "h " + .@mins + "m";
		mes " ";
		
		mes "Players Online: ^00FF00" + getusers(1) + "^000000";
		mes " ";
		mes "EXP Rate: ^00FF00" + $base_exp_rate + "x^000000";
		mes "Drop Rate: ^00FF00" + $drop_rate + "x^000000";
		mes "━━━━━━━━━━━━━━━━━━━━";
		next;
		
		mes "[Menu]";
		next;
		
		switch (select("Mudar State:Alterar Rates:Ver Eventos:Ver Flags:Ver Stats:Sair")) {
		case 1:
			mes "Novo estado:";
			next;
			
			switch (select("Normal:Event:Maintenance:WoE")) {
			case 1: $@new_state$ = "normal"; break;
			case 2: $@new_state$ = "event"; break;
			case 3: $@new_state$ = "maintenance"; break;
			case 4: $@new_state$ = "woe"; break;
			}
			
			donpcevent "GlobalState::OnSetState";
			
			mes "Estado alterado!";
			next;
			continue;
			
		case 2:
			mes "Novos rates:";
			mes " ";
			mes "EXP Rate atual: " + $base_exp_rate;
			next;
			
			input .@exp;
			
			if (.@exp <= 0 || .@exp > 1000) {
				mes "Valor inválido! (1-1000)";
				next;
				continue;
			}
			
			mes "Drop Rate atual: " + $drop_rate;
			next;
			
			input .@drop;
			
			if (.@drop <= 0 || .@drop > 1000) {
				mes "Valor inválido! (1-1000)";
				next;
				continue;
			}
			
			$@new_exp_rate = .@exp;
			$@new_drop_rate = .@drop;
			
			donpcevent "GlobalState::OnSetRates";
			
			mes "Rates alterados!";
			next;
			continue;
			
		case 3:
			mes "[Estado de Eventos]";
			mes "━━━━━━━━━━━━━━━━━━━━";
			mes " ";
			
			if ($event_active) {
				mes "Status: ^00FF00Ativo^000000";
				mes "Tipo: " + $event_type$;
				mes "Mapa: " + $event_map$;
				mes "Participantes: " + $event_participants;
				
				.@elapsed = gettimetick(2) - $event_start_time;
				mes "Tempo: " + (.@elapsed / 60) + " min";
			} else {
				mes "Status: ^808080Inativo^000000";
			}
			
			mes "━━━━━━━━━━━━━━━━━━━━";
			next;
			continue;
			
		case 4:
			mes "[Flags Globais]";
			mes "━━━━━━━━━━━━━━━━━━━━";
			mes " ";
			mes "PvP: " + ($pvp_enabled ? "^00FF00ON^000000" : "^FF0000OFF^000000");
			mes "GvG: " + ($gvg_enabled ? "^00FF00ON^000000" : "^FF0000OFF^000000");
			mes "WoE: " + ($woe_active ? "^00FF00Ativo^000000" : "^808080Inativo^000000");
			mes "Happy Hour: " + ($happy_hour_active ? "^00FF00Ativo^000000" : "^808080Inativo^000000");
			mes "Maintenance: " + ($maintenance_mode ? "^FF0000SIM^000000" : "^00FF00NÃO^000000");
			mes "━━━━━━━━━━━━━━━━━━━━";
			next;
			continue;
			
		case 5:
			mes "[Estatísticas Globais]";
			mes "━━━━━━━━━━━━━━━━━━━━";
			mes " ";
			mes "Total Logins: ^0000FF" + $total_server_logins + "^000000";
			mes "Total Kills: ^00FF00" + $total_server_kills + "^000000";
			mes "Total Deaths: ^FF0000" + $total_server_deaths + "^000000";
			mes " ";
			mes "EXP Ganhada: " + $total_exp_gained;
			mes "Zeny Ganhada: " + $total_zeny_earned + "z";
			mes " ";
			
			if ($total_server_deaths > 0) {
				.@kd = ($total_server_kills * 100) / $total_server_deaths;
				mes "K/D Global: " + (.@kd / 100) + "." + (.@kd % 100);
			}
			
			mes "━━━━━━━━━━━━━━━━━━━━";
			next;
			continue;
			
		case 6:
			mes "Até mais!";
			close;
		}
	}
}
```

---

### Exemplo 2: Avançado - Sistema de Cache Global

**Objetivo:** Cache key-value compartilhado entre todos os NPCs.

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE CACHE GLOBAL
//═══════════════════════════════════════════════════════════

-	script	GlobalCache	-1,{
end;

OnInit:
	.cache_size = 0;
	.cache_max = 100;
	
	debugmes "[CACHE] Sistema inicializado (Max: " + .cache_max + ")";
	
	end;

// ═══════════════════════════════════════
// SET - Salvar no Cache
// ═══════════════════════════════════════

OnSet:
	// Recebe: $@cache_key$, $@cache_value$
	
	if ($@cache_key$ == "") {
		debugmes "[CACHE] Erro: Key vazia";
		end;
	}
	
	// Procurar se key já existe
	for (.@i = 0; .@i < .cache_size; .@i++) {
		if (.cache_keys$[.@i] == $@cache_key$) {
			// Atualizar valor existente
			.cache_values$[.@i] = $@cache_value$;
			.cache_timestamps[.@i] = gettimetick(2);
			
			debugmes "[CACHE] Updated: " + $@cache_key$ + " = " + $@cache_value$;
			$@cache_operation = "update";
			end;
		}
	}
	
	// Verificar limite
	if (.cache_size >= .cache_max) {
		debugmes "[CACHE] Erro: Cache cheio! (Max: " + .cache_max + ")";
		$@cache_operation = "error_full";
		end;
	}
	
	// Adicionar novo
	.cache_keys$[.cache_size] = $@cache_key$;
	.cache_values$[.cache_size] = $@cache_value$;
	.cache_timestamps[.cache_size] = gettimetick(2);
	.cache_size++;
	
	debugmes "[CACHE] Set: " + $@cache_key$ + " = " + $@cache_value$ + " (Total: " + .cache_size + ")";
	
	$@cache_operation = "set";
	
	end;

// ═══════════════════════════════════════
// GET - Ler do Cache
// ═══════════════════════════════════════

OnGet:
	// Recebe: $@cache_key$
	// Retorna: $@cache_value$, $@cache_found
	
	$@cache_found = 0;
	$@cache_value$ = "";
	
	for (.@i = 0; .@i < .cache_size; .@i++) {
		if (.cache_keys$[.@i] == $@cache_key$) {
			$@cache_value$ = .cache_values$[.@i];
			$@cache_found = 1;
			
			debugmes "[CACHE] Get: " + $@cache_key$ + " = " + $@cache_value$;
			end;
		}
	}
	
	debugmes "[CACHE] Not found: " + $@cache_key$;
	
	end;

// ═══════════════════════════════════════
// DELETE - Remover do Cache
// ═══════════════════════════════════════

OnDelete:
	// Recebe: $@cache_key$
	
	for (.@i = 0; .@i < .cache_size; .@i++) {
		if (.cache_keys$[.@i] == $@cache_key$) {
			// Encontrado - remover
			deletearray .cache_keys$[.@i], 1;
			deletearray .cache_values$[.@i], 1;
			deletearray .cache_timestamps[.@i], 1;
			.cache_size--;
			
			debugmes "[CACHE] Deleted: " + $@cache_key$;
			$@cache_operation = "deleted";
			end;
		}
	}
	
	debugmes "[CACHE] Delete failed: Key not found";
	$@cache_operation = "not_found";
	
	end;

// ═══════════════════════════════════════
// CLEAR - Limpar Todo o Cache
// ═══════════════════════════════════════

OnClear:
	cleararray .cache_keys$[0], "", .cache_size;
	cleararray .cache_values$[0], "", .cache_size;
	cleararray .cache_timestamps[0], 0, .cache_size;
	
	.@old_size = .cache_size;
	.cache_size = 0;
	
	announce "Cache limpo! (" + .@old_size + " entries)", bc_all | bc_yellow;
	
	debugmes "[CACHE] Cleared: " + .@old_size + " entries";
	
	end;

// ═══════════════════════════════════════
// LIST - Listar Tudo
// ═══════════════════════════════════════

OnList:
	debugmes "═══════════════════════════════════════";
	debugmes "   CACHE CONTENTS (" + .cache_size + " entries)";
	debugmes "═══════════════════════════════════════";
	
	for (.@i = 0; .@i < .cache_size; .@i++) {
		debugmes "[" + .@i + "] " + .cache_keys$[.@i] + " = " + .cache_values$[.@i];
	}
	
	debugmes "═══════════════════════════════════════";
	
	end;
}

// ═══════════════════════════════════════
// NPC DE GERENCIAMENTO
// ═══════════════════════════════════════

prontera,155,150,4	script	Cache Manager	4_M_BARBER	{
	if (getgmlevel() < 90) {
		mes "Acesso restrito!";
		close;
	}
	
	mes "[Gerenciador de Cache]";
	mes "Gerenciar cache global!";
	next;
	
	.@size = getvariableofnpc(.cache_size, "GlobalCache");
	.@max = getvariableofnpc(.cache_max, "GlobalCache");
	
	mes "[Status]";
	mes "Entries: ^0000FF" + .@size + "/" + .@max + "^000000";
	next;
	
	mes "[Menu]";
	next;
	
	switch (select("Set Value:Get Value:Delete Value:Clear All:List All:Sair")) {
	case 1:
		mes "Key:";
		next;
		input .@key$;
		
		if (.@key$ == "") {
			mes "Key vazia!";
			close;
		}
		
		mes "Value:";
		next;
		input .@value$;
		
		$@cache_key$ = .@key$;
		$@cache_value$ = .@value$;
		
		donpcevent "GlobalCache::OnSet";
		
		mes "Salvo no cache!";
		mes "Operação: " + $@cache_operation;
		break;
		
	case 2:
		mes "Key:";
		next;
		input .@key$;
		
		$@cache_key$ = .@key$;
		donpcevent "GlobalCache::OnGet";
		
		if ($@cache_found) {
			mes "Value: ^0000FF" + $@cache_value$ + "^000000";
		} else {
			mes "^FF0000Não encontrado!^000000";
		}
		break;
		
	case 3:
		mes "Key para deletar:";
		next;
		input .@key$;
		
		$@cache_key$ = .@key$;
		donpcevent "GlobalCache::OnDelete";
		
		if ($@cache_operation == "deleted") {
			mes "Deletado!";
		} else {
			mes "Key não encontrada!";
		}
		break;
		
	case 4:
		mes "Limpar TODO o cache?";
		next;
		
		if (select("Sim:Não") == 1) {
			donpcevent "GlobalCache::OnClear";
			mes "Cache limpo!";
		}
		break;
		
	case 5:
		donpcevent "GlobalCache::OnList";
		mes "Lista enviada ao console!";
		mes "Verifique o map-server.";
		break;
		
	case 6:
		mes "Até mais!";
		close;
	}
	
	close;
}
```

---

## 🔍 Análise Linha por Linha (Cache Set)

```javascript
for (.@i = 0; .@i < .cache_size; .@i++) {
	if (.cache_keys$[.@i] == $@cache_key$) {
```
**→** Procura se key já existe no cache

```javascript
		.cache_values$[.@i] = $@cache_value$;
		.cache_timestamps[.@i] = gettimetick(2);
```
**→** Se existe, atualiza valor e timestamp  
**→** **UPDATE**, não insert

```javascript
.cache_keys$[.cache_size] = $@cache_key$;
.cache_values$[.cache_size] = $@cache_value$;
.cache_size++;
```
**→** Se não existe, adiciona novo entry  
**→** **INSERT** no final do array

---

## 🎯 Casos de Uso Reais

### Quando Usar Variáveis Globais?

✅ **Estado do Servidor**
```javascript
$server_state$ = "event";
```

✅ **Rates e Configuração**
```javascript
$base_exp_rate = 20;
```

✅ **Eventos Ativos**
```javascript
$boss_active = 1;
$boss_map$ = "prontera";
```

✅ **Estatísticas**
```javascript
$total_kills++;
```

✅ **Flags de Features**
```javascript
$pvp_enabled = 1;
```

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Confundir @ com $

```javascript
// ✗ PROBLEMA:
@event_active = 1;  // Por player!
// Outro NPC não vê isso
```

```javascript
// ✓ CORRETO:
$event_active = 1;  // Global!
// Todos os NPCs veem
```

---

### Erro 2: Cache Sem Limite

```javascript
// ✗ PROBLEMA:
.cache_keys$[.cache_size] = $@key$;
.cache_size++;
// Cresce infinitamente!
```

```javascript
// ✓ CORRETO:
if (.cache_size >= .cache_max) {
	// Cache cheio!
	end;
}
// Adicionar...
```

---

## 🎮 Exercícios Práticos

### Desafio 1: Básico - Contador Global

**Objetivo:** Contador de kills global

**Requisitos:**
- $total_kills incrementa a cada kill
- NPC mostra total
- Reset à meia-noite

---

### Desafio 2: Intermediário - Sistema de Configuração

**Objetivo:** Config server-wide

**Requisitos:**
- Get/Set configurações
- Validação de valores
- Persistência em variáveis globais
- Notificar ao alterar

---

### Desafio 3: Avançado - Cache com TTL

**Objetivo:** Cache com Time-To-Live

**Requisitos:**
- Entries expiram após X segundos
- Cleanup automático
- Verificar timestamp ao ler
- Remove entries expirados

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **$variavel** = global temporária  
✅ **$@variavel** = global permanente  
✅ Estado global do servidor  
✅ Sistema de configuração  
✅ Cache key-value global  
✅ Estatísticas compartilhadas  
✅ Flags de features  
✅ Sincronização via variáveis globais  

### Checklist de Verificação

- [ ] Sei diferença entre @ e $?
- [ ] Entendo quando usar variáveis globais?
- [ ] Posso criar sistema de estado?
- [ ] Sei implementar cache global?
- [ ] Posso criar estatísticas compartilhadas?

---

## 🔗 Próximos Passos

**Próxima Aula:** [Event Synchronization - Sincronização Avançada](aula-16-sync.md)

Na próxima aula você aprenderá:
- Sistemas de lock/mutex
- Semáforos
- Barriers
- Queue sincronizada
- Prevenção de race conditions

**Prepare-se para:** Criar sistemas concorrentes seguros!

---

**[→ Próxima Aula: Event Synchronization](aula-16-sync.md)**

[← Aula Anterior: announce e mapannounce](aula-14-announce.md) | [Voltar ao Módulo 6](README.md) | [📚 Índice Geral](../README.md)
