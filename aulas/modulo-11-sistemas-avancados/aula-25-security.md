# Aula 25: Security Best Practices

## 🎯 Objetivo

Implementar práticas de segurança em scripts: validação de input, prevenção de exploits e proteção de dados.

**Duração:** 1h 30min | **Nível:** Expert

---

## 📖 Principais Ameaças

```
1. SQL INJECTION
2. ITEM DUPLICATION
3. ZENY EXPLOITS
4. GM ABUSE
5. CLIENT HACKS
```

---

## 💡 SQL Injection Prevention

### RUIM (Vulnerável):

```javascript
input .@name$;
.@query$ = "SELECT * FROM char WHERE name = '" + .@name$ + "'";
query_sql(.@query$);
```

**Ataque:**
```
Jogador digita: '; DROP TABLE char; --
Query executada: SELECT * FROM char WHERE name = ''; DROP TABLE char; --'
```

### BOM (Seguro):

```javascript
input .@name$;
.@safe_name$ = escape_sql(.@name$);
.@query$ = "SELECT * FROM char WHERE name = '" + .@safe_name$ + "'";
query_sql(.@query$);
```

**Sempre use `escape_sql()`!**

---

## 🔐 Input Validation

```javascript
// Validar quantidade
input .@amount;

if (.@amount < 1 || .@amount > 1000) {
	mes "Quantidade inválida!";
	close;
}

// Validar nome
input .@name$;

if (getstrlen(.@name$) < 3 || getstrlen(.@name$) > 24) {
	mes "Nome inválido!";
	close;
}

// Sanitize caracteres especiais
if (compare(.@name$, "[^a-zA-Z0-9 ]")) {
	mes "Apenas letras e números!";
	close;
}
```

---

## 🛡️ Prevenção de Item Duplication

```javascript
// RUIM: Não verifica se já tem
getitem 1545, 1;  // Ice Pick

// BOM: Verifica condições
if (#Quest_IcePick) {
	mes "Você já recebeu este item!";
	close;
}

getitem 1545, 1;
#Quest_IcePick = 1;  // Flag permanente
```

---

## 💰 Zeny Exploit Prevention

```javascript
// RUIM: Aceita qualquer valor
input .@amount;
Zeny += .@amount;

// BOM: Valida e limita
input .@amount;

if (.@amount < 0) {
	mes "Valor inválido!";
	close;
}

if (.@amount > 1000000) {
	mes "Máximo: 1,000,000!";
	close;
}

Zeny += .@amount;
```

---

## 🔒 GM Logging

```javascript
// Logar todas as ações de GM
function	script	LogGMAction	{
	.@gm_id = getcharid(0);
	.@action$ = getarg(0);
	.@details$ = getarg(1, "");
	
	.@query$ = "INSERT INTO gm_log " +
	            "(gm_id, action, details, timestamp) " +
	            "VALUES (" + .@gm_id + ", '" +
	            escape_sql(.@action$) + "', '" +
	            escape_sql(.@details$) + "', " +
	            gettimetick(2) + ")";
	
	query_sql(.@query$);
	
	return 1;
}
```

---

## 📚 Resumo

✅ SQL Injection prevention  
✅ Input validation  
✅ Item duplication protection  
✅ Zeny exploit prevention  
✅ GM action logging  
✅ Security best practices  

---

**[→ Próxima Aula: Multi-language Support](aula-26-multi-language.md)**

[← Aula Anterior](aula-24-optimization.md)

