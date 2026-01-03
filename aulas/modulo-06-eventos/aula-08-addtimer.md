# Aula 08: addtimer - Timers Individuais

## 🎯 Objetivo da Aula

Dominar o uso de `addtimer` e `deltimer` para criar timers individuais por jogador, permitindo buffs temporários, cooldowns personalizados, e sistemas de tempo precisos.

**Duração estimada:** 1h 45min  
**Nível:** Intermediário  
**Pré-requisito:** Aulas 01-07 completas

---

## 📖 Por Que Isso Importa?

Timers individuais são **essenciais** para gameplay dinâmico! Permitem criar experiências personalizadas por jogador:

**Servidor sem timers individuais:**
- ❌ Buffs sem controle de duração
- ❌ Cooldowns globais (todos afetados)
- ❌ Sem avisos antes de expirar
- ❌ Experiência genérica

**Servidor com addtimer:**
- ✅ Buffs temporários com avisos
- ✅ Cooldowns individuais
- ✅ Proteção temporária ao login
- ✅ Auto-sistemas por jogador
- ✅ Experiência personalizada!

### Analogia do Mundo Real

```
TIMER GLOBAL (OnClock):      TIMER INDIVIDUAL (addtimer):
┌───────────────────┐        ┌──────────────────────────┐
│ Alarme de todos   │        │ Timer do seu celular     │
│ 18:00 = Happy Hour│   VS   │ Lembrete personalizado   │
│ Todo mundo afetado│        │ Só você recebe           │
│ Mesmo horário     │        │ Quando você precisar     │
└───────────────────┘        └──────────────────────────┘
```

**addtimer** = Timer pessoal de cada jogador!

---

## 💡 O Que é addtimer?

`addtimer` cria um timer **individual para o jogador atual**, que executa um label após X milissegundos.

### Fluxo de Funcionamento

```
FLUXO DE addtimer
=================

┌────────────────────────────┐
│ Player ativa buff          │
│ addtimer 5000, "NPC::OnEnd"│
└──────────┬─────────────────┘
           ↓
┌────────────────────────────┐
│ Timer fica "anexado"       │
│ ao player                  │
│ Contagem: 5000ms           │
└──────────┬─────────────────┘
           ↓ (após 5 segundos)
┌────────────────────────────┐
│ Label "NPC::OnEnd" executa │
│ NO CONTEXTO deste player   │
│ (tem RID do player)        │
└────────────────────────────┘
```

**Importante:** O timer é **vinculado ao player**, mesmo se deslogar ele é cancelado!

---

## 📝 Sintaxe

```javascript
// Adicionar timer
addtimer tempo_ms, "NomeDoNPC::Label";

// Remover timer específico
deltimer "NomeDoNPC::Label";

// Exemplo:
addtimer 5000, "BuffSystem::OnBuffEnd";     // 5 segundos
addtimer 60000, "CooldownSystem::OnReady";  // 1 minuto

// Cancelar antes de terminar:
deltimer "BuffSystem::OnBuffEnd";
```

### Diferenças Importantes

```
addtimer vs sleep:
══════════════════
addtimer 5000, "NPC::OnEnd";
  → NÃO bloqueia o script
  → Player pode continuar jogando
  → Label executa DEPOIS

sleep 5000;
  → BLOQUEIA o script
  → Player fica travado
  → Continua no mesmo script
```

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Básico - Buff Temporário com Aviso

**Objetivo:** Aplicar buff e avisar antes de expirar.

```javascript
prontera,150,150,4	script	Simple Buff	4_M_SAGE_C	{
	mes "[Buff Temporário]";
	mes "Receber buff de 30 segundos?";
	next;
	
	if (select("Sim:Não") == 1) {
		mes "Buff aplicado por 30 segundos!";
		mes " ";
		mes "^00FF00+10 AGI^000000";
		mes "^00FF00+10 Blessing^000000";
		close2;
		
		// ═══════════════════════════════════════
		// APLICAR BUFFS
		// ═══════════════════════════════════════
		
		sc_start SC_INCREASEAGI, 30000, 10;
		sc_start SC_BLESSING, 30000, 10;
		
		announce "Buff ativado!", bc_self | bc_blue;
		
		// ═══════════════════════════════════════
		// AGENDAR AVISOS
		// ═══════════════════════════════════════
		
		// Aviso 10 segundos antes
		addtimer 20000, strnpcinfo(3) + "::OnBuff10Sec";
		
		// Aviso ao expirar
		addtimer 30000, strnpcinfo(3) + "::OnBuffEnd";
		
		end;
	}
	
	close;

OnBuff10Sec:
	announce "⏰ Buff expira em 10 segundos!", bc_self | bc_yellow;
	end;

OnBuffEnd:
	announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_red;
	announce "  ⏰ BUFF EXPIROU!", bc_self | bc_red;
	announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_red;
	end;
}
```

