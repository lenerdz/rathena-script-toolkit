# Aula 12: Quest Chains - Cadeias de Quests Narrativas

## 🎯 Objetivo da Aula

Dominar a criação de cadeias de quests interconectadas com narrativa progressiva, ramificações e sistemas épicos de storytelling.

**Duração estimada:** 2h  
**Nível:** Avançado  
**Pré-requisito:** Aulas 01-11 completas

---

## 📖 Por Que Isso Importa?

Quest chains são a **espinha dorsal** da narrativa em MMOs! Transformam quests isoladas em experiências épicas:

**Quests isoladas:**
- ⚠️ Sem contexto
- ⚠️ Falta de progressão
- ⚠️ Baixo engagement
- ⚠️ Sem emoção

**Quest chains profissionais:**
- ✅ Narrativa envolvente
- ✅ Sensação de conquista
- ✅ Progressão clara
- ✅ Experiência cinematográfica
- ✅ Players investem emocionalmente!

### Analogia do Mundo Real

```
QUESTS ISOLADAS:             QUEST CHAIN:
┌────────────────────┐      ┌──────────────────────────┐
│ Quest A (fim)      │      │ CAPÍTULO 1: O Começo     │
│ Quest B (fim)      │  VS  │    ↓                     │
│ Quest C (fim)      │      │ CAPÍTULO 2: O Desafio    │
│                    │      │    ↓                     │
│ Sem conexão        │      │ CAPÍTULO 3: O Clímax     │
└────────────────────┘      │ → JORNADA ÉPICA!         │
                            └──────────────────────────┘
```

**Quest chains** = Narrativas épicas que players lembram!

---

## 💡 Tipos de Quest Chains

```
TIPOS DE CADEIAS:
═════════════════

1. LINEAR
   → A → B → C → D → Final
   → Ordem fixa
   → Narrativa simples

2. RAMIFICADA
   → A → [B1 ou B2 ou B3] → Final
   → Escolhas do player
   → Múltiplos caminhos

3. PARALELA
   → A → [B + C + D] → Final
   → Ordem livre
   → Progresso simultâneo

4. CONDICIONAL
   → A → [Se X então B, senão C] → Final
   → Baseado em classe/escolhas
   → Dinâmica

5. ÉPICA
   → Combinação de todos acima
   → Múltiplos capítulos
   → Sistema completo
```

### Anatomia de uma Quest Chain

```
ESTRUTURA BÁSICA:
═════════════════

Capítulo 1: INTRODUÇÃO
   ↓
   → Apresentar contexto
   → Estabelecer conflito
   → Motivar player
   ↓
Capítulo 2: DESENVOLVIMENTO
   ↓
   → Aumentar desafio
   → Aprofundar história
   → Criar tensão
   ↓
Capítulo 3: CLÍMAX
   ↓
   → Maior desafio
   → Decisões críticas
   → Momento épico
   ↓
Capítulo 4: RESOLUÇÃO
   ↓
   → Resolver conflito
   → Recompensas épicas
   → Conclusão satisfatória
```

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Intermediário - Quest Chain Linear (3 Capítulos)

**Objetivo:** Chain simples com narrativa progressiva.

