# Aula 06: gettime e Timestamps - Manipulando Tempo

## 🎯 Objetivo da Aula

Dominar gettime() e gettimetick(), manipular datas e horários, criar sistemas temporais, implementar cooldowns, resetar dados diariamente, e construir eventos baseados em tempo real no rAthena.

**Duração estimada:** 2h  
**Nível:** Intermediário  
**Pré-requisito:** Aulas 01-05

---

## 📖 O Que É gettime()?

**gettime()** retorna componentes individuais de data/hora do servidor!

### Analogia do Mundo Real

```
RELÓGIO:

Relógio Normal:          gettime():
═══════════════         ══════════

15:30:45                gettime(3) = 15  (hora)
27/12/2025              gettime(2) = 30  (minuto)
                        gettime(1) = 45  (segundo)
                        gettime(5) = 27  (dia)
                        gettime(6) = 12  (mês)
                        gettime(7) = 2025 (ano)
                        gettime(4) = 6   (dia da semana)

Cada "ponteiro" é acessível separadamente!
```

---

## 💡 gettime() - Componentes

```javascript
gettime(tipo)

TIPOS:
1  = Segundo (0-59)
2  = Minuto (0-59)
3  = Hora (0-23)
4  = Dia da semana (0=Domingo, 1=Segunda, ..., 6=Sábado)
5  = Dia do mês (1-31)
6  = Mês (1-12)
7  = Ano (ex: 2025)
8  = Dia do ano (1-366)
```

### Exemplo Básico

```javascript
prontera,150,150,4	script	Relógio	4_M_SAGE_C	{
	
	// Obter componentes
	.@segundo = gettime(1);
	.@minuto = gettime(2);
	.@hora = gettime(3);
	.@dia_semana = gettime(4);
	.@dia = gettime(5);
	.@mes = gettime(6);
	.@ano = gettime(7);
	
	// Nomes dos dias
	setarray .@dias$[0], "Domingo", "Segunda", "Terça", "Quarta", 
	                     "Quinta", "Sexta", "Sábado";
	
	// Nomes dos meses
	setarray .@meses$[0], "", "Janeiro", "Fevereiro", "Março", "Abril",
	                      "Maio", "Junho", "Julho", "Agosto", "Setembro",
	                      "Outubro", "Novembro", "Dezembro";
	
	mes "[Relógio]";
	mes "^FFD700═══ DATA E HORA ═══^000000";
	mes " ";
	mes "Data: ^00FF00" + .@dia + " de " + .@meses$[.@mes] + " de " + .@ano + "^000000";
	mes "Hora: ^00FF00" + .@hora + ":" + .@minuto + ":" + .@segundo + "^000000";
	mes "Dia: ^00FF00" + .@dias$[.@dia_semana] + "^000000";
	
	close;
}
```

---

## 📊 gettimetick() - Timestamps

**gettimetick()** retorna tempo em formato numérico (timestamp)!

```javascript
gettimetick(tipo)

TIPOS:
0  = Tempo desde boot do servidor (ticks)
1  = Tempo desde login do player (ticks)
2  = Timestamp UNIX (segundos desde 1970-01-01)
```

### Timestamps UNIX

```
UNIX Timestamp = Segundos desde 01/01/1970 00:00:00 UTC

Exemplo:
2025-12-27 15:30:00 = 1735315800 segundos

VANTAGEM:
- Fácil calcular diferenças
- Comparação simples
- Armazenamento eficiente
```

---

## 🎮 Exemplo 1: Sistema de Cooldown

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE COOLDOWN
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Buff Diário	4_M_PRIEST	{
	
	mes "[Buff Diário]";
	mes "Receba seu buff gratuito!";
	next;
	
	// ══════════════════════════════════════════════════════
	// VERIFICAR COOLDOWN
	// ══════════════════════════════════════════════════════
	
	.@agora = gettimetick(2);
	.@cooldown = 3600;  // 1 hora em segundos
	
	// Quando foi o último uso?
	if (#ultimo_buff > 0) {
		.@tempo_passado = .@agora - #ultimo_buff;
		.@tempo_restante = .@cooldown - .@tempo_passado;
		
		// Ainda em cooldown?
		if (.@tempo_restante > 0) {
			.@minutos = .@tempo_restante / 60;
			.@segundos = .@tempo_restante % 60;
			
			mes "[Buff Diário]";
			mes "^FF0000Cooldown ativo!^000000";
			mes " ";
			mes "Tempo restante:";
			mes "^FFD700" + .@minutos + "m " + .@segundos + "s^000000";
			
			close;
		}
	}
	
	// ══════════════════════════════════════════════════════
	// DAR BUFF
	// ══════════════════════════════════════════════════════
	
	sc_start SC_INCREASEAGI, 600000, 10;
	sc_start SC_BLESSING, 600000, 10;
	
	// Atualizar último uso
	#ultimo_buff = .@agora;
	
	specialeffect2 EF_BLESSING;
	
	mes "[Buff Diário]";
	mes "^00FF00Buff aplicado!^000000";
	mes " ";
	mes "Próximo buff em: ^FFD7001 hora^000000";
	
	close;
}
```

**Como Funciona:**

```
PRIMEIRA VEZ:
#ultimo_buff = 0
└─ Sem cooldown → Dar buff
   └─ #ultimo_buff = timestamp_atual

