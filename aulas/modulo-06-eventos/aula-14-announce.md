# Aula 14: announce e mapannounce - Sistema de Anúncios

## 🎯 Objetivo da Aula

Dominar os sistemas de anúncios (`announce`, `mapannounce`) para criar comunicação visual eficiente, notificações formatadas, tickers automáticos e sistemas de prioridade.

**Duração estimada:** 1h 45min  
**Nível:** Intermediário  
**Pré-requisito:** Aulas 01-13 completas

---

## 📖 Por Que Isso Importa?

Anúncios são a **principal forma de comunicação visual** do servidor com jogadores:

**Sem sistema de anúncios:**
- ❌ Jogadores perdidos sem info
- ❌ Eventos passam despercebidos
- ❌ Sem feedback de ações
- ❌ Experiência confusa

**Com sistema bem feito:**
- ✅ Comunicação clara e visual
- ✅ Eventos bem divulgados
- ✅ Feedback imediato
- ✅ Priorização de informações
- ✅ Experiência profissional!

### Analogia do Mundo Real

```
SERVIDOR SEM ANÚNCIOS:       SERVIDOR COM ANÚNCIOS:
┌────────────────────┐      ┌──────────────────────────┐
│ Aeroporto sem      │      │ Aeroporto com displays   │
│ painéis/avisos     │  VS  │ • Voos na tela           │
│ Ninguém sabe nada  │      │ • Anúncios sonoros       │
│ Caos total         │      │ • Prioridade por cor     │
└────────────────────┘      │ • Todos informados       │
                            └──────────────────────────┘
```

**announce** = Sistema de informação do servidor!

---

## 💡 Tipos de Announce

### announce - Anúncio Principal

```javascript
// Sintaxe:
announce "mensagem", flags;
announce "mensagem", flags | cor;

// Exemplos:
announce "Evento iniciado!", bc_all;
announce "Servidor reinicia em 5min!", bc_all | bc_red;
```

### mapannounce - Anúncio por Mapa

```javascript
// Sintaxe:
mapannounce "nome_mapa", "mensagem", flags;
mapannounce "nome_mapa", "mensagem", flags | cor;

// Exemplos:
mapannounce "prontera", "Boss spawnado!", bc_map;
mapannounce "prontera", "PvP ativo!", bc_map | bc_red;
```

---

## 📝 Flags de Alcance

```
HIERARQUIA DE ALCANCE
=====================

bc_all     → Todos no servidor
   ↓
bc_map     → Todos no mesmo mapa
   ↓
bc_area    → Área próxima (raio)
   ↓
bc_self    → Apenas o jogador

CORES (usar com |):
═══════════════════
bc_blue    → Azul (informação)
bc_green   → Verde (sucesso)
bc_yellow  → Amarelo (aviso)
bc_red     → Vermelho (crítico)
```

### Combinações

```javascript
// Combinar flags com | (OR bit-a-bit)
announce "msg", bc_all | bc_blue;     // Todos, azul
announce "msg", bc_map | bc_red;      // Mapa, vermelho
announce "msg", bc_self | bc_green;   // Player, verde
```

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Básico - Sistema de Anúncios Formatados

**Objetivo:** Funções helper para anúncios padronizados.

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE NOTIFICAÇÕES FORMATADAS
//═══════════════════════════════════════════════════════════

