# Aula 09: Sistema de Calendário - Organização Temporal Completa

## 🎯 Objetivo da Aula

Criar um sistema de calendário completo e visual, implementar feriados e datas especiais, gerenciar eventos sazonais, construir interface intuitiva para visualização temporal, e desenvolver sistemas que reagem a datas específicas.

**Duração estimada:** 2h30  
**Nível:** Avançado  
**Pré-requisito:** Aulas 01-08

---

## 📖 O Que É um Sistema de Calendário?

**Calendário** = Interface visual e lógica para organizar, visualizar e reagir a datas e eventos!

### Analogia do Mundo Real

```
AGENDA DE PAPEL:

Sem Sistema:               Com Calendário:
════════════              ═══════════════

"Quando é o evento?"      [CALENDÁRIO VISUAL]
*procura anotações*       ├─ 27 Dez: Evento X
*esquece datas*           ├─ 31 Dez: Ano Novo
*perde compromissos*      └─ 01 Jan: Feriado
                          
                          ✓ Ver mês inteiro
Desorganização            ✓ Eventos marcados
                          ✓ Alertas automáticos
```

---

## 💡 Estrutura de Dados do Calendário

```javascript
//═══════════════════════════════════════════════════════════
// ESTRUTURA DE CALENDÁRIO
//═══════════════════════════════════════════════════════════

-	script	CalendarSystem	-1	{

OnInit:
	// ══════════════════════════════════════════════════════
	// CADASTRAR FERIADOS E EVENTOS ESPECIAIS
	// ══════════════════════════════════════════════════════
	
	// Formato: Dia, Mês, Nome, Tipo
	// Tipo: 0=Feriado, 1=Evento, 2=Temporada
	
	// Janeiro
	setarray $cal_dia[0], 1;
	setarray $cal_mes[0], 1;
	setarray $cal_nome$[0], "Ano Novo";
	setarray $cal_tipo[0], 0;
	
	// Fevereiro - Carnaval (exemplo: dia 20)
	setarray $cal_dia[1], 20;
	setarray $cal_mes[1], 2;
	setarray $cal_nome$[1], "Carnaval";
	setarray $cal_tipo[1], 1;
	
	// Março - Início Outono (dia 20)
	setarray $cal_dia[2], 20;
	setarray $cal_mes[2], 3;
	setarray $cal_nome$[2], "Início do Outono";
	setarray $cal_tipo[2], 2;
	
	// Abril - Páscoa (exemplo: dia 16)
	setarray $cal_dia[3], 16;
	setarray $cal_mes[3], 4;
	setarray $cal_nome$[3], "Páscoa";
	setarray $cal_tipo[3], 0;
	
	// Junho - Início Inverno (dia 21)
	setarray $cal_dia[4], 21;
	setarray $cal_mes[4], 6;
	setarray $cal_nome$[4], "Início do Inverno";
	setarray $cal_tipo[4], 2;
	
	// Julho - Aniversário do Servidor
	setarray $cal_dia[5], 15;
	setarray $cal_mes[5], 7;
	setarray $cal_nome$[5], "Aniversário do Servidor";
	setarray $cal_tipo[5], 1;
	
	// Setembro - Início Primavera (dia 22)
	setarray $cal_dia[6], 22;
	setarray $cal_mes[6], 9;
	setarray $cal_nome$[6], "Início da Primavera";
	setarray $cal_tipo[6], 2;
	
	// Outubro - Halloween
	setarray $cal_dia[7], 31;
	setarray $cal_mes[7], 10;
	setarray $cal_nome$[7], "Halloween";
	setarray $cal_tipo[7], 1;
	
	// Dezembro - Natal
	setarray $cal_dia[8], 25;
	setarray $cal_mes[8], 12;
	setarray $cal_nome$[8], "Natal";
	setarray $cal_tipo[8], 0;
	
	// Dezembro - Ano Novo Eve
	setarray $cal_dia[9], 31;
	setarray $cal_mes[9], 12;
	setarray $cal_nome$[9], "Réveillon";
	setarray $cal_tipo[9], 1;
	
	// Dezembro - Início Verão (dia 21)
	setarray $cal_dia[10], 21;
	setarray $cal_mes[10], 12;
	setarray $cal_nome$[10], "Início do Verão";
	setarray $cal_tipo[10], 2;
	
	$total_eventos_calendario = 11;
	
	announce "Sistema de Calendário carregado! " + $total_eventos_calendario + " datas especiais.", bc_all;
	
	end;
}
```

