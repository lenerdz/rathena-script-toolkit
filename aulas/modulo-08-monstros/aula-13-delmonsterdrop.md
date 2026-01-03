# Aula 13: delmonsterdrop - Gerenciamento de Drop Tables

## 🎯 Objetivo da Aula

Dominar `delmonsterdrop` para gerenciar drop tables dinâmicos, limpar eventos e criar sistemas de rotação de loot.

**Duração estimada:** 1h 30min  
**Nível:** Intermediário-Avançado  
**Pré-requisito:** Aula 12 (addmonsterdrop) completa

---

## 📖 Por Que Isso Importa?

**Limpeza de drops** = **Controle total** da economia!

**Sem gerenciamento:**
- ❌ Drops permanentes indesejados
- ❌ Eventos nunca terminam
- ❌ Economia quebrada
- ❌ **Descontrole!**

**Com gerenciamento:**
- ✅ Eventos temporários
- ✅ Economia balanceada
- ✅ Rotação de drops
- ✅ **Controle profissional!**

### Analogia do Mundo Real

```
SEM LIMPEZA:                COM LIMPEZA:
┌──────────────────┐       ┌───────────────────────┐
│ Promoção BLACK   │       │ Promoção 50% OFF      │
│ FRIDAY nunca     │  VS   │ Válida até domingo    │
│ acaba            │       │ → Segunda: preços     │
│ Preços sempre    │       │    normais            │
│ baixos = prejuízo│       │ → SUSTENTÁVEL!        │
└──────────────────┘       └───────────────────────┘
```

**delmonsterdrop** = Finalizar promoções no tempo certo!

---

## 💡 Comando delmonsterdrop

### Sintaxe

```javascript
// REMOVER DROP ESPECÍFICO
delmonsterdrop <mob_id>, <item_id>;
```

### Parâmetros

```javascript
delmonsterdrop 1002, 512;
               │     │
               │     └─ 2. Item ID a remover
               └─ 1. Mob ID
```

**IMPORTANTE:**
- Remove **apenas** drops adicionados por `addmonsterdrop`
- **NÃO** remove drops do `mob_db.yml`
- Deve ser chamado para cada item individualmente

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Básico - Evento Temporário Simples

**Objetivo:** Drop boost de 2 horas com limpeza automática.

```javascript
//═══════════════════════════════════════════════════════════
// TEMPORARY DROP EVENT - 2 HOURS
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Drop Event Manager	4_M_SAGE_C	{
	if (getgmlevel() < 90) {
		mes "Acesso restrito!";
		close;
	}
	
	mes "[Drop Event Manager]";
	mes "Iniciar evento de 2 horas?";
	next;
	
	if (select("Sim:Não") == 2) {
		mes "Ok!";
		close;
	}
	
	mes "Iniciando evento...";
	close2;
	
	donpcevent "DropEventSystem::OnStart2Hours";
	end;
}

// ═══════════════════════════════════════════════════════════
// DROP EVENT SYSTEM
// ═══════════════════════════════════════════════════════════

-	script	DropEventSystem	-1,{
end;

OnStart2Hours:
	// ═══════════════════════════════════════
	// VERIFICAR SE JÁ ESTÁ ATIVO
	// ═══════════════════════════════════════
	
	if (.event_active) {
		announce "━━ Evento já está ativo! ━━", bc_all | bc_red;
		end;
	}
	
	.event_active = 1;
	
	// ═══════════════════════════════════════
	// ADICIONAR DROPS EXTRAS
	// ═══════════════════════════════════════
	
	addmonsterdrop 1002, 512, 5000;   // Poring → Apple 50%
	addmonsterdrop 1002, 513, 3000;   // Poring → Banana 30%
	
	addmonsterdrop 1113, 909, 5000;   // Drops → Jellopy 50%
	addmonsterdrop 1113, 512, 2000;   // Drops → Apple 20%
	
	addmonsterdrop 1031, 938, 4000;   // Poporing → Sticky Mucus 40%
	
	// ═══════════════════════════════════════
	// ANÚNCIO DE INÍCIO
	// ═══════════════════════════════════════
	
	announce "╔════════════════════════════════╗", bc_all | bc_yellow;
	announce "║  🎁 DROP BOOST EVENT!          ║", bc_all | bc_yellow;
	announce "║  Duração: 2 HORAS              ║", bc_all | bc_yellow;
	announce "║  Boost: 2x - 3x                ║", bc_all | bc_yellow;
	announce "╚════════════════════════════════╝", bc_all | bc_yellow;
	
	debugmes "[DROP EVENT] Iniciado às " + gettime(DT_HOUR) + ":" + gettime(DT_MINUTE);
	
	// ═══════════════════════════════════════
	// AVISOS PERIÓDICOS
	// ═══════════════════════════════════════
	
	sleep 3600000;  // 1 hora
	announce "━━ Drop Event: 1 hora restante! ━━", bc_all | bc_yellow;
	
	sleep 1800000;  // 30 min
	announce "━━ Drop Event: 30 minutos restantes! ━━", bc_all | bc_yellow;
	
	sleep 1500000;  // 25 min
	announce "━━ Drop Event: 5 MINUTOS RESTANTES! ━━", bc_all | bc_red;
	
	sleep 240000;  // 4 min
	announce "━━ Drop Event: 1 MINUTO! ━━", bc_all | bc_red;
	
	sleep 60000;  // 1 min
	
	// ═══════════════════════════════════════
	// REMOVER TODOS OS DROPS
	// ═══════════════════════════════════════
	
	delmonsterdrop 1002, 512;
	delmonsterdrop 1002, 513;
	delmonsterdrop 1113, 909;
	delmonsterdrop 1113, 512;
	delmonsterdrop 1031, 938;
	
	.event_active = 0;
	
	// ═══════════════════════════════════════
	// ANÚNCIO DE ENCERRAMENTO
	// ═══════════════════════════════════════
	
	announce "╔════════════════════════════════╗", bc_all | bc_blue;
	announce "║  Drop Event ENCERRADO!         ║", bc_all | bc_blue;
	announce "║  Obrigado por participar!      ║", bc_all | bc_blue;
	announce "╚════════════════════════════════╝", bc_all | bc_blue;
	
	debugmes "[DROP EVENT] Encerrado às " + gettime(DT_HOUR) + ":" + gettime(DT_MINUTE);
	
	end;
}
```

