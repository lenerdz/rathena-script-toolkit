# Aula 05: OnPCLoadMapEvent - Eventos de Troca de Mapa

## 🎯 Objetivo da Aula

Dominar o evento OnPCLoadMapEvent para criar experiências personalizadas por localização, sistemas de exploração, restrições de acesso e descoberta progressiva do mundo do jogo.

**Duração estimada:** 1h 45min  
**Nível:** Intermediário  
**Pré-requisito:** Aulas 01-04 completas

---

## 📖 Por Que Isso Importa?

Cada mapa do seu servidor pode ter uma **identidade única**! OnPCLoadMapEvent permite você criar:

**Servidor sem personalização de mapas:**
- ❌ Todos os mapas parecem iguais
- ❌ Sem feedback ao explorar
- ❌ Jogador não sabe onde está
- ❌ Exploração sem recompensa

**Servidor com mapas personalizados:**
- ✅ Mensagens de boas-vindas únicas
- ✅ Informações contextuais
- ✅ Restrições de acesso inteligentes
- ✅ Recompensas por exploração
- ✅ Cada área tem personalidade!

### Analogia do Mundo Real

```
MALL SEM SINALIZAÇÃO:        MALL BEM SINALIZADO:
┌───────────────────┐        ┌─────────────────────────┐
│ Você entra        │        │ "Bem-vindo ao Shopping!"│
│ Sem placas        │   VS   │ "Você está no Piso 3"   │
│ Sem direções      │        │ "Food Court → "         │
│ Desorientado      │        │ Mapa interativo         │
└───────────────────┘        │ Orientado e confiante   │
                             └─────────────────────────┘
```

**OnPCLoadMapEvent** = Sinalização inteligente do seu servidor!

---

## 💡 O Que é OnPCLoadMapEvent?

OnPCLoadMapEvent é um **label especial** executado automaticamente quando um jogador **entra em um mapa diferente**.

### Quando é Disparado?

```
FLUXO DE TROCA DE MAPA
======================

┌────────────────────────────┐
│ Player em prontera         │
└──────────┬─────────────────┘
           ↓ (usa warp/teleport)
┌────────────────────────────┐
│ Transição de mapa          │
│ (loading screen)           │
└──────────┬─────────────────┘
           ↓
┌────────────────────────────┐
│ Player entra em geffen     │
└──────────┬─────────────────┘
           ↓
┌────────────────────────────┐
│ 🔔 OnPCLoadMapEvent!       │ ← Momento crítico
│ Executa TODOS os scripts  │
│ que têm este label         │
└────────────────────────────┘
           ↓
┌────────────────────────────┐
│ Player tem controle        │
│ Pode ver o mapa completo   │
└────────────────────────────┘
```

**Importante:** Dispara APENAS ao trocar de mapa, não ao se mover dentro do mesmo mapa!

---

## 🗺️ Detectando o Mapa Atual

```javascript
OnPCLoadMapEvent:
    // Pegar nome do mapa atual
    .@map$ = strcharinfo(3);
    
    // Pegar coordenadas
    .@x = 0;
    .@y = 0;
    getmapxy(.@map$, .@x, .@y, 0);
    
    dispbottom "Você está em: " + .@map$;
    dispbottom "Posição: (" + .@x + "," + .@y + ")";
    
    end;
```

### Funções Úteis

```javascript
// Nome do mapa
strcharinfo(3)  // Ex: "prontera"

// Coordenadas
getmapxy(.@map$, .@x, .@y, 0)

// Jogadores no mapa
getmapusers("prontera")  // Retorna quantidade

// Verificar map flags
getmapflag("prontera", mf_pvp)      // PvP?
getmapflag("prontera", mf_gvg)      // GvG?
getmapflag("prontera", mf_noteleport)  // Pode teleportar?
```

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Básico - Mensagem de Boas-Vindas

**Objetivo:** Saudar jogador ao entrar em cidades principais.

