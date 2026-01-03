# Aula 17: Quest GUI - Interfaces e Menus Avançados

## 🎯 Objetivo da Aula

Dominar a criação de interfaces gráficas e menus avançados para sistemas de quest profissionais com navegação intuitiva.

**Duração estimada:** 2h  
**Nível:** Avançado  
**Pré-requisito:** Aulas 01-16 completas

---

## 📖 Por Que Isso Importa?

GUI profissional é a diferença entre **experiência frustrante** e **experiência fluida**!

**GUI amadora:**
- ⚠️ Menus confusos
- ⚠️ Navegação difícil
- ⚠️ Informação escondida
- ⚠️ Players desistem

**GUI profissional:**
- ✅ Navegação intuitiva
- ✅ Informação clara
- ✅ Filtros úteis
- ✅ Experiência polida
- ✅ Players engajados!

### Analogia do Mundo Real

```
GUI AMADORA:                 GUI PROFISSIONAL:
┌────────────────────┐      ┌──────────────────────────┐
│ [Lista de 50       │      │ 📋 Menu Principal        │
│  quests sem ordem] │  VS  │ ├─ 🗡️ Caça (10)          │
│                    │      │ ├─ 📦 Coleta (5)         │
│ Confuso!           │      │ ├─ ⏱️ Temporais (3)      │
└────────────────────┘      │ └─ 👥 Party (2)          │
                            │ → ORGANIZADO!            │
                            └──────────────────────────┘
```

**GUI** = Primeira impressão e usabilidade!

---

## 💡 Elementos de GUI Profissional

```
COMPONENTES DE MENU:
════════════════════

1. MENU PRINCIPAL
   → Hub central
   → Categorias claras
   → Navegação simples

2. SUB-MENUS
   → Agrupamento lógico
   → Filtros úteis
   → Breadcrumb navigation

3. FILTROS
   → Por tipo (hunt/collect/timed)
   → Por status (disponível/progresso/completa)
   → Por dificuldade (fácil/médio/difícil)

4. FEEDBACK VISUAL
   → Cores (disponível/progresso/completa)
   → Ícones (emoji/símbolos)
   → Barras de progresso

5. NAVEGAÇÃO
   → "Voltar" sempre presente
   → Shortcuts para ações comuns
   → Loop de menu (while)
```

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Intermediário - Quest Menu com Categorias

**Objetivo:** Menu organizado por categorias.

