# Aula 02: if/else Aninhado - Condicionais Complexos

## 🎯 Objetivo da Aula

Dominar a criação de condicionais aninhados (nested conditionals) para validações complexas em múltiplos níveis, entendendo quando e como usar essa técnica, e aprendendo alternativas mais limpas quando apropriado.

**Duração estimada:** 1h 30min  
**Nível:** Intermediário  
**Pré-requisito:** Aula 01 (if/else básico)

---

## 📖 O Que São Condicionais Aninhados?

Condicionais aninhados são **if dentro de if** - quando você precisa fazer verificações **em camadas**, onde cada nível depende do anterior.

### Analogia do Mundo Real

```
PORTÃO DE SEGURANÇA MULTINÍVEL:

Portão 1: Tem ID?
    ├─ NÃO → Bloqueado ❌
    └─ SIM → Passa para Portão 2
               │
               Portão 2: ID é válido?
                   ├─ NÃO → Bloqueado ❌
                   └─ SIM → Passa para Portão 3
                              │
                              Portão 3: Está autorizado hoje?
                                  ├─ NÃO → Bloqueado ❌
                                  └─ SIM → ACESSO LIBERADO ✅
```

**Cada nível só é testado SE o anterior passou!**

---

## 💡 Estrutura de Aninhamento

### Aninhamento Simples (2 Níveis)

```javascript
if (CONDIÇÃO_1) {
	// Passou condição 1
	
	if (CONDIÇÃO_2) {
		// Passou condição 1 E 2
		// EXECUTA AQUI
	}
	else {
		// Passou 1, mas falhou 2
	}
}
else {
	// Falhou condição 1
}
```

### Visualização

```
         ┌──────────────┐
         │  CONDIÇÃO 1  │
         └──────┬───────┘
                │
        ┌───────┴───────┐
        │               │
     VERDADE          FALSO
        │               │
   ┌────┴────┐         [Fim]
   │CONDIÇÃO│
   │   2   │
   └────┬───┘
        │
   ┌────┴────┐
   │         │
VERDADE    FALSO
   │         │
[Sucesso] [Falha]
```

---

## 📊 Exemplos Progressivos

### Exemplo 1: Acesso Duplo (2 Níveis)

```javascript
prontera,150,150,4	script	Guarda#nivel2	4_M_JOB_KNIGHT1	{
	
	mes "[Guarda]";
	mes "Verificando acesso...";
	next;
	
	// ══════ NÍVEL 1: LEVEL ══════
	if (BaseLevel >= 50) {
		// Passou nível 1
		mes "[Guarda]";
		mes "✓ Level OK (" + BaseLevel + ")";
		next;
		
		// ══════ NÍVEL 2: ZENY ══════
		if (Zeny >= 10000) {
			// Passou nível 1 E 2
			emotion e_no1;
			
			mes "[Guarda]";
			mes "✓ Zeny OK (" + Zeny + "z)";
			next;
			
			mes "[Guarda]";
			mes "^00FF00ACESSO LIBERADO!^000000";
			warp "prt_are01", 100, 100;
			end;
		}
		else {
			// Passou nível 1, falhou nível 2
			emotion e_cash;
			
			mes "[Guarda]";
			mes "✗ Zeny insuficiente!";
			mes " ";
			mes "Necessário: ^FFD70010,000z^000000";
			mes "Você tem: ^FF0000" + Zeny + "z^000000";
		}
	}
	else {
		// Falhou nível 1
		emotion e_an;
		
		mes "[Guarda]";
		mes "✗ Level muito baixo!";
		mes " ";
		mes "Level mínimo: ^FFD70050^000000";
		mes "Seu level: ^FF0000" + BaseLevel + "^000000";
	}
	
	close;
}
```

**Fluxo de Execução:**