SEGUNDA VEZ (30min depois):
.@agora - #ultimo_buff = 1800 segundos
.@tempo_restante = 3600 - 1800 = 1800s (30min)
└─ EM COOLDOWN!

TERCEIRA VEZ (1h10min depois):
.@agora - #ultimo_buff = 4200 segundos
.@tempo_restante = 3600 - 4200 = -600s (negativo)
└─ COOLDOWN ACABOU → Dar buff novamente
```

---

## 🔢 Exemplo 2: Reset Diário

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE RESET DIÁRIO
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Missão Diária	4_M_SAGE_A	{
	
	mes "[Missão Diária]";
	mes "Complete missões diárias!";
	next;
	
	// ══════════════════════════════════════════════════════
	// VERIFICAR SE JÁ É NOVO DIA
	// ══════════════════════════════════════════════════════
	
	.@dia_hoje = gettime(5);  // Dia do mês
	.@mes_hoje = gettime(6);
	.@ano_hoje = gettime(7);
	
	// Criar "código do dia" único: YYYYMMDD
	.@codigo_hoje = (.@ano_hoje * 10000) + (.@mes_hoje * 100) + .@dia_hoje;
	
	// Verificar se é diferente do último dia
	if (#ultimo_dia != .@codigo_hoje) {
		// NOVO DIA! Resetar contadores
		#missoes_completas = 0;
		#ultimo_dia = .@codigo_hoje;
		
		mes "[Missão Diária]";
		mes "^00FF00Novo dia detectado!^000000";
		mes "Suas missões foram resetadas!";
		next;
	}
	
	// ══════════════════════════════════════════════════════
	// MOSTRAR PROGRESSO
	// ══════════════════════════════════════════════════════
	
	.@max_missoes = 5;
	.@restantes = .@max_missoes - #missoes_completas;
	
	mes "[Missão Diária]";
	mes "^FFD700Progresso Diário:^000000";
	mes " ";
	mes "Missões completas: ^00FF00" + #missoes_completas + "/" + .@max_missoes + "^000000";
	mes "Restantes: ^FFD700" + .@restantes + "^000000";
	next;
	
	// ══════════════════════════════════════════════════════
	// FAZER MISSÃO
	// ══════════════════════════════════════════════════════
	
	if (#missoes_completas >= .@max_missoes) {
		mes "[Missão Diária]";
		mes "^FF0000Você completou todas as missões de hoje!^000000";
		mes " ";
		mes "Volte amanhã para mais!";
		close;
	}
	
	mes "[Missão Diária]";
	mes "Completar missão?";
	next;
	
	if (select("Sim:Não") == 2) close;
	
	// Completar missão
	#missoes_completas++;
	
	// Recompensa
	.@exp = 10000;
	.@zeny = 5000;
	
	getexp .@exp, 0;
	Zeny += .@zeny;
	
	mes "[Missão Diária]";
	mes "^00FF00Missão completa!^000000";
	mes " ";
	mes "Recompensas:";
	mes "- " + .@exp + " EXP";
	mes "- " + .@zeny + " Zeny";
	mes " ";
	mes "Missões hoje: ^00FF00" + #missoes_completas + "/" + .@max_missoes + "^000000";
	
	close;
}
```

**Código do Dia:**

```
EXEMPLO:
27/12/2025

Ano:  2025 × 10000 = 20250000
Mês:    12 × 100   =     1200
Dia:    27 × 1     =       27
                    ─────────
CÓDIGO:              20251227

VANTAGEM:
- Único para cada dia
- Fácil comparar (#ultimo_dia != .@codigo_hoje)
- Não depende de hora
```

---

## 🎯 Exemplo 3: Eventos por Horário

