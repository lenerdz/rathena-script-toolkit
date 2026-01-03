# Aula 06: Viewpoint - Marcadores no Minimapa

## 🎯 Objetivo da Aula

Dominar o sistema de `viewpoint` para adicionar marcadores visuais no minimapa, criando sistemas de navegação intuitivos que guiam jogadores para locais específicos.

**Duração estimada:** 1h 30min  
**Nível:** Intermediário  
**Pré-requisito:** Aulas 01-05

---

## 📖 Por Que Viewpoints Importam?

Novos jogadores frequentemente ficam **perdidos** em mapas grandes. Viewpoints são a **bússola visual** que os guia!

### Analogia do Mundo Real

```
SEM GPS:                    COM GPS:
├─ "Vire na 3ª rua"        ├─ 📍 Ponto no mapa
├─ Confuso                  ├─ Visual e claro
├─ Pode errar               ├─ Impossível errar
└─ Frustrante               └─ Conveniente

SEM VIEWPOINT:              COM VIEWPOINT:
"O banco fica ao norte"    📍 Marcador azul no mapa
```

**Viewpoints** = Navegação visual = Experiência amigável!

---

## 💡 Comando `viewpoint` - Marcadores no Mapa

### O Que São Viewpoints?

**Viewpoints** são marcadores coloridos que aparecem no **minimapa** do jogador, indicando locais importantes.

```
┌─────────────────┐
│   MINIMAPA      │
│                 │
│       📍←────── Viewpoint
│     /           │
│   🚶 Player      │
│                 │
└─────────────────┘
```

### Sintaxe Completa

```javascript
viewpoint ação, x, y, id, cor;

// Ações:
1 = Adicionar marcador
2 = Remover marcador específico  
3 = Remover todos os marcadores
```

### Anatomia do Comando

```javascript
viewpoint 1, 150, 180, 1, 0xFF0000;
  │       │  │    │    │  └─ Cor (hexadecimal RRGGBB)
  │       │  │    │    └─ ID único (1-255)
  │       │  │    └─ Coordenada Y
  │       │  └─ Coordenada X
  └─ Ação (1, 2 ou 3)

// RESULTADO:
// Adiciona marcador VERMELHO nas coords (150,180)
// com ID 1 (para poder remover depois)
```

---

## 🎨 Sistema de Cores

### Cores Hexadecimais

```javascript
// Formato: 0xRRGGBB
// RR = Red (Vermelho)
// GG = Green (Verde)
// BB = Blue (Azul)

0xFF0000  // Vermelho puro
0x00FF00  // Verde puro
0x0000FF  // Azul puro
```

### Paleta de Cores Recomendadas

```javascript
// CORES PRIMÁRIAS
0xFF0000  // 🔴 Vermelho - Loja de armas, perigo
0x00FF00  // 🟢 Verde - Kafra, serviços
0x0000FF  // 🔵 Azul - Banco, água
0xFFFF00  // 🟡 Amarelo - Atenção, importante

// CORES ESPECIAIS
0xFFD700  // 🟡 Dourado - Locais VIP, raros
0xFF00FF  // 🟣 Magenta - Magia, mistério
0x00FFFF  // 🔷 Ciano - Gelo, tecnologia
0xFFA500  // 🟠 Laranja - Fogo, energia

// TONS MÉDIOS
0xFF8C00  // 🟠 Dark Orange - Destaque médio
0x32CD32  // 🟢 Lime Green - Verde vibrante
0x1E90FF  // 🔵 Dodger Blue - Azul claro
0xFF1493  // 🩷 Deep Pink - Rosa forte

// NEUTROS
0xFFFFFF  // ⚪ Branco - Universal
0x808080  // ⚫ Cinza - Secundário
0x000000  // ⬛ Preto - Raro (invisível)
```

### Como Escolher Cores

**Por Função:**

```javascript
// SERVIÇOS
0x00FF00  // Verde - Kafra, Storage
0x0000FF  // Azul - Banco, Zeny
0xFFD700  // Dourado - Premium, VIP

// COMÉRCIO
0xFF0000  // Vermelho - Armas
0xFFA500  // Laranja - Armaduras
0xFF00FF  // Magenta - Acessórios
0x00FFFF  // Ciano - Consumíveis

// LOCAIS
0xFFFF00  // Amarelo - Centro/Praça
0x32CD32  // Verde claro - Parques
0xFF8C00  // Laranja - Entradas
```

---

## 📍 Ações de Viewpoint

### Ação 1: Adicionar Marcador

