# Aula 02: OnClock - Eventos Baseados em Tempo Real

## 🎯 Objetivo da Aula

Dominar eventos baseados em horário real (OnClock, OnHour, OnMinute) para criar sistemas automáticos que respondem ao tempo, tornando seu servidor dinâmico e vivo com eventos programados.

**Duração estimada:** 2h  
**Nível:** Intermediário  
**Pré-requisito:** Aula 01 (OnInit) completa

---

## 📖 Por Que Isso Importa?

Imagine um servidor de RO onde NADA acontece automaticamente:
- Sem eventos diários
- Sem bosses que spawnam em horários fixos
- Sem bônus de happy hour
- Sem resets automáticos
- **Resultado:** Servidor estático, entediante, morto!

**Eventos temporais são o que torna um servidor VIVO!**

### Analogia do Mundo Real

```
LOJA FÍSICA:                  SERVIDOR RO:
┌──────────────────────┐     ┌────────────────────────┐
│ 9h: Abre as portas   │     │ OnClock0900: Evento    │
│ 12h: Hora do almoço  │ ←→  │ OnClock1200: Boss      │
│ 18h: Promoções       │     │ OnClock1800: Happy Hour│
│ 22h: Fecha           │     │ OnClock2200: Fecha PvP │
│ 24h: Limpeza/Reset   │     │ OnClock0000: Reset     │
└──────────────────────┘     └────────────────────────┘
```

**OnClock** = Um relógio automático que dispara ações em horários específicos!

---

## 💡 O Que é OnClock?

OnClock é um **label especial** que executa código automaticamente quando o **relógio do sistema** atinge um horário específico.

### Como Funciona Internamente?

```
SISTEMA DE TEMPO DO SERVIDOR
============================

┌────────────────────────────┐
│ Sistema Operacional        │
│ Relógio: 17:59:50          │
└──────────┬─────────────────┘
           ↓ (verifica a cada segundo)
┌────────────────────────────┐
│ Map Server                 │
│ Monitora mudanças de tempo │
└──────────┬─────────────────┘
           ↓ (18:00:00 detectado!)
┌────────────────────────────┐
│ Event System               │
│ Procura: OnClock1800       │
└──────────┬─────────────────┘
           ↓ (encontrou!)
┌────────────────────────────┐
│ Executa TODOS os scripts  │
│ que têm OnClock1800:       │
│ • Script A::OnClock1800    │
│ • Script B::OnClock1800    │
│ • Script C::OnClock1800    │
└────────────────────────────┘
```

**Importante:** OnClock verifica **precisão de 1 minuto**. Se o servidor estiver lagado ou travado, pode pular um horário!

---

## 📝 Tipos de Eventos Temporais

### 1. OnClock - Horário Específico

**Formato:** `OnClock<HHMM>:`

```javascript
OnClock0000:  // Meia-noite (00:00)
OnClock0600:  // 6 da manhã (06:00)
OnClock1200:  // Meio-dia (12:00)
OnClock1830:  // 18:30 (6:30 PM)
OnClock2359:  // 23:59 (11:59 PM)
```

**Características:**
- Executa UMA VEZ por dia
- Horário em formato 24h (0000-2359)
- 4 dígitos: HH (horas) + MM (minutos)
- Case-sensitive: deve ser maiúsculo

### 2. OnHour - A Cada Hora

**Formato:** `OnHour<HH>:`

```javascript
OnHour00:  // Meia-noite
OnHour06:  // 6 AM
OnHour12:  // Meio-dia
OnHour18:  // 6 PM
```

**Características:**
- Similar ao OnClock, mas apenas hora cheia
- Não especifica minutos
- Executa quando minuto = 00

### 3. OnMinute - A Cada Minuto Específico

**Formato:** `OnMinute<MM>:`

```javascript
OnMinute00:  // A cada hora cheia (10:00, 11:00, 12:00...)
OnMinute15:  // A cada XX:15 (10:15, 11:15, 12:15...)
OnMinute30:  // A cada XX:30
OnMinute45:  // A cada XX:45
```

**Características:**
- Executa múltiplas vezes por dia (24x)
- Útil para eventos repetitivos
- Não especifica hora

