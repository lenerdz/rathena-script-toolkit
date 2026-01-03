# Aula 07: Sintaxe Runtime e Comandos Básicos

## 🎯 Objetivo da Aula

Dominar completamente a sintaxe runtime (código executável dentro de `{ }`) e todos os comandos fundamentais do rAthena para criar scripts robustos e funcionais.

**Duração estimada:** 2 horas  
**Nível:** Iniciante/Intermediário  
**Tipo:** Teórica/Prática

---

## 📖 Por Que Isso Importa?

Até agora você aprendeu a **estrutura** (top-level) - onde o NPC está e como parece. Mas o **poder real** está no **runtime** - o código que **executa** e faz coisas acontecerem!

### Analogia do Mundo Real

```
CASA:                        SCRIPT:
├─ Endereço (Rua X, 123)    ├─ Top-level (prontera,150,150)
├─ Aparência externa        ├─ Sprite (4_F_KAFRA1)
└─ O QUE ACONTECE DENTRO:   └─ RUNTIME { ... }
   ├─ Cozinhar                 ├─ mes, next, close
   ├─ Dormir                   ├─ percentheal
   ├─ Trabalhar                ├─ if/else
   └─ Viver                    └─ switch/case
```

O endereço diz **onde** você mora, mas **o que você faz lá dentro** é o runtime!

---

## 💡 Dois Níveis de Sintaxe (Revisão Profunda)

### Top-Level (FORA de `{ }`)

```javascript
prontera,150,150,4	script	NPC	1_M_01	{
└─────────────────────────────────────┘
        TOP-LEVEL
        (Define O QUE É)
        Usa TABS
```

**Características:**
- Define **tipo** de objeto (script, warp, shop...)
- Define **localização** (mapa, coordenadas)
- Define **aparência** (sprite)
- Usa **TABs** como separadores
- **NÃO executa** - apenas declara

### Runtime (DENTRO de `{ }`)

```javascript
{
	mes "Olá!";
	next;
	close;
}
└─────────┘
  RUNTIME
  (Define O QUE FAZ)
  Usa ponto-e-vírgula ;
```

**Características:**
- Código que **executa**
- Um comando por linha (recomendado)
- Termina com **;** (ponto-e-vírgula)
- Segue lógica de programação
- Case-sensitive (`mes` ≠ `Mes`)

---

## 🎨 Comandos de Diálogo (Detalhamento Completo)

### 1. `mes` - Exibir Mensagem

**Sintaxe:**
```javascript
mes "texto";
mes expressão;
mes "[Nome]";
```

**Funcionamento:**

```javascript
mes "Olá!";
  │    │    └─ Ponto-e-vírgula obrigatório
  │    └─ String entre aspas duplas
  └─ Comando mes (message)

RESULTADO:
┌───────────┐
│ Olá!      │
└───────────┘
```

**Múltiplas linhas:**

```javascript
mes "Linha 1";
mes "Linha 2";
mes "Linha 3";

RESULTADO:
┌───────────┐
│ Linha 1   │
│ Linha 2   │
│ Linha 3   │
└───────────┘
```

**Limite:** ~255 caracteres por `mes`

**Com nome de NPC:**

```javascript
mes "[Vendedor]";
mes "Olá!";

RESULTADO:
┌───────────────┐
│ [Vendedor]    │
│ Olá!          │
└───────────────┘
```

**Por que usar `[Nome]`?**
- Fica claro quem fala
- Padrão oficial do RO
- Profissional

**Expressões dinâmicas:**

```javascript
.@count = 10;
mes "Você tem " + .@count + " itens";

// Resultado: "Você tem 10 itens"
```

**Cores:**

```javascript
mes "^FF0000Vermelho^000000";
mes "^00FF00Verde^000000";
mes "^0000FFAzul^000000";
mes "^FFD700Dourado^000000";

// Formato: ^RRGGBB...^000000
```

**Caracteres especiais:**

```javascript
mes "Use \" para aspas dentro";
// Resultado: Use " para aspas dentro

mes "Linha 1\nLinha 2";  // \n não funciona em mes!
// Use múltiplos mes ao invés
```

### 2. `next` - Próxima Página

**Sintaxe:**
```javascript
next;
```

**Funcionamento:**

```javascript
mes "Página 1";
next;  // ← Mostra botão [Next]

mes "Página 2";
next;  // ← Mostra botão [Next]

mes "Página 3";
close; // ← Mostra botão [Close]
```

**Visualização:**

```
CÓDIGO:                 RESULTADO:

mes "Olá!";            ┌──────────┐
next;                  │ Olá!     │
                  →    │          │
mes "Como vai?";       │  [Next]  │
close;                 └──────────┘
                            ↓ (player clica)
                       ┌──────────┐
                       │ Como vai?│
                       │          │
                       │ [Close]  │
                       └──────────┘
```