-	script	NotificationSystem	-1,{
end;

// ═══════════════════════════════════════
// FUNÇÕES DE NOTIFICAÇÃO
// ═══════════════════════════════════════

function	NotifySuccess	{
	// getarg(0) = mensagem
	// getarg(1, bc_self) = flag (padrão: bc_self)
	
	.@msg$ = getarg(0);
	.@flag = getarg(1, bc_self);
	
	announce "━━━━━━━━━━━━━━━━━━━━", .@flag | bc_green;
	announce "  ✓ " + .@msg$, .@flag | bc_green;
	announce "━━━━━━━━━━━━━━━━━━━━", .@flag | bc_green;
	
	return 1;
}

function	NotifyError	{
	.@msg$ = getarg(0);
	.@flag = getarg(1, bc_self);
	
	announce "━━━━━━━━━━━━━━━━━━━━", .@flag | bc_red;
	announce "  ✗ " + .@msg$, .@flag | bc_red;
	announce "━━━━━━━━━━━━━━━━━━━━", .@flag | bc_red;
	
	return 1;
}

function	NotifyWarning	{
	.@msg$ = getarg(0);
	.@flag = getarg(1, bc_self);
	
	announce "━━━━━━━━━━━━━━━━━━━━", .@flag | bc_yellow;
	announce "  ⚠ " + .@msg$, .@flag | bc_yellow;
	announce "━━━━━━━━━━━━━━━━━━━━", .@flag | bc_yellow;
	
	return 1;
}

function	NotifyInfo	{
	.@msg$ = getarg(0);
	.@flag = getarg(1, bc_self);
	
	announce "━━━━━━━━━━━━━━━━━━━━", .@flag | bc_blue;
	announce "  ℹ " + .@msg$, .@flag | bc_blue;
	announce "━━━━━━━━━━━━━━━━━━━━", .@flag | bc_blue;
	
	return 1;
}

function	NotifyBox	{
	// getarg(0) = título
	// getarg(1) = mensagem linha 1
	// getarg(2, "") = mensagem linha 2
	// getarg(3, "") = mensagem linha 3
	// getarg(4, bc_self) = flag
	
	.@title$ = getarg(0);
	.@msg1$ = getarg(1);
	.@msg2$ = getarg(2, "");
	.@msg3$ = getarg(3, "");
	.@flag = getarg(4, bc_self);
	
	announce "╔════════════════════════════════╗", .@flag;
	announce "║  " + .@title$, .@flag;
	announce "╠════════════════════════════════╣", .@flag;
	announce "║  " + .@msg1$, .@flag;
	
	if (.@msg2$ != "") {
		announce "║  " + .@msg2$, .@flag;
	}
	
	if (.@msg3$ != "") {
		announce "║  " + .@msg3$, .@flag;
	}
	
	announce "╚════════════════════════════════╝", .@flag;
	
	return 1;
}
}

// ═══════════════════════════════════════
// NPC TESTADOR
// ═══════════════════════════════════════

