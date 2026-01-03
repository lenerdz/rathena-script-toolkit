# Aula 07: Eventos Temporais Avançados - Sistemas Automáticos

## 🎯 Objetivo da Aula

Criar sistemas de eventos automáticos complexos, implementar agendamento robusto, construir calendário de eventos dinâmico, gerenciar múltiplos eventos simultâneos, e desenvolver sistemas que reagem ao tempo sem intervenção manual.

**Duração estimada:** 2h30  
**Nível:** Avançado  
**Pré-requisito:** Aulas 01-06

---

## 📖 Eventos Automáticos

**Eventos Automáticos** = Scripts que executam ações baseadas no tempo do servidor, sem interação do player!

### Analogia do Mundo Real

```
SISTEMA DE IRRIGAÇÃO AUTOMÁTICO:

Manual:                     Automático:
═══════                    ═══════════

Você precisa lembrar       Timer verifica:
└─ Regar às 6h             ├─ É 6h da manhã?
   └─ Regar às 18h         │  └─ SIM → Irrigar
      └─ Só funciona       ├─ É 18h?
         se você fizer     │  └─ SIM → Irrigar
                           └─ Loop infinito

EVENTOS TEMPORAIS = Irrigação automática do servidor!
```

---

## 💡 Arquitetura de Event Scheduler

### Componente Principal

