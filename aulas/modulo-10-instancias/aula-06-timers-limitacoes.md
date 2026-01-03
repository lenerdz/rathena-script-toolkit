# Aula 06: Timers e Limitações de Instâncias

## 🎯 Objetivo da Aula

Dominar sistemas de tempo, cooldowns, timeouts e limitações para criar instâncias balanceadas e performáticas.

**Duração estimada:** 1 hora e 30 minutos  
**Nível:** Intermediário-Avançado

---

## 📖 Por Que Timers e Limitações?

### Sem Limitações:

```
Jogador cria instância
    ↓
Fica AFK 10 horas
    ↓
Instância continua ativa
    ↓
Consumindo memória do servidor
    ↓
Servidor fica lento ❌
```

### Com Limitações:

```
Jogador cria instância
    ↓
Sistema monitora tempo
    ↓
1 hora sem atividade
    ↓
Instância é fechada automaticamente
    ↓
Memória liberada ✅
```

---

## 💡 Tipos de Limitações

### 1. **Timeout (Tempo Limite Total)**

Tempo máximo que a instância pode existir.

```
Exemplo: Dungeon tem 1 hora de limite
Após 1 hora: FECHA (complete ou não)
```

### 2. **Idle Timeout (Tempo Inativo)**

Tempo sem atividade permitido.

```
Exemplo: 30 minutos sem matar monstros
Após 30 min AFK: FECHA
```

### 3. **Cooldown de Entrada**

Tempo que precisa esperar para criar/entrar novamente.

```
Exemplo: Completou dungeon
Próxima entrada: 24 horas depois
```

### 4. **Limite Diário/Semanal**

Número máximo de entradas por período.

```
Exemplo: 3 entradas por dia
Após 3 vezes: Precisa esperar reset
```

---

## 🔧 Comandos Essenciais

### 1. `instance_set_timeout()`

**Define tempos de timeout**

```javascript
instance_set_timeout(idle_timeout, warning_time, [instance_id]);
```

**Parâmetros:**
- `idle_timeout` = Segundos sem atividade (0 = desabilita)
- `warning_time` = Segundos antes de fechar para avisar
- `instance_id` = ID da instância (opcional)

**Exemplos:**

```javascript
// 1 hora total, aviso 5 minutos antes
instance_set_timeout(3600, 300);

// 30 minutos idle, aviso 2 minutos antes
instance_set_timeout(1800, 120);

// Desabilitar timeout
instance_set_timeout(0, 0);
```

### 2. `gettimetick()`

**Pega tempo atual (para calcular cooldowns)**

```javascript
.@now = gettimetick(2);  // Segundos desde epoch
```

**Tipos:**
- `0` = Milissegundos desde server start
- `1` = Ticks (usado internamente)
- `2` = Segundos desde 1 Jan 1970 (Unix timestamp) ← **Mais usado!**

### 3. `gettime()`

**Pega componentes de data/hora**

```javascript
.@hour = gettime(DT_HOUR);
.@day = gettime(DT_DAYOFMONTH);
.@month = gettime(DT_MONTH);
```

**Útil para resets diários/semanais!**

---

## 🎨 Sistema de Timeout Completo

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE TIMEOUT E AVISOS
//═══════════════════════════════════════════════════════════

1@tower,50,50,4	script	Timeout Controller#ins	-1,{
end;

OnInstanceInit:
	.@map$ = instance_mapname("1@tower");
	
	// ────────────────────────────────────
	// CONFIGURAR TIMEOUTS
	// ────────────────────────────────────
	
	// Timeout total: 2 horas (7200 segundos)
	// Idle timeout: 30 minutos (1800 segundos)
	// Aviso: 5 minutos antes (300 segundos)
	
	instance_set_timeout(7200, 300);  // Timeout total
	
	// Salvar tempo de início
	setinstancevar("start_time", gettimetick(2));
	setinstancevar("last_activity", gettimetick(2));
	
	// Iniciar sistema de monitoramento
	initnpctimer;
	
	end;

