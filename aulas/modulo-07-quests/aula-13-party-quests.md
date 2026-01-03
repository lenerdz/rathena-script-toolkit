# Aula 13: Party Quests - Sistemas Colaborativos

## 🎯 Objetivo da Aula

Dominar a criação de quests colaborativas que exigem trabalho em equipe, com validação de party, roles e sincronização de progresso.

**Duração estimada:** 2h  
**Nível:** Avançado  
**Pré-requisito:** Aulas 01-12 completas

---

## 📖 Por Que Isso Importa?

Party quests criam **experiências sociais** que são a alma de MMOs!

**Quests solo:**
- ⚠️ Experiência isolada
- ⚠️ Sem interação social
- ⚠️ Menos desafiador
- ⚠️ Baixa retenção

**Party quests profissionais:**
- ✅ Experiência social rica
- ✅ Desafios balanceados para grupo
- ✅ Roles especializados
- ✅ Memórias compartilhadas
- ✅ Players retornam juntos!

### Analogia do Mundo Real

```
QUEST SOLO:                  PARTY QUEST:
┌────────────────────┐      ┌──────────────────────────┐
│ Você sozinho       │      │ Equipe de 4+             │
│ Sem cooperação     │  VS  │ Tank protege             │
│ Sem especialização │      │ Healer cura              │
│                    │      │ DPS ataca                │
│ Chato...           │      │ → COOPERAÇÃO ÉPICA!      │
└────────────────────┘      └──────────────────────────┘
```

**Party quests** = Experiências sociais memoráveis!

---

## 💡 Funções Essenciais de Party

```javascript
FUNÇÕES DE PARTY:
═════════════════

getcharid(1)               → Party ID (0 = sem party)
getpartysize(PartyID)      → Quantidade de membros
getpartymember PartyID, 0  → Preenche array de membros
ispartymaster()            → Verifica se é líder
warpparty "map", x, y, ID  → Warpa toda a party

ARRAYS GLOBAIS:
$@partymembercount         → Total de membros
$@partymemberaid[]         → Account IDs dos membros
$@partymembercid[]         → Char IDs dos membros

FUNÇÕES AUXILIARES:
attachrid(AID)             → Anexar ao personagem
detachrid()                → Desanexar
rid2name(AID)              → Nome do personagem
```

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Básico - Party Quest Simples

**Objetivo:** Quest básica para 3+ membros com progresso compartilhado.

