# Aula 12: addmonsterdrop - Drops Customizados

## 🎯 Objetivo da Aula

Dominar `addmonsterdrop` e `delmonsterdrop` para criar loot tables dinâmicos, eventos especiais e economia balanceada.

**Duração estimada:** 1h 30min  
**Nível:** Avançado  
**Pré-requisito:** Aulas 01-11 completas

---

## 📖 Por Que Isso Importa?

**Controle de drops** = **Economia** e **Eventos**!

**Drops fixos apenas (mob_db):**
- ❌ Sem eventos especiais
- ❌ Sem drop boost
- ❌ Sem variação
- ❌ **Monotonia!**

**Drops dinâmicos:**
- ✅ Eventos de drop boost
- ✅ Drops sazonais
- ✅ Economia balanceada
- ✅ **Variedade constante!**

### Analogia do Mundo Real

```
LOJA FIXA:                  PROMOÇÕES:
┌──────────────────┐       ┌───────────────────────┐
│ Preços fixos     │       │ Black Friday          │
│ Produtos fixos   │  VS   │ Eventos sazonais      │
│ Monotonia        │       │ Flash sales           │
│                  │       │ → DINÂMICO!           │
└──────────────────┘       └───────────────────────┘
```

**addmonsterdrop** = Promoções dinâmicas no servidor!

---

## 💡 Comandos de Drop Management

### Sintaxe

```javascript
// ADICIONAR DROP
addmonsterdrop <mob_id>, <item_id>, <chance>;

// REMOVER DROP
delmonsterdrop <mob_id>, <item_id>;
```

### Parâmetros

```
mob_id:    ID do monstro (1002 = Poring)
item_id:   ID do item (512 = Apple)
chance:    Taxa de drop (1-10000)

TAXA:
10000 = 100%
5000  = 50%
1000  = 10%
100   = 1%
10    = 0.1%
1     = 0.01%
```

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Básico - Evento de Drop Boost

**Objetivo:** 2x drop rate por 1 hora.

```javascript
//═══════════════════════════════════════════════════════════
// DROP BOOST EVENT
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Drop Event	4_M_SAGE_C	{
	if (getgmlevel() < 90) {
		mes "Acesso restrito!";
		close;
	}
	
	mes "[Drop Boost Event]";
	mes "Iniciar evento de 2x drop?";
	mes " ";
	mes "Duração: 1 hora";
	next;
	
	if (select("Sim:Não") == 2) {
		mes "Ok!";
		close;
	}
	
	mes "Iniciando evento...";
	close2;
	
	donpcevent "DropBoostEvent::OnStart";
	end;
}

// ═══════════════════════════════════════════════════════════
// DROP BOOST SYSTEM
// ═══════════════════════════════════════════════════════════

-	script	DropBoostEvent	-1,{
end;

OnStart:
	// ═══════════════════════════════════════
	// ADICIONAR DROPS EXTRAS
	// ═══════════════════════════════════════
	
	// Poring: +Apple (50% extra)
	addmonsterdrop 1002, 512, 5000;
	
	// Drops: +Jellopy (50% extra)
	addmonsterdrop 1113, 909, 5000;
	
	// Poporing: +Sticky Mucus (30% extra)
	addmonsterdrop 1031, 938, 3000;
	
	// ═══════════════════════════════════════
	// ANÚNCIO
	// ═══════════════════════════════════════
	
	announce "╔════════════════════════════════╗", bc_all | bc_yellow;
	announce "║  🎁 DROP BOOST EVENT!          ║", bc_all | bc_yellow;
	announce "║  Duração: 1 hora               ║", bc_all | bc_yellow;
	announce "║  Taxa: 2x                      ║", bc_all | bc_yellow;
	announce "╚════════════════════════════════╝", bc_all | bc_yellow;
	
	debugmes "[DROP EVENT] Iniciado";
	
	// ═══════════════════════════════════════
	// TIMER DE 1 HORA
	// ═══════════════════════════════════════
	
	sleep 3600000;  // 1 hora
	
	// ═══════════════════════════════════════
	// REMOVER DROPS EXTRAS
	// ═══════════════════════════════════════
	
	delmonsterdrop 1002, 512;
	delmonsterdrop 1113, 909;
	delmonsterdrop 1031, 938;
	
	// ═══════════════════════════════════════
	// ANÚNCIO DE FIM
	// ═══════════════════════════════════════
	
	announce "━━ Drop Boost Event ENCERRADO! ━━", bc_all | bc_blue;
	
	debugmes "[DROP EVENT] Encerrado";
	
	end;
}
```

