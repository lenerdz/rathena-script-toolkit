# Aula 10: Boss Spawn Dinâmico e Mecânicas

## 🎯 Objetivo da Aula

Criar bosses com spawn dinâmico, fases múltiplas, minions, mecânicas especiais e patterns de ataque.

**Duração estimada:** 2 horas  
**Nível:** Avançado

---

## 📖 O Que É Boss Spawn Dinâmico?

**Boss Dinâmico** = Boss que não apenas spawna, mas TEM COMPORTAMENTO.

### Boss Estático (Simples):

```
Spawnar boss
    ↓
Jogador mata
    ↓
Fim
```

### Boss Dinâmico (Avançado):

```
Spawnar boss
    ↓
Fase 1: HP 100-75%
  - Ataque normal
  - Alguns minions
    ↓
Fase 2: HP 75-50%
  - Ataque médio
  - Mais minions
  - Habilidade especial 1
    ↓
Fase 3: HP 50-25%
  - Ataque forte
  - Muitos minions
  - Habilidade especial 2
    ↓
Fase 4: HP 25-0%
  - RAGE MODE
  - Toneladas de minions
  - Todas as habilidades
    ↓
Boss morto → Recompensas
```

---

## 💡 Elementos de um Boss Dinâmico

### 1. **Fases (HP-Based)**

Boss muda comportamento baseado no HP atual.

### 2. **Minions**

Boss invoca ajudantes periodicamente.

### 3. **Skills Especiais**

Boss usa habilidades em momentos específicos.

### 4. **Invulnerabilidade Temporária**

Boss fica invencível durante certas mecânicas.

### 5. **Áreas de Perigo**

Boss cria zonas que machucam jogadores.

### 6. **Enrage Timer**

Se demorar muito, boss fica extremamente forte.

---

## 🎨 Boss Básico com Fases

