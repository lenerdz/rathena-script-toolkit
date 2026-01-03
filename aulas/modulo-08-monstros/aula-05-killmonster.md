# Aula 05: killmonster - Limpeza Controlada de Monstros

## 🎯 Objetivo da Aula

Dominar `killmonster` e `killmonsterall` para limpeza controlada de monstros, garantindo transições suaves entre eventos e controle total de população.

**Duração estimada:** 1h 30min  
**Nível:** Intermediário  
**Pré-requisito:** Aulas 01-04 completas

---

## 📖 Por Que Isso Importa?

**Limpeza de monstros** = **Controle de eventos** e **Transições**!

**Sem limpeza:**
- ❌ Mobs de eventos anteriores
- ❌ Conflitos entre sistemas
- ❌ Performance ruim
- ❌ **Caos total!**

**Com limpeza controlada:**
- ✅ Transições limpas
- ✅ Eventos isolados
- ✅ Performance otimizada
- ✅ **Controle profissional!**

### Analogia do Mundo Real

```
PALCO DE TEATRO:            SERVIDOR RO:
┌──────────────────┐       ┌───────────────────────┐
│ Ato 1 termina    │       │ Evento 1 termina      │
│ ↓                │  ←→   │ ↓                     │
│ Limpar cenário   │       │ killmonster           │
│ ↓                │       │ ↓                     │
│ Ato 2 começa     │       │ Evento 2 começa       │
└──────────────────┘       └───────────────────────┘
```

**killmonster** = Trocar cenário entre atos!

---

## 💡 Comandos de Limpeza

### Sintaxe

```javascript
// 1. Matar mobs com label específico
killmonster "mapa", "NPC::Label";

// 2. Matar todos os mobs do mapa
killmonsterall "mapa";

// 3. Matar todos os mobs de TODOS os mapas
killmonsterall;
```

### Diferenças Importantes

```
COMPARAÇÃO:
═══════════

killmonster:
• Mapa específico
• Label específico
• Cirúrgico

killmonsterall "map":
• Mapa específico
• TODOS os mobs
• Bruto

killmonsterall:
• TODOS os mapas
• TODOS os mobs
• NUCLEAR!
```

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Básico - Limpeza Simples

**Objetivo:** NPC que limpa mapa.

```javascript
//═══════════════════════════════════════════════════════════
// MONSTER CLEANER
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Monster Cleaner	4_M_SAGE_C	{
	// ═══════════════════════════════════════
	// RESTRIÇÃO GM
	// ═══════════════════════════════════════
	
	if (getgmlevel() < 90) {
		mes "[Sistema]";
		mes "^FF0000Acesso restrito a GMs!^000000";
		close;
	}
	
	mes "[Limpador de Monstros]";
	mes "Limpar monstros de Prontera?";
	next;
	
	// ═══════════════════════════════════════
	// VERIFICAR POPULAÇÃO
	// ═══════════════════════════════════════
	
	.@count = mobcount("prontera", "All");
	
	mes "Monstros em Prontera:";
	mes "^FF0000" + .@count + "^000000";
	next;
	
	if (.@count == 0) {
		mes "Nenhum monstro para limpar!";
		close;
	}
	
	mes "Eliminar todos?";
	next;
	
	if (select("Sim, eliminar:Cancelar") == 2) {
		mes "Operação cancelada!";
		close;
	}
	
	// ═══════════════════════════════════════
	// LIMPEZA
	// ═══════════════════════════════════════
	
	mes "Limpando...";
	close2;
	
	killmonsterall "prontera";
	
	announce "━━ " + .@count + " monstros eliminados de Prontera! ━━", bc_map | bc_blue;
	
	end;
}
```

---

## 🔍 Análise Linha por Linha

```javascript
.@count = mobcount("prontera", "All");
```
**→** Conta ANTES de limpar  
**→** Para feedback preciso  
**→** **BOA PRÁTICA:** Sempre contar primeiro

```javascript
killmonsterall "prontera";
```
**→** **CUIDADO:** Remove TODOS os mobs  
**→** Não discrimina (events, spawns, etc.)  
**→** Use com cautela!

```javascript
announce "━━ " + .@count + " monstros eliminados! ━━", bc_map | bc_blue;
```
**→** Feedback visual importante  
**→** Players sabem o que aconteceu  
**→** Transparência profissional

---

### Exemplo 2: Intermediário - Limpeza Seletiva por Evento

**Objetivo:** Limpar apenas mobs de evento específico.

