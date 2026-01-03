# Aula 17: PROJETO - Warp Network (Rede de Portais)

## 🎯 Objetivo da Aula

Criar rede interconectada de portais com hub central, rotas e sistema de controle.

**Duração estimada:** 1 hora e 30 minutos  
**Nível:** Projeto Final

---

## 📖 Conceito: Warp Network

Uma rede de portais onde todos os locais estão conectados através de um HUB central.

```
        Geffen
           ↑
           |
Prontera ← HUB → Payon
           |
           ↓
        Alberta
```

---

## 💡 Sistema Completo

```javascript
//═══════════════════════════════════════════════════════════
// WARP NETWORK - REDE DE PORTAIS
//═══════════════════════════════════════════════════════════

-	script	WarpNetwork_Core	-1,{
end;

OnInit:
	// Configurar nodes da rede
	setarray .node_names$[0],
		"Hub Central",
		"Prontera Gate",
		"Geffen Gate",
		"Payon Gate",
		"Alberta Gate";
	
	setarray .node_maps$[0], "hub_01", "prontera", "geffen", "payon", "alberta";
	setarray .node_x[0], 50, 150, 120, 152, 117;
	setarray .node_y[0], 50, 150, 100, 75, 56;
	
	.node_count = getarraysize(.node_names$);
	
	// Estatísticas
	$wn_total_warps = 0;
	
	debugmes "[WARP NETWORK] Inicializado - " + .node_count + " nodes";
	end;
}

// Hub Central
hub_01,50,50,4	script	Network Controller	4_M_SAGE_C	{
	
	mes "[Network Controller]";
	mes "Bem-vindo ao ^0000FFWarp Network^000000!";
	mes "Sistema de portais interconectados.";
	next;
	
	mes "[Network Controller]";
	mes "Conectado a " + getvariableofnpc(.node_count, "WarpNetwork_Core") + " pontos!";
	mes " ";
	mes "Para onde deseja ir?";
	next;
	
	// Menu de destinos
	.@menu$ = "";
	for (.@i = 1; .@i < getvariableofnpc(.node_count, "WarpNetwork_Core"); .@i++) {
		.@name$ = getvariableofnpc(.node_names$[.@i], "WarpNetwork_Core");
		.@menu$ += .@name$ + ":";
	}
	.@menu$ += "Ver Mapa de Rede:Sair";
	
	.@choice = select(.@menu$);
	
	if (.@choice == getvariableofnpc(.node_count, "WarpNetwork_Core")) {
		// Ver mapa
		callsub(L_ShowMap);
		close;
	}
	
	if (.@choice == getvariableofnpc(.node_count, "WarpNetwork_Core") + 1) {
		mes "Até mais!";
		close;
	}
	
	// Teleportar
	.@map$ = getvariableofnpc(.node_maps$[.@choice], "WarpNetwork_Core");
	.@x = getvariableofnpc(.node_x[.@choice], "WarpNetwork_Core");
	.@y = getvariableofnpc(.node_y[.@choice], "WarpNetwork_Core");
	
	mes "[Network Controller]";
	mes "Ativando portal...";
	close2;
	
	$wn_total_warps++;
	warp .@map$, .@x, .@y;
	end;

L_ShowMap:
	mes "[Mapa da Rede]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "      Geffen";
	mes "         ↑";
	mes "         |";
	mes "Prontera ← HUB → Payon";
	mes "         |";
	mes "         ↓";
	mes "      Alberta";
	mes " ";
	mes "Todos conectados ao Hub Central!";
	return;
}

// Portais de entrada (em cada cidade)
prontera,150,150,0	warp	to_hub_prt	2,2,hub_01,50,50
geffen,120,100,0	warp	to_hub_gef	2,2,hub_01,50,50
payon,152,75,0	warp	to_hub_pay	2,2,hub_01,50,50
alberta,117,56,0	warp	to_hub_alb	2,2,hub_01,50,50
```

---

## 📚 Resumo

✅ Hub central conectando todos os pontos  
✅ Portais automáticos  
✅ Interface de controle  
✅ Mapa visual da rede  
✅ Estatísticas de uso  

---

## 🔜 Última Aula

**PROJETO FINAL: Sistema Completo de Navegação** integrando TUDO!

---

**[→ AULA FINAL: Sistema Completo](aula-18-projeto-final.md)**

[← Aula Anterior](aula-16-projeto-taxi.md) | [Voltar ao Módulo](README.md)