```javascript
//═══════════════════════════════════════════════════════════
// PARTY QUEST BÁSICA (ID: 61300)
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Party Quest NPC	4_M_BARBER	{
	mes "[Party Quest]";
	
	.@status = checkquest(61300);
	
	if (.@status == -1) {
		// ═══════════════════════════════════════
		// VALIDAR PARTY
		// ═══════════════════════════════════════
		
		.@party_id = getcharid(1);
		
		if (.@party_id == 0) {
			mes "^FF0000Você precisa estar em party!^000000";
			mes " ";
			mes "Forme uma party e volte!";
			mes " ";
			mes "^808080Dica: Use /invite <nome>^000000";
			close;
		}
		
		// Verificar tamanho da party
		.@count = getpartysize(.@party_id);
		
		if (.@count < 3) {
			mes "^FF0000Party muito pequena!^000000";
			mes " ";
			mes "Membros atuais: ^0000FF" + .@count + "^000000";
			mes "Mínimo necessário: ^00FF003^000000";
			mes " ";
			mes "Recrute mais membros!";
			close;
		}
		
		mes "^00FF00Party válida!^000000";
		mes "Membros: ^0000FF" + .@count + "^000000";
		next;
		
		mes "[Party Quest]";
		mes "Quest colaborativa!";
		mes " ";
		mes "^FFFF00Objetivo:^000000";
		mes "• Matem 100 monstros juntos";
		mes " ";
		mes "^00FF00Recompensa (cada membro):^000000";
		mes "• 100,000 Base EXP";
		mes "• 50,000 Job EXP";
		mes "• 50 Red Potions";
		next;
		
		// ─────────────────────────────────
		// APENAS LÍDER PODE ACEITAR
		// ─────────────────────────────────
		
		if (!ispartymaster()) {
			mes "^FF0000Apenas o líder pode aceitar!^000000";
			mes " ";
			mes "Peça ao líder para aceitar a quest!";
			close;
		}
		
		if (select("Aceitar (Líder):Recusar") == 2) {
			mes "Voltem quando quiserem!";
			close;
		}
		
		// ─────────────────────────────────
		// DAR QUEST PARA TODA A PARTY
		// ─────────────────────────────────
		
		getpartymember .@party_id, 0;
		
		for (.@i = 0; .@i < $@partymembercount; .@i++) {
			if (attachrid($@partymemberaid[.@i])) {
				setquest 61300;
				@party_quest_kills = 0;
				
				mes "[Party Quest]";
				mes "^00FF00Quest aceita!^000000";
				next;
			}
		}
		
		attachrid(getcharid(3));
		
		announce "━━ Party Quest iniciada! ━━", bc_party | bc_blue;
		
		close;
	}
	
	// ═══════════════════════════════════════
	// EM PROGRESSO
	// ═══════════════════════════════════════
	
	if (.@status == 0 || .@status == 1) {
		mes "Party Quest em progresso!";
		mes " ";
		mes "Progresso: ^0000FF" + @party_quest_kills + "/100^000000";
		next;
		
		if (@party_quest_kills < 100) {
			mes "Continuem caçando juntos!";
			mes " ";
			mes "^808080Dica: Progresso compartilhado!^000000";
			close;
		}
		
		// ✓ OBJETIVO COMPLETO!
		
		mes "^00FF00OBJETIVO COMPLETO!^000000";
		mes "Parabéns pela colaboração!";
		next;
		
		// Recompensas individuais
		getexp 100000, 50000;
		getitem 512, 50;
		
		completequest 61300;
		@party_quest_kills = 0;
		
		mes "^00FF00Recompensas recebidas!^000000";
		mes "Obrigado pelo trabalho em equipe!";
		
		announce "━━ Party Quest completa! ━━", bc_party | bc_green;
		
		close;
	}
	
	// ═══════════════════════════════════════
	// COMPLETA
	// ═══════════════════════════════════════
	
	if (.@status == 2) {
		mes "Party Quest já completa!";
		mes "Obrigado pela ajuda!";
		close;
	}
}

// ═══════════════════════════════════════════════════════════
// TRACKER COMPARTILHADO
// ═══════════════════════════════════════════════════════════

-	script	PartyQuestTracker	-1,{
end;

OnNPCKillEvent:
	if (checkquest(61300) != 1 && checkquest(61300) != 0) end;
	
	.@party_id = getcharid(1);
	
	if (.@party_id == 0) end;
	
	// ─────────────────────────────────
	// INCREMENTAR PARA TODA A PARTY
	// ─────────────────────────────────
	
	getpartymember .@party_id, 0;
	
	for (.@i = 0; .@i < $@partymembercount; .@i++) {
		if (attachrid($@partymemberaid[.@i])) {
			if (@party_quest_kills < 100) {
				@party_quest_kills++;
				
				if (@party_quest_kills % 10 == 0) {
					dispbottom "Party Quest: " + @party_quest_kills + "/100";
				}
				
				if (@party_quest_kills >= 100) {
					announce "━━ Objetivo completo! Voltem ao NPC! ━━", bc_self | bc_blue;
				}
			}
		}
	}
	
	attachrid(getcharid(3));
	
	end;
}
```

---

## 🔍 Análise Linha por Linha (Party System)

```javascript
.@party_id = getcharid(1);

if (.@party_id == 0) {
	mes "^FF0000Você precisa estar em party!^000000";
```
**→** **CRÍTICO:** Sempre verificar party PRIMEIRO  
**→** getcharid(1) retorna 0 se não está em party  
**→** Bloqueia acesso se solo

```javascript
if (!ispartymaster()) {
	mes "^FF0000Apenas o líder pode aceitar!^000000";
```
**→** **IMPORTANTE:** Apenas líder inicia quest de party  
**→** Evita conflitos e spam  
**→** Padrão em MMOs profissionais

```javascript
getpartymember .@party_id, 0;

for (.@i = 0; .@i < $@partymembercount; .@i++) {
	if (attachrid($@partymemberaid[.@i])) {
		setquest 61300;
```
**→** **PATTERN ESSENCIAL:** Dar quest para TODOS os membros  
**→** getpartymember preenche arrays globais  
**→** attachrid() para executar comando em cada membro  
**→** **SEMPRE** fazer attachrid(getcharid(3)) depois!

---

### Exemplo 2: Avançado - Party Quest com Roles

**Objetivo:** Quest que requer composição específica (Tank/Healer/DPS).

