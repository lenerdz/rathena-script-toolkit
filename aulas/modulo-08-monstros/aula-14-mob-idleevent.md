# Aula 14: mob_idleevent - Comportamento de Mobs Parados

## 🎯 Objetivo da Aula

Dominar `setmobdata` com `MOB_IDLEEVENT` para criar mobs com comportamentos customizados quando estão sem ação (idle).

**Duração estimada:** 1h 30min  
**Nível:** Avançado  
**Pré-requisito:** Aulas 01-13 completas

---

## 📖 Por Que Isso Importa?

**Mobs inteligentes** = **Gameplay dinâmico**!

**Mobs padrão:**
- ❌ Ficam parados esperando
- ❌ Sem comportamento
- ❌ Previsíveis
- ❌ **Entediantes!**

**Mobs com idle events:**
- ✅ Patrulham área
- ✅ Usam skills aleatórias
- ✅ Interagem com ambiente
- ✅ **Desafiadores!**

### Analogia do Mundo Real

```
GUARDA PADRÃO:              GUARDA PROFISSIONAL:
┌──────────────────┐       ┌───────────────────────┐
│ Fica parado      │       │ Patrulha área         │
│ Não se move      │  VS   │ Verifica entradas     │
│ Previsível       │       │ Muda rota             │
│                  │       │ → INTELIGENTE!        │
└──────────────────┘       └───────────────────────┘
```

**mob_idleevent** = Mobs com "rotina de patrulha"!

---

## 💡 Como Funciona?

### Conceito

```
IDLE STATE:
═══════════

Mob spawna
    ↓
Ninguém atacando
    ↓
Fica "idle" (parado)
    ↓
MOB_IDLEEVENT dispara
    ↓
Script customizado executa
    ↓
Repete periodicamente
```

### Sintaxe

```javascript
// 1. Spawnar mob com GID tracking
.@gid = monster("mapa", x, y, "nome", mob_id, 1, "Event");

// 2. Configurar idle event
setmobdata .@gid, MOB_IDLEEVENT, "NPC::OnIdle";
```

**IMPORTANTE:**
- Precisa do GID (Game ID) do mob
- Usa `setmobdata` para configurar
- Label é executado quando mob fica idle
- Dispara periodicamente enquanto idle

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Básico - Boss que se Heal em Idle

**Objetivo:** Boss se cura quando ninguém está atacando.