---

## 🕐 Sintaxe Completa

### Estrutura Básica

```javascript
-	script	NomeDoScript	-1,{
end;

OnClock<HHMM>:
    // Código executado no horário HH:MM
    announce "Evento iniciado!", bc_all;
    end;
}
```

### Múltiplos Horários no Mesmo Label

```javascript
OnClock1200:  // Meio-dia
OnClock1800:  // 6 PM
OnClock2100:  // 9 PM
    // Este código executa nos 3 horários!
    .@hour = gettime(DT_HOUR);
    announce "Evento às " + .@hour + ":00!", bc_all;
    end;
```

**Como funciona:** Quando qualquer um dos labels é atingido, executa o código abaixo.

### Anatomia Visual

```javascript
OnClock1830:
  │   │ └─┴─ Minutos (30)
  │   └─ Horas (18)
  └─ Nome do label (fixo)

// Equivale a: 18:30 (6:30 PM)
```

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Básico - Reset Diário à Meia-Noite

**Objetivo:** Resetar variáveis diárias automaticamente às 00:00.

```javascript
-	script	DailyReset	-1,{
end;

OnClock0000:
	// ═══════════════════════════════════════
	// RESET DIÁRIO À MEIA-NOITE
	// ═══════════════════════════════════════
	
	// Anúncio global
	announce "════════════════════════════════", bc_all | bc_blue;
	announce "  RESET DIÁRIO EXECUTADO!", bc_all | bc_blue;
	announce "  Todos os sistemas resetados!", bc_all | bc_blue;
	announce "════════════════════════════════", bc_all | bc_blue;
	
	// Resetar variáveis globais diárias
	$daily_boss_killed = 0;      // Boss diário pode ser morto novamente
	$daily_event_done = 0;       // Evento diário resetado
	$daily_logins = 0;           // Contador de logins diários
	
	// Resetar variáveis de players (via SQL)
	// Nota: variáveis @ não persistem, então não precisa resetar
	
	// Log no console
	debugmes "═══════════════════════════════════";
	debugmes "[DAILY RESET] Executado às 00:00";
	debugmes "[DAILY RESET] Boss resetado: $daily_boss_killed = 0";
	debugmes "[DAILY RESET] Evento resetado: $daily_event_done = 0";
	debugmes "═══════════════════════════════════";
	
	end;
}
```

**Quando usar:** Todo servidor precisa de um reset diário para quests diárias, bosses, eventos.

---

### Exemplo 2: Intermediário - Happy Hour com Ativação/Desativação

**Objetivo:** Ativar bônus de EXP durante horários específicos.

