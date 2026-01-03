# Aula 13: Sistema de Mapa Fog of War

## 🎯 Objetivo da Aula

Criar sistema de "névoa de guerra" onde áreas do mapa são reveladas conforme o jogador explora, incentivando exploração.

**Duração estimada:** 1 hora e 30 minutos  
**Nível:** Avançado

---

## 📖 O que é Fog of War?

**Fog of War** (Névoa de Guerra) é quando partes do mapa ficam "escuras" até você visitá-las.

### Analogia: RPGs Clássicos

```
Mapa Inicial (tudo escuro):
████████████████
████████████████
████[🧍]████████
████████████████

Após explorar um pouco:
████████████████
██░░░░░░░░██████
██░[🧍]░░░██████
██░░░░░░░░██████
```

- **█** = Área não explorada (escura)
- **░** = Área explorada (revelada)
- **🧍** = Jogador

---

## 🎓 Como Implementar em rAthena

Como rAthena não tem fog of war nativo, simulamos com:

1. **Variáveis de descoberta** (grid de células)
2. **Mensagens visuais** ao descobrir novas áreas
3. **Mapa de progresso** mostrando % explorado
4. **Recompensas** por exploração

### Sistema de Grid

Dividir o mapa em setores:

```
Prontera dividido em 9 setores (3x3):
┌─────┬─────┬─────┐
│ 0,0 │ 0,1 │ 0,2 │
├─────┼─────┼─────┤
│ 1,0 │ 1,1 │ 1,2 │
├─────┼─────┼─────┤
│ 2,0 │ 2,1 │ 2,2 │
└─────┴─────┴─────┘
```

Cada setor pode estar **descoberto** ou **não descoberto**.

---

## 💡 Sistema Básico

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA FOG OF WAR
//═══════════════════════════════════════════════════════════