```javascript
viewpoint 1, 150, 180, 1, 0xFF0000;
  └─ Ação 1 = ADICIONAR

// Adiciona marcador vermelho em (150,180) com ID 1
```

### Ação 2: Remover Marcador Específico

```javascript
// Primeiro adiciona
viewpoint 1, 150, 180, 1, 0xFF0000;

// Depois remove ESTE marcador (ID 1)
viewpoint 2, 150, 180, 1, 0xFF0000;
  └─ Ação 2 = REMOVER específico

// Precisa passar EXATAMENTE os mesmos parâmetros!
```

### Ação 3: Remover Todos

```javascript
viewpoint 3, 0, 0, 0, 0;
  └─ Ação 3 = LIMPAR TUDO

// Parâmetros ignorados, pode passar 0
// Remove TODOS os marcadores do mapa
```

---

## 🎯 Exemplo Básico: Guia de Cidade

```javascript
prontera,155,180,4	script	Guia	4_F_KAFRA1	{
	
	mes "[Guia]";
	mes "Olá, ^0000FF" + strcharinfo(0) + "^000000!";
	mes "Deseja ver locais importantes?";
	next;
	
	if (select("Sim, mostrar:Não, obrigado") == 2) {
		mes "[Guia]";
		mes "Até mais!";
		close;
	}
	
	// ══════ ADICIONAR MARCADORES ══════
	mes "[Guia]";
	mes "Marcando locais...";
	
	viewpoint 1, 132, 217, 1, 0x0000FF;  // Banco (azul)
	viewpoint 1, 175, 185, 2, 0xFF0000;  // Armas (vermelho)
	viewpoint 1, 143, 165, 3, 0x00FF00;  // Kafra (verde)
	viewpoint 1, 156, 360, 4, 0xFFD700;  // Castelo (dourado)
	
	next;
	
	// ══════ LEGENDA ══════
	mes "[Guia]";
	mes "^00FF00═══ Locais Marcados ═══^000000";
	mes " ";
	mes "^0000FF●^000000 Banco (norte)";
	mes "   Coordenadas: (132, 217)";
	mes " ";
	mes "^FF0000●^000000 Loja de Armas (leste)";
	mes "   Coordenadas: (175, 185)";
	mes " ";
	mes "^00FF00●^000000 Kafra (centro)";
	mes "   Coordenadas: (143, 165)";
	mes " ";
	mes "^FFD700●^000000 Castelo (norte)";
	mes "   Coordenadas: (156, 360)";
	next;
	
	// ══════ OPÇÃO DE LIMPAR ══════
	mes "[Guia]";
	mes "Deseja limpar os marcadores?";
	next;
	
	if (select("Sim, limpar:Não, deixar") == 1) {
		viewpoint 3, 0, 0, 0, 0;  // Limpa TODOS
		
		mes "[Guia]";
		mes "Marcadores removidos!";
	} else {
		mes "[Guia]";
		mes "OK! Os marcadores vão";
		mes "permanecer no seu mapa.";
	}
	
	close;
}
```

---

## 🔄 Gerenciamento de Múltiplos Marcadores

### Sistema com IDs Únicos

```javascript
// Cada marcador tem ID único para controle

// ADICIONAR
viewpoint 1, 100, 100, 1, 0xFF0000;  // ID 1 - Vermelho
viewpoint 1, 200, 200, 2, 0x00FF00;  // ID 2 - Verde
viewpoint 1, 300, 300, 3, 0x0000FF;  // ID 3 - Azul

// REMOVER APENAS O ID 2 (verde)
viewpoint 2, 200, 200, 2, 0x00FF00;

// IDs 1 e 3 continuam no mapa!
```

### Exemplo: Menu de Locais Seletivo