// ────────────────────────────────────
// MONITORAMENTO A CADA 1 MINUTO
// ────────────────────────────────────
OnTimer60000:
	.@map$ = instance_mapname("1@tower");
	.@now = gettimetick(2);
	
	// ═══════════════════════════════════════
	// VERIFICAR TEMPO TOTAL
	// ═══════════════════════════════════════
	
	.@start = getinstancevar("start_time");
	.@elapsed = .@now - .@start;
	
	// Limite: 2 horas (7200 segundos)
	.@remaining_total = 7200 - .@elapsed;
	
	// Avisos de tempo
	.@mins = .@remaining_total / 60;
	
	if (.@mins == 30) {
		mapannounce .@map$, "30 minutos restantes!", bc_map | bc_yellow;
	}
	else if (.@mins == 15) {
		mapannounce .@map$, "15 minutos restantes!", bc_map | bc_yellow;
	}
	else if (.@mins == 10) {
		mapannounce .@map$, "10 minutos restantes!", bc_map | bc_yellow;
	}
	else if (.@mins == 5) {
		mapannounce .@map$, "5 MINUTOS RESTANTES!", bc_map | bc_red;
	}
	else if (.@mins == 1) {
		mapannounce .@map$, "1 MINUTO RESTANTE!", bc_map | bc_red;
	}
	
	// Tempo esgotado!
	if (.@remaining_total <= 0) {
		goto L_TimeUp;
	}
	
	// ═══════════════════════════════════════
	// VERIFICAR TEMPO INATIVO
	// ═══════════════════════════════════════
	
	.@last_activity = getinstancevar("last_activity");
	.@idle_time = .@now - .@last_activity;
	
	// Limite: 30 minutos (1800 segundos)
	if (.@idle_time >= 1800) {
		mapannounce .@map$, "Muita inatividade! Fechando dungeon...", bc_map | bc_red;
		goto L_TimeUp;
	}
	
	// Avisar se está perto
	.@idle_mins = .@idle_time / 60;
	if (.@idle_mins == 20) {
		mapannounce .@map$, "ATENÇÃO: 10 minutos sem atividade!", bc_map | bc_yellow;
		mapannounce .@map$, "Mate alguns monstros ou a dungeon fechará!", bc_map | bc_yellow;
	}
	
	// ═══════════════════════════════════════
	// VERIFICAR SE TEM JOGADORES
	// ═══════════════════════════════════════
	
	.@players = getmapusers(.@map$);
	
	if (.@players == 0) {
		// Ninguém na instância!
		// Aguardar 5 minutos antes de fechar
		.@empty_time = getinstancevar("empty_since");
		
		if (.@empty_time == 0) {
			// Primeira vez vazia
			setinstancevar("empty_since", .@now);
		}
		else {
			// Verificar há quanto tempo vazia
			.@empty_duration = .@now - .@empty_time;
			
			if (.@empty_duration >= 300) {  // 5 minutos
				// Fechar instância vazia
				instance_destroy(instance_id());
				end;
			}
		}
	}
	else {
		// Tem jogadores, resetar contador de vazia
		setinstancevar("empty_since", 0);
	}
	
	// Continuar timer
	initnpctimer;
	end;

L_TimeUp:
	// ────────────────────────────────────
	// TEMPO ESGOTADO!
	// ────────────────────────────────────
	
	mapannounce .@map$, "=== TEMPO ESGOTADO ===", bc_map | bc_red;
	sleep 2000;
	mapannounce .@map$, "A dungeon será fechada...", bc_map | bc_red;
	
	sleep 5000;
	
	// Teleportar todos
	mapwarp .@map$, "SavePoint", 0, 0;
	
	sleep 2000;
	
	// Destruir instância
	instance_destroy(instance_id());
	
	end;

// ────────────────────────────────────
// REGISTRAR ATIVIDADE
// ────────────────────────────────────
OnActivity:
	// Chamado quando há atividade (matar monstro, etc)
	setinstancevar("last_activity", gettimetick(2));
	end;
}

// ═══════════════════════════════════════
// MONSTROS QUE REGISTRAM ATIVIDADE
// ═══════════════════════════════════════

1@tower,100,100,4	script	Monster Spawner#ins	-1,{
end;

OnInstanceInit:
	.@map$ = instance_mapname("1@tower");
	
	// Spawnar monstros que registram atividade ao morrer
	monster .@map$, 0, 0, "Poring", 1002, 50,
	        instance_npcname("Monster Spawner#ins") + "::OnMonsterKilled";
	
	end;

OnMonsterKilled:
	// Registrar atividade!
	donpcevent instance_npcname("Timeout Controller#ins") + "::OnActivity";
	end;
}
```

---

## 🕐 Sistema de Cooldown Diário

```javascript
//═══════════════════════════════════════════════════════════
// COOLDOWN DE 24 HORAS
//═══════════════════════════════════════════════════════════