```javascript
//═══════════════════════════════════════════════════════════
// BOSS COM AUTO-HEAL IDLE
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Self-Healing Boss	4_M_BARBER	{
	mes "[Boss Spawner]";
	mes "Spawnar boss auto-heal?";
	next;
	
	if (select("Sim:Não") == 2) {
		mes "Ok!";
		close;
	}
	
	mes "Spawnando...";
	close2;
	
	donpcevent "SelfHealBoss::OnSpawn";
	end;
}

// ═══════════════════════════════════════════════════════════
// BOSS SYSTEM
// ═══════════════════════════════════════════════════════════

-	script	SelfHealBoss	-1,{
end;

OnSpawn:
	// ═══════════════════════════════════════
	// SPAWNAR BOSS E PEGAR GID
	// ═══════════════════════════════════════
	
	.@gid = monster("prontera", 150, 150, "[BOSS] Regenerator", 1046, 1, "SelfHealBoss::OnBossDead");
	
	// ═══════════════════════════════════════
	// CONFIGURAR IDLE EVENT
	// ═══════════════════════════════════════
	
	setmobdata .@gid, MOB_IDLEEVENT, "SelfHealBoss::OnBossIdle";
	
	// Guardar GID
	.boss_gid = .@gid;
	.boss_alive = 1;
	
	announce "━━ [BOSS] Regenerator spawnado! ━━", bc_all | bc_red;
	announce "━━ Cuidado: ele se regenera quando idle! ━━", bc_all | bc_yellow;
	
	end;

OnBossIdle:
	// ═══════════════════════════════════════
	// VERIFICAR SE BOSS AINDA ESTÁ VIVO
	// ═══════════════════════════════════════
	
	if (!.boss_alive) end;
	
	// ═══════════════════════════════════════
	// AUTO-HEAL
	// ═══════════════════════════════════════
	
	// Recuperar 5% do HP máximo
	.@max_hp = getmobdata(.boss_gid, MOB_MAXHP);
	.@current_hp = getmobdata(.boss_gid, MOB_HP);
	.@heal = .@max_hp * 5 / 100;
	
	.@new_hp = .@current_hp + .@heal;
	
	// Não exceder max HP
	if (.@new_hp > .@max_hp) {
		.@new_hp = .@max_hp;
	}
	
	setmobdata .boss_gid, MOB_HP, .@new_hp;
	
	// ═══════════════════════════════════════
	// FEEDBACK VISUAL
	// ═══════════════════════════════════════
	
	// Anunciar regeneração no mapa
	announce "━━ [BOSS] Regenerando... (+" + .@heal + " HP) ━━", bc_map | bc_green;
	
	debugmes "[BOSS] Regenerou " + .@heal + " HP (Total: " + .@new_hp + ")";
	
	end;

OnBossDead:
	.boss_alive = 0;
	
	announce "━━ [BOSS] Regenerator derrotado! ━━", bc_all | bc_blue;
	
	.@killer$ = rid2name(killerrid);
	
	if (attachrid(killerrid)) {
		getexp 500000, 250000;
		mes "Você derrotou o boss!";
		mes "+500,000 EXP";
		next;
		detachrid();
	}
	
	end;
}
```

---

## 🔍 Análise Linha por Linha

```javascript
.@gid = monster("prontera", 150, 150, "[BOSS] Regenerator", 1046, 1, "SelfHealBoss::OnBossDead");
```
**→** **CRÍTICO:** Capturar GID do mob  
**→** GID é necessário para `setmobdata`  
**→** Guardar em variável para usar depois

```javascript
setmobdata .@gid, MOB_IDLEEVENT, "SelfHealBoss::OnBossIdle";
```
**→** **CONFIGURAR:** Idle event para o mob  
**→** `MOB_IDLEEVENT` = constante do sistema  
**→** Label será chamado quando idle

```javascript
.@max_hp = getmobdata(.boss_gid, MOB_MAXHP);
.@current_hp = getmobdata(.boss_gid, MOB_HP);
```
**→** **LEITURA:** Pegar dados atuais do mob  
**→** `getmobdata` para ler valores  
**→** `setmobdata` para modificar

---

### Exemplo 2: Avançado - Boss Patrulheiro

**Objetivo:** Boss que patrulha área quando idle.

```javascript
//═══════════════════════════════════════════════════════════
// PATROL BOSS SYSTEM
//═══════════════════════════════════════════════════════════

-	script	PatrolBoss	-1,{
end;

OnInit:
	// ═══════════════════════════════════════
	// PATROL WAYPOINTS
	// ═══════════════════════════════════════
	
	setarray .patrol_x[0], 100, 150, 200, 150;
	setarray .patrol_y[0], 100, 150, 100, 50;
	
	.patrol_index = 0;
	
	// Spawn inicial
	donpcevent "PatrolBoss::OnSpawn";
	
	end;

OnSpawn:
	.@gid = monster("prontera", 150, 150, "[PATROL] Guardian", 1039, 1, "PatrolBoss::OnBossDead");
	
	// Configurar idle event
	setmobdata .@gid, MOB_IDLEEVENT, "PatrolBoss::OnPatrol";
	
	.boss_gid = .@gid;
	.boss_alive = 1;
	
	announce "━━ [PATROL] Guardian iniciou patrulha! ━━", bc_all | bc_blue;
	
	end;

OnPatrol:
	if (!.boss_alive) end;
	
	// ═══════════════════════════════════════
	// PRÓXIMO WAYPOINT
	// ═══════════════════════════════════════
	
	.patrol_index++;
	
	if (.patrol_index >= getarraysize(.patrol_x)) {
		.patrol_index = 0;  // Reiniciar ciclo
	}
	
	.@target_x = .patrol_x[.patrol_index];
	.@target_y = .patrol_y[.patrol_index];
	
	// ═══════════════════════════════════════
	// MOVER BOSS
	// ═══════════════════════════════════════
	
	unitwalk .boss_gid, .@target_x, .@target_y;
	
	debugmes "[PATROL] Movendo para waypoint #" + .patrol_index + " (" + .@target_x + ", " + .@target_y + ")";
	
	end;

OnBossDead:
	.boss_alive = 0;
	announce "━━ [PATROL] Guardian derrotado! ━━", bc_all | bc_green;
	
	// Respawn em 5 minutos
	sleep 300000;
	donpcevent "PatrolBoss::OnSpawn";
	
	end;
}
```

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Não Capturar GID

