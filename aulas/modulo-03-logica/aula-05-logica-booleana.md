# Aula 05: Lógica Booleana - AND, OR, NOT

## 🎯 Objetivo da Aula

Dominar os operadores lógicos (AND, OR, NOT) para criar condições complexas, combinar múltiplas verificações e criar validações sofisticadas em uma única expressão.

**Duração estimada:** 1h 30min  
**Nível:** Intermediário  
**Pré-requisito:** Aulas 01-04

---

## 📖 O Que É Lógica Booleana?

Lógica booleana permite **COMBINAR** múltiplas condições em uma única verificação. É como fazer **várias perguntas de uma vez**!

### Analogia do Mundo Real

```
PORTÃO DE SEGURANÇA:

SEM LÓGICA BOOLEANA:
├─ if (tem_ID) { ... }
└─ if (ID_valido) { ... }
   └─ if (horario_ok) { ... }
      └─ ENTRA

COM LÓGICA BOOLEANA:
└─ if (tem_ID AND ID_valido AND horario_ok) {
      ENTRA
   }

Uma linha vs três níveis!
```

---

## 💡 Os 3 Operadores Lógicos

### 1. AND (&&) - E

**Significado:** TODAS as condições devem ser verdadeiras

```javascript
if (A && B) {
    // Só executa se A E B forem verdade
}
```

**Tabela Verdade:**

```
A       B       A && B
═════   ═════   ══════
true    true    true   ← Só aqui é true!
true    false   false
false   true    false
false   false   false
```

**Visualização:**

```
    A?          B?
    ↓           ↓
  ┌───┐     ┌───┐
  │ ✓ │ AND │ ✓ │  → ✓ PASSA
  └───┘     └───┘

  ┌───┐     ┌───┐
  │ ✓ │ AND │ ✗ │  → ✗ BLOQUEADO
  └───┘     └───┘

  ┌───┐     ┌───┐
  │ ✗ │ AND │ ✓ │  → ✗ BLOQUEADO
  └───┘     └───┘
```

### 2. OR (||) - OU

**Significado:** PELO MENOS UMA condição deve ser verdadeira

```javascript
if (A || B) {
    // Executa se A OU B (ou ambos) forem verdade
}
```

**Tabela Verdade:**

```
A       B       A || B
═════   ═════   ══════
true    true    true
true    false   true   ← Qualquer um true = true
false   true    true
false   false   false  ← Só aqui é false
```

**Visualização:**

```
    A?          B?
    ↓           ↓
  ┌───┐      ┌───┐
  │ ✓ │ OR  │ ✓ │  → ✓ PASSA
  └───┘      └───┘

  ┌───┐      ┌───┐
  │ ✓ │ OR  │ ✗ │  → ✓ PASSA (A é true)
  └───┘      └───┘

  ┌───┐      ┌───┐
  │ ✗ │ OR  │ ✗ │  → ✗ BLOQUEADO
  └───┘      └───┘
```

### 3. NOT (!) - NÃO

**Significado:** INVERTE a condição

```javascript
if (!A) {
    // Executa se A for FALSO
}
```

**Tabela Verdade:**

```
A       !A
═════   ═════
true    false
false   true
```

**Visualização:**

```
    A?          !A
    ↓           ↓
  ┌───┐       ┌───┐
  │ ✓ │  NOT  │ ✗ │
  └───┘       └───┘

  ┌───┐       ┌───┐
  │ ✗ │  NOT  │ ✓ │
  └───┘       └───┘
```

---

## 📊 Exemplos Progressivos

### Exemplo 1: AND - Todas Devem Ser Verdade

```javascript
prontera,150,150,4	script	Portão AND	4_M_JOB_KNIGHT1	{
	
	mes "[Guarda]";
	mes "Verificando acesso...";
	next;
	
	// ══════════════════════════════════════════════════════
	// USANDO AND (&&)
	// ══════════════════════════════════════════════════════
	
	// TODAS as condições devem passar
	if (BaseLevel >= 50 && Zeny >= 10000 && countitem(7227) >= 1) {
		// ✅ PASSOU EM TUDO!
		emotion e_no1;
		
		mes "[Guarda]";
		mes "^00FF00ACESSO LIBERADO!^000000";
		mes " ";
		mes "✓ Level: " + BaseLevel + " (≥50)";
		mes "✓ Zeny: " + Zeny + "z (≥10,000)";
		mes "✓ Ticket: OK";
		next;
		
		delitem 7227, 1;
		warp "prt_are01", 100, 100;
		end;
	}
	else {
		// ❌ FALHOU EM ALGUMA
		emotion e_an;
		
		mes "[Guarda]";
		mes "^FF0000ACESSO NEGADO!^000000";
		mes " ";
		
		// Mostrar o que falta
		if (BaseLevel < 50) {
			mes "✗ Level: ^FF0000" + BaseLevel + "^000000 (precisa ≥50)";
		} else {
			mes "✓ Level: ^00FF00" + BaseLevel + "^000000";
		}
		
		if (Zeny < 10000) {
			mes "✗ Zeny: ^FF0000" + Zeny + "z^000000 (precisa ≥10,000)";
		} else {
			mes "✓ Zeny: ^00FF00" + Zeny + "z^000000";
		}
		
		if (countitem(7227) < 1) {
			mes "✗ Ticket: ^FF0000NÃO^000000 (precisa 1)";
		} else {
			mes "✓ Ticket: ^00FF00OK^000000";
		}
	}
	
	close;
}
```

