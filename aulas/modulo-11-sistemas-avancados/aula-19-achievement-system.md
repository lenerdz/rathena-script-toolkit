# Aula 19: Achievement System

## 🎯 Objetivo

Implementar sistema completo de conquistas (achievements) com tracking, rewards e títulos.

**Duração:** 2h | **Nível:** Avançado

---

## 📖 Sistema de Achievements

**Achievements** = Conquistas que jogadores desbloqueiam ao completar objetivos.

### Tipos:

```
1. EXPLORATION (Mapas visitados)
2. COMBAT (Kills, MVPs)
3. SOCIAL (Friends, Guild)
4. COLLECTION (Items coletados)
5. PROGRESSION (Levels, Jobs)
```

---

## 💡 Comandos de Achievement

```javascript
// Adicionar achievement
achievementadd achievement_id;

// Remover
achievementremove achievement_id;

// Verificar se tem
achievementexists(achievement_id)

// Completar
achievementcomplete achievement_id;

// Atualizar progresso
achievementupdate achievement_id, objective_id, progress;
```

---

## 🎨 Achievement Database

Arquivo: `db/achievement_db.txt`

```
// ID, GroupID, Name, Rewards, Score

1,1,"First Kill",501:10,10
2,1,"Hunter",0,20
3,2,"Explorer",0,30
```

---

## 🔧 NPC de Achievements

```javascript
//═══════════════════════════════════════════════════════════
// ACHIEVEMENT MANAGER
//═══════════════════════════════════════════════════════════

prontera,150,190,4	script	Achievements	4_BOARD3	{
	
	mes "[Achievements]";
	mes "Sistema de Conquistas!";
	next;
	
	mes "Categorias:";
	next;
	
	switch (select("Combat:Exploration:Collection:Social:Ver Todas:Recompensas")) {
		case 1: callsub L_ShowCategory, "Combat";
		case 2: callsub L_ShowCategory, "Exploration";
		case 3: callsub L_ShowCategory, "Collection";
		case 4: callsub L_ShowCategory, "Social";
		case 5: callsub L_ShowAll;
		case 6: callsub L_Rewards;
	}
	close;

L_ShowCategory:
	// Mostrar achievements de categoria
	mes "[" + getarg(0) + " Achievements]";
	mes " ";
	mes "Lista de conquistas...";
	return;

L_ShowAll:
	// Mostrar todas
	return;

L_Rewards:
	// Sistema de recompensas por achievements
	mes "[Rewards]";
	mes "Troque pontos por itens!";
	return;
}
```

---

## 🏆 Sistema de Pontos

```sql
CREATE TABLE IF NOT EXISTS `achievement_points` (
  `char_id` INT PRIMARY KEY,
  `points` INT DEFAULT 0,
  `achievements_completed` INT DEFAULT 0
);
```

---

## 📚 Resumo

✅ Achievement system  
✅ Comandos de achievement  
✅ Categorias  
✅ Rewards  

---

**[→ Próxima Aula: Títulos e Badges](aula-20-titulos-badges.md)**

[← Aula Anterior](aula-18-evolution.md)