```
Player Level 30, Zeny 15000:
└─ if (30 >= 50)  → FALSO
   └─ Mostra "Level muito baixo" → FIM

Player Level 60, Zeny 5000:
└─ if (60 >= 50)  → VERDADE
   └─ if (5000 >= 10000) → FALSO
      └─ Mostra "Zeny insuficiente" → FIM

Player Level 60, Zeny 15000:
└─ if (60 >= 50)  → VERDADE
   └─ if (15000 >= 10000) → VERDADE
      └─ "ACESSO LIBERADO" + Warp → FIM
```

---

### Exemplo 2: Aninhamento Triplo (3 Níveis)

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE ACESSO TRIPLO
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Guarda Supremo	4_M_JOB_KNIGHT2	{
	
	mes "[Guarda Supremo]";
	mes "Área de segurança máxima!";
	mes "3 verificações necessárias!";
	next;
	
	// ═══════════════════════════════════════════════════════
	// NÍVEL 1: LEVEL MÍNIMO
	// ═══════════════════════════════════════════════════════
	
	mes "[Guarda Supremo]";
	mes "^FFD700[1/3]^000000 Verificando level...";
	next;
	
	if (BaseLevel >= 70) {
		// ✅ PASSOU NÍVEL 1
		emotion e_ok;
		
		mes "[Guarda Supremo]";
		mes "✓ Level: ^00FF00" + BaseLevel + " (OK)^000000";
		next;
		
		// ═══════════════════════════════════════════════════
		// NÍVEL 2: CLASSE PERMITIDA
		// ═══════════════════════════════════════════════════
		
		mes "[Guarda Supremo]";
		mes "^FFD700[2/3]^000000 Verificando classe...";
		next;
		
		if (Class == Job_Knight || Class == Job_Crusader) {
			// ✅ PASSOU NÍVEL 2
			emotion e_ok;
			
			mes "[Guarda Supremo]";
			mes "✓ Classe: ^00FF00" + jobname(Class) + " (OK)^000000";
			next;
			
			// ═══════════════════════════════════════════════
			// NÍVEL 3: TEM PASSE ESPECIAL?
			// ═══════════════════════════════════════════════
			
			mes "[Guarda Supremo]";
			mes "^FFD700[3/3]^000000 Verificando passe...";
			next;
			
			if (countitem(7227) >= 1) {
				// ✅ PASSOU TODOS OS 3 NÍVEIS!
				emotion e_no1;
				specialeffect2 EF_ANGEL;
				
				mes "[Guarda Supremo]";
				mes "✓ Passe: ^00FF00OK^000000";
				next;
				
				mes "[Guarda Supremo]";
				mes "^00FF00═══ ACESSO LIBERADO ═══^000000";
				mes " ";
				mes "✓ Level: " + BaseLevel;
				mes "✓ Classe: " + jobname(Class);
				mes "✓ Passe: Confirmado";
				next;
				
				// Consumir passe
				delitem 7227, 1;
				
				mes "[Guarda Supremo]";
				mes "Bem-vindo à Área Secreta!";
				
				warp "job_hunte", 50, 50;
				end;
			}
			else {
				// ❌ FALHOU NÍVEL 3
				emotion e_dots;
				
				mes "[Guarda Supremo]";
				mes "✓ Level: OK";
				mes "✓ Classe: OK";
				mes "✗ Passe: ^FF0000NÃO ENCONTRADO^000000";
				next;
				
				mes "[Guarda Supremo]";
				mes "Você precisa de um ^FFD700Passe Especial^000000!";
				mes "Obtenha com o Comandante.";
			}
		}
		else {
			// ❌ FALHOU NÍVEL 2
			emotion e_an;
			
			mes "[Guarda Supremo]";
			mes "✓ Level: OK";
			mes "✗ Classe: ^FF0000NÃO PERMITIDA^000000";
			next;
			
			mes "[Guarda Supremo]";
			mes "Apenas ^FFD700Knight^000000 ou ^FFD700Crusader^000000";
			mes "podem entrar!";
			mes " ";
			mes "Sua classe: ^FF0000" + jobname(Class) + "^000000";
		}
	}
	else {
		// ❌ FALHOU NÍVEL 1
		emotion e_sry;
		
		mes "[Guarda Supremo]";
		mes "✗ Level: ^FF0000INSUFICIENTE^000000";
		next;
		
		mes "[Guarda Supremo]";
		mes "Level mínimo: ^FFD70070^000000";
		mes "Seu level: ^FF0000" + BaseLevel + "^000000";
		mes " ";
		mes "Diferença: ^FF0000-" + (70 - BaseLevel) + " levels^000000";
	}
	
	close;
}
```

**Tabela de Resultados:**

```
LEVEL   CLASSE      PASSE    RESULTADO
═════   ═══════     ═════    ═════════════════════════
60      Knight      Sim      ❌ Falha no Nível 1 (level)
75      Wizard      Sim      ❌ Falha no Nível 2 (classe)
75      Knight      Não      ❌ Falha no Nível 3 (passe)
75      Knight      Sim      ✅ ACESSO LIBERADO!
```

---

## 🔀 Alternativas aos Aninhamentos Profundos

### Problema: "Pyramid of Doom"

```javascript
// ❌ RUIM - Muito aninhado!
if (cond1) {
	if (cond2) {
		if (cond3) {
			if (cond4) {
				if (cond5) {
					// Código aqui
				}
			}
		}
	}
}
```

### Solução 1: Early Return (Retorno Antecipado)

```javascript
// ✅ MELHOR - Flat is better than nested

