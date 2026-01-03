# Aula 01: Funções Locais vs Globais - Arquitetura de Código

## 🎯 Objetivo da Aula

Dominar completamente a diferença entre funções locais (callsub) e globais (callfunc), entender quando usar cada uma, criar arquitetura de código escalável, e construir sistemas modulares que podem crescer sem virar "spaghetti code".

**Duração estimada:** 2h  
**Nível:** Intermediário  
**Pré-requisito:** Módulo 3 (especialmente aulas 11-13)

---

## 📖 Revisão: Funções no rAthena

O rAthena oferece **dois tipos** de funções reutilizáveis:

### Analogia do Mundo Real

```
BIBLIOTECA PESSOAL vs BIBLIOTECA PÚBLICA:

FUNÇÕES LOCAIS (callsub):    FUNÇÕES GLOBAIS (callfunc):
═══════════════════════      ════════════════════════════

📚 Estante em casa           🏛️ Biblioteca pública
   └─ Só você acessa            └─ Todos acessam

📝 Anotações pessoais        📖 Livros publicados
   └─ No mesmo arquivo          └─ Arquivo separado

⚡ Acesso rápido             🌐 Compartilhado
   └─ Mesmo escopo              └─ Qualquer NPC
```

---

## 💡 Comparação Técnica Completa

```
╔═══════════════════╦═══════════════════════╦═══════════════════════╗
║ ASPECTO           ║ callsub (LOCAL)       ║ callfunc (GLOBAL)     ║
╠═══════════════════╬═══════════════════════╬═══════════════════════╣
║ Escopo            ║ Mesmo NPC             ║ Qualquer NPC          ║
║ Definição         ║ L_Label:              ║ function script Nome  ║
║ Chamada           ║ callsub(L_Label)      ║ callfunc("Nome")      ║
║ Arquivo           ║ Mesmo arquivo         ║ Arquivo separado      ║
║ Velocidade        ║ Mais rápido           ║ Pouco mais lento      ║
║ Reutilização      ║ Apenas esse NPC       ║ Todo o servidor       ║
║ Manutenção        ║ Local                 ║ Centralizada          ║
║ Dependências      ║ Nenhuma               ║ Precisa carregar      ║
║ Complexidade      ║ Simples               ║ Requer organização    ║
║ Uso ideal         ║ Lógica específica     ║ Utilitários gerais    ║
╚═══════════════════╩═══════════════════════╩═══════════════════════╝
```

---

## 📊 Exemplo 1: Função Local Detalhada

```javascript
//═══════════════════════════════════════════════════════════
// EXEMPLO: LOJA COM FUNÇÕES LOCAIS
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Loja Básica	4_M_01	{
	
	mes "[Loja Básica]";
	mes "Bem-vindo!";
	next;
	
L_Menu:
	mes "[Loja Básica]";
	mes "O que deseja?";
	next;
	
	switch(select("Comprar:Vender:Ver Estoque:Sair")) {
		case 1: callsub(L_Comprar); break;
		case 2: callsub(L_Vender); break;
		case 3: callsub(L_Estoque); break;
		case 4: close;
	}
	
	goto L_Menu;

// ═══════════════════════════════════════════════════════════
// FUNÇÕES LOCAIS (SUBROTINAS)
// ═══════════════════════════════════════════════════════════

L_Comprar:
	// Função LOCAL - Só este NPC usa
	
	mes "[Loja Básica]";
	mes "Sistema de compra!";
	mes " ";
	mes "Itens disponíveis:";
	mes "1. Red Potion - 50z";
	mes "2. Blue Potion - 200z";
	next;
	
	.@escolha = select("Red Potion:Blue Potion:Cancelar");
	
	if (.@escolha == 3) return;
	
	// Definir item e preço
	if (.@escolha == 1) {
		.@item_id = 501;
		.@preco = 50;
	} else {
		.@item_id = 505;
		.@preco = 200;
	}
	
	// Processar compra (usando outra subrotina local)
	callsub(L_ProcessarCompra, .@item_id, .@preco);
	
	return;

L_ProcessarCompra:
	// Função LOCAL que recebe parâmetros
	
	.@item = getarg(0);
	.@custo = getarg(1);
	.@nome$ = getitemname(.@item);
	
	mes "[Loja Básica]";
	mes "Comprar ^00FF00" + .@nome$ + "^000000?";
	mes "Preço: ^FFD700" + .@custo + "z^000000";
	next;
	
	if (select("Sim:Não") == 2) {
		mes "[Loja Básica]";
		mes "Cancelado!";
		return;
	}
	
	// Validar zeny
	if (Zeny < .@custo) {
		mes "[Loja Básica]";
		mes "^FF0000Zeny insuficiente!^000000";
		return;
	}
	
	// Executar compra
	Zeny -= .@custo;
	getitem .@item, 1;
	
	// Atualizar estatísticas do NPC
	.vendas_total++;
	.lucro_total += .@custo;
	
	emotion e_cash;
	
	mes "[Loja Básica]";
	mes "^00FF00Compra realizada!^000000";
	
	return;

L_Vender:
	mes "[Loja Básica]";
	mes "Sistema de venda!";
	mes "(Em desenvolvimento)";
	return;

L_Estoque:
	mes "[Loja Básica]";
	mes "^FFD700═══ ESTATÍSTICAS ═══^000000";
	mes " ";
	mes "Vendas totais: " + .vendas_total;
	mes "Lucro total: " + .lucro_total + "z";
	return;

// ═══════════════════════════════════════════════════════════
// INICIALIZAÇÃO
// ═══════════════════════════════════════════════════════════

OnInit:
	.vendas_total = 0;
	.lucro_total = 0;
	end;
}
```

