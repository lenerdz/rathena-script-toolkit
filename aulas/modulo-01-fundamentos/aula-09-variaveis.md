# Aula 09: Variáveis - Tipos e Escopos

## 🎯 Objetivo

Entender profundamente o sistema de variáveis do rAthena: tipos, escopos, persistência e boas práticas.

**Duração:** 2h | **Nível:** Iniciante/Intermediário

---

## 📖 Por Que Variáveis Importam?

Variáveis são como **caixas** que guardam informações.

### Analogia do Mundo Real

```
COZINHA:                    SCRIPT:
├─ Gaveta temporária        ├─ .@variavel (local)
├─ Geladeira (sessão)       ├─ @variavel (temporária)
├─ Armário permanente       ├─ #variavel (permanente)
└─ Despensa compartilhada   └─ $variavel (global)
```

---

## 💡 Tipos de Variáveis

### 1. Variável Local (.@)

```javascript
.@count = 0;
.@name$ = "Teste";
```

**Características:**

```
✓ Existe APENAS neste NPC
✓ Desaparece ao fechar diálogo
✓ Rápida
✓ Não persiste

USO: Cálculos temporários, loops
```

**Exemplo:**

```javascript
prontera,150,150,4	script	Contador	1_M_01	{
	.@count = 0;
	
	for (.@i = 1; .@i <= 10; .@i++) {
		.@count += .@i;
	}
	
	mes "Soma 1 a 10: " + .@count;
	close;
}
```

### 2. Variável Temporária (@)

```javascript
@gold_collected = 100;
@quest_step = 1;
```

**Características:**

```
✓ Existe durante SESSÃO
✓ Persiste entre NPCs
✓ Desaparece ao deslogar
✓ Por personagem

USO: Quests temporárias, eventos
```

**Exemplo:**

```javascript
// NPC 1
prontera,150,150,4	script	QuestStart	1_M_01	{
	@quest_started = 1;
	mes "Quest iniciada!";
	close;
}

// NPC 2 (diferente)
geffen,120,100,4	script	QuestCheck	1_M_01	{
	if (@quest_started) {
		mes "Você já iniciou!";
	} else {
		mes "Vá ao NPC anterior!";
	}
	close;
}
```

### 3. Variável Permanente (#)

```javascript
#tutorial_completed = 1;
#kills_total = 500;
```

**Características:**

```
✓ PERMANENTE (não desaparece)
✓ Salvo no database
✓ Por conta
✓ Persiste entre logouts

USO: Progresso de quests, achievements
```

**Exemplo:**

```javascript
prontera,150,150,4	script	Tutorial	1_M_01	{
	if (#tutorial_completed) {
		mes "Você já fez o tutorial!";
		close;
	}
	
	mes "Tutorial...";
	next;
	
	#tutorial_completed = 1;
	mes "Tutorial completo!";
	close;
}
```

### 4. Variável Global ($)

```javascript
$event_active = 1;
$server_uptime = gettimetick(2);
```

**Características:**

```
✓ GLOBAL (todo servidor)
✓ Compartilhada entre players
✓ Não persiste (reset ao reiniciar)

USO: Eventos server-wide, rankings
```

**Exemplo:**

```javascript
prontera,150,150,4	script	EventCtrl	HIDDEN_NPC	{
	
OnInit:
	$event_active = 0;
	end;

OnClock1200:  // Meio-dia
	$event_active = 1;
	announce "Evento iniciado!", bc_all;
	end;
}

// Qualquer NPC pode checar
if ($event_active) {
	mes "Evento ativo!";
}
```

### 5. Variável de NPC (.)

```javascript
.healer_cost = 500;
.max_uses = 3;
```

**Características:**

```
✓ Pertence ao NPC
✓ Compartilhada entre todos players
✓ Persiste

USO: Configurações do NPC
```

**Exemplo:**

```javascript
prontera,150,150,4	script	Healer	1_F_PRIEST	{
	
OnInit:
	.cost = 500;  // Custo da cura
	end;

	mes "Cura: " + .cost + "z";
	
	if (Zeny < .cost) {
		mes "Zeny insuficiente!";
		close;
	}
	
	Zeny -= .cost;
	percentheal 100, 100;
	close;
}
```

---

## 📊 Comparação de Escopos

| Prefixo | Nome | Escopo | Persiste? | Uso |
|---------|------|--------|-----------|-----|
| `.@` | Local | NPC atual | Não | Loops, cálculos |
| `@` | Temp | Sessão | Logout | Quests temporárias |
| `#` | Permanente | Conta | Sim | Progresso |
| `##` | Perm Global | Conta (todas chars) | Sim | Account-wide |
| `$` | Global | Servidor | Reinício | Eventos |
| `.` | NPC | NPC | Sim | Config NPC |

---

## 🔤 Tipos de Dados

### Inteiro (Padrão)

```javascript
.@number = 100;
.@negative = -50;
```

### String ($ no fim)

```javascript
.@name$ = "João";
.@message$ = "Olá, mundo!";
```

**Concatenação:**

```javascript
.@full$ = "Olá, " + .@name$ + "!";
// Resultado: "Olá, João!"
```

### Array ([])

```javascript
setarray .@numbers[0], 10, 20, 30;

mes .@numbers[0];  // 10
mes .@numbers[1];  // 20
```

---

## ⚠️ Erros Comuns

### 1. Confundir Escopos

```javascript
// ✗ ERRADO:
.@quest_done = 1;  // Local - desaparece!

// ✓ CORRETO (para quest):
#quest_done = 1;  // Permanente
```

### 2. Esquecer $ em Strings

```javascript
// ✗ ERRADO:
.@name = "João";  // Erro de tipo!

// ✓ CORRETO:
.@name$ = "João";
```

### 3. Usar @ para Persistência

```javascript
// ✗ ERRADO:
@tutorial_done = 1;  // Perde ao deslogar!

// ✓ CORRETO:
#tutorial_done = 1;  // Salvo permanentemente
```

---

## 📚 Resumo

✅ **5 escopos**: .@, @, #, $, .  
✅ **Tipos**: int, string ($), array ([])  
✅ **Local (.@)**: Temporário, rápido  
✅ **Temp (@)**: Sessão, entre NPCs  
✅ **Perm (#)**: Salvo no DB  
✅ **Global ($)**: Todo servidor  
✅ **NPC (.)**: Config do NPC  

### Quando Usar Cada Uma?

```
.@  → Loops, cálculos dentro do NPC
@   → Quest temporária (até logout)
#   → Quest permanente, progresso
$   → Eventos server-wide
.   → Configurações do NPC (preço, etc)
```

---

**[→ Próxima Aula: Variáveis Built-in](aula-10-variaveis-builtin.md)**

[← Aula Anterior](aula-08-sprites-localizacao.md) | [Voltar ao Módulo](README.md)
