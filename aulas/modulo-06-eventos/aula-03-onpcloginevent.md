# Aula 03: OnPCLoginEvent - Eventos de Login

## 🎯 Objetivo da Aula

Dominar o evento OnPCLoginEvent para criar experiências personalizadas de login, sistemas de retenção de jogadores e segurança automática, transformando cada login em uma experiência envolvente.

**Duração estimada:** 2h  
**Nível:** Intermediário  
**Pré-requisito:** Aulas 01-02 completas

---

## 📖 Por Que Isso Importa?

O momento do login é **CRÍTICO** para a experiência do jogador! É a primeira impressão diária que ele tem do seu servidor.

Imagine entrar em um servidor e:
- ❌ Nenhuma mensagem de boas-vindas
- ❌ Sem informações sobre eventos ativos
- ❌ Sem recompensas diárias
- ❌ Experiência fria e impessoal

VS

- ✅ Mensagem personalizada de boas-vindas
- ✅ Informações sobre bônus ativos
- ✅ Recompensa diária automática
- ✅ Sistema de streak que incentiva voltar
- ✅ Experiência acolhedora!

**A diferença?** Retenção de jogadores! Servidores com bom sistema de login têm **até 40% mais retenção**.

### Analogia do Mundo Real

```
HOTEL SEM RECEPÇÃO:           HOTEL COM RECEPÇÃO:
┌──────────────────┐          ┌────────────────────────┐
│ Porta aberta     │          │ "Bem-vindo, Sr. Silva!"│
│ Ninguém te cumprimenta│  VS  │ "Seu quarto: 302"      │
│ Sem direções     │          │ "Café: 7h-10h"         │
│ Experiência fria │          │ "Wi-Fi: HOTEL2024"     │
└──────────────────┘          │ Experiência acolhedora │
                              └────────────────────────┘
```

**OnPCLoginEvent** = A recepção do seu servidor!

---

## 💡 O Que é OnPCLoginEvent?

OnPCLoginEvent é um **label especial** executado automaticamente quando um jogador **completa o login** e entra no jogo.

### Como Funciona Internamente?

```
FLUXO DE LOGIN
==============

┌────────────────────────────┐
│ Player conecta ao servidor │
│ (Login Server)             │
└──────────┬─────────────────┘
           ↓
┌────────────────────────────┐
│ Autentica user/pass        │
│ Seleciona personagem       │
│ (Char Server)              │
└──────────┬─────────────────┘
           ↓
┌────────────────────────────┐
│ Entra no mapa              │
│ (Map Server)               │
└──────────┬─────────────────┘
           ↓
┌────────────────────────────┐
│ Carrega dados do char      │
│ • Stats, Items, Skills     │
│ • Posição no mapa          │
└──────────┬─────────────────┘
           ↓
┌────────────────────────────┐
│ 🔔 OnPCLoginEvent DISPARA! │ ← Momento crítico
│ Executa TODOS os scripts  │
│ que têm este label         │
└────────────────────────────┘
           ↓
┌────────────────────────────┐
│ Player tem controle total  │
│ Pode mover, usar skills... │
└────────────────────────────┘
```

**Importante:** OnPCLoginEvent executa **PARA CADA JOGADOR** que faz login!

---

## 🕐 Timing Crítico: sleep2

Ao trabalhar com OnPCLoginEvent, o **timing é crucial**:

```javascript
OnPCLoginEvent:
    // ❌ ERRADO: Executar imediatamente
    announce "Bem-vindo!", bc_self;
    
    // Problema: Cliente ainda está carregando!
    // Mensagem pode não aparecer ou causar lag
```

```javascript
OnPCLoginEvent:
    // ✓ CORRETO: Aguardar carregamento
    sleep2 2000;  // Esperar 2 segundos
    
    announce "Bem-vindo!", bc_self;
    
    // Cliente já carregou completamente!
```

**Por que sleep2 e não sleep?**
- `sleep` = pausa TODO o NPC (bloqueia outros players)
- `sleep2` = pausa APENAS este player (não afeta outros)