```javascript
-	script	HappyHourSystem	-1,{
end;

// ═══════════════════════════════════════
// HAPPY HOUR: 18:00 - 21:00
// ═══════════════════════════════════════

OnClock1800:
	// ─────────────────────────────────────
	// ATIVAR HAPPY HOUR
	// ─────────────────────────────────────
	
	// Configurar bônus
	$happy_hour_active = 1;
	$exp_bonus = 150;  // +50% EXP
	$drop_bonus = 200; // +100% Drop
	
	// Anúncio visual épico
	announce "════════════════════════════════════", bc_all | bc_yellow;
	announce "  ⭐ HAPPY HOUR COMEÇOU! ⭐", bc_all | bc_yellow;
	announce "  ━━━━━━━━━━━━━━━━━━━", bc_all | bc_yellow;
	announce "  • +50% EXP", bc_all | bc_yellow;
	announce "  • +100% DROP RATE", bc_all | bc_yellow;
	announce "  • Duração: 3 horas", bc_all | bc_yellow;
	announce "════════════════════════════════════", bc_all | bc_yellow;
	
	// Efeito visual para TODOS os players online
	// (não é possível nativamente, mas pode usar atcommand)
	
	debugmes "[HAPPY HOUR] Ativado às 18:00";
	debugmes "[HAPPY HOUR] EXP: +" + ($exp_bonus - 100) + "%";
	debugmes "[HAPPY HOUR] DROP: +" + ($drop_bonus - 100) + "%";
	
	end;

OnClock2100:
	// ─────────────────────────────────────
	// DESATIVAR HAPPY HOUR
	// ─────────────────────────────────────
	
	// Resetar bônus
	$happy_hour_active = 0;
	$exp_bonus = 100;  // Voltar ao normal
	$drop_bonus = 100; // Voltar ao normal
	
	// Anúncio de término
	announce "════════════════════════════════════", bc_all;
	announce "  Happy Hour terminou!", bc_all;
	announce "  Rates voltaram ao normal.", bc_all;
	announce "  Próximo: Amanhã 18:00", bc_all;
	announce "════════════════════════════════════", bc_all;
	
	debugmes "[HAPPY HOUR] Desativado às 21:00";
	
	end;
}

// ═══════════════════════════════════════
// NPC PARA VERIFICAR STATUS
// ═══════════════════════════════════════

prontera,155,150,4	script	Happy Hour Info	4_M_BARBER	{
	mes "[Happy Hour Info]";
	
	if ($happy_hour_active) {
		mes "^00FF00Happy Hour ATIVO!^000000";
		mes " ";
		mes "Bônus ativos:";
		mes "• EXP: ^0000FF+" + ($exp_bonus - 100) + "%^000000";
		mes "• DROP: ^0000FF+" + ($drop_bonus - 100) + "%^000000";
		mes " ";
		mes "Termina às: ^FF000021:00^000000";
	} else {
		.@hour = gettime(DT_HOUR);
		
		mes "^FF0000Happy Hour inativo^000000";
		mes " ";
		mes "Horário: ^00FF0018:00 - 21:00^000000";
		mes " ";
		
		if (.@hour < 18) {
			.@hours_left = 18 - .@hour;
			mes "Começa em: ^0000FF" + .@hours_left + " horas^000000";
		} else {
			mes "Próximo: ^0000FFAmanhã 18:00^000000";
		}
	}
	
	close;
}
```

**Recursos:**
- Ativação/desativação automática
- Variáveis globais para controle
- NPC de informações
- Anúncios formatados
- Cálculo de tempo restante

---

### Exemplo 3: Avançado - Sistema Completo de Eventos Diários

**Objetivo:** Sistema robusto com múltiplos eventos ao longo do dia.

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA COMPLETO DE EVENTOS DIÁRIOS
//═══════════════════════════════════════════════════════════