**Cenários:**

```
Level 60, Zeny 15k, Ticket SIM  → ✅ PASSA (todos true)
Level 40, Zeny 15k, Ticket SIM  → ❌ FALHA (level false)
Level 60, Zeny 5k,  Ticket SIM  → ❌ FALHA (zeny false)
Level 60, Zeny 15k, Ticket NÃO  → ❌ FALHA (ticket false)
```

---

### Exemplo 2: OR - Pelo Menos Uma Verdade

```javascript
prontera,155,155,4	script	Portão OR	4_M_JOB_KNIGHT2	{
	
	mes "[Guarda]";
	mes "Verificando acesso...";
	next;
	
	// ══════════════════════════════════════════════════════
	// USANDO OR (||)
	// ══════════════════════════════════════════════════════
	
	// QUALQUER UMA das condições basta
	if (#vip == 1 || BaseLevel >= 99 || #rep_castle >= 100) {
		// ✅ PASSOU EM PELO MENOS UMA!
		emotion e_no1;
		
		mes "[Guarda]";
		mes "^00FF00ACESSO LIBERADO!^000000";
		mes " ";
		
		// Mostrar motivo
		if (#vip == 1) {
			mes "Motivo: ^FFD700VIP^000000";
		}
		else if (BaseLevel >= 99) {
			mes "Motivo: ^FFD700Level MAX^000000";
		}
		else {
			mes "Motivo: ^FFD700Reputação Alta^000000";
		}
		
		next;
		warp "prt_are01", 100, 100;
		end;
	}
	else {
		// ❌ NÃO PASSOU EM NENHUMA
		emotion e_sry;
		
		mes "[Guarda]";
		mes "^FF0000ACESSO NEGADO!^000000";
		mes " ";
		mes "Você precisa de PELO MENOS UMA:";
		mes " ";
		mes "• Ser VIP: ^FF0000NÃO^000000";
		mes "• Level 99: ^FF0000" + BaseLevel + "^000000";
		mes "• Reputação 100: ^FF0000" + #rep_castle + "^000000";
	}
	
	close;
}
```

**Cenários:**

```
VIP SIM, Level 50, Rep 30   → ✅ PASSA (VIP true)
VIP NÃO, Level 99, Rep 30   → ✅ PASSA (Level true)
VIP NÃO, Level 50, Rep 100  → ✅ PASSA (Rep true)
VIP NÃO, Level 50, Rep 30   → ❌ FALHA (todos false)
```

---

### Exemplo 3: NOT - Invertendo Condições

```javascript
prontera,160,160,4	script	Portão NOT	4_M_JOB_KNIGHT1	{
	
	mes "[Guarda]";
	mes "Área restrita!";
	next;
	
	// ══════════════════════════════════════════════════════
	// USANDO NOT (!)
	// ══════════════════════════════════════════════════════
	
	// Bloquear se for ladrão
	if (!(Class == Job_Thief || Class == Job_Assassin || Class == Job_Rogue)) {
		// NÃO é ladrão = pode entrar
		emotion e_ok;
		
		mes "[Guarda]";
		mes "Pode passar!";
		mes "Classe: " + jobname(Class);
		next;
		
		warp "prt_are01", 100, 100;
		end;
	}
	else {
		// É ladrão = bloqueado
		emotion e_an;
		
		mes "[Guarda]";
		mes "^FF0000LADRÕES NÃO ENTRAM!^000000";
		mes " ";
		mes "Sua classe: ^FF0000" + jobname(Class) + "^000000";
	}
	
	close;
}
```

**Cenários:**

```
Knight    → ✅ PASSA (NOT ladrão = true)
Wizard    → ✅ PASSA (NOT ladrão = true)
Thief     → ❌ BLOQUEADO (NOT ladrão = false)
Assassin  → ❌ BLOQUEADO (NOT ladrão = false)
```