---

## 🔍 Análise Linha por Linha

```javascript
if (.event_active) {
	announce "━━ Evento já está ativo! ━━", bc_all | bc_red;
	end;
}
```
**→** **BOA PRÁTICA:** Prevenir múltiplos eventos simultâneos  
**→** Flag `.event_active` controla estado  
**→** Evita conflitos e duplicação

```javascript
delmonsterdrop 1002, 512;
delmonsterdrop 1002, 513;
```
**→** **PADRÃO:** Limpar TODOS os drops adicionados  
**→** Um comando por item  
**→** Ordem não importa

```javascript
sleep 3600000;  // 1 hora
announce "━━ Drop Event: 1 hora restante! ━━";
```
**→** **UX:** Avisos periódicos mantém players engajados  
**→** Cria senso de urgência  
**→** Aumenta participação

---

### Exemplo 2: Avançado - Rotação Semanal de Drops

**Objetivo:** Sistema que roda drops diferentes cada dia da semana.

```javascript
//═══════════════════════════════════════════════════════════
// WEEKLY DROP ROTATION SYSTEM
//═══════════════════════════════════════════════════════════

-	script	WeeklyDropRotation	-1,{
end;

OnInit:
	// ═══════════════════════════════════════
	// INICIAR ROTAÇÃO
	// ═══════════════════════════════════════
	
	.current_day = -1;
	
	donpcevent "WeeklyDropRotation::OnCheckDay";
	
	// Timer a cada hora para verificar mudança de dia
	initnpctimer;
	end;

OnTimer3600000:  // A cada 1 hora
	donpcevent "WeeklyDropRotation::OnCheckDay";
	initnpctimer;
	end;

OnCheckDay:
	.@today = gettime(DT_DAYOFWEEK);
	
	// Se mudou de dia
	if (.@today != .current_day) {
		// Limpar drops do dia anterior
		if (.current_day >= 0) {
			donpcevent "WeeklyDropRotation::OnClearDrops";
		}
		
		// Aplicar drops do novo dia
		.current_day = .@today;
		donpcevent "WeeklyDropRotation::OnApplyDailyDrops";
	}
	
	end;

OnClearDrops:
	// ═══════════════════════════════════════
	// LIMPAR TODOS OS DROPS DA ROTAÇÃO
	// ═══════════════════════════════════════
	
	debugmes "[ROTATION] Limpando drops...";
	
	// Domingo
	delmonsterdrop 1002, 607;  // Yggdrasil Berry
	
	// Segunda
	delmonsterdrop 1113, 512;  // Apple
	delmonsterdrop 1113, 513;  // Banana
	
	// Terça
	delmonsterdrop 1031, 608;  // Yggdrasil Seed
	
	// Quarta
	delmonsterdrop 1002, 909;  // Jellopy
	delmonsterdrop 1113, 909;
	
	// Quinta
	delmonsterdrop 1031, 938;  // Sticky Mucus
	
	// Sexta
	delmonsterdrop 1002, 512;
	delmonsterdrop 1002, 513;
	delmonsterdrop 1031, 512;
	
	// Sábado
	delmonsterdrop 1002, 607;
	delmonsterdrop 1113, 607;
	delmonsterdrop 1031, 607;
	
	end;

OnApplyDailyDrops:
	// ═══════════════════════════════════════
	// APLICAR DROPS DO DIA
	// ═══════════════════════════════════════
	
	.@day = .current_day;
	
	switch (.@day) {
		case 0:  // Domingo - RARE DAY
			addmonsterdrop 1002, 607, 100;  // 1% Yggdrasil Berry
			.@day_name$ = "Domingo - RARE DAY";
			break;
		
		case 1:  // Segunda - HEALING DAY
			addmonsterdrop 1113, 512, 3000;  // 30% Apple
			addmonsterdrop 1113, 513, 2000;  // 20% Banana
			.@day_name$ = "Segunda - HEALING DAY";
			break;
		
		case 2:  // Terça - SEED DAY
			addmonsterdrop 1031, 608, 500;  // 5% Yggdrasil Seed
			.@day_name$ = "Terça - SEED DAY";
			break;
		
		case 3:  // Quarta - MATERIAL DAY
			addmonsterdrop 1002, 909, 8000;  // 80% Jellopy
			addmonsterdrop 1113, 909, 8000;
			.@day_name$ = "Quarta - MATERIAL DAY";
			break;
		
		case 4:  // Quinta - STICKY DAY
			addmonsterdrop 1031, 938, 7000;  // 70% Sticky Mucus
			.@day_name$ = "Quinta - STICKY DAY";
			break;
		
		case 5:  // Sexta - BOOST DAY
			addmonsterdrop 1002, 512, 5000;
			addmonsterdrop 1002, 513, 5000;
			addmonsterdrop 1031, 512, 5000;
			.@day_name$ = "Sexta - BOOST DAY";
			break;
		
		case 6:  // Sábado - EPIC DAY
			addmonsterdrop 1002, 607, 200;  // 2% Berry
			addmonsterdrop 1113, 607, 200;
			addmonsterdrop 1031, 607, 200;
			.@day_name$ = "Sábado - EPIC DAY";
			break;
	}
	
	// ═══════════════════════════════════════
	// ANÚNCIO
	// ═══════════════════════════════════════
	
	announce "╔════════════════════════════════╗", bc_all | bc_blue;
	announce "║  📅 ROTAÇÃO DIÁRIA!            ║", bc_all | bc_blue;
	announce "║  " + .@day_name$, bc_all | bc_blue;
	announce "╚════════════════════════════════╝", bc_all | bc_blue;
	
	debugmes "[ROTATION] Aplicado: " + .@day_name$;
	
	end;
}
```

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Esquecer de Limpar