---

## 📊 Exemplo 1: NPC Calendário Visual

```javascript
//═══════════════════════════════════════════════════════════
// NPC: CALENDÁRIO VISUAL
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Calendário	4_M_SAGE_C	{
	
L_Menu:
	mes "[Calendário]";
	mes "^FFD700╔═══════════════════════════╗^000000";
	mes "^FFD700║   CALENDÁRIO DO SERVIDOR  ║^000000";
	mes "^FFD700╚═══════════════════════════╝^000000";
	next;
	
	switch(select("Ver Mês Atual:Escolher Mês:Próximos Eventos:Hoje:Feriados:Sair")) {
		case 1: callsub(L_VerMesAtual); break;
		case 2: callsub(L_EscolherMes); break;
		case 3: callsub(L_ProximosEventos); break;
		case 4: callsub(L_Hoje); break;
		case 5: callsub(L_Feriados); break;
		case 6: close;
	}
	
	goto L_Menu;

L_VerMesAtual:
	.@mes = gettime(6);
	.@ano = gettime(7);
	
	callsub(L_MostrarMes, .@mes, .@ano);
	return;

L_EscolherMes:
	mes "[Calendário]";
	mes "Escolha o mês:";
	next;
	
	.@escolha = select(
		"Janeiro:Fevereiro:Março:Abril:Maio:Junho:" +
		"Julho:Agosto:Setembro:Outubro:Novembro:Dezembro"
	);
	
	.@ano = gettime(7);
	callsub(L_MostrarMes, .@escolha, .@ano);
	return;

L_MostrarMes:
	// ══════════════════════════════════════════════════════
	// RENDERIZAR MÊS COMPLETO
	// ══════════════════════════════════════════════════════
	
	.@mes = getarg(0);
	.@ano = getarg(1);
	
	// Nomes dos meses
	setarray .@meses$[0], "", "Janeiro", "Fevereiro", "Março", "Abril",
	                      "Maio", "Junho", "Julho", "Agosto", "Setembro",
	                      "Outubro", "Novembro", "Dezembro";
	
	// Dias por mês
	setarray .@dias_mes[0], 0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31;
	
	// Ajustar fevereiro se ano bissexto
	if (.@mes == 2 && .@ano % 4 == 0) {
		.@dias_mes[2] = 29;
	}
	
	.@total_dias = .@dias_mes[.@mes];
	
	mes "[Calendário]";
	mes "^FFD700════════════════════════════^000000";
	mes "^FFD700  " + .@meses$[.@mes] + " " + .@ano + "^000000";
	mes "^FFD700════════════════════════════^000000";
	mes " ";
	mes "^00FF00Dom Seg Ter Qua Qui Sex Sáb^000000";
	
	// Renderizar dias
	.@linha$ = "";
	.@dia_semana_inicio = 0;  // Simplificado
	
	// Espaços iniciais
	for (.@i = 0; .@i < .@dia_semana_inicio; .@i++) {
		.@linha$ += "    ";
	}
	
	// Dias do mês
	for (.@dia = 1; .@dia <= .@total_dias; .@dia++) {
		// Verificar se é dia especial
		.@especial$ = callsub(L_VerificarDiaEspecial, .@dia, .@mes);
		
		// Formatar dia
		.@dia$ = ((.@dia < 10) ? " " : "") + .@dia;
		
		// Cor especial
		if (.@especial$ != "") {
			.@dia$ = "^FFD700" + .@dia$ + "^000000";
		}
		else {
			.@dia$ = .@dia$;
		}
		
		.@linha$ += .@dia$ + "  ";
		
		// Nova linha a cada 7 dias
		if (((.@dia + .@dia_semana_inicio) % 7) == 0) {
			mes .@linha$;
			.@linha$ = "";
		}
	}
	
	// Última linha
	if (.@linha$ != "") {
		mes .@linha$;
	}
	
	mes " ";
	mes "^FFD700Dias em dourado: Eventos especiais^000000";
	
	next;
	
	// Listar eventos do mês
	mes "[Calendário]";
	mes "^00FF00Eventos de " + .@meses$[.@mes] + ":^000000";
	mes " ";
	
	.@count = 0;
	
	for (.@i = 0; .@i < $total_eventos_calendario; .@i++) {
		if ($cal_mes[.@i] == .@mes) {
			.@dia = $cal_dia[.@i];
			.@nome$ = $cal_nome$[.@i];
			.@tipo = $cal_tipo[.@i];
			
			// Ícone por tipo
			if (.@tipo == 0) .@icon$ = "★";  // Feriado
			else if (.@tipo == 1) .@icon$ = "●";  // Evento
			else .@icon$ = "◆";  // Temporada
			
			mes .@icon$ + " Dia " + .@dia + ": ^FFD700" + .@nome$ + "^000000";
			.@count++;
		}
	}
	
	if (.@count == 0) {
		mes "Nenhum evento neste mês.";
	}
	
	next;
	return;

L_VerificarDiaEspecial:
	.@dia = getarg(0);
	.@mes = getarg(1);
	
	for (.@i = 0; .@i < $total_eventos_calendario; .@i++) {
		if ($cal_dia[.@i] == .@dia && $cal_mes[.@i] == .@mes) {
			return $cal_nome$[.@i];
		}
	}
	
	return "";

L_ProximosEventos:
	// ══════════════════════════════════════════════════════
	// PRÓXIMOS 5 EVENTOS
	// ══════════════════════════════════════════════════════
	
	.@hoje_dia = gettime(5);
	.@hoje_mes = gettime(6);
	.@hoje_ano = gettime(7);
	
	// Criar código do dia atual
	.@hoje_codigo = (.@hoje_ano * 10000) + (.@hoje_mes * 100) + .@hoje_dia;
	
	mes "[Calendário]";
	mes "^00FF00Próximos Eventos:^000000";
	mes " ";
	
	// Array temporário para ordenar
	deletearray .@temp_diff[0], 128;
	deletearray .@temp_idx[0], 128;
	
	// Calcular diferença de dias
	for (.@i = 0; .@i < $total_eventos_calendario; .@i++) {
		.@ev_codigo = (.@hoje_ano * 10000) + ($cal_mes[.@i] * 100) + $cal_dia[.@i];
		.@diff = .@ev_codigo - .@hoje_codigo;
		
		// Se já passou este ano, será ano que vem
		if (.@diff < 0) {
			.@diff += 10000;  // Próximo ano
		}
		
		.@temp_diff[.@i] = .@diff;
		.@temp_idx[.@i] = .@i;
	}
	
	// Ordenar (bubble sort simples)
	.@total = $total_eventos_calendario;
	
	for (.@i = 0; .@i < .@total - 1; .@i++) {
		for (.@j = 0; .@j < .@total - .@i - 1; .@j++) {
			if (.@temp_diff[.@j] > .@temp_diff[.@j + 1]) {
				// Trocar diff
				.@temp = .@temp_diff[.@j];
				.@temp_diff[.@j] = .@temp_diff[.@j + 1];
				.@temp_diff[.@j + 1] = .@temp;
				
				// Trocar idx
				.@temp = .@temp_idx[.@j];
				.@temp_idx[.@j] = .@temp_idx[.@j + 1];
				.@temp_idx[.@j + 1] = .@temp;
			}
		}
	}
	
	// Mostrar top 5
	.@mostrar = ((.@total < 5) ? .@total : 5);
	
	for (.@i = 0; .@i < .@mostrar; .@i++) {
		.@idx = .@temp_idx[.@i];
		
		.@dia = $cal_dia[.@idx];
		.@mes = $cal_mes[.@idx];
		.@nome$ = $cal_nome$[.@idx];
		
		// Nome do mês
		setarray .@meses$[0], "", "Jan", "Fev", "Mar", "Abr", "Mai", "Jun",
		                      "Jul", "Ago", "Set", "Out", "Nov", "Dez";
		
		.@data$ = .@dia + " " + .@meses$[.@mes];
		
		mes ((.@i + 1) + ". ^FFD700" + .@nome$ + "^000000");
		mes "   Data: " + .@data$;
		
		// Calcular dias restantes (aproximado)
		.@dias_restantes = .@temp_diff[.@i];
		
		if (.@dias_restantes == 0) {
			mes "   ^00FF00HOJE!^000000";
		}
		else if (.@dias_restantes == 1) {
			mes "   Em 1 dia";
		}
		else if (.@dias_restantes < 30) {
			mes "   Em ~" + .@dias_restantes + " dias";
		}
		
		mes " ";
	}
	
	next;
	return;

L_Hoje:
	// ══════════════════════════════════════════════════════
	// EVENTOS DE HOJE
	// ══════════════════════════════════════════════════════
	
	.@dia = gettime(5);
	.@mes = gettime(6);
	.@ano = gettime(7);
	
	// Nome do dia da semana
	.@dia_semana = gettime(4);
	setarray .@dias$[0], "Domingo", "Segunda", "Terça", "Quarta",
	                     "Quinta", "Sexta", "Sábado";
	
	// Nome do mês
	setarray .@meses$[0], "", "Janeiro", "Fevereiro", "Março", "Abril",
	                      "Maio", "Junho", "Julho", "Agosto", "Setembro",
	                      "Outubro", "Novembro", "Dezembro";
	
	mes "[Calendário]";
	mes "^FFD700════════════════════════════^000000";
	mes "^FFD700        HOJE         ^000000";
	mes "^FFD700════════════════════════════^000000";
	mes " ";
	mes "^00FF00" + .@dias$[.@dia_semana] + "^000000";
	mes .@dia + " de " + .@meses$[.@mes] + " de " + .@ano;
	mes " ";
	
	// Verificar eventos de hoje
	.@count = 0;
	
	for (.@i = 0; .@i < $total_eventos_calendario; .@i++) {
		if ($cal_dia[.@i] == .@dia && $cal_mes[.@i] == .@mes) {
			.@nome$ = $cal_nome$[.@i];
			.@tipo = $cal_tipo[.@i];
			
			if (.@tipo == 0) .@tipo$ = "Feriado";
			else if (.@tipo == 1) .@tipo$ = "Evento";
			else .@tipo$ = "Temporada";
			
			mes "^FFD700" + .@nome$ + "^000000";
			mes "Tipo: " + .@tipo$;
			mes " ";
			
			.@count++;
		}
	}
	
	if (.@count == 0) {
		mes "Nenhum evento especial hoje.";
	}
	
	next;
	return;

L_Feriados:
	// ══════════════════════════════════════════════════════
	// LISTAR TODOS OS FERIADOS
	// ══════════════════════════════════════════════════════
	
	mes "[Calendário]";
	mes "^FFD700Feriados do Ano:^000000";
	mes " ";
	
	setarray .@meses$[0], "", "Jan", "Fev", "Mar", "Abr", "Mai", "Jun",
	                      "Jul", "Ago", "Set", "Out", "Nov", "Dez";
	
	.@count = 0;
	
	for (.@i = 0; .@i < $total_eventos_calendario; .@i++) {
		if ($cal_tipo[.@i] == 0) {  // Feriado
			.@dia = $cal_dia[.@i];
			.@mes = $cal_mes[.@i];
			.@nome$ = $cal_nome$[.@i];
			
			mes "★ " + .@dia + " " + .@meses$[.@mes] + " - ^FFD700" + .@nome$ + "^000000";
			.@count++;
		}
	}
	
	if (.@count == 0) {
		mes "Nenhum feriado cadastrado.";
	}
	
	next;
	return;
}
```

