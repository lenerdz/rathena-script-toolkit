# Aula 07: Sistema de Guia Interativo - Projeto Integrador

## 🎯 Objetivo da Aula

Criar um sistema de guia completo e profissional integrando **TODOS** os conceitos aprendidos: diálogos, menus, input, emotions, cutins, efeitos especiais e viewpoints.

**Duração estimada:** 2-3 horas  
**Nível:** Intermediário/Avançado  
**Tipo:** PROJETO PRÁTICO COMPLETO

---

## 📖 Por Que Este Projeto Importa?

Este é seu **primeiro projeto integrador** do Módulo 2! Você vai consolidar todo o aprendizado criando algo que poderia estar em um servidor profissional.

### O Que Vamos Construir

```
SISTEMA DE GUIA COMPLETO:
├─ Menu interativo em loop
├─ Viewpoints coloridos
├─ Emotions sincronizadas
├─ Efeitos visuais
├─ Sistema de teleporte
├─ Informações contextuais
├─ Interface polida
└─ Código profissional
```

**Este NPC vai mostrar seu domínio completo de diálogos!**

---

## 💡 Especificação do Projeto

### Requisitos Funcionais

**1. Navegação Visual:**
- Viewpoints coloridos por categoria
- Legenda clara
- Opção de limpar marcadores

**2. Sistema de Informações:**
- Descrição de cada local
- Coordenadas exatas
- Dicas de uso

**3. Teleporte Integrado:**
- Teleporte para locais marcados
- Confirmação antes de teleportar
- Efeito visual no teleporte

**4. Interface Profissional:**
- Menu organizado em categorias
- Emotions contextuais
- Feedback visual constante
- Loop até jogador sair

### Requisitos Técnicos

- ✅ Código comentado
- ✅ Variáveis com nomes claros
- ✅ Estrutura organizada
- ✅ Tratamento de todas opções
- ✅ Testado em todas funcionalidades

---

## 🔨 Desenvolvimento Completo

### Código Final - Sistema de Guia Profissional

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE GUIA INTERATIVO DE PRONTERA
//═══════════════════════════════════════════════════════════
// Descrição: Sistema completo de navegação e guia turístico
//            Integra viewpoints, teleportes, informações e
//            interface visual completa
//
// Autor: [Seu Nome]
// Versão: 1.0
// Data: 28/12/2025
//
// Funcionalidades:
// - Menu interativo em loop
// - Viewpoints coloridos por categoria
// - Sistema de teleporte integrado
// - Informações detalhadas de cada local
// - Emotions e efeitos visuais
// - Interface profissional
//═══════════════════════════════════════════════════════════