prontera,155,150,4	script	Notification Tester	4_M_BARBER	{
	mes "[Testador de Notificações]";
	mes "Testar notificações formatadas!";
	next;
	
	mes "[Escolha o Tipo]";
	next;
	
	switch (select("Sucesso:Erro:Aviso:Info:Box Grande:Sair")) {
	case 1:
		callfunc("NotifySuccess", "Operação concluída com sucesso!");
		mes "Notificação enviada!";
		break;
		
	case 2:
		callfunc("NotifyError", "Falha na operação!");
		mes "Notificação enviada!";
		break;
		
	case 3:
		callfunc("NotifyWarning", "Atenção necessária!");
		mes "Notificação enviada!";
		break;
		
	case 4:
		callfunc("NotifyInfo", "Informação importante!");
		mes "Notificação enviada!";
		break;
		
	case 5:
		callfunc("NotifyBox", 
			"EVENTO ESPECIAL",
			"Bônus de EXP ativo!",
			"+100% EXP por 1 hora",
			"Aproveite!"
		);
		mes "Box enviado!";
		break;
		
	case 6:
		mes "Até mais!";
		close;
	}
	
	close;
}
```

---

### Exemplo 2: Intermediário - Sistema de Ticker

**Objetivo:** Anúncios rotativos automáticos.

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE TICKER AUTOMÁTICO
//═══════════════════════════════════════════════════════════

-	script	TickerSystem	-1,{
end;

OnInit:
	// ═══════════════════════════════════════
	// MENSAGENS DO TICKER
	// ═══════════════════════════════════════
	
	setarray .ticker_messages$[0],
		"Bem-vindo ao servidor!",
		"Visite nosso site: www.servidor.com",
		"Participe de eventos diários!",
		"Use @commands para ver comandos",
		"Denuncie bugs aos GMs",
		"Respeite outros jogadores",
		"PvP disponível em áreas específicas",
		"Happy Hour: 18h-21h (2x EXP!)";
	
	.ticker_count = getarraysize(.ticker_messages$);
	.ticker_index = 0;
	.ticker_enabled = 1;
	.ticker_interval = 60;  // 1 minuto
	
	debugmes "[TICKER] Sistema inicializado";
	debugmes "[TICKER] " + .ticker_count + " mensagens carregadas";
	debugmes "[TICKER] Intervalo: " + .ticker_interval + "s";
	
	// Iniciar timer
	initnpctimer;
	
	end;

OnTimer60000:  // A cada 1 minuto
	if (!.ticker_enabled) {
		initnpctimer;
		end;
	}
	
	// ═══════════════════════════════════════
	// MOSTRAR MENSAGEM ATUAL
	// ═══════════════════════════════════════
	
	.@msg$ = .ticker_messages$[.ticker_index];
	
	announce "━━ " + .@msg$ + " ━━", bc_all | bc_blue;
	
	debugmes "[TICKER] Anunciado (#" + .ticker_index + "): " + .@msg$;
	
	// ═══════════════════════════════════════
	// PRÓXIMA MENSAGEM
	// ═══════════════════════════════════════
	
	.ticker_index++;
	
	if (.ticker_index >= .ticker_count) {
		.ticker_index = 0;  // Volta para primeira
	}
	
	// Reiniciar timer
	initnpctimer;
	
	end;

OnToggle:
	.ticker_enabled = !.ticker_enabled;
	
	announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_yellow;
	announce "  Ticker: " + (.ticker_enabled ? "Ativado" : "Desativado"), bc_all | bc_yellow;
	announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_yellow;
	
	debugmes "[TICKER] Toggled: " + (.ticker_enabled ? "ON" : "OFF");
	
	end;
}

// ═══════════════════════════════════════
// CONTROLE DO TICKER (GM)
// ═══════════════════════════════════════

prontera,160,150,4	script	Ticker Control	4_F_SISTER	{
	if (getgmlevel() < 90) {
		mes "Acesso restrito!";
		close;
	}
	
	mes "[Controle do Ticker]";
	
	.@enabled = getvariableofnpc(.ticker_enabled, "TickerSystem");
	
	mes "Status: " + (.@enabled ? "^00FF00Ativo^000000" : "^FF0000Inativo^000000");
	next;
	
	mes "O que fazer?";
	next;
	
	switch (select("Toggle On/Off:Ver Mensagens:Sair")) {
	case 1:
		donpcevent "TickerSystem::OnToggle";
		mes "Ticker " + (.@enabled ? "desativado" : "ativado") + "!";
		break;
		
	case 2:
		.@count = getvariableofnpc(.ticker_count, "TickerSystem");
		
		mes "[Mensagens do Ticker]";
		mes "Total: " + .@count;
		mes " ";
		
		for (.@i = 0; .@i < .@count && .@i < 5; .@i++) {
			.@msg$ = getvariableofnpc(.ticker_messages$[.@i], "TickerSystem");
			mes (.@i + 1) + ". " + .@msg$;
		}
		
		if (.@count > 5) {
			mes "... e mais " + (.@count - 5);
		}
		break;
		
	case 3:
		mes "Até mais!";
		close;
	}
	
	close;
}
```

---

### Exemplo 3: Avançado - Sistema de Prioridade

**Objetivo:** Anúncios com níveis de prioridade e formatação automática.

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE ANÚNCIOS COM PRIORIDADE
//═══════════════════════════════════════════════════════════

