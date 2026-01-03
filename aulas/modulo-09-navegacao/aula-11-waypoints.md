# Aula 11: Sistema de Waypoints

## 🎯 Objetivo da Aula

Criar sistema de waypoints (pontos de viagem) que jogadores podem desbloquear e usar para navegação rápida.

**Duração estimada:** 1 hora e 30 minutos  
**Nível:** Avançado

---

## 📖 O que são Waypoints?

**Waypoints** são pontos de viagem que o jogador descobre e pode usar depois.

### Analogia: Fast Travel em Jogos

```
Mundo do Jogo
├── Cidade A (🔓 Descoberta)
├── Cidade B (🔓 Descoberta)
├── Cidade C (🔒 Não descoberta)
└── Dungeon X (🔒 Não descoberta)

Você pode viajar rapidamente apenas para locais descobertos!
```

### Como Funciona:

1. **Descobrir**: Jogador visita um local
2. **Desbloquear**: Waypoint é salvo
3. **Usar**: Pode teleportar de volta a qualquer momento

---

## 🎓 Sistema Básico de Waypoints

### Conceito: Usar Bitmask

Podemos usar uma variável numérica para armazenar múltiplos waypoints:

```
Bit 0 (2^0 = 1)    = Waypoint 1
Bit 1 (2^1 = 2)    = Waypoint 2
Bit 2 (2^2 = 4)    = Waypoint 3
Bit 3 (2^3 = 8)    = Waypoint 4
...
```

**Operações:**
- **Desbloquear**: `#waypoints |= (1 << id)`
- **Verificar**: `#waypoints & (1 << id)`
- **Bloquear**: `#waypoints &= ~(1 << id)`

### Exemplo Simples:

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA BÁSICO DE WAYPOINTS
//═══════════════════════════════════════════════════════════

-	script	Waypoint_System	-1,{
end;

OnInit:
	// Definir waypoints
	setarray .waypoint_names$[0],
		"Prontera Centro",
		"Geffen Praça",
		"Payon Templo",
		"Alberta Porto",
		"Morocc Deserto";
	
	setarray .waypoint_maps$[0],
		"prontera",
		"geffen",
		"payon",
		"alberta",
		"morocc";
	
	setarray .waypoint_x[0], 150, 120, 152, 117, 159;
	setarray .waypoint_y[0], 150, 100, 75, 56, 93;
	
	.waypoint_count = getarraysize(.waypoint_names$);
	
	debugmes "[WAYPOINT] Sistema inicializado - " + .waypoint_count + " waypoints";
	end;
}

// NPC Descobridor de Waypoints
prontera,150,150,4	script	Waypoint Prontera	4_M_SAGE_C	{
	mes "[Waypoint]";
	mes "Você descobriu um waypoint!";
	next;
	
	.@wp_id = 0;  // ID do waypoint (Prontera = 0)
	.@wp_flag = (1 << .@wp_id);
	
	// Verificar se já tem
	if (#waypoints & .@wp_flag) {
		mes "[Waypoint]";
		mes "Você já descobriu este local.";
		close;
	}
	
	// Desbloquear
	#waypoints |= .@wp_flag;
	
	mes "[Waypoint]";
	mes "^00FF00Waypoint Desbloqueado!^000000";
	mes " ";
	mes "Nome: ^0000FFProntera Centro^000000";
	mes " ";
	mes "Agora você pode viajar";
	mes "rapidamente para aqui!";
	close;
}