```javascript
//═══════════════════════════════════════════════════════════
// EVENTOS AUTOMÁTICOS POR HORÁRIO
//═══════════════════════════════════════════════════════════

-	script	EventScheduler	-1	{

OnInit:
	// Loop infinito para verificar horário
	while (1) {
		callsub(L_VerificarEventos);
		sleep 60000;  // Verificar a cada 1 minuto
	}
	end;

L_VerificarEventos:
	.@hora = gettime(3);
	.@minuto = gettime(2);
	.@dia_semana = gettime(4);
	
	// ══════════════════════════════════════════════════════
	// EVENTO 1: HAPPY HOUR (20:00 - 22:00 todos os dias)
	// ══════════════════════════════════════════════════════
	
	if (.@hora >= 20 && .@hora < 22) {
		// Verificar se já está ativo
		if ($happy_hour_ativo == 0) {
			$happy_hour_ativo = 1;
			
			announce "Happy Hour iniciado! +50% EXP por 2 horas!", bc_all;
			
			// Ativar rates
			setbattleflag "base_exp_rate", 150;
			setbattleflag "job_exp_rate", 150;
		}
	}
	else {
		// Desativar se estava ativo
		if ($happy_hour_ativo == 1) {
			$happy_hour_ativo = 0;
			
			announce "Happy Hour encerrado! Rates normais restaurados.", bc_all;
			
			// Restaurar rates
			setbattleflag "base_exp_rate", 100;
			setbattleflag "job_exp_rate", 100;
		}
	}
	
	// ══════════════════════════════════════════════════════
	// EVENTO 2: BOSS SEMANAL (Sábados às 15:00)
	// ══════════════════════════════════════════════════════
	
	if (.@dia_semana == 6 && .@hora == 15 && .@minuto == 0) {
		// Verificar se já spawnou hoje
		.@codigo_hoje = (gettime(7) * 10000) + (gettime(6) * 100) + gettime(5);
		
		if ($boss_ultimo_spawn != .@codigo_hoje) {
			$boss_ultimo_spawn = .@codigo_hoje;
			
			announce "MVP Boss spawnou em prontera!", bc_all;
			
			// Spawnar boss
			monster "prontera", 150, 150, "MVP Boss", 1002, 1, "EventScheduler::OnBossKilled";
		}
	}
	
	// ══════════════════════════════════════════════════════
	// EVENTO 3: DOUBLE DROP (Domingos)
	// ══════════════════════════════════════════════════════
	
	if (.@dia_semana == 0) {  // Domingo
		if ($double_drop_ativo == 0) {
			$double_drop_ativo = 1;
			
			announce "Double Drop ativo durante todo o domingo!", bc_all;
			
			setbattleflag "item_rate_common", 200;
			setbattleflag "item_rate_heal", 200;
			setbattleflag "item_rate_use", 200;
		}
	}
	else {
		if ($double_drop_ativo == 1) {
			$double_drop_ativo = 0;
			
			announce "Double Drop encerrado!", bc_all;
			
			setbattleflag "item_rate_common", 100;
			setbattleflag "item_rate_heal", 100;
			setbattleflag "item_rate_use", 100;
		}
	}
	
	return;

OnBossKilled:
	announce "MVP Boss foi derrotado!", bc_all;
	end;
}
```

---

## 📚 Funções Úteis de Tempo

