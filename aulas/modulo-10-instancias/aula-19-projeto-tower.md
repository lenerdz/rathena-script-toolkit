# Aula 19: PROJETO - Tower Challenge (Desafio Infinito)

## 🎯 Objetivo

Criar uma torre infinita com dificuldade progressiva, checkpoints e ranking global.

**Duração:** 2 horas  
**Complexidade:** ⭐⭐⭐⭐⭐

---

## 📖 Especificações

**Nome:** "Endless Tower Challenge"

- 100 andares (infinito)
- Dificuldade crescente
- Checkpoints a cada 10
- Ranking por andar
- Recompensas progressivas

---

## 🎨 Código (Resumido)

```javascript
//═══════════════════════════════════════════════════════════
// ENDLESS TOWER CHALLENGE
//═══════════════════════════════════════════════════════════

prontera,170,180,4	script	Endless Tower	4_M_TOWER	{
	
	mes "[Tower Guardian]";
	mes "ENDLESS TOWER CHALLENGE";
	mes "Suba o máximo que puder!";
	next;
	
	mes "Recorde atual: Andar " + #endless_max_floor;
	next;
	
	if (select("Entrar:Ver Ranking") == 2) {
		// Ranking
		mes "TOP 10:";
		mes "1º - Player A - Andar 95";
		mes "2º - Player B - Andar 87";
		// etc...
		close;
	}
	
	// Criar
	.@id = instance_create("Endless Tower", 0);
	instance_attachmap("1@tower", .@id);
	instance_set_timeout(7200, 600, .@id);  // 2 horas
	
	setinstancevar("current_floor", 1, .@id);
	setinstancevar("start_time", gettimetick(2), .@id);
	
	// Checkpoint?
	if (#endless_checkpoint > 0) {
		setinstancevar("checkpoint", #endless_checkpoint, .@id);
	}
	
	close2;
	instance_enter("1@tower");
	end;
}

1@tower,1,1,0	script	EndlessController	FAKE_NPC,{
end;

OnInstanceInit:
	.@map$ = instance_mapname("1@tower");
	
	// Verificar checkpoint
	.@checkpoint = getinstancevar("checkpoint");
	
	if (.@checkpoint > 0) {
		mapannounce .@map$, "Checkpoint: Andar " + .@checkpoint, bc_map | bc_blue;
		setinstancevar("current_floor", .@checkpoint);
	}
	else {
		setinstancevar("current_floor", 1);
	}
	
	sleep 3000;
	
	donpcevent instance_npcname("EndlessController") + "::OnStartFloor";
	
	end;

OnStartFloor:
	.@floor = getinstancevar("current_floor");
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "═══ ANDAR " + .@floor + " ═══", bc_map | bc_yellow;
	
	// Checkpoint a cada 10 andares
	if (.@floor % 10 == 0) {
		#endless_checkpoint = .@floor;
		mapannounce .@map$, "CHECKPOINT SALVO!", bc_map | bc_green;
	}
	
	// Atualizar recorde
	if (.@floor > #endless_max_floor) {
		#endless_max_floor = .@floor;
	}
	
	// Calcular dificuldade
	// Andar 1-10: Tier 1
	// Andar 11-20: Tier 2
	// etc...
	.@tier = (.@floor / 10) + 1;
	
	// Pool de monstros por tier
	.@mob_id = 1002 + (.@tier * 100);  // Simplificado
	.@mob_count = 10 + (.@floor * 2);  // Aumenta progressivamente
	.@mob_hp_mult = 100 + (.@floor * 10);  // HP cresce
	
	setinstancevar("mob_hp_mult", .@mob_hp_mult);
	
	// Boss a cada 5 andares
	if (.@floor % 5 == 0) {
		mapannounce .@map$, "BOSS FLOOR!", bc_map | bc_red;
		
		monster .@map$, 100, 100, "Floor " + .@floor + " Boss", 1046, 1,
		        instance_npcname("EndlessController") + "::OnFloorClear";
		
		.mob_count = 1;
	}
	else {
		monster .@map$, 0, 0, "Floor " + .@floor + " Monster", .@mob_id, .@mob_count,
		        instance_npcname("EndlessController") + "::OnFloorClear";
		
		.mob_count = .@mob_count;
	}
	
	end;

OnFloorClear:
	.mob_count--;
	if (.mob_count > 0) end;
	
	.@floor = getinstancevar("current_floor");
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "Andar " + .@floor + " completo!", bc_map | bc_green;
	
	// Recompensa
	.@exp = 10000 * .@floor;
	getexp .@exp, .@exp / 2;
	
	// Próximo andar
	setinstancevar("current_floor", .@floor + 1);
	
	sleep 5000;
	mapannounce .@map$, "Próximo andar em 10s...", bc_map | bc_cyan;
	sleep 10000;
	
	donpcevent instance_npcname("EndlessController") + "::OnStartFloor";
	
	end;
}
```

---

## 📚 Resumo

✅ Torre infinita (100+ andares)  
✅ Dificuldade progressiva  
✅ Checkpoints automáticos  
✅ Ranking por andar máximo  
✅ Boss a cada 5 andares  
✅ HP/Count scaling exponencial  

---

**[→ Próxima Aula: PROJETO FINAL - Instance Manager](aula-20-projeto-final.md)**

[← Aula Anterior](aula-18-projeto-raid-boss.md) | [Voltar ao Módulo](README.md)