---

## 🔀 Combinando Múltiplos Operadores

### Exemplo: AND + OR + NOT

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE ACESSO COMPLEXO
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Portão Avançado	4_M_JOB_KNIGHT2	{
	
	mes "[Guarda]";
	mes "Verificando credenciais...";
	next;
	
	// ══════════════════════════════════════════════════════
	// LÓGICA COMPLEXA: AND + OR + NOT
	// ══════════════════════════════════════════════════════
	
	// Condições:
	// 1. Level >= 50 E tem Zeny
	// 2. OU é VIP
	// 3. E NÃO está banido
	
	.@level_ok = (BaseLevel >= 50);
	.@zeny_ok = (Zeny >= 10000);
	.@vip = (#vip == 1);
	.@banido = (#banido == 1);
	
	// Lógica: (Level E Zeny) OU VIP, E NÃO banido
	if (((.@level_ok && .@zeny_ok) || .@vip) && !.@banido) {
		// ✅ ACESSO PERMITIDO
		emotion e_no1;
		
		mes "[Guarda]";
		mes "^00FF00ACESSO LIBERADO!^000000";
		next;
		
		warp "prt_are01", 100, 100;
		end;
	}
	else {
		// ❌ ACESSO NEGADO
		emotion e_an;
		
		mes "[Guarda]";
		mes "^FF0000ACESSO NEGADO!^000000";
		next;
		
		// Diagnóstico detalhado
		mes "[Guarda]";
		mes "^00FF00Status:^000000";
		
		if (.@banido) {
			mes "^FF0000✗ VOCÊ ESTÁ BANIDO!^000000";
		}
		else {
			mes "✓ Não banido";
			
			if (.@vip) {
				mes "✓ VIP (acesso garantido)";
			}
			else {
				mes "✗ Não é VIP";
				
				if (.@level_ok && .@zeny_ok) {
					mes "✓ Level e Zeny OK";
				}
				else {
					if (!.@level_ok) {
						mes "✗ Level: " + BaseLevel + " (precisa ≥50)";
					}
					if (!.@zeny_ok) {
						mes "✗ Zeny: " + Zeny + "z (precisa ≥10,000)";
					}
				}
			}
		}
	}
	
	close;
}
```

**Fluxograma da Lógica:**

```
┌─────────────┐
│   Banido?   │
└──────┬──────┘
       │
   ┌───┴───┐
   │       │
  SIM     NÃO
   │       │
  ❌      ↓
     ┌────────┐
     │  VIP?  │
     └───┬────┘
         │
    ┌────┴────┐
    │         │
   SIM       NÃO
    │         │
   ✅        ↓
        ┌──────────┐
        │ Level OK?│
        └────┬─────┘
             │
        ┌────┴────┐
        │         │
       SIM       NÃO
        │         │
        ↓        ❌
   ┌────────┐
   │Zeny OK?│
   └───┬────┘
       │
   ┌───┴───┐
   │       │
  SIM     NÃO
   │       │
  ✅      ❌
```

---

## 🎯 Ordem de Precedência

### Prioridade dos Operadores

```
1. !    (NOT)      - Maior prioridade
2. &&   (AND)
3. ||   (OR)       - Menor prioridade
```

### Exemplo sem Parênteses

```javascript
// SEM PARÊNTESES (confuso)
if (A || B && C) {
    // O que é avaliado primeiro?
}

// É interpretado como:
if (A || (B && C)) {
    // AND tem prioridade!
}
```

### ✅ SEMPRE Use Parênteses!

```javascript
// ✅ CLARO
if ((A || B) && C) {
    // (A OU B) E C
}

// ✅ CLARO
if (A || (B && C)) {
    // A OU (B E C)
}
```

---

## 📊 Exemplo Completo: Sistema de Quest com Validação Complexa

```javascript
//═══════════════════════════════════════════════════════════
// QUEST COM VALIDAÇÕES LÓGICAS COMPLEXAS
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Quest Master	4_M_SAGE_C	{
	
	mes "[Quest Master]";
	mes "Quest: 'A Jornada do Herói'";
	next;
	
	// ══════════════════════════════════════════════════════
	// VALIDAÇÕES COMPLEXAS
	// ══════════════════════════════════════════════════════
	
	// Requisitos:
	// 1. Level 50-80 (nem muito baixo, nem muito alto)
	// 2. Guerreiro OU Mago (não outras classes)
	// 3. Não completou quest antes
	// 4. Tem pelo menos um: Zeny OU itens OU party
	
	.@level_min = (BaseLevel >= 50);
	.@level_max = (BaseLevel <= 80);
	.@level_ok = (.@level_min && .@level_max);
	
	.@is_guerreiro = (Class == Job_Swordman || Class == Job_Knight);
	.@is_mago = (Class == Job_Mage || Class == Job_Wizard);
	.@classe_ok = (.@is_guerreiro || .@is_mago);
	
	.@nao_completa = (#quest_heroi == 0);
	
	.@tem_zeny = (Zeny >= 50000);
	.@tem_itens = (countitem(909) >= 100);  // 100 Jellopy
	.@tem_party = (getcharid(1) > 0);
	.@recurso_ok = (.@tem_zeny || .@tem_itens || .@tem_party);
	
	// ══════════════════════════════════════════════════════
	// LÓGICA FINAL
	// ══════════════════════════════════════════════════════
	
	if (.@level_ok && .@classe_ok && .@nao_completa && .@recurso_ok) {
		// ✅✅✅✅ TUDO OK!
		emotion e_no1;
		specialeffect2 EF_ANGEL;
		
		mes "[Quest Master]";
		mes "^00FF00VOCÊ ESTÁ QUALIFICADO!^000000";
		next;
		
		mes "[Quest Master]";
		mes "Validações:";
		mes "✓ Level: " + BaseLevel + " (50-80)";
		mes "✓ Classe: " + jobname(Class);
		mes "✓ Quest disponível";
		
		if (.@tem_zeny) mes "✓ Zeny: OK";
		else if (.@tem_itens) mes "✓ Itens: OK";
		else if (.@tem_party) mes "✓ Party: OK";
		
		next;
		
		mes "[Quest Master]";
		mes "Aceita a quest?";
		next;
		
		if (select("Sim:Não") == 1) {
			#quest_heroi = 1;
			
			mes "[Quest Master]";
			mes "Quest aceita!";
			mes "Boa sorte, herói!";
		}
	}
	else {
		// ❌ ALGO FALHOU
		emotion e_sry;
		
		mes "[Quest Master]";
		mes "^FF0000NÃO QUALIFICADO!^000000";
		next;
		
		mes "[Quest Master]";
		mes "^00FF00Problemas encontrados:^000000";
		
		// Diagnóstico detalhado
		if (!.@level_ok) {
			if (!.@level_min) {
				mes "✗ Level muito baixo: " + BaseLevel + " (precisa ≥50)";
			}
			if (!.@level_max) {
				mes "✗ Level muito alto: " + BaseLevel + " (precisa ≤80)";
			}
		} else {
			mes "✓ Level OK: " + BaseLevel;
		}
		
		if (!.@classe_ok) {
			mes "✗ Classe incorreta: " + jobname(Class);
			mes "  (Precisa: Swordman, Knight, Mage ou Wizard)";
		} else {
			mes "✓ Classe OK: " + jobname(Class);
		}
		
		if (!.@nao_completa) {
			mes "✗ Você já completou esta quest!";
		} else {
			mes "✓ Quest disponível";
		}
		
		if (!.@recurso_ok) {
			mes "✗ Você precisa de PELO MENOS UM:";
			mes "  • 50,000 Zeny";
			mes "  • 100 Jellopy";
			mes "  • Estar em party";
		} else {
			mes "✓ Recursos OK";
		}
	}
	
	close;
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **AND (&&)** - Todas devem ser true  
✅ **OR (||)** - Pelo menos uma true  
✅ **NOT (!)** - Inverte condição  
✅ **Tabelas verdade** - Como funcionam  
✅ **Combinar operadores** - Lógica complexa  
✅ **Precedência** - Ordem de avaliação  
✅ **Sempre usar parênteses** - Código claro  
✅ **Validações complexas** - Múltiplas condições  

### Checklist de Maestria

- [ ] Entende AND (todas true)?
- [ ] Entende OR (uma true)?
- [ ] Entende NOT (inverter)?
- [ ] Sabe combinar operadores?
- [ ] Usa parênteses sempre?
- [ ] Consegue debugar lógica complexa?

### Cheat Sheet

```javascript
// AND - Todas devem passar
if (A && B && C) { }

// OR - Uma basta
if (A || B || C) { }

// NOT - Inverter
if (!A) { }
if (!(A || B)) { }

// Combinado
if ((A || B) && !C) { }

// Prioridade: ! > && > ||
// MAS sempre use ( )!
```

---

**[→ Próxima Aula: while e do-while Loops](aula-06-while-loops.md)**

[← Aula Anterior](aula-04-operador-ternario.md) | [Voltar ao Módulo](README.md)
