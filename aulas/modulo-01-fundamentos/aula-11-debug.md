# Aula 11: Debug e Boas Práticas de Scripting

## 🎯 Objetivo da Aula

Dominar técnicas profissionais de debugging, aprender boas práticas de código e desenvolver hábitos que tornam você um scripter eficiente e respeitado.

**Duração estimada:** 2 horas  
**Nível:** Intermediário  
**Tipo:** Teórica/Prática

---

## 📖 Por Que Debug e Boas Práticas Importam?

```
CÓDIGO SEM DEBUG:           CÓDIGO COM DEBUG:
Erro → ❌ ???              Erro → 🔍 Debug → ✅ Solução
Desistir                   Consertar rapidamente
```

```
CÓDIGO BAGUNÇADO:          CÓDIGO ORGANIZADO:
Difícil de manter          Fácil de manter
Ninguém entende            Todos entendem
Bugs escondidos            Bugs óbvios
```

### Analogia do Mundo Real

```
COZINHA BAGUNÇADA:          COZINHA ORGANIZADA:
├─ Ingredientes soltos      ├─ Tudo rotulado
├─ Receita confusa          ├─ Receita clara
├─ Ferramentas misturadas   ├─ Cada coisa no lugar
└─ Erro = desastre          └─ Erro = fácil corrigir

SCRIPTER BAGUNÇADO:         SCRIPTER PROFISSIONAL:
├─ Variáveis confusas       ├─ Nomes claros
├─ Sem comentários          ├─ Bem documentado
├─ Debug difícil            ├─ Debug sistemático
└─ Código ruim              └─ Código limpo
```

---

## 💡 Técnicas de Debugging

### 1. `debugmes` - Console Logging

**O QUE É:**
- Exibe mensagens no console do map-server
- Invisível para jogadores
- Não interfere no jogo
- Útil para rastrear execução

**Sintaxe:**

```javascript
debugmes "mensagem";
debugmes expressão;
debugmes variável + texto;
```

**Exemplo básico:**

```javascript
prontera,150,150,4	script	Test	1_M_01	{
	.@value = 100;
	
	debugmes "Script iniciado";
	debugmes "Valor: " + .@value;
	
	.@result = .@value * 2;
	debugmes "Resultado: " + .@result;
	
	mes "Teste concluído!";
	close;
}

// CONSOLE DO MAP-SERVER:
// [Debug]: Script iniciado
// [Debug]: Valor: 100
// [Debug]: Resultado: 200
```

**Uso avançado - Checkpoints:**

```javascript
prontera,150,150,4	script	Healer	1_F_PRIEST	{
	debugmes "═══ HEALER: Início ═══";
	
	mes "[Healer]";
	mes "Cura por 500z?";
	next;
	
	if (select("Sim:Não") == 2) {
		debugmes "Player cancelou";
		mes "Até mais!";
		close;
	}
	
	debugmes "CHECKPOINT 1: Player aceitou";
	
	if (Zeny < 500) {
		debugmes "ERRO: Zeny insuficiente (" + Zeny + "z)";
		mes "Zeny insuficiente!";
		close;
	}
	
	debugmes "CHECKPOINT 2: Zeny OK";
	
	Zeny -= 500;
	debugmes "CHECKPOINT 3: Cobrado 500z";
	
	percentheal 100, 100;
	debugmes "CHECKPOINT 4: Curado";
	
	mes "Curado!";
	debugmes "═══ HEALER: Fim ═══";
	close;
}

// CONSOLE mostra EXATAMENTE onde o código passou
```

**Quando usar `debugmes`:**

```
✓ Rastrear fluxo de execução
✓ Ver valores de variáveis
✓ Detectar onde código para
✓ Verificar condições (if)
✓ Confirmar que código roda
```

### 2. `dispbottom` - In-Game Logging

**O QUE É:**
- Exibe mensagem na tela do jogador
- Texto amarelo embaixo
- Não interrompe diálogo
- Útil para feedback rápido

**Sintaxe:**

```javascript
dispbottom "mensagem";
dispbottom "texto: " + variável;
```

**Exemplo:**

```javascript
prontera,150,150,4	script	Test	1_M_01	{
	.@count = 0;
	
	for (.@i = 1; .@i <= 5; .@i++) {
		.@count += .@i;
		dispbottom "Contador: " + .@count;
		sleep2 1000;  // 1 segundo
	}
	
	mes "Soma: " + .@count;
	close;
}

// Jogador vê na tela (embaixo):
// Contador: 1
// Contador: 3
// Contador: 6
// Contador: 10
// Contador: 15
```

**Quando usar `dispbottom`:**

```
✓ Feedback para o jogador
✓ Debug in-game
✓ Avisos não-intrusivos
✓ Progresso de eventos
```

### 3. Comentários Temporários

**Desabilitar código para testar:**

