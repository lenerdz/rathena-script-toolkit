# Aula 11: Labels e goto - Controle de Fluxo Direto

## 🎯 Objetivo da Aula

Dominar o uso de labels e goto para controle de fluxo direto, entender quando usar (e quando NÃO usar), implementar máquinas de estado, sistemas de menu complexos e fluxos não-lineares em scripts rAthena.

**Duração estimada:** 2h  
**Nível:** Intermediário/Avançado  
**Pré-requisito:** Aulas 01-10

---

## 📖 O Que São Labels e goto?

**Labels** são **marcadores** no código. **goto** é um comando que **pula diretamente** para um label!

### Analogia do Mundo Real

```
LIVRO "ESCOLHA SUA AVENTURA":

Normal (sequencial):     Com goto (não-linear):
════════════════         ══════════════════════

Página 1                 Página 1
Página 2                 "Abrir porta? → Pág 15"
Página 3                 "Fugir? → Pág 42"
Página 4                 
...                      Você escolhe e PULA
Página 100               direto para outra página!
                         
Leitura linear           Leitura não-linear
```

**goto** = "Pule para esse ponto do código!"

---

## 💡 Sintaxe Básica

### Definir um Label

```javascript
L_NomeDoLabel:
    // Código aqui
```

**Regras:**
- Começa com letra ou `_`
- Pode ter números (L_Label1, L_Label2)
- Termina com `:` (dois pontos)
- Convenção: Prefixo `L_` para labels

### Pular para um Label

```javascript
goto L_NomeDoLabel;
```

### Exemplo Simples

```javascript
prontera,150,150,4	script	Exemplo goto	4_M_SAGE_C	{
	
	mes "[Exemplo]";
	mes "Início do script";
	next;
	
	// Pula para L_Final
	goto L_Final;
	
	// Este código NUNCA executa!
	mes "[Exemplo]";
	mes "Esta mensagem não aparece!";
	next;
	
L_Final:
	mes "[Exemplo]";
	mes "Pulou direto para cá!";
	close;
}
```

**Fluxo:**

```
START
  ↓
"Início"
  ↓
goto L_Final ───────┐
  ↓ (pula)          │
CÓDIGO              │
IGNORADO            │
  ↓                 │
L_Final: ←──────────┘
  ↓
"Pulou direto"
  ↓
CLOSE
```

---

## 📊 Exemplo 1: Menu com Labels

```javascript
//═══════════════════════════════════════════════════════════
// MENU SIMPLES COM LABELS
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Menu NPC	4_M_BARBER	{
	
L_Menu:
	mes "[Menu NPC]";
	mes "Escolha uma opção:";
	next;
	
	switch(select("Ver Info:Comprar:Vender:Sair")) {
		case 1: goto L_Info;
		case 2: goto L_Comprar;
		case 3: goto L_Vender;
		case 4: goto L_Sair;
	}

L_Info:
	mes "[Menu NPC]";
	mes "Informações sobre a loja!";
	mes "Vendemos de tudo!";
	next;
	goto L_Menu;  // ← Volta ao menu

L_Comprar:
	mes "[Menu NPC]";
	mes "Sistema de compra!";
	mes " ";
	mes "Zeny: ^00FF00" + Zeny + "z^000000";
	next;
	goto L_Menu;  // ← Volta ao menu

L_Vender:
	mes "[Menu NPC]";
	mes "Sistema de venda!";
	mes "Traga seus itens!";
	next;
	goto L_Menu;  // ← Volta ao menu

L_Sair:
	mes "[Menu NPC]";
	mes "Até logo!";
	close;
}
```

**Visualização do Fluxo:**

```
      L_Menu
         ↓
    ┌────┴────┐
    │ SELECT  │
    └┬──┬──┬──┬┘
     │  │  │  └─────→ L_Sair → CLOSE
     │  │  └────────→ L_Vender
     │  └───────────→ L_Comprar    ↓
     └──────────────→ L_Info        │
                      ↓  ↓  ↓       │
                      └──┴──┴───────┘
                    (todos voltam)
```

---