```javascript
//═══════════════════════════════════════════════════════════
// QUEST CHAIN LINEAR: A Lenda do Guerreiro (IDs: 61200-61202)
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Mestre de Armas	4_M_JOB_KNIGHT1	{
	mes "[Mestre de Armas]";
	
	// ═══════════════════════════════════════
	// VERIFICAR PROGRESSO DA CHAIN
	// ═══════════════════════════════════════
	
	.@ch1 = checkquest(61200);
	.@ch2 = checkquest(61201);
	.@ch3 = checkquest(61202);
	
	// ═══════════════════════════════════════
	// CAPÍTULO 1: O COMEÇO
	// ═══════════════════════════════════════
	
	if (.@ch1 == -1) {
		mes "^0000FF━━━━━━━━━━━━━━━━━━━━^000000";
		mes "^FF0000A LENDA DO GUERREIRO^000000";
		mes "^0000FF━━━━━━━━━━━━━━━━━━━━^000000";
		next;
		
		mes "Jovem aventureiro...";
		mes "Você tem o espírito de um guerreiro?";
		next;
		
		mes "^0000FFCapítulo 1: O Começo^000000";
		mes " ";
		mes "Todo herói precisa começar em algum lugar.";
		mes "Prove seu valor inicial!";
		mes " ";
		mes "^FFFF00Objetivo:^000000";
		mes "• Matar 20 Porings";
		next;
		
		if (select("Aceitar Destino:Recusar") == 2) {
			mes "A jornada aguarda...";
			close;
		}
		
		setquest 61200;
		
		mes "^00FF00Capítulo 1 iniciado!^000000";
		mes "Que sua jornada comece!";
		close;
	}
	
	// ─────────────────────────────────
	// VERIFICAR SE CAP 1 ESTÁ EM PROGRESSO
	// ─────────────────────────────────
	
	if (.@ch1 == 0 || .@ch1 == 1) {
		.@hunt = checkquest(61200, HUNTING);
		
		if (.@hunt != 2) {
			mes "^0000FFCapítulo 1: O Começo^000000";
			mes " ";
			mes "Continue sua caçada!";
			mes "Veja progresso em Alt+U";
			close;
		}
		
		// ✓ CAP 1 COMPLETO!
		
		mes "^00FF00Excelente trabalho!^000000";
		mes "Você provou seu valor inicial!";
		next;
		
		// Recompensas Cap 1
		getexp 10000, 5000;
		getitem 512, 10;
		
		completequest 61200;
		
		mes "^00FF00Capítulo 1 completo!^000000";
		mes " ";
		mes "Mas isso é apenas o começo...";
		close;
	}
	
	// ═══════════════════════════════════════
	// CAPÍTULO 2: O DESAFIO
	// ═══════════════════════════════════════
	
	if (.@ch1 == 2 && .@ch2 == -1) {
		mes "^0000FFCapítulo 2: O Desafio^000000";
		mes " ";
		mes "Você mostrou potencial...";
		mes "Agora enfrente um desafio maior!";
		next;
		
		mes "Monstros mais fortes aguardam!";
		mes " ";
		mes "^FFFF00Objetivo:^000000";
		mes "• Matar 30 Drops";
		mes "• Coletar 50 Jellopy";
		next;
		
		if (select("Aceitar:Recusar") == 2) {
			mes "Volte quando estiver pronto!";
			close;
		}
		
		setquest 61201;
		
		mes "^00FF00Capítulo 2 iniciado!^000000";
		mes "Mostre sua determinação!";
		close;
	}
	
	if (.@ch2 == 0 || .@ch2 == 1) {
		mes "^0000FFCapítulo 2: O Desafio^000000";
		mes " ";
		
		.@hunt = checkquest(61201, HUNTING);
		.@jellopy = countitem(909);
		
		// Mostrar progresso
		if (.@hunt == 2) {
			mes "^00FF00✓ 30 Drops mortos^000000";
			.@obj1 = 1;
		} else {
			mes "^FFFF00○ Mate 30 Drops^000000";
		}
		
		if (.@jellopy >= 50) {
			mes "^00FF00✓ 50 Jellopy coletados^000000";
			.@obj2 = 1;
		} else {
			mes "^FFFF00○ Jellopy: " + .@jellopy + "/50^000000";
		}
		
		next;
		
		if (!.@obj1 || !.@obj2) {
			mes "Continue sua jornada!";
			close;
		}
		
		// ✓ CAP 2 COMPLETO!
		
		mes "^00FF00Maravilhoso!^000000";
		mes "Sua força cresce a cada desafio!";
		next;
		
		// Consumir itens
		delitem 909, 50;
		
		// Recompensas Cap 2
		getexp 30000, 15000;
		getitem 512, 30;
		Zeny += 20000;
		
		completequest 61201;
		
		mes "^00FF00Capítulo 2 completo!^000000";
		mes " ";
		mes "A lenda continua...";
		close;
	}
	
	// ═══════════════════════════════════════
	// CAPÍTULO 3: O CONFRONTO FINAL
	// ═══════════════════════════════════════
	
	if (.@ch2 == 2 && .@ch3 == -1) {
		mes "^0000FF━━━━━━━━━━━━━━━━━━━━^000000";
		mes "^FF0000CAPÍTULO FINAL^000000";
		mes "^0000FF━━━━━━━━━━━━━━━━━━━━^000000";
		next;
		
		mes "Chegou a hora final!";
		mes "O teste derradeiro de um verdadeiro guerreiro!";
		next;
		
		mes "^FFFF00Objetivo Final:^000000";
		mes "• Derrotar 1 Baphomet Jr";
		mes "• Atingir Level 30";
		next;
		
		if (select("Aceitar Destino:Não estou pronto") == 2) {
			mes "Prepare-se melhor...";
			mes "O destino aguarda!";
			close;
		}
		
		setquest 61202;
		
		mes "^00FF00CAPÍTULO FINAL INICIADO!^000000";
		mes "Boa sorte, guerreiro!";
		close;
	}
	
	if (.@ch3 == 0 || .@ch3 == 1) {
		mes "^0000FFCONFRONTAR FINAL^000000";
		mes " ";
		
		.@boss = checkquest(61202, HUNTING);
		
		// Verificar progresso
		if (.@boss == 2) {
			mes "^00FF00✓ Baphomet Jr derrotado^000000";
			.@obj1 = 1;
		} else {
			mes "^FF0000✗ Derrote o Baphomet Jr^000000";
		}
		
		if (BaseLevel >= 30) {
			mes "^00FF00✓ Level 30 atingido^000000";
			.@obj2 = 1;
		} else {
			mes "^FF0000✗ Level: " + BaseLevel + "/30^000000";
		}
		
		next;
		
		if (!.@obj1 || !.@obj2) {
			mes "Complete todos os objetivos!";
			close;
		}
		
		// ✓ CHAIN COMPLETA!
		
		mes "^FF0000━━━━━━━━━━━━━━━━━━━━^000000";
		mes "^00FF00VITÓRIA!^000000";
		mes "^FF0000━━━━━━━━━━━━━━━━━━━━^000000";
		next;
		
		mes "Você venceu o desafio final!";
		mes "Você é um verdadeiro guerreiro!";
		next;
		
		// Recompensas épicas finais
		getexp 100000, 50000;
		getitem 512, 100;
		getitem 1101, 1;  // Espada Lendária
		Zeny += 100000;
		
		completequest 61202;
		
		mes "╔════════════════════════════════╗";
		mes "║  ✓ A LENDA DO GUERREIRO        ║";
		mes "║     COMPLETA!                  ║";
		mes "╠════════════════════════════════╣";
		mes "║  Você é uma lenda!             ║";
		mes "╚════════════════════════════════╝";
		
		announce "━━ " + strcharinfo(0) + " completou A Lenda do Guerreiro! ━━", bc_all | bc_blue;
		
		close;
	}
	
	// ═══════════════════════════════════════
	// CHAIN COMPLETA
	// ═══════════════════════════════════════
	
	if (.@ch3 == 2) {
		mes "Você completou a lenda!";
		mes "Obrigado, grande guerreiro!";
		close;
	}
}
```

