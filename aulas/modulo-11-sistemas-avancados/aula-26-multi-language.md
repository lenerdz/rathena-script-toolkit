# Aula 26: Multi-language Support

## 🎯 Objetivo

Implementar suporte a múltiplos idiomas em scripts: PT-BR, EN, ES, etc.

**Duração:** 1h 30min | **Nível:** Avançado

---

## 📖 Por Que Multi-language?

```
SERVIDOR INTERNACIONAL:
Jogadores de vários países
    ↓
Scripts apenas em PT
    ↓
Players estrangeiros não entendem ❌

COM MULTI-LANGUAGE:
Cada jogador escolhe idioma
    ↓
Scripts mostram texto no idioma escolhido
    ↓
Todos entendem! ✅
```

---

## 💡 Estrutura de Idiomas

### SQL:

```sql
CREATE TABLE IF NOT EXISTS `lang_strings` (
  `id` VARCHAR(50) PRIMARY KEY,
  `pt_br` TEXT NOT NULL,
  `en_us` TEXT NOT NULL,
  `es_es` TEXT NOT NULL
);

INSERT INTO lang_strings VALUES
('welcome_msg', 'Bem-vindo!', 'Welcome!', '¡Bienvenido!'),
('menu_inventory', 'Inventário', 'Inventory', 'Inventario'),
('error_noitem', 'Item não encontrado!', 'Item not found!', '¡Artículo no encontrado!');

CREATE TABLE IF NOT EXISTS `player_language` (
  `char_id` INT PRIMARY KEY,
  `language` VARCHAR(10) DEFAULT 'pt_br'
);
```

---

## 🎨 Sistema de Tradução

```javascript
//═══════════════════════════════════════════════════════════
// MULTI-LANGUAGE SYSTEM
//═══════════════════════════════════════════════════════════

function	script	GetText	{
	// getarg(0) = string_id
	
	.@string_id$ = getarg(0);
	
	// Pegar idioma do jogador
	.@query$ = "SELECT language FROM player_language WHERE char_id = " + getcharid(0);
	
	if (query_sql(.@query$, .@lang$) == 0) {
		.@lang$ = "pt_br";  // Padrão
	}
	
	// Buscar tradução
	.@query$ = "SELECT " + .@lang$ + " FROM lang_strings WHERE id = '" + escape_sql(.@string_id$) + "'";
	
	if (query_sql(.@query$, .@text$) == 0) {
		return "[MISSING: " + .@string_id$ + "]";
	}
	
	return .@text$;
}

// ────────────────────────────────────
// NPC MULTILINGUAL
// ────────────────────────────────────

prontera,150,150,4	script	Multi NPC	1_M_01	{
	
	mes "[" + callfunc("GetText", "npc_name") + "]";
	mes callfunc("GetText", "welcome_msg");
	next;
	
	mes callfunc("GetText", "menu_prompt");
	next;
	
	switch (select(
		callfunc("GetText", "menu_inventory") + ":" +
		callfunc("GetText", "menu_quit")
	)) {
		case 1:
			mes callfunc("GetText", "inventory_text");
			break;
		case 2:
			close;
	}
	
	close;
}
```

---

## 🌐 Escolha de Idioma

```javascript
prontera,155,150,4	script	Language Selector	4_F_TELEPORTER	{
	
	mes "[Language]";
	mes "Choose your language:";
	mes "Escolha seu idioma:";
	mes "Elige tu idioma:";
	next;
	
	switch (select("Português (BR):English (US):Español (ES)")) {
		case 1: .@lang$ = "pt_br"; break;
		case 2: .@lang$ = "en_us"; break;
		case 3: .@lang$ = "es_es"; break;
	}
	
	// Salvar preferência
	.@query$ = "REPLACE INTO player_language (char_id, language) " +
	            "VALUES (" + getcharid(0) + ", '" + .@lang$ + "')";
	query_sql(.@query$);
	
	mes "[Language]";
	mes callfunc("GetText", "language_changed");
	close;
}
```

---

## 📚 Resumo

✅ Multi-language support  
✅ SQL string database  
✅ Translation function  
✅ Language selector  
✅ Dynamic text loading  

---

**Parabéns! Bloco Advanced Features completo!** 🎉

---

**[→ Próxima Aula: PROJETO - Guild System](aula-27-projeto-guild.md)**

[← Aula Anterior](aula-25-security.md)