```javascript
//═══════════════════════════════════════════════════════════
// PARTY QUEST COM ROLES (ID: 61301)
//═══════════════════════════════════════════════════════════

prontera,155,150,4	script	Role Party Quest	4_F_SISTER	{
	mes "[Quest de Roles]";
	
	.@status = checkquest(61301);
	
	if (.@status == -1) {
		// ═══════════════════════════════════════
		// VALIDAR PARTY E COMPOSIÇÃO
		// ═══════════════════════════════════════
		
		.@party_id = getcharid(1);
		
		if (.@party_id == 0) {
			mes "Precisa de party!";
			close;
		}
		
		mes "Party Quest com Roles!";
		mes " ";
		mes "^0000FFComposição necessária:^000000";
		mes "• 1+ Tank (Swordman/Knight/Crusader)";
		mes "• 1+ Healer (Acolyte/Priest/Monk)";
		mes "• 1+ DPS (qualquer outra classe)";
		next;
		
		// ─────────────────────────────────
		// VERIFICAR COMPOSIÇÃO
		// ─────────────────────────────────
		
		getpartymember .@party_id, 0;
		
		.@tank = 0;
		.@healer = 0;
		.@dps = 0;
		
		for (.@i = 0; .@i < $@partymembercount; .@i++) {
			if (attachrid($@partymemberaid[.@i])) {
				// Tank
				if (Class == Job_Swordman || Class == Job_Knight || Class == Job_Crusader) {
					.@tank++;
					
				// Healer
				} else if (Class == Job_Acolyte || Class == Job_Priest || Class == Job_Monk) {
					.@healer++;
					
				// DPS
				} else {
					.@dps++;
				}
			}
		}
		
		attachrid(getcharid(3));
		
		mes "Composição atual:";
		mes "━━━━━━━━━━━━━━━━━━━━";
		mes "Tanks: " + (.@tank ? "^00FF00" + .@tank + "^000000" : "^FF00000^000000");
		mes "Healers: " + (.@healer ? "^00FF00" + .@healer + "^000000" : "^FF00000^000000");
		mes "DPS: " + (.@dps ? "^00FF00" + .@dps + "^000000" : "^FF00000^000000");
		next;
		
		if (.@tank < 1 || .@healer < 1 || .@dps < 1) {
			mes "^FF0000Composição inválida!^000000";
			mes " ";
			mes "Precisam de todos os roles!";
			mes " ";
			mes "Recrute:";
			if (.@tank < 1) mes "• ^FF0000Tank^000000";
			if (.@healer < 1) mes "• ^FF0000Healer^000000";
			if (.@dps < 1) mes "• ^FF0000DPS^000000";
			close;
		}
		
		mes "^00FF00Composição válida!^000000";
		mes "Perfeito para trabalho em equipe!";
		next;
		
		if (!ispartymaster()) {
			mes "Apenas o líder pode aceitar!";
			close;
		}
		
		if (select("Aceitar:Recusar") == 2) {
			mes "Voltem depois!";
			close;
		}
		
		// Dar quest para todos
		getpartymember .@party_id, 0;
		
		for (.@i = 0; .@i < $@partymembercount; .@i++) {
			if (attachrid($@partymemberaid[.@i])) {
				setquest 61301;
				@role_quest_contribution = 0;
			}
		}
		
		attachrid(getcharid(3));
		
		announce "━━ Role Party Quest iniciada! ━━", bc_party | bc_blue;
		
		close;
	}
	
	// ═══════════════════════════════════════
	// EM PROGRESSO
	// ═══════════════════════════════════════
	
	if (.@status == 0 || .@status == 1) {
		mes "Role Party Quest em progresso!";
		mes " ";
		mes "Sua contribuição: ^0000FF" + @role_quest_contribution + "^000000 pontos";
		next;
		
		// ─────────────────────────────────
		// CALCULAR CONTRIBUIÇÃO TOTAL DA PARTY
		// ─────────────────────────────────
		
		.@party_id = getcharid(1);
		getpartymember .@party_id, 0;
		
		.@total_contribution = 0;
		
		for (.@i = 0; .@i < $@partymembercount; .@i++) {
			if (attachrid($@partymemberaid[.@i])) {
				.@total_contribution += @role_quest_contribution;
			}
		}
		
		attachrid(getcharid(3));
		
		mes "Contribuição total da party:";
		mes "^FFFF00" + .@total_contribution + "/100^000000 pontos";
		next;
		
		if (.@total_contribution < 100) {
			mes "Continuem trabalhando juntos!";
			mes " ";
			mes "^808080Tanks: +1 por kill^000000";
			mes "^808080Healers: +2 por kill^000000";
			mes "^808080DPS: +1 por kill^000000";
			close;
		}
		
		// ✓ OBJETIVO COMPLETO!
		
		mes "^00FF00OBJETIVO COMPLETO!^000000";
		mes "Excelente trabalho em equipe!";
		next;
		
		// ─────────────────────────────────
		// RECOMPENSAS BASEADAS EM CONTRIBUIÇÃO
		// ─────────────────────────────────
		
		.@my_percent = @role_quest_contribution * 100 / .@total_contribution;
		.@exp = 100000 * .@my_percent / 100;
		
		getexp .@exp, .@exp / 2;
		getitem 512, 30;
		
		completequest 61301;
		@role_quest_contribution = 0;
		
		mes "^00FF00Quest completa!^000000";
		mes " ";
		mes "Sua contribuição: ^0000FF" + .@my_percent + "%^000000";
		mes "Sua EXP: ^00FF00" + .@exp + "^000000";
		
		announce "━━ Role Party Quest completa! ━━", bc_party | bc_green;
		
		close;
	}
	
	// ═══════════════════════════════════════
	// COMPLETA
	// ═══════════════════════════════════════
	
	if (.@status == 2) {
		mes "Quest já completa!";
		close;
	}
}

// Sistema de contribuição por role
-	script	RoleQuestContribution	-1,{
end;

OnNPCKillEvent:
	if (checkquest(61301) != 1 && checkquest(61301) != 0) end;
	
	// Contribuição baseada em classe
	if (Class == Job_Swordman || Class == Job_Knight || Class == Job_Crusader) {
		// Tank: +1 por morte
		@role_quest_contribution += 1;
		
	} else if (Class == Job_Acolyte || Class == Job_Priest || Class == Job_Monk) {
		// Healer: +2 por morte (mais difícil para eles)
		@role_quest_contribution += 2;
		
	} else {
		// DPS: +1 por morte
		@role_quest_contribution += 1;
	}
	
	if (@role_quest_contribution % 5 == 0) {
		dispbottom "Contribuição: " + @role_quest_contribution;
	}
	
	end;
}
```

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Não Validar Party

