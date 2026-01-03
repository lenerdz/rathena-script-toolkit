# Aula 20: Títulos e Badges

## 🎯 Objetivo

Criar sistema de títulos customizados e badges visuais para jogadores.

**Duração:** 1h 30min | **Nível:** Avançado

---

## 📖 Sistema de Títulos

**Títulos** = Nomes especiais exibidos junto ao nome do jogador.

### Exemplo Visual:

```
[Emperor] PlayerName
[Legendary Hunter] PlayerName
[Guild Master] PlayerName
```

---

## 💡 Implementação

### SQL:

```sql
CREATE TABLE IF NOT EXISTS `player_titles` (
  `char_id` INT NOT NULL,
  `title_id` INT NOT NULL,
  `unlocked_at` INT NOT NULL,
  PRIMARY KEY (`char_id`, `title_id`)
);

CREATE TABLE IF NOT EXISTS `active_title` (
  `char_id` INT PRIMARY KEY,
  `title_id` INT NOT NULL
);
```

---

## 🎨 NPC de Títulos

```javascript
prontera,155,190,4	script	Title Manager	4_F_KAFRA1	{
	
	mes "[Title Manager]";
	mes "Gerencie seus títulos!";
	next;
	
	// Buscar títulos desbloqueados
	.@query$ = "SELECT title_id FROM player_titles WHERE char_id = " + getcharid(0);
	.@rows = query_sql(.@query$, .@titles);
	
	if (.@rows == 0) {
		mes "Você não tem títulos!";
		close;
	}
	
	mes "Escolha um título:";
	// Listar títulos...
	
	close;
}
```

---

## 🏅 Sistema de Badges

**Badges** = Ícones visuais que aparecem no perfil.

### Tipos:

```
- Achievement Badges
- Rank Badges
- Event Badges
- Donation Badges
```

---

## 📚 Resumo

✅ Sistema de títulos  
✅ SQL structure  
✅ Badge system  
✅ Visual customization  

---

**[→ Próxima Aula: Progression Tracking](aula-21-progression.md)**

[← Aula Anterior](aula-19-achievement-system.md)