-	script	PriorityAnnounce	-1,{
end;

OnAnnounce:
	// Recebe:
	// $@announce_priority (1-5)
	// $@announce_msg$
	// $@announce_scope = "all", "map", "self"
	
	.@priority = $@announce_priority;
	.@msg$ = $@announce_msg$;
	.@scope$ = $@announce_scope;
	
	// ═══════════════════════════════════════
	// DEFINIR FORMATAÇÃO POR PRIORIDADE
	// ═══════════════════════════════════════
	
	switch (.@priority) {
	case 5:  // CRÍTICO
		.@symbol$ = "⚠⚠⚠";
		.@color = bc_red;
		.@border$ = "═══════════════════════════════";
		break;
		
	case 4:  // ALTO
		.@symbol$ = "⚠⚠";
		.@color = bc_yellow;
		.@border$ = "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
		break;
		
	case 3:  // MÉDIO
		.@symbol$ = "⚠";
		.@color = bc_blue;
		.@border$ = "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
		break;
		
	case 2:  // BAIXO
		.@symbol$ = "ℹ";
		.@color = bc_green;
		.@border$ = "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
		break;
		
	case 1:  // INFO
	default:
		.@symbol$ = "•";
		.@color = 0;  // Sem cor
		.@border$ = "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
		break;
	}
	
	// ═══════════════════════════════════════
	// DEFINIR ESCOPO
	// ═══════════════════════════════════════
	
	switch (.@scope$) {
	case "all":
		.@flag = bc_all;
		break;
	case "map":
		.@flag = bc_map;
		break;
	case "self":
		.@flag = bc_self;
		break;
	default:
		.@flag = bc_all;
		break;
	}
	
	// Combinar com cor
	.@final_flag = .@flag | .@color;
	
	// ═══════════════════════════════════════
	// ANUNCIAR
	// ═══════════════════════════════════════
	
	announce .@border$, .@final_flag;
	announce "  " + .@symbol$ + " " + .@msg$, .@final_flag;
	announce .@border$, .@final_flag;
	
	debugmes "[ANNOUNCE] Priority " + .@priority + " (" + .@scope$ + "): " + .@msg$;
	
	end;
}

// ═══════════════════════════════════════
// NPC DE CONTROLE
// ═══════════════════════════════════════

