# Aula 07: Labels Customizados e doevent

## 🎯 Objetivo da Aula

Dominar a criação de labels customizados e comunicação entre NPCs usando `donpcevent` e `doevent` para criar sistemas modulares, reutilizáveis e bem organizados.

**Duração estimada:** 2h  
**Nível:** Intermediário-Avançado  
**Pré-requisito:** Aulas 01-06 completas

---

## 📖 Por Que Isso Importa?

Labels customizados são a **chave para código profissional**! Permitem criar sistemas complexos de forma organizada:

**Código sem modularização:**
- ❌ Tudo em um script gigante
- ❌ Difícil de manter e debugar
- ❌ Impossível reutilizar código
- ❌ Bagunça e confusão

**Código com labels customizados:**
- ✅ Sistemas modulares e organizados
- ✅ Fácil manutenção e debug
- ✅ Reutilização de código
- ✅ Comunicação entre NPCs
- ✅ Arquitetura profissional!

### Analogia do Mundo Real

```
CÓDIGO MONOLÍTICO:           CÓDIGO MODULAR:
┌──────────────────┐         ┌─────────────────────┐
│ function main()  │         │ module Auth {}      │
│   login()        │         │ module Database {}  │
│   checkDB()      │   VS    │ module Email {}     │
│   sendEmail()    │         │                     │
│   ...tudo junto  │         │ main() {            │
│   1000+ linhas   │         │   Auth.login()      │
└──────────────────┘         │   Database.query()  │
                             │ }                   │
                             └─────────────────────┘
```

**Labels Customizados** = Módulos/funções reutilizáveis no rAthena!

---

## 💡 O Que São Labels Customizados?

Labels customizados são **pontos de entrada nomeados** que você cria dentro de scripts, que podem ser acionados de qualquer lugar.

### Estrutura Básica

```
FLUXO DE LABEL CUSTOMIZADO
==========================

┌────────────────────────────┐
│ NPC A - Início             │
│ donpcevent "NPCsystem::OnCustomLabel"
└──────────┬─────────────────┘
           ↓ (chama label)
┌────────────────────────────┐
│ NPC B - Script System      │
│ OnCustomLabel:             │ ← Label customizado
│   // Código executado      │
│   end;                     │
└────────────────────────────┘
```

### Sintaxe

```javascript
// Dentro do NPC:
OnMeuLabel:
    // Código aqui
    end;

// Chamar de outro lugar:
donpcevent "NomeDoNPC::OnMeuLabel";

// Ou chamar labels especiais do player:
doevent "NomeDoNPC::OnLabel";  // Executa no contexto do player
```

---

## 🔍 Diferença: donpcevent vs doevent

```
donpcevent:
• Executa label NO NPC
• NÃO tem contexto de player (RID)
• Usado para: sistemas globais, timers, eventos server-wide
• Exemplo: donpcevent "EventSystem::OnStart";

doevent:
• Executa label COM contexto do player atual
• TEM acesso ao RID (jogador)
• Usado para: interações com player, diálogos, buffs
• Exemplo: doevent "BuffSystem::OnApplyBuff";

DIAGRAMA:
═══════════════════════════════════
Player fala com NPC A

NPC A usa donpcevent "NPCsys::OnLog";
  → NPCsys::OnLog NÃO tem acesso ao player
  → Só pode usar variáveis globais/NPC

NPC A usa doevent "NPCsys::OnBuff";
  → NPCsys::OnBuff TEM acesso ao player
  → Pode usar mes, getitem, sc_start, etc.
═══════════════════════════════════
```

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Básico - Labels e Comunicação

**Objetivo:** Criar labels customizados simples e chamar entre NPCs.