// NPC Viajador
prontera,155,150,4	script	Fast Travel	4_F_KAFRA6	{
	mes "[Fast Travel]";
	mes "Viagem rápida!";
	next;
	
	// Mostrar waypoints disponíveis
	mes "[Waypoints Disponíveis]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	.@menu$ = "";
	.@count = 0;
	
	for (.@i = 0; .@i < getvariableofnpc(.waypoint_count, "Waypoint_System"); .@i++) {
		.@flag = (1 << .@i);
		
		// Verificar se desbloqueado
		if (#waypoints & .@flag) {
			.@name$ = getvariableofnpc(.waypoint_names$[.@i], "Waypoint_System");
			.@menu$ += .@name$ + ":";
			.@count++;
		}
	}
	
	if (.@count == 0) {
		mes "^FF0000Nenhum waypoint desbloqueado!^000000";
		mes " ";
		mes "Explore o mundo e descubra";
		mes "waypoints para viajar!";
		close;
	}
	
	.@menu$ += "Cancelar";
	
	mes "Total desbloqueado: ^00FF00" + .@count + "^000000";
	next;
	
	mes "[Fast Travel]";
	mes "Para onde deseja ir?";
	next;
	
	.@choice = select(.@menu$) - 1;
	
	// Se cancelou
	if (.@choice >= .@count) {
		mes "Cancelado.";
		close;
	}
	
	// Encontrar o waypoint correto
	.@wp_index = 0;
	for (.@i = 0; .@i < getvariableofnpc(.waypoint_count, "Waypoint_System"); .@i++) {
		.@flag = (1 << .@i);
		
		if (#waypoints & .@flag) {
			if (.@wp_index == .@choice) {
				// Este é o escolhido!
				.@dest_map$ = getvariableofnpc(.waypoint_maps$[.@i], "Waypoint_System");
				.@dest_x = getvariableofnpc(.waypoint_x[.@i], "Waypoint_System");
				.@dest_y = getvariableofnpc(.waypoint_y[.@i], "Waypoint_System");
				.@dest_name$ = getvariableofnpc(.waypoint_names$[.@i], "Waypoint_System");
				
				mes "[Fast Travel]";
				mes "Viajando para:";
				mes "^0000FF" + .@dest_name$ + "^000000";
				close2;
				
				warp .@dest_map$, .@dest_x, .@dest_y;
				end;
			}
			.@wp_index++;
		}
	}
	
	close;
}
```

---

## 🎨 Sistema Avançado com Auto-Descoberta

Waypoints que se desbloqueiam automaticamente ao entrar no mapa:

```javascript
//═══════════════════════════════════════════════════════════
// AUTO-DESCOBERTA DE WAYPOINTS
//═══════════════════════════════════════════════════════════