```javascript
//═══════════════════════════════════════════════════════════
// QUEST MENU SYSTEM (IDs: 61700-61720)
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Quest Menu	4_M_SAGE_C	{
	mes "[Quest Menu]";
	mes "^0000FF━━━━━━━━━━━━━━━━━━━━^000000";
	mes "^FF0000   CENTRAL DE QUESTS   ^000000";
	mes "^0000FF━━━━━━━━━━━━━━━━━━━━^000000";
	next;
	
	while (1) {
		mes "[Menu Principal]";
		mes "Escolha uma categoria:";
		next;
		
		switch (select("🗡️ Hunting Quests:📦 Collection Quests:⏱️ Timed Quests:👥 Party Quests:🏆 Achievements:❌ Sair")) {
			case 1:
				callsub(L_HuntingQuests);
				break;
			case 2:
				callsub(L_CollectionQuests);
				break;
			case 3:
				callsub(L_TimedQuests);
				break;
			case 4:
				callsub(L_PartyQuests);
				break;
			case 5:
				callsub(L_Achievements);
				break;
			case 6:
				mes "[Quest Menu]";
				mes "Até logo!";
				close;
		}
	}
	end;
	
	// ═══════════════════════════════════════
	// SUB-MENU: HUNTING QUESTS
	// ═══════════════════════════════════════
	
L_HuntingQuests:
	while (1) {
		mes "[🗡️ Hunting Quests]";
		mes " ";
		
		// Construir menu dinamicamente
		.@menu$ = "";
		.@available = 0;
		.@progress = 0;
		.@complete = 0;
		
		// Quest 1
		.@s1 = checkquest(61700);
		if (.@s1 == -1) {
			.@menu$ += "^00FF00[Disponível]^000000 Fácil - 10 Porings:";
			.@available++;
		} else if (.@s1 == 1 || .@s1 == 0) {
			.@menu$ += "^FFFF00[Progresso]^000000 Fácil - 10 Porings:";
			.@progress++;
		} else {
			.@menu$ += "^808080[Completa]^000000 Fácil - 10 Porings:";
			.@complete++;
		}
		
		// Quest 2
		.@s2 = checkquest(61701);
		if (.@s2 == -1) {
			.@menu$ += "^00FF00[Disponível]^000000 Médio - 30 Drops:";
			.@available++;
		} else if (.@s2 == 1 || .@s2 == 0) {
			.@menu$ += "^FFFF00[Progresso]^000000 Médio - 30 Drops:";
			.@progress++;
		} else {
			.@menu$ += "^808080[Completa]^000000 Médio - 30 Drops:";
			.@complete++;
		}
		
		// Quest 3
		.@s3 = checkquest(61702);
		if (.@s3 == -1) {
			.@menu$ += "^00FF00[Disponível]^000000 Difícil - 100 Mix:";
			.@available++;
		} else if (.@s3 == 1 || .@s3 == 0) {
			.@menu$ += "^FFFF00[Progresso]^000000 Difícil - 100 Mix:";
			.@progress++;
		} else {
			.@menu$ += "^808080[Completa]^000000 Difícil - 100 Mix:";
			.@complete++;
		}
		
		.@menu$ += "━━━━━━━━━━━━━━━━━━━━:";
		.@menu$ += "◀ Voltar";
		
		// Mostrar contadores
		mes "Disponíveis: ^00FF00" + .@available + "^000000";
		mes "Em Progresso: ^FFFF00" + .@progress + "^000000";
		mes "Completas: ^808080" + .@complete + "^000000";
		mes " ";
		next;
		
		.@choice = select(.@menu$);
		
		if (.@choice == 4) {
			return;
		} else if (.@choice == 5) {
			return;
		}
		
		// Processar escolha
		.@quest_id = 61700 + .@choice - 1;
		callsub(L_HandleQuest, .@quest_id);
	}
	return;
	
	// ═══════════════════════════════════════
	// HANDLER DE QUEST
	// ═══════════════════════════════════════
	
L_HandleQuest:
	.@quest_id = getarg(0);
	.@status = checkquest(.@quest_id);
	
	mes "[Quest " + .@quest_id + "]";
	mes " ";
	
	if (.@status == -1) {
		mes "^00FF00Quest disponível!^000000";
		mes " ";
		mes "Aceitar esta quest?";
		next;
		
		if (select("Aceitar:Cancelar") == 2) {
			return;
		}
		
		setquest .@quest_id;
		
		mes "^00FF00Quest aceita!^000000";
		announce "━━ Nova quest aceita! ━━", bc_self | bc_blue;
		next;
		
	} else if (.@status == 1 || .@status == 0) {
		.@hunt = checkquest(.@quest_id, HUNTING);
		
		if (.@hunt == 2) {
			mes "^00FF00Objetivo completo!^000000";
			
			getexp 10000, 5000;
			getitem 512, 10;
			
			completequest .@quest_id;
			
			mes "Recompensas recebidas!";
			announce "━━ Quest completa! ━━", bc_self | bc_green;
			next;
			
		} else {
			mes "Quest em progresso!";
			mes "Continue caçando!";
			next;
		}
		
	} else if (.@status == 2) {
		mes "^808080Quest já completa!^000000";
		next;
	}
	
	return;
	
	// ═══════════════════════════════════════
	// OUTROS SUB-MENUS (PLACEHOLDER)
	// ═══════════════════════════════════════
	
L_CollectionQuests:
	mes "[📦 Collection Quests]";
	mes "Em breve!";
	next;
	return;
	
L_TimedQuests:
	mes "[⏱️ Timed Quests]";
	mes "Em breve!";
	next;
	return;
	
L_PartyQuests:
	mes "[👥 Party Quests]";
	mes "Em breve!";
	next;
	return;
	
L_Achievements:
	mes "[🏆 Achievements]";
	mes "Em breve!";
	next;
	return;
}
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ Menus com **while(1)** loop  
✅ **select** com cores e ícones  
✅ Categorização de quests  
✅ **callsub** para sub-menus  
✅ Menu dinâmico com contadores  
✅ Navegação com "Voltar"  
✅ Filtros por status  
✅ GUI profissional  

### Checklist de Verificação

- [ ] Sei criar menu principal?
- [ ] Entendo callsub para sub-menus?
- [ ] Posso fazer menu dinâmico?
- [ ] Uso cores apropriadas?
- [ ] Navegação intuitiva?

---

## 🔗 Próximos Passos

**Próxima Aula:** [Testing e Debug - Testes de Quest](aula-18-testing.md)

Na próxima aula você aprenderá:
- Ferramentas de debug
- NPC de teste para GMs
- Simular progresso
- Verificar estados
- Best practices de teste

**Prepare-se para:** Testar como um profissional!

---

**[→ Próxima Aula: Testing e Debug](aula-18-testing.md)**

[← Aula Anterior: Notifications](aula-16-notifications.md) | [Voltar ao Módulo 7](README.md) | [📚 Índice Geral](../README.md)