---

## 🎮 Exemplo 2: Eventos Sazonais Automáticos

```javascript
//═══════════════════════════════════════════════════════════
// EVENTOS SAZONAIS
//═══════════════════════════════════════════════════════════

-	script	SeasonalEvents	-1	{

OnInit:
	// Loop para verificar estação
	while (1) {
		callsub(L_VerificarEstacao);
		sleep 3600000;  // Verificar a cada hora
	}
	end;

L_VerificarEstacao:
	.@mes = gettime(6);
	.@dia = gettime(5);
	
	// ══════════════════════════════════════════════════════
	// DETERMINAR ESTAÇÃO (Hemisfério Sul)
	// ══════════════════════════════════════════════════════
	
	.@estacao = callsub(L_GetEstacao);
	
	// Verificar mudança de estação
	if ($estacao_atual != .@estacao) {
		$estacao_atual = .@estacao;
		
		// Anunciar mudança
		switch (.@estacao) {
			case 0:  // Verão
				announce "╔══════════════════════════════╗", bc_all;
				announce "║    VERÃO CHEGOU!             ║", bc_all;
				announce "║  • +20% Drop de frutas       ║", bc_all;
				announce "║  • Monstros de praia ativos  ║", bc_all;
				announce "╚══════════════════════════════╝", bc_all;
				
				setbattleflag "item_rate_heal", 120;
				break;
			
			case 1:  // Outono
				announce "╔══════════════════════════════╗", bc_all;
				announce "║    OUTONO CHEGOU!            ║", bc_all;
				announce "║  • Evento de colheita        ║", bc_all;
				announce "╚══════════════════════════════╝", bc_all;
				break;
			
			case 2:  // Inverno
				announce "╔══════════════════════════════╗", bc_all;
				announce "║    INVERNO CHEGOU!           ║", bc_all;
				announce "║  • Monstros de neve ativos   ║", bc_all;
				announce "║  • +50% EXP em dungeons      ║", bc_all;
				announce "╚══════════════════════════════╝", bc_all;
				
				setbattleflag "base_exp_rate", 150;
				break;
			
			case 3:  // Primavera
				announce "╔══════════════════════════════╗", bc_all;
				announce "║    PRIMAVERA CHEGOU!         ║", bc_all;
				announce "║  • Flores especiais          ║", bc_all;
				announce "║  • +30% Drop rate            ║", bc_all;
				announce "╚══════════════════════════════╝", bc_all;
				
				setbattleflag "item_rate_common", 130;
				break;
		}
	}
	
	return;

L_GetEstacao:
	.@mes = gettime(6);
	
	// Hemisfério Sul
	if (.@mes == 12 || .@mes <= 2) return 0;  // Verão
	if (.@mes >= 3 && .@mes <= 5) return 1;   // Outono
	if (.@mes >= 6 && .@mes <= 8) return 2;   // Inverno
	if (.@mes >= 9 && .@mes <= 11) return 3;  // Primavera
	
	return 0;
}
```

