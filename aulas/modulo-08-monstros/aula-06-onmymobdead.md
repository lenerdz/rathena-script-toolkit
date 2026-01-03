# Aula 06: OnMyMobDead - Event Labels e Tracking

## 🎯 Objetivo da Aula

Dominar event labels em monstros para criar sistemas de tracking, rewards customizados e boss mechanics básicos.

**Duração estimada:** 1h 30min  
**Nível:** Intermediário-Avançado  
**Pré-requisito:** Aulas 01-05 completas

---

## 📖 Por Que Isso Importa?

**Event labels** = **Controle total** sobre morte de mobs!

**Sem event labels:**
- ❌ Sem tracking personalizado
- ❌ Rewards apenas do mob_db
- ❌ Sem lógica customizada
- ❌ **Limitado demais!**

**Com event labels:**
- ✅ Tracking individual
- ✅ Rewards customizados
- ✅ Contadores e quests
- ✅ Boss mechanics
- ✅ **Controle total!**

### Analogia do Mundo Real

```
SEM EVENT LABEL:            COM EVENT LABEL:
┌──────────────────┐       ┌───────────────────────┐
│ Mob morre        │       │ Mob morre             │
│ ↓                │  VS   │ ↓                     │
│ Drop padrão      │       │ Dispara evento        │
│ ...e só          │       │ → Script executa      │
│                  │       │ → Rewards custom      │
│                  │       │ → Update counters     │
│                  │       │ → Quests avançam      │
└──────────────────┘       └───────────────────────┘
```

**Event label** = Callback quando mob morre!

---

## 💡 Como Funcionam Event Labels?

### Sintaxe

```javascript
monster "mapa", x, y, "nome", mob_id, qty, "NPC::Label";
                                            └─ Event label
```

### Fluxo de Execução

```
CICLO COM EVENT LABEL:
══════════════════════

1. monster(..., "MyScript::OnMobDead");
   ↓
2. Mob spawna e fica ativo
   ↓
3. Player mata o mob
   ↓
4. DROP PADRÃO acontece (mob_db)
   ↓
5. Label é executado:
   MyScript::OnMobDead
   ↓
6. Script customizado roda
   • killerrid = quem matou
   • killedrid = ID do mob
   ↓
7. Rewards extras, counters, etc.
```

---

## 📝 Variáveis Especiais

### Disponíveis no Label

```javascript
OnMobDead:
	// ═══════════════════════════════════════
	// VARIÁVEIS AUTOMÁTICAS
	// ═══════════════════════════════════════
	
	// killerrid = RID do player que matou
	.@killer_name$ = rid2name(killerrid);
	
	// killedrid = ID do monstro que morreu
	.@mob_name$ = getmonsterinfo(killedrid, MOB_NAME);
	
	// Verificar se foi realmente um player
	if (killerrid == 0) end;  // Mob matou outro mob
```

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Básico - Tracking Simples

**Objetivo:** Contar kills de mobs específicos.

```javascript
//═══════════════════════════════════════════════════════════
// KILL TRACKER BÁSICO
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Kill Tracker	4_M_BARBER	{
	mes "[Kill Tracker]";
	mes "Spawnar mobs para tracking?";
	next;
	
	if (select("Sim:Não") == 2) {
		mes "Ok!";
		close;
	}
	
	// ═══════════════════════════════════════
	// SPAWNAR COM EVENT LABEL
	// ═══════════════════════════════════════
	
	monster "prontera", 0, 0, "Tracked Mob", 1002, 20, "KillTracker::OnMobKilled";
	
	mes "^00FF00" + 20 + " mobs spawnados!^000000";
	mes " ";
	mes "Cada morte será tracked!";
	
	announce "━━ 20 Tracked Mobs spawnados! ━━", bc_map | bc_blue;
	
	close;
}

// ═══════════════════════════════════════════════════════════
// TRACKING SCRIPT
// ═══════════════════════════════════════════════════════════

-	script	KillTracker	-1,{
end;

OnInit:
	// Inicializar contador
	.total_kills = 0;
	end;

OnMobKilled:
	// ═══════════════════════════════════════
	// INCREMENTAR CONTADOR
	// ═══════════════════════════════════════
	
	.total_kills++;
	
	// ═══════════════════════════════════════
	// PEGAR INFO DO KILLER
	// ═══════════════════════════════════════
	
	.@killer_name$ = rid2name(killerrid);
	
	// ═══════════════════════════════════════
	// FEEDBACK
	// ═══════════════════════════════════════
	
	announce "━━ " + .@killer_name$ + " matou um Tracked Mob! (Total: " + .total_kills + ") ━━", bc_map | bc_blue;
	
	// ═══════════════════════════════════════
	// REWARD CUSTOMIZADO
	// ═══════════════════════════════════════
	
	if (attachrid(killerrid)) {
		// Dar reward extra ao killer
		getitem 512, 1;  // 1 Red Potion
		
		dispbottom "Você ganhou 1 Red Potion extra!";
		
		detachrid();
	}
	
	end;
}
```

