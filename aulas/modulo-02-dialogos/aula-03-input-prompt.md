# Aula 03: Input do Usuário - input e prompt

## 🎯 Objetivo da Aula

Dominar a captura de dados fornecidos pelo jogador usando `input` (números/texto) e `prompt`, implementando validações robustas para criar sistemas interativos seguros.

**Duração estimada:** 2 horas  
**Nível:** Intermediário  
**Pré-requisito:** Aulas 01-02

---

## 📖 Por Que Input Importa?

Input transforma NPCs de **reativos** para **personalizados**! O jogador pode fornecer informações únicas.

### Analogia do Mundo Real

```
SEM INPUT:                  COM INPUT:
├─ NPC pergunta            ├─ "Qual seu nome?"
├─ Você clica opções       ├─ Você DIGITA "João"
├─ Escolhas limitadas      ├─ Infinitas possibilidades
└─ Genérico                └─ Personalizado
```

**Exemplos de uso:**
- Nome de pet personalizado
- Quantidade de itens
- Senha de baú
- Valor de doação
- Busca de item

---

## 💡 Comando `input` - Captura de Dados

### Sintaxe

```javascript
input .@variavel;              // Número (padrão)
input .@variavel$;             // String (com $)
input .@variavel, min, max;    // Com limites
```

### Input Numérico (Padrão)

**Capturar número:**

```javascript
prontera,150,150,4	script	Test	1_M_01	{
	mes "[NPC]";
	mes "Digite um número:";
	next;
	
	input .@number;
	
	mes "[NPC]";
	mes "Você digitou: " + .@number;
	close;
}

// TELA DO JOGADOR:
┌──────────────────────┐
│ Digite um número:    │
│                      │
│ [ 123______ ] [OK]   │ ← Input box
└──────────────────────┘

// Após digitar 123:
// .@number = 123
```

**Características:**

```
✓ Aceita apenas números
✓ Máximo: 2,147,483,647 (int32)
✓ Mínimo: -2,147,483,648
✓ Se cancelar: valor = 0
✓ Se deixar vazio: valor = 0
```

### Input com Limites (Min/Max)

**Forçar range:**

```javascript
mes "[NPC]";
mes "Digite quantidade (1-1000):";
next;

input .@amount, 1, 1000;
//              │  │   └─ Máximo
//              │  └─ Mínimo
//              └─ Variável

// Se digitar < 1: valor = 1
// Se digitar > 1000: valor = 1000
// Range automático!
```

**Exemplo prático:**

```javascript
prontera,150,150,4	script	Doador	4_M_MANAGER	{
	mes "[Doador]";
	mes "Quanto deseja doar?";
	mes "(1z - 1,000,000z)";
	next;
	
	input .@amount, 1, 1000000;
	
	// Validar se tem Zeny
	if (Zeny < .@amount) {
		mes "[Doador]";
		mes "^FF0000Zeny insuficiente!^000000";
		mes "Você tem: " + Zeny + "z";
		close;
	}
	
	// Processar doação
	Zeny -= .@amount;
	$total_doacoes += .@amount;
	
	mes "[Doador]";
	mes "^00FF00Obrigado pela doação!^000000";
	mes "Valor: " + .@amount + "z";
	close;
}
```

### Input de String (Texto)

**Capturar texto:**

```javascript
mes "[NPC]";
mes "Digite seu nome:";
next;

input .@nome$;  // ← $ indica string!

mes "[NPC]";
mes "Olá, " + .@nome$ + "!";
close;
```

**Características:**

```
✓ Aceita qualquer texto
✓ Máximo: 50 caracteres
✓ Se cancelar: string vazia ""
✓ Case-sensitive
✓ Espaços são mantidos
```

**Exemplo - Pet Naming:**

```javascript
prontera,150,150,4	script	Pet Namer	4_F_KAFRA1	{
	mes "[Pet Namer]";
	mes "Escolha um nome para seu pet!";
	mes "(Máximo 24 caracteres)";
	next;
	
	input .@pet_name$;
	
	// Validar se não está vazio
	if (.@pet_name$ == "") {
		mes "[Pet Namer]";
		mes "Você não digitou nada!";
		close;
	}
	
	// Validar tamanho (getstrlen)
	if (getstrlen(.@pet_name$) > 24) {
		mes "[Pet Namer]";
		mes "Nome muito longo!";
		mes "Máximo: 24 caracteres";
		close;
	}
	
	// Salvar nome
	$pet_name$ = .@pet_name$;
	
	mes "[Pet Namer]";
	mes "Pet nomeado: ^0000FF" + .@pet_name$ + "^000000";
	close;
}
```

