# Aula 13: doevent e donpcevent - Comunicação Entre NPCs

## 🎯 Objetivo da Aula

Dominar `doevent` e `donpcevent` para criar comunicação entre NPCs, sistemas de broadcast, chain events e arquiteturas modulares complexas.

**Duração estimada:** 2h  
**Nível:** Avançado  
**Pré-requisito:** Aula 07 (Labels Customizados) revisada

---

## 📖 Por Que Isso Importa?

Comunicação entre NPCs é a **base de sistemas complexos**! Permite criar arquiteturas modulares:

**NPCs isolados:**
- ❌ Cada NPC faz tudo sozinho
- ❌ Código duplicado
- ❌ Difícil manutenção
- ❌ Sem coordenação

**NPCs comunicantes:**
- ✅ Sistemas modulares
- ✅ Código reutilizável
- ✅ Fácil manutenção
- ✅ Coordenação perfeita
- ✅ Arquitetura profissional!

### Analogia do Mundo Real

```
SISTEMA ISOLADO:             SISTEMA INTEGRADO:
┌────────────────┐           ┌──────────────────────┐
│ Cada loja faz  │           │ Sistema central:     │
│ seu próprio    │     VS    │ • Estoque unificado  │
│ estoque        │           │ • Vendas sincronizadas│
│ Sem comunicação│           │ • Dados em tempo real│
└────────────────┘           └──────────────────────┘
```

**doevent/donpcevent** = API interna entre sistemas!

---

## 💡 doevent vs donpcevent

Dois comandos similares mas com **diferença crucial**:

### Comparação Visual

```
doevent:
════════
Executa label NO MESMO NPC
    ↓
prontera,150,150,4  script  NPC  {
    doevent "OnMyLabel";
         ↓
    OnMyLabel:  ← Executa aqui (mesmo NPC)
        // código
        end;
}

donpcevent:
═══════════
Executa label EM OUTRO NPC
    ↓
NPC_A:
    donpcevent "NPC_B::OnLabel";
         ↓
NPC_B:
    OnLabel:  ← Executa aqui (outro NPC)
        // código
        end;
```

### Diferenças Importantes

| Característica | doevent | donpcevent |
|---------------|---------|------------|
| **Escopo** | Mesmo NPC | Outro NPC |
| **Sintaxe** | `doevent "Label"` | `donpcevent "NPC::Label"` |
| **Contexto Player** | Mantém RID | Perde RID* |
| **Uso** | Organização interna | Comunicação externa |

*Com attachrid() pode recuperar contexto

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Básico - Broadcast para Listeners

**Objetivo:** Sistema que envia evento para múltiplos NPCs.

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE BROADCAST
//═══════════════════════════════════════════════════════════

-	script	EventBroadcaster	-1,{
end;

OnInit:
	// ═══════════════════════════════════════
	// REGISTRAR LISTENERS
	// ═══════════════════════════════════════
	
	setarray .listeners$[0],
		"Listener1",
		"Listener2",
		"Listener3",
		"Listener4";
	
	.listener_count = getarraysize(.listeners$);
	
	debugmes "[BROADCAST] Sistema inicializado";
	debugmes "[BROADCAST] " + .listener_count + " listeners registrados";
	
	end;

OnBroadcast:
	// Enviar evento para TODOS os listeners
	
	debugmes "[BROADCAST] Enviando para " + .listener_count + " listeners";
	
	for (.@i = 0; .@i < .listener_count; .@i++) {
		donpcevent .listeners$[.@i] + "::OnEvent";
	}
	
	announce "Broadcast enviado para " + .listener_count + " sistemas!", bc_all | bc_blue;
	
	end;

OnBroadcastWithData:
	// Broadcast com dados via variável global
	// Recebe: $@broadcast_data$
	
	debugmes "[BROADCAST] Enviando dados: " + $@broadcast_data$;
	
	for (.@i = 0; .@i < .listener_count; .@i++) {
		donpcevent .listeners$[.@i] + "::OnDataEvent";
	}
	
	end;
}

// ═══════════════════════════════════════
// LISTENERS
// ═══════════════════════════════════════

-	script	Listener1	-1,{
end;

OnEvent:
	announce "🔵 Listener1 recebeu evento!", bc_all | bc_blue;
	debugmes "[LISTENER1] Evento recebido";
	end;

OnDataEvent:
	announce "🔵 Listener1: " + $@broadcast_data$, bc_all | bc_blue;
	debugmes "[LISTENER1] Data: " + $@broadcast_data$;
	end;
}

-	script	Listener2	-1,{
end;

OnEvent:
	announce "🟢 Listener2 recebeu evento!", bc_all | bc_green;
	debugmes "[LISTENER2] Evento recebido";
	end;

OnDataEvent:
	announce "🟢 Listener2: " + $@broadcast_data$, bc_all | bc_green;
	debugmes "[LISTENER2] Data: " + $@broadcast_data$;
	end;
}

-	script	Listener3	-1,{
end;

OnEvent:
	announce "🟡 Listener3 recebeu evento!", bc_all | bc_yellow;
	end;

OnDataEvent:
	announce "🟡 Listener3: " + $@broadcast_data$, bc_all | bc_yellow;
	end;
}

-	script	Listener4	-1,{
end;

OnEvent:
	announce "🔴 Listener4 recebeu evento!", bc_all | bc_red;
	end;

OnDataEvent:
	announce "🔴 Listener4: " + $@broadcast_data$, bc_all | bc_red;
	end;
}

