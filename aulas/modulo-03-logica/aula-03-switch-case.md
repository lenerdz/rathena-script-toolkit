# Aula 03: switch/case - Múltiplas Opções Organizadas

## 🎯 Objetivo da Aula

Dominar a estrutura `switch/case` para lidar com múltiplas condições de forma organizada e eficiente, entendendo quando usar switch ao invés de if/else encadeados, e como implementar menus e sistemas de estados limpos.

**Duração estimada:** 1h 30min  
**Nível:** Intermediário  
**Pré-requisito:** Aulas 01-02

---

## 📖 O Que É switch/case?

`switch/case` é uma estrutura para testar **UMA variável** contra **MÚLTIPLOS valores possíveis**. É como um "menu de opções" no código!

### Analogia do Mundo Real

```
RESTAURANTE COM MENU:

Garçom: "Qual prato você quer?"
Você: "Prato número 3"

Garçom verifica:
  Prato 1? Não
  Prato 2? Não
  Prato 3? SIM! ← Executa esse
  Prato 4? [não testa mais]

vs.

if (prato == 1) { }
else if (prato == 2) { }
else if (prato == 3) { }  ← Testa 3 vezes!
else if (prato == 4) { }
```

**switch/case** = Mais organizado e eficiente para múltiplas opções!

---

## 💡 Sintaxe do switch/case

### Estrutura Básica

```javascript
switch (VARIÁVEL) {
	case VALOR1:
		// Código para valor 1
		break;
	
	case VALOR2:
		// Código para valor 2
		break;
	
	case VALOR3:
		// Código para valor 3
		break;
	
	default:
		// Código se nenhum case corresponder
		break;
}
```

### Componentes

```
switch (variável)  → Variável a testar
case valor:        → Compara variável == valor
break;             → Sai do switch (importante!)
default:           → Caso padrão (opcional)
```

---

## ⚠️ A Importância do `break`

### COM break (Correto)

```javascript
switch (.@opcao) {
	case 1:
		mes "Opção 1";
		break;  // ← Para aqui
	
	case 2:
		mes "Opção 2";
		break;  // ← Para aqui
}
```

### SEM break (Fall-through - Cuidado!)

```javascript
switch (.@opcao) {
	case 1:
		mes "Opção 1";
		// SEM BREAK!
	
	case 2:
		mes "Opção 2";  // ← Executa TAMBÉM!
		break;
}

// Se escolher 1, mostra "Opção 1" E "Opção 2"!
```

**Visualização:**

```
COM BREAK:              SEM BREAK:
                        
case 1:                 case 1:
  Código 1              Código 1
  break; ──→ FIM          ↓
                        case 2:
case 2:                   Código 2
  Código 2                break; ──→ FIM
  break; ──→ FIM
```

---

## 📊 Exemplo 1: Menu Simples

```javascript
prontera,150,150,4	script	Vendedor	4_M_04	{
	
	mes "[Vendedor]";
	mes "O que deseja?";
	next;
	
	.@escolha = select("Red Potion:Blue Potion:Yellow Potion:Sair");
	
	// ══════ SWITCH/CASE ══════
	switch (.@escolha) {
		case 1:  // Red Potion
			mes "[Vendedor]";
			mes "Red Potion custa 50z.";
			next;
			
			if (Zeny < 50) {
				mes "[Vendedor]";
				mes "Dinheiro insuficiente!";
				break;
			}
			
			Zeny -= 50;
			getitem 501, 1;
			
			mes "[Vendedor]";
			mes "Obrigado pela compra!";
			break;
		
		case 2:  // Blue Potion
			mes "[Vendedor]";
			mes "Blue Potion custa 150z.";
			next;
			
			if (Zeny < 150) {
				mes "[Vendedor]";
				mes "Dinheiro insuficiente!";
				break;
			}
			
			Zeny -= 150;
			getitem 505, 1;
			
			mes "[Vendedor]";
			mes "Obrigado pela compra!";
			break;
		
		case 3:  // Yellow Potion
			mes "[Vendedor]";
			mes "Yellow Potion custa 100z.";
			next;
			
			if (Zeny < 100) {
				mes "[Vendedor]";
				mes "Dinheiro insuficiente!";
				break;
			}
			
			Zeny -= 100;
			getitem 503, 1;
			
			mes "[Vendedor]";
			mes "Obrigado pela compra!";
			break;
		
		case 4:  // Sair
			mes "[Vendedor]";
			mes "Volte sempre!";
			break;
		
		default:
			// Nunca deveria chegar aqui
			mes "[ERRO]";
			mes "Opção inválida!";
			break;
	}
	
	close;
}
```