```javascript
prontera,155,180,4	script	Guia Avançado	4_F_KAFRA1	{
	
	mes "[Guia]";
	mes "Que tipo de local deseja marcar?";
	next;
	
	while (1) {
		mes "[Guia]";
		mes "Escolha uma categoria:";
		next;
		
		switch(select(
			"Serviços:" +
			"Comércio:" +
			"Locais Especiais:" +
			"Limpar Todos:" +
			"Sair"
		)) {
			
			case 1:  // Serviços
				mes "[Guia]";
				mes "Marcando serviços...";
				
				viewpoint 1, 143, 165, 1, 0x00FF00;  // Kafra
				viewpoint 1, 132, 217, 2, 0x0000FF;  // Banco
				
				next;
				mes "[Guia]";
				mes "^00FF00●^000000 Kafra";
				mes "^0000FF●^000000 Banco";
				next;
				break;
			
			case 2:  // Comércio
				mes "[Guia]";
				mes "Marcando lojas...";
				
				viewpoint 1, 175, 185, 3, 0xFF0000;  // Armas
				viewpoint 1, 165, 150, 4, 0xFFA500;  // Armaduras
				
				next;
				mes "[Guia]";
				mes "^FF0000●^000000 Loja de Armas";
				mes "^FFA500●^000000 Loja de Armaduras";
				next;
				break;
			
			case 3:  // Especiais
				mes "[Guia]";
				mes "Marcando locais especiais...";
				
				viewpoint 1, 156, 360, 5, 0xFFD700;  // Castelo
				viewpoint 1, 150, 150, 6, 0xFF00FF;  // Centro
				
				next;
				mes "[Guia]";
				mes "^FFD700●^000000 Castelo";
				mes "^FF00FF●^000000 Praça Central";
				next;
				break;
			
			case 4:  // Limpar
				viewpoint 3, 0, 0, 0, 0;
				
				mes "[Guia]";
				mes "Todos os marcadores foram";
				mes "removidos do mapa!";
				next;
				break;
			
			case 5:  // Sair
				mes "[Guia]";
				mes "Até logo!";
				close;
		}
	}
}
```

---

## 🎨 Integração com Outros Elementos

### Viewpoint + Emotion

```javascript
mes "[Guia]";
mes "Vou marcar o banco!";

emotion e_bzz;  // 💡 Teve ideia
viewpoint 1, 132, 217, 1, 0x0000FF;

mes "[Guia]";
mes "^0000FFMarcado!^000000";
close;
```

### Viewpoint + Efeito Visual

```javascript
mes "[Místico]";
mes "Revelando localização secreta...";

specialeffect EF_MAGNIFICAT;
sleep2 1000;

viewpoint 1, 200, 200, 1, 0xFFD700;
specialeffect2 EF_CONE;

mes "[Místico]";
mes "^FFD700Local revelado!^000000";
close;
```

### Viewpoint + Teleporte

```javascript
mes "[Kafra]";
mes "Posso te levar até lá!";
next;

// Mostrar no mapa
viewpoint 1, 143, 165, 1, 0x00FF00;

mes "[Kafra]";
mes "Este é o local (verde).";
mes "Teleportar agora?";
next;

if (select("Sim:Não") == 1) {
	// Limpar marcador
	viewpoint 3, 0, 0, 0, 0;
	
	// Teleportar
	specialeffect2 EF_PORTAL;
	close2;
	warp "prontera", 143, 165;
	end;
}

close;
```

---

## 📊 Exemplo Completo: Sistema de Guia Profissional

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE GUIA COM VIEWPOINT - COMPLETO
//═══════════════════════════════════════════════════════════