```javascript
//═══════════════════════════════════════════════════════════
// BOSS COM FASES BÁSICAS
//═══════════════════════════════════════════════════════════

1@tower,1,1,0	script	BossController#basic	FAKE_NPC,{
end;

OnSpawnBoss:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "=== O BOSS APARECEU! ===", bc_map | bc_red;
	
	// Spawnar boss
	.@boss_gid = monster(.@map$, 100, 100, "Demon Lord", 1046, 1,
	                     instance_npcname("BossController#basic") + "::OnBossDead");
	
	// Salvar GID (Game ID) do boss
	setinstancevar("boss_gid", .@boss_gid);
	setinstancevar("boss_phase", 1);
	
	// Iniciar monitoramento de HP
	initnpctimer;
	
	end;

// ────────────────────────────────────
// MONITORAR HP DO BOSS
// ────────────────────────────────────

OnTimer2000:  // A cada 2 segundos
	.@boss_gid = getinstancevar("boss_gid");
	
	// Verificar se boss ainda existe
	if (.@boss_gid == 0 || !unitexists(.@boss_gid)) {
		stopnpctimer;
		end;
	}
	
	// Pegar HP atual
	.@max_hp = getunitdata(.@boss_gid, UMOB_MAXHP);
	.@cur_hp = getunitdata(.@boss_gid, UMOB_HP);
	.@hp_percent = (.@cur_hp * 100) / .@max_hp;
	
	.@phase = getinstancevar("boss_phase");
	.@map$ = instance_mapname("1@tower");
	
	// Verificar mudança de fase
	if (.@hp_percent <= 75 && .@phase == 1) {
		// Entrar Fase 2
		setinstancevar("boss_phase", 2);
		donpcevent instance_npcname("BossController#basic") + "::OnPhase2";
	}
	else if (.@hp_percent <= 50 && .@phase == 2) {
		// Entrar Fase 3
		setinstancevar("boss_phase", 3);
		donpcevent instance_npcname("BossController#basic") + "::OnPhase3";
	}
	else if (.@hp_percent <= 25 && .@phase == 3) {
		// Entrar Fase 4 (Rage)
		setinstancevar("boss_phase", 4);
		donpcevent instance_npcname("BossController#basic") + "::OnPhase4";
	}
	
	// Continuar monitorando
	initnpctimer;
	end;

// ────────────────────────────────────
// FASE 2 (75% HP)
// ────────────────────────────────────

OnPhase2:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "Boss: \"Vocês vão pagar por isso!\"", bc_map | bc_red;
	sleep 2000;
	mapannounce .@map$, "=== FASE 2: MINIONS APARECEM ===", bc_map | bc_yellow;
	
	// Spawnar minions
	monster .@map$, 0, 0, "Minion", 1002, 10;
	
	// Boss fica mais rápido
	.@boss_gid = getinstancevar("boss_gid");
	setunitdata .@boss_gid, UMOB_SPEED, 150;  // Mais rápido
	
	end;

// ────────────────────────────────────
// FASE 3 (50% HP)
// ────────────────────────────────────

OnPhase3:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "Boss: \"ISSO É PODER VERDADEIRO!\"", bc_map | bc_red;
	sleep 2000;
	mapannounce .@map$, "=== FASE 3: HABILIDADE ESPECIAL ===", bc_map | bc_yellow;
	
	// Spawnar mais minions
	monster .@map$, 0, 0, "Elite Minion", 1113, 15;
	
	// Boss usa skill (simulação)
	.@boss_gid = getinstancevar("boss_gid");
	unittalk .@boss_gid, "METEORO DESTRUIDOR!";
	
	// Dar dano em área (simulação)
	sleep 2000;
	mapannounce .@map$, "Meteoro caiu! Tome cuidado!", bc_map | bc_red;
	
	// Boss fica ainda mais rápido
	setunitdata .@boss_gid, UMOB_SPEED, 120;
	
	end;

// ────────────────────────────────────
// FASE 4 (25% HP - RAGE)
// ────────────────────────────────────

OnPhase4:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "════════════════════════", bc_map | bc_red;
	mapannounce .@map$, "   BOSS ENTROU EM RAGE!  ", bc_map | bc_red;
	mapannounce .@map$, "════════════════════════", bc_map | bc_red;
	
	sleep 2000;
	
	.@boss_gid = getinstancevar("boss_gid");
	unittalk .@boss_gid, "AAARRRGHHH! VOU DESTRUIR TODOS!";
	
	// Spawnar horda de minions
	monster .@map$, 0, 0, "Rage Minion", 1031, 25;
	
	// Boss muito rápido e forte
	setunitdata .@boss_gid, UMOB_SPEED, 100;
	setunitdata .@boss_gid, UMOB_ATK1, getunitdata(.@boss_gid, UMOB_ATK1) * 2;
	
	// Efeitos visuais (se disponível)
	// unitemote .@boss_gid, e_omg;
	
	end;

// ────────────────────────────────────
// BOSS MORREU
// ────────────────────────────────────

OnBossDead:
	stopnpctimer;
	
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "════════════════════════", bc_map | bc_blue;
	mapannounce .@map$, "   BOSS DERROTADO!      ", bc_map | bc_blue;
	mapannounce .@map$, "════════════════════════", bc_map | bc_blue;
	
	// Limpar minions restantes
	killmonster .@map$, "All";
	
	// Dar recompensas
	getexp 500000, 250000;
	getitem 512, 100;
	
	// Fechar dungeon
	sleep 30000;
	mapwarp .@map$, "SavePoint", 0, 0;
	sleep 2000;
	instance_destroy(instance_id());
	
	end;
}
```

---

## 🔥 Boss Avançado com Mecânicas Complexas