prontera,165,150,4	script	Daily Dungeon NPC	4_M_BARBER2	{
	
	mes "[Daily Master]";
	mes "Bem-vindo à Daily Dungeon!";
	mes " ";
	mes "Você pode entrar 1 vez a cada 24 horas.";
	next;
	
	// ────────────────────────────────────
	// VERIFICAR COOLDOWN
	// ────────────────────────────────────
	
	.@now = gettimetick(2);
	.@last_entry = #daily_dungeon_last;
	
	if (.@last_entry > 0) {
		.@time_passed = .@now - .@last_entry;
		
		// 24 horas = 86400 segundos
		if (.@time_passed < 86400) {
			// Ainda em cooldown!
			mes "[Daily Master]";
			mes "^FF0000Você já entrou hoje!^000000";
			mes " ";
			
			.@remaining = 86400 - .@time_passed;
			.@hours = .@remaining / 3600;
			.@mins = (.@remaining % 3600) / 60;
			
			mes "Cooldown restante:";
			mes "^0000FF" + .@hours + " horas e " + .@mins + " minutos^000000";
			close;
		}
	}
	
	// ────────────────────────────────────
	// PODE ENTRAR!
	// ────────────────────────────────────
	
	mes "[Daily Master]";
	mes "Você pode entrar!";
	mes " ";
	mes "Pronto?";
	next;
	
	if (select("Sim!:Não") == 2) {
		close;
	}
	
	// Criar instância
	.@instance_id = instance_create("Daily Dungeon", 0);
	
	if (.@instance_id < 0) {
		mes "Erro ao criar!";
		close;
	}
	
	instance_attachmap("1@tower", .@instance_id);
	
	// ────────────────────────────────────
	// MARCAR ENTRADA (COOLDOWN COMEÇA AGORA)
	// ────────────────────────────────────
	
	#daily_dungeon_last = gettimetick(2);
	
	mes "Entrando...";
	close2;
	
	instance_enter("1@tower");
	end;
}
```

---

## 📅 Sistema de Reset Diário (Baseado em Hora)

**Melhor que cooldown fixo:** Resetar à meia-noite!

```javascript
//═══════════════════════════════════════════════════════════
// RESET À MEIA-NOITE
//═══════════════════════════════════════════════════════════