-	script	DailyEventSystem	-1,{
end;

OnInit:
	// ═══════════════════════════════════════
	// INICIALIZAÇÃO
	// ═══════════════════════════════════════
	
	debugmes "════════════════════════════════════";
	debugmes "  DAILY EVENT SYSTEM CARREGADO";
	debugmes "════════════════════════════════════";
	
	// Configurações
	setarray .event_names$[0],
		"Bônus Matinal",
		"Boss do Meio-Dia",
		"Happy Hour",
		"PvP War",
		"Reset Diário";
	
	setarray .event_times$[0],
		"06:00",
		"12:00",
		"18:00",
		"21:00",
		"00:00";
	
	// Estado inicial
	$current_event_id = -1;
	$morning_bonus = 0;
	$happy_hour = 0;
	$pvp_war_active = 0;
	
	debugmes "[INIT] Sistema pronto. " + getarraysize(.event_names$) + " eventos configurados";
	
	end;

// ═══════════════════════════════════════
// MANHÃ: 6:00 AM
// ═══════════════════════════════════════

OnClock0600:
	$current_event_id = 0;
	$morning_bonus = 1;
	
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all | bc_blue;
	announce "  ☀ BOM DIA! ☀", bc_all | bc_blue;
	announce "  ━━━━━━━━━━━━━━━━", bc_all | bc_blue;
	announce "  Bônus Matinal Ativo!", bc_all | bc_blue;
	announce "  +50% EXP até 12:00", bc_all | bc_blue;
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all | bc_blue;
	
	// Spawnar monstros especiais matinais
	monster "prontera", 0, 0, "Morning Poring", 1002, 20;
	
	debugmes "[EVENT 06:00] Bônus matinal ativado";
	end;

// ═══════════════════════════════════════
// MEIO-DIA: 12:00 PM
// ═══════════════════════════════════════

OnClock1200:
	$current_event_id = 1;
	$morning_bonus = 0;  // Desativar bônus matinal
	
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all | bc_yellow;
	announce "  ⚔ BOSS DO MEIO-DIA ⚔", bc_all | bc_yellow;
	announce "  ━━━━━━━━━━━━━━━━", bc_all | bc_yellow;
	announce "  Doppelganger apareceu!", bc_all | bc_yellow;
	announce "  Local: Prontera (150,150)", bc_all | bc_yellow;
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all | bc_yellow;
	
	// Spawnar boss especial
	monster "prontera", 150, 150, "Noon Boss", 1046, 1, 
	        "DailyEventSystem::OnNoonBossDead";
	
	debugmes "[EVENT 12:00] Boss do meio-dia spawnado";
	end;

// ═══════════════════════════════════════
// TARDE: 18:00 (6 PM)
// ═══════════════════════════════════════

OnClock1800:
	$current_event_id = 2;
	$happy_hour = 1;
	
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all | bc_blue;
	announce "  ⭐ HAPPY HOUR! ⭐", bc_all | bc_blue;
	announce "  ━━━━━━━━━━━━━━━━", bc_all | bc_blue;
	announce "  +100% DROP RATE", bc_all | bc_blue;
	announce "  Duração: 3 horas", bc_all | bc_blue;
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all | bc_blue;
	
	debugmes "[EVENT 18:00] Happy hour iniciado";
	end;

// ═══════════════════════════════════════
// NOITE: 21:00 (9 PM)
// ═══════════════════════════════════════

OnClock2100:
	$current_event_id = 3;
	$happy_hour = 0;  // Desativar happy hour
	$pvp_war_active = 1;
	
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all | bc_red;
	announce "  ⚔ PVP WAR! ⚔", bc_all | bc_red;
	announce "  ━━━━━━━━━━━━━━━━", bc_all | bc_red;
	announce "  Arena PvP aberta!", bc_all | bc_red;
	announce "  Duração: 3 horas", bc_all | bc_red;
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all | bc_red;
	
	// Abrir arena PvP
	donpcevent "PvPArena::OnOpen";
	
	debugmes "[EVENT 21:00] PvP War iniciado";
	end;

// ═══════════════════════════════════════
// MEIA-NOITE: 00:00
// ═══════════════════════════════════════

OnClock0000:
	$current_event_id = 4;
	
	// Fechar todos os eventos
	$morning_bonus = 0;
	$happy_hour = 0;
	$pvp_war_active = 0;
	
	// Reset de variáveis diárias
	$daily_boss_killed = 0;
	$daily_logins = 0;
	$pvp_kills_today = 0;
	
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all;
	announce "  RESET DIÁRIO", bc_all;
	announce "  ━━━━━━━━━━━━━━━━", bc_all;
	announce "  Sistemas resetados!", bc_all;
	announce "  Novo dia começa!", bc_all;
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all;
	
	debugmes "[EVENT 00:00] Reset diário executado";
	debugmes "[RESET] Todas as variáveis diárias resetadas";
	end;

// ═══════════════════════════════════════
// EVENTO: BOSS DO MEIO-DIA MORREU
// ═══════════════════════════════════════

OnNoonBossDead:
	$daily_boss_killed = 1;
	
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all | bc_yellow;
	announce "  ⚔ BOSS DERROTADO! ⚔", bc_all | bc_yellow;
	announce "  Por: " + strcharinfo(0), bc_all | bc_yellow;
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all | bc_yellow;
	
	// Recompensa épica
	getitem 674, 10;  // 10x Mithril Coin
	getexp 200000, 100000;
	
	announce "Você recebeu recompensa especial!", bc_self | bc_blue;
	specialeffect2 EF_ANGEL;
	
	debugmes "[BOSS] Noon Boss morto por " + strcharinfo(0);
	end;
}

// ═══════════════════════════════════════
// NPC DE SCHEDULE
// ═══════════════════════════════════════