```javascript
//═══════════════════════════════════════════════════════════
// EVENT SCHEDULER MASTER
//═══════════════════════════════════════════════════════════

-	script	EventSchedulerMaster	-1	{

OnInit:
	// Inicializar sistema
	callsub(L_CarregarEventos);
	
	// Loop principal
	while (1) {
		callsub(L_ProcessarEventos);
		sleep 60000;  // Verificar a cada 1 minuto
	}
	end;

L_CarregarEventos:
	// ══════════════════════════════════════════════════════
	// CADASTRAR EVENTOS
	// ══════════════════════════════════════════════════════
	
	// Formato: Nome, Hora, Minuto, DiaSemana, Tipo, Ativo
	// DiaSemana: -1 = todos os dias, 0-6 = específico
	
	// Happy Hour (20:00 todos os dias)
	setarray $ev_nome$[0], "Happy Hour";
	setarray $ev_hora[0], 20;
	setarray $ev_min[0], 0;
	setarray $ev_dia[0], -1;
	setarray $ev_tipo$[0], "rates";
	setarray $ev_ativo[0], 0;
	
	// Boss Semanal (Sábado 15:00)
	setarray $ev_nome$[1], "Boss Semanal";
	setarray $ev_hora[1], 15;
	setarray $ev_min[1], 0;
	setarray $ev_dia[1], 6;
	setarray $ev_tipo$[1], "boss";
	setarray $ev_ativo[1], 0;
	
	// Double Drop (Domingo todo)
	setarray $ev_nome$[2], "Double Drop";
	setarray $ev_hora[2], 0;
	setarray $ev_min[2], 0;
	setarray $ev_dia[2], 0;
	setarray $ev_tipo$[2], "drop";
	setarray $ev_ativo[2], 0;
	
	// PvP Hour (18:00-20:00 dias úteis)
	setarray $ev_nome$[3], "PvP Hour";
	setarray $ev_hora[3], 18;
	setarray $ev_min[3], 0;
	setarray $ev_dia[3], -2;  // -2 = dias úteis
	setarray $ev_tipo$[3], "pvp";
	setarray $ev_ativo[3], 0;
	
	// Raid Night (Sexta 21:00)
	setarray $ev_nome$[4], "Raid Night";
	setarray $ev_hora[4], 21;
	setarray $ev_min[4], 0;
	setarray $ev_dia[4], 5;
	setarray $ev_tipo$[4], "raid";
	setarray $ev_ativo[4], 0;
	
	$total_eventos = 5;
	
	announce "Event Scheduler carregado! " + $total_eventos + " eventos registrados.", bc_all;
	
	return;

L_ProcessarEventos:
	.@hora = gettime(3);
	.@min = gettime(2);
	.@dia_semana = gettime(4);
	
	// Processar cada evento
	for (.@i = 0; .@i < $total_eventos; .@i++) {
		// Verificar se deve ativar
		.@deve_ativar = 0;
		
		// Horário correto?
		if (.@hora == $ev_hora[.@i] && .@min == $ev_min[.@i]) {
			// Dia correto?
			if ($ev_dia[.@i] == -1) {
				// Todos os dias
				.@deve_ativar = 1;
			}
			else if ($ev_dia[.@i] == -2) {
				// Dias úteis (Segunda a Sexta)
				if (.@dia_semana >= 1 && .@dia_semana <= 5) {
					.@deve_ativar = 1;
				}
			}
			else if ($ev_dia[.@i] == .@dia_semana) {
				// Dia específico
				.@deve_ativar = 1;
			}
		}
		
		// Ativar evento
		if (.@deve_ativar && $ev_ativo[.@i] == 0) {
			callsub(L_AtivarEvento, .@i);
		}
		// Desativar se necessário (verificar duração)
		else if ($ev_ativo[.@i] == 1) {
			callsub(L_VerificarDesativacao, .@i);
		}
	}
	
	return;

L_AtivarEvento:
	.@idx = getarg(0);
	
	$ev_ativo[.@idx] = 1;
	$ev_inicio_timestamp[.@idx] = gettimetick(2);
	
	.@nome$ = $ev_nome$[.@idx];
	.@tipo$ = $ev_tipo$[.@idx];
	
	announce "╔══════════════════════════════╗", bc_all;
	announce "║  EVENTO: " + .@nome$ + " INICIADO!  ║", bc_all;
	announce "╚══════════════════════════════╝", bc_all;
	
	// Executar ação específica do tipo
	switch (.@tipo$) {
		case "rates": donpcevent "EventRates::OnStart"; break;
		case "boss": donpcevent "EventBoss::OnSpawn"; break;
		case "drop": donpcevent "EventDrop::OnStart"; break;
		case "pvp": donpcevent "EventPvP::OnStart"; break;
		case "raid": donpcevent "EventRaid::OnStart"; break;
	}
	
	return;

L_VerificarDesativacao:
	.@idx = getarg(0);
	
	// Verificar duração (exemplo: 2 horas)
	.@agora = gettimetick(2);
	.@duracao = 7200;  // 2 horas
	
	if (.@agora - $ev_inicio_timestamp[.@idx] >= .@duracao) {
		callsub(L_DesativarEvento, .@idx);
	}
	
	return;

L_DesativarEvento:
	.@idx = getarg(0);
	
	$ev_ativo[.@idx] = 0;
	
	.@nome$ = $ev_nome$[.@idx];
	.@tipo$ = $ev_tipo$[.@idx];
	
	announce "Evento " + .@nome$ + " encerrado!", bc_all;
	
	// Executar ação de desativação
	switch (.@tipo$) {
		case "rates": donpcevent "EventRates::OnEnd"; break;
		case "boss": break;  // Boss já foi morto ou despawnou
		case "drop": donpcevent "EventDrop::OnEnd"; break;
		case "pvp": donpcevent "EventPvP::OnEnd"; break;
		case "raid": donpcevent "EventRaid::OnEnd"; break;
	}
	
	return;
}
```

---

## 📊 Exemplo 1: Event Rates (Happy Hour)