**Recursos:**
- Timer de 30 segundos
- Aviso 10 segundos antes
- Aviso ao expirar
- Buffs visuais

---

### Exemplo 2: Intermediário - Sistema de Cooldown

**Objetivo:** Habilidade com cooldown individual.

```javascript
prontera,155,150,4	script	Skill System	4_M_BARBER	{
	mes "[Sistema de Habilidade]";
	
	// ═══════════════════════════════════════
	// VERIFICAR COOLDOWN
	// ═══════════════════════════════════════
	
	if (@skill_cooldown > gettimetick(2)) {
		.@remaining = @skill_cooldown - gettimetick(2);
		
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
	mes "Cooldown: 30 segundos";
	next;
	
	if (select("Sim:Não") == 1) {
		mes "Habilidade usada!";
		close2;
		
		// ─────────────────────────────────
		// EFEITO DA HABILIDADE
		// ─────────────────────────────────
		
		announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_blue;
		announce "  ⚡ POWER STRIKE!", bc_self | bc_blue;
		announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_blue;
		
		// Buff temporário
		sc_start SC_CONCENTRATION, 10000, 5;
		
		// Efeito visual
		specialeffect2 EF_TEIHIT3;
		
		// ─────────────────────────────────
		// APLICAR COOLDOWN
		// ─────────────────────────────────
		
		@skill_cooldown = gettimetick(2) + 30;
		
		dispbottom "Cooldown: 30 segundos";
		
		// ─────────────────────────────────
		// AVISOS DE COOLDOWN
		// ─────────────────────────────────
		
		// Aviso quando faltar 10 segundos
		addtimer 20000, strnpcinfo(3) + "::OnCooldown10Sec";
		
		// Aviso quando ficar pronto
		addtimer 30000, strnpcinfo(3) + "::OnCooldownReady";
		
		end;
	}
	
	close;

OnCooldown10Sec:
	// Verificar se cooldown ainda está ativo
	if (@skill_cooldown > gettimetick(2)) {
		dispbottom "Habilidade pronta em 10 segundos!";
	}
	end;

OnCooldownReady:
	// Verificar se cooldown expirou
	if (@skill_cooldown <= gettimetick(2)) {
		announce "⚡ Power Strike pronta!", bc_self | bc_green;
		specialeffect2 EF_ENHANCE;
	}
	end;
}
```

**Recursos:**
- Cooldown individual por jogador
- Avisos progressivos
- Verificação de timestamp
- Feedback visual

---

### Exemplo 3: Avançado - Sistema Completo Multi-Timer

**Objetivo:** Gerenciar múltiplos timers simultâneos.

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA AVANÇADO DE TIMERS MÚLTIPLOS
//═══════════════════════════════════════════════════════════