---

## 🔍 Análise Linha por Linha

```javascript
monster "prontera", 0, 0, "Tracked Mob", 1002, 20, "KillTracker::OnMobKilled";
```
**→** **EVENT LABEL:** "KillTracker::OnMobKilled"  
**→** Quando qualquer um dos 20 mobs morrer  
**→** OnMobKilled será executado

```javascript
.@killer_name$ = rid2name(killerrid);
```
**→** **killerrid** = variável automática  
**→** RID do player que matou  
**→** rid2name() converte para nome

```javascript
if (attachrid(killerrid)) {
	getitem 512, 1;
	detachrid();
}
```
**→** **PADRÃO IMPORTANTE:** attachrid para dar rewards  
**→** Executa comando como se fosse o player  
**→** **SEMPRE** detachrid() depois!

---

### Exemplo 2: Avançado - Boss System com Rewards

**Objetivo:** Boss que dropa rewards especiais e anuncia killer.

```javascript
//═══════════════════════════════════════════════════════════
// BOSS SYSTEM COMPLETO
//═══════════════════════════════════════════════════════════

-	script	BossSystem	-1,{
end;

OnInit:
	// ═══════════════════════════════════════
	// CONFIG
	// ═══════════════════════════════════════
	
	.boss_alive = 0;
	.respawn_time = 7200;  // 2 horas em segundos
	
	// Spawn inicial
	donpcevent "BossSystem::OnSpawnBoss";
	end;

OnSpawnBoss:
	// ═══════════════════════════════════════
	// VERIFICAR SE JÁ EXISTE
	// ═══════════════════════════════════════
	
	if (.boss_alive) {
		announce "Boss já está vivo!", bc_all;
		end;
	}
	
	// ═══════════════════════════════════════
	// SPAWNAR BOSS
	// ═══════════════════════════════════════
	
	monster "prontera", 150, 150, "[BOSS] Dark Poring", 1113, 1, "BossSystem::OnBossDead";
	
	.boss_alive = 1;
	.boss_spawn_time = gettimetick(2);
	
	// ═══════════════════════════════════════
	// ANÚNCIO ÉPICO
	// ═══════════════════════════════════════
	
	announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_red;
	announce "★ BOSS SPAWN! ★", bc_all | bc_red;
	announce "[BOSS] Dark Poring", bc_all | bc_red;
	announce "Localização: Prontera", bc_all | bc_red;
	announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_red;
	
	end;

OnBossDead:
	// ═══════════════════════════════════════
	// BOSS FOI MORTO!
	// ═══════════════════════════════════════
	
	.boss_alive = 0;
	
	// ═══════════════════════════════════════
	// INFO DO KILLER
	// ═══════════════════════════════════════
	
	.@killer_name$ = rid2name(killerrid);
	.@kill_time = gettimetick(2) - .boss_spawn_time;
	.@minutes = .@kill_time / 60;
	.@seconds = .@kill_time % 60;
	
	// ═══════════════════════════════════════
	// ANÚNCIOS
	// ═══════════════════════════════════════
	
	announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_green;
	announce "★ BOSS DERROTADO! ★", bc_all | bc_green;
	announce "Killer: " + .@killer_name$, bc_all | bc_green;
	announce "Tempo: " + .@minutes + "m " + .@seconds + "s", bc_all | bc_green;
	announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_green;
	
	// ═══════════════════════════════════════
	// REWARDS ESPECIAIS
	// ═══════════════════════════════════════
	
	if (attachrid(killerrid)) {
		// Rewards customizados
		getexp 100000, 50000;
		getitem 512, 50;
		getitem 513, 50;
		Zeny += 50000;
		
		// Feedback ao killer
		mes "╔════════════════════════════════╗";
		mes "║  ★ BOSS REWARD! ★              ║";
		mes "╠════════════════════════════════╣";
		mes "║  EXP: +100,000 / +50,000       ║";
		mes "║  Potions: 50 + 50              ║";
		mes "║  Zeny: +50,000                 ║";
		mes "╚════════════════════════════════╝";
		next;
		
		// ═══════════════════════════════════════
		// RANK BASEADO EM TEMPO
		// ═══════════════════════════════════════
		
		if (.@kill_time < 60) {
			// Rank S (< 1 minuto)
			getitem 607, 1;  // Yggdrasil Berry
			
			announce "━━ " + .@killer_name$ + " ganhou RANK S! ━━", bc_all | bc_red;
			
		} else if (.@kill_time < 180) {
			// Rank A (< 3 minutos)
			getitem 608, 1;  // Yggdrasil Seed
			
			announce "━━ " + .@killer_name$ + " ganhou RANK A! ━━", bc_all | bc_blue;
		}
		
		detachrid();
	}
	
	// ═══════════════════════════════════════
	// PROGRAMAR RESPAWN
	// ═══════════════════════════════════════
	
	.@respawn_hours = .respawn_time / 3600;
	
	announce "━━ Próximo boss em " + .@respawn_hours + " hora(s) ━━", bc_all | bc_yellow;
	
	sleep .respawn_time * 1000;
	
	donpcevent "BossSystem::OnSpawnBoss";
	
	end;
}

// NPC para informações
prontera,155,150,4	script	Boss Info	4_F_SISTER	{
	mes "[Boss Info]";
	
	.@alive = getvariableofnpc(.boss_alive, "BossSystem");
	
	if (.@alive) {
		mes "Status: ^00FF00VIVO^000000";
		mes " ";
		mes "Localização: Prontera (150, 150)";
		mes " ";
		
		.@spawn_time = getvariableofnpc(.boss_spawn_time, "BossSystem");
		.@elapsed = gettimetick(2) - .@spawn_time;
		.@minutes = .@elapsed / 60;
		
		mes "Tempo vivo: ^0000FF" + .@minutes + " minuto(s)^000000";
		
	} else {
		mes "Status: ^FF0000MORTO^000000";
		mes " ";
		mes "Aguardando respawn...";
	}
	
	close;
}
```

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Esquecer detachrid()