```javascript
// ═══════════════════════════════════════
// SISTEMA DE LOGGING
// ═══════════════════════════════════════

-	script	LogSystem	-1,{
end;

OnInit:
	debugmes "[LOG] Sistema de log inicializado";
	.total_logs = 0;
	end;

// ─────────────────────────────────────
// LABELS CUSTOMIZADOS
// ─────────────────────────────────────

OnLogInfo:
	// Recebe log via $@log_message$
	.total_logs++;
	
	debugmes "[LOG - INFO] " + $@log_message$;
	debugmes "[LOG] Total de logs: " + .total_logs;
	end;

OnLogWarning:
	.total_logs++;
	
	debugmes "[LOG - WARNING] " + $@log_message$;
	end;

OnLogError:
	.total_logs++;
	
	debugmes "[LOG - ERROR] " + $@log_message$;
	announce "⚠️ Erro no sistema!", bc_all | bc_red;
	end;

OnGetStats:
	// Retornar estatísticas
	$@total_logs = .total_logs;
	end;
}

// ═══════════════════════════════════════
// NPC TESTADOR
// ═══════════════════════════════════════

prontera,150,150,4	script	Log Tester	4_M_SAGE_C	{
	mes "[Testador de Logs]";
	mes "Testar sistema de logging!";
	next;
	
	mes "Que tipo de log enviar?";
	next;
	
	switch (select("Info:Warning:Error:Ver Stats:Cancelar")) {
	case 1:
		mes "Digite a mensagem:";
		next;
		
		input .@msg$;
		
		if (.@msg$ == "") {
			mes "Mensagem vazia!";
			close;
		}
		
		mes "Enviando log INFO...";
		close2;
		
		// Preparar mensagem
		$@log_message$ = .@msg$;
		
		// Chamar label do sistema de log
		donpcevent "LogSystem::OnLogInfo";
		
		end;
		
	case 2:
		mes "Digite a mensagem:";
		next;
		
		input .@msg$;
		
		if (.@msg$ == "") {
			mes "Mensagem vazia!";
			close;
		}
		
		mes "Enviando log WARNING...";
		close2;
		
		$@log_message$ = .@msg$;
		donpcevent "LogSystem::OnLogWarning";
		
		end;
		
	case 3:
		mes "Digite a mensagem:";
		next;
		
		input .@msg$;
		
		if (.@msg$ == "") {
			mes "Mensagem vazia!";
			close;
		}
		
		mes "Enviando log ERROR...";
		close2;
		
		$@log_message$ = .@msg$;
		donpcevent "LogSystem::OnLogError";
		
		end;
		
	case 4:
		// Obter estatísticas
		donpcevent "LogSystem::OnGetStats";
		
		mes "[Estatísticas]";
		mes " ";
		mes "Total de logs: ^0000FF" + $@total_logs + "^000000";
		close;
		
	case 5:
		mes "Até mais!";
		close;
	}
}
```

**Recursos:**
- Labels customizados para diferentes tipos de log
- Comunicação via `donpcevent`
- Variáveis globais para passar dados
- Contador persistente

---

### Exemplo 2: Intermediário - Sistema Modular de Eventos

**Objetivo:** Sistema de eventos completo com múltiplos labels.

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA MODULAR DE EVENTOS
//═══════════════════════════════════════════════════════════