---

## 🔍 Análise Linha por Linha (Chain System)

```javascript
.@ch1 = checkquest(61200);
.@ch2 = checkquest(61201);
.@ch3 = checkquest(61202);
```
**→** **CRÍTICO:** Verificar status de TODOS os capítulos  
**→** Permite decidir qual capítulo mostrar  
**→** Base do sistema de progressão

```javascript
if (.@ch1 == 2 && .@ch2 == -1) {
```
**→** **LÓGICA DE PREREQUISITO:**  
**→** Cap 1 completo (.@ch1 == 2) E Cap 2 não iniciado (.@ch2 == -1)  
**→** Só oferece próximo capítulo se anterior completo

```javascript
announce "━━ " + strcharinfo(0) + " completou A Lenda do Guerreiro! ━━", bc_all | bc_blue;
```
**→** **IMPORTANTE:** Announce global para feitos épicos  
**→** Cria senso de conquista e comunidade  
**→** Marketing para outros players!

---

### Exemplo 2: Avançado - Quest Chain com Ramificações (Escolhas)

**Objetivo:** Chain onde player escolhe um caminho.

```javascript
//═══════════════════════════════════════════════════════════
// QUEST CHAIN RAMIFICADA: Escolha seu Destino (IDs: 61210-61213)
//═══════════════════════════════════════════════════════════

prontera,155,150,4	script	Guia de Destinos	4_M_SAGE_C	{
	mes "[Guia de Destinos]";
	
	.@main = checkquest(61210);
	.@path_str = checkquest(61211);
	.@path_agi = checkquest(61212);
	.@path_int = checkquest(61213);
	
	// ═══════════════════════════════════════
	// QUEST PRINCIPAL: ESCOLHA
	// ═══════════════════════════════════════
	
	if (.@main == -1) {
		mes "^0000FF━━━━━━━━━━━━━━━━━━━━^000000";
		mes "^FF0000ESCOLHA SEU DESTINO^000000";
		mes "^0000FF━━━━━━━━━━━━━━━━━━━━^000000";
		next;
		
		mes "Jovem aventureiro...";
		mes "Três caminhos se abrem diante de você!";
		next;
		
		mes "Mas primeiro, prove seu valor!";
		mes " ";
		mes "^FFFF00Teste Inicial:^000000";
		mes "• Mate 50 monstros";
		next;
		
		if (select("Aceitar:Recusar") == 2) {
			mes "A escolha aguarda...";
			close;
		}
		
		setquest 61210;
		@destino_kills = 0;
		
		mes "^00FF00Quest aceita!^000000";
		mes "Prove seu valor!";
		close;
	}
	
	// ─────────────────────────────────
	// VERIFICAR PROGRESSO DO TESTE
	// ─────────────────────────────────
	
	if (.@main == 0 || .@main == 1) {
		mes "Teste Inicial em progresso!";
		mes " ";
		mes "Monstros: ^0000FF" + @destino_kills + "/50^000000";
		next;
		
		if (@destino_kills < 50) {
			mes "Continue caçando!";
			close;
		}
		
		// ✓ TESTE COMPLETO - OFERECER ESCOLHA
		
		mes "^00FF00Teste completo!^000000";
		mes "Você provou seu valor!";
		next;
		
		mes "^0000FFAgora escolha seu caminho:^000000";
		mes " ";
		mes "^FF0000【 CAMINHO DA FORÇA 】^000000";
		mes "• Quest mais difícil";
		mes "• Recompensa: Espada Poderosa";
		mes "• Foco em combate direto";
		mes " ";
		mes "^00FF00【 CAMINHO DA AGILIDADE 】^000000";
		mes "• Quest média";
		mes "• Recompensa: Armadura Leve";
		mes "• Foco em velocidade";
		mes " ";
		mes "^0000FF【 CAMINHO DA MAGIA 】^000000";
		mes "• Quest mágica";
		mes "• Recompensa: Cajado Místico";
		mes "• Foco em poder arcano";
		next;
		
		switch (select("^FF0000Força^000000:^00FF00Agilidade^000000:^0000FFMagia^000000")) {
			case 1:
				// Caminho STR
				changequest 61210, 61211;
				@destino_kills = 0;
				
				mes "^FF0000Você escolheu o Caminho da Força!^000000";
				mes " ";
				mes "^FFFF00Desafio:^000000";
				mes "• Mate 100 monstros";
				mes "• Atinja STR 50+";
				mes "• Vença em combate direto!";
				break;
				
			case 2:
				// Caminho AGI
				changequest 61210, 61212;
				@destino_kills = 0;
				
				mes "^00FF00Você escolheu o Caminho da Agilidade!^000000";
				mes " ";
				mes "^FFFF00Desafio:^000000";
				mes "• Mate 75 monstros";
				mes "• Atinja AGI 50+";
				mes "• Complete em 30 minutos!";
				@destino_start = gettimetick(2);
				break;
				
			case 3:
				// Caminho INT
				changequest 61210, 61213;
				@destino_kills = 0;
				
				mes "^0000FFVocê escolheu o Caminho da Magia!^000000";
				mes " ";
				mes "^FFFF00Desafio:^000000";
				mes "• Colete 100 itens mágicos";
				mes "• Atinja INT 50+";
				mes "• Domine o arcano!";
				break;
		}
		
		next;
		mes "^00FF00Seu destino foi escolhido!^000000";
		mes "Boa sorte!";
		close;
	}
	
	// ═══════════════════════════════════════
	// CAMINHO DA FORÇA
	// ═══════════════════════════════════════
	
	if (.@path_str == 0 || .@path_str == 1) {
		mes "^FF0000【 CAMINHO DA FORÇA 】^000000";
		mes " ";
		
		// Verificar progresso
		if (@destino_kills >= 100) {
			mes "^00FF00✓ 100 monstros mortos^000000";
			.@obj1 = 1;
		} else {
			mes "^FFFF00○ Monstros: " + @destino_kills + "/100^000000";
		}
		
		if (readparam(bStr) >= 50) {
			mes "^00FF00✓ STR 50+ atingido^000000";
			.@obj2 = 1;
		} else {
			mes "^FF0000✗ STR: " + readparam(bStr) + "/50^000000";
		}
		
		next;
		
		if (!.@obj1 || !.@obj2) {
			mes "Continue no caminho da força!";
			close;
		}
		
		// ✓ CAMINHO COMPLETO!
		
		mes "^FF0000Você dominou a FORÇA!^000000";
		next;
		
		getexp 200000, 100000;
		getitem 1101, 1;  // Espada
		Zeny += 150000;
		
		completequest 61211;
		@destino_kills = 0;
		
		mes "^00FF00CAMINHO DA FORÇA COMPLETO!^000000";
		mes "Espada Lendária recebida!";
		
		announce "━━ " + strcharinfo(0) + " dominou o Caminho da Força! ━━", bc_all | bc_red;
		
		close;
	}
	
	if (.@path_str == 2) {
		mes "Você completou o Caminho da Força!";
		mes "Guerreiro poderoso!";
		close;
	}
	
	// ═══════════════════════════════════════
	// CAMINHO DA AGILIDADE
	// ═══════════════════════════════════════
	
	if (.@path_agi == 0 || .@path_agi == 1) {
		.@elapsed = gettimetick(2) - @destino_start;
		
		if (.@elapsed > 1800) {
			mes "^FF0000Tempo esgotado!^000000";
			mes "O caminho da agilidade exige velocidade!";
			
			erasequest 61212;
			@destino_kills = 0;
			
			close;
		}
		
		.@remaining = 1800 - .@elapsed;
		.@min = .@remaining / 60;
		
		mes "^00FF00【 CAMINHO DA AGILIDADE 】^000000";
		mes "^FF0000Tempo: " + .@min + " minutos^000000";
		mes " ";
		
		if (@destino_kills >= 75) {
			mes "^00FF00✓ 75 monstros mortos^000000";
			.@obj1 = 1;
		} else {
			mes "^FFFF00○ Monstros: " + @destino_kills + "/75^000000";
		}
		
		if (readparam(bAgi) >= 50) {
			mes "^00FF00✓ AGI 50+ atingido^000000";
			.@obj2 = 1;
		} else {
			mes "^FF0000✗ AGI: " + readparam(bAgi) + "/50^000000";
		}
		
		next;
		
		if (!.@obj1 || !.@obj2) {
			mes "Continue rápido!";
			close;
		}
		
		// ✓ CAMINHO COMPLETO!
		
		mes "^00FF00Você dominou a AGILIDADE!^000000";
		next;
		
		getexp 175000, 87500;
		getitem 2301, 1;  // Armadura
		Zeny += 125000;
		
		completequest 61212;
		@destino_kills = 0;
		@destino_start = 0;
		
		mes "^00FF00CAMINHO DA AGILIDADE COMPLETO!^000000";
		mes "Armadura Veloz recebida!";
		
		announce "━━ " + strcharinfo(0) + " dominou o Caminho da Agilidade! ━━", bc_all | bc_green;
		
		close;
	}
	
	if (.@path_agi == 2) {
		mes "Você completou o Caminho da Agilidade!";
		mes "Guerreiro veloz!";
		close;
	}
	
	// ═══════════════════════════════════════
	// CAMINHO DA MAGIA
	// ═══════════════════════════════════════
	
	if (.@path_int == 0 || .@path_int == 1) {
		mes "^0000FF【 CAMINHO DA MAGIA 】^000000";
		mes " ";
		
		.@jellopy = countitem(909);
		
		if (.@jellopy >= 100) {
			mes "^00FF00✓ 100 itens mágicos coletados^000000";
			.@obj1 = 1;
		} else {
			mes "^FFFF00○ Itens: " + .@jellopy + "/100^000000";
		}
		
		if (readparam(bInt) >= 50) {
			mes "^00FF00✓ INT 50+ atingido^000000";
			.@obj2 = 1;
		} else {
			mes "^FF0000✗ INT: " + readparam(bInt) + "/50^000000";
		}
		
		next;
		
		if (!.@obj1 || !.@obj2) {
			mes "Continue no caminho arcano!";
			close;
		}
		
		// ✓ CAMINHO COMPLETO!
		
		mes "^0000FFVocê dominou a MAGIA!^000000";
		next;
		
		delitem 909, 100;
		
		getexp 175000, 87500;
		getitem 1601, 1;  // Cajado
		Zeny += 125000;
		
		completequest 61213;
		
		mes "^00FF00CAMINHO DA MAGIA COMPLETO!^000000";
		mes "Cajado Místico recebido!";
		
		announce "━━ " + strcharinfo(0) + " dominou o Caminho da Magia! ━━", bc_all | bc_blue;
		
		close;
	}
	
	if (.@path_int == 2) {
		mes "Você completou o Caminho da Magia!";
		mes "Mago poderoso!";
		close;
	}
}

// Tracker para quest ramificada
-	script	DestinoQuestTracker	-1,{
end;

OnNPCKillEvent:
	// Quest principal
	if (checkquest(61210) == 1 || checkquest(61210) == 0) {
		if (@destino_kills < 50) {
			@destino_kills++;
			
			if (@destino_kills % 10 == 0) {
				dispbottom "Teste: " + @destino_kills + "/50";
			}
		}
	}
	
	// Caminho STR
	if (checkquest(61211) == 1 || checkquest(61211) == 0) {
		if (@destino_kills < 100) {
			@destino_kills++;
			
			if (@destino_kills % 10 == 0) {
				dispbottom "Força: " + @destino_kills + "/100";
			}
		}
	}
	
	// Caminho AGI
	if (checkquest(61212) == 1 || checkquest(61212) == 0) {
		if (@destino_kills < 75) {
			@destino_kills++;
			
			if (@destino_kills % 10 == 0) {
				dispbottom "Agilidade: " + @destino_kills + "/75";
			}
		}
	}
	
	end;
}
```

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Prerequisitos Errados