```javascript
-	script	CityWelcome	-1,{
end;

OnPCLoadMapEvent:
	// Aguardar carregamento
	sleep2 800;
	
	// Pegar mapa atual
	.@map$ = strcharinfo(3);
	
	// Mensagens específicas por cidade
	switch (.@map$) {
	case "prontera":
		announce "Bem-vindo a Prontera!", bc_self | bc_blue;
		dispbottom "Capital do Reino de Rune-Midgarts";
		break;
		
	case "geffen":
		announce "Cidade Mágica de Geffen!", bc_self | bc_blue;
		dispbottom "Torre de Magia ao norte";
		break;
		
	case "payon":
		announce "Bem-vindo a Payon!", bc_self | bc_blue;
		dispbottom "Vila oriental das montanhas";
		break;
		
	case "alberta":
		announce "Porto de Alberta!", bc_self | bc_blue;
		dispbottom "Embarque para Izlude ao sul";
		break;
		
	case "morocc":
		announce "Deserto de Morocc!", bc_self | bc_blue;
		dispbottom "Cuidado com tempestades de areia";
		break;
	}
	
	// Log
	debugmes "[MAP] " + strcharinfo(0) + " entrou em " + .@map$;
	
	end;
}
```

**Teste:** Visite diferentes cidades e veja as mensagens!

---

### Exemplo 2: Intermediário - Sistema de Exploração

**Objetivo:** Recompensar jogadores por descobrir novos mapas.

```javascript
-	script	ExplorationSystem	-1,{
end;

OnPCLoadMapEvent:
	// ═══════════════════════════════════════
	// AGUARDAR CARREGAMENTO
	// ═══════════════════════════════════════
	
	sleep2 800;
	
	// ═══════════════════════════════════════
	// INFORMAÇÕES DO MAPA
	// ═══════════════════════════════════════
	
	.@map$ = strcharinfo(3);
	getmapxy(.@map$, .@x, .@y, 0);
	
	// ═══════════════════════════════════════
	// SISTEMA DE DESCOBERTA
	// ═══════════════════════════════════════
	
	// Criar chave única para o mapa
	.@map_key$ = "visited_" + .@map$;
	
	// Verificar se já visitou este mapa
	if (getd("#" + .@map_key$) == 0) {
		// PRIMEIRA VISITA!
		setd "#" + .@map_key$, 1;
		#total_maps_discovered++;
		
		announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_green;
		announce "  📍 NOVO MAPA DESCOBERTO!", bc_self | bc_green;
		announce "  " + .@map$, bc_self | bc_green;
		announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_green;
		
		// Efeito visual
		specialeffect2 EF_ENHANCE;
		
		sleep2 1000;
		
		// Recompensa por descoberta
		.@reward_exp = 2000 + (BaseLevel * 100);
		getexp .@reward_exp, .@reward_exp / 2;
		
		dispbottom "Recompensa de Exploração:";
		dispbottom "• " + .@reward_exp + " Base EXP";
		dispbottom "• Mapas descobertos: " + #total_maps_discovered;
		
		// Log
		debugmes "[EXPLORATION] " + strcharinfo(0) + " descobriu " + .@map$;
		debugmes "[EXPLORATION] Total descoberto: " + #total_maps_discovered;
	}
	
	// ═══════════════════════════════════════
	// CONTADOR DE VISITAS
	// ═══════════════════════════════════════
	
	.@visit_key$ = "visits_" + .@map$;
	setd "#" + .@visit_key$, getd("#" + .@visit_key$) + 1;
	
	// ═══════════════════════════════════════
	// ACHIEVEMENTS DE EXPLORAÇÃO
	// ═══════════════════════════════════════
	
	if (#total_maps_discovered == 5 && !#achievement_explorer_5) {
		#achievement_explorer_5 = 1;
		
		announce "★ CONQUISTA: Explorador Novato!", bc_self | bc_blue;
		announce "Descobriu 5 mapas!", bc_self | bc_blue;
		
		getexp 10000, 5000;
		getitem 512, 20;  // 20x Red Potion
	}
	
	if (#total_maps_discovered == 20 && !#achievement_explorer_20) {
		#achievement_explorer_20 = 1;
		
		announce "★★ CONQUISTA: Explorador Experiente!", bc_self | bc_blue;
		announce "Descobriu 20 mapas!", bc_self | bc_blue;
		
		getexp 50000, 25000;
		getitem 674, 5;  // 5x Mithril Coin
	}
	
	if (#total_maps_discovered == 50 && !#achievement_explorer_50) {
		#achievement_explorer_50 = 1;
		
		announce "★★★ CONQUISTA: Mestre Explorador!", bc_self | bc_blue;
		announce "Descobriu 50 mapas!", bc_self | bc_blue;
		
		getexp 200000, 100000;
		getitem 674, 20;
	}
	
	// ═══════════════════════════════════════
	// INFORMAÇÕES DO MAPA
	// ═══════════════════════════════════════
	
	sleep2 500;
	
	dispbottom "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	dispbottom "Mapa: ^0000FF" + .@map$ + "^000000";
	dispbottom "Jogadores: ^00FF00" + getmapusers(.@map$) + "^000000";
	
	// Verificar flags especiais
	if (getmapflag(.@map$, mf_pvp)) {
		dispbottom "⚔️ ^FF0000ÁREA PVP ATIVA^000000";
	}
	
	if (getmapflag(.@map$, mf_gvg)) {
		dispbottom "⚔️ ^FF0000ÁREA GVG ATIVA^000000";
	}
	
	if (getmapflag(.@map$, mf_noteleport)) {
		dispbottom "⚠️ Teleporte desabilitado";
	}
	
	dispbottom "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	
	end;
}
```