```javascript
//═══════════════════════════════════════════════════════════
// EVENTO: HAPPY HOUR (RATES)
//═══════════════════════════════════════════════════════════

-	script	EventRates	-1	{

OnStart:
	// Ativar rates aumentados
	setbattleflag "base_exp_rate", 200;
	setbattleflag "job_exp_rate", 200;
	setbattleflag "item_rate_common", 150;
	
	announce "╔════════════════════════════════════╗", bc_all;
	announce "║     HAPPY HOUR ATIVADO!            ║", bc_all;
	announce "║                                    ║", bc_all;
	announce "║  • EXP Base/Job: +100%             ║", bc_all;
	announce "║  • Drop de itens: +50%             ║", bc_all;
	announce "║  • Duração: 2 horas                ║", bc_all;
	announce "╚════════════════════════════════════╝", bc_all;
	
	// Efeito visual para todos online
	atcommand "@refresh";
	
	end;

OnEnd:
	// Restaurar rates normais
	setbattleflag "base_exp_rate", 100;
	setbattleflag "job_exp_rate", 100;
	setbattleflag "item_rate_common", 100;
	
	announce "Happy Hour encerrado! Rates normais restaurados.", bc_all;
	
	end;
}
```

---

## 🎮 Exemplo 2: Event Boss (Boss Semanal)

```javascript
//═══════════════════════════════════════════════════════════
// EVENTO: BOSS SEMANAL
//═══════════════════════════════════════════════════════════

-	script	EventBoss	-1	{

OnSpawn:
	// Verificar se já spawnou hoje
	.@hoje = (gettime(7) * 10000) + (gettime(6) * 100) + gettime(5);
	
	if ($boss_ultimo_spawn == .@hoje) {
		// Já spawnou hoje
		end;
	}
	
	$boss_ultimo_spawn = .@hoje;
	
	// Anúncio dramático
	announce "═══════════════════════════════════", bc_all;
	announce "  Uma presença maligna surgiu...", bc_all;
	announce "═══════════════════════════════════", bc_all;
	
	sleep2 3000;
	
	announce "═══════════════════════════════════", bc_all;
	announce "  BOSS SEMANAL SPAWNOU EM PRONTERA!", bc_all;
	announce "═══════════════════════════════════", bc_all;
	
	// Spawnar boss
	.@mob_id = 1734;  // Kiel D-01 (exemplo)
	monster "prontera", 150, 150, "BOSS SEMANAL", .@mob_id, 1, "EventBoss::OnBossKilled";
	
	// Marcar no mapa
	setmapflag "prontera", mf_nowarpto;
	
	// Countdown
	for (.@i = 60; .@i > 0; .@i -= 10) {
		announce "Boss despawnará em " + .@i + " minutos se não for morto!", bc_all;
		sleep2 600000;  // 10 minutos
	}
	
	// Verificar se ainda está vivo
	if (mobcount("prontera", "EventBoss::OnBossKilled") > 0) {
		killmonster "prontera", "EventBoss::OnBossKilled";
		announce "Boss fugiu! Ninguém conseguiu derrotá-lo...", bc_all;
	}
	
	end;

OnBossKilled:
	announce "═══════════════════════════════════", bc_all;
	announce "  BOSS SEMANAL FOI DERROTADO!", bc_all;
	announce "  Parabéns ao grupo vencedor!", bc_all;
	announce "═══════════════════════════════════", bc_all;
	
	// Limpar mapflag
	removemapflag "prontera", mf_nowarpto;
	
	// Recompensa especial para quem deu último hit
	getitem 607, 5;  // 5 Yggdrasil Berry
	getitem 617, 3;  // 3 Old Violet Box
	announce strcharinfo(0) + " recebeu recompensa especial por derrotar o Boss!", bc_all;
	
	end;
}
```

---

## 🔢 Exemplo 3: Sistema de Calendário de Eventos