if (cond1 == false) {
	mes "Falhou condição 1";
	close;
}

if (cond2 == false) {
	mes "Falhou condição 2";
	close;
}

if (cond3 == false) {
	mes "Falhou condição 3";
	close;
}

// Se chegou aqui, todas passaram!
mes "Sucesso!";
```

### Comparação Visual

```
ANINHADO (Pyramid):              EARLY RETURN (Flat):

if (A) {                         if (!A) close;
  if (B) {                       if (!B) close;
    if (C) {                     if (!C) close;
      if (D) {                   if (!D) close;
        SUCCESS                  SUCCESS
      }
    }
  }
}

↑ Difícil de ler                 ↑ Fácil de ler
```

---

## 📊 Exemplo Completo: Sistema de Quest Aninhado

```javascript
//═══════════════════════════════════════════════════════════
// QUEST: "O TESTE DOS SÁBIOS"
// Múltiplas validações aninhadas
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Sábio Ancião	4_M_SAGE_A	{
	
	mes "[Sábio Ancião]";
	mes "Ah, um aventureiro...";
	mes "Quer fazer minha quest?";
	next;
	
	// ══════════════════════════════════════════════════════
	// MÉTODO ANINHADO (Demonstração)
	// ══════════════════════════════════════════════════════
	
	if (select("Sim:Não") == 2) {
		mes "[Sábio Ancião]";
		mes "Que pena...";
		close;
	}
	
	mes "[Sábio Ancião]";
	mes "Muito bem! Vou testar você!";
	next;
	
	// ═════ TESTE 1: INTELIGÊNCIA ═════
	mes "[Sábio Ancião]";
	mes "^FFD700[TESTE 1: INTELIGÊNCIA]^000000";
	mes "Quanto é 2 + 2?";
	next;
	
	input .@resposta1;
	
	if (.@resposta1 == 4) {
		// ✅ ACERTOU TESTE 1
		emotion e_ho;
		
		mes "[Sábio Ancião]";
		mes "✓ Correto!";
		next;
		
		// ═════ TESTE 2: DESTREZA ═════
		mes "[Sábio Ancião]";
		mes "^FFD700[TESTE 2: DESTREZA]^000000";
		mes "Quantos dedos tenho levantado?";
		mes "*mostra mão*";
		next;
		
		.@dedos = rand(1,5);
		mes "[Sistema]";
		mes "Ele está mostrando ^FFD700" + .@dedos + " dedos^000000.";
		next;
		
		input .@resposta2;
		
		if (.@resposta2 == .@dedos) {
			// ✅ ACERTOU TESTE 2
			emotion e_ho;
			
			mes "[Sábio Ancião]";
			mes "✓ Correto novamente!";
			next;
			
			// ═════ TESTE 3: SORTE ═════
			mes "[Sábio Ancião]";
			mes "^FFD700[TESTE 3: SORTE]^000000";
			mes "Jogue o dado!";
			mes "Precisa tirar 4 ou mais!";
			next;
			
			.@dado = rand(1,6);
			
			specialeffect2 EF_COIN;
			
			mes "[Sistema]";
			mes "🎲 Você tirou: ^FFD700" + .@dado + "^000000";
			next;
			
			if (.@dado >= 4) {
				// ✅ ACERTOU TESTE 3 (TODOS!)
				emotion e_no1;
				specialeffect2 EF_ANGEL;
				
				mes "[Sábio Ancião]";
				mes "^00FF00✓ PERFEITO!^000000";
				mes "Você passou em TODOS os testes!";
				next;
				
				mes "[Sábio Ancião]";
				mes "^00FF00═══ RESULTADOS ═══^000000";
				mes "Teste 1 (INT): ✓";
				mes "Teste 2 (DEX): ✓";
				mes "Teste 3 (LUK): ✓";
				next;
				
				// RECOMPENSA
				Zeny += 50000;
				getexp 100000, 10000;
				getitem 607, 1;  // Yggdrasil Berry
				
				mes "[Sábio Ancião]";
				mes "Sua recompensa:";
				mes "• 50,000 Zeny";
				mes "• 100,000 Base EXP";
				mes "• 1x Yggdrasil Berry";
				next;
				
				mes "[Sábio Ancião]";
				mes "Você é realmente sábio!";
				close;
			}
			else {
				// ❌ FALHOU TESTE 3
				emotion e_sob;
				
				mes "[Sábio Ancião]";
				mes "Teste 1 (INT): ✓";
				mes "Teste 2 (DEX): ✓";
				mes "Teste 3 (LUK): ✗ (tirou " + .@dado + ")";
				next;
				
				mes "[Sábio Ancião]";
				mes "Quase lá! Faltou sorte!";
				mes "Tente novamente depois!";
			}
		}
		else {
			// ❌ FALHOU TESTE 2
			emotion e_sry;
			
			mes "[Sábio Ancião]";
			mes "Teste 1 (INT): ✓";
			mes "Teste 2 (DEX): ✗";
			next;
			
			mes "[Sábio Ancião]";
			mes "Você errou! Era " + .@dedos + " dedos!";
			mes "Tente novamente depois!";
		}
	}
	else {
		// ❌ FALHOU TESTE 1
		emotion e_swt;
		
		mes "[Sábio Ancião]";
		mes "Teste 1 (INT): ✗";
		next;
		
		mes "[Sábio Ancião]";
		mes "Sério? 2 + 2 = 4!";
		mes "Volte quando estudar mais!";
	}
	
	close;
}
```

---

## 🔄 Mesmo Exemplo com Early Return

```javascript
//═══════════════════════════════════════════════════════════
// MESMA QUEST COM EARLY RETURN (VERSÃO MELHORADA)
//═══════════════════════════════════════════════════════════