```javascript
// ✗ PROBLEMA:
monster("prontera", 150, 150, "Mob", 1002, 1);
setmobdata .@gid, MOB_IDLEEVENT, "::OnIdle";
// .@gid não foi definido!
```

```javascript
// ✓ CORRETO:
.@gid = monster("prontera", 150, 150, "Mob", 1002, 1);
setmobdata .@gid, MOB_IDLEEVENT, "::OnIdle";
```

---

### Erro 2: Label Errado

```javascript
// ✗ PROBLEMA:
setmobdata .@gid, MOB_IDLEEVENT, "OnIdle";
// Falta "NPC::"
```

```javascript
// ✓ CORRETO:
setmobdata .@gid, MOB_IDLEEVENT, "MyScript::OnIdle";
```

---

### Erro 3: Não Verificar Se Mob Está Vivo

```javascript
// ✗ PROBLEMA:
OnIdle:
	setmobdata .boss_gid, MOB_HP, 9999999;
	// Mob pode já estar morto!
```

```javascript
// ✓ CORRETO:
OnIdle:
	if (!.boss_alive) end;
	setmobdata .boss_gid, MOB_HP, ...;
```

---

## 🎮 Exercícios Práticos

### Desafio 1: Boss com Buff

**Objetivo:** Boss que se fortalece em idle

**Requisitos:**
- Aumenta ATK quando idle
- Visual feedback
- Cap de ATK

---

### Desafio 2: Mob Summonador

**Objetivo:** Mob que spawna aliados

**Requisitos:**
- Spawna 2-3 mobs menores
- Limite de 10 aliados
- Cooldown entre spawns

---

### Desafio 3: Boss com Fases

**Objetivo:** Boss muda comportamento por HP

**Requisitos:**
- 100-70% HP: Regenera
- 70-30% HP: Patrulha
- 30-0% HP: Summons
- Transitions claras

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **MOB_IDLEEVENT** - eventos de idle  
✅ **setmobdata** - configurar mob  
✅ **getmobdata** - ler dados do mob  
✅ **GID tracking** - capturar mob ID  
✅ **Auto-heal** - regeneração  
✅ **Patrulha** - movimento automático  

### Checklist de Verificação

- [ ] Sei capturar GID?
- [ ] Configuro idle event corretamente?
- [ ] Verifico se mob está vivo?
- [ ] Entendo MOB_MAXHP/MOB_HP?

---

## 🔗 Próximos Passos

**Próxima Aula:** [areamobuseskill - Skills em Área](aula-15-areamobuseskill.md)

Na próxima aula você aprenderá:
- Forçar mobs a usar skills
- Skills em área específica
- Boss mechanics épicos

**Prepare-se para:** Skills massivas!

---

**[→ Próxima Aula: areamobuseskill](aula-15-areamobuseskill.md)**

[← Aula Anterior: delmonsterdrop](aula-13-delmonsterdrop.md) | [Voltar ao Módulo 8](README.md) | [📚 Índice Geral](../README.md)
