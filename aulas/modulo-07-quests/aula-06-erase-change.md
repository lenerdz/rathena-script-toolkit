# Aula 06: erasequest e changequest - Gestão do Ciclo de Vida

## 🎯 Objetivo da Aula

Dominar `erasequest` e `changequest` para controlar completamente o ciclo de vida das quests: cancelar, resetar, trocar e gerenciar falhas.

**Duração estimada:** 1h 45min  
**Nível:** Intermediário  
**Pré-requisito:** Aulas 01-05 completas

---

## 📖 Por Que Isso Importa?

Nem toda quest termina bem! Players cancelam, falham por tempo, ou escolhem caminhos diferentes:

**Sem gerenciamento:**
- ❌ Quests "presas" no log
- ❌ Impossível refazer
- ❌ Sem quest chains
- ❌ Experiência frustrante

**Com gerenciamento profissional:**
- ✅ Cancelamento limpo
- ✅ Reset de daily/weekly
- ✅ Quest chains fluidas
- ✅ Retry após falha
- ✅ Múltiplos caminhos

### Analogia do Mundo Real

```
Sem Gerenciamento:          Com Gerenciamento:
┌────────────────────┐      ┌──────────────────────────┐
│ Tarefa falhou      │      │ Tarefa falhou?           │
│ → Presa para sempre│  VS  │ → "Retry" ou "Cancelar"  │
│ → Sem segunda chance│     │ → "Mudar para outra"     │
└────────────────────┘      │ → Liberdade total!       │
                            └──────────────────────────┘
```

**erasequest/changequest** = Controle total sobre as quests!

---

## 💡 Comandos Principais

### erasequest - Remover Quest

```javascript
erasequest <quest_id>;

// Remove quest COMPLETAMENTE do log
// Quest volta para status -1 (não iniciada)
// Player pode fazer novamente do zero
```

### changequest - Trocar Quest

```javascript
changequest <old_quest>, <new_quest>;

// Troca uma quest por outra
// Remove old_quest, adiciona new_quest
// Útil para: chains, variações, progressão
```

---

## 📝 erasequest vs completequest

### Tabela Comparativa

| Aspecto | erasequest | completequest |
|---------|-----------|---------------|
| **Uso** | Cancelar/remover | Finalizar com sucesso |
| **Efeito** | Quest desaparece (volta a -1) | Quest fica como completa (2) |
| **Refazer?** | Sim, do zero | Não (a menos que erase) |
| **Daily** | Usado em reset | Não reseta |

### Visualização

```
FLUXO COM completequest:
════════════════════════
setquest → [Ativa] → completequest → [Completa] → Não pode refazer

FLUXO COM erasequest:
═══════════════════
setquest → [Ativa] → erasequest → [Removida] → Pode refazer!
```

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Básico - Quest Cancelável

**Objetivo:** Quest que player pode cancelar.

```javascript
prontera,150,150,4	script	Cancellable Quest	4_M_BARBER	{
	mes "[Quest Cancelável]";
	
	.@status = checkquest(60500);
	
	if (.@status == -1) {
		// ═══════════════════════════════════════
		// OFERECER QUEST
		// ═══════════════════════════════════════
		
		mes "Quest com cancelamento!";
		mes " ";
		mes "^FFD700Objetivo:^000000";
		mes "• Coletar 50 Jellopy";
		mes " ";
		mes "^00FF00Pode cancelar a qualquer momento!^000000";
		next;
		
		if (select("Aceitar:Recusar") == 2) {
			mes "Volte quando quiser!";
			close;
		}
		
		setquest 60500;
		
		mes "^00FF00Quest aceita!^000000";
		close;
	}
	
	// ═══════════════════════════════════════
	// EM PROGRESSO
	// ═══════════════════════════════════════
	
	if (.@status == 0 || .@status == 1) {
		mes "Quest em progresso!";
		next;
		
		mes "[Menu]";
		next;
		
		switch (select("Ver Progresso:Entregar:^FF0000Cancelar Quest^000000")) {
		case 1:  // Ver progresso
			.@count = countitem(909);
			
			mes "Jellopy: " + .@count + "/50";
			close;
			
		case 2:  // Entregar
			if (countitem(909) < 50) {
				mes "Preciso de 50 Jellopy!";
				mes "Você tem: " + countitem(909);
				close;
			}
			
			delitem 909, 50;
			getexp 10000, 5000;
			
			completequest 60500;
			
			mes "^00FF00Quest completa!^000000";
			close;
			
		case 3:  // Cancelar
			mes "^FF0000Tem CERTEZA?^000000";
			mes "Todo o progresso será perdido!";
			next;
			
			if (select("Sim, cancelar:Não") == 2) {
				mes "Continue então!";
				close;
			}
			
			// ─────────────────────────────────
			// REMOVER QUEST
			// ─────────────────────────────────
			
			erasequest 60500;
			
			mes "^FF0000Quest cancelada!^000000";
			mes " ";
			mes "Pode aceitar novamente";
			mes "quando quiser!";
			close;
		}
	}
	
	// ═══════════════════════════════════════
	// COMPLETA
	// ═══════════════════════════════════════
	
	if (.@status == 2) {
		mes "Quest já completa!";
		mes "Obrigado pela ajuda!";
		close;
	}
}
```