```javascript
// ✗ PROBLEMA:
setquest 61300;
// Sem verificar se está em party!
```

```javascript
// ✓ CORRETO:
if (getcharid(1) == 0) {
	mes "^FF0000Precisa de party!^000000";
	close;
}
setquest 61300;
```

---

### Erro 2: Esquecer attachrid Final

```javascript
// ✗ PROBLEMA:
for (.@i = 0; .@i < $@partymembercount; .@i++) {
	attachrid($@partymemberaid[.@i]);
	setquest 61300;
}
// Sem attachrid(getcharid(3)) no final!
```

```javascript
// ✓ CORRETO:
for (.@i = 0; .@i < $@partymembercount; .@i++) {
	attachrid($@partymemberaid[.@i]);
	setquest 61300;
}
attachrid(getcharid(3));  // CRÍTICO!
```

---

### Erro 3: Progresso Não Sincronizado

```javascript
// ✗ PROBLEMA:
@kills++;
// Apenas o player que matou incrementa!
```

```javascript
// ✓ CORRETO:
// Incrementar para TODA a party
getpartymember .@party_id, 0;
for (.@i = 0; .@i < $@partymembercount; .@i++) {
	if (attachrid($@partymemberaid[.@i])) {
		@kills++;
	}
}
attachrid(getcharid(3));
```

---

## 🎮 Exercícios Práticos

### Desafio 1: Básico - Party Quest 4+ membros

**Objetivo:** Quest básica de party

**Requisitos:**
- Mínimo 4 membros
- Progresso compartilhado
- Validação de party
- Apenas líder aceita

---

### Desafio 2: Intermediário - Dungeon Party

**Objetivo:** Party entra em dungeon

**Requisitos:**
- Warp toda party
- Objectives dentro do dungeon
- Boss final
- Warp de volta ao completar

---

### Desafio 3: Avançado - Cooperation Quest

**Objetivo:** Quest que falha se alguém morrer

**Requisitos:**
- Ninguém pode morrer
- Todos devem completar objetivo individual
- Sincronização total
- Falha para TODOS se um morrer

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **getcharid(1)** - verificar party  
✅ **getpartysize** - contar membros  
✅ **getpartymember** - listar membros  
✅ **ispartymaster()** - verificar líder  
✅ **attachrid** pattern para party  
✅ Validação de composição (roles)  
✅ Progresso compartilhado  
✅ **warpparty** para dungeons  

### Checklist de Verificação

- [ ] Sei validar party?
- [ ] Entendo attachrid pattern?
- [ ] Posso sincronizar progresso?
- [ ] Sei validar roles?
- [ ] Lembro attachrid final?

---

## 🔗 Próximos Passos

**Próxima Aula:** [Repeatable Quests - Sistemas de Repetição](aula-14-repeatable.md)

Na próxima aula você aprenderá:
- Daily/Weekly quests
- Cooldown systems
- Quest limitadas
- Streak bonus
- Quest board

**Prepare-se para:** Criar quests com replay value!

---

**[→ Próxima Aula: Repeatable Quests](aula-14-repeatable.md)**

[← Aula Anterior: Quest Chains](aula-12-quest-chains.md) | [Voltar ao Módulo 7](README.md) | [📚 Índice Geral](../README.md)
