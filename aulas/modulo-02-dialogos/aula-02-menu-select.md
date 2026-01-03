# Aula 02: Sistema de Menu - menu e select

## 🎯 Objetivo da Aula

Dominar a criação de menus interativos usando `menu` e `select`, permitindo que jogadores façam escolhas que direcionam o fluxo do diálogo e funcionalidades do NPC.

**Duração estimada:** 1h 30min  
**Nível:** Iniciante/Intermediário  
**Pré-requisito:** Aula 01 (mes, next, close)

---

## 📖 Por Que Menus Importam?

Menus transformam NPCs **passivos** em **interativos**! O jogador deixa de apenas ler e passa a **decidir** o rumo da conversa.

### Analogia do Mundo Real

```
SEM MENU:                   COM MENU:
├─ Atendente fala tudo     ├─ "O que deseja?"
├─ Você apenas ouve        ├─ 1. Comprar
├─ Sem controle            ├─ 2. Vender
└─ Monótono                ├─ 3. Sair
                           └─ VOCÊ escolhe!
```

**Menus = Interatividade = Engajamento**

---

## 💡 Dois Comandos de Menu

### 1. `select` - Menu Simples (MAIS USADO)

**O QUE FAZ:**
- Cria menu numerado
- Retorna número da opção (1, 2, 3...)
- Simples e direto

**Sintaxe:**

```javascript
select("Opção1:Opção2:Opção3");
```

**Exemplo básico:**

```javascript
prontera,150,150,4	script	Test	1_M_01	{
	mes "[NPC]";
	mes "Escolha uma opção:";
	next;
	
	.@choice = select("Opção A:Opção B:Opção C");
	
	mes "[NPC]";
	mes "Você escolheu: " + .@choice;
	close;
}

// TELA DO JOGADOR:
┌─────────────────────┐
│ [NPC]               │
│ Escolha uma opção:  │
│                     │
│ 1. Opção A          │ ← Clicável
│ 2. Opção B          │
│ 3. Opção C          │
└─────────────────────┘

// Se clicar em "Opção B":
// .@choice = 2
```

**Características:**

```
✓ Separa opções com : (dois-pontos)
✓ Retorna 1, 2, 3, etc
✓ Não precisa de mes antes
✓ Mais usado (95% dos casos)
```

### 2. `menu` - Menu com Labels (LEGADO)

**O QUE FAZ:**
- Cria menu com labels
- Salta direto para o label
- Sintaxe mais verbosa

**Sintaxe:**

```javascript
menu "Opção1", L_Label1,
     "Opção2", L_Label2;
```

**Exemplo:**

```javascript
prontera,150,150,4	script	Test	1_M_01	{
	mes "[NPC]";
	mes "Escolha:";
	next;
	
	menu "Ir para A", L_A,
	     "Ir para B", L_B;
	
L_A:
	mes "[NPC]";
	mes "Você escolheu A";
	close;

L_B:
	mes "[NPC]";
	mes "Você escolheu B";
	close;
}
```

**Por que `select` é melhor:**

```
select:                 menu:
- Mais limpo           - Mais verboso
- Fácil processar      - Precisa labels
- Modern approach      - Legado
- Recomendado          - Evite usar
```

---

## 🎨 Usando `select` com `switch/case`

**A combinação PERFEITA:**

```javascript
prontera,150,150,4	script	Healer	1_F_PRIEST	{
	mes "[Healer]";
	mes "O que deseja?";
	next;
	
	switch(select("Curar:Info:Sair")) {
		case 1:  // Curar
			mes "[Healer]";
			mes "Curando...";
			percentheal 100, 100;
			close;
		
		case 2:  // Info
			mes "[Healer]";
			mes "Cura grátis para todos!";
			close;
		
		case 3:  // Sair
			mes "[Healer]";
			mes "Até mais!";
			close;
	}
}
```

**Por que essa combinação é ótima:**
- ✅ Código organizado
- ✅ Fácil adicionar opções
- ✅ Cada case é independente
- ✅ `break` não necessário antes de `close`

---

## 🔄 Menus em Loop (While)

**Para voltar ao menu após cada ação:**