---

### Exemplo 2: Intermediário - Daily Quest com Reset

**Objetivo:** Quest diária que reseta com erasequest.

```javascript
//═══════════════════════════════════════════════════════════
// DAILY QUEST COM RESET AUTOMÁTICO
//═══════════════════════════════════════════════════════════

prontera,155,150,4	script	Daily Resetter	4_F_SISTER	{
	mes "[Daily Quest]";
	
	.@status = checkquest(60501);
	.@time = checkquest(60501, PLAYTIME);
	
	if (.@status == -1) {
		// ═══════════════════════════════════════
		// PRIMEIRA VEZ
		// ═══════════════════════════════════════
		
		mes "Daily quest disponível!";
		mes " ";
		mes "^FFD700Objetivo:^000000";
		mes "• Matar 30 Porings";
		mes " ";
		mes "^0000FFReset: Diário (00:00)^000000";
		next;
		
		if (select("Aceitar:Não") == 2) {
			mes "Volte amanhã!";
			close;
		}
		
		setquest 60501;
		
		mes "^00FF00Daily quest aceita!^000000";
		close;
	}
	
	// ═══════════════════════════════════════
	// VERIFICAR COOLDOWN
	// ═══════════════════════════════════════
	
	if (.@time == 2) {
		mes "^FF0000Daily já completa hoje!^000000";
		mes " ";
		mes "Volte amanhã para fazer novamente!";
		mes " ";
		mes "^808080(Reset automático às 00:00)^000000";
		close;
	}
	
	// ═══════════════════════════════════════
	// EM PROGRESSO
	// ═══════════════════════════════════════
	
	if (.@status == 0 || .@status == 1) {
		mes "Como está a caçada diária?";
		next;
		
		.@hunt = checkquest(60501, HUNTING);
		
		if (.@hunt == 2) {
			// COMPLETO!
			
			mes "^00FF00Perfeito!^000000";
			mes "Daily completa!";
			next;
			
			// Recompensa
			getexp 5000, 2500;
			getitem 512, 10;
			
			// ─────────────────────────────────
			// RESET PARA COOLDOWN DIÁRIO
			// ─────────────────────────────────
			
			erasequest 60501;   // Remove atual
			setquest 60501;     // Adiciona com cooldown
			
			mes "^00FF00Recompensas recebidas!^000000";
			mes " ";
			mes "Volte ^0000FFamanhã^000000 para";
			mes "fazer novamente!";
			
			announce "━━ Daily Quest completa! ━━", bc_self | bc_green;
			
		} else {
			mes "Continue caçando!";
			mes " ";
			mes "Progresso: Veja em Alt+U";
			next;
			
			mes "[Cancelar Daily?]";
			mes "Quer cancelar a daily?";
			next;
			
			if (select("Não:Sim, cancelar") == 2) {
				erasequest 60501;
				
				mes "^FF0000Daily cancelada!^000000";
				mes "Pode refazer depois.";
			}
		}
		
		close;
	}
	
	// ═══════════════════════════════════════
	// COMPLETA
	// ═══════════════════════════════════════
	
	if (.@status == 2) {
		mes "Daily já completa!";
		mes "Volte amanhã!";
		close;
	}
}
```

---

## 🔍 Análise Linha por Linha (Daily Reset)

```javascript
erasequest 60501;
setquest 60501;
```
**→** **PADRÃO DAILY:** Erase + Set  
**→** Remove quest atual  
**→** Adiciona novamente COM cooldown  
**→** Cooldown definido no quest_db.yml (TimeLimit)

---

### Exemplo 3: Avançado - Quest Chain com changequest

**Objetivo:** Chain fluida mudando entre quests.