**Recursos:**
- Sistema de descoberta de mapas
- Recompensas por primeira visita
- Contador de visitas por mapa
- Achievements progressivos
- Informações contextuais

---

### Exemplo 3: Avançado - Restrições e Eventos por Mapa

**Objetivo:** Sistema completo com restrições, auto-buff e eventos.

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA AVANÇADO DE LOAD MAP
//═══════════════════════════════════════════════════════════

-	script	AdvancedMapSystem	-1,{
end;

OnPCLoadMapEvent:
	// ═══════════════════════════════════════
	// AGUARDAR CARREGAMENTO
	// ═══════════════════════════════════════
	
	sleep2 800;
	
	// ═══════════════════════════════════════
	// COLETAR INFORMAÇÕES
	// ═══════════════════════════════════════
	
	.@map$ = strcharinfo(3);
	.@level = BaseLevel;
	.@job = Class;
	getmapxy(.@map$, .@x, .@y, 0);
	
	// ═══════════════════════════════════════
	// RESTRIÇÕES DE LEVEL POR DUNGEON
	// ═══════════════════════════════════════
	
	.@min_level = 0;
	.@warp_back_map$ = "";
	.@warp_back_x = 0;
	.@warp_back_y = 0;
	
	// Dungeons com restrição
	switch (.@map$) {
	// Geffen Dungeon
	case "gef_dun01":
		.@min_level = 20;
		.@warp_back_map$ = "geffen";
		.@warp_back_x = 120;
		.@warp_back_y = 100;
		break;
		
	case "gef_dun02":
		.@min_level = 40;
		.@warp_back_map$ = "geffen";
		.@warp_back_x = 120;
		.@warp_back_y = 100;
		break;
		
	case "gef_dun03":
		.@min_level = 60;
		.@warp_back_map$ = "geffen";
		.@warp_back_x = 120;
		.@warp_back_y = 100;
		break;
		
	// Payon Dungeon
	case "pay_dun00":
		.@min_level = 15;
		.@warp_back_map$ = "payon";
		.@warp_back_x = 152;
		.@warp_back_y = 75;
		break;
		
	case "pay_dun01":
		.@min_level = 30;
		.@warp_back_map$ = "payon";
		.@warp_back_x = 152;
		.@warp_back_y = 75;
		break;
		
	case "pay_dun02":
		.@min_level = 50;
		.@warp_back_map$ = "payon";
		.@warp_back_x = 152;
		.@warp_back_y = 75;
		break;
		
	case "pay_dun03":
		.@min_level = 70;
		.@warp_back_map$ = "payon";
		.@warp_back_x = 152;
		.@warp_back_y = 75;
		break;
	}
	
	// Verificar e aplicar restrição
	if (.@min_level > 0 && .@level < .@min_level) {
		announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_red;
		announce "  ⚠️ ACESSO NEGADO!", bc_self | bc_red;
		announce "  Level mínimo: " + .@min_level, bc_self | bc_red;
		announce "  Seu level: " + .@level, bc_self | bc_red;
		announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_red;
		
		sleep2 2000;
		
		// Teleportar de volta
		warp .@warp_back_map$, .@warp_back_x, .@warp_back_y;
		
		debugmes "[MAP RESTRICT] " + strcharinfo(0) + " negado em " + .@map$ + " (Lv " + .@level + " < " + .@min_level + ")";
		
		end;
	}
	
	// ═══════════════════════════════════════
	// AUTO-BUFF POR TIPO DE ÁREA
	// ═══════════════════════════════════════
	
	// Cidades (zona segura)
	if (.@map$ == "prontera" || .@map$ == "geffen" || 
	    .@map$ == "payon" || .@map$ == "alberta" ||
	    .@map$ == "izlude" || .@map$ == "morocc" ||
	    .@map$ == "comodo" || .@map$ == "umbala") {
		
		if (#auto_city_buff) {
			// Buffs de cidade
			sc_start SC_BLESSING, 120000, 10;
			sc_start SC_INCREASEAGI, 120000, 10;
			
			dispbottom "Auto-Buff de cidade aplicado!";
		}
		
		// Remover buffs de combate
		sc_end SC_CONCENTRATION;
		sc_end SC_OVERTHRUST;
	}
	
	// Dungeons (zona de perigo)
	if (strnpcinfo(3, .@map$, "_dun") >= 0) {  // Se nome contém "_dun"
		if (#auto_dungeon_buff) {
			// Buffs de dungeon
			sc_start SC_CONCENTRATION, 180000, 5;
			
			dispbottom "Auto-Buff de dungeon aplicado!";
		}
	}
	
	// ═══════════════════════════════════════
	// EVENTOS ATIVOS NO MAPA
	// ═══════════════════════════════════════
	
	if ($event_active && $event_map$ == .@map$) {
		announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_yellow;
		announce "  🎉 EVENTO ATIVO!", bc_self | bc_yellow;
		announce "  " + $event_name$, bc_self | bc_yellow;
		announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_yellow;
		
		dispbottom "Use @joinevent para participar!";
	}
	
	// ═══════════════════════════════════════
	// BOSS SPAWNS NO MAPA
	// ═══════════════════════════════════════
	
	if ($boss_active && $boss_map$ == .@map$) {
		announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_red;
		announce "  ☠️ BOSS ATIVO NO MAPA!", bc_self | bc_red;
		announce "  " + $boss_name$, bc_self | bc_red;
		announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_self | bc_red;
		
		// Efeito de alerta
		specialeffect2 EF_SUI_EXPLOSION;
	}
	
	// ═══════════════════════════════════════
	// SISTEMA DE QUESTS POR LOCALIZAÇÃO
	// ═══════════════════════════════════════
	
	// Verificar se chegou ao destino de uma quest
	if (@quest_destination$ == .@map$) {
		announce "🎯 Você chegou ao destino da quest!", bc_self | bc_green;
		
		// Marcar chegada
		@quest_reached_destination = 1;
		
		// Dar recompensa de chegada
		getexp 5000, 2500;
		
		dispbottom "Continue a quest falando com NPCs locais!";
	}
	
	// ═══════════════════════════════════════
	// TRACKING E ESTATÍSTICAS
	// ═══════════════════════════════════════
	
	// Salvar último mapa
	#previous_map$ = #current_map$;
	#current_map$ = .@map$;
	#last_map_change_time = gettimetick(2);
	
	// Incrementar contador do mapa
	.@visit_key$ = "map_visits_" + .@map$;
	setd "#" + .@visit_key$, getd("#" + .@visit_key$) + 1;
	
	// ═══════════════════════════════════════
	// AVISOS ESPECIAIS POR MAPA
	// ═══════════════════════════════════════
	
	switch (.@map$) {
	case "pvp_y_1-1":
	case "pvp_y_1-2":
	case "pvp_y_1-3":
		announce "⚔️ VOCÊ ENTROU EM ÁREA PVP!", bc_self | bc_red;
		announce "Mortes aqui têm penalidade!", bc_self | bc_red;
		break;
		
	case "guild_vs1":
	case "guild_vs2":
	case "guild_vs3":
		announce "⚔️ ARENA GVG!", bc_self | bc_red;
		announce "Guerra entre Guilds!", bc_self | bc_red;
		break;
	}
	
	// ═══════════════════════════════════════
	// PROTEÇÃO ANTI-EXPLOIT
	// ═══════════════════════════════════════
	
	// Detectar troca de mapa muito rápida (possível bot/exploit)
	if (#last_map_change_time > 0) {
		.@time_diff = gettimetick(2) - #last_map_change_time;
		
		if (.@time_diff < 2) {  // Menos de 2 segundos
			@fast_map_changes++;
			
			if (@fast_map_changes >= 10) {
				// Possível exploit
				announce "⚠️ Trocas de mapa muito rápidas detectadas!", bc_self | bc_yellow;
				
				debugmes "[SECURITY] Possível exploit de " + strcharinfo(0) + ": " + @fast_map_changes + " mudanças rápidas";
				
				@fast_map_changes = 0;
			}
		} else {
			// Reset contador
			@fast_map_changes = 0;
		}
	}
	
	// ═══════════════════════════════════════
	// INFORMAÇÕES FINAIS
	// ═══════════════════════════════════════
	
	dispbottom "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	dispbottom "Mapa: ^0000FF" + .@map$ + "^000000";
	dispbottom "Players: ^00FF00" + getmapusers(.@map$) + "^000000";
	
	if (.@min_level > 0) {
		dispbottom "Level Recomendado: ^FFD700" + .@min_level + "+^000000";
	}
	
	.@visits = getd("#" + .@visit_key$);
	if (.@visits > 1) {
		dispbottom "Visitas: " + .@visits + "x";
	}
	
	dispbottom "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	
	// ═══════════════════════════════════════
	// LOG DETALHADO
	// ═══════════════════════════════════════
	
	debugmes "[MAP LOAD] Player: " + strcharinfo(0);
	debugmes "[MAP LOAD] Map: " + .@map$ + " (" + .@x + "," + .@y + ")";
	debugmes "[MAP LOAD] From: " + #previous_map$;
	debugmes "[MAP LOAD] Players in map: " + getmapusers(.@map$);
	
	end;
}