prontera,160,150,4	script	Event Schedule	4_F_SISTER	{
	mes "[Event Schedule]";
	mes "Schedule de Eventos Diários:";
	next;
	
	// Horário atual
	.@hour = gettime(DT_HOUR);
	.@minute = gettime(DT_MINUTE);
	
	mes "[Horário Atual]";
	mes sprintf("^0000FF%02d:%02d^000000", .@hour, .@minute);
	mes " ";
	
	mes "[Eventos do Dia]";
	mes " ";
	
	// 06:00 - Bônus Matinal
	if ($morning_bonus) {
		mes "^00FF00✓ 06:00 - Bônus Matinal (ATIVO)^000000";
	} else if (.@hour < 6 || .@hour >= 12) {
		mes "^999999✗ 06:00 - Bônus Matinal^000000";
	} else {
		mes "^FFFF00⟳ 06:00 - Bônus Matinal (passado)^000000";
	}
	
	// 12:00 - Boss
	if (.@hour == 12 && !$daily_boss_killed) {
		mes "^00FF00✓ 12:00 - Boss do Meio-Dia (ATIVO)^000000";
	} else if ($daily_boss_killed) {
		mes "^FFFF00✓ 12:00 - Boss (derrotado)^000000";
	} else {
		mes "^999999✗ 12:00 - Boss do Meio-Dia^000000";
	}
	
	// 18:00 - Happy Hour
	if ($happy_hour) {
		mes "^00FF00✓ 18:00 - Happy Hour (ATIVO)^000000";
	} else if (.@hour < 18 || .@hour >= 21) {
		mes "^999999✗ 18:00 - Happy Hour^000000";
	} else {
		mes "^FFFF00⟳ 18:00 - Happy Hour (passado)^000000";
	}
	
	// 21:00 - PvP War
	if ($pvp_war_active) {
		mes "^00FF00✓ 21:00 - PvP War (ATIVO)^000000";
	} else if (.@hour < 21) {
		mes "^999999✗ 21:00 - PvP War^000000";
	} else {
		mes "^FFFF00⟳ 21:00 - PvP War (passado)^000000";
	}
	
	// 00:00 - Reset
	mes "^999999✗ 00:00 - Reset Diário^000000";
	
	next;
	
	// Calcular próximo evento
	mes "[Próximo Evento]";
	
	if (.@hour < 6) {
		mes "06:00 - Bônus Matinal";
		mes "Em: ^0000FF" + (6 - .@hour) + "h " + (60 - .@minute) + "min^000000";
	} else if (.@hour < 12) {
		mes "12:00 - Boss do Meio-Dia";
		mes "Em: ^0000FF" + (12 - .@hour) + "h " + (60 - .@minute) + "min^000000";
	} else if (.@hour < 18) {
		mes "18:00 - Happy Hour";
		mes "Em: ^0000FF" + (18 - .@hour) + "h " + (60 - .@minute) + "min^000000";
	} else if (.@hour < 21) {
		mes "21:00 - PvP War";
		mes "Em: ^0000FF" + (21 - .@hour) + "h " + (60 - .@minute) + "min^000000";
	} else {
		mes "00:00 - Reset Diário";
		mes "Em: ^0000FF" + (24 - .@hour) + "h " + (60 - .@minute) + "min^000000";
	}
	
	close;
}
```

---

## 🔍 Análise Linha por Linha (Exemplo 3)

```javascript
OnClock0600:
```
**→** Label executado automaticamente às 6:00 AM  
**→** Formato: OnClock + 4 dígitos (HHMM)  
**→** Hora em formato 24h

```javascript
$current_event_id = 0;
```
**→** Variável global para rastrear qual evento está ativo  
**→** `-1` = nenhum, `0` = manhã, `1` = meio-dia, etc.  
**→** Útil para NPCs verificarem estado

```javascript
$morning_bonus = 1;
```
**→** Flag booleana: 1 = ativo, 0 = inativo  
**→** Outras partes do código podem verificar esta variável  
**→** Exemplo: dar EXP extra se `$morning_bonus == 1`

```javascript
announce "  ☀ BOM DIA! ☀", bc_all | bc_blue;
```
**→** `bc_all` = broadcast para TODOS os players online  
**→** `bc_blue` = cor azul do anúncio  
**→** Símbolos Unicode (☀, ⚔, ⭐) funcionam!

```javascript
monster "prontera", 0, 0, "Morning Poring", 1002, 20;
```
**→** Spawnar monstros especiais durante o evento  
**→** Coordenadas 0,0 = aleatório no mapa  
**→** Torna evento visível no gameplay

```javascript
$morning_bonus = 0;
```
**→** Desativar bônus anterior antes de iniciar novo evento  
**→** Previne múltiplos bônus ativos simultaneamente

```javascript
sprintf("%02d:%02d", .@hour, .@minute);
```
**→** `sprintf` formata string com zeros à esquerda  
**→** `%02d` = número com 2 dígitos (01, 02... 09, 10...)  
**→** Resultado: "06:05" em vez de "6:5"

```javascript
.@hours_left = 18 - .@hour;
```
**→** Cálculo simples de tempo restante  
**→** Se são 15h, faltam 3 horas para às 18h

---

## 🎯 Casos de Uso Reais

### Quando Usar OnClock?

✅ **Eventos Diários/Semanais**
```javascript
OnClock2000:  // 8 PM
    // PvP War toda noite
