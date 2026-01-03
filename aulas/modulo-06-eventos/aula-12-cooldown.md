# Aula 12: Sistemas de Cooldown

## 🎯 Objetivo da Aula

Dominar a criação de sistemas robustos de cooldown para habilidades, itens e ações, com múltiplos padrões: simple, charges, compartilhado e diário.

**Duração estimada:** 2h  
**Nível:** Intermediário  
**Pré-requisito:** Aulas 01-11 completas

---

## 📖 Por Que Isso Importa?

Cooldowns são **essenciais para gameplay balanceado**! Controlam o ritmo e previnem spam:

**Sem cooldowns:**
- ❌ Jogadores spamam habilidades
- ❌ Sem estratégia ou timing
- ❌ Recursos infinitos
- ❌ Gameplay quebrado

**Com cooldowns bem feitos:**
- ✅ Uso estratégico de habilidades
- ✅ Timing e decisões importantes
- ✅ Balanceamento natural
- ✅ Gameplay profundo e satisfatório!

### Analogia do Mundo Real

```
SEM COOLDOWN:                COM COOLDOWN:
┌────────────────────┐      ┌──────────────────────────┐
│ Café infinito      │      │ 1 café a cada 4 horas    │
│ Bebe 20x seguidas  │  VS  │ Precisa esperar          │
│ Overdose garantida │      │ Uso consciente           │
│ Sem planejamento   │      │ Planeja quando beber     │
└────────────────────┘      └──────────────────────────┘
```

**Cooldown** = Controle de ritmo e balanceamento!

---

## 💡 Tipos de Cooldown

### 1. Simple Cooldown (Timestamp)
```
Mais básico e eficiente:

Uso → Timestamp = agora + duração
     ↓
Verificar → Se timestamp > agora = em cooldown
```

### 2. Charge System
```
Múltiplas "cargas" que recuperam:

3/3 cargas → Usa 1 → 2/3 cargas
     ↓ (espera 30s)
   3/3 cargas (recuperou 1)
```

### 3. Shared Cooldown
```
Múltiplas skills compartilham mesmo CD:

Skill A, B ou C → Todas entram em CD
```

### 4. Daily Limit
```
Limite de usos por dia:

5 usos/dia → Usa 3 → 2 restantes
     ↓ (meia-noite)
5 usos/dia (reset automático)
```

---

## 📝 Fluxo de Cooldown Básico

```
FLUXO DE COOLDOWN SIMPLES
==========================

Player tenta usar skill:
  ↓
Verificar: #skill_cd > gettimetick(2)?
  ↓ SIM: Em cooldown
  └─→ Mostrar tempo restante
      end;
  ↓ NÃO: Pode usar
Aplicar efeito da skill
  ↓
#skill_cd = gettimetick(2) + duração
  ↓
Skill em cooldown!
```

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Básico - Cooldown Simples

**Objetivo:** Habilidade básica com cooldown de 60 segundos.

```javascript
prontera,150,150,4	script	Simple Cooldown	4_M_SAGE_C	{
	mes "[Habilidade Simples]";
	
	// ═══════════════════════════════════════
	// VERIFICAR COOLDOWN
	// ═══════════════════════════════════════
	
	if (#skill_cooldown > gettimetick(2)) {
		.@remaining = #skill_cooldown - gettimetick(2);
		
		mes "Habilidade em cooldown!";
		mes " ";
		mes "Tempo restante: ^FF0000" + .@remaining + "s^000000";
		close;
	}
	
	// ═══════════════════════════════════════
	// HABILIDADE DISPONÍVEL
	// ═══════════════════════════════════════
	
	mes "Habilidade pronta!";
	mes " ";
	mes "Usar ^00FF00Power Strike^000000?";
	mes "Cooldown: 60 segundos";
	next;
	
	if (select("Sim:Não") == 1) {
		mes "Habilidade usada!";
		close2;
		
		// ─────────────────────────────────
		// APLICAR EFEITO
		// ─────────────────────────────────
		
		announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_blue;
		announce "  ⚡ POWER STRIKE!", bc_self | bc_blue;
		announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_blue;
		
		sc_start SC_BLESSING, 30000, 10;
		specialeffect2 EF_TEIHIT3;
		
		// ─────────────────────────────────
		// APLICAR COOLDOWN
		// ─────────────────────────────────
		
		#skill_cooldown = gettimetick(2) + 60;
		
		dispbottom "Cooldown: 60 segundos";
		
		end;
	}
	
	close;
}
```