```javascript
//═══════════════════════════════════════════════════════════
// QUEST CHAIN COM changequest (IDs: 60510, 60511, 60512)
//═══════════════════════════════════════════════════════════

prontera,160,150,4	script	Chain Master	4_M_SAGE_C	{
	mes "[Mestre da Chain]";
	
	// ═══════════════════════════════════════
	// VERIFICAR QUAL QUEST ESTÁ ATIVA
	// ═══════════════════════════════════════
	
	.@q1 = checkquest(60510);
	.@q2 = checkquest(60511);
	.@q3 = checkquest(60512);
	
	// ═══════════════════════════════════════
	// QUEST 1: INÍCIO
	// ═══════════════════════════════════════
	
	if (.@q1 == -1) {
		mes "^0000FF【 Capítulo 1 de 3 】^000000";
		mes " ";
		mes "Mate 10 Porings!";
		next;
		
		if (select("Aceitar:Recusar") == 2) {
			mes "Volte depois!";
			close;
		}
		
		setquest 60510;
		
		mes "^00FF00Capítulo 1 iniciado!^000000";
		close;
	}
	
	if (.@q1 == 0 || .@q1 == 1) {
		.@hunt = checkquest(60510, HUNTING);
		
		if (.@hunt == 2) {
			mes "^0000FF【 Capítulo 1 】^000000";
			mes "^00FF00Completo!^000000";
			next;
			
			getexp 5000, 2500;
			
			// ─────────────────────────────────
			// MUDAR PARA PRÓXIMA QUEST
			// ─────────────────────────────────
			
			changequest 60510, 60511;
			
			mes "^00FF00Capítulo 2 desbloqueado!^000000";
			mes " ";
			mes "Próximo objetivo:";
			mes "• Coletar 30 Jellopy";
			
		} else {
			mes "Continue no Capítulo 1!";
			mes "Mate 10 Porings!";
		}
		
		close;
	}
	
	// ═══════════════════════════════════════
	// QUEST 2: COLETA
	// ═══════════════════════════════════════
	
	if (.@q2 == 0 || .@q2 == 1) {
		mes "^0000FF【 Capítulo 2 de 3 】^000000";
		mes " ";
		mes "Colete 30 Jellopy!";
		next;
		
		.@count = countitem(909);
		
		if (.@count < 30) {
			mes "Jellopy: " + .@count + "/30";
			mes "Continue coletando!";
			close;
		}
		
		delitem 909, 30;
		getexp 10000, 5000;
		
		// ─────────────────────────────────
		// MUDAR PARA QUEST FINAL
		// ─────────────────────────────────
		
		changequest 60511, 60512;
		
		mes "^00FF00Capítulo 2 completo!^000000";
		mes " ";
		mes "^FF0000Capítulo final desbloqueado!^000000";
		close;
	}
	
	// ═══════════════════════════════════════
	// QUEST 3: FINAL COM ESCOLHA
	// ═══════════════════════════════════════
	
	if (.@q3 == 0 || .@q3 == 1) {
		mes "^FF0000【 Capítulo 3 (FINAL) 】^000000";
		mes " ";
		mes "Escolha seu caminho!";
		mes " ";
		mes "^0000FFA. Caminho do Guerreiro^000000";
		mes "   • Mate 50 monstros";
		mes "   • Recompensa: Espada";
		mes " ";
		mes "^00FF00B. Caminho do Sábio^000000";
		mes "   • Colete 100 itens";
		mes "   • Recompensa: Cajado";
		next;
		
		mes "[Escolha Final]";
		mes "Qual caminho seguir?";
		
		.@choice = select("Guerreiro:Sábio");
		
		if (.@choice == 1) {
			// Caminho Guerreiro
			mes "^0000FFCaminho do Guerreiro escolhido!^000000";
			next;
			
			// Verificar se matou 50 mobs (manual)
			if (@quest_chain_warrior_kills < 50) {
				mes "Mate 50 monstros!";
				mes "Mortos: " + @quest_chain_warrior_kills + "/50";
				close;
			}
			
			// Recompensa Guerreiro
			getexp 50000, 25000;
			getitem 1101, 1;  // Espada
			
			completequest 60512;
			@quest_chain_warrior_kills = 0;
			
			mes "^FF0000CAMINHO GUERREIRO COMPLETO!^000000";
			
		} else {
			// Caminho Sábio
			mes "^00FF00Caminho do Sábio escolhido!^000000";
			next;
			
			if (countitem(909) < 100) {
				mes "Colete 100 itens!";
				mes "Jellopy: " + countitem(909) + "/100";
				close;
			}
			
			// Recompensa Sábio
			delitem 909, 100;
			getexp 50000, 25000;
			getitem 1601, 1;  // Cajado
			
			completequest 60512;
			
			mes "^00FF00CAMINHO SÁBIO COMPLETO!^000000";
		}
		
		announce "━━ Quest Chain completa! ━━", bc_self | bc_blue;
		
		close;
	}
	
	// ═══════════════════════════════════════
	// JÁ COMPLETA
	// ═══════════════════════════════════════
	
	if (.@q3 == 2) {
		mes "^00FF00Quest Chain completa!^000000";
		mes "Parabéns pelo caminho escolhido!";
		close;
	}
	
	// Fallback
	mes "Nenhuma quest disponível!";
	close;
}

// Tracker para caminho guerreiro
-	script	ChainWarriorTracker	-1,{
end;

OnNPCKillEvent:
	if (checkquest(60512) == 1) {
		@quest_chain_warrior_kills++;
		
		if (@quest_chain_warrior_kills <= 50) {
			dispbottom "Caminho Guerreiro: " + @quest_chain_warrior_kills + "/50";
		}
		
		if (@quest_chain_warrior_kills >= 50) {
			announce "Objetivo de caça completo! Volte ao NPC!", bc_self | bc_blue;
		}
	}
	
	end;
}
```