## 🎮 Exemplo 2: Máquina de Estados

```javascript
//═══════════════════════════════════════════════════════════
// QUEST COM MÚLTIPLOS ESTADOS
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Quest Master	4_M_SAGE_A	{
	
	// ══════════════════════════════════════════════════════
	// ROTEAMENTO POR ESTADO
	// ══════════════════════════════════════════════════════
	
	switch(#quest_estado) {
		case 0: goto L_Inicio;
		case 1: goto L_Coletando;
		case 2: goto L_Entregando;
		case 3: goto L_Recompensa;
		case 4: goto L_Completa;
		default: goto L_Erro;
	}

L_Inicio:
	// ═══════════════════════════════════════════════════════
	// ESTADO 0: QUEST NÃO INICIADA
	// ═══════════════════════════════════════════════════════
	
	mes "[Quest Master]";
	mes "Preciso de sua ajuda!";
	mes "Colete ^00FF0010 Red Potions^000000 para mim!";
	next;
	
	if (select("Aceitar:Recusar") == 2) {
		mes "[Quest Master]";
		mes "Que pena...";
		close;
	}
	
	#quest_estado = 1;
	mes "[Quest Master]";
	mes "Ótimo! Volte quando tiver!";
	close;

L_Coletando:
	// ═══════════════════════════════════════════════════════
	// ESTADO 1: COLETANDO ITENS
	// ═══════════════════════════════════════════════════════
	
	.@tem = countitem(501);
	
	mes "[Quest Master]";
	mes "Progresso: ^00FF00" + .@tem + "/10^000000 Red Potions";
	next;
	
	if (.@tem < 10) {
		mes "[Quest Master]";
		mes "Continue coletando!";
		close;
	}
	
	mes "[Quest Master]";
	mes "Você conseguiu!";
	mes "Quer entregar agora?";
	next;
	
	if (select("Entregar:Ainda não") == 2) {
		mes "[Quest Master]";
		mes "Ok, volte quando quiser!";
		close;
	}
	
	// Avança para entrega
	goto L_Entregando;

L_Entregando:
	// ═══════════════════════════════════════════════════════
	// ESTADO 2: ENTREGANDO ITENS
	// ═══════════════════════════════════════════════════════
	
	if (countitem(501) < 10) {
		mes "[Quest Master]";
		mes "^FF0000Você não tem os itens!^000000";
		#quest_estado = 1;  // Volta para coletar
		close;
	}
	
	delitem 501, 10;
	#quest_estado = 3;
	
	mes "[Quest Master]";
	mes "Perfeito!";
	mes "Aqui está sua recompensa!";
	next;
	
	// Continua para recompensa
	goto L_Recompensa;

L_Recompensa:
	// ═══════════════════════════════════════════════════════
	// ESTADO 3: DANDO RECOMPENSA
	// ═══════════════════════════════════════════════════════
	
	getitem 512, 5;  // 5 Apples
	Zeny += 10000;
	getexp 5000, 0;
	
	#quest_estado = 4;
	
	emotion e_no1;
	
	mes "[Quest Master]";
	mes "^00FF00Recompensas:^000000";
	mes "- 5 Apples";
	mes "- 10,000 Zeny";
	mes "- 5,000 EXP";
	next;
	
	// Continua para completa
	goto L_Completa;

L_Completa:
	// ═══════════════════════════════════════════════════════
	// ESTADO 4: QUEST COMPLETA
	// ═══════════════════════════════════════════════════════
	
	mes "[Quest Master]";
	mes "Obrigado novamente pela ajuda!";
	mes " ";
	mes "^FFD700[Quest Completa]^000000";
	close;

L_Erro:
	// ═══════════════════════════════════════════════════════
	// ESTADO INVÁLIDO
	// ═══════════════════════════════════════════════════════
	
	mes "[Quest Master]";
	mes "^FF0000ERRO: Estado inválido!^000000";
	mes "Contate um GM.";
	mes "Estado atual: " + #quest_estado;
	close;
}
```

**Diagrama de Estados:**