**Recursos:**
- Cooldown simples com timestamp
- Verificação antes de usar
- Feedback claro do tempo restante

---

### Exemplo 2: Intermediário - Sistema de Cargas

**Objetivo:** Habilidade com 3 cargas que recuperam a cada 30s.

```javascript
prontera,155,150,4	script	Charge System	4_M_BARBER	{
	mes "[Sistema de Cargas]";
	mes "Habilidade com múltiplas cargas!";
	next;
	
	// ═══════════════════════════════════════
	// RECUPERAR CARGAS
	// ═══════════════════════════════════════
	
	.@now = gettimetick(2);
	
	// Inicializar se primeira vez
	if (#charge_last_update == 0) {
		#charge_last_update = .@now;
		#charges = 3;
	}
	
	// Calcular cargas recuperadas
	if (#charge_last_update < .@now && #charges < 3) {
		.@time_passed = .@now - #charge_last_update;
		.@charges_recovered = .@time_passed / 30;  // 1 carga a cada 30s
		
		if (.@charges_recovered > 0) {
			#charges += .@charges_recovered;
			
			if (#charges > 3) {
				#charges = 3;  // Máx 3 cargas
			}
			
			#charge_last_update = .@now;
		}
	}
	
	// ═══════════════════════════════════════
	// MOSTRAR STATUS
	// ═══════════════════════════════════════
	
	mes "Cargas: ^0000FF";
	
	// Mostrar visualmente
	for (.@i = 0; .@i < 3; .@i++) {
		if (.@i < #charges) {
			mes "●";  // Carga cheia
		} else {
			mes "○";  // Carga vazia
		}
	}
	
	mes "^000000";
	mes " ";
	mes "Disponíveis: ^00FF00" + #charges + "/3^000000";
	
	// Próxima carga
	if (#charges < 3) {
		.@next_charge = 30 - ((.@now - #charge_last_update) % 30);
		mes "Próxima: ^FFFF00" + .@next_charge + "s^000000";
	} else {
		mes "^00FF00Máximo alcançado!^000000";
	}
	
	next;
	
	// ═══════════════════════════════════════
	// VERIFICAR SE PODE USAR
	// ═══════════════════════════════════════
	
	if (#charges <= 0) {
		mes "Sem cargas disponíveis!";
		mes " ";
		mes "Aguarde para recuperar.";
		close;
	}
	
	mes "Usar uma carga?";
	next;
	
	if (select("Sim:Não") == 1) {
		mes "Carga usada!";
		close2;
		
		// ─────────────────────────────────
		// CONSUMIR CARGA
		// ─────────────────────────────────
		
		#charges--;
		#charge_last_update = gettimetick(2);
		
		announce "⚡ Carga usada! Restantes: " + #charges + "/3", bc_self | bc_blue;
		
		// Efeito
		sc_start SC_BLESSING, 15000, 10;
		getexp 5000, 2500;
		specialeffect2 EF_ENHANCE;
		
		end;
	}
	
	close;
}
```

**Recursos:**
- Sistema de cargas (charges)
- Recuperação automática a cada 30s
- Feedback visual das cargas

---

### Exemplo 3: Avançado - Sistema Completo Multi-Cooldown

**Objetivo:** Gerenciador completo com todos os tipos de cooldown.

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA COMPLETO DE COOLDOWNS
//═══════════════════════════════════════════════════════════