**Regra de ouro:** Sempre use `sleep2 1500-3000` no início do OnPCLoginEvent!

---

## 📝 Sintaxe e Estrutura

### Estrutura Básica

```javascript
-	script	NomeDoScript	-1,{
end;

OnPCLoginEvent:
    sleep2 2000;  // SEMPRE aguardar!
    
    // Código executado para CADA player que loga
    
    end;
}
```

### Informações Disponíveis no OnPCLoginEvent

Durante OnPCLoginEvent, você tem acesso a:

```javascript
OnPCLoginEvent:
    // Informações do personagem
    .@name$ = strcharinfo(0);      // Nome do char
    .@account_id = getcharid(3);   // Account ID
    .@char_id = getcharid(0);      // Char ID
    
    // Informações de conexão
    .@ip$ = getcharip();           // IP do player
    
    // Informações temporais
    .@now = gettimetick(2);        // Timestamp Unix atual
    .@hour = gettime(DT_HOUR);     // Hora atual (0-23)
    
    // Status do player
    .@level = BaseLevel;           // Level base
    .@job = Class;                 // Classe
    .@gm = getgmlevel();           // GM level (0 se não GM)
    
    end;
```

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Básico - Mensagem de Boas-Vindas

**Objetivo:** Saudação simples ao fazer login.

```javascript
-	script	WelcomeMessage	-1,{
end;

OnPCLoginEvent:
	// Aguardar carregamento do cliente
	sleep2 2000;
	
	// Saudação personalizada
	announce "Bem-vindo, " + strcharinfo(0) + "!", bc_self | bc_blue;
	
	// Informações básicas
	dispbottom "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	dispbottom "Jogadores online: " + getusers(1);
	dispbottom "Horário do servidor: " + gettime(DT_HOUR) + ":" + gettime(DT_MINUTE);
	dispbottom "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	
	// Log no console do servidor
	debugmes "[LOGIN] " + strcharinfo(0) + " entrou no servidor";
	debugmes "[LOGIN] IP: " + getcharip();
	
	end;
}
```

**Recursos:**
- `bc_self` = anúncio apenas para quem logou
- `dispbottom` = mensagem na parte inferior da tela
- `debugmes` = log no console (players não veem)
- `getusers(1)` = conta players online

---

### Exemplo 2: Intermediário - Sistema de Daily Rewards

**Objetivo:** Recompensa diária automática ao logar.

```javascript
-	script	DailyRewardSystem	-1,{
end;

OnPCLoginEvent:
	// ═══════════════════════════════════════
	// AGUARDAR CARREGAMENTO
	// ═══════════════════════════════════════
	
	sleep2 2000;
	
	// ═══════════════════════════════════════
	// VERIFICAR PRIMEIRA VEZ
	// ═══════════════════════════════════════
	
	if (#first_login == 0) {
		#first_login = 1;
		#account_created = gettimetick(2);
		
		announce "════════════════════════════════", bc_self | bc_blue;
		announce "  🎉 PRIMEIRA VEZ NO SERVIDOR!", bc_self | bc_blue;
		announce "════════════════════════════════", bc_self | bc_blue;
		
		// Pacote de boas-vindas
		getexp 5000, 2500;
		getitem 512, 20;  // 20x Red Potion
		getitem 513, 10;  // 10x Yellow Potion
		Zeny += 50000;
		
		dispbottom "Você recebeu um Pacote de Boas-Vindas!";
		dispbottom "• 5,000 Base EXP";
		dispbottom "• 2,500 Job EXP";
		dispbottom "• 50,000 Zeny";
		dispbottom "• Potions";
		
		sleep2 3000;
	}
	
	// ═══════════════════════════════════════
	// SISTEMA DE DAILY REWARD
	// ═══════════════════════════════════════
	
	.@today = gettime(DT_DAYOFYEAR);  // Dia do ano (1-365)
	
	// Verificar se já pegou hoje
	if (#daily_reward_day == .@today) {
		dispbottom "Você já recebeu sua recompensa diária hoje!";
		dispbottom "Volte amanhã para mais!";
		end;
	}
	
	// Dar recompensa diária
	#daily_reward_day = .@today;
	#total_daily_rewards++;
	
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_yellow;
	announce "  🎁 RECOMPENSA DIÁRIA!", bc_self | bc_yellow;
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_yellow;
	
	// Recompensas
	.@base_exp = 10000;
	.@job_exp = 5000;
	.@zeny = 10000;
	
	getexp .@base_exp, .@job_exp;
	Zeny += .@zeny;
	getitem 512, 5;  // 5x Red Potion
	
	// Efeito visual
	specialeffect2 EF_ANGEL;
	
	dispbottom "Recompensa Diária Recebida:";
	dispbottom "• " + .@base_exp + " Base EXP";
	dispbottom "• " + .@job_exp + " Job EXP";
	dispbottom "• " + .@zeny + " Zeny";
	dispbottom "• 5x Red Potion";
	dispbottom " ";
	dispbottom "Total de dias logados: " + #total_daily_rewards;
	
	debugmes "[DAILY] " + strcharinfo(0) + " recebeu daily reward (dia " + #total_daily_rewards + ")";
	
	end;
}
```