// ═══════════════════════════════════════
// NPC DE CONTROLE
// ═══════════════════════════════════════

prontera,150,150,4	script	Broadcast Control	4_M_SAGE_C	{
	if (getgmlevel() < 90) {
		mes "Acesso restrito a GMs!";
		close;
	}
	
	mes "[Controle de Broadcast]";
	mes "Enviar eventos!";
	next;
	
	mes "[Tipo de Broadcast]";
	next;
	
	switch (select("Broadcast Simples:Broadcast com Dados:Sair")) {
	case 1:
		mes "Enviando broadcast simples...";
		close2;
		
		donpcevent "EventBroadcaster::OnBroadcast";
		
		end;
		
	case 2:
		mes "Digite a mensagem:";
		next;
		
		input .@msg$;
		
		if (.@msg$ == "") {
			mes "Mensagem vazia!";
			close;
		}
		
		mes "Enviando: " + .@msg$;
		close2;
		
		$@broadcast_data$ = .@msg$;
		donpcevent "EventBroadcaster::OnBroadcastWithData";
		
		end;
		
	case 3:
		mes "Até mais!";
		close;
	}
}
```

**Recursos:**
- Broadcast 1-para-N
- Lista de listeners
- Broadcast com e sem dados
- Logs detalhados

---

## 🔍 Análise Linha por Linha (Broadcast)

```javascript
for (.@i = 0; .@i < .listener_count; .@i++) {
```
**→** Loop por todos os listeners registrados

```javascript
	donpcevent .listeners$[.@i] + "::OnEvent";
```
**→** Chama label "OnEvent" em cada listener  
**→** Concatena nome do NPC + "::" + label

```javascript
$@broadcast_data$ = .@msg$;
```
**→** Armazena dados em variável global temporária  
**→** Todos os listeners podem acessar

```javascript
donpcevent .listeners$[.@i] + "::OnDataEvent";
```
**→** Chama label diferente quando tem dados  
**→** Listener lê `$@broadcast_data$` dentro do label

---

## 🎯 Padrões de Comunicação

### 1. Broadcast (1 para N)
```javascript
for (.@i = 0; .@i < .@count; .@i++) {
	donpcevent .npcs$[.@i] + "::OnEvent";
}
```

### 2. Request-Response (pergunta e resposta)
```javascript
// Request
$@request_from$ = strnpcinfo(3);
donpcevent "Service::OnRequest";

// Response
OnResponse:
	// $@response contém resposta
	end;
```

### 3. Chain Events (sequencial)
```javascript
OnStep1:
	// Fazer algo
	donpcevent "System::OnStep2";
	end;
```

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Nome Incorreto do Label

```javascript
// ✗ ERRO:
donpcevent "MyNPC::onLabel";  // Minúsculo!
// Labels são case-sensitive!
```

```javascript
// ✓ CORRETO:
donpcevent "MyNPC::OnLabel";  // Exato!
```

---

### Erro 2: Perder Contexto do Player

```javascript
// ✗ PROBLEMA:
donpcevent "BuffSystem::OnApply";

OnApply:
	mes "Buff!";  // Erro! Sem RID
	close;
```

```javascript
// ✓ CORRETO:
// Salvar RID antes
.@player_rid = getcharid(3);

donpcevent "BuffSystem::OnApply";

OnApply:
	if (attachrid(.@player_rid)) {
		mes "Buff!";  // Funciona!
		close;
	}
	end;
```

---

## 🎮 Exercícios Práticos

### Desafio 1: Básico - Sistema de Notificação

**Objetivo:** Notificar múltiplos sistemas

**Requisitos:**
- 3 sistemas listeners
- Broadcast quando player mata boss
- Cada listener reage diferente

---

### Desafio 2: Intermediário - Request-Response

**Objetivo:** Sistema que consulta dados

**Requisitos:**
- NPC solicita informação
- Sistema processa e responde
- Tipos: player count, server time, event status

---

### Desafio 3: Avançado - Event Pipeline

**Objetivo:** Pipeline de processamento

**Requisitos:**
- 5 estágios sequenciais
- Cada estágio processa e passa adiante
- Falha em qualquer estágio = abortar
- Sucesso = recompensa final

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **doevent** = label no mesmo NPC  
✅ **donpcevent** = label em outro NPC  
✅ Diferença de contexto (RID)  
✅ **Broadcast pattern** (1 para N)  
✅ **Request-response pattern**  
✅ **Chain events** sequenciais  
✅ Passar dados via variáveis globais  
✅ Sistemas modulares e escaláveis  

### Checklist de Verificação

- [ ] Sei diferença entre doevent e donpcevent?
- [ ] Entendo problema de perder RID?
- [ ] Posso criar sistema de broadcast?
- [ ] Sei implementar request-response?
- [ ] Posso criar chain events?

---

## 🔗 Próximos Passos

**Próxima Aula:** [announce e mapannounce - Sistema de Anúncios](aula-14-announce.md)

Na próxima aula você aprenderá:
- Tipos de announce e flags
- mapannounce para mapas específicos
- Notificações formatadas
- Sistema de ticker
- Anúncios com prioridade

**Prepare-se para:** Criar sistemas de comunicação visual!

---

**[→ Próxima Aula: announce e mapannounce](aula-14-announce.md)**

[← Aula Anterior: Cooldown Systems](aula-12-cooldown.md) | [Voltar ao Módulo 6](README.md) | [📚 Índice Geral](../README.md)