prontera,155,180,4	script	Guia de Prontera	4_F_KAFRA1	{
	
	// ══════════════════════════════════════════════════════
	// SAUDAÇÃO E APRESENTAÇÃO
	// ══════════════════════════════════════════════════════
	
	emotion e_ho;
	specialeffect2 EF_CONE;
	
	mes "[Guia]";
	mes "Olá, ^0000FF" + strcharinfo(0) + "^000000!";
	mes "Bem-vindo a ^FF0000Prontera^000000,";
	mes "capital de Rune-Midgard!";
	next;
	
	mes "[Guia]";
	mes "Sou o guia oficial da cidade.";
	mes "Posso te ajudar a navegar,";
	mes "encontrar locais e até te";
	mes "teleportar gratuitamente!";
	next;
	
	// ══════════════════════════════════════════════════════
	// MENU PRINCIPAL (LOOP INFINITO)
	// ══════════════════════════════════════════════════════
	
	while (1) {
		mes "[Guia]";
		mes "^00FF00═══ Menu Principal ═══^000000";
		next;
		
		switch(select(
			"📍 Mostrar Todos Locais:" +
			"🏦 Serviços Essenciais:" +
			"🛒 Lojas e Comércio:" +
			"🏰 Pontos Turísticos:" +
			"✈️ Teleporte Rápido:" +
			"ℹ️ Sobre Prontera:" +
			"🧹 Limpar Marcadores:" +
			"❌ Sair"
		)) {
			
			// ══════════════════════════════════════════════
			// OPÇÃO 1: TODOS OS LOCAIS
			// ══════════════════════════════════════════════
			case 1:
				mes "[Guia]";
				mes "Marcando ^FFD700TODOS^000000 os locais!";
				
				emotion e_bzz;
				specialeffect EF_MAGNIFICAT;
				
				// SERVIÇOS (Verde e Azul)
				viewpoint 1, 143, 165, 1, 0x00FF00;  // Kafra
				viewpoint 1, 132, 217, 2, 0x0000FF;  // Banco
				
				// COMÉRCIO (Vermelho, Laranja, Magenta)
				viewpoint 1, 175, 185, 3, 0xFF0000;  // Armas
				viewpoint 1, 165, 150, 4, 0xFFA500;  // Armaduras
				viewpoint 1, 120, 130, 5, 0xFF00FF;  // Poções
				
				// TURÍSTICOS (Dourado, Ciano)
				viewpoint 1, 156, 360, 6, 0xFFD700;  // Castelo
				viewpoint 1, 150, 150, 7, 0x00FFFF;  // Centro
				
				next;
				
				// LEGENDA COMPLETA
				mes "[Guia]";
				mes "^00FF00═══════════════════^000000";
				mes "^00FF00   LEGENDA COMPLETA  ^000000";
				mes "^00FF00═══════════════════^000000";
				next;
				
				mes "[Guia]";
				mes "^FFD700▼ SERVIÇOS:^000000";
				mes "^00FF00●^000000 Kafra (143,165)";
				mes "   Armazenamento e Cart";
				mes "^0000FF●^000000 Banco (132,217)";
				mes "   Depósito de Zeny";
				next;
				
				mes "[Guia]";
				mes "^FFD700▼ COMÉRCIO:^000000";
				mes "^FF0000●^000000 Armas (175,185)";
				mes "   Espadas, Machados, etc";
				mes "^FFA500●^000000 Armaduras (165,150)";
				mes "   Proteção e Defesa";
				mes "^FF00FF●^000000 Poções (120,130)";
				mes "   Consumíveis e Cura";
				next;
				
				mes "[Guia]";
				mes "^FFD700▼ TURÍSTICOS:^000000";
				mes "^FFD700●^000000 Castelo (156,360)";
				mes "   Residência Real";
				mes "^00FFFF●^000000 Praça (150,150)";
				mes "   Centro da Cidade";
				next;
				break;
			
			// ══════════════════════════════════════════════
			// OPÇÃO 2: SERVIÇOS
			// ══════════════════════════════════════════════
			case 2:
				mes "[Guia]";
				mes "^00FF00Serviços Essenciais^000000";
				mes "────────────────";
				next;
				
				// Submenu de Serviços
				switch(select(
					"📦 Kafra Corporation:" +
					"💰 Banco de Prontera:" +
					"← Voltar"
				)) {
					case 1:  // Kafra
						emotion e_no1;
						viewpoint 1, 143, 165, 1, 0x00FF00;
						specialeffect2 EF_CONE;
						
						mes "[Guia]";
						mes "^00FF00●^000000 ^FFD700Kafra Corporation^000000";
						mes "────────────────";
						mes "^0000FFLocalização:^000000 Centro (143,165)";
						mes " ";
						mes "^FFD700Serviços Oferecidos:^000000";
						mes "• Armazenamento de itens";
						mes "• Aluguel de Cart";
						mes "• Teleporte entre cidades";
						mes "• Save Point";
						next;
						
						mes "[Guia]";
						mes "Deseja ser teleportado";
						mes "para a Kafra?";
						next;
						
						if (select("Sim, teleportar:Não, só marcar") == 1) {
							callsub(S_Teleport, 143, 165);
							end;
						}
						break;
					
					case 2:  // Banco
						emotion e_cash;
						viewpoint 1, 132, 217, 2, 0x0000FF;
						specialeffect2 EF_CONE;
						
						mes "[Guia]";
						mes "^0000FF●^000000 ^FFD700Banco de Prontera^000000";
						mes "────────────────";
						mes "^0000FFLocalização:^000000 Norte (132,217)";
						mes " ";
						mes "^FFD700Serviços:^000000";
						mes "• Depósito de Zeny";
						mes "• Retirada de Zeny";
						mes "• Seguro e protegido";
						next;
						
						mes "[Guia]";
						mes "Teleportar para o Banco?";
						next;
						
						if (select("Sim:Não") == 1) {
							callsub(S_Teleport, 132, 217);
							end;
						}
						break;
					
					case 3:  // Voltar
						break;
				}
				break;
			
			// ══════════════════════════════════════════════
			// OPÇÃO 3: COMÉRCIO
			// ══════════════════════════════════════════════
			case 3:
				mes "[Guia]";
				mes "^FFA500Lojas e Comércio^000000";
				mes "────────────────";
				next;
				
				// Submenu de Comércio
				switch(select(
					"⚔️ Loja de Armas:" +
					"🛡️ Loja de Armaduras:" +
					"🧪 Loja de Poções:" +
					"← Voltar"
				)) {
					case 1:  // Armas
						emotion e_ag;  // Emoção de luta
						viewpoint 1, 175, 185, 3, 0xFF0000;
						specialeffect EF_BRANDISH;
						
						mes "[Guia]";
						mes "^FF0000●^000000 ^FFD700Loja de Armas^000000";
						mes "────────────────";
						mes "Local: Leste (175,185)";
						mes " ";
						mes "Vende:";
						mes "• Espadas";
						mes "• Machados";
						mes "• Lanças";
						mes "• Arcos";
						next;
						break;
					
					case 2:  // Armaduras
						viewpoint 1, 165, 150, 4, 0xFFA500;
						specialeffect EF_ENDURE;
						
						mes "[Guia]";
						mes "^FFA500●^000000 ^FFD700Loja de Armaduras^000000";
						mes "────────────────";
						mes "Local: Centro-Leste (165,150)";
						mes " ";
						mes "Vende:";
						mes "• Armaduras";
						mes "• Escudos";
						mes "• Capacetes";
						mes "• Acessórios";
						next;
						break;
					
					case 3:  // Poções
						viewpoint 1, 120, 130, 5, 0xFF00FF;
						specialeffect2 EF_HEAL;
						
						mes "[Guia]";
						mes "^FF00FF●^000000 ^FFD700Loja de Poções^000000";
						mes "────────────────";
						mes "Local: Oeste (120,130)";
						mes " ";
						mes "Vende:";
						mes "• Red Potion";
						mes "• Orange Potion";
						mes "• Yellow Potion";
						mes "• White Potion";
						next;
						break;
					
					case 4:  // Voltar
						break;
				}
				break;
			
			// ══════════════════════════════════════════════
			// OPÇÃO 4: TURÍSTICOS
			// ══════════════════════════════════════════════
			case 4:
				mes "[Guia]";
				mes "^FFD700Pontos Turísticos^000000";
				mes "────────────────";
				next;
				
				switch(select(
					"🏰 Castelo de Prontera:" +
					"⛲ Praça Central:" +
					"← Voltar"
				)) {
					case 1:  // Castelo
						emotion e_lv;
						viewpoint 1, 156, 360, 6, 0xFFD700;
						specialeffect EF_GLORIA;
						
						mes "[Guia]";
						mes "^FFD700●^000000 ^FFD700Castelo de Prontera^000000";
						mes "════════════════";
						mes "Local: Norte (156,360)";
						mes " ";
						mes "^0000FFHistória:^000000";
						mes "Residência da família real.";
						mes "Construído há 300 anos,";
						mes "símbolo de poder e tradição.";
						next;
						
						mes "[Guia]";
						mes "Teleportar para o Castelo?";
						next;
						
						if (select("Sim:Não") == 1) {
							callsub(S_Teleport, 156, 360);
							end;
						}
						break;
					
					case 2:  // Praça
						viewpoint 1, 150, 150, 7, 0x00FFFF;
						specialeffect EF_CONE;
						
						mes "[Guia]";
						mes "^00FFFF●^000000 ^FFD700Praça Central^000000";
						mes "════════════════";
						mes "Local: Centro (150,150)";
						mes " ";
						mes "Ponto de encontro principal!";
						mes "Aqui você encontra:";
						mes "• Outros aventureiros";
						mes "• Vendedores";
						mes "• Eventos especiais";
						next;
						break;
					
					case 3:  // Voltar
						break;
				}
				break;
			
			// ══════════════════════════════════════════════
			// OPÇÃO 5: TELEPORTE RÁPIDO
			// ══════════════════════════════════════════════
			case 5:
				mes "[Guia]";
				mes "^00FFFFTeleporte Rápido^000000";
				mes "────────────────";
				mes "Para onde deseja ir?";
				next;
				
				switch(select(
					"Kafra:Banco:Castelo:Praça:Cancelar"
				)) {
					case 1:
						callsub(S_Teleport, 143, 165);
						end;
					case 2:
						callsub(S_Teleport, 132, 217);
						end;
					case 3:
						callsub(S_Teleport, 156, 360);
						end;
					case 4:
						callsub(S_Teleport, 150, 150);
						end;
					case 5:
						mes "[Guia]";
						mes "Teleporte cancelado.";
						next;
						break;
				}
				break;
			
			// ══════════════════════════════════════════════
			// OPÇÃO 6: SOBRE PRONTERA
			// ══════════════════════════════════════════════
			case 6:
				cutin "kafra_01", 2;
				
				mes "[Guia]";
				mes "^FF0000Sobre Prontera^000000";
				mes "════════════════";
				next;
				
				mes "[Guia]";
				mes "Prontera é a capital e a";
				mes "cidade mais populosa de";
				mes "Rune-Midgard.";
				next;
				
				mes "[Guia]";
				mes "Fundada há mais de 300 anos,";
				mes "é o centro político, comercial";
				mes "e cultural do reino.";
				next;
				
				mes "[Guia]";
				mes "A cidade é protegida pelo";
				mes "Castelo Real e suas";
				mes "muralhas imponentes.";
				next;
				
				cutin "", 255;
				
				mes "[Guia]";
				mes "População estimada:";
				mes "^FFD700100,000 habitantes^000000";
				mes " ";
				mes "Área: ^FFD700375x375 tiles^000000";
				next;
				break;
			
			// ══════════════════════════════════════════════
			// OPÇÃO 7: LIMPAR MARCADORES
			// ══════════════════════════════════════════════
			case 7:
				viewpoint 3, 0, 0, 0, 0;
				
				emotion e_ok;
				specialeffect2 EF_ENHANCE;
				
				mes "[Guia]";
				mes "^00FF00Todos os marcadores^000000";
				mes "^00FF00foram limpos!^000000";
				next;
				break;
			
			// ══════════════════════════════════════════════
			// OPÇÃO 8: SAIR
			// ══════════════════════════════════════════════
			case 8:
				emotion e_thx;
				specialeffect2 EF_STEAL;
				
				mes "[Guia]";
				mes "Obrigado por usar o";
				mes "serviço de guia!";
				mes " ";
				mes "Volte sempre que precisar!";
				mes "Boa sorte em suas aventuras!";
				close;
		}
		
		// Loop continua (volta ao menu)
	}
	
	end;

// ══════════════════════════════════════════════════════════
// SUBROUTINE: TELEPORTE
// ══════════════════════════════════════════════════════════

S_Teleport:
	.@dest_x = getarg(0);
	.@dest_y = getarg(1);
	
	mes "[Guia]";
	mes "Preparando teleporte...";
	
	emotion e_bzz;
	specialeffect2 EF_PORTAL;
	sleep2 1000;
	
	mes "[Guia]";
	mes "^00FF00Teleportando!^000000";
	
	specialeffect2 EF_TELEPORTATION;
	soundeffect "_suiton.wav", 0;
	
	// Limpar marcadores
	viewpoint 3, 0, 0, 0, 0;
	
	close2;
	warp "prontera", .@dest_x, .@dest_y;
	end;
}
```

---

## 📚 Resumo do Projeto

### O Que Foi Implementado

✅ **Menu Hierárquico** - Menu principal + submenus  
✅ **Viewpoints Coloridos** - 7 marcadores organizados  
✅ **Sistema de Teleporte** - Subroutine reutilizável  
✅ **Informações Detalhadas** - Cada local tem descrição  
✅ **Emotions Contextuais** - Sincronizadas com ações  
✅ **Efeitos Visuais** - Feedback constante  
✅ **Cutin** - Informações sobre cidade  
✅ **Loop de Menu** - Uso contínuo sem fechar  
✅ **Código Organizado** - Comentários e estrutura  

### Habilidades Demonstradas

- ✅ Diálogos profissionais
- ✅ Menus complexos (3 níveis)
- ✅ Viewpoint management
- ✅ Integração de efeitos
- ✅ Subroutines
- ✅ Código limpo

---

## 🔗 Próximos Passos

**Próxima Aula:** NPC Talk e Chat Messages

Você aprenderá:
- npctalk (balão de fala)
- Mensagens no chat
- Anúncios globais/locais
- Comunicação diferenciada

**Prepare-se para:** Diversificar a comunicação!

---

**[→ Próxima Aula: NPC Talk e Chat](aula-08-npctalk-chatmes.md)**

[← Aula Anterior](aula-06-viewpoint.md) | [Voltar ao Módulo](README.md)