```javascript
//═══════════════════════════════════════════════════════════
// BIBLIOTECA DE TEMPO
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: GET_TIMESTAMP_STRING
// Retorna timestamp formatado: "YYYY-MM-DD HH:MM:SS"
// ═══════════════════════════════════════════════════════════
function	script	GetTimestampString	{
	.@ano = gettime(7);
	.@mes = gettime(6);
	.@dia = gettime(5);
	.@hora = gettime(3);
	.@min = gettime(2);
	.@seg = gettime(1);
	
	// Adicionar zeros à esquerda se necessário
	.@mes$ = ((.@mes < 10) ? "0" : "") + .@mes;
	.@dia$ = ((.@dia < 10) ? "0" : "") + .@dia;
	.@hora$ = ((.@hora < 10) ? "0" : "") + .@hora;
	.@min$ = ((.@min < 10) ? "0" : "") + .@min;
	.@seg$ = ((.@seg < 10) ? "0" : "") + .@seg;
	
	return .@ano + "-" + .@mes$ + "-" + .@dia$ + " " +
	       .@hora$ + ":" + .@min$ + ":" + .@seg$;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: IS_SAME_DAY
// Verifica se timestamp é do mesmo dia
// ═══════════════════════════════════════════════════════════
function	script	IsSameDay	{
	.@timestamp = getarg(0);
	.@agora = gettimetick(2);
	
	// Diferença em segundos
	.@diff = .@agora - .@timestamp;
	
	// Se diferença < 24h E ainda é o mesmo dia do calendário
	if (.@diff < 86400) {  // 86400 = 24h em segundos
		// Verificar se é realmente o mesmo dia
		.@dia_timestamp = .@timestamp / 86400;
		.@dia_agora = .@agora / 86400;
		
		return (.@dia_timestamp == .@dia_agora);
	}
	
	return 0;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: DAYS_SINCE
// Quantos dias se passaram desde timestamp
// ═══════════════════════════════════════════════════════════
function	script	DaysSince	{
	.@timestamp = getarg(0);
	.@agora = gettimetick(2);
	
	.@diff_segundos = .@agora - .@timestamp;
	.@dias = .@diff_segundos / 86400;
	
	return .@dias;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: TIME_UNTIL
// Tempo restante até horário específico
// Retorna segundos, -1 se já passou
// ═══════════════════════════════════════════════════════════
function	script	TimeUntil	{
	.@hora_alvo = getarg(0);   // 0-23
	.@min_alvo = getarg(1, 0); // 0-59
	
	.@hora_atual = gettime(3);
	.@min_atual = gettime(2);
	
	// Converter tudo para minutos desde meia-noite
	.@alvo_min = (.@hora_alvo * 60) + .@min_alvo;
	.@atual_min = (.@hora_atual * 60) + .@min_atual;
	
	// Calcular diferença
	.@diff_min = .@alvo_min - .@atual_min;
	
	// Se já passou hoje, será amanhã
	if (.@diff_min < 0) {
		.@diff_min += 1440;  // 24h em minutos
	}
	
	return .@diff_min * 60;  // Converter para segundos
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: IS_WEEKEND
// Verifica se é fim de semana
// ═══════════════════════════════════════════════════════════
function	script	IsWeekend	{
	.@dia_semana = gettime(4);
	return (.@dia_semana == 0 || .@dia_semana == 6);  // Domingo ou Sábado
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: GET_SEASON
// Retorna estação do ano (hemisfério sul)
// 0=Verão, 1=Outono, 2=Inverno, 3=Primavera
// ═══════════════════════════════════════════════════════════
function	script	GetSeason	{
	.@mes = gettime(6);
	
	// Hemisfério Sul
	if (.@mes >= 12 || .@mes <= 2) return 0;  // Verão
	if (.@mes >= 3 && .@mes <= 5) return 1;   // Outono
	if (.@mes >= 6 && .@mes <= 8) return 2;   // Inverno
	if (.@mes >= 9 && .@mes <= 11) return 3;  // Primavera
	
	return 0;
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **gettime()** - Componentes de data/hora  
✅ **gettimetick()** - Timestamps UNIX  
✅ **Cooldowns** - Sistema de tempo de espera  
✅ **Reset diário** - Código único do dia  
✅ **Eventos temporais** - Happy hour, boss semanal  
✅ **Funções úteis** - Biblioteca de tempo  
✅ **Comparações** - IsSameDay, DaysSince  
✅ **Agendamento** - TimeUntil, IsWeekend  

### Checklist de Maestria

- [ ] Sei usar gettime() para cada componente?
- [ ] Uso gettimetick(2) para timestamps?
- [ ] Implemento cooldowns corretamente?
- [ ] Crio sistemas de reset diário?
- [ ] Agendo eventos por horário?
- [ ] Calculo diferenças de tempo?
- [ ] Formato datas adequadamente?

### Padrões Comuns

```javascript
// COOLDOWN SIMPLES
if (#ultimo_uso + COOLDOWN > gettimetick(2)) {
	// Em cooldown
}

// RESET DIÁRIO
.@hoje = (gettime(7) * 10000) + (gettime(6) * 100) + gettime(5);
if (#ultimo_dia != .@hoje) {
	// Novo dia! Resetar
	#ultimo_dia = .@hoje;
}

// EVENTO POR HORÁRIO
.@hora = gettime(3);
if (.@hora >= 20 && .@hora < 22) {
	// Happy hour!
}

// TIMESTAMP FORMATADO
.@ts$ = gettime(7) + "-" + gettime(6) + "-" + gettime(5) + " " +
        gettime(3) + ":" + gettime(2) + ":" + gettime(1);
```

---

**[→ Próxima Aula: Eventos Temporais Avançados](aula-07-eventos-temporais.md)**

[← Aula Anterior](aula-05-biblioteca-funcoes.md) | [Voltar ao Módulo](README.md)