-	script	FogOfWar_System	-1,{
end;

OnInit:
	// Definir mapa e setores
	.map_name$ = "prontera";
	
	// Tamanho do mapa (aproximado)
	.map_width = 300;
	.map_height = 300;
	
	// Dividir em grid 5x5 (25 setores)
	.grid_cols = 5;
	.grid_rows = 5;
	
	// Calcular tamanho de cada setor
	.sector_width = .map_width / .grid_cols;   // 60
	.sector_height = .map_height / .grid_rows; // 60
	
	debugmes "[FOG] Sistema iniciado - Grid " + .grid_cols + "x" + .grid_rows;
	end;

OnPCLoadMapEvent:
	// Verificar se está no mapa monitorado
	if (strcharinfo(3) != getvariableofnpc(.map_name$, "FogOfWar_System")) {
		end;
	}
	
	// Iniciar verificação periódica
	addtimer 2000, "FogOfWar_System::OnCheckPosition";
	end;

OnCheckPosition:
	// Verificar se ainda está no mapa
	if (strcharinfo(3) != getvariableofnpc(.map_name$, "FogOfWar_System")) {
		end;
	}
	
	// Obter posição atual
	getmapxy(.@map$, .@x, .@y, 0);
	
	// Calcular em qual setor está
	.@sector_width = getvariableofnpc(.sector_width, "FogOfWar_System");
	.@sector_height = getvariableofnpc(.sector_height, "FogOfWar_System");
	
	.@sector_col = .@x / .@sector_width;
	.@sector_row = .@y / .@sector_height;
	
	// Criar ID único do setor
	.@sector_id = (.@sector_row * 5) + .@sector_col;
	
	// Verificar se já descobriu este setor
	.@bit = (1 << .@sector_id);
	
	if (!(#fog_prontera & .@bit)) {
		// Novo setor descoberto!
		#fog_prontera |= .@bit;
		
		announce "════════════════════════════════", bc_self | bc_blue;
		announce "  🗺️ ÁREA DESCOBERTA!", bc_self | bc_blue;
		announce "  Setor [" + .@sector_col + "," + .@sector_row + "]", bc_self | bc_blue;
		announce "════════════════════════════════", bc_self | bc_blue;
		
		// Som de descoberta
		// soundeffect "discovery.wav", 0;
		
		// Calcular progresso
		.@discovered = 0;
		for (.@i = 0; .@i < 25; .@i++) {
			if (#fog_prontera & (1 << .@i)) {
				.@discovered++;
			}
		}
		
		.@percentage = (.@discovered * 100) / 25;
		
		dispbottom "Exploração: " + .@percentage + "% (" + .@discovered + "/25 setores)";
		
		// Recompensa por exploração
		if (.@percentage == 100 && #fog_prontera_complete == 0) {
			#fog_prontera_complete = 1;
			
			announce "════════════════════════════════", bc_self | bc_yellow;
			announce "  🏆 MAPA 100% EXPLORADO!", bc_self | bc_yellow;
			announce "  Recompensa Especial!", bc_self | bc_yellow;
			announce "════════════════════════════════", bc_self | bc_yellow;
			
			getexp 100000, 50000;
			Zeny += 50000;
			
			announce strcharinfo(0) + " explorou 100% de Prontera!", bc_all | bc_blue;
		}
		
		debugmes "[FOG] " + strcharinfo(0) + " descobriu setor " + .@sector_id + " (" + .@percentage + "%)";
	}
	
	// Continuar verificando
	addtimer 2000, "FogOfWar_System::OnCheckPosition";
	end;
}

// NPC para visualizar progresso
prontera,150,150,4	script	Map Explorer	4_M_SAGE_C	{
	mes "[Map Explorer]";
	mes "Visualizador de Exploração!";
	next;
	
	// Calcular progresso
	.@discovered = 0;
	for (.@i = 0; .@i < 25; .@i++) {
		if (#fog_prontera & (1 << .@i)) {
			.@discovered++;
		}
	}
	
	.@percentage = (.@discovered * 100) / 25;
	
	mes "[Exploração de Prontera]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Setores descobertos:";
	mes "^0000FF" + .@discovered + "/25^000000 (" + .@percentage + "%)";
	mes " ";
	
	// Barra de progresso
	.@filled = .@percentage / 10;
	.@empty = 10 - .@filled;
	
	.@bar$ = "[";
	for (.@i = 0; .@i < .@filled; .@i++) {
		.@bar$ += "█";
	}
	for (.@i = 0; .@i < .@empty; .@i++) {
		.@bar$ += "░";
	}
	.@bar$ += "]";
	
	mes .@bar$;
	next;
	
	// Mostrar mapa visual
	mes "[Mapa de Exploração]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Grid 5x5:";
	mes " ";
	
	for (.@row = 0; .@row < 5; .@row++) {
		.@line$ = "";
		
		for (.@col = 0; .@col < 5; .@col++) {
			.@sector_id = (.@row * 5) + .@col;
			
			if (#fog_prontera & (1 << .@sector_id)) {
				.@line$ += "^00FF00■^000000 ";  // Descoberto (verde)
			} else {
				.@line$ += "^808080■^000000 ";  // Não descoberto (cinza)
			}
		}
		
		mes .@line$;
	}
	
	next;
	
	// Opções
	mes "[Map Explorer]";
	mes "Opções:";
	next;
	
	switch(select("Ver Dicas:Resetar Progresso (GM):Sair")) {
		case 1:
			mes "[Dicas]";
			mes "━━━━━━━━━━━━━━━━━━━━";
			mes " ";
			mes "• Ande por todo o mapa";
			mes "• Explore cantos e bordas";
			mes "• Cada área visitada é salva";
			mes "• 100% = Recompensa especial!";
			next;
			break;
			
		case 2:
			if (getgmlevel() < 90) {
				mes "Acesso restrito!";
				next;
				break;
			}
			
			#fog_prontera = 0;
			#fog_prontera_complete = 0;
			
			mes "Progresso resetado!";
			next;
			break;
			
		case 3:
			mes "Até mais!";
			break;
	}
	
	close;
}
```

---

## 🎨 Sistema Multi-Mapa

Expandir para múltiplos mapas:

```javascript
//═══════════════════════════════════════════════════════════
// FOG OF WAR - MÚLTIPLOS MAPAS
//═══════════════════════════════════════════════════════════

-	script	MultiFog_System	-1,{
end;

OnInit:
	// Definir mapas monitorados
	setarray .maps$[0], "prontera", "geffen", "payon";
	setarray .grid_sizes[0], 25, 16, 16;  // 5x5, 4x4, 4x4
	
	debugmes "[MULTIFOG] Sistema ativo - " + getarraysize(.maps$) + " mapas";
	end;

OnPCLoadMapEvent:
	.@current_map$ = strcharinfo(3);
	
	// Verificar se está em algum mapa monitorado
	for (.@i = 0; .@i < getarraysize(getvariableofnpc(.maps$, "MultiFog_System")); .@i++) {
		if (.@current_map$ == getvariableofnpc(.maps$[.@i], "MultiFog_System")) {
			// Salvar qual mapa está
			@current_fog_map = .@i;
			
			// Iniciar verificação
			addtimer 2000, "MultiFog_System::OnCheckPosition";
			end;
		}
	}
	
	end;

OnCheckPosition:
	// Verificar progresso baseado no mapa atual
	// (implementação similar ao anterior, mas usando @current_fog_map)
	
	end;
}

prontera,155,150,4	script	World Explorer	4_F_SISTER	{
	mes "[World Explorer]";
	mes "Exploração Mundial!";
	next;
	
	mes "[Progresso por Mapa]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	// Prontera (25 setores)
	.@prt_count = 0;
	for (.@i = 0; .@i < 25; .@i++) {
		if (#fog_prontera & (1 << .@i)) .@prt_count++;
	}
	mes "Prontera: ^0000FF" + .@prt_count + "/25^000000 (" + ((.@prt_count * 100) / 25) + "%)";
	
	// Geffen (16 setores)
	.@gef_count = 0;
	for (.@i = 0; .@i < 16; .@i++) {
		if (#fog_geffen & (1 << .@i)) .@gef_count++;
	}
	mes "Geffen: ^0000FF" + .@gef_count + "/16^000000 (" + ((.@gef_count * 100) / 16) + "%)";
	
	// Payon (16 setores)
	.@pay_count = 0;
	for (.@i = 0; .@i < 16; .@i++) {
		if (#fog_payon & (1 << .@i)) .@pay_count++;
	}
	mes "Payon: ^0000FF" + .@pay_count + "/16^000000 (" + ((.@pay_count * 100) / 16) + "%)";
	
	mes " ";
	
	// Total
	.@total_discovered = .@prt_count + .@gef_count + .@pay_count;
	.@total_sectors = 25 + 16 + 16;  // 57
	.@total_percentage = (.@total_discovered * 100) / .@total_sectors;
	
	mes "^FFD700Total Mundial: " + .@total_percentage + "%^000000";
	next;
	
	// Recompensa por 100% mundial
	if (.@total_percentage == 100 && #world_explorer_title == 0) {
		#world_explorer_title = 1;
		
		mes "[World Explorer]";
		mes "^FFD700═══════════════════════^000000";
		mes "^FFD700  TÍTULO DESBLOQUEADO!^000000";
		mes "^FFD700═══════════════════════^000000";
		mes " ";
		mes "Você é agora um";
		mes "^FFD700⭐ EXPLORADOR MUNDIAL ⭐^000000";
		mes " ";
		mes "Recompensa:";
		mes "• 500.000 EXP";
		mes "• 250.000 Zeny";
		mes "• Item Lendário";
		next;
		
		getexp 500000, 250000;
		Zeny += 250000;
		getitem 607, 5;  // 5x Yggdrasil Berry
		
		announce "════════════════════════════════", bc_all | bc_yellow;
		announce "  " + strcharinfo(0) + " é agora um", bc_all | bc_yellow;
		announce "  ⭐ EXPLORADOR MUNDIAL ⭐", bc_all | bc_yellow;
		announce "════════════════════════════════", bc_all | bc_yellow;
	}
	
	close;
}
```

---

## 💎 Sistema com Áreas Secretas

```javascript
prontera,160,150,4	script	Secret Finder	4_M_BARBER	{
	mes "[Secret Finder]";
	mes "Caçador de Áreas Secretas!";
	next;
	
	// Definir áreas secretas (setores específicos)
	setarray .@secret_sectors[0], 0, 4, 20, 24;  // Cantos do mapa
	
	mes "[Áreas Secretas]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "4 áreas secretas em Prontera!";
	mes "Explore os cantos do mapa.";
	mes " ";
	
	.@found = 0;
	for (.@i = 0; .@i < 4; .@i++) {
		.@sector = .@secret_sectors[.@i];
		
		if (#fog_prontera & (1 << .@sector)) {
			mes "✓ ^00FF00Setor " + .@sector + " descoberto^000000";
			.@found++;
		} else {
			mes "✗ ^808080Setor " + .@sector + " não encontrado^000000";
		}
	}
	
	mes " ";
	mes "Progresso: ^0000FF" + .@found + "/4^000000";
	next;
	
	// Recompensa por encontrar todas
	if (.@found == 4 && #secret_finder_reward == 0) {
		#secret_finder_reward = 1;
		
		mes "[Secret Finder]";
		mes "^00FF00TODAS AS ÁREAS SECRETAS^000000";
		mes "^00FF00FORAM DESCOBERTAS!^000000";
		mes " ";
		mes "Recompensa:";
		mes "• 200.000 EXP";
		mes "• Título: Explorador Secreto";
		next;
		
		getexp 200000, 100000;
		announce strcharinfo(0) + " encontrou todas as áreas secretas!", bc_all | bc_blue;
	}
	
	close;
}
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ Conceito de Fog of War  
✅ Sistema de grid para dividir mapa  
✅ Descoberta automática de setores  
✅ Progresso visual com mapa  
✅ Sistema multi-mapa  
✅ Áreas secretas especiais  
✅ Recompensas por exploração  
✅ Títulos e conquistas  

---

## 🔜 Próxima Aula

Na próxima aula vamos criar um **Sistema de Fast Travel Completo**, integrando waypoints, quests e fog of war!

---

**[→ Próxima Aula: Sistema de Fast Travel](aula-14-fast-travel.md)**

[← Aula Anterior](aula-12-navegacao-quest.md) | [Voltar ao Módulo](README.md)

