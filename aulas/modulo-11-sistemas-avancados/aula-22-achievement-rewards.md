# Aula 22: Achievement Rewards e Shop

## 🎯 Objetivo

Criar sistema de recompensas por achievements e loja exclusiva de achievement points.

**Duração:** 1h 30min | **Nível:** Avançado

---

## 📖 Reward System

**Achievement Points** = Moeda virtual ganha ao completar achievements.

### Como Funciona:

```
Completar Achievement
    ↓
Ganhar Points
    ↓
Gastar Points na Shop
    ↓
Comprar Items Exclusivos
```

---

## 💡 SQL

```sql
CREATE TABLE IF NOT EXISTS `achievement_shop` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `item_id` INT NOT NULL,
  `points_cost` INT NOT NULL,
  `stock` INT DEFAULT -1
);

INSERT INTO achievement_shop VALUES
(1, 7227, 100, -1),
(2, 674, 500, 10),
(3, 1545, 2000, 5);
```

---

## 🎨 Achievement Shop NPC

```javascript
prontera,170,190,4	script	Achievement Shop	4_F_KAFRA2	{
	
	mes "[Achievement Shop]";
	mes "Troque seus Achievement Points!";
	next;
	
	// Pegar points do jogador
	.@query$ = "SELECT points FROM achievement_points WHERE char_id = " + getcharid(0);
	
	if (query_sql(.@query$, .@points) == 0) {
		.@points = 0;
	}
	
	mes "Seus Points: ^FFD700" + .@points + "^000000";
	next;
	
	// Listar items
	mes "Itens disponíveis:";
	mes "1. TCG Card - 100 pts";
	mes "2. Enriched Elunium - 500 pts";
	mes "3. Ice Pick - 2000 pts";
	next;
	
	.@choice = select("TCG Card:Enriched:Ice Pick:Sair");
	
	if (.@choice == 4) close;
	
	// Definir item e custo
	switch (.@choice) {
		case 1: .@item = 7227; .@cost = 100; break;
		case 2: .@item = 674; .@cost = 500; break;
		case 3: .@item = 1545; .@cost = 2000; break;
	}
	
	// Verificar points
	if (.@points < .@cost) {
		mes "Points insuficientes!";
		close;
	}
	
	// Comprar
	.@update$ = "UPDATE achievement_points SET points = points - " + .@cost + " WHERE char_id = " + getcharid(0);
	query_sql(.@update$);
	
	getitem .@item, 1;
	
	mes "^00FF00Compra realizada!^000000";
	close;
}
```

---

## 🏆 Dar Points ao Completar

```javascript
-	script	AchievementRewards	-1,{
end;

// Quando completa achievement
OnAchievementComplete:
	// getarg(0) = achievement_id
	.@ach_id = getarg(0);
	
	// Definir points por achievement
	switch (.@ach_id) {
		case 1: .@points = 10; break;
		case 2: .@points = 25; break;
		default: .@points = 5;
	}
	
	// Adicionar points
	.@query$ = "UPDATE achievement_points SET points = points + " + .@points + " WHERE char_id = " + getcharid(0);
	query_sql(.@query$);
	
	announce "Achievement Reward: +" + .@points + " points!", bc_self | bc_blue;
	
	end;
}
```

---

## 📚 Resumo

✅ Achievement points system  
✅ Exclusive shop  
✅ Reward distribution  
✅ Point tracking  

---

**Parabéns! Bloco de Achievements completo!** 🎉

---

**[→ Próxima Aula: Custom Commands](aula-23-custom-commands.md)**

[← Aula Anterior](aula-21-progression.md)