```javascript
// ✗ PROBLEMA:
addmonsterdrop 1002, 512, 5000;
// Nunca chama delmonsterdrop = permanente!
```

```javascript
// ✓ CORRETO:
addmonsterdrop 1002, 512, 5000;
sleep 3600000;
delmonsterdrop 1002, 512;  // SEMPRE limpar!
```

---

### Erro 2: Tentar Remover Drop do mob_db

```javascript
// ✗ PROBLEMA:
delmonsterdrop 1002, 909;
// Se Jellopy está no mob_db.yml, não remove!
```

```javascript
// ✓ CORRETO:
// delmonsterdrop só remove drops adicionados por script
// Drops nativos do mob_db permanecem sempre
```

---

### Erro 3: Não Verificar Se Está Ativo

```javascript
// ✗ PROBLEMA:
OnStart:
	addmonsterdrop 1002, 512, 5000;
	// Pode ser chamado múltiplas vezes!
```

```javascript
// ✓ CORRETO:
OnStart:
	if (.event_active) end;  // Prevenir duplicação
	.event_active = 1;
	addmonsterdrop 1002, 512, 5000;
```

---

## 🎮 Exercícios Práticos

### Desafio 1: Evento de 30 Minutos

**Objetivo:** Drop boost rápido

**Requisitos:**
- 3 mobs diferentes
- 3x drop rate
- Avisos: 15min, 5min, 1min
- Auto-cleanup

---

### Desafio 2: Rotação de Fim de Semana

**Objetivo:** Drops especiais sábado e domingo

**Requisitos:**
- Detectar fim de semana
- Drops épicos
- Auto-ativar/desativar
- Anúncios apropriados

---

### Desafio 3: Sistema de Fases

**Objetivo:** Evento que evolui em 3 fases

**Requisitos:**
- Fase 1 (1h): 1.5x drops
- Fase 2 (1h): 2x drops
- Fase 3 (1h): 3x drops
- Limpar entre fases
- Dashboard de progresso

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **delmonsterdrop** - remover drops  
✅ **Limpeza** de eventos temporários  
✅ **Rotação** de drops por dia  
✅ **Flags** para prevenir duplicação  
✅ **Avisos periódicos** para UX  
✅ **Switch/case** para rotações  

### Checklist de Verificação

- [ ] Sempre limpo drops depois?
- [ ] Uso flags para prevenir duplicação?
- [ ] Avisos periódicos implementados?
- [ ] Entendo que não remove mob_db?

---

## 🔗 Próximos Passos

**Próxima Aula:** [mob_idleevent - Eventos de Idle](aula-14-mob-idleevent.md)

Na próxima aula você aprenderá:
- Detectar mobs parados
- Comportamentos de idle
- Patrulha automática
- Boss mechanics avançados

**Prepare-se para:** Mobs inteligentes!

---

**[→ Próxima Aula: mob_idleevent](aula-14-mob-idleevent.md)**

[← Aula Anterior: addmonsterdrop](aula-12-addmonsterdrop.md) | [Voltar ao Módulo 8](README.md) | [📚 Índice Geral](../README.md)