```javascript
prontera,150,150,4	script	Test	1_M_01	{
	mes "Início";
	
	// BLOCO PROBLEMÁTICO - TEMPORARIAMENTE DESABILITADO
	/*
	if (.@erro) {
		mes "Erro aconteceu!";
		close;
	}
	*/
	
	mes "Continuando sem o if";
	close;
}
```

**Vantagens:**
- Isola o problema
- Não perde o código
- Testa rapidamente

### 4. Dividir e Conquistar

**Técnica:** Adicionar checkpoints progressivamente

```javascript
// FASE 1: Testar até mes
mes "Teste 1";
close;

// FUNCIONOU? → FASE 2
mes "Teste 1";
next;
mes "Teste 2";
close;

// FUNCIONOU? → FASE 3
mes "Teste 1";
next;
mes "Teste 2";
next;
if (BaseLevel < 10) {
	mes "Level baixo!";
}
close;

// Assim você encontra EXATAMENTE onde está o erro
```

### 5. Teste de Limites (Edge Cases)

```javascript
// NÃO TESTE APENAS:
Zeny = 1000;  // Caso normal

// TESTE TAMBÉM:
Zeny = 0;       // Sem dinheiro
Zeny = 999;     // Quase suficiente
Zeny = 1000;    // Exatamente
Zeny = 1001;    // Acima
Zeny = 999999;  // Muito alto

// Teste valores extremos!
```

---

## ✅ Boas Práticas de Código

### 1. Nomes de Variáveis Descritivos

```javascript
// ❌ RUIM:
.@x = 100;
.@a = "teste";
.@b = 50;
.@c = .@x - .@b;

// ✅ BOM:
.@heal_cost = 100;
.@player_name$ = "teste";
.@discount = 50;
.@final_price = .@heal_cost - .@discount;
```

**Convenções:**

```
✓ Minúsculas com underscore
✓ Descritivo e claro
✓ Adicione $ para strings
✓ Evite abreviações confusas

EXEMPLOS BONS:
.@monster_count
.@quest_completed
.@total_price
.@player_level
.@guild_name$

EXEMPLOS RUINS:
.@mc  (que é isso?)
.@x   (x de quê?)
.@tmp (temporário de quê?)
```

### 2. Comentários Úteis

```javascript
// ❌ RUIM: Comentários óbvios ou inúteis

.@x = 10;  // define x como 10
if (.@x > 5) {  // se x maior que 5
	mes "Maior";  // mostra maior
}

// ✅ BOM: Comentários que EXPLICAM POR QUÊ

// Custo base é 10z por level do jogador
.@base_cost = BaseLevel * 10;

// VIPs recebem 50% de desconto
if (#account_vip) {
	.@base_cost = .@base_cost / 2;
}

// Limitar custo máximo em 10,000z para evitar exploits
if (.@base_cost > 10000) {
	.@base_cost = 10000;
}
```

**Tipos de comentários:**

```javascript
// ═══════════════════════════════════════════
// CABEÇALHO DO SCRIPT
// ═══════════════════════════════════════════
// Descrição: O que o script faz
// Autor: Seu Nome
// Versão: 1.0
// Data: 28/12/2025
// ═══════════════════════════════════════════

// ══════ SEÇÃO DO CÓDIGO ══════
// Agrupa blocos relacionados

// Explicação de linha única

/*
Explicação de múltiplas linhas
para lógica complexa que precisa
de mais contexto
*/

// TODO: Implementar sistema de VIP
// FIXME: Bug quando player está em PvP
// NOTE: Este valor deve sync com DB
```

### 3. Identação Consistente

```javascript
// ❌ RUIM: Sem identação

if (.@value > 0) {
mes "Positivo";
if (.@value > 100) {
mes "Muito alto";
}
}

// ✅ BOM: Identação clara

if (.@value > 0) {
	mes "Positivo";
	
	if (.@value > 100) {
		mes "Muito alto";
	}
}
```

**Regra:** 1 tab (ou 4 espaços) por nível

```javascript
{  // Nível 0
	comando;  // Nível 1
	
	if (condicao) {  // Nível 1
		comando;  // Nível 2
		
		if (outra) {  // Nível 2
			comando;  // Nível 3
		}
	}
}
```

### 4. Espaçamento Visual

```javascript
// ❌ RUIM: Tudo colado

.@a=10;
.@b=20;
.@c=.@a+.@b;
if(.@c>25){mes"Alto";}

// ✅ BOM: Espaços claros

.@a = 10;
.@b = 20;
.@c = .@a + .@b;

if (.@c > 25) {
	mes "Alto";
}
```

**Regras:**

```
✓ Espaço antes e depois de operadores: a = b + c
✓ Espaço após vírgulas: func(a, b, c)
✓ Linha em branco entre seções
✓ Consistência em todo o código
```

### 5. Validação de Input