```
┌─────────────┐
│  L_Inicio   │ Estado 0
│   (Quest    │
│ não inic.)  │
└──────┬──────┘
       │ Aceitar
       ↓
┌─────────────┐
│ L_Coletando │ Estado 1
│  (Coletar   │
│   itens)    │
└──────┬──────┘
       │ 10 itens
       ↓
┌─────────────┐
│L_Entregando │ Estado 2
│ (Entrega    │
│   itens)    │
└──────┬──────┘
       │ Entregue
       ↓
┌─────────────┐
│L_Recompensa │ Estado 3
│   (Dar      │
│ rewards)    │
└──────┬──────┘
       │ Dado
       ↓
┌─────────────┐
│ L_Completa  │ Estado 4
│   (Quest    │
│  completa)  │
└─────────────┘
```

---

## 🔄 Exemplo 3: Loop com Labels

```javascript
//═══════════════════════════════════════════════════════════
// LOOP USANDO GOTO (Alternativa a while)
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Contador	4_M_SAGE_B	{
	
	mes "[Contador]";
	mes "Vou contar até 5 usando goto!";
	next;
	
	.@count = 1;

L_Loop:
	mes "[Contador]";
	mes "Contagem: ^00FF00" + .@count + "^000000";
	next;
	
	.@count++;
	
	// Condição de loop
	if (.@count <= 5) {
		goto L_Loop;  // ← Volta ao início
	}
	
	mes "[Contador]";
	mes "^FFD700Contagem completa!^000000";
	close;
}
```

**Equivalente com while:**

```javascript
.@count = 1;
while (.@count <= 5) {
	mes "[Contador]";
	mes "Contagem: ^00FF00" + .@count + "^000000";
	next;
	.@count++;
}
```

---

## ⚠️ Quando NÃO Usar goto

### 1. Spaghetti Code (Código Macarrão)

```javascript
// ❌ MUITO RUIM - Impossível de entender!
goto L_A;

L_B:
	mes "B";
	goto L_D;

L_A:
	mes "A";
	goto L_C;

L_D:
	mes "D";
	goto L_End;

L_C:
	mes "C";
	goto L_B;

L_End:
	close;

// Ordem de execução: A → C → B → D → End
// CONFUSO DEMAIS!
```

### 2. Quando Loop Resolve

```javascript
// ❌ RUIM - goto desnecessário
.@i = 0;
L_Loop:
	mes .@i;
	.@i++;
	if (.@i < 10) goto L_Loop;

// ✅ BOM - Use loop!
for (.@i = 0; .@i < 10; .@i++) {
	mes .@i;
}
```

### 3. Pular Para Trás Sem Controle

```javascript
// ❌ PERIGO - Loop infinito!
L_Start:
	mes "Vai executar infinitamente!";
	goto L_Start;  // ← NUNCA PARA!
```

---

## ✅ Quando Usar goto

### 1. Máquinas de Estado

```
✅ Quest com múltiplos estados
✅ Sistema de progressão
✅ Fluxos complexos não-lineares
```

### 2. Menus Hierárquicos

```
✅ Menu principal → Submenus
✅ "Voltar ao menu anterior"
✅ Navegação complexa
```

### 3. Tratamento de Erros

```
✅ goto L_Erro ao detectar problema
✅ Centralizar mensagens de erro
✅ Cleanup antes de sair
```

### 4. Early Exit de Múltiplos Níveis

```
✅ Sair de loops aninhados
✅ Pular validações após erro
✅ Ir direto para fim
```

---