prontera,160,150,4	script	Multi Timer System	4_F_SISTER	{
	mes "[Sistema de Timers]";
	mes "Gerenciar múltiplos timers!";
	next;
	
	// ═══════════════════════════════════════
	// MENU PRINCIPAL
	// ═══════════════════════════════════════
	
	mes "[Menu]";
	next;
	
	switch (select("Buff Timer:Proteção Timer:Auto-Heal Timer:Ver Status:Cancelar Todos:Sair")) {
	case 1:
		// ─────────────────────────────────
		// BUFF TIMER
		// ─────────────────────────────────
		
		if (@buff_active) {
			mes "Você já tem buff ativo!";
			mes " ";
			
			.@remaining = @buff_end_time - gettimetick(2);
			mes "Tempo restante: " + .@remaining + "s";
			close;
		}
		
		mes "Ativar buff por quanto tempo?";
		next;
		
		switch (select("30 segundos:1 minuto:2 minutos:5 minutos")) {
		case 1: .@duration = 30; break;
		case 2: .@duration = 60; break;
		case 3: .@duration = 120; break;
		case 4: .@duration = 300; break;
		}
		
		mes "Buff ativado por " + .@duration + " segundos!";
		close2;
		
		// Marcar buff ativo
		@buff_active = 1;
		@buff_end_time = gettimetick(2) + .@duration;
		
		// Aplicar buffs
		sc_start SC_BLESSING, .@duration * 1000, 10;
		sc_start SC_INCREASEAGI, .@duration * 1000, 10;
		
		// Avisos
		.@warning_time = .@duration - 10;
		if (.@warning_time > 0) {
			addtimer .@warning_time * 1000, strnpcinfo(3) + "::OnBuffWarning";
		}
		
		// Timer de fim
		addtimer .@duration * 1000, strnpcinfo(3) + "::OnBuffEnd";
		
		end;
		
	case 2:
		// ─────────────────────────────────
		// PROTEÇÃO TIMER
		// ─────────────────────────────────
		
		if (@protection_active) {
			mes "Proteção já ativa!";
			mes " ";
			
			.@remaining = @protection_end_time - gettimetick(2);
			mes "Tempo restante: " + .@remaining + "s";
			close;
		}
		
		mes "Ativar proteção?";
		mes " ";
		mes "Duração: 60 segundos";
		mes "Efeito: Imunidade a dano";
		next;
		
		if (select("Sim:Não") == 1) {
			mes "Proteção ativada!";
			close2;
			
			@protection_active = 1;
			@protection_end_time = gettimetick(2) + 60;
			
			// Aplicar efeito
			sc_start SC_KYRIE, 60000, 10;
			
			announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_blue;
			announce "  🛡️ PROTEÇÃO ATIVA!", bc_self | bc_blue;
			announce "  Duração: 60 segundos", bc_self | bc_blue;
			announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_blue;
			
			// Avisos
			addtimer 50000, strnpcinfo(3) + "::OnProtectionWarning";
			addtimer 60000, strnpcinfo(3) + "::OnProtectionEnd";
			
			end;
		}
		break;
		
	case 3:
		// ─────────────────────────────────
		// AUTO-HEAL TIMER
		// ─────────────────────────────────
		
		if (@autoheal_active) {
			mes "Auto-Heal já ativo!";
			mes " ";
			mes "Deseja desativar?";
			next;
			
			if (select("Sim:Não") == 1) {
				// Cancelar timer
				deltimer strnpcinfo(3) + "::OnAutoHeal";
				
				@autoheal_active = 0;
				
				mes "Auto-Heal desativado!";
			}
			close;
		}
		
		mes "Ativar Auto-Heal?";
		mes " ";
		mes "Efeito: Heal a cada 30 segundos";
		mes "HP/SP abaixo de 50% = +30% HP/SP";
		next;
		
		if (select("Sim:Não") == 1) {
			mes "Auto-Heal ativado!";
			close2;
			
			@autoheal_active = 1;
			
			announce "Auto-Heal ativado!", bc_self | bc_green;
			dispbottom "Heal a cada 30 segundos quando HP/SP < 50%";
			
			// Primeiro heal imediato
			donpcevent strnpcinfo(3) + "::OnAutoHeal";
			
			end;
		}
		break;
		
	case 4:
		// ─────────────────────────────────
		// VER STATUS
		// ─────────────────────────────────
		
		mes "[Status de Timers]";
		mes " ";
		
		.@now = gettimetick(2);
		
		// Buff
		if (@buff_active && @buff_end_time > .@now) {
			.@t = @buff_end_time - .@now;
			mes "Buff: ^00FF00Ativo^000000 (" + .@t + "s)";
		} else {
			mes "Buff: ^808080Inativo^000000";
		}
		
		// Proteção
		if (@protection_active && @protection_end_time > .@now) {
			.@t = @protection_end_time - .@now;
			mes "Proteção: ^0000FFAtiva^000000 (" + .@t + "s)";
		} else {
			mes "Proteção: ^808080Inativa^000000";
		}
		
		// Auto-Heal
		if (@autoheal_active) {
			mes "Auto-Heal: ^00FF00Ativo^000000";
		} else {
			mes "Auto-Heal: ^808080Inativo^000000";
		}
		
		close;
		
	case 5:
		// ─────────────────────────────────
		// CANCELAR TODOS
		// ─────────────────────────────────
		
		mes "Cancelar TODOS os timers?";
		next;
		
		if (select("Sim:Não") == 1) {
			// Remover todos os timers
			deltimer strnpcinfo(3) + "::OnBuffWarning";
			deltimer strnpcinfo(3) + "::OnBuffEnd";
			deltimer strnpcinfo(3) + "::OnProtectionWarning";
			deltimer strnpcinfo(3) + "::OnProtectionEnd";
			deltimer strnpcinfo(3) + "::OnAutoHeal";
			
			// Resetar flags
			@buff_active = 0;
			@protection_active = 0;
			@autoheal_active = 0;
			
			mes "Todos os timers cancelados!";
		}
		close;
		
	case 6:
		mes "Até mais!";
		close;
	}
	
	close;

// ═══════════════════════════════════════
// LABELS DE TIMERS
// ═══════════════════════════════════════

OnBuffWarning:
	if (@buff_active) {
		announce "⏰ Buff expira em 10 segundos!", bc_self | bc_yellow;
	}
	end;

OnBuffEnd:
	@buff_active = 0;
	
	announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_red;
	announce "  ⏰ BUFF EXPIROU!", bc_self | bc_red;
	announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_red;
	end;

OnProtectionWarning:
	if (@protection_active) {
		announce "⏰ Proteção expira em 10 segundos!", bc_self | bc_yellow;
	}
	end;

OnProtectionEnd:
	@protection_active = 0;
	
	announce "⏰ Proteção expirou!", bc_self | bc_red;
	end;

OnAutoHeal:
	if (!@autoheal_active) {
		end;
	}
	
	// Verificar HP/SP
	.@hp_percent = Hp * 100 / MaxHp;
	.@sp_percent = Sp * 100 / MaxSp;
	
	if (.@hp_percent < 50 || .@sp_percent < 50) {
		percentheal 30, 30;
		
		announce "Auto-Heal executado! (+30% HP/SP)", bc_self | bc_blue;
		specialeffect2 EF_HEAL;
	}
	
	// Reagendar próximo heal
	addtimer 30000, strnpcinfo(3) + "::OnAutoHeal";
	end;
}

