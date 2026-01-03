# Aula 02: Warpers com Menu

## 🎯 Objetivo da Aula

Aprender a criar NPCs de teleporte com menus organizados, oferecendo múltiplos destinos de forma profissional e intuitiva.

**Duração estimada:** 1 hora  
**Nível:** Iniciante

---

## 📖 Por que Usar Menus?

Na aula anterior, criamos um warper simples que leva para apenas um lugar. Mas e se você quiser oferecer 10, 20, ou até 50 destinos?

### Problema: Warpers Simples Demais

```javascript
// Imagine ter que criar um NPC para CADA destino:
prontera,150,150,4	script	Warp Geffen	4_M_SAGE_C	{ ... }
prontera,151,150,4	script	Warp Payon	4_M_SAGE_C	{ ... }
prontera,152,150,4	script	Warp Alberta	4_M_SAGE_C	{ ... }
// ... 50 NPCs diferentes! ❌
```

**Problemas:**
- Poluição visual (muitos NPCs)
- Difícil de manter (alterar algo = editar 50 NPCs)
- Confuso para o jogador

### Solução: Menu Organizado

```javascript
// Um único NPC com menu:
prontera,150,150,4	script	Warper Central	4_M_SAGE_C	{
	// Oferece todos os destinos em um menu limpo! ✅
}
```

**Vantagens:**
- 1 NPC apenas
- Fácil de manter
- Interface clara para o jogador

---

## 🎨 Tipos de Menu

Existem diferentes formas de criar menus. Vamos aprender 3 técnicas:

### 1. Menu Simples com `select()`

O comando `select()` cria um menu com opções:

```javascript
.@choice = select("Opção 1:Opção 2:Opção 3");
```

**Como funciona:**
- Retorna o NÚMERO da opção escolhida (1, 2, 3...)
- Opções separadas por `:`
- Simples e direto

**Exemplo visual:**
```
┌─────────────────────┐
│ Escolha um destino: │
├─────────────────────┤
│ 1. Prontera         │
│ 2. Geffen           │
│ 3. Payon            │
└─────────────────────┘
```

### 2. Menu com Switch/Case

Quando você tem muitas opções, usar `switch/case` deixa o código mais legível:

```javascript
switch(select("Op1:Op2:Op3")) {
	case 1: /* código opção 1 */ break;
	case 2: /* código opção 2 */ break;
	case 3: /* código opção 3 */ break;
}
```

### 3. Menu Hierárquico (Submenu)

Para MUITOS destinos, organize em categorias:

```
Menu Principal
├── Cidades (submenu)
│   ├── Prontera
│   ├── Geffen
│   └── Payon
├── Dungeons (submenu)
│   ├── Pyramid
│   ├── Orc Dungeon
│   └── Ant Hell
└── Sair
```

---

## 💡 Criando Seu Primeiro Warper com Menu

Vamos criar passo a passo um warper profissional:

### Passo 1: Estrutura Básica

```javascript
prontera,150,150,4	script	Warper Central	4_M_SAGE_C	{
	// Saudação
	mes "[Warper Central]";
	mes "Olá! Posso te levar para";
	mes "qualquer cidade principal!";
	next;
	
	// Menu aqui
	
	close;
}
```

### Passo 2: Adicionar Menu

```javascript
prontera,150,150,4	script	Warper Central	4_M_SAGE_C	{
	mes "[Warper Central]";
	mes "Olá! Posso te levar para";
	mes "qualquer cidade principal!";
	next;
	
	// Menu de destinos
	mes "[Warper Central]";
	mes "Para onde deseja ir?";
	next;
	
	.@choice = select("Prontera:Geffen:Payon:Cancelar");
	
	// Processar escolha
	
	close;
}
```

### Passo 3: Processar Cada Opção

```javascript
prontera,150,150,4	script	Warper Central	4_M_SAGE_C	{
	mes "[Warper Central]";
	mes "Olá! Posso te levar para";
	mes "qualquer cidade principal!";
	next;
	
	mes "[Warper Central]";
	mes "Para onde deseja ir?";
	next;
	
	switch(select("Prontera:Geffen:Payon:Cancelar")) {
		case 1:  // Prontera
			mes "[Warper Central]";
			mes "Indo para Prontera!";
			close2;
			warp "prontera", 150, 150;
			end;
			
		case 2:  // Geffen
			mes "[Warper Central]";
			mes "Indo para Geffen!";
			close2;
			warp "geffen", 120, 100;
			end;
			
		case 3:  // Payon
			mes "[Warper Central]";
			mes "Indo para Payon!";
			close2;
			warp "payon", 152, 75;
			end;
			
		case 4:  // Cancelar
			mes "[Warper Central]";
			mes "Ok, até mais!";
			close;
	}
}
```