```javascript
prontera,150,150,4	script	Banco	4_M_MANAGER	{
	mes "[Banco]";
	mes "Bem-vindo ao banco!";
	next;
	
	// Loop infinito até escolher "Sair"
	while (1) {
		mes "[Banco]";
		mes "O que deseja fazer?";
		next;
		
		switch(select("Depositar:Sacar:Ver Saldo:Sair")) {
			case 1:  // Depositar
				mes "[Banco]";
				mes "Depósito realizado!";
				next;
				break;  // ← Volta ao menu
			
			case 2:  // Sacar
				mes "[Banco]";
				mes "Saque realizado!";
				next;
				break;  // ← Volta ao menu
			
			case 3:  // Ver Saldo
				mes "[Banco]";
				mes "Saldo: 10,000z";
				next;
				break;  // ← Volta ao menu
			
			case 4:  // Sair
				mes "[Banco]";
				mes "Até logo!";
				close;  // ← Sai do loop e fecha
		}
	}
}
```

**Fluxo:**

```
Menu → Escolha → Ação → break → Volta ao Menu
                               ↑           ↓
                               └───────────┘
                                  while(1)

Sair → close → Fim
```

---

## 🎯 Menus Dinâmicos

**Construir menu baseado em condições:**

```javascript
prontera,150,150,4	script	Shop	4_M_BARBER	{
	mes "[Shop]";
	mes "O que deseja?";
	next;
	
	// Construir menu dinamicamente
	.@menu$ = "Comprar:Vender";
	
	// Adicionar opção VIP se for VIP
	if (#account_vip) {
		.@menu$ += ":Loja VIP";
	}
	
	.@menu$ += ":Sair";
	
	switch(select(.@menu$)) {
		case 1:  // Comprar
			mes "Loja normal";
			break;
		
		case 2:  // Vender
			mes "Vender items";
			break;
		
		case 3:  // VIP ou Sair
			if (#account_vip) {
				mes "Loja VIP!";
			} else {
				mes "Até mais!";
				close;
			}
			break;
		
		case 4:  // Sair (só aparece se VIP)
			mes "Até mais!";
			close;
	}
	
	close;
}
```

**Resultado:**

```
NORMAL:                 VIP:
1. Comprar              1. Comprar
2. Vender               2. Vender
3. Sair                 3. Loja VIP
                        4. Sair
```

---

## ⚠️ Menus com Status (Desabilitado)

**Mostrar opções mas indicar se disponível:**

```javascript
prontera,150,150,4	script	Healer	1_F_PRIEST	{
	mes "[Healer]";
	mes "Serviços disponíveis:";
	next;
	
	// Construir menu com status
	.@menu$ = "Cura Grátis";
	
	// Verificar cooldown
	.@current_time = gettimetick(2);
	if (@heal_cooldown > .@current_time) {
		.@time_left = @heal_cooldown - .@current_time;
		.@menu$ += " ^777777(" + .@time_left + "s)^000000";
	}
	
	.@menu$ += ":Cura Premium (" + (BaseLevel * 100) + "z)";
	.@menu$ += ":Sair";
	
	switch(select(.@menu$)) {
		case 1:  // Cura Grátis
			// Verificar se pode usar
			if (@heal_cooldown > .@current_time) {
				mes "[Healer]";
				mes "^FF0000Aguarde o cooldown!^000000";
				close;
			}
			
			// Curar
			percentheal 100, 100;
			@heal_cooldown = .@current_time + 30;
			
			mes "[Healer]";
			mes "Curado!";
			close;
		
		case 2:  // Premium
			// ... código ...
			break;
		
		case 3:  // Sair
			close;
	}
}
```

**Visualização:**

```
Sem cooldown:
1. Cura Grátis
2. Cura Premium (500z)
3. Sair

Com cooldown:
1. Cura Grátis (15s)  ← Em cinza
2. Cura Premium (500z)
3. Sair
```

---

## 📊 Exemplo Completo: NPC com Menu Profissional