// ═══════════════════════════════════════
// SISTEMA DE PROTEÇÃO AO LOGIN
// ═══════════════════════════════════════

-	script	LoginProtection	-1,{
end;

OnPCLoginEvent:
	sleep2 1000;
	
	// ═══════════════════════════════════════
	// APLICAR PROTEÇÃO
	// ═══════════════════════════════════════
	
	@login_protection = 1;
	@login_protection_end = gettimetick(2) + 30;
	
	announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_blue;
	announce "  🛡️ PROTEÇÃO DE LOGIN!", bc_self | bc_blue;
	announce "  Duração: 30 segundos", bc_self | bc_blue;
	announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_blue;
	
	// Aplicar buff visual
	sc_start SC_KYRIE, 30000, 10;
	
	// ═══════════════════════════════════════
	// TIMERS DE AVISO
	// ═══════════════════════════════════════
	
	addtimer 20000, "LoginProtection::OnProtection10Sec";
	addtimer 30000, "LoginProtection::OnProtectionEnd";
	
	end;

OnProtection10Sec:
	if (@login_protection) {
		announce "⏰ Proteção expira em 10 segundos!", bc_self | bc_yellow;
	}
	end;

OnProtectionEnd:
	@login_protection = 0;
	
	announce "⏰ Proteção de login expirou!", bc_self | bc_red;
	dispbottom "Você agora pode ser atacado normalmente!";
	end;
}
```

---

## 🔍 Análise Linha por Linha (Timer Recursivo)

```javascript
@autoheal_active = 1;
```
**→** Marca auto-heal como ativo

```javascript
donpcevent strnpcinfo(3) + "::OnAutoHeal";
```
**→** Executa primeiro heal imediatamente  
**→** `strnpcinfo(3)` = nome do NPC atual

```javascript
OnAutoHeal:
	if (!@autoheal_active) {
		end;  // Para se foi desativado
	}
```
**→** Verificação de segurança  
**→** Se player desativou, não continua

```javascript
	percentheal 30, 30;
```
**→** Executa o heal

```javascript
	addtimer 30000, strnpcinfo(3) + "::OnAutoHeal";