-	script	EventSystem	-1,{
end;

// ═══════════════════════════════════════
// INICIALIZAÇÃO
// ═══════════════════════════════════════

OnInit:
	.event_running = 0;
	.event_participants = 0;
	.event_name$ = "";
	
	debugmes "[EVENT] Sistema inicializado";
	end;

// ═══════════════════════════════════════
// INICIAR EVENTO
// ═══════════════════════════════════════

OnStartEvent:
	// Recebe: $@event_name$ e $@event_duration
	
	if (.event_running) {
		debugmes "[EVENT] Tentativa de iniciar evento já rodando";
		end;
	}
	
	.event_running = 1;
	.event_participants = 0;
	.event_name$ = $@event_name$;
	.event_duration = $@event_duration;
	.event_start_time = gettimetick(2);
	
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all;
	announce "  🎉 EVENTO: " + .event_name$, bc_all;
	announce "  Duração: " + .event_duration + " minutos", bc_all;
	announce "  Use @joinevent para participar!", bc_all;
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all;
	
	// Agendar fim do evento
	.@end_ms = .event_duration * 60000;
	addtimer .@end_ms, "EventSystem::OnEndEvent";
	
	// Avisos
	.@warning1 = (.event_duration * 60000) - 300000;  // 5 min antes
	if (.@warning1 > 0) {
		addtimer .@warning1, "EventSystem::OnWarning5Min";
	}
	
	.@warning2 = (.event_duration * 60000) - 60000;   // 1 min antes
	if (.@warning2 > 0) {
		addtimer .@warning2, "EventSystem::OnWarning1Min";
	}
	
	debugmes "[EVENT] Iniciado: " + .event_name$;
	debugmes "[EVENT] Duração: " + .event_duration + " minutos";
	
	end;

// ═══════════════════════════════════════
// AVISOS
// ═══════════════════════════════════════

OnWarning5Min:
	if (.event_running) {
		announce "⏰ Evento termina em 5 minutos!", bc_all | bc_yellow;
	}
	end;

OnWarning1Min:
	if (.event_running) {
		announce "⏰ Evento termina em 1 minuto!", bc_all | bc_red;
	}
	end;

// ═══════════════════════════════════════
// JOGADOR ENTRAR NO EVENTO
// ═══════════════════════════════════════

OnJoinEvent:
	// Chamado com doevent (tem contexto de player)
	
	if (!.event_running) {
		dispbottom "Nenhum evento ativo!";
		end;
	}
	
	if (@in_event) {
		dispbottom "Você já está no evento!";
		end;
	}
	
	// Entrar no evento
	@in_event = 1;
	@event_entry_time = gettimetick(2);
	.event_participants++;
	
	announce strcharinfo(0) + " entrou no evento!", bc_all | bc_blue;
	
	// Buffs de participação
	sc_start SC_BLESSING, 300000, 10;
	sc_start SC_INCREASEAGI, 300000, 10;
	
	dispbottom "Você entrou no evento: " + .event_name$;
	dispbottom "Participantes: " + .event_participants;
	
	debugmes "[EVENT] " + strcharinfo(0) + " entrou no evento";
	
	end;

// ═══════════════════════════════════════
// JOGADOR SAIR DO EVENTO
// ═══════════════════════════════════════

OnLeaveEvent:
	if (!@in_event) {
		dispbottom "Você não está no evento!";
		end;
	}
	
	@in_event = 0;
	.event_participants--;
	
	announce strcharinfo(0) + " saiu do evento!", bc_self;
	
	warp "SavePoint", 0, 0;
	
	debugmes "[EVENT] " + strcharinfo(0) + " saiu do evento";
	
	end;

// ═══════════════════════════════════════
// FINALIZAR EVENTO
// ═══════════════════════════════════════

OnEndEvent:
	if (!.event_running) {
		end;
	}
	
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all;
	announce "  🏆 EVENTO FINALIZADO!", bc_all;
	announce "  " + .event_name$, bc_all;
	announce "  Participantes: " + .event_participants, bc_all;
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all;
	
	.event_running = 0;
	
	// Recompensar participantes
	donpcevent "EventSystem::OnRewardAll";
	
	debugmes "[EVENT] Finalizado: " + .event_name$;
	debugmes "[EVENT] Participantes: " + .event_participants;
	
	end;

// ═══════════════════════════════════════
// RECOMPENSAR TODOS
// ═══════════════════════════════════════

OnRewardAll:
	// Iterar por todos online
	.@online = getunits(BL_PC, .@players);
	
	for (.@i = 0; .@i < .@online; .@i++) {
		if (attachrid(.@players[.@i])) {
			if (@in_event) {
				// Calcular tempo de participação
				.@time_in_event = gettimetick(2) - @event_entry_time;
				.@minutes = .@time_in_event / 60;
				
				// Recompensa baseada no tempo
				.@exp_reward = .@minutes * 5000;
				.@zeny_reward = .@minutes * 1000;
				
				getexp .@exp_reward, .@exp_reward / 2;
				Zeny += .@zeny_reward;
				getitem 512, 10;
				
				announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_green;
				announce "  RECOMPENSA DE EVENTO!", bc_self | bc_green;
				announce "  EXP: +" + .@exp_reward, bc_self | bc_green;
				announce "  Zeny: +" + .@zeny_reward, bc_self | bc_green;
				announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_green;
				
				// Reset
				@in_event = 0;
				@event_entry_time = 0;
			}
		}
	}
	
	debugmes "[EVENT] Recompensas distribuídas";
	
	end;

// ═══════════════════════════════════════
// OBTER ESTATÍSTICAS
// ═══════════════════════════════════════

OnGetStats:
	// Retornar via variáveis globais
	$@event_running = .event_running;
	$@event_participants = .event_participants;
	$@event_name$ = .event_name$;
	
	if (.event_running) {
		$@event_elapsed = gettimetick(2) - .event_start_time;
	} else {
		$@event_elapsed = 0;
	}
	
	end;
}

// ═══════════════════════════════════════
// NPC DE CONTROLE (GM)
// ═══════════════════════════════════════

