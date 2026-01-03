# Aula 23: Custom Commands e @commands

## 🎯 Objetivo

Criar comandos customizados (@commands) para jogadores e GMs com diferentes níveis de acesso.

**Duração:** 2h | **Nível:** Expert

---

## 📖 Sistema de @commands

**@commands** = Comandos especiais acessados com `@` no chat.

### Exemplos Oficiais:

```
@warp mapname x y
@item item_id amount
@level amount
@heal
@die
```

---

## 💡 Criar Custom @commands

### Via bindatcmd:

```javascript
-	script	CustomCommands	-1,{
end;

OnInit:
	// Bind comando @buffs
	bindatcmd "buffs", "CustomCommands::OnBuffs", 0, 99;
	// Parâmetros: comando, label, min_gm_level, max_gm_level
	end;

OnBuffs:
	// Aplicar buffs ao jogador
	sc_start SC_INCREASEAGI, 300000, 10;
	sc_start SC_BLESSING, 300000, 10;
	sc_start SC_IMPOSITIO, 300000, 5;
	
	dispbottom "Buffs aplicados!";
	end;
}
```

### Uso:

```
Jogador digita no chat:
@buffs

Sistema executa OnBuffs
```

---

## 🎨 Custom Commands Úteis

### 1. @autobuff

```javascript
OnInit:
	bindatcmd "autobuff", "CustomCommands::OnAutoBuff";
	end;

OnAutoBuff:
	if (@autobuff_enabled) {
		@autobuff_enabled = 0;
		dispbottom "Auto-buff desativado!";
	}
	else {
		@autobuff_enabled = 1;
		dispbottom "Auto-buff ativado!";
		donpcevent "CustomCommands::OnApplyBuffs";
	}
	end;

OnApplyBuffs:
	if (!@autobuff_enabled) end;
	
	sc_start SC_INCREASEAGI, 60000, 10;
	sc_start SC_BLESSING, 60000, 10;
	
	sleep 50000;
	donpcevent "CustomCommands::OnApplyBuffs";
	end;
}
```

### 2. @whereis (Localizar NPC)

```javascript
OnInit:
	bindatcmd "whereis", "CustomCommands::OnWhereIs";
	end;

OnWhereIs:
	// getarg(0) = parâmetros do comando
	.@npc_name$ = getarg(0);
	
	if (.@npc_name$ == "") {
		dispbottom "Uso: @whereis <npc_name>";
		end;
	}
	
	// Buscar NPC (implementação simplificada)
	// Aqui você teria um database de NPCs e localizações
	
	dispbottom "NPC encontrado em: prontera 150,150";
	end;
}
```

### 3. @myinfo (Stats do Jogador)

```javascript
OnInit:
	bindatcmd "myinfo", "CustomCommands::OnMyInfo";
	end;

OnMyInfo:
	dispbottom "════════════════════";
	dispbottom "Nome: " + strcharinfo(0);
	dispbottom "Level: " + BaseLevel + "/" + JobLevel;
	dispbottom "Classe: " + jobname(Class);
	dispbottom "Zeny: " + Zeny;
	dispbottom "Guild: " + getguildname(getcharid(2));
	dispbottom "════════════════════";
	end;
}
```

---

## 🔐 Níveis de GM

```javascript
// Comando apenas para GMs nivel 80+
bind atcmd "giveitem", "GMCommands::OnGiveItem", 80, 99;

OnGiveItem:
	// Apenas GMs podem executar
	.@params$ = getarg(0);
	
	// Parsear parâmetros
	// @giveitem <player> <item_id> <amount>
	
	mes "Item dado!";
	end;
```

---

## 📚 Resumo

✅ bindatcmd para criar comandos  
✅ Custom @commands  
✅ Níveis de acesso GM  
✅ Parsing de parâmetros  

---

**[→ Próxima Aula: Script Optimization](aula-24-optimization.md)**

[← Aula Anterior](aula-22-achievement-rewards.md)