```javascript
//═══════════════════════════════════════════════════════════
// BOSS AVANÇADO
// - Múltiplas fases
// - Invocação periódica de minions
// - Skills especiais
// - Invulnerabilidade temporária
// - Enrage timer
//═══════════════════════════════════════════════════════════

1@tower,1,1,0	script	AdvBossController	FAKE_NPC,{
end;

OnSpawnBoss:
	.@map$ = instance_mapname("1@tower");
	
	// Intro dramática
	mapannounce .@map$, "...", bc_map;
	sleep 3000;
	mapannounce .@map$, "Vocês ouvem um rugido distante...", bc_map | bc_yellow;
	sleep 3000;
	mapannounce .@map$, "O chão começa a tremer...", bc_map | bc_yellow;
	sleep 3000;
	mapannounce .@map$, "════════════════════════", bc_map | bc_red;
	mapannounce .@map$, "   BOSS SUPREMO APARECE! ", bc_map | bc_red;
	mapannounce .@map$, "════════════════════════", bc_map | bc_red;
	
	// Spawnar boss
	.@boss_gid = monster(.@map$, 100, 100, "Supreme Demon King", 1039, 1,
	                     instance_npcname("AdvBossController") + "::OnBossDead");
	
	// Salvar dados
	setinstancevar("boss_gid", .@boss_gid);
	setinstancevar("boss_phase", 1);
	setinstancevar("boss_start_time", gettimetick(2));
	setinstancevar("minion_spawn_count", 0);
	
	// Mensagem do boss
	sleep 2000;
	unittalk .@boss_gid, "Vocês ousam me desafiar?!";
	
	// Iniciar sistemas
	initnpctimer;  // Monitoramento HP
	donpcevent instance_npcname("AdvBossController") + "::OnMinionTimer";
	donpcevent instance_npcname("AdvBossController") + "::OnEnrageTimer";
	
	end;

// ────────────────────────────────────
// MONITORAR HP
// ────────────────────────────────────

OnTimer2000:
	.@boss_gid = getinstancevar("boss_gid");
	
	if (!unitexists(.@boss_gid)) {
		stopnpctimer;
		end;
	}
	
	.@max_hp = getunitdata(.@boss_gid, UMOB_MAXHP);
	.@cur_hp = getunitdata(.@boss_gid, UMOB_HP);
	.@hp_pct = (.@cur_hp * 100) / .@max_hp;
	
	.@phase = getinstancevar("boss_phase");
	
	// Mudanças de fase
	if (.@hp_pct <= 80 && .@phase == 1) {
		setinstancevar("boss_phase", 2);
		donpcevent instance_npcname("AdvBossController") + "::OnPhase2";
	}
	else if (.@hp_pct <= 60 && .@phase == 2) {
		setinstancevar("boss_phase", 3);
		donpcevent instance_npcname("AdvBossController") + "::OnPhase3";
	}
	else if (.@hp_pct <= 40 && .@phase == 3) {
		setinstancevar("boss_phase", 4);
		donpcevent instance_npcname("AdvBossController") + "::OnPhase4";
	}
	else if (.@hp_pct <= 20 && .@phase == 4) {
		setinstancevar("boss_phase", 5);
		donpcevent instance_npcname("AdvBossController") + "::OnPhase5";
	}
	
	initnpctimer;
	end;

// ────────────────────────────────────
// TIMER DE MINIONS (A cada 30s)
// ────────────────────────────────────

OnMinionTimer:
	.@boss_gid = getinstancevar("boss_gid");
	
	if (!unitexists(.@boss_gid)) end;
	
	.@map$ = instance_mapname("1@tower");
	.@phase = getinstancevar("boss_phase");
	.@count = getinstancevar("minion_spawn_count") + 1;
	setinstancevar("minion_spawn_count", .@count);
	
	// Quantidade de minions baseada na fase
	.@minion_amt = 3 * .@phase;
	
	unittalk .@boss_gid, "Minions, venham em minha ajuda!";
	mapannounce .@map$, "Boss invocou " + .@minion_amt + " minions!", bc_map | bc_yellow;
	
	// Spawnar minions ao redor do boss
	.@boss_x = getunitdata(.@boss_gid, UMOB_X);
	.@boss_y = getunitdata(.@boss_gid, UMOB_Y);
	
	for (.@i = 0; .@i < .@minion_amt; .@i++) {
		.@spawn_x = .@boss_x + rand(-5, 5);
		.@spawn_y = .@boss_y + rand(-5, 5);
		
		monster .@map$, .@spawn_x, .@spawn_y, "Demon Minion", 1002, 1;
	}
	
	// Próxima invocação em 30s
	sleep 30000;
	donpcevent instance_npcname("AdvBossController") + "::OnMinionTimer";
	
	end;

// ────────────────────────────────────
// ENRAGE TIMER (10 minutos)
// ────────────────────────────────────

OnEnrageTimer:
	.@boss_gid = getinstancevar("boss_gid");
	
	if (!unitexists(.@boss_gid)) end;
	
	.@start = getinstancevar("boss_start_time");
	.@elapsed = gettimetick(2) - .@start;
	
	// 10 minutos = 600 segundos
	if (.@elapsed >= 600) {
		// ENRAGE!
		.@map$ = instance_mapname("1@tower");
		
		mapannounce .@map$, "════════════════════════", bc_map | bc_red;
		mapannounce .@map$, "   BOSS ENRAGED!!!      ", bc_map | bc_red;
		mapannounce .@map$, "════════════════════════", bc_map | bc_red;
		
		unittalk .@boss_gid, "CHEGA! HORA DE ACABAR COM ISSO!";
		
		// Boss fica extremamente forte
		setunitdata .@boss_gid, UMOB_ATK1, 9999;
		setunitdata .@boss_gid, UMOB_SPEED, 50;
		
		// Spawnar horda de minions
		monster .@map$, 0, 0, "Enraged Minion", 1031, 50;
		
		end;
	}
	
	// Avisos de tempo
	.@remaining = 600 - .@elapsed;
	
	if (.@remaining == 300) {  // 5 min restantes
		mapannounce .@map$, "5 minutos até Enrage!", bc_map | bc_yellow;
	}
	else if (.@remaining == 60) {  // 1 min restante
		mapannounce .@map$, "1 MINUTO ATÉ ENRAGE!", bc_map | bc_red;
	}
	
	// Verificar novamente em 30s
	sleep 30000;
	donpcevent instance_npcname("AdvBossController") + "::OnEnrageTimer";
	
	end;

// ────────────────────────────────────
// FASE 2 (80% HP)
// ────────────────────────────────────

OnPhase2:
	.@map$ = instance_mapname("1@tower");
	.@boss_gid = getinstancevar("boss_gid");
	
	mapannounce .@map$, "=== FASE 2 ===", bc_map | bc_yellow;
	unittalk .@boss_gid, "Hmph! Vocês são mais fortes do que pensava!";
	
	// Boss ganha velocidade
	setunitdata .@boss_gid, UMOB_SPEED, 150;
	
	// Spawnar minions extras
	monster .@map$, 0, 0, "Phase 2 Minion", 1113, 10;
	
	end;

// ────────────────────────────────────
// FASE 3 (60% HP) - INVULNERABILIDADE
// ────────────────────────────────────

OnPhase3:
	.@map$ = instance_mapname("1@tower");
	.@boss_gid = getinstancevar("boss_gid");
	
	mapannounce .@map$, "=== FASE 3 ===", bc_map | bc_cyan;
	unittalk .@boss_gid, "Hora de mostrar meu VERDADEIRO poder!";
	
	// Boss fica INVULNERÁVEL temporariamente
	setunitdata .@boss_gid, UMOB_MODE, MD_PLANT;  // Não pode ser atacado
	
	mapannounce .@map$, "Boss ficou INVULNERÁVEL!", bc_map | bc_red;
	mapannounce .@map$, "Derrote os minions para quebrar a barreira!", bc_map | bc_yellow;
	
	// Spawnar minions especiais (guardiões da barreira)
	.@map$ = instance_mapname("1@tower");
	
	monster .@map$, 90, 90, "Barrier Guardian", 1046, 1,
	        instance_npcname("AdvBossController") + "::OnGuardian1";
	monster .@map$, 110, 90, "Barrier Guardian", 1046, 1,
	        instance_npcname("AdvBossController") + "::OnGuardian2";
	monster .@map$, 90, 110, "Barrier Guardian", 1046, 1,
	        instance_npcname("AdvBossController") + "::OnGuardian3";
	monster .@map$, 110, 110, "Barrier Guardian", 1046, 1,
	        instance_npcname("AdvBossController") + "::OnGuardian4";
	
	setinstancevar("guardians_killed", 0);
	
	end;

OnGuardian1:
OnGuardian2:
OnGuardian3:
OnGuardian4:
	// Guardião morreu
	.@killed = getinstancevar("guardians_killed") + 1;
	setinstancevar("guardians_killed", .@killed);
	
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "Guardião derrotado! (" + .@killed + "/4)", bc_map | bc_green;
	
	// Todos os guardiões mortos?
	if (.@killed >= 4) {
		sleep 2000;
		mapannounce .@map$, "Todos os guardiões derrotados!", bc_map | bc_green;
		mapannounce .@map$, "Barreira DESTRUÍDA!", bc_map | bc_blue;
		
		// Boss volta a ser vulnerável
		.@boss_gid = getinstancevar("boss_gid");
		setunitdata .@boss_gid, UMOB_MODE, MD_AGGRESSIVE;
		
		unittalk .@boss_gid, "NÃO! Minha barreira!";
	}
	
	end;

// ────────────────────────────────────
// FASE 4 (40% HP)
// ────────────────────────────────────

OnPhase4:
	.@map$ = instance_mapname("1@tower");
	.@boss_gid = getinstancevar("boss_gid");
	
	mapannounce .@map$, "=== FASE 4 ===", bc_map | bc_red;
	unittalk .@boss_gid, "Vocês vão se arrepender disso!";
	
	// Boss muito mais rápido e forte
	setunitdata .@boss_gid, UMOB_SPEED, 100;
	setunitdata .@boss_gid, UMOB_ATK1, getunitdata(.@boss_gid, UMOB_ATK1) * 15 / 10;
	
	// Spawnar minions elite
	monster .@map$, 0, 0, "Elite Demon", 1159, 15;
	
	end;

// ────────────────────────────────────
// FASE 5 (20% HP) - ÚLTIMA FASE
// ────────────────────────────────────

OnPhase5:
	.@map$ = instance_mapname("1@tower");
	.@boss_gid = getinstancevar("boss_gid");
	
	mapannounce .@map$, "════════════════════════", bc_map | bc_red;
	mapannounce .@map$, "   FASE FINAL!!!        ", bc_map | bc_red;
	mapannounce .@map$, "════════════════════════", bc_map | bc_red;
	
	unittalk .@boss_gid, "SE EU VOU CAIR... LEVO VOCÊS COMIGO!";
	
	// Boss ULTRA forte
	setunitdata .@boss_gid, UMOB_SPEED, 50;
	setunitdata .@boss_gid, UMOB_ATK1, getunitdata(.@boss_gid, UMOB_ATK1) * 2;
	
	// Spawnar toneladas de minions
	monster .@map$, 0, 0, "Desperate Minion", 1031, 30;
	
	end;

// ────────────────────────────────────
// BOSS DERROTADO
// ────────────────────────────────────

OnBossDead:
	stopnpctimer;
	
	.@map$ = instance_mapname("1@tower");
	
	// Limpar todos os minions
	killmonster .@map$, "All";
	
	mapannounce .@map$, "════════════════════════", bc_map | bc_blue;
	mapannounce .@map$, "  BOSS SUPREMO DERROTADO!", bc_map | bc_blue;
	mapannounce .@map$, "════════════════════════", bc_map | bc_blue;
	
	// Calcular tempo
	.@time_taken = gettimetick(2) - getinstancevar("boss_start_time");
	.@mins = .@time_taken / 60;
	.@secs = .@time_taken % 60;
	
	sleep 2000;
	mapannounce .@map$, "Tempo de luta: " + .@mins + "m " + .@secs + "s", bc_map | bc_cyan;
	
	// Recompensa baseada em tempo
	.@base_exp = 1000000;
	
	if (.@time_taken < 300) {  // Menos de 5 min
		.@base_exp = .@base_exp * 2;
		mapannounce .@map$, "SPEED KILL! Recompensa x2!", bc_map | bc_green;
	}
	else if (.@time_taken < 600) {  // Menos de 10 min (antes do enrage)
		.@base_exp = .@base_exp * 15 / 10;
		mapannounce .@map$, "Matou antes do Enrage! Recompensa x1.5!", bc_map | bc_green;
	}
	
	getexp .@base_exp, .@base_exp / 2;
	getitem 512, 500;
	getitem 607, 100;
	
	// Fechar
	sleep 30000;
	mapwarp .@map$, "SavePoint", 0, 0;
	sleep 2000;
	instance_destroy(instance_id());
	
	end;
}
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ Boss com múltiplas fases (HP-based)  
✅ Monitoramento de HP em tempo real  
✅ Invocação periódica de minions  
✅ Sistema de invulnerabilidade  
✅ Guardiões de barreira  
✅ Enrage timer (tempo limite)  
✅ Escalação de dificuldade por fase  
✅ Recompensas baseadas em performance  

---

## 🔜 Próxima Aula

Na próxima aula: **Recompensas Progressivas** - sistemas de loot inteligentes!

---

**[→ Próxima Aula: Recompensas Progressivas](aula-11-recompensas.md)**

[← Aula Anterior](aula-09-sistema-waves.md) | [Voltar ao Módulo](README.md)