```javascript
// ❌ RUIM: Confia cegamente no input

input .@amount;
Zeny += .@amount;

// ✅ BOM: Valida tudo

input .@amount;

// Verificar se é número válido
if (.@amount < 1) {
	mes "Quantidade deve ser positiva!";
	close;
}

// Limitar máximo
if (.@amount > 1000) {
	mes "Máximo: 1000";
	close;
}

// Verificar overflow
if (Zeny + .@amount > 1000000000) {
	mes "Limite de Zeny atingido!";
	close;
}

// Agora sim é seguro
Zeny += .@amount;
```

**Sempre valide:**
- Valores numéricos (mín/máx)
- Strings (tamanho)
- Recursos (Zeny, items)
- Condições (party, guild)

### 6. Estrutura de Código Organizada

```javascript
//═══════════════════════════════════════════════════════════
// CABEÇALHO
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	NPC	1_M_01	{
	
	// ══════ INICIALIZAÇÃO ══════
	.@is_vip = (#account_vip >= 1);
	.@current_time = gettimetick(2);
	
	// ══════ DIÁLOGO INICIAL ══════
	mes "[NPC]";
	mes "Olá!";
	next;
	
	// ══════ LÓGICA PRINCIPAL ══════
	if (.@is_vip) {
		callsub(S_VIPService);
	} else {
		callsub(S_NormalService);
	}
	
	close;

// ══════════════════════════════════════════════════════════
// SUBROUTINES
// ══════════════════════════════════════════════════════════

S_VIPService:
	mes "Serviço VIP!";
	return;

S_NormalService:
	mes "Serviço normal.";
	return;

// ══════════════════════════════════════════════════════════
// EVENTOS
// ══════════════════════════════════════════════════════════

OnInit:
	// Configurações
	.cost = 500;
	end;
}
```

### 7. Uso de Constantes para Config

```javascript
// ❌ RUIM: Números mágicos espalhados

if (Zeny < 500) { }
Zeny -= 500;
mes "Custo: 500z";

// ✅ BOM: Constante definida

OnInit:
	.HEAL_COST = 500;
	.COOLDOWN = 30;
	.VIP_DISCOUNT = 50;  // Porcentagem
	end;

// Uso:
if (Zeny < .HEAL_COST) { }
Zeny -= .HEAL_COST;
mes "Custo: " + .HEAL_COST + "z";

// VANTAGENS:
// - Mudar em 1 lugar só
// - Fácil de encontrar
// - Auto-documentado
```

---

## 🐛 Erros Comuns e Soluções

### Erro 1: Parse Error

```
CONSOLE:
[Error]: script error in file 'npc/custom/test.txt' line 5
    mes "Olá
        ^

CAUSA: String não fechada (falta ")

SOLUÇÃO:
mes "Olá";  ← Adicionar "
```

### Erro 2: Missing ;

```
CONSOLE:
[Error]: Missing ';'

CAUSA: Esqueceu ponto-e-vírgula

mes "Olá"  ← ERRADO
mes "Olá";  ← CORRETO
```

### Erro 3: Undefined Label

```
CONSOLE:
[Error]: Label 'L_Menu' not found

CAUSA: goto para label inexistente

goto L_Menu;  ← Chamou
// Mas não definiu!

SOLUÇÃO:
L_Menu:
	mes "Menu";
	return;
```

### Erro 4: Variable Not Defined

```
mes .@undefined_var;  ← Nunca foi definida

SOLUÇÃO:
.@my_var = 0;  ← Sempre inicializar
mes .@my_var;
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **debugmes** - Console logging  
✅ **dispbottom** - In-game feedback  
✅ **Checkpoints** - Rastrear execução  
✅ **Nomes claros** - Variáveis descritivas  
✅ **Comentários úteis** - Explicar POR QUÊ  
✅ **Identação** - Código legível  
✅ **Validação** - Input seguro  
✅ **Organização** - Estrutura clara  
✅ **Constantes** - Config centralizada  

### Checklist de Código Limpo

- [ ] Variáveis com nomes descritivos?
- [ ] Comentários explicam POR QUÊ?
- [ ] Identação consistente?
- [ ] Input validado?
- [ ] debugmes em pontos críticos?
- [ ] Código organizado em seções?
- [ ] Constantes para valores fixos?

---

## 🔗 Próximos Passos

**Próxima Aula:** PROJETO FINAL - NPC Healer Completo

A última aula do módulo 1 é um **PROJETO INTEGRADOR**:
- Aplicar TUDO que aprendeu
- Healer com múltiplas funcionalidades
- Código profissional
- Sistema completo

**Prepare-se para:** Criar um NPC profissional completo!

---

**[→ Próxima Aula: PROJETO FINAL](aula-12-projeto-final.md)**

[← Aula Anterior](aula-10-variaveis-builtin.md) | [Voltar ao Módulo](README.md)