## 🎯 Exemplo 4: Sistema de Navegação Complexo

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE LOJA COM NAVEGAÇÃO COMPLETA
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Super Loja	4_M_01	{

L_MenuPrincipal:
	// ═══════════════════════════════════════════════════════
	// MENU PRINCIPAL
	// ═══════════════════════════════════════════════════════
	
	mes "[Super Loja]";
	mes "^FFD700═══ MENU PRINCIPAL ═══^000000";
	mes " ";
	mes "Zeny: ^00FF00" + Zeny + "z^000000";
	next;
	
	switch(select("Armas:Armaduras:Consumíveis:Vender:Sair")) {
		case 1: goto L_Armas;
		case 2: goto L_Armaduras;
		case 3: goto L_Consumiveis;
		case 4: goto L_Vender;
		case 5: goto L_Sair;
	}

L_Armas:
	// ═══════════════════════════════════════════════════════
	// CATEGORIA: ARMAS
	// ═══════════════════════════════════════════════════════
	
	mes "[Super Loja]";
	mes "^FF0000═══ ARMAS ═══^000000";
	next;
	
	switch(select("Espadas:Lanças:Arcos:Voltar")) {
		case 1: goto L_Armas_Espadas;
		case 2: goto L_Armas_Lancas;
		case 3: goto L_Armas_Arcos;
		case 4: goto L_MenuPrincipal;
	}

L_Armas_Espadas:
	mes "[Super Loja]";
	mes "^0000FF═══ ESPADAS ═══^000000";
	mes " ";
	mes "1. Knife - 300z";
	mes "2. Cutter - 1,500z";
	mes "3. Sword - 5,000z";
	next;
	
	.@opt = select("Knife:Cutter:Sword:Voltar");
	
	if (.@opt == 4) goto L_Armas;
	
	// Array com IDs e preços
	setarray .@ids[0], 1201, 1202, 1203;
	setarray .@preco[0], 300, 1500, 5000;
	
	.@item = .@ids[.@opt - 1];
	.@custo = .@preco[.@opt - 1];
	
	goto L_Comprar;

L_Armas_Lancas:
	mes "[Super Loja]";
	mes "^0000FF═══ LANÇAS ═══^000000";
	mes " ";
	mes "1. Spear - 1,000z";
	mes "2. Pike - 3,500z";
	next;
	
	.@opt = select("Spear:Pike:Voltar");
	
	if (.@opt == 3) goto L_Armas;
	
	setarray .@ids[0], 1401, 1402;
	setarray .@preco[0], 1000, 3500;
	
	.@item = .@ids[.@opt - 1];
	.@custo = .@preco[.@opt - 1];
	
	goto L_Comprar;

L_Armas_Arcos:
	mes "[Super Loja]";
	mes "^0000FF═══ ARCOS ═══^000000";
	mes " ";
	mes "1. Bow - 1,000z";
	mes "2. Crossbow - 3,000z";
	next;
	
	.@opt = select("Bow:Crossbow:Voltar");
	
	if (.@opt == 3) goto L_Armas;
	
	setarray .@ids[0], 1701, 1702;
	setarray .@preco[0], 1000, 3000;
	
	.@item = .@ids[.@opt - 1];
	.@custo = .@preco[.@opt - 1];
	
	goto L_Comprar;

L_Armaduras:
	mes "[Super Loja]";
	mes "Em breve!";
	next;
	goto L_MenuPrincipal;

L_Consumiveis:
	mes "[Super Loja]";
	mes "^00FF00═══ CONSUMÍVEIS ═══^000000";
	mes " ";
	mes "1. Red Potion - 50z";
	mes "2. Orange Potion - 200z";
	mes "3. Yellow Potion - 500z";
	next;
	
	.@opt = select("Red Potion:Orange Potion:Yellow Potion:Voltar");
	
	if (.@opt == 4) goto L_MenuPrincipal;
	
	setarray .@ids[0], 501, 502, 503;
	setarray .@preco[0], 50, 200, 500;
	
	.@item = .@ids[.@opt - 1];
	.@custo = .@preco[.@opt - 1];
	
	goto L_Comprar;

L_Comprar:
	// ═══════════════════════════════════════════════════════
	// LÓGICA DE COMPRA (CENTRALIZADA)
	// ═══════════════════════════════════════════════════════
	
	.@nome$ = getitemname(.@item);
	
	mes "[Super Loja]";
	mes "Comprar ^00FF00" + .@nome$ + "^000000?";
	mes "Preço: ^FFD700" + .@custo + "z^000000";
	next;
	
	if (select("Sim:Não") == 2) {
		mes "[Super Loja]";
		mes "Cancelado!";
		next;
		goto L_MenuPrincipal;
	}
	
	if (Zeny < .@custo) {
		mes "[Super Loja]";
		mes "^FF0000Zeny insuficiente!^000000";
		next;
		goto L_MenuPrincipal;
	}
	
	Zeny -= .@custo;
	getitem .@item, 1;
	
	emotion e_cash;
	
	mes "[Super Loja]";
	mes "^00FF00Compra realizada!^000000";
	mes " ";
	mes "Item: " + .@nome$;
	mes "Pago: " + .@custo + "z";
	mes "Restante: " + Zeny + "z";
	next;
	
	goto L_MenuPrincipal;

L_Vender:
	mes "[Super Loja]";
	mes "Sistema de venda em breve!";
	next;
	goto L_MenuPrincipal;

L_Sair:
	mes "[Super Loja]";
	mes "Volte sempre!";
	close;
}
```

**Estrutura de Navegação:**

```
L_MenuPrincipal
├─ L_Armas
│  ├─ L_Armas_Espadas → L_Comprar
│  ├─ L_Armas_Lancas  → L_Comprar
│  └─ L_Armas_Arcos   → L_Comprar
├─ L_Armaduras
├─ L_Consumiveis → L_Comprar
├─ L_Vender
└─ L_Sair

