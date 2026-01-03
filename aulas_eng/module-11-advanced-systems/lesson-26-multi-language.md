# Lesson 26: Multi-language Support

## 🎯 Objective
Implement multi-language support in scripts: PT-BR, EN, ES, etc.

**Duration:** 1.5 hours | **Level:** Advanced

---

## 📖 Why Multi-language?

**Without:** Scripts only in PT → Foreign players don't understand ❌

**With:** Each player chooses language → Scripts show text in chosen language → Everyone understands! ✅

---

## 💡 Language Structure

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

## 🎨 Translation System

```javascript
function	script	GetText	{
	.@string_id$ = getarg(0);
	
	// Get player language
	.@query$ = "SELECT language FROM player_language WHERE char_id = " + getcharid(0);
	if (query_sql(.@query$, .@lang$) == 0) .@lang$ = "pt_br";  // Default
	
	// Fetch translation
	.@query$ = "SELECT " + .@lang$ + " FROM lang_strings WHERE id = '" + escape_sql(.@string_id$) + "'";
	if (query_sql(.@query$, .@text$) == 0) return "[MISSING: " + .@string_id$ + "]";
	
	return .@text$;
}

// Multilingual NPC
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
			mes callfunc("GetText", "inventory_empty");
			close;
		case 2:
			close;
	}
}
```

---

## 🌐 Language Selector

```javascript
prontera,155,150,4	script	Language Selector	4_F_TELEPORTER	{
	mes "[Language]";
	mes "Choose your language:";
	next;
	
	switch (select("Português (BR):English (US):Español (ES)")) {
		case 1: .@lang$ = "pt_br"; .@name$ = "Português"; break;
		case 2: .@lang$ = "en_us"; .@name$ = "English"; break;
		case 3: .@lang$ = "es_es"; .@name$ = "Español"; break;
	}
	
	// Save choice
	.@query$ = "REPLACE INTO player_language (char_id, language) VALUES (" + getcharid(0) + ", '" + .@lang$ + "')";
	query_sql(.@query$);
	
	mes "[Language]";
	mes "Language set to: ^00FF00" + .@name$ + "^000000";
	close;
}
```

---

## 🎁 Cached Translation (Optimized)

```javascript
// Cache frequently used strings
-	script	LangCache	-1,{
end;

OnInit:
	// Load common strings into arrays
	setarray $lang_pt$[0], "Bem-vindo!", "Obrigado!", "Adeus!";
	setarray $lang_en$[0], "Welcome!", "Thank you!", "Goodbye!";
	setarray $lang_es$[0], "¡Bienvenido!", "¡Gracias!", "¡Adiós!";
	end;
}

function	script	GetCachedText	{
	.@index = getarg(0);
	
	if (@player_lang$ == "en_us") return $lang_en$[.@index];
	if (@player_lang$ == "es_es") return $lang_es$[.@index];
	return $lang_pt$[.@index];
}
```

---

## 📚 Summary
✅ Multi-language support ✅ SQL structure for translations ✅ GetText function ✅ Language selector NPC ✅ Cached translations ✅ Dynamic menus ✅ Per-player language preference

**Congratulations! You completed the Advanced Features block!** 🎉

**[→ Next: Final Project - Guild System](lesson-27-projeto-guild.md)**
[← Previous](lesson-25-security.md) | [Module](README.md)