---

## 🛡️ Validação de Input (CRÍTICO!)

### Por Que Validar?

```
SEM VALIDAÇÃO:             COM VALIDAÇÃO:
├─ Player digita -999      ├─ Bloqueia negativos
├─ Player digita 0         ├─ Força mínimo
├─ Player spam             ├─ Limita máximo
└─ EXPLOITS!               └─ SEGURO!
```

### Checklist de Validação

```javascript
// ✅ SEMPRE VALIDE:

// 1. Valor não é zero/vazio
if (.@value == 0) {
	mes "Valor inválido!";
	close;
}

// 2. Dentro do range esperado
if (.@value < 1 || .@value > 1000) {
	mes "Valor fora do range!";
	close;
}

// 3. Player tem recursos
if (Zeny < .@value) {
	mes "Zeny insuficiente!";
	close;
}

// 4. String não vazia
if (.@text$ == "") {
	mes "Digite algo!";
	close;
}

// 5. Tamanho da string
if (getstrlen(.@text$) > 24) {
	mes "Texto muito longo!";
	close;
}
```

---

## 🎨 Comando `prompt` - Mensagem Customizada

**O QUE FAZ:**
- Igual a `input`, mas com mensagem personalizada no input box

**Sintaxe:**

```javascript
prompt("Mensagem aqui", .@variavel);
prompt("Mensagem aqui", .@variavel, min, max);
```

**Exemplo:**

```javascript
mes "[Banco]";
mes "Quanto deseja depositar?";
next;

prompt("Valor a depositar:", .@amount, 1, Zeny);
//      │                    │          │  └─ Max = Zeny atual
//      │                    │          └─ Min = 1
//      │                    └─ Variável
//      └─ Mensagem no input box

mes "[Banco]";
mes "Depositado: " + .@amount + "z";
close;
```

**Diferença visual:**

```
input:                  prompt:
┌──────────────┐       ┌───────────────────────┐
│ [ ______ ]   │       │ Valor a depositar:    │
│      [OK]    │       │ [ ______ ]      [OK]  │
└──────────────┘       └───────────────────────┘
                        ↑ Mensagem customizada
```

---

## 📊 Exemplos Completos

### Exemplo 1: Sistema de Compra com Quantidade

```javascript
prontera,150,150,4	script	Item Shop	4_M_BARBER	{
	
	.item_id = 501;      // Red Potion
	.item_price = 50;
	.item_name$ = "Red Potion";
	
	mes "[Shop]";
	mes "^FF0000" + .item_name$ + "^000000";
	mes "Preço: ^FFD700" + .item_price + "z^000000 cada";
	next;
	
	mes "[Shop]";
	mes "Quantos deseja comprar?";
	next;
	
	// Input com limite baseado em Zeny
	.@max_affordable = Zeny / .item_price;
	
	if (.@max_affordable == 0) {
		mes "[Shop]";
		mes "^FF0000Você não tem Zeny suficiente!^000000";
		mes "Necessário: " + .item_price + "z";
		close;
	}
	
	input .@amount, 1, .@max_affordable;
	
	// Calcular custo total
	.@total_cost = .@amount * .item_price;
	
	// Confirmar
	mes "[Shop]";
	mes "Resumo da compra:";
	mes "─────────────";
	mes "Item: " + .item_name$;
	mes "Quantidade: " + .@amount;
	mes "Custo total: ^FFD700" + .@total_cost + "z^000000";
	next;
	
	mes "[Shop]";
	mes "Confirmar compra?";
	next;
	
	if (select("Sim:Não") == 2) {
		mes "[Shop]";
		mes "Compra cancelada.";
		close;
	}
	
	// Verificar peso
	if (checkweight(.item_id, .@amount) == 0) {
		mes "[Shop]";
		mes "^FF0000Inventário muito pesado!^000000";
		close;
	}
	
	// Processar compra
	Zeny -= .@total_cost;
	getitem .item_id, .@amount;
	
	mes "[Shop]";
	mes "^00FF00Compra realizada!^000000";
	mes " ";
	mes "Você ganhou:";
	mes "^0000FF" + .@amount + "x " + .item_name$ + "^000000";
	close;
}
```

### Exemplo 2: Sistema de Senha