prontera,155,150,4	script	Event Control	4_M_SAGE_C	{
	if (getgmlevel() < 90) {
		mes "[Eventos]";
		mes "Acesso restrito a GMs!";
		close;
	}
	
	mes "[Controle de Eventos]";
	mes "Gerenciar eventos do servidor";
	next;
	
	// Obter status
	donpcevent "EventSystem::OnGetStats";
	
	mes "[Status Atual]";
	mes " ";
	mes "Status: " + ($@event_running ? "^00FF00Ativo^000000" : "^FF0000Inativo^000000");
	
	if ($@event_running) {
		mes "Evento: ^0000FF" + $@event_name$ + "^000000";
		mes "Participantes: ^0000FF" + $@event_participants + "^000000";
		
		.@elapsed_min = $@event_elapsed / 60;
		mes "Tempo decorrido: " + .@elapsed_min + " minutos";
	}
	
	next;
	
	if ($@event_running) {
		switch (select("Finalizar Evento:Atualizar Stats:Sair")) {
		case 1:
			mes "Finalizar evento atual?";
			next;
			
			if (select("Sim:Não") == 1) {
				donpcevent "EventSystem::OnEndEvent";
				mes "Evento finalizado!";
			}
			break;
			
		case 2:
			mes "Stats atualizadas!";
			break;
			
		case 3:
			mes "Até mais!";
			close;
		}
	} else {
		switch (select("Iniciar Evento:Sair")) {
		case 1:
			mes "Nome do evento:";
			next;
			
			input .@name$;
			
			if (.@name$ == "") {
				mes "Nome inválido!";
				close;
			}
			
			mes "Duração (minutos):";
			next;
			
			input .@duration;
			
			if (.@duration <= 0 || .@duration > 120) {
				mes "Duração inválida! (1-120)";
				close;
			}
			
			mes "Iniciar evento?";
			mes " ";
			mes "Nome: " + .@name$;
			mes "Duração: " + .@duration + " min";
			next;
			
			if (select("Sim:Não") == 1) {
				$@event_name$ = .@name$;
				$@event_duration = .@duration;
				
				donpcevent "EventSystem::OnStartEvent";
				
				mes "Evento iniciado!";
			}
			break;
			
		case 2:
			mes "Até mais!";
			close;
		}
	}
	
	close;
}

// ═══════════════════════════════════════
// NPC PARA JOGADORES
// ═══════════════════════════════════════

prontera,160,150,4	script	Event Joiner	4_F_SISTER	{
	mes "[Participar de Eventos]";
	
	// Obter stats
	donpcevent "EventSystem::OnGetStats";
	
	if (!$@event_running) {
		mes "Nenhum evento ativo no momento!";
		mes " ";
		mes "Fique atento aos anúncios!";
		close;
	}
	
	mes "Evento ativo:";
	mes "^0000FF" + $@event_name$ + "^000000";
	mes " ";
	mes "Participantes: ^0000FF" + $@event_participants + "^000000";
	next;
	
	if (@in_event) {
		mes "Você já está participando!";
		mes " ";
		
		.@time_in = (gettimetick(2) - @event_entry_time) / 60;
		mes "Tempo no evento: " + .@time_in + " minutos";
		mes " ";
		mes "Deseja sair do evento?";
		next;
		
		if (select("Sim:Não") == 1) {
			// Usar doevent porque precisa de contexto do player
			doevent "EventSystem::OnLeaveEvent";
			
			mes "Você saiu do evento!";
		}
	} else {
		mes "Deseja participar?";
		next;
		
		if (select("Sim:Não") == 1) {
			mes "Entrando no evento...";
			close2;
			
			// Usar doevent porque precisa de contexto do player
			doevent "EventSystem::OnJoinEvent";
			
			end;
		}
	}
	
	close;
}
```

---

## 🔍 Análise Linha por Linha (Passagem de Dados)

```javascript
$@log_message$ = .@msg$;
```
**→** Armazena mensagem em variável GLOBAL temporária  
**→** Prefixo `$@` = global temporária (limpa ao reiniciar)

```javascript
donpcevent "LogSystem::OnLogInfo";
```
**→** Chama label OnLogInfo NO NPC LogSystem  
**→** Executa SEM contexto de player (RID = 0)

```javascript
debugmes "[LOG - INFO] " + $@log_message$;
```
**→** Dentro do OnLogInfo, acessa a variável global  
**→** Padrão comum: passar dados via variáveis globais temporárias

```javascript
doevent "EventSystem::OnJoinEvent";
```
**→** Chama label COM contexto do player  
**→** Dentro do label, pode usar `strcharinfo(0)`, `getitem`, etc.

---

## 🎯 Casos de Uso Reais

### Quando Usar Labels Customizados?

✅ **Modularização**
```javascript
OnInit:
OnStart:
OnStop:
OnReset:
```

✅ **Comunicação entre NPCs**
```javascript
donpcevent "NPCsys::OnProcess";
```

✅ **Callbacks**
```javascript
OnCallback:
    // Executado por outros sistemas
    end;