```javascript
// ✗ PROBLEMA:
if (.@ch2 == -1) {
	// Não verifica se Cap 1 foi completo!
	setquest 61201;
}
```

```javascript
// ✓ CORRETO:
if (.@ch1 == 2 && .@ch2 == -1) {
	// Cap 1 completo E Cap 2 não iniciado
	setquest 61201;
}
```

---

### Erro 2: Narrativa Desconectada

```javascript
// ✗ PROBLEMA:
mes "Capítulo 2 iniciado!";
// Sem contexto do Cap 1
```

```javascript
// ✓ CORRETO:
mes "Após vencer o desafio inicial...";
mes "Um novo perigo surge!";
mes " ";
mes "^0000FFCapítulo 2: O Desafio^000000";
```

---

### Erro 3: Não Limpar Variáveis

```javascript
// ✗ PROBLEMA:
completequest 61200;
// @kills ainda tem valor antigo!
```

```javascript
// ✓ CORRETO:
completequest 61200;
@kills = 0;
@start_time = 0;
// Limpar TODAS as variáveis temporárias
```

---

## 🎮 Exercícios Práticos

### Desafio 1: Básico - Chain de 3 Capítulos

**Objetivo:** Chain linear simples

**Requisitos:**
- 3 capítulos sequenciais
- Narrativa conectada
- Prerequisitos corretos
- Recompensas crescentes