```javascript
prontera,150,150,4	script	Cofre	4_M_ORIENT01	{
	
	.senha_correta$ = "1234";  // Config
	
	mes "[Cofre]";
	mes "Este cofre está trancado.";
	mes "Digite a senha:";
	next;
	
	input .@senha$;
	
	// Validar vazio
	if (.@senha$ == "") {
		mes "[Cofre]";
		mes "Você não digitou nada!";
		close;
	}
	
	// Verificar senha
	if (.@senha$ != .senha_correta$) {
		mes "[Cofre]";
		mes "^FF0000Senha incorreta!^000000";
		
		// Incrementar tentativas erradas
		@cofre_tentativas++;
		
		if (@cofre_tentativas >= 3) {
			mes " ";
			mes "^FF0000ALARME ATIVADO!^000000";
			sc_start SC_STONE, 5000, 0;  // Petrifica 5s
		}
		
		close;
	}
	
	// Senha correta!
	mes "[Cofre]";
	mes "^00FF00Senha correta!^000000";
	mes "O cofre abriu...";
	next;
	
	// Resetar tentativas
	@cofre_tentativas = 0;
	
	mes "[Cofre]";
	mes "Você encontrou:";
	mes "• 10,000 Zeny";
	mes "• 1x Elunium";
	
	Zeny += 10000;
	getitem 985, 1;  // Elunium
	
	// Marcar cofre como aberto
	#cofre_aberto = 1;
	
	close;
}
```

### Exemplo 3: Busca de Item

```javascript
prontera,150,150,4	script	Item Finder	4_M_SAGE_C	{
	
	mes "[Item Finder]";
	mes "Digite o nome do item";
	mes "que deseja buscar:";
	next;
	
	input .@item_name$;
	
	// Validar
	if (.@item_name$ == "") {
		mes "[Item Finder]";
		mes "Digite um nome válido!";
		close;
	}
	
	// Buscar item (getiteminfo)
	.@item_id = getitemid(.@item_name$);
	
	if (.@item_id == -1) {
		mes "[Item Finder]";
		mes "^FF0000Item não encontrado:^000000";
		mes .@item_name$;
		close;
	}
	
	// Exibir informações
	mes "[Item Finder]";
	mes "^00FF00Item Encontrado!^000000";
	mes "────────────";
	mes "Nome: ^0000FF" + getitemname(.@item_id) + "^000000";
	mes "ID: " + .@item_id;
	mes "Tipo: " + getiteminfo(.@item_id, ITEMINFO_TYPE);
	mes "Peso: " + getiteminfo(.@item_id, ITEMINFO_WEIGHT);
	close;
}
```

---

## ⚠️ Erros Comuns

### Erro 1: Não Validar

```javascript
// ❌ ERRADO:
input .@amount;
Zeny -= .@amount;  // Player pode digitar 0 ou negativo!

// ✅ CORRETO:
input .@amount, 1, 1000000;
if (Zeny < .@amount) {
	mes "Zeny insuficiente!";
	close;
}
Zeny -= .@amount;
```

### Erro 2: Esquecer $ em String

```javascript
// ❌ ERRADO:
input .@nome;  // Vai capturar como número!

// ✅ CORRETO:
input .@nome$;  // $ indica string
```

### Erro 3: Não Checar Vazio

```javascript
// ❌ ERRADO:
input .@text$;
mes "Você disse: " + .@text$;  // Pode estar vazio!

// ✅ CORRETO:
input .@text$;
if (.@text$ == "") {
	mes "Digite algo!";
	close;
}
mes "Você disse: " + .@text$;
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **input** - Capturar números e texto  
✅ **Limites** - min/max para segurança  
✅ **prompt** - Input com mensagem custom  
✅ **Validação** - SEMPRE validar inputs  
✅ **Strings** - Usar $ para texto  
✅ **getstrlen** - Checar tamanho de string  
✅ **Segurança** - Prevenir exploits  

### Checklist de Input Seguro

- [ ] Usa limites min/max quando possível?
- [ ] Valida se valor não é zero/vazio?
- [ ] Verifica recursos antes de processar?
- [ ] Checa tamanho de strings?
- [ ] Confirma operações importantes?
- [ ] Trata caso de cancelamento?
- [ ] Mensagens claras de erro?

---

## 🔗 Próximos Passos

**Próxima Aula:** Emotion e Cutin - Expressões Visuais

Você aprenderá:
- Emotions (expressões faciais)
- Cutins (imagens de personagem)
- Efeitos visuais
- Timing de efeitos
- Criar diálogos cinematográficos

**Prepare-se para:** Dar vida visual aos NPCs!

---

**[→ Próxima Aula: Emotion e Cutin](aula-04-emotion-cutin.md)**

[← Aula Anterior](aula-02-menu-select.md) | [Voltar ao Módulo](README.md)