**Quando usar:**
- Dividir textos longos
- Criar pausas dramáticas
- Separar informações

**Quando NÃO usar:**
- Entre cada `mes` (desnecessário)
- Antes de `close` (redundante)

### 3. `close` - Fechar Janela

**Sintaxe:**
```javascript
close;
```

**Funcionamento:**
- Fecha a janela de diálogo
- Câmera volta para o player
- **SEMPRE** necessário no fim
- Finaliza execução do script

**Exemplo:**

```javascript
mes "Até logo!";
close;
// ← Janela fecha aqui

// ERRO COMUM: Esquecer close
mes "Teste";
// ← Janela fica aberta, não fecha!
```

### 4. `close2` - Fechar Sem Voltar Câmera

**Sintaxe:**
```javascript
close2;
```

**Diferença:**

```
close:                  close2:
- Fecha janela         - Fecha janela
- Câmera volta         - Câmera NÃO volta
- Uso: 99% dos casos   - Uso: Scripts especiais
```

**Quando usar `close2`:**
- Warps (para não ver câmera voltando antes de warpar)
- Eventos automáticos
- Scripts que usam `end` depois

### 5. `end` - Terminar Script

**Sintaxe:**
```javascript
end;
```

**Diferença de `close`:**

```
close:                  end:
- Fecha janela         - NÃO fecha janela
- Finaliza diálogo     - Finaliza execução
- Player pode agir     - Script para
- Uso: NPCs clicáveis  - Uso: Background scripts
```

**Exemplo:**

```javascript
// Script que roda no background
-	script	AutoEvent	HIDDEN_NPC	{
	
OnInit:
	announce "Servidor iniciado!", bc_all;
	end;  // ← Não tem janela para fechar!
}
```

---

## 🔢 Sistema de Variáveis (Profundo)

### Tipos de Escopo

#### 1. Variável Local (`.@`)

```javascript
.@count = 10;
.@name$ = "João";
.@values[0] = 100;
```

**Características:**

```
ESCOPO: Apenas este NPC/função
VIDA: Até fechar diálogo ou end
VELOCIDADE: Muito rápida
PERSISTÊNCIA: NÃO salva
VISIBILIDADE: Privada

USO: Cálculos temporários, loops
```

**Exemplo:**

```javascript
prontera,150,150,4	script	Test1	1_M_01	{
	.@x = 10;
	mes "X = " + .@x;  // 10
	close;
}

geffen,120,100,4	script	Test2	1_M_01	{
	mes "X = " + .@x;  // 0 (não existe aqui!)
	close;
}
```

#### 2. Variável Temporária (`@`)

```javascript
@gold = 500;
@quest_step = 1;
@party_name$ = "Heroes";
```

**Características:**

```
ESCOPO: Sessão do jogador
VIDA: Até deslogar
VELOCIDADE: Rápida
PERSISTÊNCIA: Logout = perde
VISIBILIDADE: Todos NPCs veem

USO: Quests temporárias, eventos
```

**Exemplo:**

```javascript
// NPC 1 em Prontera
prontera,150,150,4	script	QuestGiver	1_M_01	{
	@quest_active = 1;
	@monsters_to_kill = 10;
	mes "Quest aceita!";
	close;
}

// NPC 2 em Geffen
geffen,120,100,4	script	QuestCheck	1_M_01	{
	if (@quest_active) {
		mes "Mate " + @monsters_to_kill + " mobs!";
	} else {
		mes "Sem quest ativa.";
	}
	close;
}

// Player desloga → @quest_active = 0
```

#### 3. Variável Permanente (`#`)

```javascript
#tutorial_done = 1;
#kills_total = 500;
#first_login_date = gettimetick(2);
```

**Características:**

```
ESCOPO: Conta (char)
VIDA: PERMANENTE
VELOCIDADE: Média (acessa DB)
PERSISTÊNCIA: Salvo no database
VISIBILIDADE: Apenas este char

USO: Progresso de quests, achievements
```

**Exemplo:**

```javascript
prontera,150,150,4	script	Tutorial	1_M_01	{
	if (#tutorial_done) {
		mes "Você já fez o tutorial!";
		mes "Completou em: " + #tutorial_date$;
		close;
	}
	
	mes "Bem-vindo ao tutorial!";
	next;
	
	// ... tutorial ...
	
	#tutorial_done = 1;
	#tutorial_date$ = gettime(7) + "/" + gettime(6);
	
	mes "Tutorial completo!";
	close;
}

// Player desloga e reloga → variável ainda existe!
```

