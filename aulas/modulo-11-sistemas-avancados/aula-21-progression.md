# Aula 21: Progression Tracking

## 🎯 Objetivo

Implementar sistema de tracking de progressão do jogador: quests, kills, milestones.

**Duração:** 1h 30min | **Nível:** Avançado

---

## 📖 Progression System

**Tracking** = Acompanhar o progresso do jogador em diferentes áreas.

### Métricas:

```
- Quests completadas
- Monstros mortos
- MVPs derrotados
- Mapas explorados
- Items coletados
- Zeny ganho/gasto
- Tempo jogado
```

---

## 💡 SQL Structure

```sql
CREATE TABLE IF NOT EXISTS `player_progression` (
  `char_id` INT PRIMARY KEY,
  `quests_completed` INT DEFAULT 0,
  `monsters_killed` INT DEFAULT 0,
  `mvps_killed` INT DEFAULT 0,
  `maps_explored` INT DEFAULT 0,
  `total_zeny_earned` BIGINT DEFAULT 0,
  `total_playtime` INT DEFAULT 0,
  `last_update` INT NOT NULL
);
```

---

## 🎨 Tracking Events

```javascript
-	script	ProgressionTracker	-1,{
end;

OnPCLoginEvent:
	// Iniciar tracking de sessão
	@session_start = gettimetick(2);
	end;

OnPCLogoutEvent:
	// Salvar tempo jogado
	.@playtime = gettimetick(2) - @session_start;
	
	.@query$ = "UPDATE player_progression SET total_playtime = total_playtime + " + .@playtime + " WHERE char_id = " + getcharid(0);
	query_sql(.@query$);
	end;

OnNPCKillEvent:
	// Registrar kill
	.@query$ = "UPDATE player_progression SET monsters_killed = monsters_killed + 1 WHERE char_id = " + getcharid(0);
	query_sql(.@query$);
	end;
}
```

---

## 📊 Dashboard de Progressão

```javascript
prontera,165,190,4	script	Progression	4_BOARD1	{
	
	mes "[Progression]";
	mes "Seu progresso no servidor!";
	next;
	
	// Buscar dados
	.@query$ = "SELECT * FROM player_progression WHERE char_id = " + getcharid(0);
	
	if (query_sql(.@query$, .@quests, .@kills, .@mvps, .@maps, .@zeny, .@time) > 0) {
		mes "Quests: " + .@quests;
		mes "Kills: " + .@kills;
		mes "MVPs: " + .@mvps;
		mes "Mapas: " + .@maps;
		mes "Zeny ganho: " + .@zeny;
		mes "Tempo: " + (.@time / 3600) + "h";
	}
	
	close;
}
```

---

## 📚 Resumo

✅ Progression tracking  
✅ Event hooks  
✅ SQL storage  
✅ Dashboard  

---

**[→ Próxima Aula: Achievement Rewards](aula-22-achievement-rewards.md)**

[← Aula Anterior](aula-20-titulos-badges.md)