---

## 🔢 Exemplo 3: Contagem Regressiva para Evento

```javascript
//═══════════════════════════════════════════════════════════
// CONTADOR REGRESSIVO
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Countdown	4_M_SAGE_A	{
	
	mes "[Countdown]";
	mes "Contagem regressiva!";
	next;
	
	// ══════════════════════════════════════════════════════
	// EVENTO ALVO: NATAL (25 de Dezembro)
	// ══════════════════════════════════════════════════════
	
	.@alvo_dia = 25;
	.@alvo_mes = 12;
	.@alvo_ano = gettime(7);
	
	.@hoje_dia = gettime(5);
	.@hoje_mes = gettime(6);
	.@hoje_ano = gettime(7);
	
	// Se já passou este ano, será ano que vem
	.@codigo_alvo = (.@alvo_ano * 10000) + (.@alvo_mes * 100) + .@alvo_dia;
	.@codigo_hoje = (.@hoje_ano * 10000) + (.@hoje_mes * 100) + .@hoje_dia;
	
	if (.@codigo_hoje > .@codigo_alvo) {
		.@alvo_ano++;
		.@codigo_alvo = (.@alvo_ano * 10000) + (.@alvo_mes * 100) + .@alvo_dia;
	}
	
	// Calcular diferença (aproximada)
	.@diff = .@codigo_alvo - .@codigo_hoje;
	
	// Converter para dias, meses
	.@meses_restantes = .@diff / 100;
	.@dias_restantes = .@diff % 100;
	
	mes "[Countdown]";
	mes "^FFD700════════════════════════════^000000";
	mes "  NATAL " + .@alvo_ano;
	mes "^FFD700════════════════════════════^000000";
	mes " ";
	
	if (.@diff == 0) {
		emotion e_omg;
		mes "^00FF00É HOJE!!!^000000";
		mes "^FFD700★ FELIZ NATAL! ★^000000";
	}
	else if (.@meses_restantes > 0) {
		mes "Faltam aproximadamente:";
		mes "^00FF00" + .@meses_restantes + " mês(es) e " + .@dias_restantes + " dia(s)^000000";
	}
	else {
		mes "Faltam aproximadamente:";
		mes "^00FF00" + .@dias_restantes + " dia(s)^000000";
	}
	
	// Barra de progresso do ano
	.@dia_ano = gettime(8);
	.@total_dias_ano = 365;
	
	if (.@hoje_ano % 4 == 0) {
		.@total_dias_ano = 366;
	}
	
	mes " ";
	mes "Progresso do ano:";
	mes callfunc("ProgressBar", .@dia_ano, .@total_dias_ano, 20);
	
	close;
}
```