// ═══════════════════════════════════════
// NPC DE ESTATÍSTICAS DE EXPLORAÇÃO
// ═══════════════════════════════════════

prontera,165,150,4	script	Explorer Stats	4_F_SISTER	{
	mes "[Estatísticas de Exploração]";
	mes "Ver seu progresso?";
	next;
	
	mes "[Seu Progresso]";
	mes " ";
	mes "^FFD700Exploração:^000000";
	mes "• Mapas Descobertos: ^00FF00" + #total_maps_discovered + "^000000";
	mes " ";
	
	// Listar alguns mapas visitados
	mes "^FFD700Top Mapas Visitados:^000000";
	
	.@count = 0;
	.@maps$[0] = "prontera";
	.@maps$[1] = "geffen";
	.@maps$[2] = "payon";
	.@maps$[3] = "alberta";
	.@maps$[4] = "morocc";
	
	for (.@i = 0; .@i < 5; .@i++) {
		.@visits = getd("#map_visits_" + .@maps$[.@i]);
		if (.@visits > 0) {
			mes "• " + .@maps$[.@i] + ": " + .@visits + "x";
			.@count++;
		}
	}
	
	if (.@count == 0) {
		mes "^999999Nenhum mapa visitado ainda^000000";
	}
	
	next;
	
	mes "[Achievements]";
	mes " ";
	
	if (#achievement_explorer_5) {
		mes "^00FF00✓^000000 Explorador Novato (5 mapas)";
	} else {
		mes "^999999✗ Explorador Novato (5 mapas)^000000";
	}
	
	if (#achievement_explorer_20) {
		mes "^00FF00✓^000000 Explorador Experiente (20 mapas)";
	} else {
		mes "^999999✗ Explorador Experiente (20 mapas)^000000";
	}
	
	if (#achievement_explorer_50) {
		mes "^00FF00✓^000000 Mestre Explorador (50 mapas)";
	} else {
		mes "^999999✗ Mestre Explorador (50 mapas)^000000";
	}
	
	close;
}
```

---

## 🔍 Análise Linha por Linha (Restrição de Mapa)

```javascript
if (.@min_level > 0 && .@level < .@min_level) {
```
**→** Verifica se há restrição E se player não atinge  
**→** `&&` = operador AND (ambas condições devem ser verdadeiras)

```javascript
	announce "  Level mínimo: " + .@min_level, bc_self | bc_red;
	announce "  Seu level: " + .@level, bc_self | bc_red;
```
**→** Feedback claro: mostra requisito e status atual  
**→** Player sabe exatamente o que precisa

```javascript
	sleep2 2000;
	warp .@warp_back_map$, .@warp_back_x, .@warp_back_y;
```
**→** Delay de 2s para player ler mensagem  
**→** Depois teleporta de volta para cidade

```javascript
	end;
```
**→** **CRÍTICO:** Sai do script imediatamente  
**→** Previne processar resto do código (buff, informações, etc.)

---

## 🎯 Casos de Uso Reais

### Quando Usar OnPCLoadMapEvent?

✅ **Mensagens de Boas-Vindas**
```javascript
// Personalizar cada área
```

✅ **Restrições de Acesso**
```javascript
// Level mínimo, classe específica
```

✅ **Sistema de Exploração**
```javascript
// Recompensar descoberta
```

✅ **Auto-Buff por Localização**
```javascript
// Cidade = buff social
// Dungeon = buff combate
```

✅ **Avisos de Perigo**
```javascript
// PvP, GvG, boss ativo
```

### Quando NÃO Usar?

❌ **Código Muito Pesado**
```javascript
// OnPCLoadMapEvent dispara muito
// Evite loops gigantes
```

❌ **Para Ações Dentro do Mapa**
```javascript
// Use triggers de área
```

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Não Usar sleep2

```javascript
// ✗ PROBLEMA:
OnPCLoadMapEvent:
	dispbottom "Bem-vindo!";
	// Mensagem pode não aparecer (cliente carregando)
```

```javascript
// ✓ CORRETO:
OnPCLoadMapEvent:
	sleep2 800;  // Aguardar carregamento
	dispbottom "Bem-vindo!";
```

---

### Erro 2: Warp Loop Infinito

```javascript
// ✗ PERIGO:
OnPCLoadMapEvent:
	if (BaseLevel < 50) {
		warp "prontera", 150, 150;
		// Se prontera TAMBÉM tem restrição = loop!
	}
```

```javascript
// ✓ SEGURO:
OnPCLoadMapEvent:
	.@map$ = strcharinfo(3);
	
	// Apenas dungeons têm restrição
	if (.@map$ == "pay_dun03" && BaseLevel < 50) {
		warp "payon", 152, 75;  // Cidade segura
	}
```

---

### Erro 3: Esquecer de Salvar Mapa Anterior

```javascript
// ✗ PROBLEMA:
OnPCLoadMapEvent:
	.@map$ = strcharinfo(3);
	// Como saber de onde veio?
```

```javascript
// ✓ MELHOR:
OnPCLoadMapEvent:
	#previous_map$ = #current_map$;  // Salvar anterior
	#current_map$ = strcharinfo(3);  // Atualizar atual
	
	// Agora pode usar #previous_map$!
```

---

## 🎮 Exercícios Práticos

### Desafio 1: Básico - Contador de Mapas Únicos

**Objetivo:** Contar quantos mapas diferentes o player visitou

**Requisitos:**
- Array de mapas visitados
- Verificar se mapa já está no array
- Adicionar se novo
- Mostrar total

---

### Desafio 2: Intermediário - Pedágio de Mapa

**Objetivo:** Cobrar Zeny para entrar em certos mapas

**Requisitos:**
- Lista de mapas premium
- Custo de 10,000 Zeny
- Verificar se player tem Zeny
- Teleportar de volta se não tiver
- Descontar Zeny se tiver

---

### Desafio 3: Avançado - Mapa do Dia

**Objetivo:** Um mapa aleatório por dia dá bônus

**Requisitos:**
- Escolher mapa aleatório diariamente (OnClock0000)
- Ao entrar no mapa do dia: +50% EXP por 1 hora
- Anunciar qual é o mapa do dia
- NPC que mostra mapa do dia
- Recompensa especial se completar quest lá

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **OnPCLoadMapEvent** = dispara ao trocar de mapa  
✅ `strcharinfo(3)` = nome do mapa atual  
✅ `getmapxy()` = coordenadas no mapa  
✅ `getmapusers()` = jogadores no mapa  
✅ `getmapflag()` = verificar flags do mapa  
✅ Sistema de exploração e descoberta  
✅ Restrições de acesso por level  
✅ Auto-buff contextual por localização  
✅ Detectar eventos ativos no mapa  
✅ Tracking de mapas visitados  

### Checklist de Verificação

- [ ] Sei criar OnPCLoadMapEvent básico?
- [ ] Entendo como pegar mapa atual?
- [ ] Posso criar restrições de level?
- [ ] Sei implementar sistema de exploração?
- [ ] Posso aplicar auto-buff por tipo de mapa?
- [ ] Entendo como evitar warp loops?
- [ ] Sei usar getmapflag()?

---

## 🔗 Próximos Passos

**Próxima Aula:** [OnNPCKillEvent - Eventos de Kill de Monstros](aula-06-onnpckill.md)

Na próxima aula você aprenderá:
- OnNPCKillEvent quando matar monstro
- Tracking de kills por tipo
- Sistema de bounty (recompensas)
- Kill streaks e combos
- Integration com hunting quests

**Prepare-se para:** Criar sistemas de caça recompensadores!

---

**[→ Próxima Aula: OnNPCKillEvent](aula-06-onnpckill.md)**

[← Aula Anterior: OnPCDieEvent](aula-04-onpcdie.md) | [Voltar ao Módulo 6](README.md) | [📚 Índice Geral](../README.md)