L_Comprar (centralizado)
└─ Volta para L_MenuPrincipal
```

---

## 📚 Boas Práticas

### ✅ Faça

```
✅ Use nomes descritivos (L_MenuPrincipal)
✅ Comente a função de cada label
✅ Mantenha fluxo compreensível
✅ Use para máquinas de estado
✅ Centralize lógica similar (L_Comprar)
✅ Sempre volte ao menu principal
```

### ❌ Evite

```
❌ Nomes genéricos (L_A, L_B, L_C)
❌ Muitos gotos entrelaçados
❌ Loops complexos com goto
❌ Pular para dentro de blocos
❌ goto sem necessidade
❌ Spaghetti code
```

---

## 📚 Resumo

Você aprendeu:

✅ **Labels** - Marcadores no código  
✅ **goto** - Pular para label  
✅ **Máquinas de estado** - Quest com estados  
✅ **Navegação complexa** - Menus hierárquicos  
✅ **Quando usar** - Estados, menus, erros  
✅ **Quando NÃO usar** - Spaghetti, loops simples  
✅ **Boas práticas** - Nomes claros, fluxo lógico  
✅ **Centralização** - Lógica compartilhada  

### Checklist de Maestria

- [ ] Entende diferença entre label e goto?
- [ ] Consegue criar máquina de estados?
- [ ] Usa goto apenas quando necessário?
- [ ] Evita spaghetti code?
- [ ] Prefere loops a goto quando possível?
- [ ] Nomeia labels descritivamente?
- [ ] Consegue debugar fluxo com goto?

### Regra de Ouro

```
"goto é uma ferramenta, não uma solução"

Use quando:
├─ Simplifica código complexo
├─ Melhora legibilidade
└─ Não há alternativa melhor

Evite quando:
├─ Loop resolve
├─ if/else é suficiente
└─ Deixa código confuso
```

### Templates

```javascript
// TEMPLATE: Máquina de Estados
switch(#estado) {
	case 0: goto L_Estado0;
	case 1: goto L_Estado1;
	case 2: goto L_Estado2;
}

// TEMPLATE: Menu com volta
L_Menu:
	switch(select("Op1:Op2:Sair")) {
		case 1: goto L_Op1;
		case 2: goto L_Op2;
		case 3: goto L_Sair;
	}

L_Op1:
	// Faz algo
	goto L_Menu;  // Volta

L_Op2:
	// Faz algo
	goto L_Menu;  // Volta

L_Sair:
	close;

// TEMPLATE: Centralizar lógica
L_ProcessarItem:
	// Lógica compartilhada
	// Usa variáveis .@item, .@quantidade
	goto L_MenuPrincipal;
```

---

**[→ Próxima Aula: callsub e Subrotinas](aula-12-callsub.md)**

[← Aula Anterior](aula-10-otimizacao-loops.md) | [Voltar ao Módulo](README.md)