#### 4. Variável Permanente Global (`##`)

```javascript
##account_vip = 1;
##total_logins = 50;
```

**Características:**

```
ESCOPO: Conta (todos chars)
VIDA: PERMANENTE
VELOCIDADE: Média (acessa DB)
PERSISTÊNCIA: Salvo no database
VISIBILIDADE: Todos chars da conta

USO: VIP status, account-wide data
```

**Exemplo:**

```javascript
// Char 1 compra VIP
##account_vip = 1;

// Char 2 da mesma conta
if (##account_vip) {
	mes "Você é VIP!";  // ← Funciona!
}
```

#### 5. Variável Global do Servidor (`$`)

```javascript
$event_active = 1;
$players_online = getusers(0);
$server_uptime = gettimetick(2);
```

**Características:**

```
ESCOPO: TODO servidor
VIDA: Até reiniciar map-server
VELOCIDADE: Muito rápida
PERSISTÊNCIA: NÃO salva (reset ao reiniciar)
VISIBILIDADE: Todos jogadores veem

USO: Eventos globais, contadores
```

**Exemplo:**

```javascript
// NPC controla evento
-	script	EventController	HIDDEN_NPC	{
OnInit:
	$event_active = 0;
	end;

OnClock1200:  // Meio-dia
	$event_active = 1;
	announce "Evento PvP iniciado!", bc_all;
	end;

OnClock1300:  // 1 hora depois
	$event_active = 0;
	announce "Evento PvP encerrado!", bc_all;
	end;
}

// Qualquer NPC pode verificar
prontera,150,150,4	script	EventChecker	1_M_01	{
	if ($event_active) {
		mes "Evento PvP está ATIVO!";
		mes "Vá para a arena!";
	} else {
		mes "Nenhum evento agora.";
	}
	close;
}
```

#### 6. Variável de NPC (`.`)

```javascript
.price = 500;
.max_uses = 10;
.enabled = 1;
```

**Características:**

```
ESCOPO: Este NPC específico
VIDA: PERMANENTE (enquanto NPC existe)
VELOCIDADE: Muito rápida
PERSISTÊNCIA: Reset ao @reloadscript
VISIBILIDADE: Todos players veem o MESMO valor

USO: Configurações do NPC
```

**Exemplo:**

```javascript
prontera,150,150,4	script	Healer	1_F_PRIEST	{
	
OnInit:
	.price = 500;
	.cooldown = 30;
	end;

	mes "Cura por: " + .price + "z";
	mes "Cooldown: " + .cooldown + "s";
	
	// Todos players veem .price = 500
	// Mas cada um tem seu @cooldown individual
	
	close;
}
```

---

## 📊 Tabela Comparativa de Variáveis

| Prefixo | Nome | Escopo | Persiste? | Velocidade | Uso Principal |
|---------|------|--------|-----------|------------|---------------|
| `.@` | Local | NPC atual | Não | ⚡⚡⚡ | Loops, cálculos |
| `@` | Temp | Sessão | Logout | ⚡⚡ | Quests temp |
| `#` | Perm | Char | Sim | ⚡ | Progresso |
| `##` | Perm Global | Account | Sim | ⚡ | VIP, account data |
| `$` | Global | Servidor | Reinício | ⚡⚡⚡ | Eventos |
| `.` | NPC | NPC | @reload | ⚡⚡⚡ | Config NPC |

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **Top-level vs Runtime** - Diferença fundamental  
✅ **mes** - Exibir mensagens com cores e formatação  
✅ **next** - Dividir em páginas  
✅ **close/close2/end** - Finalizar scripts  
✅ **6 tipos de variáveis** - Cada uma com propósito  
✅ **Quando usar cada escopo** - Decisões informadas  

### Checklist de Compreensão

- [ ] Sei a diferença entre top-level e runtime?
- [ ] Entendo os 5 comandos de diálogo?
- [ ] Conheço os 6 escopos de variáveis?
- [ ] Sei quando usar cada tipo de variável?
- [ ] Posso explicar permanência vs temporário?

Se SIM para todas → **Próxima aula!** 🎉

---

## 🔗 Próximos Passos

**Próxima Aula:** Sprites, Localização e Orientação

Você aprenderá:
- Sistema de coordenadas em detalhes
- Como posicionar NPCs perfeitamente
- Sprites disponíveis e como escolher
- Sistema de direção (0-7)
- Truques de localização

**Prepare-se para:** Dominar o posicionamento visual!

---

**[→ Próxima Aula: Sprites e Localização](aula-08-sprites-localizacao.md)**

[← Aula Anterior](aula-06-primeiro-npc.md) | [Voltar ao Módulo](README.md)