prontera,156,155,4	script	Sábio Moderno	4_M_SAGE_B	{
	
	mes "[Sábio Moderno]";
	mes "Quest dos Sábios! Versão melhorada!";
	next;
	
	if (select("Aceitar:Recusar") == 2) {
		mes "[Sábio Moderno]";
		mes "Ok!";
		close;
	}
	
	// ═════ TESTE 1: INTELIGÊNCIA ═════
	mes "[Sábio Moderno]";
	mes "^FFD700[TESTE 1]^000000 Quanto é 2 + 2?";
	next;
	
	input .@resp1;
	
	if (.@resp1 != 4) {
		// ❌ FALHOU - RETORNA IMEDIATAMENTE
		emotion e_swt;
		mes "[Sábio Moderno]";
		mes "✗ Teste 1: FALHOU";
		mes "2 + 2 = 4! Estude mais!";
		close;
	}
	
	// ✅ Passou teste 1, continua
	emotion e_ho;
	mes "[Sábio Moderno]";
	mes "✓ Teste 1: OK!";
	next;
	
	// ═════ TESTE 2: DESTREZA ═════
	mes "[Sábio Moderno]";
	mes "^FFD700[TESTE 2]^000000 Quantos dedos?";
	next;
	
	.@dedos = rand(1,5);
	mes "[Sistema]";
	mes "^FFD700" + .@dedos + " dedos^000000";
	next;
	
	input .@resp2;
	
	if (.@resp2 != .@dedos) {
		// ❌ FALHOU - RETORNA IMEDIATAMENTE
		emotion e_sry;
		mes "[Sábio Moderno]";
		mes "✓ Teste 1: OK";
		mes "✗ Teste 2: FALHOU (era " + .@dedos + ")";
		close;
	}
	
	// ✅ Passou teste 2, continua
	emotion e_ho;
	mes "[Sábio Moderno]";
	mes "✓ Teste 2: OK!";
	next;
	
	// ═════ TESTE 3: SORTE ═════
	mes "[Sábio Moderno]";
	mes "^FFD700[TESTE 3]^000000 Dado (4+)!";
	next;
	
	.@dado = rand(1,6);
	
	mes "[Sistema]";
	mes "🎲 Resultado: ^FFD700" + .@dado + "^000000";
	next;
	
	if (.@dado < 4) {
		// ❌ FALHOU - RETORNA IMEDIATAMENTE
		emotion e_sob;
		mes "[Sábio Moderno]";
		mes "✓ Teste 1: OK";
		mes "✓ Teste 2: OK";
		mes "✗ Teste 3: FALHOU (tirou " + .@dado + ")";
		close;
	}
	
	// ✅✅✅ PASSOU TODOS OS TESTES!
	emotion e_no1;
	specialeffect2 EF_ANGEL2;
	
	mes "[Sábio Moderno]";
	mes "^00FF00TODOS OS TESTES PASSARAM!^000000";
	next;
	
	// RECOMPENSA (código limpo e direto)
	Zeny += 50000;
	getexp 100000, 10000;
	getitem 607, 1;
	
	mes "[Sábio Moderno]";
	mes "Recompensa recebida!";
	mes "Você é um sábio!";
	
	close;
}
```

**Vantagens do Early Return:**

```
ANINHADO:                     EARLY RETURN:
- Código à direita            - Código à esquerda (flat)
- Difícil seguir lógica       - Lógica linear clara
- Muitas chaves { }           - Menos chaves
- Hard to read                - Easy to read
- Profundidade 4-5            - Profundidade 1-2
```

---

## 📚 Resumo

Você aprendeu:

✅ **Aninhamento básico** - if dentro de if  
✅ **Aninhamento múltiplo** - 3+ níveis  
✅ **Visualização de fluxo** - Como o código decide  
✅ **Pyramid of Doom** - Problema do aninhamento excessivo  
✅ **Early Return** - Alternativa mais limpa  
✅ **Quando usar cada técnica** - Trade-offs  
✅ **Exemplos práticos** - Guardas, quests  

### Quando Usar Cada Técnica

**Use ANINHADO quando:**
- Cada nível precisa de diferentes mensagens/ações
- Lógica é sequencial e dependente
- Máximo 2-3 níveis

**Use EARLY RETURN quando:**
- Apenas validações simples
- Muitos níveis (4+)
- Código mais limpo é prioritário

---

**[→ Próxima Aula: switch/case](aula-03-switch-case.md)**

[← Aula Anterior](aula-01-if-else-basico.md) | [Voltar ao Módulo](README.md)