**Características das Funções Locais:**

```
✅ VANTAGENS:
├─ Acesso direto a variáveis .npc
├─ Mais rápidas (sem overhead)
├─ Não precisa carregar arquivo externo
├─ Simples de implementar
└─ Ideal para lógica específica

❌ DESVANTAGENS:
├─ Não pode ser reutilizada por outros NPCs
├─ Código duplicado se precisar em múltiplos NPCs
├─ Arquivo pode ficar muito grande
└─ Manutenção descentralizada
```

---

## 🎮 Exemplo 2: Função Global Detalhada

```javascript
//═══════════════════════════════════════════════════════════
// Arquivo: npc/functions/shop_utils.txt
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNÇÃO GLOBAL: VALIDAR COMPRA
// 
// Parâmetros:
//   0: int - Item ID
//   1: int - Quantidade
//   2: int - Preço unitário
//
// Retorno:
//   1 = Pode comprar
//   0 = Não pode comprar
// ═══════════════════════════════════════════════════════════
function	script	ValidarCompra	{
	.@item_id = getarg(0);
	.@quantidade = getarg(1);
	.@preco_unit = getarg(2);
	
	.@custo_total = .@quantidade * .@preco_unit;
	.@nome$ = getitemname(.@item_id);
	
	// Validação 1: Item existe?
	if (.@nome$ == "null") {
		mes "^FF0000Item inválido!^000000";
		return 0;
	}
	
	// Validação 2: Quantidade válida?
	if (.@quantidade <= 0) {
		mes "^FF0000Quantidade inválida!^000000";
		return 0;
	}
	
	// Validação 3: Tem zeny?
	if (Zeny < .@custo_total) {
		mes "^FF0000Zeny insuficiente!^000000";
		mes "Precisa: " + .@custo_total + "z";
		mes "Você tem: " + Zeny + "z";
		return 0;
	}
	
	// Validação 4: Tem espaço no inventário?
	if (!checkweight(.@item_id, .@quantidade)) {
		mes "^FF0000Inventário cheio!^000000";
		return 0;
	}
	
	// Todas validações passaram!
	return 1;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO GLOBAL: EXECUTAR COMPRA
//
// Parâmetros:
//   0: int - Item ID
//   1: int - Quantidade
//   2: int - Preço unitário
//
// Retorno: nenhum (void)
// ═══════════════════════════════════════════════════════════
function	script	ExecutarCompra	{
	.@item_id = getarg(0);
	.@quantidade = getarg(1);
	.@preco_unit = getarg(2);
	
	.@custo_total = .@quantidade * .@preco_unit;
	.@nome$ = getitemname(.@item_id);
	
	// Debitar zeny
	Zeny -= .@custo_total;
	
	// Dar item
	getitem .@item_id, .@quantidade;
	
	// Feedback visual
	emotion e_cash;
	specialeffect2 EF_COIN;
	
	// Mensagem
	mes "^00FF00Compra realizada!^000000";
	mes " ";
	mes "Item: " + .@nome$ + " x" + .@quantidade;
	mes "Total: " + .@custo_total + "z";
	
	// Log
	dispbottom "Comprou " + .@quantidade + "x " + .@nome$ + " por " + .@custo_total + "z";
	
	return;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO GLOBAL: FORMATAR PREÇO
//
// Parâmetros:
//   0: int - Preço
//
// Retorno: string - Preço formatado com separadores
// ═══════════════════════════════════════════════════════════
function	script	FormatarPreco	{
	.@preco = getarg(0);
	.@str$ = "" + .@preco;
	.@len = getstrlen(.@str$);
	.@result$ = "";
	.@count = 0;
	
	// Adicionar separadores de milhar
	for (.@i = .@len - 1; .@i >= 0; .@i--) {
		if (.@count == 3) {
			.@result$ = "," + .@result$;
			.@count = 0;
		}
		
		.@result$ = charat(.@str$, .@i) + .@result$;
		.@count++;
	}
	
	return .@result$ + "z";
}

//═══════════════════════════════════════════════════════════
// Arquivo: npc/npcs/loja_armas.txt
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Loja de Armas	4_M_03	{
	
	mes "[Loja de Armas]";
	mes "Armas de qualidade!";
	next;
	
	mes "[Loja de Armas]";
	mes "Escolha uma arma:";
	mes " ";
	mes "1. Knife - " + callfunc("FormatarPreco", 300);
	mes "2. Sword - " + callfunc("FormatarPreco", 5000);
	mes "3. Two-Handed Sword - " + callfunc("FormatarPreco", 15000);
	next;
	
	.@escolha = select("Knife:Sword:Two-Handed Sword:Cancelar");
	
	if (.@escolha == 4) close;
	
	// Definir item e preço
	switch (.@escolha) {
		case 1: .@item = 1201; .@preco = 300; break;
		case 2: .@item = 1101; .@preco = 5000; break;
		case 3: .@item = 1101; .@preco = 15000; break;
	}
	
	mes "[Loja de Armas]";
	mes "Quantidade? (1-100)";
	input .@qtd, 1, 100;
	
	// USAR FUNÇÃO GLOBAL para validar
	if (!callfunc("ValidarCompra", .@item, .@qtd, .@preco)) {
		close;
	}
	
	// Confirmar
	.@total$ = callfunc("FormatarPreco", .@qtd * .@preco);
	.@nome$ = getitemname(.@item);
	
	mes "[Loja de Armas]";
	mes "Confirmar compra?";
	mes " ";
	mes "Item: ^00FF00" + .@nome$ + "^000000";
	mes "Quantidade: ^00FF00" + .@qtd + "^000000";
	mes "Total: ^FFD700" + .@total$ + "^000000";
	next;
	
	if (select("Confirmar:Cancelar") == 2) {
		mes "[Loja de Armas]";
		mes "Cancelado!";
		close;
	}
	
	// USAR FUNÇÃO GLOBAL para executar
	callfunc("ExecutarCompra", .@item, .@qtd, .@preco);
	
	close;
}

//═══════════════════════════════════════════════════════════
// Arquivo: npc/npcs/loja_pocoes.txt
//═══════════════════════════════════════════════════════════

payon,150,150,4	script	Loja de Poções	4_F_02	{
	
	mes "[Loja de Poções]";
	mes "Poções curativas!";
	next;
	
	mes "[Loja de Poções]";
	mes "Escolha uma poção:";
	mes " ";
	mes "1. Red Potion - " + callfunc("FormatarPreco", 50);
	mes "2. Orange Potion - " + callfunc("FormatarPreco", 200);
	mes "3. White Potion - " + callfunc("FormatarPreco", 1200);
	next;
	
	.@escolha = select("Red Potion:Orange Potion:White Potion:Cancelar");
	
	if (.@escolha == 4) close;
	
	// Definir item e preço
	switch (.@escolha) {
		case 1: .@item = 501; .@preco = 50; break;
		case 2: .@item = 502; .@preco = 200; break;
		case 3: .@item = 504; .@preco = 1200; break;
	}
	
	mes "[Loja de Poções]";
	mes "Quantidade? (1-500)";
	input .@qtd, 1, 500;
	
	// MESMAS FUNÇÕES GLOBAIS!
	if (!callfunc("ValidarCompra", .@item, .@qtd, .@preco)) {
		close;
	}
	
	// Confirmar
	.@total$ = callfunc("FormatarPreco", .@qtd * .@preco);
	.@nome$ = getitemname(.@item);
	
	mes "[Loja de Poções]";
	mes "Confirmar compra?";
	mes " ";
	mes "Item: ^00FF00" + .@nome$ + "^000000";
	mes "Quantidade: ^00FF00" + .@qtd + "^000000";
	mes "Total: ^FFD700" + .@total$ + "^000000";
	next;
	
	if (select("Confirmar:Cancelar") == 2) close;
	
	// MESMA FUNÇÃO GLOBAL!
	callfunc("ExecutarCompra", .@item, .@qtd, .@preco);
	
	close;
}
```