prontera,165,150,4	script	Priority Announcer	4_M_SAGE_C	{
	if (getgmlevel() < 90) {
		mes "Acesso restrito!";
		close;
	}
	
	mes "[Anúncio com Prioridade]";
	mes "Enviar anúncio formatado!";
	next;
	
	// Mensagem
	mes "Digite a mensagem:";
	next;
	
	input .@msg$;
	
	if (.@msg$ == "") {
		mes "Mensagem vazia!";
		close;
	}
	
	// Prioridade
	mes "Escolha a prioridade:";
	next;
	
	switch (select("INFO (1):BAIXO (2):MÉDIO (3):ALTO (4):CRÍTICO (5)")) {
	case 1: .@priority = 1; break;
	case 2: .@priority = 2; break;
	case 3: .@priority = 3; break;
	case 4: .@priority = 4; break;
	case 5: .@priority = 5; break;
	}
	
	// Escopo
	mes "Escolha o escopo:";
	next;
	
	switch (select("Todos (all):Mapa (map):Pessoal (self)")) {
	case 1: .@scope$ = "all"; break;
	case 2: .@scope$ = "map"; break;
	case 3: .@scope$ = "self"; break;
	}
	
	mes "Enviando...";
	mes " ";
	mes "Mensagem: " + .@msg$;
	mes "Prioridade: " + .@priority;
	mes "Escopo: " + .@scope$;
	close2;
	
	$@announce_priority = .@priority;
	$@announce_msg$ = .@msg$;
	$@announce_scope = .@scope$;
	
	donpcevent "PriorityAnnounce::OnAnnounce";
	
	end;
}
```

---

## 🔍 Análise Linha por Linha (Flags)

```javascript
.@flag = bc_all;
.@color = bc_red;
```
**→** Define flag de alcance e cor separadamente

```javascript
.@final_flag = .@flag | .@color;
```
**→** **CRÍTICO:** Operador `|` combina flags (OR bit-a-bit)  
**→** bc_all | bc_red = todos + vermelho

```javascript
announce "msg", .@final_flag;
```
**→** Usa flag combinado  
**→** Resultado: anúncio global em vermelho

---

## 🎯 Casos de Uso Reais

### Quando Usar announce?

✅ **Eventos Globais**
```javascript
announce "Evento iniciado!", bc_all | bc_blue;
```

✅ **Feedback de Ações**
```javascript
announce "Habilidade usada!", bc_self | bc_green;
```

✅ **Avisos de Sistema**
```javascript
announce "Manutenção em 10min!", bc_all | bc_red;
```

### Quando Usar mapannounce?

✅ **Boss Spawn**
```javascript
mapannounce "prontera", "Boss apareceu!", bc_map | bc_red;
```

✅ **Eventos por Mapa**
```javascript
mapannounce "pvp_y_1-1", "PvP em 5min!", bc_map | bc_yellow;
```

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Flags Sem Combinar

```javascript
// ✗ PROBLEMA:
announce "msg", bc_blue;  // Sem escopo!
// Não funciona corretamente
```

```javascript
// ✓ CORRETO:
announce "msg", bc_all | bc_blue;  // Escopo + cor
```

---

### Erro 2: mapannounce com Mapa Errado

```javascript
// ✗ PROBLEMA:
mapannounce "Prontera", "msg", bc_map;  // P maiúsculo!
// Nome do mapa é case-sensitive
```

```javascript
// ✓ CORRETO:
mapannounce "prontera", "msg", bc_map;  // Minúsculo
```

---

## 🎮 Exercícios Práticos

### Desafio 1: Básico - Sistema de Avisos

**Objetivo:** Avisos coloridos por tipo

**Requisitos:**
- Success = verde
- Error = vermelho
- Warning = amarelo
- Info = azul

---

### Desafio 2: Intermediário - Countdown Visual

**Objetivo:** Countdown de 10 a 0 com anúncios

**Requisitos:**
- Anunciar cada segundo
- Cor muda (verde→amarelo→vermelho)
- Efeito especial ao chegar em 0

---

### Desafio 3: Avançado - Sistema de Log Visual

**Objetivo:** Log de eventos em tempo real

**Requisitos:**
- Anunciar kills, deaths, logins
- Cores diferentes por tipo
- Filtro de prioridade
- Toggle on/off

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **announce** = anúncio global/específico  
✅ **mapannounce** = anúncio por mapa  
✅ **Flags de alcance:** bc_all, bc_map, bc_self, bc_area  
✅ **Flags de cor:** bc_blue, bc_green, bc_yellow, bc_red  
✅ **Combinar flags** com `|`  
✅ Notificações formatadas  
✅ Sistema de ticker automático  
✅ Anúncios com prioridade  

### Checklist de Verificação

- [ ] Sei usar announce com flags?
- [ ] Entendo mapannounce?
- [ ] Posso combinar flags com |?
- [ ] Sei criar notificações formatadas?
- [ ] Posso implementar ticker?
- [ ] Entendo sistema de prioridades?

---

## 🔗 Próximos Passos

**Próxima Aula:** [Variáveis Globais em Eventos](aula-15-global-vars.md)

Na próxima aula você aprenderá:
- Tipos de variáveis globais
- Estado global do servidor
- Sistema de configuração
- Cache global
- Estatísticas compartilhadas

**Prepare-se para:** Criar estado compartilhado entre sistemas!

---

**[→ Próxima Aula: Variáveis Globais](aula-15-global-vars.md)**

[← Aula Anterior: doevent e donpcevent](aula-13-doevent.md) | [Voltar ao Módulo 6](README.md) | [📚 Índice Geral](../README.md)