---

## 📚 Funções Úteis de Calendário

```javascript
//═══════════════════════════════════════════════════════════
// BIBLIOTECA DE CALENDÁRIO
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: IS_HOLIDAY (Verificar se é feriado)
// ═══════════════════════════════════════════════════════════
function	script	IsHoliday	{
	.@dia = gettime(5);
	.@mes = gettime(6);
	
	for (.@i = 0; .@i < $total_eventos_calendario; .@i++) {
		if ($cal_dia[.@i] == .@dia && 
		    $cal_mes[.@i] == .@mes && 
		    $cal_tipo[.@i] == 0) {  // Tipo 0 = Feriado
			return 1;
		}
	}
	
	return 0;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: GET_HOLIDAY_NAME
// ═══════════════════════════════════════════════════════════
function	script	GetHolidayName	{
	.@dia = gettime(5);
	.@mes = gettime(6);
	
	for (.@i = 0; .@i < $total_eventos_calendario; .@i++) {
		if ($cal_dia[.@i] == .@dia && 
		    $cal_mes[.@i] == .@mes && 
		    $cal_tipo[.@i] == 0) {
			return $cal_nome$[.@i];
		}
	}
	
	return "";
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: DAYS_IN_MONTH
// ═══════════════════════════════════════════════════════════
function	script	DaysInMonth	{
	.@mes = getarg(0);
	.@ano = getarg(1);
	
	setarray .@dias[0], 0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31;
	
	// Verificar ano bissexto
	if (.@mes == 2 && .@ano % 4 == 0) {
		return 29;
	}
	
	return .@dias[.@mes];
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: IS_LEAP_YEAR
// ═══════════════════════════════════════════════════════════
function	script	IsLeapYear	{
	.@ano = getarg(0);
	
	// Bissexto se divisível por 4, exceto se divisível por 100
	// (a menos que também seja divisível por 400)
	if (.@ano % 400 == 0) return 1;
	if (.@ano % 100 == 0) return 0;
	if (.@ano % 4 == 0) return 1;
	
	return 0;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: GET_WEEK_OF_YEAR
// ═══════════════════════════════════════════════════════════
function	script	GetWeekOfYear	{
	.@dia_ano = gettime(8);
	return (.@dia_ano / 7) + 1;
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **Calendário visual** - Renderização de mês  
✅ **Eventos especiais** - Feriados, temporadas  
✅ **Próximos eventos** - Ordenação por data  
✅ **Eventos sazonais** - Mudanças automáticas  
✅ **Countdown** - Contagem regressiva  
✅ **Funções úteis** - IsHoliday, DaysInMonth, IsLeapYear  
✅ **Interface intuitiva** - Navegação fácil  
✅ **Integração** - Sistema completo  

### Checklist de Maestria

- [ ] Calendário renderiza corretamente?
- [ ] Eventos especiais são marcados visualmente?
- [ ] Sistema detecta mudanças de estação?
- [ ] Contagem regressiva funciona?
- [ ] Anos bissextos são tratados?
- [ ] Interface é intuitiva?
- [ ] Fácil adicionar novos eventos?

### Aplicações Práticas

```
✅ Sistema de eventos sazonais
✅ Bonificações em feriados
✅ Eventos especiais em datas específicas
✅ Interface para players verem próximos eventos
✅ Mudanças automáticas de rates por estação
✅ Contagem regressiva para updates
✅ Aniversários e comemorações
```

### Estrutura Recomendada

```
npc/calendar/
├─ calendar_data.txt       (Dados de eventos)
├─ calendar_npc.txt        (Interface visual)
├─ seasonal_events.txt     (Eventos sazonais)
├─ holiday_bonuses.txt     (Bônus de feriados)
└─ calendar_functions.txt  (Funções utilitárias)
```

---

**[→ Próxima Aula: rand e Probabilidades](aula-10-rand-probabilidades.md)**

[← Aula Anterior](aula-08-cooldowns-timers.md) | [Voltar ao Módulo](README.md)