```

✅ **Chain Events**
```javascript
OnStep1:
    // ...
    donpcevent "System::OnStep2";
    end;
```

✅ **APIs Internas**
```javascript
OnGetData:
OnSetData:
OnValidate:
```

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Usar doevent Sem Contexto

```javascript
// ✗ PROBLEMA:
-	script	System	-1,{
end;

OnInit:
	// Não tem player aqui!
	doevent "Buff::OnApply";  // RID = 0!
}
```

```javascript
// ✓ CORRETO:
-	script	System	-1,{
end;

OnInit:
	// Use donpcevent para labels sem contexto
	donpcevent "System::OnStart";
	end;
}

// NPC interativo:
prontera,150,150,4	script	NPC	4_M_SAGE_C	{
	// Aqui TEM contexto de player
	doevent "Buff::OnApply";  // OK!
	close;
}
```

---

### Erro 2: Nome Incorreto do Label

```javascript
// ✗ ERRO:
donpcevent "LogSystem::onLogInfo";  // Minúsculo!
// Labels são case-sensitive!
```

```javascript
// ✓ CORRETO:
donpcevent "LogSystem::OnLogInfo";  // Exatamente como definido
```

---

### Erro 3: Esquecer end;

```javascript
// ✗ PROBLEMA:
OnMyLabel:
	announce "Teste", bc_all;
	// Sem end; = continua para próximo label!
OnMyLabel2:
	announce "Isso também executa!", bc_all;
	end;
```

```javascript
// ✓ CORRETO:
OnMyLabel:
	announce "Teste", bc_all;
	end;  // Para aqui!

OnMyLabel2:
	announce "Outro label", bc_all;
	end;
```

---

## 🎮 Exercícios Práticos

### Desafio 1: Básico - Sistema de Notificações

**Objetivo:** Sistema centralizado de notificações

**Requisitos:**
- Labels: OnNotifyAll, OnNotifyGuild, OnNotifyParty
- Passar mensagem via variável global
- Usar announce com flags corretos

---

### Desafio 2: Intermediário - Sistema de Quests Modular

**Objetivo:** Sistema de quests com labels

**Requisitos:**
- OnQuestStart, OnQuestProgress, OnQuestComplete
- Comunicação entre NPCs de quest
- Validação de progresso via labels
- Recompensas via label customizado

---

### Desafio 3: Avançado - Sistema de Callbacks

**Objetivo:** Sistema genérico de callbacks

**Requisitos:**
- NPCs se registram para receber callbacks
- Array de callbacks armazenado
- OnTriggerCallbacks executa todos
- Passar dados via variáveis globais

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **Labels customizados** = pontos de entrada nomeados  
✅ `donpcevent` = chama label SEM contexto de player  
✅ `doevent` = chama label COM contexto de player  
✅ Passar dados via variáveis globais (`$@`)  
✅ Modularização de código  
✅ Comunicação entre NPCs  
✅ Chain events com labels  
✅ Sistemas de callbacks  
✅ Arquitetura profissional  

### Checklist de Verificação

- [ ] Sei criar labels customizados?
- [ ] Entendo diferença entre donpcevent e doevent?
- [ ] Posso passar dados entre NPCs?
- [ ] Sei modularizar código com labels?
- [ ] Entendo quando usar cada tipo?
- [ ] Posso criar chain events?

---

## 🔗 Próximos Passos

**Próxima Aula:** [addtimer - Timers Individuais](aula-08-addtimer.md)

Na próxima aula você aprenderá:
- `addtimer` para timers individuais por jogador
- `deltimer` para cancelar timers
- Buffs temporários com avisos
- Sistema de cooldowns
- Auto-heal com timers

**Prepare-se para:** Criar sistemas temporais precisos!

---

**[→ Próxima Aula: addtimer](aula-08-addtimer.md)**

[← Aula Anterior: OnNPCKillEvent](aula-06-onnpckill.md) | [Voltar ao Módulo 6](README.md) | [📚 Índice Geral](../README.md)