```

✅ **Resets Automáticos**
```javascript
OnClock0000:  // Meia-noite
    // Reset diário de quests e bosses
```

✅ **Bônus Temporários**
```javascript
OnClock1800:  // 6 PM
    $happy_hour = 1;  // Ativar
OnClock2100:  // 9 PM
    $happy_hour = 0;  // Desativar
```

✅ **Spawns Programados**
```javascript
OnClock1200:  // Meio-dia
    // Spawnar boss MVP
```

### Quando NÃO Usar OnClock?

❌ **Ações Muito Frequentes**
```javascript
// NÃO FAÇA:
OnMinute00:
OnMinute01:
OnMinute02:
// ... (60 labels!)
// Use timers (OnTimer) ao invés!
```

❌ **Código Muito Pesado**
```javascript
// PROBLEMA:
OnClock1200:
    for (.@i = 0; .@i < 100000; .@i++) {
        // Loop gigante trava servidor!
    }
```

❌ **Interação com Player Específico**
```javascript
// NÃO FUNCIONA:
OnClock1800:
    mes "Olá!";  // ERRO - nenhum player está ativo!
```

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Formato Incorreto do Label

```javascript
// ✗ ERRADO:
OnClock18:00:  // Dois pontos!
OnClock6:00:   // 1 dígito na hora!
onclock1800:   // Minúsculo!
OnClock1800    // Falta dois pontos!

// ✓ CORRETO:
OnClock1800:   // Formato exato: OnClock<HHMM>:
```

---

### Erro 2: Não Desativar Eventos Anteriores

```javascript
// ✗ PROBLEMA:
OnClock0600:
    $morning_bonus = 1;
    end;

OnClock1800:
    $evening_bonus = 1;  // Mas morning_bonus ainda = 1!
    end;

// Resultado: Múltiplos bônus ativos!
```

```javascript
// ✓ CORRETO:
OnClock0600:
    $morning_bonus = 1;
    $evening_bonus = 0;  // Garantir que está desativado
    end;

OnClock1800:
    $morning_bonus = 0;  // Desativar anterior
    $evening_bonus = 1;  // Ativar atual
    end;
```

---

### Erro 3: Esquecer `end;`

```javascript
// ✗ ERRADO:
OnClock1200:
    announce "Evento!", bc_all;
    // Esqueceu end;!

OnClock1800:
    announce "Outro evento!", bc_all;
    end;

// Resultado: Ao chegar 12:00, executa AMBOS os eventos!
```

```javascript
// ✓ CORRETO:
OnClock1200:
    announce "Evento!", bc_all;
    end;  // SEMPRE terminar com end;

OnClock1800:
    announce "Outro evento!", bc_all;
    end;