---

## 🎮 Exemplo 2: Sistema de Estados de Quest

```javascript
//═══════════════════════════════════════════════════════════
// QUEST COM ESTADOS USANDO SWITCH/CASE
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Quest Giver	4_F_SISTER	{
	
	// ══════════════════════════════════════════════════════
	// SWITCH BASEADO EM ESTADO DA QUEST
	// ══════════════════════════════════════════════════════
	
	switch (#quest_state) {
		case 0:  // ═══ NÃO INICIADA ═══
			mes "[Quest Giver]";
			mes "Preciso de ajuda!";
			mes "Aceita minha quest?";
			next;
			
			if (select("Sim:Não") == 2) {
				mes "[Quest Giver]";
				mes "Que pena...";
				break;
			}
			
			// ACEITA
			#quest_state = 1;
			
			mes "[Quest Giver]";
			mes "Obrigada! Traga-me:";
			mes "• 10x Jellopy (909)";
			mes "• 5x Fluff (914)";
			break;
		
		case 1:  // ═══ COLETANDO ITENS ═══
			mes "[Quest Giver]";
			mes "Conseguiu os itens?";
			next;
			
			.@jellopy = countitem(909);
			.@fluff = countitem(914);
			
			mes "[Quest Giver]";
			mes "Inventário:";
			
			if (.@jellopy >= 10) {
				mes "✓ Jellopy: ^00FF00" + .@jellopy + "/10^000000";
			} else {
				mes "✗ Jellopy: ^FF0000" + .@jellopy + "/10^000000";
			}
			
			if (.@fluff >= 5) {
				mes "✓ Fluff: ^00FF00" + .@fluff + "/5^000000";
			} else {
				mes "✗ Fluff: ^FF0000" + .@fluff + "/5^000000";
			}
			
			next;
			
			// Verifica se tem tudo
			if (.@jellopy < 10 || .@fluff < 5) {
				mes "[Quest Giver]";
				mes "Ainda faltam itens!";
				mes "Continue procurando!";
				break;
			}
			
			// TEM TUDO!
			mes "[Quest Giver]";
			mes "Perfeito! Obrigada!";
			next;
			
			// Remove itens
			delitem 909, 10;
			delitem 914, 5;
			
			// Recompensa
			Zeny += 10000;
			getexp 50000, 5000;
			
			mes "[Quest Giver]";
			mes "Sua recompensa:";
			mes "• 10,000 Zeny";
			mes "• 50,000 Base EXP";
			mes "• 5,000 Job EXP";
			next;
			
			// Avança estado
			#quest_state = 2;
			
			mes "[Quest Giver]";
			mes "Quest completa!";
			break;
		
		case 2:  // ═══ COMPLETA ═══
			mes "[Quest Giver]";
			mes "Obrigada novamente!";
			mes "Você me ajudou muito!";
			break;
		
		default:  // ═══ ESTADO INVÁLIDO ═══
			mes "[ERRO]";
			mes "Estado da quest inválido!";
			mes "Estado atual: " + #quest_state;
			mes " ";
			mes "Contacte um GM!";
			break;
	}
	
	close;
}
```

**Fluxo de Estados:**

```
ESTADO 0 (Não iniciada)
  └─ Jogador aceita
      └─ ESTADO 1

ESTADO 1 (Coletando)
  └─ Jogador entrega itens
      └─ ESTADO 2

ESTADO 2 (Completa)
  └─ Fim
```

---

## 🔄 switch/case vs if/else

### Mesmo Código com if/else

```javascript
// COM IF/ELSE (Verboso)
if (.@menu == 1) {
	mes "Opção 1";
}
else if (.@menu == 2) {
	mes "Opção 2";
}
else if (.@menu == 3) {
	mes "Opção 3";
}
else if (.@menu == 4) {
	mes "Opção 4";
}
else {
	mes "Inválido";
}
```

### Com switch/case (Limpo)

```javascript
// COM SWITCH/CASE (Organizado)
switch (.@menu) {
	case 1: mes "Opção 1"; break;
	case 2: mes "Opção 2"; break;
	case 3: mes "Opção 3"; break;
	case 4: mes "Opção 4"; break;
	default: mes "Inválido"; break;
}
```

### Quando Usar Cada Um?