```javascript
//═══════════════════════════════════════════════════════════
// GUIA INTERATIVO - EXEMPLO COMPLETO
//═══════════════════════════════════════════════════════════

prontera,155,180,4	script	Guia Interativo	4_F_KAFRA1	{
	
	// ══════ SAUDAÇÃO ══════
	mes "[Guia]";
	mes "Olá, ^0000FF" + strcharinfo(0) + "^000000!";
	mes "Como posso ajudar?";
	next;
	
	// ══════ LOOP DE MENU ══════
	while (1) {
		mes "[Guia]";
		mes "^00FF00Menu Principal^000000";
		mes "────────────────";
		next;
		
		switch(select(
			"Sobre a Cidade:" +
			"Locais Importantes:" +
			"Dicas para Iniciantes:" +
			"Comandos Úteis:" +
			"Sair"
		)) {
			
			// ══════ OPÇÃO 1 ══════
			case 1:
				mes "[Guia]";
				mes "^FF0000Sobre Prontera^000000";
				mes "──────────────";
				mes "Prontera é a capital de";
				mes "Rune-Midgard e a cidade";
				mes "mais populosa do reino.";
				next;
				
				mes "[Guia]";
				mes "Fundada há 300 anos, é o";
				mes "centro comercial e político";
				mes "de toda a região.";
				next;
				break;  // ← Volta ao menu
			
			// ══════ OPÇÃO 2 ══════
			case 2:
				mes "[Guia]";
				mes "^00FF00Locais Importantes^000000";
				mes "──────────────";
				next;
				
				// Submenu!
				switch(select(
					"Castelo:" +
					"Banco:" +
					"Kafra:" +
					"← Voltar"
				)) {
					case 1:
						mes "[Guia]";
						mes "O ^FFD700Castelo de Prontera^000000";
						mes "fica ao norte da cidade.";
						mes "Lá reside o Rei.";
						next;
						break;
					
					case 2:
						mes "[Guia]";
						mes "O ^FFD700Banco^000000 fica próximo";
						mes "ao centro. Lá você pode";
						mes "guardar Zeny com segurança.";
						next;
						break;
					
					case 3:
						mes "[Guia]";
						mes "^FFD700Kafras^000000 estão espalhadas";
						mes "pela cidade. Elas oferecem";
						mes "serviços de armazenamento.";
						next;
						break;
					
					case 4:
						// Voltar - não faz nada, break vai pro menu anterior
						break;
				}
				break;  // ← Volta ao menu principal
			
			// ══════ OPÇÃO 3 ══════
			case 3:
				mes "[Guia]";
				mes "^0000FFDicas para Iniciantes^000000";
				mes "──────────────";
				mes "• Sempre cure antes de lutar";
				mes "• Guarde Zeny no Banco";
				mes "• Entre em uma Guild";
				mes "• Use @commands para ajuda";
				next;
				break;
			
			// ══════ OPÇÃO 4 ══════
			case 4:
				mes "[Guia]";
				mes "^FFD700Comandos Úteis^000000";
				mes "──────────────";
				mes "^0000FF@go <num>^000000 - Teleporte";
				mes "^0000FF@time^000000 - Hora do servidor";
				mes "^0000FF@mi <item>^000000 - Info de item";
				mes "^0000FF@rates^000000 - Ver rates";
				next;
				break;
			
			// ══════ OPÇÃO 5 ══════
			case 5:
				mes "[Guia]";
				mes "Até logo!";
				mes "Volte sempre que precisar!";
				close;  // ← Sai do loop e fecha
		}
		
		// Loop continua (volta ao menu principal)
	}
}
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **select()** - Criar menus numerados  
✅ **switch/case** - Processar escolhas  
✅ **while(1)** - Loop de menu  
✅ **Menus dinâmicos** - Construir com strings  
✅ **Status visual** - Indicar disponibilidade  
✅ **Submenus** - Menus dentro de menus  
✅ **break vs close** - Controlar fluxo  

### Checklist de Menu Profissional

- [ ] Usa `select()` (não `menu`)?
- [ ] Opções claras e descritivas?
- [ ] `switch/case` organizado?
- [ ] Loop `while(1)` se precisa voltar?
- [ ] Opção "Sair" sempre presente?
- [ ] Submenus retornam ao principal?
- [ ] Status visual quando necessário?

---

## 🔗 Próximos Passos

**Próxima Aula:** Input do Usuário - input e prompt

Você aprenderá:
- Capturar texto do jogador
- Capturar números
- Validar inputs
- Limites e segurança
- Prompts customizados

**Prepare-se para:** Receber dados dos jogadores!

---

**[→ Próxima Aula: Input e Prompt](aula-03-input-prompt.md)**

[← Aula Anterior](aula-01-mes-next-close.md) | [Voltar ao Módulo](README.md)