prontera,170,150,4	script	Daily Reset NPC	4_M_FAIRYKID	{
	
	mes "[Reset Master]";
	mes "3 entradas por dia!";
	mes "Reset à meia-noite.";
	next;
	
	// ────────────────────────────────────
	// VERIFICAR SE PRECISA RESETAR
	// ────────────────────────────────────
	
	.@today = gettime(DT_DAYOFMONTH);  // Dia do mês
	.@last_day = #daily_reset_day;
	
	// Mudou de dia?
	if (.@today != .@last_day) {
		// Novo dia! Resetar contador
		#daily_entries = 0;
		#daily_reset_day = .@today;
		
		mes "[Reset Master]";
		mes "^00FF00Novo dia! Suas entradas foram resetadas!^000000";
		next;
	}
	
	// ────────────────────────────────────
	// VERIFICAR ENTRADAS RESTANTES
	// ────────────────────────────────────
	
	.@entries = #daily_entries;
	.@remaining = 3 - .@entries;
	
	mes "[Reset Master]";
	mes "Entradas hoje: ^FF0000" + .@entries + "^000000/3";
	mes "Restantes: ^00FF00" + .@remaining + "^000000";
	next;
	
	if (.@remaining <= 0) {
		mes "[Reset Master]";
		mes "^FF0000Limite diário atingido!^000000";
		mes " ";
		mes "Volte amanhã após a meia-noite!";
		close;
	}
	
	// ────────────────────────────────────
	// ENTRAR
	// ────────────────────────────────────
	
	mes "[Reset Master]";
	mes "Deseja usar 1 entrada?";
	mes "Restantes: " + .@remaining;
	next;
	
	if (select("Sim:Não") == 2) {
		close;
	}
	
	// Criar instância
	.@instance_id = instance_create("Daily Dungeon", 0);
	
	if (.@instance_id < 0) {
		mes "Erro!";
		close;
	}
	
	instance_attachmap("1@tower", .@instance_id);
	
	// ────────────────────────────────────
	// CONSUMIR 1 ENTRADA
	// ────────────────────────────────────
	
	#daily_entries++;
	
	mes "Entrada consumida!";
	mes "Restantes hoje: " + (3 - #daily_entries);
	close2;
	
	instance_enter("1@tower");
	end;
}
```

---

## 🔄 Sistema de Reset Semanal

```javascript
//═══════════════════════════════════════════════════════════
// RESET SEMANAL (SEGUNDA-FEIRA)
//═══════════════════════════════════════════════════════════

function	script	CheckWeeklyReset	{
	// Dia da semana: 0 = Domingo, 1 = Segunda, ...
	.@today_week = gettime(DT_DAYOFWEEK);
	
	// Semana do ano (1-52)
	// Aproximação: (dia do ano) / 7
	.@today_year = gettime(DT_YEAR);
	.@today_day_of_year = gettime(DT_DAYOFYEAR);
	.@current_week = (.@today_year * 100) + (.@today_day_of_year / 7);
	
	.@last_week = #weekly_reset_week;
	
	// Mudou de semana?
	if (.@current_week != .@last_week) {
		// Resetar!
		#weekly_entries = 0;
		#weekly_reset_week = .@current_week;
		
		return 1;  // Resetou
	}
	
	return 0;  // Não resetou
}

prontera,175,150,4	script	Weekly Dungeon NPC	4_M_KHMAN	{
	
	mes "[Weekly Master]";
	mes "Dungeon semanal!";
	mes "5 entradas por semana.";
	next;
	
	// ────────────────────────────────────
	// VERIFICAR RESET
	// ────────────────────────────────────
	
	if (callfunc("CheckWeeklyReset")) {
		mes "[Weekly Master]";
		mes "^00FF00Nova semana! Suas entradas foram resetadas!^000000";
		next;
	}
	
	// ────────────────────────────────────
	// VERIFICAR ENTRADAS
	// ────────────────────────────────────
	
	.@entries = #weekly_entries;
	.@remaining = 5 - .@entries;
	
	mes "[Weekly Master]";
	mes "Entradas esta semana: " + .@entries + "/5";
	mes "Restantes: " + .@remaining;
	next;
	
	if (.@remaining <= 0) {
		mes "[Weekly Master]";
		mes "Limite semanal atingido!";
		mes "Resetará na próxima segunda-feira.";
		close;
	}
	
	// Resto do código...
	close;
}
```

---

## ⚠️ Boas Práticas

### 1. Sempre Configure Timeout

```javascript
// ❌ NUNCA:
// (sem timeout = instância pode ficar eterna)

// ✅ SEMPRE:
instance_set_timeout(3600, 300);  // Pelo menos 1 timeout básico
```

### 2. Avise o Jogador

```javascript
// ❌ RUIM:
// Instância fecha sem aviso

// ✅ BOM:
if (.@remaining == 5 * 60) {  // 5 minutos
	mapannounce .@map$, "5 minutos restantes!", bc_map | bc_yellow;
}
```

### 3. Registre Atividade

```javascript
// ✅ Em cada ação importante:
OnMonsterKilled:
OnBossDefeated:
OnCheckpointReached:
	// Atualizar última atividade
	setinstancevar("last_activity", gettimetick(2));
	end;
```

### 4. Limpe Instâncias Vazias

```javascript
// Verificar periodicamente
if (getmapusers(instance_mapname("1@tower")) == 0) {
	// Vazia por 5 minutos? Fechar!
}
```

---

## 📊 Tabela de Tempos Comuns

| Tipo de Dungeon | Timeout Total | Idle Timeout | Cooldown |
|-----------------|---------------|--------------|----------|
| **Quick Dungeon** | 30 min | 10 min | 1 hora |
| **Normal Dungeon** | 1 hora | 30 min | 24 horas |
| **Hard Dungeon** | 2 horas | 30 min | 24 horas |
| **Raid** | 3 horas | 1 hora | 1 semana |
| **Challenge Tower** | 1 hora | 20 min | 24 horas |
| **Weekly Boss** | 2 horas | 1 hora | 1 semana |

---

## 🎯 Exercício Prático

Crie um sistema que:

1. **3 dificuldades:**
   - Easy: 2 horas, cooldown 12h
   - Normal: 1 hora, cooldown 24h
   - Hard: 30 min, cooldown 48h

2. **Avisos de tempo** nos minutos:
   - 30, 15, 10, 5, 3, 1

3. **Idle timeout:**
   - 20 minutos sem atividade
   - Aviso aos 15 minutos

4. **Bonus por tempo:**
   - Menos de 10 min: 2x recompensas
   - 10-20 min: 1.5x
   - Mais de 20 min: 1x

---

## 📚 Resumo da Aula

Você aprendeu:

✅ Por que timers e limitações são essenciais  
✅ Tipos de timeout (total e idle)  
✅ instance_set_timeout()  
✅ Cooldown de 24 horas  
✅ Reset diário à meia-noite  
✅ Reset semanal  
✅ Monitoramento de atividade  
✅ Avisos progressivos de tempo  
✅ Limpar instâncias vazias  
✅ Boas práticas de timeout  

---

## 🔜 Próxima Aula

Na próxima aula: **Instance NPCs e Mapas** - NPCs dentro de instâncias e comunicação!

---

**[→ Próxima Aula: Instance NPCs e Mapas](aula-07-instance-npcs.md)**

[← Aula Anterior](aula-05-instance-variables.md) | [Voltar ao Módulo](README.md)