---

## 🎓 Melhorando o Menu: Descrições

Um bom warper NÃO apenas teleporta, ele EDUCA o jogador sobre o destino!

### Versão Ruim (sem contexto):

```javascript
switch(select("Prontera:Geffen:Payon")) {
	case 1: warp "prontera", 150, 150; end;
	case 2: warp "geffen", 120, 100; end;
	case 3: warp "payon", 152, 75; end;
}
```

**Problema:** Jogador não sabe o que é cada cidade!

### Versão Boa (com descrição):

```javascript
switch(select("Prontera:Geffen:Payon:Cancelar")) {
	case 1:  // Prontera
		mes "[Warper Central]";
		mes "^0000FFProntera^000000";
		mes "Capital do Reino de Rune-Midgard.";
		mes " ";
		mes "• Cidade principal";
		mes "• Ideal para iniciantes";
		mes "• Possui todas as facilidades";
		next;
		
		mes "[Warper Central]";
		mes "Deseja ir para Prontera?";
		next;
		
		if (select("Sim:Não") == 1) {
			mes "Teleportando...";
			close2;
			warp "prontera", 150, 150;
			end;
		}
		break;
		
	case 2:  // Geffen
		mes "[Warper Central]";
		mes "^800080Geffen^000000";
		mes "Cidade dos Magos e Feiticeiros.";
		mes " ";
		mes "• Torre de Magos";
		mes "• Academia de magia";
		mes "• Lojas especializadas em itens mágicos";
		next;
		
		mes "[Warper Central]";
		mes "Deseja ir para Geffen?";
		next;
		
		if (select("Sim:Não") == 1) {
			mes "Teleportando...";
			close2;
			warp "geffen", 120, 100;
			end;
		}
		break;
		
	// ... outras opções
}
```

**Vantagens:**
- Jogador aprende sobre o mundo
- Decisão mais informada
- Confirmação antes do warp (evita erros)

---

## 🔧 Técnica Avançada: Menu com Loop

E se o jogador mudar de ideia? Em vez de fechar o NPC, permita voltar ao menu!

```javascript
prontera,150,150,4	script	Warper Pro	4_M_SAGE_C	{
	mes "[Warper Pro]";
	mes "Bem-vindo ao serviço de teleporte!";
	next;
	
	// Loop infinito até o jogador sair
	while (1) {
		mes "[Warper Pro]";
		mes "Para onde deseja ir?";
		next;
		
		switch(select("Prontera:Geffen:Payon:Sair")) {
			case 1:
				mes "[Warper Pro]";
				mes "Indo para Prontera!";
				close2;
				warp "prontera", 150, 150;
				end;
				
			case 2:
				mes "[Warper Pro]";
				mes "Indo para Geffen!";
				close2;
				warp "geffen", 120, 100;
				end;
				
			case 3:
				mes "[Warper Pro]";
				mes "Indo para Payon!";
				close2;
				warp "payon", 152, 75;
				end;
				
			case 4:  // Sair do loop
				mes "[Warper Pro]";
				mes "Até mais!";
				close;
		}
	}
}
```

**Como funciona:**
- `while (1)` = loop infinito
- Se escolher cidade → warp e `end` (sai do script)
- Se escolher "Sair" → `close` (sai do loop)
- Se voltar ao início do loop → mostra menu novamente

---

## 🎨 Sistema Completo: Warper Profissional

Agora vamos criar um warper completo com todas as boas práticas:

```javascript
//═══════════════════════════════════════════════════════════
// WARPER CENTRAL - SISTEMA COMPLETO
//═══════════════════════════════════════════════════════════

prontera,155,185,4	script	Warper Central#main	4_M_SAGE_C	{
	
	// Saudação inicial
	mes "[Warper Central]";
	mes "Bem-vindo ao ^0000FFWarper Central^000000!";
	mes " ";
	mes "Posso teleportá-lo para qualquer";
	mes "cidade principal de Rune-Midgard.";
	next;
	
	// Menu principal (loop)
	while (1) {
		mes "[Warper Central]";
		mes "^FF0000Teleporte Gratuito^000000";
		mes " ";
		mes "Escolha seu destino:";
		next;
		
		switch(select("Cidades:Dungeons:Campos:Sair")) {
			case 1:  // Submenu Cidades
				callsub(L_MenuCidades);
				break;
				
			case 2:  // Submenu Dungeons
				callsub(L_MenuDungeons);
				break;
				
			case 3:  // Submenu Campos
				callsub(L_MenuCampos);
				break;
				
			case 4:  // Sair
				mes "[Warper Central]";
				mes "Obrigado por usar nosso serviço!";
				mes "Tenha uma boa aventura!";
				close;
		}
	}

// ═════════════════════════════════════════
// SUBMENU: CIDADES
// ═════════════════════════════════════════
L_MenuCidades:
	mes "[Warper Central]";
	mes "^0000FFCidades Principais^000000";
	mes " ";
	mes "Escolha a cidade:";
	next;
	
	switch(select("Prontera:Geffen:Payon:Alberta:Morocc:Voltar")) {
		case 1:  // Prontera
			mes "[Warper Central]";
			mes "^0000FFProntera^000000";
			mes "━━━━━━━━━━━━━━━━━━━━";
			mes "Capital do Reino.";
			mes " ";
			mes "• Cidade principal";
			mes "• Centro comercial";
			mes "• Castelo real";
			mes "• Ideal para iniciantes";
			next;
			
			mes "[Warper Central]";
			mes "Teleportar para Prontera?";
			next;
			
			if (select("Sim, vamos!:Não") == 1) {
				mes "[Warper Central]";
				mes "Teleportando para Prontera...";
				mes "Boa viagem!";
				close2;
				warp "prontera", 150, 150;
				end;
			}
			return;
			
		case 2:  // Geffen
			mes "[Warper Central]";
			mes "^800080Geffen^000000";
			mes "━━━━━━━━━━━━━━━━━━━━";
			mes "Cidade dos Magos.";
			mes " ";
			mes "• Torre de Geffen";
			mes "• Academia de magia";
			mes "• Lojas de itens mágicos";
			mes "• Biblioteca arcana";
			next;
			
			mes "[Warper Central]";
			mes "Teleportar para Geffen?";
			next;
			
			if (select("Sim, vamos!:Não") == 1) {
				mes "[Warper Central]";
				mes "Teleportando para Geffen...";
				mes "Cuidado com os feitiços!";
				close2;
				warp "geffen", 120, 100;
				end;
			}
			return;
			
		case 3:  // Payon
			mes "[Warper Central]";
			mes "^008000Payon^000000";
			mes "━━━━━━━━━━━━━━━━━━━━";
			mes "Vila nas montanhas.";
			mes " ";
			mes "• Arqueiros treinam aqui";
			mes "• Caverna de Payon próxima";
			mes "• Atmosfera tradicional";
			next;
			
			mes "[Warper Central]";
			mes "Teleportar para Payon?";
			next;
			
			if (select("Sim, vamos!:Não") == 1) {
				mes "[Warper Central]";
				mes "Teleportando para Payon...";
				close2;
				warp "payon", 152, 75;
				end;
			}
			return;
			
		case 4:  // Alberta
			mes "[Warper Central]";
			mes "^0080FFAlberta^000000";
			mes "━━━━━━━━━━━━━━━━━━━━";
			mes "Cidade portuária.";
			mes " ";
			mes "• Porto comercial";
			mes "• Viagens marítimas";
			mes "• Acesso a outras ilhas";
			next;
			
			mes "[Warper Central]";
			mes "Teleportar para Alberta?";
			next;
			
			if (select("Sim, vamos!:Não") == 1) {
				mes "[Warper Central]";
				mes "Teleportando para Alberta...";
				close2;
				warp "alberta", 117, 56;
				end;
			}
			return;
			
		case 5:  // Morocc
			mes "[Warper Central]";
			mes "^FF8000Morocc^000000";
			mes "━━━━━━━━━━━━━━━━━━━━";
			mes "Cidade no deserto.";
			mes " ";
			mes "• Comerciantes exóticos";
			mes "• Pyramid próxima";
			mes "• Clima desértico";
			next;
			
			mes "[Warper Central]";
			mes "Teleportar para Morocc?";
			next;
			
			if (select("Sim, vamos!:Não") == 1) {
				mes "[Warper Central]";
				mes "Teleportando para Morocc...";
				close2;
				warp "morocc", 159, 93;
				end;
			}
			return;
			
		case 6:  // Voltar
			return;
	}

// ═════════════════════════════════════════
// SUBMENU: DUNGEONS
// ═════════════════════════════════════════
L_MenuDungeons:
	mes "[Warper Central]";
	mes "^FF0000Dungeons Perigosas^000000";
	mes " ";
	mes "⚠️ Cuidado! Áreas de combate!";
	next;
	
	mes "[Warper Central]";
	mes "Escolha a dungeon:";
	next;
	
	switch(select("Pyramid:Orc Dungeon:Ant Hell:Voltar")) {
		case 1:  // Pyramid
			mes "[Warper Central]";
			mes "^FFA500Pyramid^000000";
			mes "━━━━━━━━━━━━━━━━━━━━";
			mes "Dungeon próxima a Morocc.";
			mes " ";
			mes "• Nível recomendado: 20+";
			mes "• Múltiplos andares";
			mes "• Boss: Osiris";
			next;
			
			mes "[Warper Central]";
			mes "^FF0000AVISO:^000000";
			mes "Esta é uma área de combate!";
			mes "Tenha certeza de estar preparado.";
			next;
			
			if (select("Ir mesmo assim:Cancelar") == 1) {
				mes "[Warper Central]";
				mes "Boa sorte, aventureiro!";
				close2;
				warp "moc_pryd01", 192, 9;
				end;
			}
			return;
			
		case 2:  // Orc Dungeon
			mes "[Warper Central]";
			mes "^804000Orc Dungeon^000000";
			mes "━━━━━━━━━━━━━━━━━━━━";
			mes "Covil dos Orcs.";
			mes " ";
			mes "• Nível recomendado: 30+";
			mes "• Orcs agressivos";
			mes "• Drops valiosos";
			next;
			
			if (select("Ir:Cancelar") == 1) {
				mes "[Warper Central]";
				mes "Cuidado com os Orcs!";
				close2;
				warp "orcsdun01", 32, 169;
				end;
			}
			return;
			
		case 3:  // Ant Hell
			mes "[Warper Central]";
			mes "^400040Ant Hell^000000";
			mes "━━━━━━━━━━━━━━━━━━━━";
			mes "Ninho de formigas gigantes.";
			mes " ";
			mes "• Nível recomendado: 15+";
			mes "• Boa para iniciantes";
			mes "• Drops úteis";
			next;
			
			if (select("Ir:Cancelar") == 1) {
				mes "[Warper Central]";
				mes "Bom farming!";
				close2;
				warp "anthell01", 35, 262;
				end;
			}
			return;
			
		case 4:  // Voltar
			return;
	}

// ═════════════════════════════════════════
// SUBMENU: CAMPOS
// ═════════════════════════════════════════
L_MenuCampos:
	mes "[Warper Central]";
	mes "^00AA00Campos de Caça^000000";
	mes " ";
	mes "Áreas abertas para treino.";
	next;
	
	switch(select("Sul de Prontera:Norte de Prontera:Oeste de Prontera:Voltar")) {
		case 1:
			mes "[Warper Central]";
			mes "Indo para Sul de Prontera!";
			close2;
			warp "prt_fild08", 0, 0;  // Spawn aleatório
			end;
			
		case 2:
			mes "[Warper Central]";
			mes "Indo para Norte de Prontera!";
			close2;
			warp "prt_fild00", 0, 0;
			end;
			
		case 3:
			mes "[Warper Central]";
			mes "Indo para Oeste de Prontera!";
			close2;
			warp "prt_fild03", 0, 0;
			end;
			
		case 4:
			return;
	}
}
```