-	script	CooldownManager	-1,{
end;

// ═══════════════════════════════════════
// FUNÇÕES AUXILIARES
// ═══════════════════════════════════════

function	CheckCooldown	{
	// getarg(0) = ID do cooldown (0-9)
	// Retorna: 0 = pronto, N = segundos restantes
	
	.@cd_id = getarg(0);
	.@now = gettimetick(2);
	
	if (#cooldowns[.@cd_id] > .@now) {
		return #cooldowns[.@cd_id] - .@now;
	}
	
	return 0;
}

function	SetCooldown	{
	// getarg(0) = ID do cooldown
	// getarg(1) = Duração em segundos
	
	.@cd_id = getarg(0);
	.@duration = getarg(1);
	
	#cooldowns[.@cd_id] = gettimetick(2) + .@duration;
	
	// Timer para notificar quando terminar
	addtimer .@duration * 1000, "CooldownManager::OnCooldownEnd";
	
	return 1;
}

function	ReduceCooldown	{
	// getarg(0) = ID do cooldown
	// getarg(1) = Redução em segundos
	
	.@cd_id = getarg(0);
	.@reduction = getarg(1);
	.@now = gettimetick(2);
	
	if (#cooldowns[.@cd_id] > .@now) {
		#cooldowns[.@cd_id] -= .@reduction;
		
		// Não pode ficar negativo
		if (#cooldowns[.@cd_id] < .@now) {
			#cooldowns[.@cd_id] = .@now;
		}
		
		return 1;
	}
	
	return 0;
}

function	ResetCooldown	{
	// getarg(0) = ID do cooldown
	
	.@cd_id = getarg(0);
	#cooldowns[.@cd_id] = 0;
	
	return 1;
}

function	FormatTime	{
	// getarg(0) = Segundos
	// Retorna string formatada (ex: "1h 23m 45s")
	
	.@seconds = getarg(0);
	
	if (.@seconds >= 3600) {
		// Horas
		.@hours = .@seconds / 3600;
		.@mins = (.@seconds % 3600) / 60;
		.@secs = .@seconds % 60;
		
		return .@hours + "h " + .@mins + "m " + .@secs + "s";
		
	} else if (.@seconds >= 60) {
		// Minutos
		.@mins = .@seconds / 60;
		.@secs = .@seconds % 60;
		
		return .@mins + "m " + .@secs + "s";
		
	} else {
		// Segundos
		return .@seconds + "s";
	}
}

// ═══════════════════════════════════════
// NOTIFICAÇÃO DE FIM
// ═══════════════════════════════════════

OnCooldownEnd:
	announce "✓ Cooldown pronto!", bc_self | bc_green;
	specialeffect2 EF_ENHANCE;
	end;
}

// ═══════════════════════════════════════
// NPC DE TESTE
// ═══════════════════════════════════════