**Reutilização:**

```
shop_utils.txt (3 funções)
├─→ loja_armas.txt (usa todas 3)
└─→ loja_pocoes.txt (usa todas 3)

BENEFÍCIO:
- 1 código de validação para N lojas
- Correção de bug em 1 lugar afeta todos
- Manutenção centralizada
- Código mais limpo
```

---

## 🔢 Decisão: Quando Usar Cada Tipo?

### Use callsub (Local) quando:

```
✅ Lógica ESPECÍFICA deste NPC
✅ Acessa variáveis .npc frequentemente
✅ Performance crítica (chamadas frequentes)
✅ Não será reutilizado
✅ Parte do fluxo do NPC (menu, estados)

EXEMPLOS:
- Submenu do NPC
- Processar quest específica
- Estados da máquina de estados
- Lógica de negócio única
```

### Use callfunc (Global) quando:

```
✅ Utilitário GENÉRICO
✅ Será usado por MÚLTIPLOS NPCs
✅ Validações comuns
✅ Formatação/Parsing
✅ Cálculos matemáticos
✅ Pode virar biblioteca

EXEMPLOS:
- Validar level/zeny/item
- Formatar números/datas
- Calcular distância
- Gerar número aleatório ponderado
- Sistema de log
```

---

## 📚 Arquitetura Recomendada