```javascript
//═══════════════════════════════════════════════════════════
// NPC: CALENDÁRIO DE EVENTOS
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Calendário de Eventos	4_M_SAGE_C	{
	
L_Menu:
	mes "[Calendário de Eventos]";
	mes "^FFD700═══════════════════════════════^000000";
	mes "  CALENDÁRIO DE EVENTOS";
	mes "^FFD700═══════════════════════════════^000000";
	next;
	
	switch(select("Eventos de Hoje:Eventos da Semana:Próximo Evento:Eventos Ativos:Sair")) {
		case 1: goto L_Hoje;
		case 2: goto L_Semana;
		case 3: goto L_Proximo;
		case 4: goto L_Ativos;
		case 5: close;
	}

L_Hoje:
	// ══════════════════════════════════════════════════════
	// EVENTOS DE HOJE
	// ══════════════════════════════════════════════════════
	
	.@dia_semana = gettime(4);
	setarray .@dias$[0], "Domingo", "Segunda", "Terça", "Quarta", 
	                     "Quinta", "Sexta", "Sábado";
	
	mes "[Calendário de Eventos]";
	mes "^00FF00Eventos de Hoje (" + .@dias$[.@dia_semana] + "):^000000";
	mes " ";
	
	.@count = 0;
	
	for (.@i = 0; .@i < $total_eventos; .@i++) {
		// Verifica se é hoje
		.@eh_hoje = 0;
		
		if ($ev_dia[.@i] == -1) {
			.@eh_hoje = 1;  // Todos os dias
		}
		else if ($ev_dia[.@i] == -2 && .@dia_semana >= 1 && .@dia_semana <= 5) {
			.@eh_hoje = 1;  // Dias úteis
		}
		else if ($ev_dia[.@i] == .@dia_semana) {
			.@eh_hoje = 1;  // Dia específico
		}
		
		if (.@eh_hoje) {
			.@nome$ = $ev_nome$[.@i];
			.@hora = $ev_hora[.@i];
			.@min = $ev_min[.@i];
			
			// Formatar hora
			.@hora$ = ((.@hora < 10) ? "0" : "") + .@hora;
			.@min$ = ((.@min < 10) ? "0" : "") + .@min;
			
			// Status
			if ($ev_ativo[.@i]) {
				mes "^00FF00▶ " + .@nome$ + " [ATIVO]^000000";
			}
			else {
				mes "• " + .@nome$ + " (" + .@hora$ + ":" + .@min$ + ")";
			}
			
			.@count++;
		}
	}
	
	if (.@count == 0) {
		mes "Nenhum evento agendado para hoje.";
	}
	
	next;
	goto L_Menu;

L_Semana:
	// ══════════════════════════════════════════════════════
	// EVENTOS DA SEMANA
	// ══════════════════════════════════════════════════════
	
	mes "[Calendário de Eventos]";
	mes "^FFD700Eventos da Semana:^000000";
	mes " ";
	
	setarray .@dias$[0], "Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb";
	
	for (.@dia = 0; .@dia < 7; .@dia++) {
		.@tem_evento = 0;
		
		// Verificar se tem evento neste dia
		for (.@i = 0; .@i < $total_eventos; .@i++) {
			if ($ev_dia[.@i] == .@dia || $ev_dia[.@i] == -1 || 
			   ($ev_dia[.@i] == -2 && .@dia >= 1 && .@dia <= 5)) {
				.@tem_evento = 1;
				break;
			}
		}
		
		if (.@tem_evento) {
			mes "^00FF00" + .@dias$[.@dia] + "^000000";
			
			// Listar eventos do dia
			for (.@i = 0; .@i < $total_eventos; .@i++) {
				.@eh_dia = 0;
				
				if ($ev_dia[.@i] == .@dia || $ev_dia[.@i] == -1 || 
				   ($ev_dia[.@i] == -2 && .@dia >= 1 && .@dia <= 5)) {
					.@eh_dia = 1;
				}
				
				if (.@eh_dia) {
					.@nome$ = $ev_nome$[.@i];
					.@hora = $ev_hora[.@i];
					.@min = $ev_min[.@i];
					
					.@hora$ = ((.@hora < 10) ? "0" : "") + .@hora;
					.@min$ = ((.@min < 10) ? "0" : "") + .@min;
					
					mes "  • " + .@nome$ + " (" + .@hora$ + ":" + .@min$ + ")";
				}
			}
			
			mes " ";
		}
	}
	
	next;
	goto L_Menu;

L_Proximo:
	// ══════════════════════════════════════════════════════
	// PRÓXIMO EVENTO
	// ══════════════════════════════════════════════════════
	
	.@agora = gettimetick(2);
	.@proximo_idx = -1;
	.@menor_diff = 999999999;
	
	// Encontrar próximo evento
	for (.@i = 0; .@i < $total_eventos; .@i++) {
		// Calcular próxima ocorrência
		.@prox_timestamp = callsub(L_CalcularProximaOcorrencia, .@i);
		.@diff = .@prox_timestamp - .@agora;
		
		if (.@diff > 0 && .@diff < .@menor_diff) {
			.@menor_diff = .@diff;
			.@proximo_idx = .@i;
		}
	}
	
	mes "[Calendário de Eventos]";
	
	if (.@proximo_idx >= 0) {
		.@nome$ = $ev_nome$[.@proximo_idx];
		
		// Converter diferença para tempo legível
		.@dias = .@menor_diff / 86400;
		.@horas = (.@menor_diff % 86400) / 3600;
		.@mins = (.@menor_diff % 3600) / 60;
		
		mes "^00FF00Próximo Evento:^000000";
		mes "^FFD700" + .@nome$ + "^000000";
		mes " ";
		mes "Tempo restante:";
		
		if (.@dias > 0) {
			mes .@dias + " dia(s) " + .@horas + "h " + .@mins + "m";
		}
		else if (.@horas > 0) {
			mes .@horas + "h " + .@mins + "m";
		}
		else {
			mes .@mins + " minuto(s)";
		}
	}
	else {
		mes "Nenhum evento agendado.";
	}
	
	next;
	goto L_Menu;

L_Ativos:
	// ══════════════════════════════════════════════════════
	// EVENTOS ATIVOS AGORA
	// ══════════════════════════════════════════════════════
	
	mes "[Calendário de Eventos]";
	mes "^00FF00Eventos Ativos Agora:^000000";
	mes " ";
	
	.@count = 0;
	
	for (.@i = 0; .@i < $total_eventos; .@i++) {
		if ($ev_ativo[.@i]) {
			.@nome$ = $ev_nome$[.@i];
			
			// Tempo restante
			.@agora = gettimetick(2);
			.@inicio = $ev_inicio_timestamp[.@i];
			.@duracao = 7200;  // 2 horas
			.@restante = .@duracao - (.@agora - .@inicio);
			
			.@mins = .@restante / 60;
			
			mes "^00FF00▶ " + .@nome$ + "^000000";
			mes "  Tempo restante: " + .@mins + " minutos";
			mes " ";
			
			.@count++;
		}
	}
	
	if (.@count == 0) {
		mes "Nenhum evento ativo no momento.";
	}
	
	next;
	goto L_Menu;

L_CalcularProximaOcorrencia:
	// Retorna timestamp da próxima ocorrência
	.@idx = getarg(0);
	
	.@hora_ev = $ev_hora[.@idx];
	.@min_ev = $ev_min[.@idx];
	.@dia_ev = $ev_dia[.@idx];
	
	.@agora = gettimetick(2);
	.@hora_atual = gettime(3);
	.@min_atual = gettime(2);
	.@dia_atual = gettime(4);
	
	// Simplificado: assumir que é hoje ou amanhã
	.@hoje_timestamp = .@agora - ((.@hora_atual * 3600) + (.@min_atual * 60));
	.@ev_timestamp = .@hoje_timestamp + ((.@hora_ev * 3600) + (.@min_ev * 60));
	
	// Se já passou hoje, será amanhã
	if (.@ev_timestamp < .@agora) {
		.@ev_timestamp += 86400;
	}
	
	return .@ev_timestamp;
}
```