```
**→** **CRÍTICO:** Reagenda o MESMO label  
**→** Cria recursão = executa a cada 30 segundos  
**→** Loop infinito até `@autoheal_active = 0`

---

## 🎯 Casos de Uso Reais

### Quando Usar addtimer?

✅ **Buffs Temporários**
```javascript
// Com avisos antes de expirar
```

✅ **Cooldowns Individuais**
```javascript
// Cada player tem seu cooldown
```

✅ **Auto-Sistemas**
```javascript
// Auto-heal, auto-buff recursivo
```

✅ **Proteções Temporárias**
```javascript
// Login protection, respawn protection
```

✅ **Penalidades Temporárias**
```javascript
// Debuff de morte, silêncio temporário
```

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Esquecer de Cancelar Timers

```javascript
// ✗ PROBLEMA:
addtimer 60000, "NPC::OnTimer";
// Se player usar novamente, terá 2 timers!
```

```javascript
// ✓ CORRETO:
// Cancelar timer anterior
deltimer "NPC::OnTimer";

// Adicionar novo timer
addtimer 60000, "NPC::OnTimer";
```

---

### Erro 2: Timer Muito Curto

```javascript
// ✗ PROBLEMA:
addtimer 100, "NPC::OnTimer";  // 100ms
// Muito rápido, pode sobrecarregar
```

```javascript
// ✓ MELHOR:
addtimer 1000, "NPC::OnTimer";  // 1 segundo mínimo
```

---

### Erro 3: Não Verificar Variáveis de Controle

```javascript
// ✗ PROBLEMA:
OnAutoHeal:
	percentheal 30, 30;
	addtimer 30000, "NPC::OnAutoHeal";
	// Vai executar SEMPRE!
```

```javascript
// ✓ CORRETO:
OnAutoHeal:
	if (!@autoheal_active) {
		end;  // Para se desativado
	}
	
	percentheal 30, 30;
	addtimer 30000, "NPC::OnAutoHeal";
	end;
```

---

## 🎮 Exercícios Práticos

### Desafio 1: Básico - Sistema de Bônus Temporário

**Objetivo:** Bônus de EXP temporário

**Requisitos:**
- Bônus de +50% EXP por 10 minutos
- Avisos aos 5 minutos, 1 minuto e ao expirar
- Não pode ativar se já tiver bônus

---

### Desafio 2: Intermediário - Sistema de Combo Timer

**Objetivo:** Combo que reseta se parar de atacar

**Requisitos:**
- Cada kill incrementa combo
- Se passar 5 segundos sem kill, reseta
- Usar `deltimer` + `addtimer` para resetar timer
- Bônus de EXP por combo alto

---

### Desafio 3: Avançado - Sistema de Notificações Programadas

**Objetivo:** Agendar notificações futuras

**Requisitos:**
- Player agenda notificação com mensagem e tempo
- Array de notificações pendentes
- Cancelar notificações específicas
- Ver lista de notificações agendadas

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **addtimer** = timer individual do player  
✅ `addtimer tempo_ms, "NPC::Label"`  
✅ `deltimer "NPC::Label"` = cancelar timer  
✅ Timer recursivo = reagendar o mesmo label  
✅ Avisos progressivos antes de expirar  
✅ Cooldowns individuais por jogador  
✅ Auto-sistemas (auto-heal, auto-buff)  
✅ Proteções temporárias  
✅ Gerenciar múltiplos timers simultâneos  

### Checklist de Verificação

- [ ] Sei usar addtimer básico?
- [ ] Entendo como cancelar com deltimer?
- [ ] Posso criar timer recursivo?
- [ ] Sei implementar cooldown?
- [ ] Posso criar avisos progressivos?
- [ ] Entendo quando cancelar timers antigos?

---

## 🔗 Próximos Passos

**Próxima Aula:** [addtimer Avançado - Técnicas Complexas](aula-09-addtimer-avancado.md)

Na próxima aula você aprenderá:
- Timers recursivos complexos
- Sistema de múltiplos timers coordenados
- Combo systems
- Chain timers
- Timers pausáveis

**Prepare-se para:** Dominar técnicas avançadas de timing!

---

**[→ Próxima Aula: addtimer Avançado](aula-09-addtimer-avancado.md)**

[← Aula Anterior: Labels Customizados](aula-07-labels-custom.md) | [Voltar ao Módulo 6](README.md) | [📚 Índice Geral](../README.md)