```

---

### Erro 4: Confundir Horário 12h com 24h

```javascript
// ✗ ERRADO:
OnClock0600:  // 6 AM? 6 PM?
```

**Tabela de Conversão:**
```
12h → 24h:
12:00 AM → 0000
1:00 AM  → 0100
6:00 AM  → 0600
12:00 PM → 1200 (meio-dia)
1:00 PM  → 1300
6:00 PM  → 1800
11:59 PM → 2359
```

```javascript
// ✓ CORRETO:
OnClock0600:  // 6 da manhã
OnClock1800:  // 6 da tarde (6 PM)
```

---

### Erro 5: Não Anunciar Eventos

```javascript
// ✗ RUIM:
OnClock1800:
    $happy_hour = 1;  // Ativa mas ninguém sabe!
    end;

// Resultado: Players não sabem que evento começou
```

```javascript
// ✓ BOM:
OnClock1800:
    $happy_hour = 1;
    
    // Anunciar SEMPRE!
    announce "════════════════════════════", bc_all | bc_blue;
    announce "  HAPPY HOUR INICIOU!", bc_all | bc_blue;
    announce "════════════════════════════", bc_all | bc_blue;
    
    end;
```

---

## 🎮 Exercícios Práticos

### Desafio 1: Básico - Anúncio de Hora Cheia

**Objetivo:** Criar sistema que anuncia a cada hora cheia (10:00, 11:00, etc.)

**Requisitos:**
- Usar OnMinute00
- Pegar hora atual com `gettime(DT_HOUR)`
- Anunciar "Agora são XX:00"
- Cores diferentes para manhã/tarde/noite

**Dica:**
```javascript
OnMinute00:
    .@hour = gettime(DT_HOUR);
    
    if (.@hour < 12) {
        // Manhã - azul
    } else if (.@hour < 18) {
        // Tarde - amarelo
    } else {
        // Noite - vermelho
    }
```

---

### Desafio 2: Intermediário - Sistema de Boss Rotativo

**Objetivo:** 3 bosses diferentes em 3 horários

**Requisitos:**
- Boss 1 às 10:00
- Boss 2 às 14:00
- Boss 3 às 18:00
- IDs e nomes diferentes
- Anúncios específicos para cada boss
- Eventos de morte separados

---

### Desafio 3: Avançado - Sistema de Bônus por Período

**Objetivo:** Bônus diferentes em cada período do dia

**Períodos:**
- Madrugada (00-06): +30% Drop
- Manhã (06-12): +50% EXP
- Tarde (12-18): Rates normais
- Noite (18-00): +100% EXP + Drop

**Requisitos:**
- 4 OnClock para transições
- Variáveis globais para cada bônus
- NPC que mostra bônus ativo
- Cálculo de tempo até próximo bônus
- Anúncios coloridos

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **OnClock<HHMM>** = executa em horário específico  
✅ **OnHour<HH>** = executa em hora cheia  
✅ **OnMinute<MM>** = executa em minuto específico  
✅ Formato 24h obrigatório (0000-2359)  
✅ Múltiplos labels podem compartilhar código  
✅ **SEMPRE** usar `end;` após cada label  
✅ Desativar eventos anteriores ao iniciar novos  
✅ Anunciar eventos para feedback aos players  
✅ `gettime()` para pegar hora/minuto atual  
✅ Variáveis globais para estado de eventos  

### Checklist de Verificação

- [ ] Sei criar OnClock em formato correto?
- [ ] Entendo diferença entre OnClock, OnHour, OnMinute?
- [ ] Sei converter 12h para 24h?
- [ ] Lembro de usar `end;` após cada label?
- [ ] Sei desativar eventos anteriores?
- [ ] Posso criar sistema de happy hour?
- [ ] Sei usar `gettime()` corretamente?

---

## 🔗 Próximos Passos

**Próxima Aula:** [OnPCLoginEvent - Eventos de Login](aula-03-onpcloginevent.md)

Na próxima aula você aprenderá:
- OnPCLoginEvent para detectar logins
- Login bonuses automáticos
- Verificações de segurança
- Mensagens de boas-vindas
- Sistemas de retenção de players

**Prepare-se para:** Criar experiências personalizadas no login!

---

**[→ Próxima Aula: OnPCLoginEvent](aula-03-onpcloginevent.md)**

[← Aula Anterior: OnInit](aula-01-oninit.md) | [Voltar ao Módulo 6](README.md) | [📚 Índice Geral](../README.md)