-	script	AutoDiscovery	-1,{
end;

OnPCLoadMapEvent:
	// Verificar se está em um mapa de waypoint
	.@current_map$ = strcharinfo(3);
	
	for (.@i = 0; .@i < getvariableofnpc(.waypoint_count, "Waypoint_System"); .@i++) {
		.@wp_map$ = getvariableofnpc(.waypoint_maps$[.@i], "Waypoint_System");
		
		if (.@current_map$ == .@wp_map$) {
			.@flag = (1 << .@i);
			
			// Se ainda não descobriu
			if (!(#waypoints & .@flag)) {
				// Desbloquear
				#waypoints |= .@flag;
				
				.@name$ = getvariableofnpc(.waypoint_names$[.@i], "Waypoint_System");
				
				announce "═══════════════════════════════", bc_self | bc_blue;
				announce "  📍 Waypoint Descoberto!", bc_self | bc_blue;
				announce "  " + .@name$, bc_self | bc_blue;
				announce "═══════════════════════════════", bc_self | bc_blue;
				
				// Som de descoberta (se tiver)
				// soundeffect "discovery.wav", 0;
				
				debugmes "[WAYPOINT] " + strcharinfo(0) + " descobriu: " + .@name$;
			}
			
			break;
		}
	}
	
	end;
}
```

---

## 💡 Waypoints com Custo e Cooldown

```javascript
prontera,160,150,4	script	Premium Fast Travel	4_M_BARBER	{
	mes "[Premium Fast Travel]";
	mes "Viagem rápida premium!";
	next;
	
	// Cooldown de 5 minutos
	.@cooldown = 300;
	
	if (@last_fast_travel > 0) {
		.@elapsed = gettimetick(2) - @last_fast_travel;
		.@remaining = .@cooldown - .@elapsed;
		
		if (.@remaining > 0) {
			mes "Cooldown: " + (.@remaining / 60) + "m " + (.@remaining % 60) + "s";
			close;
		}
	}
	
	// Mostrar waypoints com custo
	mes "[Waypoints]";
	mes " ";
	
	.@menu$ = "";
	
	for (.@i = 0; .@i < getvariableofnpc(.waypoint_count, "Waypoint_System"); .@i++) {
		.@flag = (1 << .@i);
		
		if (#waypoints & .@flag) {
			.@name$ = getvariableofnpc(.waypoint_names$[.@i], "Waypoint_System");
			.@cost = 1000 * (.@i + 1);  // Custo cresce
			
			.@menu$ += .@name$ + " (" + .@cost + "z):";
		}
	}
	
	.@menu$ += "Cancelar";
	
	next;
	
	.@choice = select(.@menu$) - 1;
	
	// Processar escolha...
	// (similar ao anterior, mas cobra Zeny)
	
	close;
}
```

---

## 🏆 Sistema com Progresso Visual

```javascript
prontera,165,150,4	script	Waypoint Progress	4_F_SISTER	{
	mes "[Explorador]";
	mes "Progresso de Exploração!";
	next;
	
	// Contar waypoints desbloqueados
	.@total = getvariableofnpc(.waypoint_count, "Waypoint_System");
	.@unlocked = 0;
	
	for (.@i = 0; .@i < .@total; .@i++) {
		if (#waypoints & (1 << .@i)) {
			.@unlocked++;
		}
	}
	
	.@percentage = (.@unlocked * 100) / .@total;
	
	mes "[Exploração]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Descobertos: ^0000FF" + .@unlocked + "/" + .@total + "^000000";
	mes "Progresso: ^00FF00" + .@percentage + "%^000000";
	mes " ";
	
	// Barra visual
	.@filled = .@percentage / 10;  // 0-10
	.@empty = 10 - .@filled;
	
	.@bar$ = "[";
	for (.@i = 0; @i < .@filled; .@i++) {
		.@bar$ += "█";
	}
	for (.@i = 0; .@i < .@empty; .@i++) {
		.@bar$ += "░";
	}
	.@bar$ += "]";
	
	mes .@bar$;
	next;
	
	// Listar todos (desbloqueados e não)
	mes "[Lista Completa]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	
	for (.@i = 0; .@i < .@total; .@i++) {
		.@name$ = getvariableofnpc(.waypoint_names$[.@i], "Waypoint_System");
		
		if (#waypoints & (1 << .@i)) {
			mes "✓ ^00FF00" + .@name$ + "^000000";
		} else {
			mes "✗ ^808080" + .@name$ + "^000000";
		}
	}
	
	next;
	
	// Recompensa por completar
	if (.@unlocked == .@total && #exploration_reward == 0) {
		mes "[Explorador]";
		mes "^FFD700PARABÉNS!^000000";
		mes " ";
		mes "Você descobriu TODOS";
		mes "os waypoints!";
		mes " ";
		mes "Recompensa:";
		mes "• 100,000 EXP";
		mes "• 50,000 Zeny";
		next;
		
		getexp 100000, 50000;
		Zeny += 50000;
		#exploration_reward = 1;
		
		announce strcharinfo(0) + " descobriu todos os waypoints!", bc_all | bc_blue;
	}
	
	close;
}
```

---

## 🎯 Reset de Waypoints (Admin)

```javascript
prontera,170,150,4	script	Waypoint Admin	4_M_SAGE_C	{
	if (getgmlevel() < 99) {
		mes "Acesso restrito!";
		close;
	}
	
	mes "[Waypoint Admin]";
	mes "Gerenciar waypoints!";
	next;
	
	switch(select("Resetar Meus:Desbloquear Todos:Cancelar")) {
		case 1:
			#waypoints = 0;
			mes "Waypoints resetados!";
			break;
			
		case 2:
			.@total = getvariableofnpc(.waypoint_count, "Waypoint_System");
			
			for (.@i = 0; .@i < .@total; .@i++) {
				#waypoints |= (1 << .@i);
			}
			
			mes "Todos os waypoints desbloqueados!";
			break;
			
		case 3:
			mes "Cancelado.";
			break;
	}
	
	close;
}
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ O que são waypoints  
✅ Sistema de bitmask para armazenar  
✅ Desbloquear waypoints manualmente  
✅ Auto-descoberta por mapa  
✅ Waypoints com custo e cooldown  
✅ Sistema de progresso visual  
✅ Recompensas por exploração completa  
✅ Ferramentas de administração  

---

## 🔜 Próxima Aula

Na próxima aula vamos aprender sobre **Navegação por Quest**, criando teleportes desbloqueados por progresso de história!

---

**[→ Próxima Aula: Navegação por Quest](aula-12-navegacao-quest.md)**

[← Aula Anterior](aula-10-cooldown.md) | [Voltar ao Módulo](README.md)