**Análise do Script:**

✅ **Organização**: Submenus separados por categoria  
✅ **Descrições**: Cada local tem informação útil  
✅ **Avisos**: Dungeons têm alertas de perigo  
✅ **Confirmação**: Pede confirmação antes de warpar  
✅ **Loop**: Jogador pode navegar livremente  
✅ **Feedback**: Mensagens adequadas para cada ação  

---

## ⚠️ Dicas Importantes

### 1. Sempre Use `return` em Submenus

```javascript
L_MenuCidades:
	// ... código do submenu ...
	return;  // ✅ Volta para o menu principal
```

Sem `return`, o script continua executando o próximo submenu!

### 2. Organize por Lógica

```
Cidades → Locais seguros
Dungeons → Locais perigosos
Campos → Áreas de treino
```

### 3. Use Cores para Destacar

```javascript
mes "^0000FFProntera^000000";  // Azul
mes "^FF0000AVISO^000000";     // Vermelho
mes "^00FF00Seguro^000000";    // Verde
```

### 4. Forneça Contexto

Não apenas "Indo para X", mas "Por que ir para X".

---

## 📚 Resumo da Aula

Você aprendeu:

✅ Como criar menus com `select()`  
✅ Organizar destinos em categorias  
✅ Usar `switch/case` para processar escolhas  
✅ Criar submenus com `callsub`  
✅ Loop para navegação contínua  
✅ Boas práticas: descrições, confirmação, avisos  
✅ Sistema completo de warper profissional  

---

## 🔜 Próxima Aula

Na próxima aula vamos aprender sobre **Taxa de Teleporte e Restrições**, onde você criará warpers pagos, restrições por nível, e sistemas VIP!

---

**[→ Próxima Aula: Taxa de Teleporte](aula-03-taxa-teleporte.md)**

[← Aula Anterior](aula-01-introducao.md) | [Voltar ao Módulo](README.md)