**Novidades:**
- `gettime(DT_DAYOFYEAR)` = dia do ano (1-365)
- Variável `#` = persistente (salva no banco)
- `specialeffect2` = efeito visual no player
- Verificação para não dar recompensa múltiplas vezes por dia

---

### Exemplo 3: Avançado - Sistema Completo com Login Streak

**Objetivo:** Sistema robusto com streak de login consecutivo.

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA COMPLETO DE LOGIN E STREAK
//═══════════════════════════════════════════════════════════

-	script	AdvancedLoginSystem	-1,{
end;

OnPCLoginEvent:
	// ═══════════════════════════════════════
	// AGUARDAR CARREGAMENTO
	// ═══════════════════════════════════════
	
	sleep2 2000;
	
	// ═══════════════════════════════════════
	// VARIÁVEIS TEMPORÁRIAS
	// ═══════════════════════════════════════
	
	.@name$ = strcharinfo(0);
	.@ip$ = getcharip();
	.@today = gettime(DT_DAYOFYEAR);
	.@hour = gettime(DT_HOUR);
	
	// ═══════════════════════════════════════
	// PRIMEIRA VEZ NO SERVIDOR
	// ═══════════════════════════════════════
	
	if (#first_login == 0) {
		#first_login = 1;
		#account_created = gettimetick(2);
		#login_streak = 0;
		#max_streak = 0;
		
		announce "════════════════════════════════════", bc_self | bc_blue;
		announce "  🎉 BEM-VINDO AO SERVIDOR! 🎉", bc_self | bc_blue;
		announce "════════════════════════════════════", bc_self | bc_blue;
		
		sleep2 1000;
		
		dispbottom "Este é seu primeiro login!";
		dispbottom "Você ganhou um Starter Pack:";
		
		// Starter Pack
		getexp 10000, 5000;
		getitem 512, 50;   // Red Potions
		getitem 513, 30;   // Yellow Potions
		getitem 601, 10;   // Fly Wings
		Zeny += 100000;
		
		dispbottom "• 10,000 Base EXP";
		dispbottom "• 5,000 Job EXP";
		dispbottom "• 100,000 Zeny";
		dispbottom "• Potions e Fly Wings";
		
		specialeffect2 EF_LORD;
		
		sleep2 3000;
	}
	
	// ═══════════════════════════════════════
	// BOAS-VINDAS PERSONALIZADAS
	// ═══════════════════════════════════════
	
	.@greeting$ = "Bem-vindo";
	
	if (.@hour >= 6 && .@hour < 12) {
		.@greeting$ = "Bom dia";
	} else if (.@hour >= 12 && .@hour < 18) {
		.@greeting$ = "Boa tarde";
	} else if (.@hour >= 18 || .@hour < 6) {
		.@greeting$ = "Boa noite";
	}
	
	announce .@greeting$ + ", " + .@name$ + "!", bc_self | bc_blue;
	
	sleep2 800;
	
	// ═══════════════════════════════════════
	// INFORMAÇÕES DO SERVIDOR
	// ═══════════════════════════════════════
	
	dispbottom "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	dispbottom "Jogadores online: ^0000FF" + getusers(1) + "^000000";
	
	// Verificar eventos ativos
	if ($morning_bonus) {
		dispbottom "Bônus Matinal: ^00FF00+50% EXP^000000";
	}
	if ($happy_hour) {
		dispbottom "Happy Hour: ^00FF00+100% Drop^000000";
	}
	if ($event_active) {
		dispbottom "Evento: ^FFD700" + $event_name$ + "^000000";
	}
	
	dispbottom "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	
	// ═══════════════════════════════════════
	// SISTEMA DE LOGIN STREAK
	// ═══════════════════════════════════════
	
	.@last_login = #last_login_day;
	.@yesterday = .@today - 1;
	
	// Ajuste para mudança de ano
	if (.@yesterday < 1) {
		.@yesterday = 365;  // Último dia do ano anterior
	}
	
	if (.@last_login == 0) {
		// Primeiro dia
		#login_streak = 1;
		#last_login_day = .@today;
		
		dispbottom " ";
		dispbottom "Streak de Login iniciado!";
		
	} else if (.@today == .@last_login) {
		// Já logou hoje - não fazer nada
		
	} else if (.@today == .@yesterday || .@last_login == .@yesterday) {
		// Login consecutivo!
		#login_streak++;
		#last_login_day = .@today;
		
		announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_green;
		announce "  🔥 STREAK DE " + #login_streak + " DIAS! 🔥", bc_self | bc_green;
		announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_green;
		
		// Atualizar máximo
		if (#login_streak > #max_streak) {
			#max_streak = #login_streak;
			dispbottom "Novo recorde pessoal de streak!";
		}
		
		// Bônus por streak
		.@streak_bonus = #login_streak * 5000;  // 5k exp por dia
		
		if (.@streak_bonus > 0) {
			getexp .@streak_bonus, .@streak_bonus / 2;
			dispbottom "Bônus de Streak: +" + .@streak_bonus + " EXP";
		}
		
		// Bônus especial em marcos
		if (#login_streak == 7) {
			announce "🎁 BÔNUS DE 7 DIAS CONSECUTIVOS!", bc_self | bc_yellow;
			getexp 100000, 50000;
			getitem 674, 5;  // Mithril Coins
			dispbottom "Você ganhou 5x Mithril Coin!";
		}
		else if (#login_streak == 30) {
			announce "🎁 BÔNUS DE 30 DIAS CONSECUTIVOS!", bc_self | bc_yellow;
			getexp 500000, 250000;
			getitem 674, 20;
			dispbottom "Você ganhou 20x Mithril Coin!";
		}
		
	} else {
		// Streak quebrado
		if (#login_streak > 1) {
			announce "Streak quebrado! Era: " + #login_streak + " dias", bc_self | bc_red;
			dispbottom "Tente manter o streak logando todo dia!";
		}
		
		#login_streak = 1;
		#last_login_day = .@today;
	}
	
	// ═══════════════════════════════════════
	// DAILY REWARD
	// ═══════════════════════════════════════
	
	if (#daily_reward_day != .@today) {
		#daily_reward_day = .@today;
		
		announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_yellow;
		announce "  🎁 DAILY REWARD!", bc_self | bc_yellow;
		announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_yellow;
		
		// Recompensa base
		.@base_exp = 20000;
		.@job_exp = 10000;
		.@zeny = 20000;
		
		// Multiplicador de streak
		.@multiplier = 100 + (#login_streak * 10);  // +10% por dia
		if (.@multiplier > 300) .@multiplier = 300;  // Max +200%
		
		.@base_exp = .@base_exp * .@multiplier / 100;
		.@job_exp = .@job_exp * .@multiplier / 100;
		.@zeny = .@zeny * .@multiplier / 100;
		
		// Dar recompensas
		getexp .@base_exp, .@job_exp;
		Zeny += .@zeny;
		getitem 512, 5 + #login_streak;  // Mais potions por streak
		
		specialeffect2 EF_ANGEL;
		
		dispbottom " ";
		dispbottom "Daily Reward:";
		dispbottom "• " + .@base_exp + " Base EXP";
		dispbottom "• " + .@job_exp + " Job EXP";
		dispbottom "• " + .@zeny + " Zeny";
		dispbottom "• " + (5 + #login_streak) + "x Red Potion";
		
		if (#login_streak > 1) {
			dispbottom " ";
			dispbottom "Bônus de Streak: ^00FF00+" + ((#login_streak * 10) > 200 ? 200 : (#login_streak * 10)) + "%^000000";
		}
	}
	
	// ═══════════════════════════════════════
	// ESTATÍSTICAS E LOGS
	// ═══════════════════════════════════════
	
	#total_logins++;
	#last_login_time = gettimetick(2);
	
	// Verificar mudança de IP (segurança)
	if (#last_ip$ != "" && #last_ip$ != .@ip$) {
		announce "⚠️ ALERTA: Novo IP detectado!", bc_self | bc_yellow;
		dispbottom "IP Anterior: " + #last_ip$;
		dispbottom "IP Atual: " + .@ip$;
		
		debugmes "[SECURITY] IP mudou para " + .@name$ + ": " + #last_ip$ + " -> " + .@ip$;
	}
	
	#last_ip$ = .@ip$;
	
	// Log detalhado
	debugmes "═══════════════════════════════════";
	debugmes "[LOGIN] Player: " + .@name$;
	debugmes "[LOGIN] Account ID: " + getcharid(3);
	debugmes "[LOGIN] IP: " + .@ip$;
	debugmes "[LOGIN] Level: " + BaseLevel + "/" + JobLevel;
	debugmes "[LOGIN] Total Logins: " + #total_logins;
	debugmes "[LOGIN] Streak: " + #login_streak + " dias (max: " + #max_streak + ")";
	debugmes "═══════════════════════════════════";
	
	end;
}

// ═══════════════════════════════════════
// NPC DE ESTATÍSTICAS DE LOGIN
// ═══════════════════════════════════════

prontera,155,150,4	script	Login Stats	4_F_SISTER	{
	mes "[Estatísticas de Login]";
	mes "Ver suas estatísticas?";
	next;
	
	mes "[Suas Estatísticas]";
	mes " ";
	mes "^FFD700Informações Gerais:^000000";
	mes "• Total de Logins: ^0000FF" + #total_logins + "^000000";
	mes "• Membro desde: " + gettime(DT_DAYOFMONTH, #account_created) + "/" + 
	    gettime(DT_MONTH, #account_created) + "/" + 
	    gettime(DT_YEAR, #account_created);
	mes " ";
	mes "^FFD700Login Streak:^000000";
	mes "• Streak Atual: ^00FF00" + #login_streak + " dias^000000";
	mes "• Recorde Pessoal: ^FFD700" + #max_streak + " dias^000000";
	mes " ";
	
	// Calcular próximo marco
	.@next_milestone = 7;
	if (#login_streak >= 7) .@next_milestone = 30;
	if (#login_streak >= 30) .@next_milestone = 60;
	if (#login_streak >= 60) .@next_milestone = 90;
	
	mes "^FFD700Próximo Marco:^000000";
	mes "• " + .@next_milestone + " dias (" + (.@next_milestone - #login_streak) + " faltando)";
	next;
	
	mes "[Dicas]";
	mes "Mantenha seu streak logando";
	mes "todo dia para ganhar:";
	mes " ";
	mes "• Mais EXP no Daily Reward";
	mes "• Mais potions gratuitas";
	mes "• Bônus especiais nos marcos";
	mes " ";
	mes "^FF0000Não perca um dia!^000000";
	close;
}
```

---

## 🔍 Análise Linha por Linha (Trecho Crítico)

Vamos analisar o cálculo de streak:

```javascript
.@last_login = #last_login_day;
```
**→** Pega o último dia que player logou (salvo permanentemente)  
**→** `#` = variável permanente no banco de dados

```javascript
.@yesterday = .@today - 1;
```
**→** Calcula qual foi o dia anterior  
**→** Necessário para verificar login consecutivo

```javascript
if (.@yesterday < 1) {
	.@yesterday = 365;
}
```
**→** Ajuste para mudança de ano  
**→** Se hoje é dia 1 (1º de janeiro), ontem foi dia 365 (31 de dezembro)  
**→** Garante que streak não quebre na virada do ano!

```javascript
else if (.@today == .@yesterday || .@last_login == .@yesterday) {
```
**→** Verifica se é login consecutivo  
**→** Aceita tanto se último login foi ontem quanto se for o mesmo dia após meia-noite

```javascript
#login_streak++;
```
**→** Incrementa contador de streak  
**→** `++` = adiciona 1 ao valor atual

```javascript
.@multiplier = 100 + (#login_streak * 10);
```
**→** Calcula multiplicador de recompensa  
**→** Base 100% + 10% por dia de streak  
**→** Ex: 5 dias = 100 + 50 = 150% (bonus de +50%)

```javascript
if (.@multiplier > 300) .@multiplier = 300;
```
**→** Limita multiplicador em 300% (max +200% de bonus)  
**→** Previne valores absurdos com streaks muito longos

```javascript
.@base_exp = .@base_exp * .@multiplier / 100;
```
**→** Aplica multiplicador à recompensa  
**→** Matemática: valor × multiplicador ÷ 100  
**→** Ex: 20000 × 150 ÷ 100 = 30000

---

## 🎯 Casos de Uso Reais

### Quando Usar OnPCLoginEvent?

✅ **Welcome Messages**
```javascript
OnPCLoginEvent:
    announce "Bem-vindo ao MeuRO!", bc_self;
```

✅ **Daily Rewards**
```javascript
// Incentivar login diário
```

✅ **Event Notifications**
```javascript
if ($pvp_event_active) {
    announce "PvP Event acontecendo AGORA!", bc_self;
}
```

✅ **Security Checks**
```javascript
// Detectar IPs suspeitos
```

✅ **Auto-Buff**
```javascript
// Aplicar buffs automáticos
```

### Quando NÃO Usar OnPCLoginEvent?

❌ **Código Muito Pesado**
```javascript
// NÃO FAÇA:
OnPCLoginEvent:
    for (.@i = 0; .@i < 100000; .@i++) {
        // Loop gigante trava o login!
    }
```

❌ **Múltiplas Janelas de Diálogo**
```javascript
// RUIM:
OnPCLoginEvent:
    mes "Mensagem 1";  // Abre janela
    next;
    mes "Mensagem 2";
    next;
    // Player quer jogar, não ler!
```

**Use:** `announce` ou `dispbottom` que não bloqueiam o player!

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Não Usar sleep2

```javascript
// ✗ ERRADO:
OnPCLoginEvent:
    announce "Bem-vindo!", bc_self;
    // Cliente ainda está carregando!
```

```javascript
// ✓ CORRETO:
OnPCLoginEvent:
    sleep2 2000;  // Aguardar 2 segundos
    announce "Bem-vindo!", bc_self;
```

---

### Erro 2: Usar `mes` em OnPCLoginEvent

```javascript
// ✗ ERRADO:
OnPCLoginEvent:
    sleep2 2000;
    mes "Bem-vindo!";  // Abre janela de diálogo!
    close;
    // Player precisa fechar janela para jogar
```

```javascript
// ✓ CORRETO:
OnPCLoginEvent:
    sleep2 2000;
    announce "Bem-vindo!", bc_self;  // Não bloqueia
    dispbottom "Use @commands para ajuda";
```

---

### Erro 3: Esquecer de Salvar Último Login

```javascript
// ✗ PROBLEMA:
OnPCLoginEvent:
    if (#last_login_day != .@today) {
        // Dar recompensa
        // Esqueceu: #last_login_day = .@today;
    }
    // Player pode relogar e pegar recompensa de novo!
```

```javascript
// ✓ CORRETO:
OnPCLoginEvent:
    if (#last_login_day != .@today) {
        // Dar recompensa
        #last_login_day = .@today;  // CRÍTICO!
    }
```

---

### Erro 4: Não Tratar Mudança de Ano

```javascript
// ✗ PROBLEMA:
.@yesterday = .@today - 1;
// Se hoje é dia 1, yesterday = 0 (inválido!)
```

```javascript
// ✓ CORRETO:
.@yesterday = .@today - 1;
if (.@yesterday < 1) {
    .@yesterday = 365;  // Último dia do ano
}
```

---

## 🎮 Exercícios Práticos

### Desafio 1: Básico - Mensagem Personalizada por Horário

**Objetivo:** Saudação que muda baseado na hora

**Requisitos:**
- "Bom dia" (6h-12h)
- "Boa tarde" (12h-18h)
- "Boa noite" (18h-6h)
- Usar `gettime(DT_HOUR)`
- Anunciar com cor diferente para cada período

---

### Desafio 2: Intermediário - Sistema de Weekly Rewards

**Objetivo:** Recompensa semanal (7 dias)

**Requisitos:**
- Verificar se passaram 7 dias desde último weekly
- Recompensa maior que daily
- Resetar contador
- Usar `gettime(DT_DAYOFYEAR)`

---

### Desafio 3: Avançado - Ranking de Streaks

**Objetivo:** Sistema que mostra top 10 streaks

**Requisitos:**
- Variáveis globais para ranking
- Comparar streak do player com ranking
- Inserir no ranking se estiver entre os top 10
- NPC que mostra ranking
- Atualizar a cada login

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **OnPCLoginEvent** = executado ao fazer login  
✅ **Sempre** usar `sleep2 2000` no início  
✅ `sleep2` = pausa apenas este player (não outros)  
✅ **NÃO** usar `mes` (use `announce` ou `dispbottom`)  
✅ Login Streak = incentiva jogadores a voltarem diariamente  
✅ Daily Rewards = retenção de players  
✅ Variáveis `#` = persistentes entre logins  
✅ `gettime(DT_DAYOFYEAR)` = dia do ano (1-365)  
✅ Tratar mudança de ano em cálculos de streak  
✅ Log de segurança com IP tracking  

### Checklist de Verificação

- [ ] Sei criar OnPCLoginEvent básico?
- [ ] Lembro de usar sleep2 no início?
- [ ] Entendo diferença entre announce e mes?
- [ ] Sei criar sistema de daily reward?
- [ ] Posso implementar login streak?
- [ ] Entendo como detectar mudança de IP?
- [ ] Sei limitar multiplicadores?

---

## 🔗 Próximos Passos

**Próxima Aula:** [OnPCDieEvent e OnPCKillEvent](aula-04-onpcdie.md)

Na próxima aula você aprenderá:
- OnPCDieEvent quando player morre
- OnPCKillEvent quando player mata outro
- Death penalties customizados
- Kill tracking e PvP systems
- Sistemas de ranking de kills

**Prepare-se para:** Criar mecânicas de morte e PvP!

---

**[→ Próxima Aula: OnPCDieEvent](aula-04-onpcdie.md)**

[← Aula Anterior: OnClock](aula-02-onclock.md) | [Voltar ao Módulo 6](README.md) | [📚 Índice Geral](../README.md)
