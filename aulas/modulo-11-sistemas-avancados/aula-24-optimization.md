# Aula 24: Script Optimization

## 🎯 Objetivo

Otimizar scripts para máxima performance: best practices, profiling e técnicas avançadas.

**Duração:** 2h | **Nível:** Expert

---

## 📖 Por Que Otimizar?

```
SCRIPT LENTO:
10,000 jogadores online
    ↓
Cada um executa script pesado
    ↓
Servidor trava ❌

SCRIPT OTIMIZADO:
10,000 jogadores
    ↓
Scripts eficientes
    ↓
Servidor smooth ✅
```

---

## 💡 Técnicas de Otimização

### 1. Cache de Dados

```javascript
// RUIM: Query a cada vez
prontera,150,150,4	script	Test	1_M_01	{
	.@query$ = "SELECT COUNT(*) FROM char";
	query_sql(.@query$, .@count);
	mes "Total: " + .@count;
	close;
}

// BOM: Cache com refresh periódico
-	script	CachedData	-1,{
end;

OnInit:
	callsub OnRefresh;
	initnpctimer;
	end;

OnTimer300000:  // Refresh a cada 5 min
	callsub OnRefresh;
	end;

OnRefresh:
	.@query$ = "SELECT COUNT(*) FROM char";
	query_sql(.@query$, $cached_player_count);
	return;
}

prontera,150,150,4	script	Test2	1_M_01	{
	mes "Total: " + $cached_player_count;
	close;
}
```

### 2. Evitar Loops Desnecessários

```javascript
// RUIM
for (.@i = 0; .@i < 1000; .@i++) {
	if (countitem(501) >= 10) {
		mes "Você tem potions!";
	}
}

// BOM
if (countitem(501) >= 10) {
	mes "Você tem potions!";
}
```

### 3. Arrays vs Múltiplas Variáveis

```javascript
// RUIM
.@player1$ = "John";
.@player2$ = "Mary";
.@player3$ = "Bob";
// ...

// BOM
setarray .@players$[0], "John", "Mary", "Bob";
```

---

## ⚡ Performance Tips

### 1. Use Variáveis Locais

```javascript
// Variáveis locais (.@) são MAIS RÁPIDAS
// que globais ($)

.@count = 0;  // RÁPIDO
$count = 0;   // LENTO
```

### 2. Minimize SQL Queries

```javascript
// RUIM: 3 queries
query_sql("SELECT name FROM char WHERE char_id = 1", .@n1$);
query_sql("SELECT name FROM char WHERE char_id = 2", .@n2$);
query_sql("SELECT name FROM char WHERE char_id = 3", .@n3$);

// BOM: 1 query
query_sql("SELECT name FROM char WHERE char_id IN (1,2,3)", .@names$);
```

### 3. Debounce Events

```javascript
// RUIM: Executar a cada movimento
OnPCMoveEvent:
	// Código pesado
	end;

// BOM: Executar apenas de X em X tempo
OnPCMoveEvent:
	if (gettimetick(2) - @last_move < 5) end;
	@last_move = gettimetick(2);
	
	// Código pesado
	end;
```

---

## 📊 Profiling

### Medir Tempo de Execução:

```javascript
.@start = gettimetick(2);

// Código a testar
for (.@i = 0; .@i < 10000; .@i++) {
	.@dummy = .@i * 2;
}

.@end = gettimetick(2);
.@elapsed = .@end - .@start;

debugmes "Tempo: " + .@elapsed + "ms";
```

---

## 📚 Resumo

✅ Cache de dados  
✅ Evitar loops desnecessários  
✅ Variáveis locais  
✅ Minimize SQL  
✅ Debounce  
✅ Profiling  

---

**[→ Próxima Aula: Security Practices](aula-25-security.md)**

[← Aula Anterior](aula-23-custom-commands.md)