prontera,160,150,4	script	Cooldown System	4_F_SISTER	{
	mes "[Sistema de Cooldowns]";
	mes "Testar cooldowns!";
	next;
	
	while (1) {
		mes "[Menu]";
		next;
		
		switch (select("Skill 1 (30s):Skill 2 (60s):Skill 3 (5min):Ver Status:Reduzir CDs:Reset Todos:Sair")) {
		case 1:
			// ─────────────────────────────────
			// SKILL 1 - 30s
			// ─────────────────────────────────
			
			.@cd = callfunc("CheckCooldown", 0);
			
			if (.@cd > 0) {
				mes "Skill 1 em cooldown!";
				mes " ";
				mes "Tempo: ^FF0000" + callfunc("FormatTime", .@cd) + "^000000";
				next;
				continue;
			}
			
			mes "Usar Skill 1?";
			mes "Cooldown: 30 segundos";
			next;
			
			if (select("Sim:Não") == 2) continue;
			
			mes "Skill 1 usada!";
			close2;
			
			callfunc("SetCooldown", 0, 30);
			
			announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_blue;
			announce "  ⚡ SKILL 1!", bc_self | bc_blue;
			announce "  CD: 30s", bc_self | bc_blue;
			announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_blue;
			
			sc_start SC_BLESSING, 15000, 10;
			getexp 5000, 2500;
			
			end;
			
		case 2:
			// ─────────────────────────────────
			// SKILL 2 - 60s
			// ─────────────────────────────────
			
			.@cd = callfunc("CheckCooldown", 1);
			
			if (.@cd > 0) {
				mes "Skill 2 em cooldown!";
				mes " ";
				mes "Tempo: ^FF0000" + callfunc("FormatTime", .@cd) + "^000000";
				next;
				continue;
			}
			
			mes "Usar Skill 2?";
			mes "Cooldown: 60 segundos";
			next;
			
			if (select("Sim:Não") == 2) continue;
			
			mes "Skill 2 usada!";
			close2;
			
			callfunc("SetCooldown", 1, 60);
			
			announce "⚡ SKILL 2! CD: 60s", bc_self | bc_blue;
			
			sc_start SC_INCREASEAGI, 30000, 10;
			getexp 10000, 5000;
			
			end;
			
		case 3:
			// ─────────────────────────────────
			// SKILL 3 - 5 minutos
			// ─────────────────────────────────
			
			.@cd = callfunc("CheckCooldown", 2);
			
			if (.@cd > 0) {
				mes "Skill 3 em cooldown!";
				mes " ";
				mes "Tempo: ^FF0000" + callfunc("FormatTime", .@cd) + "^000000";
				next;
				continue;
			}
			
			mes "Usar Skill 3?";
			mes "Cooldown: 5 minutos";
			mes " ";
			mes "^FF0000Habilidade poderosa!^000000";
			next;
			
			if (select("Sim:Não") == 2) continue;
			
			mes "Skill 3 usada!";
			close2;
			
			callfunc("SetCooldown", 2, 300);
			
			announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_red;
			announce "  ★ ULTIMATE SKILL!", bc_self | bc_red;
			announce "  CD: 5 minutos", bc_self | bc_red;
			announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_red;
			
			sc_start SC_IMPOSITIO, 60000, 10;
			getexp 50000, 25000;
			Zeny += 10000;
			specialeffect2 EF_LORD;
			
			end;
			
		case 4:
			// ─────────────────────────────────
			// VER STATUS
			// ─────────────────────────────────
			
			mes "[Status de Cooldowns]";
			mes "━━━━━━━━━━━━━━━━━━━━";
			mes " ";
			
			.@cd1 = callfunc("CheckCooldown", 0);
			.@cd2 = callfunc("CheckCooldown", 1);
			.@cd3 = callfunc("CheckCooldown", 2);
			
			// Skill 1
			if (.@cd1 > 0) {
				mes "Skill 1: ^FF0000" + callfunc("FormatTime", .@cd1) + "^000000";
			} else {
				mes "Skill 1: ^00FF00Pronta^000000";
			}
			
			// Skill 2
			if (.@cd2 > 0) {
				mes "Skill 2: ^FF0000" + callfunc("FormatTime", .@cd2) + "^000000";
			} else {
				mes "Skill 2: ^00FF00Pronta^000000";
			}
			
			// Skill 3
			if (.@cd3 > 0) {
				mes "Skill 3: ^FF0000" + callfunc("FormatTime", .@cd3) + "^000000";
			} else {
				mes "Skill 3: ^00FF00Pronta^000000";
			}
			
			mes "━━━━━━━━━━━━━━━━━━━━";
			next;
			continue;
			
		case 5:
			// ─────────────────────────────────
			// REDUZIR COOLDOWNS
			// ─────────────────────────────────
			
			mes "Reduzir todos os cooldowns em 50%?";
			next;
			
			if (select("Sim:Não") == 2) continue;
			
			.@cd1 = callfunc("CheckCooldown", 0);
			.@cd2 = callfunc("CheckCooldown", 1);
			.@cd3 = callfunc("CheckCooldown", 2);
			
			if (.@cd1 > 0) callfunc("ReduceCooldown", 0, .@cd1 / 2);
			if (.@cd2 > 0) callfunc("ReduceCooldown", 1, .@cd2 / 2);
			if (.@cd3 > 0) callfunc("ReduceCooldown", 2, .@cd3 / 2);
			
			mes "Cooldowns reduzidos em 50%!";
			
			announce "Cooldowns reduzidos!", bc_self | bc_green;
			
			next;
			continue;
			
		case 6:
			// ─────────────────────────────────
			// RESET TODOS
			// ─────────────────────────────────
			
			mes "Resetar todos os cooldowns?";
			next;
			
			if (select("Sim:Não") == 2) continue;
			
			callfunc("ResetCooldown", 0);
			callfunc("ResetCooldown", 1);
			callfunc("ResetCooldown", 2);
			
			mes "Todos os cooldowns resetados!";
			
			announce "Cooldowns resetados!", bc_self | bc_blue;
			
			next;
			continue;
			
		case 7:
			mes "Até mais!";
			close;
		}
	}
}
```

---

## 🔍 Análise Linha por Linha (Sistema de Cargas)

```javascript
.@time_passed = .@now - #charge_last_update;
```
**→** Calcula quantos segundos passaram desde última atualização

```javascript
.@charges_recovered = .@time_passed / 30;
```
**→** Divide por 30 segundos = 1 carga a cada 30s  
**→** Se passaram 90s = 3 cargas recuperadas

```javascript
if (.@charges_recovered > 0) {
	#charges += .@charges_recovered;
```
**→** Adiciona cargas recuperadas

```javascript
	if (#charges > 3) {
		#charges = 3;
	}
```
**→** **CRÍTICO:** Limita ao máximo (3)  
**→** Não pode ter 10 cargas acumuladas!

```javascript
	#charge_last_update = .@now;
```
**→** Atualiza timestamp para próximo cálculo

---

## 🎯 Casos de Uso Reais

### Quando Usar Cada Tipo?

✅ **Simple Cooldown**
```javascript
// Habilidades com CD fixo
// Itens consumíveis
```

✅ **Charge System**
```javascript
// Skills que podem ser usadas em burst
// Dash, teleporte, etc.
```

✅ **Shared Cooldown**
```javascript
// Grupo de skills relacionadas
// Previne combo infinito
```

✅ **Daily Limit**
```javascript
// Recompensas diárias
// Eventos especiais
// Previne farming excessivo
```

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Não Verificar Antes de Usar

```javascript
// ✗ PROBLEMA:
// Aplicar efeito sem verificar
#skill_cd = gettimetick(2) + 60;
// Player pode spammar!
```

```javascript
// ✓ CORRETO:
if (#skill_cd > gettimetick(2)) {
	mes "Em cooldown!";
	close;
}
// Agora sim aplicar
```

---

### Erro 2: Cargas Acima do Máximo

```javascript
// ✗ PROBLEMA:
#charges += .@recovered;
// Pode ter 999 cargas!
```

```javascript
// ✓ CORRETO:
#charges += .@recovered;
if (#charges > 3) {
	#charges = 3;  // Limitar!
}
```

---

### Erro 3: Timestamp Errado

```javascript
// ✗ PROBLEMA:
#cd = 60;  // Salva 60, não timestamp!
// Sempre será < gettimetick(2)
```

```javascript
// ✓ CORRETO:
#cd = gettimetick(2) + 60;  // Timestamp futuro!
```

---

## 🎮 Exercícios Práticos

### Desafio 1: Básico - Cooldown com Avisos

**Objetivo:** Cooldown que avisa 10s antes de terminar

**Requisitos:**
- Cooldown de 60s
- Aviso aos 10s restantes
- Notificação quando ficar pronto

---

### Desafio 2: Intermediário - Cooldown Compartilhado

**Objetivo:** 3 skills que compartilham CD

**Requisitos:**
- Skill A, B e C
- Usar qualquer uma = todas em CD
- CD de 15 segundos
- Feedback claro

---

### Desafio 3: Avançado - Sistema Híbrido

**Objetivo:** Combinar charges + daily limit

**Requisitos:**
- 3 cargas que recuperam
- Máximo 10 usos por dia
- Reset à meia-noite
- Painel de status completo

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **Cooldown simples** com timestamp  
✅ **Sistema de cargas** com recuperação  
✅ **Cooldown compartilhado** entre skills  
✅ **Daily limit** com reset automático  
✅ Funções auxiliares reutilizáveis  
✅ Formatação de tempo legível  
✅ Redução e reset de cooldowns  
✅ Feedback visual e notificações  

### Checklist de Verificação

- [ ] Sei implementar cooldown simples?
- [ ] Entendo sistema de cargas?
- [ ] Posso criar cooldown compartilhado?
- [ ] Sei implementar limite diário?
- [ ] Entendo quando usar cada tipo?
- [ ] Posso formatar tempo legível?

---

## 🔗 Próximos Passos

**Próxima Aula:** [doevent e donpcevent - Comunicação Entre NPCs](aula-13-doevent.md)

Na próxima aula você aprenderá:
- Diferença entre doevent e donpcevent
- Broadcast de eventos
- Chain events sequenciais
- Request-response pattern
- Queue de eventos

**Prepare-se para:** Criar sistemas interconectados!

---

**[→ Próxima Aula: doevent e donpcevent](aula-13-doevent.md)**

[← Aula Anterior: NPC Timer Management](aula-11-npctimer-management.md) | [Voltar ao Módulo 6](README.md) | [📚 Índice Geral](../README.md)