---

## 🔍 Análise Linha por Linha

```javascript
addmonsterdrop 1002, 512, 5000;
```
**→** Mob ID: 1002 (Poring)  
**→** Item ID: 512 (Apple)  
**→** Chance: 5000 = 50%  
**→** **SE ADICIONA** ao drop table existente

```javascript
delmonsterdrop 1002, 512;
```
**→** Remove o drop adicionado  
**→** **IMPORTANTE:** Apenas drops adicionados por script  
**→** Drops do mob_db.yml permanecem

```javascript
sleep 3600000;  // 1 hora
```
**→** Evento dura 1 hora  
**→** Depois remove automaticamente  
**→** **PADRÃO:** Sempre limpar depois!

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Não Remover Drops

```javascript
// ✗ PROBLEMA:
addmonsterdrop 1002, 512, 5000;
// Nunca remove = permanente!
```

```javascript
// ✓ CORRETO:
addmonsterdrop 1002, 512, 5000;
sleep 3600000;
delmonsterdrop 1002, 512;  // Limpar!
```

---

### Erro 2: Taxa Errada

```javascript
// ✗ PROBLEMA:
addmonsterdrop 1002, 512, 50;
// 50 = 0.5%, não 50%!
```

```javascript
// ✓ CORRETO:
addmonsterdrop 1002, 512, 5000;  // 50%
// Taxa em base 10000
```

---

### Erro 3: Item ID Inválido

```javascript
// ✗ PROBLEMA:
addmonsterdrop 1002, 99999, 5000;
// Item não existe = erro!
```

```javascript
// ✓ CORRETO:
// Verificar item_db.yml primeiro
addmonsterdrop 1002, 512, 5000;  // Apple existe
```

---

## 🎮 Exercícios Práticos

### Desafio 1: Evento de 1 Hora

**Objetivo:** Drop boost simples

**Requisitos:**
- 3 mobs diferentes
- 2x drop rate
- Auto-remove após 1h

---

### Desafio 2: Drop Sazonal

**Objetivo:** Drops especiais por época

**Requisitos:**
- Natal: Christmas items
- Halloween: Pumpkins
- Verão: Ice creams
- Rotação automática

---

### Desafio 3: Progressive Drop Event

**Objetivo:** Drops aumentam com tempo

**Requisitos:**
- Hora 1: 1.5x
- Hora 2: 2x
- Hora 3: 3x
- Announce por fase

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **addmonsterdrop** - adicionar drops  
✅ **delmonsterdrop** - remover drops  
✅ **Taxa de drop** (base 10000)  
✅ **Eventos temporários**  
✅ **Limpeza** de drops  
✅ **Drop boost** events  

### Checklist de Verificação

- [ ] Sei adicionar drops?
- [ ] Entendo taxa (10000)?
- [ ] Sempre removo depois?
- [ ] Eventos temporários funcionam?

---

## 🔗 Próximos Passos

**Próxima Aula:** [delmonsterdrop e Drop Tables](aula-13-delmonsterdrop.md)

Na próxima aula você aprenderá:
- Gerenciar drop tables
- Limpar múltiplos drops
- Drop rotation systems

**Prepare-se para:** Gerenciar loot tables!

---

**[→ Próxima Aula: delmonsterdrop](aula-13-delmonsterdrop.md)**

[← Aula Anterior: Boss Ranking](aula-11-boss-ranking.md) | [Voltar ao Módulo 8](README.md) | [📚 Índice Geral](../README.md)