### Estrutura de Pastas

```
npc/
├─ functions/               (FUNÇÕES GLOBAIS)
│  ├─ validacoes.txt       (ValidarLevel, ValidarZeny, etc)
│  ├─ formatacao.txt       (FormatarNumero, FormatarTempo, etc)
│  ├─ matematica.txt       (Calcular*, Converter*, etc)
│  ├─ shop_utils.txt       (Funções de loja)
│  ├─ quest_utils.txt      (Funções de quest)
│  └─ log.txt              (Sistema de log)
│
├─ npcs/                   (NPCs COM FUNÇÕES LOCAIS)
│  ├─ prontera/
│  │  ├─ loja_armas.txt
│  │  └─ loja_pocoes.txt
│  │
│  ├─ payon/
│  └─ ...
│
└─ scripts_main.conf       (Carrega tudo)
```

### Padrão de Nomenclatura

```
FUNÇÕES GLOBAIS:
- PascalCase
- Verbo + Substantivo
- Descritivo

Exemplos:
✅ ValidarLevel
✅ FormatarZeny
✅ CalcularDistancia
✅ ExecutarCompra

❌ vl      (muito curto)
❌ check   (genérico demais)
❌ func1   (sem significado)
```

```
FUNÇÕES LOCAIS:
- Prefixo L_
- Snake_case ou PascalCase
- Contexto do NPC

Exemplos:
✅ L_MenuPrincipal
✅ L_ProcessarCompra
✅ L_ValidarQuest
✅ L_MostrarEstoque

❌ L_A     (sem significado)
❌ Menu    (sem prefixo L_)
```

---

## 📚 Resumo

Você aprendeu:

✅ **callsub** - Funções locais (mesmo NPC)  
✅ **callfunc** - Funções globais (qualquer NPC)  
✅ **Quando usar cada uma** - Decisão correta  
✅ **Arquitetura** - Organização de código  
✅ **Reutilização** - DRY (Don't Repeat Yourself)  
✅ **Manutenção** - Centralizada vs Distribuída  
✅ **Performance** - Tradeoffs  
✅ **Boas práticas** - Nomenclatura e estrutura  

### Checklist de Maestria

- [ ] Sei quando usar callsub vs callfunc?
- [ ] Organizo funções em arquivos apropriados?
- [ ] Nomeio funções descritivamente?
- [ ] Documento parâmetros e retornos?
- [ ] Evito duplicação de código?
- [ ] Centralizo utilitários comuns?
- [ ] Crio bibliotecas reutilizáveis?

### Regra de Ouro

```
"Se vai usar em 1 NPC → callsub"
"Se vai usar em 2+ NPCs → callfunc"

Quando em dúvida:
└─ Comece com callsub
   └─ Se precisar em outro NPC, refatore para callfunc
```

### Matriz de Decisão

```
PERGUNTA: Essa função...

...é específica deste NPC?
├─ SIM → callsub
└─ NÃO → próxima pergunta

...será usada por outros NPCs?
├─ SIM → callfunc
└─ NÃO → callsub

...é um utilitário genérico?
├─ SIM → callfunc
└─ NÃO → callsub

...acessa variáveis .npc frequentemente?
├─ SIM → callsub
└─ NÃO → callfunc
```

---

**[→ Próxima Aula: Parâmetros e Retorno Avançados](aula-02-parametros-retorno.md)**

[← Voltar ao Módulo](README.md)

