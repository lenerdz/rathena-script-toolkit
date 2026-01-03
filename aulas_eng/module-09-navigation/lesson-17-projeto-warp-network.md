# Lesson 17: PROJECT - Warp Network (Portal Network)

## 🎯 Lesson Objective

Create interconnected portal network with central hub, routes and control system.

**Estimated duration:** 1 hour and 30 minutes  
**Level:** Final Project

---

## 📖 Concept: Warp Network

A portal network where all locations are connected through a central HUB.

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

## 💡 Complete System

```javascript
//═══════════════════════════════════════════════════════════
// WARP NETWORK - PORTAL NETWORK
//═══════════════════════════════════════════════════════════

-	script	WarpNetwork_Core	-1,{
end;

OnInit:
	// Configure network nodes
	setarray .node_names$[0],
		"Central Hub",
		"Prontera Gate",
		"Geffen Gate",
		"Payon Gate",
		"Alberta Gate";
	
	setarray .node_maps$[0], "hub_01", "prontera", "geffen", "payon", "alberta";
	setarray .node_x[0], 50, 150, 120, 152, 117;
	setarray .node_y[0], 50, 150, 100, 75, 56;
	
	.node_count = getarraysize(.node_names$);
	
	// Statistics
	$wn_total_warps = 0;
	
	debugmes "[WARP NETWORK] Initialized - " + .node_count + " nodes";
	end;
}

// Central Hub
hub_01,50,50,4	script	Network Controller	4_M_SAGE_C	{
	
	mes "[Network Controller]";
	mes "Welcome to ^0000FFWarp Network^000000!";
	mes "Interconnected portal system.";
	next;
	
	mes "[Network Controller]";
	mes "Connected to " + getvariableofnpc(.node_count, "WarpNetwork_Core") + " points!";
	mes " ";
	mes "Where do you want to go?";
	next;
	
	// Destination menu
	.@menu$ = "";
	for (.@i = 1; .@i < getvariableofnpc(.node_count, "WarpNetwork_Core"); .@i++) {
		.@name$ = getvariableofnpc(.node_names$[.@i], "WarpNetwork_Core");
		.@menu$ += .@name$ + ":";
	}
	.@menu$ += "View Network Map:Exit";
	
	.@choice = select(.@menu$);
	
	if (.@choice == getvariableofnpc(.node_count, "WarpNetwork_Core")) {
		// View map
		callsub(L_ShowMap);
		close;
	}
	
	if (.@choice == getvariableofnpc(.node_count, "WarpNetwork_Core") + 1) {
		mes "Goodbye!";
		close;
	}
	
	// Teleport
	.@map$ = getvariableofnpc(.node_maps$[.@choice], "WarpNetwork_Core");
	.@x = getvariableofnpc(.node_x[.@choice], "WarpNetwork_Core");
	.@y = getvariableofnpc(.node_y[.@choice], "WarpNetwork_Core");
	
	mes "[Network Controller]";
	mes "Activating portal...";
	close2;
	
	$wn_total_warps++;
	warp .@map$, .@x, .@y;
	end;

L_ShowMap:
	mes "[Network Map]";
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
	mes "All connected to Central Hub!";
	return;
}

// Entry portals (in each city)
prontera,150,150,0	warp	to_hub_prt	2,2,hub_01,50,50
geffen,120,100,0	warp	to_hub_gef	2,2,hub_01,50,50
payon,152,75,0	warp	to_hub_pay	2,2,hub_01,50,50
alberta,117,56,0	warp	to_hub_alb	2,2,hub_01,50,50
```

---

## 📚 Summary

✅ Central hub connecting all points  
✅ Automatic portals  
✅ Control interface  
✅ Visual network map  
✅ Usage statistics  

---

## 🔜 Last Lesson

**FINAL PROJECT: Complete Navigation System** integrating EVERYTHING!

---

**[→ FINAL LESSON: Complete System](lesson-18-projeto-final.md)**

[← Previous Lesson](lesson-16-projeto-taxi.md) | [Back to Module](README.md)