```javascript
// ✗ PROBLEMA:
if (attachrid(killerrid)) {
	getitem 512, 10;
	// Sem detachrid = RID fica anexado!
}
```

```javascript
// ✓ CORRETO:
if (attachrid(killerrid)) {
	getitem 512, 10;
	detachrid();  // SEMPRE!
}
```

---

### Erro 2: Não Verificar killerrid

```javascript
// ✗ PROBLEMA:
OnMobDead:
	.@name$ = rid2name(killerrid);
	// Se killerrid = 0 (mob matou mob) = crash!
```

```javascript
// ✓ CORRETO:
OnMobDead:
	if (killerrid == 0) end;  // Verificar primeiro
	.@name$ = rid2name(killerrid);
```

---

### Erro 3: Label Errado

```javascript
// ✗ PROBLEMA:
monster "map", 0, 0, "Mob", 1002, 1, "OnMobDead";
// Falta "NPC::" = não funciona!
```

```javascript
// ✓ CORRETO:
monster "map", 0, 0, "Mob", 1002, 1, "MyScript::OnMobDead";
```

---

## 🎮 Exercícios Práticos

### Desafio 1: Básico - Kill Counter

**Objetivo:** Sistema que conta kills

**Requisitos:**
- Spawnar 10 mobs com label
- Contar total de kills
- announce a cada kill
- Reward extra ao killer

---

### Desafio 2: Intermediário - Mini Boss

**Objetivo:** Mini boss com rewards

**Requisitos:**
- Spawn único
- Anúncio épico
- Rewards customizados
- Respawn de 30 minutos

---

### Desafio 3: Avançado - Boss com Party Reward

**Objetivo:** Boss que recompensa party inteira

**Requisitos:**
- Boss poderoso
- Reward para party do killer
- Ranks por tempo
- Dashboard de status

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **Event labels** em monster()  
✅ **killerrid** e **killedrid**  
✅ **attachrid/detachrid** pattern  
✅ **Rewards customizados**  
✅ **Boss mechanics** básicos  
✅ **Tracking e contadores**  
✅ **Anúncios épicos**  

### Checklist de Verificação

- [ ] Sei usar event labels?
- [ ] Uso attachrid corretamente?
- [ ] Sempre uso detachrid()?
- [ ] Verifico killerrid?
- [ ] Rewards customizados funcionam?

---

## 🔗 Próximos Passos

**Próxima Aula:** [Boss Spawn Avançado](aula-07-boss-spawn.md)

Na próxima aula você aprenderá:
- Boss spawn com timer
- Múltiplos bosses
- Boss respawn system
- Anúncios avançados

**Prepare-se para:** Criar boss systems profissionais!

---

**[→ Próxima Aula: Boss Spawn](aula-07-boss-spawn.md)**

[← Aula Anterior: killmonster](aula-05-killmonster.md) | [Voltar ao Módulo 8](README.md) | [📚 Índice Geral](../README.md)