---

## 🎯 Exemplo 4: Notificações Automáticas

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE NOTIFICAÇÕES
//═══════════════════════════════════════════════════════════

-	script	NotificationSystem	-1	{

OnInit:
	// Loop de notificações
	while (1) {
		callsub(L_VerificarNotificacoes);
		sleep 60000;  // A cada minuto
	}
	end;

L_VerificarNotificacoes:
	// ══════════════════════════════════════════════════════
	// NOTIFICAR EVENTOS PRÓXIMOS
	// ══════════════════════════════════════════════════════
	
	.@agora = gettimetick(2);
	
	for (.@i = 0; .@i < $total_eventos; .@i++) {
		// Pular se já ativo
		if ($ev_ativo[.@i]) continue;
		
		// Calcular próxima ocorrência
		.@prox = callsub(L_CalcularProxima, .@i);
		.@diff = .@prox - .@agora;
		
		// Notificar 30 minutos antes
		if (.@diff > 1740 && .@diff <= 1800) {  // 29-30 min
			// Verificar se já notificou
			if ($ev_notificado_30[.@i] == 0) {
				$ev_notificado_30[.@i] = 1;
				
				.@nome$ = $ev_nome$[.@i];
				announce "Atenção: " + .@nome$ + " começará em 30 minutos!", bc_all;
			}
		}
		// Notificar 5 minutos antes
		else if (.@diff > 240 && .@diff <= 300) {  // 4-5 min
			if ($ev_notificado_5[.@i] == 0) {
				$ev_notificado_5[.@i] = 1;
				
				.@nome$ = $ev_nome$[.@i];
				announce "ATENÇÃO: " + .@nome$ + " começará em 5 MINUTOS!", bc_all;
			}
		}
		// Resetar flags se passou muito tempo
		else if (.@diff > 1800) {
			$ev_notificado_30[.@i] = 0;
			$ev_notificado_5[.@i] = 0;
		}
	}
	
	return;

L_CalcularProxima:
	// Simplificado
	.@idx = getarg(0);
	.@hora = $ev_hora[.@idx];
	.@min = $ev_min[.@idx];
	
	.@agora = gettimetick(2);
	.@hora_atual = gettime(3);
	.@min_atual = gettime(2);
	
	.@base = .@agora - ((.@hora_atual * 3600) + (.@min_atual * 60));
	.@target = .@base + ((.@hora * 3600) + (.@min * 60));
	
	if (.@target < .@agora) {
		.@target += 86400;
	}
	
	return .@target;
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **Event Scheduler Master** - Sistema central  
✅ **Múltiplos eventos** - Gerenciar simultâneos  
✅ **Ativação/Desativação** - Automática por tempo  
✅ **Event Rates** - Happy hour automático  
✅ **Event Boss** - Spawn semanal  
✅ **Calendário** - Visualizar eventos  
✅ **Notificações** - Avisos automáticos  
✅ **donpcevent** - Disparar eventos  

### Checklist de Maestria

- [ ] Criei event scheduler robusto?
- [ ] Gerencio múltiplos eventos?
- [ ] Notif ico players adequadamente?
- [ ] Calendário mostra próximos eventos?
- [ ] Eventos ativam/desativam automaticamente?
- [ ] Sistema é escalável (fácil adicionar eventos)?
- [ ] Logs de eventos para debug?

### Comandos Importantes

```javascript
// Disparar evento em outro NPC
donpcevent "NpcName::LabelName";

// Modificar battle flags
setbattleflag "flag_name", value;

// Spawnar monstro com evento
monster "mapa", x, y, "nome", id, qtd, "NPC::OnLabel";

// Mapflags
setmapflag "mapa", flag;
removemapflag "mapa", flag;

// Contador de monstros
mobcount("mapa", "NPC::OnLabel");
killmonster "mapa", "NPC::OnLabel";
```

### Estrutura Recomendada

```
npc/events/
├─ scheduler_master.txt    (Coordenador)
├─ event_rates.txt         (Happy hour)
├─ event_boss.txt          (Boss semanal)
├─ event_drop.txt          (Double drop)
├─ event_pvp.txt           (PvP hour)
├─ event_raid.txt          (Raid night)
└─ notification.txt        (Notificações)
```

---

**[→ Próxima Aula: Cooldowns e Timers](aula-08-cooldowns-timers.md)**

[← Aula Anterior](aula-06-gettime-timestamps.md) | [Voltar ao Módulo](README.md)