---

## 🎯 Casos de Uso Comuns

### Caso 1: Quest Falhada por Tempo

```javascript
.@time = checkquest(60500, PLAYTIME);

if (.@time == 1) {
	// Tempo expirou!
	mes "^FF0000Tempo esgotado!^000000";
	mes "Quest falhou!";
	next;
	
	mes "Quer tentar novamente?";
	
	if (select("Sim:Não") == 1) {
		erasequest 60500;
		setquest 60500;  // Recomeçar
		
		mes "Nova tentativa iniciada!";
	} else {
		erasequest 60500;
		
		mes "Quest cancelada!";
	}
}
```

### Caso 2: Trocar de Caminho

```javascript
// Player quer mudar de guerreiro para mago
if (checkquest(60510) == 1) {  // Quest guerreiro ativa
	mes "Quer mudar para o caminho mago?";
	
	if (select("Sim:Não") == 1) {
		erasequest 60510;
		setquest 60520;  // Quest mago
		
		mes "Mudou de caminho!";
	}
}
```

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Usar erasequest Sem Confirmação

```javascript
// ✗ PROBLEMA:
erasequest 60500;  // Sem perguntar!
```

```javascript
// ✓ CORRETO:
mes "Tem certeza?";
if (select("Sim:Não") == 1) {
	erasequest 60500;
}
```

---

### Erro 2: Confundir Usos

```javascript
// ✗ PROBLEMA:
completequest 60501;  // Daily não reseta!
```

```javascript
// ✓ CORRETO (Daily):
erasequest 60501;
setquest 60501;  // Reset com cooldown
```

---

### Erro 3: changequest para Quest Incompatível

```javascript
// ✗ PROBLEMA:
changequest 60500, 999999;  // Quest não existe!
```

```javascript
// ✓ CORRETO:
if (checkquest(60500) == 1) {
	changequest 60500, 60501;  // Quest válida
}
```

---

## 🎮 Exercícios Práticos

### Desafio 1: Básico - Quest com Cancelamento

**Objetivo:** Quest que pode ser cancelada

**Requisitos:**
- Botão de cancelar
- Confirmação
- Pode refazer após cancelar

---

### Desafio 2: Intermediário - Weekly Quest

**Objetivo:** Quest que reseta toda semana

**Requisitos:**
- Reset com erasequest + setquest
- Verificar dia da semana
- Cooldown até próxima semana

---

### Desafio 3: Avançado - Quest com 3 Caminhos

**Objetivo:** Chain com 3 caminhos usando changequest

**Requisitos:**
- Quest inicial comum
- changequest para 3 quests diferentes
- Cada caminho com recompensa única
- Não pode voltar atrás

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **erasequest** - remove quest totalmente  
✅ **changequest** - troca quests  
✅ Diferença entre erase e complete  
✅ Daily reset pattern: erase + set  
✅ Quest chains com changequest  
✅ Cancelamento limpo  
✅ Retry após falha  
✅ Múltiplos caminhos  

### Checklist de Verificação

- [ ] Sei quando usar erasequest?
- [ ] Entendo diferença vs completequest?
- [ ] Posso fazer daily reset?
- [ ] Sei usar changequest para chains?
- [ ] Lembro de confirmar cancelamento?

---

## 🔗 Próximos Passos

**Próxima Aula:** [Quest Objectives - Objetivos Múltiplos](aula-07-objectives.md)

Na próxima aula você aprenderá:
- Quests com múltiplos objetivos
- Objectives opcionais (bônus)
- Objectives sequenciais
- Objectives paralelos
- Objectives condicionais

**Prepare-se para:** Criar quests complexas de verdade!

---

**[→ Próxima Aula: Quest Objectives](aula-07-objectives.md)**

[← Aula Anterior: checkquest Avançado](aula-05-checkquest.md) | [Voltar ao Módulo 7](README.md) | [📚 Índice Geral](../README.md)