```javascript
//═══════════════════════════════════════════════════════════
// EVENT MOB CLEANER
//═══════════════════════════════════════════════════════════

-	script	EventCleaner	-1,{
end;

OnSpawnEvent:
	// ═══════════════════════════════════════
	// SPAWNAR MOBS DE EVENTO
	// ═══════════════════════════════════════
	
	announce "━━ Evento iniciado! ━━", bc_all | bc_blue;
	
	monster "prontera", 0, 0, "Event Mob", 1002, 30, "EventCleaner::OnEventMobDead";
	
	.event_active = 1;
	.event_kills = 0;
	.event_spawned = 30;
	
	end;

OnEventMobDead:
	// ═══════════════════════════════════════
	// TRACKING DE MORTE
	// ═══════════════════════════════════════
	
	.event_kills++;
	
	if (.event_kills >= .event_spawned) {
		announce "━━ Evento completo! ━━", bc_all | bc_green;
		.event_active = 0;
	}
	
	end;

OnCleanEvent:
	// ═══════════════════════════════════════
	// LIMPAR APENAS MOBS DO EVENTO
	// ═══════════════════════════════════════
	
	if (!.event_active) {
		announce "Nenhum evento ativo!", bc_all;
		end;
	}
	
	.@remaining = mobcount("prontera", "EventCleaner::OnEventMobDead");
	
	if (.@remaining == 0) {
		announce "Nenhum mob de evento para limpar!", bc_all;
		end;
	}
	
	// Limpar apenas mobs com este label
	killmonster "prontera", "EventCleaner::OnEventMobDead";
	
	announce "━━ Evento cancelado! ━━", bc_all | bc_red;
	announce "━━ " + .@remaining + " mobs de evento eliminados! ━━", bc_all | bc_blue;
	
	.event_active = 0;
	
	end;
}

// NPC para gerenciar evento
prontera,155,150,4	script	Event Manager	4_F_SISTER	{
	if (getgmlevel() < 90) {
		mes "Acesso restrito!";
		close;
	}
	
	mes "[Gerenciador de Evento]";
	next;
	
	switch (select("Iniciar Evento:Cancelar Evento:Status:Sair")) {
		case 1:
			mes "Iniciando evento...";
			close2;
			donpcevent "EventCleaner::OnSpawnEvent";
			end;
			
		case 2:
			mes "Cancelando evento...";
			close2;
			donpcevent "EventCleaner::OnCleanEvent";
			end;
			
		case 3:
			mes "Status do Evento:";
			mes "━━━━━━━━━━━━━━━━━━━━";
			
			if (getvariableofnpc(.event_active, "EventCleaner")) {
				mes "Status: ^00FF00ATIVO^000000";
				
				.@kills = getvariableofnpc(.event_kills, "EventCleaner");
				.@total = getvariableofnpc(.event_spawned, "EventCleaner");
				.@remaining = mobcount("prontera", "EventCleaner::OnEventMobDead");
				
				mes "Mortos: " + .@kills + "/" + .@total;
				mes "Vivos: " + .@remaining;
			} else {
				mes "Status: ^FF0000INATIVO^000000";
			}
			
			next;
			break;
			
		case 4:
			mes "Até mais!";
			close;
	}
	
	close;
}
```

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Limpar Sem Verificar

```javascript
// ✗ PROBLEMA:
killmonsterall "prontera";
// Limpa TUDO = pode quebrar outros sistemas!
```

```javascript
// ✓ CORRETO:
// Opção 1: Usar label específico
killmonster "prontera", "MyEvent::OnMobDead";

// Opção 2: Verificar primeiro
.@count = mobcount("prontera", "All");
if (.@count > 0) {
	// Confirmar com GM antes
	killmonsterall "prontera";
}
```

---

### Erro 2: Label Errado

```javascript
// ✗ PROBLEMA:
killmonster "prontera", "OnMobDead";
// Falta "NPC::" = não funciona!
```

```javascript
// ✓ CORRETO:
killmonster "prontera", "MyScript::OnMobDead";
// Label completo
```

---

### Erro 3: Sem Feedback

```javascript
// ✗ PROBLEMA:
killmonsterall "prontera";
// Players não sabem o que aconteceu!
```

```javascript
// ✓ CORRETO:
.@count = mobcount("prontera", "All");
killmonsterall "prontera";
announce .@count + " mobs eliminados!", bc_map;
```

---

## 🎮 Exercícios Práticos

### Desafio 1: Básico - Cleaner GM

**Objetivo:** NPC GM para limpeza

**Requisitos:**
- Restrição level 90+
- Mostrar count antes
- Confirmação
- Feedback após limpar

---

### Desafio 2: Intermediário - Event Toggle

**Objetivo:** Sistema liga/desliga evento

**Requisitos:**
- Spawn de evento
- Limpeza seletiva
- Status do evento
- Tracking de kills

---

### Desafio 3: Avançado - Auto-Clean System

**Objetivo:** Limpeza automática

**Requisitos:**
- Verificar população a cada 5min
- Limpar se > 200 mobs
- Log de limpezas
- announce quando limpar

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **killmonster** - limpeza seletiva (por label)  
✅ **killmonsterall** - limpeza total  
✅ **mobcount antes** - contar primeiro  
✅ **Feedback** - transparência  
✅ **Transições** entre eventos  
✅ **Uso responsável** de limpeza  

### Checklist de Verificação

- [ ] Sei usar killmonster?
- [ ] Entendo diferença killmonster vs killmonsterall?
- [ ] Conto antes de limpar?
- [ ] Feedback implementado?
- [ ] Uso responsável?

---

## 🔗 Próximos Passos

**Próxima Aula:** [OnMyMobDead - Event Labels](aula-06-onmymobdead.md)

Na próxima aula você aprenderá:
- Event labels em mobs
- Tracking individual
- Rewards por morte
- Boss mechanics básico

**Prepare-se para:** Eventos de morte avançados!

---

**[→ Próxima Aula: OnMyMobDead](aula-06-onmymobdead.md)**

[← Aula Anterior: Spawn por Tempo](aula-04-spawn-tempo.md) | [Voltar ao Módulo 8](README.md) | [📚 Índice Geral](../README.md)