```
USE SWITCH/CASE:                USE IF/ELSE:
├─ Uma variável                 ├─ Múltiplas variáveis
├─ Valores exatos (==)          ├─ Comparações (<, >, !=)
├─ 3+ opções                    ├─ Condições complexas
├─ Estados/Menus                ├─ Lógica booleana
└─ Código mais limpo            └─ Maior flexibilidade
```

---

## 📊 Exemplo 3: Sistema de Classe

```javascript
//═══════════════════════════════════════════════════════════
// GUARDA QUE REAGE DIFERENTE POR CLASSE
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Guarda Seletivo	4_M_JOB_KNIGHT1	{
	
	mes "[Guarda]";
	mes "Alto lá!";
	next;
	
	// ══════════════════════════════════════════════════════
	// SWITCH BASEADO EM CLASSE
	// ══════════════════════════════════════════════════════
	
	switch (Class) {
		case Job_Novice:
			// NOVICE
			emotion e_ok;
			
			mes "[Guarda]";
			mes "Ah, um novato!";
			mes "Bem-vindo a Prontera!";
			next;
			
			mes "[Guarda]";
			mes "Precisa de ajuda?";
			mes "Posso te dar algumas dicas!";
			next;
			
			if (select("Sim, me ajude!:Não preciso") == 1) {
				mes "[Guarda]";
				mes "Dicas para novatos:";
				mes "• Mate Porings para upar";
				mes "• Fale com NPCs marcados";
				mes "• Junte Zeny para equipamentos";
			}
			break;
		
		case Job_Swordman:
		case Job_Knight:
		case Job_Crusader:
			// GUERREIROS
			emotion e_ho;
			
			mes "[Guarda]";
			mes "Saudações, guerreiro!";
			mes "*faz continência*";
			next;
			
			mes "[Guarda]";
			mes "É sempre bom ver";
			mes "companheiros de armas!";
			next;
			
			mes "[Guarda]";
			mes "A guilda dos cavaleiros";
			mes "fica ao norte. Visite-nos!";
			break;
		
		case Job_Thief:
		case Job_Assassin:
		case Job_Rogue:
			// LADRÕES
			emotion e_dots;
			
			mes "[Guarda]";
			mes "*olha desconfiado*";
			mes "Um ladrão...";
			next;
			
			mes "[Guarda]";
			mes "Não cause problemas";
			mes "na cidade, ouviu bem?";
			next;
			
			mes "[Guarda]";
			mes "*mão na espada*";
			mes "Estou de olho em você...";
			
			// Vigilância temporária
			sc_start SC_SIGHT, 30000, 1;
			break;
		
		case Job_Mage:
		case Job_Wizard:
		case Job_Sage:
			// MAGOS
			emotion e_no1;
			
			mes "[Guarda]";
			mes "Ah, um mago!";
			mes "Bem-vindo!";
			next;
			
			mes "[Guarda]";
			mes "A Torre dos Magos fica";
			mes "na cidade de Geffen.";
			mes "Já foi lá?";
			break;
		
		case Job_Acolyte:
		case Job_Priest:
		case Job_Monk:
			// RELIGIOSOS
			emotion e_thx;
			specialeffect2 EF_BLESSING;
			
			mes "[Guarda]";
			mes "Que os deuses o abençoem!";
			next;
			
			mes "[Guarda]";
			mes "A igreja fica a leste.";
			mes "A Sacerdotisa sempre";
			mes "recebe visitas com alegria!";
			break;
		
		case Job_Archer:
		case Job_Hunter:
		case Job_Bard:
		case Job_Dancer:
			// ARQUEIROS/PERFORMERS
			emotion e_ok;
			
			mes "[Guarda]";
			mes "Olá! Passando pela cidade?";
			next;
			
			mes "[Guarda]";
			mes "Os campos ao redor são";
			mes "ótimos para treino!";
			break;
		
		case Job_Merchant:
		case Job_Blacksmith:
		case Job_Alchemist:
			// MERCADORES
			emotion e_cash;
			
			mes "[Guarda]";
			mes "Um mercador!";
			mes "A economia agradece!";
			next;
			
			mes "[Guarda]";
			mes "O distrito comercial";
			mes "fica a oeste. Bons negócios!";
			break;
		
		default:
			// CLASSE DESCONHECIDA
			emotion e_what;
			
			mes "[Guarda]";
			mes "Hmm... classe desconhecida?";
			mes "Interessante...";
			next;
			
			mes "[Sistema]";
			mes "Sua classe: " + Class;
			mes "Nome: " + jobname(Class);
			break;
	}
	
	close;
}
```