prontera,155,180,4	script	Guia de Prontera	4_F_KAFRA1	{
	
	// ══════ SAUDAÇÃO ══════
	emotion e_ho;
	
	mes "[Guia]";
	mes "Olá, ^0000FF" + strcharinfo(0) + "^000000!";
	mes "Sou o guia oficial de Prontera!";
	next;
	
	// ══════ MENU PRINCIPAL ══════
	while (1) {
		mes "[Guia]";
		mes "^00FF00Menu de Navegação^000000";
		mes "────────────────";
		next;
		
		switch(select(
			"📍 Mostrar Todos os Locais:" +
			"🏦 Serviços:" +
			"🛒 Comércio:" +
			"🏰 Pontos Turísticos:" +
			"🧹 Limpar Marcadores:" +
			"❌ Sair"
		)) {
			
			// ══════ OPÇÃO 1: TODOS ══════
			case 1:
				mes "[Guia]";
				mes "Marcando TODOS os locais!";
				
				specialeffect EF_CONE;
				
				// Serviços
				viewpoint 1, 143, 165, 1, 0x00FF00;  // Kafra
				viewpoint 1, 132, 217, 2, 0x0000FF;  // Banco
				
				// Comércio
				viewpoint 1, 175, 185, 3, 0xFF0000;  // Armas
				viewpoint 1, 165, 150, 4, 0xFFA500;  // Armaduras
				viewpoint 1, 120, 130, 5, 0xFF00FF;  // Poções
				
				// Turísticos
				viewpoint 1, 156, 360, 6, 0xFFD700;  // Castelo
				viewpoint 1, 150, 150, 7, 0x00FFFF;  // Centro
				
				next;
				
				mes "[Guia]";
				mes "^00FF00═══ LEGENDA ═══^000000";
				mes " ";
				mes "^FFD700SERVIÇOS:^000000";
				mes "^00FF00●^000000 Kafra (143,165)";
				mes "^0000FF●^000000 Banco (132,217)";
				mes " ";
				mes "^FFD700COMÉRCIO:^000000";
				mes "^FF0000●^000000 Armas (175,185)";
				mes "^FFA500●^000000 Armaduras (165,150)";
				mes "^FF00FF●^000000 Poções (120,130)";
				next;
				
				mes "[Guia]";
				mes "^FFD700TURÍSTICOS:^000000";
				mes "^FFD700●^000000 Castelo (156,360)";
				mes "^00FFFF●^000000 Praça (150,150)";
				next;
				break;
			
			// ══════ OPÇÃO 2: SERVIÇOS ══════
			case 2:
				mes "[Guia]";
				mes "Marcando serviços...";
				
				viewpoint 1, 143, 165, 1, 0x00FF00;
				viewpoint 1, 132, 217, 2, 0x0000FF;
				
				emotion e_no1;
				next;
				
				mes "[Guia]";
				mes "^00FF00●^000000 Kafra - Armazenamento";
				mes "^0000FF●^000000 Banco - Gestão de Zeny";
				next;
				break;
			
			// ══════ OPÇÃO 3: COMÉRCIO ══════
			case 3:
				mes "[Guia]";
				mes "Marcando lojas...";
				
				viewpoint 1, 175, 185, 3, 0xFF0000;
				viewpoint 1, 165, 150, 4, 0xFFA500;
				viewpoint 1, 120, 130, 5, 0xFF00FF;
				
				emotion e_cash;
				next;
				
				mes "[Guia]";
				mes "^FF0000●^000000 Loja de Armas";
				mes "^FFA500●^000000 Loja de Armaduras";
				mes "^FF00FF●^000000 Loja de Poções";
				next;
				break;
			
			// ══════ OPÇÃO 4: TURÍSTICOS ══════
			case 4:
				mes "[Guia]";
				mes "Marcando pontos turísticos...";
				
				viewpoint 1, 156, 360, 6, 0xFFD700;
				viewpoint 1, 150, 150, 7, 0x00FFFF;
				
				emotion e_lv;
				next;
				
				mes "[Guia]";
				mes "^FFD700●^000000 Castelo de Prontera";
				mes "   Residência do Rei";
				mes " ";
				mes "^00FFFF●^000000 Praça Central";
				mes "   Ponto de encontro";
				next;
				break;
			
			// ══════ OPÇÃO 5: LIMPAR ══════
			case 5:
				viewpoint 3, 0, 0, 0, 0;
				
				mes "[Guia]";
				mes "Todos os marcadores foram";
				mes "removidos do seu mapa!";
				
				emotion e_ok;
				next;
				break;
			
			// ══════ OPÇÃO 6: SAIR ══════
			case 6:
				emotion e_thx;
				
				mes "[Guia]";
				mes "Obrigado por usar o";
				mes "serviço de guia!";
				mes " ";
				mes "Volte sempre!";
				close;
		}
	}
}
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **viewpoint** - Sistema de marcadores no mapa  
✅ **3 ações** - Adicionar (1), Remover (2), Limpar (3)  
✅ **Cores hexadecimais** - 0xRRGGBB  
✅ **IDs únicos** - Gerenciar marcadores individuais  
✅ **Legendas** - Explicar cores ao jogador  
✅ **Integração** - Combinar com emotions/efeitos  
✅ **Sistema completo** - Menu de navegação  

### Checklist de Viewpoint Profissional

- [ ] IDs únicos para cada marcador?
- [ ] Cores significativas e consistentes?
- [ ] Legenda clara para jogador?
- [ ] Opção de limpar marcadores?
- [ ] Coordenadas corretas testadas?
- [ ] Cores contrastam no minimapa?
- [ ] Sistema intuitivo de usar?

---

## 🔗 Próximos Passos

**Próxima Aula:** Sistema de Guia Interativo - Projeto

Você aprenderá:
- Integrar TODOS os conceitos anteriores
- Criar guia completo (diálogos + menus + viewpoints + efeitos)
- Sistema de teleporte integrado
- Interface profissional
- Projeto hands-on completo

**Prepare-se para:** Criar um sistema de navegação profissional!

---

**[→ Próxima Aula: Guia Interativo - Projeto](aula-07-guia-interativo.md)**

[← Aula Anterior](aula-05-efeitos-especiais.md) | [Voltar ao Módulo](README.md)