---

### Desafio 2: Intermediário - Chain com 2 Caminhos

**Objetivo:** Ramificação simples

**Requisitos:**
- Quest inicial
- 2 caminhos diferentes
- Recompensas únicas por caminho
- Feedback de escolha

---

### Desafio 3: Avançado - Chain Épica de 5 Capítulos

**Objetivo:** Sistema completo com ramificações

**Requisitos:**
- 5 capítulos
- Pelo menos 1 ramificação
- Sistema de pontos/progresso
- Título final ao completar
- Announce global

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **Quest chains lineares** (A→B→C)  
✅ **Chains ramificadas** (escolhas)  
✅ **Prerequisitos** (checkquest)  
✅ **changequest** para ramificações  
✅ Narrativa progressiva  
✅ Recompensas crescentes  
✅ **Announces épicos**  
✅ Tracking de múltiplos capítulos  

### Checklist de Verificação

- [ ] Sei criar chain linear?
- [ ] Entendo prerequisitos?
- [ ] Posso fazer ramificações?
- [ ] Narrativa conectada?
- [ ] Limpo variáveis entre capítulos?

---

## 🔗 Próximos Passos

**Próxima Aula:** [Party Quests - Quests em Grupo](aula-13-party-quests.md)

Na próxima aula você aprenderá:
- Quests para parties
- Validação de party
- Progresso compartilhado
- Roles (Tank/Healer/DPS)
- Dungeon quests

**Prepare-se para:** Criar experiências colaborativas!

---

**[→ Próxima Aula: Party Quests](aula-13-party-quests.md)**

[← Aula Anterior: Quest Requirements](aula-11-requirements.md) | [Voltar ao Módulo 7](README.md) | [📚 Índice Geral](../README.md)