---

## 🎯 Fall-through Intencional

Às vezes, queremos que múltiplos cases executem o MESMO código:

```javascript
switch (.@dia_semana) {
	case 0:  // Domingo
	case 6:  // Sábado
		// SEM BREAK entre eles!
		mes "Fim de semana!";
		mes "Loja fechada!";
		break;
	
	case 1:
	case 2:
	case 3:
	case 4:
	case 5:
		mes "Dia de semana!";
		mes "Loja aberta!";
		break;
}
```

**Isso é ÚTIL quando múltiplos valores têm a mesma resposta!**

---

## 📊 Exemplo 4: Sistema de Teleporte por Mapa

```javascript
//═══════════════════════════════════════════════════════════
// TELEPORTER QUE REAGE DIFERENTE POR MAPA ATUAL
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Teleporter	4_F_TELEPORTER	{
	
	// Obter mapa atual do player
	.@mapa$ = strcharinfo(3);
	
	mes "[Teleporter]";
	mes "Você está em: ^FFD700" + .@mapa$ + "^000000";
	next;
	
	// ══════════════════════════════════════════════════════
	// SWITCH BASEADO EM STRING (MAPA)
	// ══════════════════════════════════════════════════════
	
	// Nota: rAthena switch só funciona com números!
	// Solução: converter mapa para código
	
	if (.@mapa$ == "prontera") .@codigo = 1;
	else if (.@mapa$ == "geffen") .@codigo = 2;
	else if (.@mapa$ == "payon") .@codigo = 3;
	else if (.@mapa$ == "morocc") .@codigo = 4;
	else .@codigo = 0;
	
	switch (.@codigo) {
		case 1:  // PRONTERA
			mes "[Teleporter]";
			mes "Cidades disponíveis:";
			mes "1. Geffen (Norte)";
			mes "2. Payon (Leste)";
			mes "3. Morocc (Sul)";
			next;
			
			.@dest = select("Geffen:Payon:Morocc:Cancelar");
			
			switch (.@dest) {
				case 1: warp "geffen", 120, 120; break;
				case 2: warp "payon", 152, 75; break;
				case 3: warp "morocc", 156, 93; break;
			}
			break;
		
		case 2:  // GEFFEN
			mes "[Teleporter]";
			mes "Voltar para Prontera?";
			next;
			
			if (select("Sim:Não") == 1) {
				warp "prontera", 156, 191;
			}
			break;
		
		case 3:  // PAYON
			mes "[Teleporter]";
			mes "Voltar para Prontera?";
			next;
			
			if (select("Sim:Não") == 1) {
				warp "prontera", 156, 191;
			}
			break;
		
		case 4:  // MOROCC
			mes "[Teleporter]";
			mes "Voltar para Prontera?";
			next;
			
			if (select("Sim:Não") == 1) {
				warp "prontera", 156, 191;
			}
			break;
		
		default:  // MAPA DESCONHECIDO
			mes "[Teleporter]";
			mes "Não tenho rotas para este mapa!";
			mes "Vá até uma cidade principal primeiro!";
			break;
	}
	
	close;
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **Sintaxe do switch/case** - Estrutura completa  
✅ **Importância do break** - Evitar fall-through  
✅ **Fall-through intencional** - Múltiplos cases  
✅ **switch vs if/else** - Quando usar cada um  
✅ **Estados de quest** - Organização limpa  
✅ **Menus organizados** - Código legível  
✅ **Múltiplas classes/jobs** - Reações diferentes  
✅ **default case** - Tratamento de erro  

### Checklist de Maestria

- [ ] Entende a sintaxe do switch?
- [ ] Lembra do break?
- [ ] Sabe quando usar switch vs if/else?
- [ ] Consegue implementar estados?
- [ ] Usa default para tratamento de erro?

### Quando Usar switch/case

✅ **SIM:**
- Uma variável testada múltiplas vezes
- Valores exatos (1, 2, 3...)
- Estados de quest
- Menus com select()
- 3+ opções

❌ **NÃO:**
- Múltiplas variáveis
- Comparações (<, >, >=)
- Lógica booleana complexa
- Apenas 2 opções (use if/else)

---

**[→ Próxima Aula: Operador Ternário](aula-04-operador-ternario.md)**

[← Aula Anterior](aula-02-if-else-aninhado.md) | [Voltar ao Módulo](README.md)
