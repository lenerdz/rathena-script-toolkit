# Aula 10: Variáveis Built-in do Sistema

## 🎯 Objetivo da Aula

Dominar todas as variáveis built-in (integradas) do rAthena que fornecem informações sobre jogadores, servidor e ambiente de jogo.

**Duração estimada:** 1h 30min  
**Nível:** Intermediário  
**Tipo:** Teórica/Prática

---

## 📖 Por Que Built-ins Importam?

**Variáveis Built-in** = Variáveis que **já existem** no sistema. Você não cria, apenas **lê**.

### Analogia do Mundo Real

```
DOCUMENTO DE IDENTIDADE:      VARIÁVEIS BUILT-IN:
├─ Nome (já existe)           ├─ strcharinfo(0)
├─ CPF (já definido)         ├─ getcharid(0)
├─ Idade (calculada)          ├─ BaseLevel
├─ Endereço atual             ├─ getmap()
└─ Saldo bancário             └─ Zeny
```

Você **não inventa** seu CPF - ele **já existe** e você apenas **consulta**. Mesmo com built-ins!

---

## 💡 Categorias de Built-ins

### 1. Informações Básicas do Personagem

#### `strcharinfo(tipo)`

**Retorna informações do char como STRING:**

```javascript
strcharinfo(0)  // Nome do personagem
strcharinfo(1)  // Nome da party
strcharinfo(2)  // Nome da guild
strcharinfo(3)  // Mapa atual

// Exemplos:
mes "Seu nome: " + strcharinfo(0);
// Resultado: "Seu nome: Warrior123"

mes "Seu mapa: " + strcharinfo(3);
// Resultado: "Seu mapa: prontera"

if (strcharinfo(1) == "") {
	mes "Você não está em party!";
} else {
	mes "Party: " + strcharinfo(1);
}
```

**Tabela completa:**

| Tipo | Retorna | Exemplo |
|------|---------|---------|
| 0 | Nome do char | "Guerreiro" |
| 1 | Nome da party | "Heroes" |
| 2 | Nome da guild | "Império" |
| 3 | Nome do mapa | "prontera" |

#### `getcharid(tipo)`

**Retorna IDs como NÚMERO:**

```javascript
getcharid(0)  // Character ID
getcharid(1)  // Party ID
getcharid(2)  // Guild ID
getcharid(3)  // Account ID

// Exemplos:
.@char_id = getcharid(0);
mes "Seu ID: " + .@char_id;
// Resultado: "Seu ID: 150000"

.@guild_id = getcharid(2);
if (.@guild_id == 0) {
	mes "Você não tem guild!";
} else {
	mes "Guild ID: " + .@guild_id;
}
```

**Uso prático:**

```javascript
// Verificar se está em party
if (getcharid(1) > 0) {
	mes "Você está em uma party!";
	mes "Party: " + strcharinfo(1);
} else {
	mes "Entre em uma party primeiro!";
	close;
}

// Salvar log com char_id
.@query$ = "INSERT INTO logs (char_id, action) VALUES (" + getcharid(0) + ", 'healed')";
query_sql(.@query$);
```

---

### 2. Níveis e Experiência

#### Variáveis de Level

```javascript
BaseLevel    // Level base (1-99 ou 150+)
JobLevel     // Level de job (1-50 ou 70)
BaseExp      // EXP base atual
JobExp       // EXP de job atual
NextBaseExp  // EXP necessária para próximo base level
NextJobExp   // EXP necessária para próximo job level
```

**Exemplos:**

```javascript
// Verificar requisito de level
if (BaseLevel < 50) {
	mes "Você precisa ser level 50+!";
	mes "Seu level: " + BaseLevel;
	close;
}

// Mostrar progresso de EXP
.@percent_base = (BaseExp * 100) / NextBaseExp;
.@percent_job = (JobExp * 100) / NextJobExp;

mes "Progresso Base: " + .@percent_base + "%";
mes "Progresso Job: " + .@percent_job + "%";

// Dar EXP como recompensa
if (BaseLevel < 99) {
	getexp 1000000, 0;  // 1M base exp
	mes "Você ganhou 1M exp!";
}
```

---

### 3. Recursos do Jogador

#### Zeny (Dinheiro)

```javascript
Zeny  // Quantidade de Zeny

// Verificar e cobrar
.@cost = 5000;
if (Zeny < .@cost) {
	mes "Você precisa de " + .@cost + "z!";
	mes "Você tem: " + Zeny + "z";
	close;
}

Zeny -= .@cost;
mes "Pagamento de " + .@cost + "z recebido!";
mes "Saldo atual: " + Zeny + "z";

// Dar Zeny como recompensa
Zeny += 10000;
mes "Você ganhou 10,000 Zeny!";
```

#### Weight (Peso do Inventário)

```javascript
Weight      // Peso atual
MaxWeight   // Peso máximo

// Verificar capacidade
.@percent_weight = (Weight * 100) / MaxWeight;

if (.@percent_weight >= 90) {
	mes "^FF0000Inventário quase cheio!^000000";
	mes "Peso: " + Weight + "/" + MaxWeight;
	mes "(" + .@percent_weight + "%)";
	close;
}

// Avisar se ficar pesado
if (Weight > (MaxWeight * 50 / 100)) {
	mes "^FFD700Atenção:^000000 Você está com 50%+ de peso!";
}
```

---

### 4. Status de Combate

#### HP e SP

```javascript
Hp        // HP atual
MaxHp     // HP máximo
Sp        // SP atual
MaxSp     // SP máximo

// Verificar HP crítico
.@hp_percent = (Hp * 100) / MaxHp;

if (.@hp_percent < 30) {
	mes "^FF0000HP crítico!^000000";
	mes "HP: " + Hp + "/" + MaxHp;
	
	mes "Deseja cura de emergência?";
	if (select("Sim:Não") == 1) {
		percentheal 100, 100;
		mes "^00FF00HP/SP restaurados!^000000";
	}
}

// Curar apenas se necessário
if (Hp < MaxHp || Sp < MaxSp) {
	percentheal 100, 100;
	mes "Curado!";
} else {
	mes "Você já está com HP/SP cheio!";
}
```

---

### 5. Classe e Job

#### Class

```javascript
Class  // ID da classe atual

// Constantes de classe
Job_Novice
Job_Swordman, Job_Mage, Job_Archer,
Job_Acolyte, Job_Merchant, Job_Thief

Job_Knight, Job_Priest, Job_Wizard,
Job_Blacksmith, Job_Hunter, Job_Assassin

// Exemplos:
mes "Sua classe: " + jobname(Class);

// Restringir por classe
if (Class == Job_Novice) {
	mes "Apenas para iniciantes!";
} else {
	mes "Você já tem classe avançada.";
	close;
}

// Verificar se é Alchemist
if (Class == Job_Alchemist || Class == Job_Creator) {
	mes "Bem-vindo, Alchemist!";
	// Dar item especial
} else {
	mes "Apenas Alchemists podem usar!";
	close;
}

// Listar classes permitidas
if (Class != Job_Priest && Class != Job_High_Priest) {
	mes "Apenas Priests!";
	close;
}
```

#### `jobname(classe)`

```javascript
jobname(Class)           // Nome da classe atual
jobname(Job_Knight)      // "Knight"
jobname(Job_Priest)      // "Priest"

mes "Você é um " + jobname(Class) + "!";
```

---

### 6. Atributos (Stats)

#### `readparam(tipo)`

```javascript
readparam(bStr)     // Força
readparam(bAgi)     // Agilidade
readparam(bVit)     // Vitalidade
readparam(bInt)     // Inteligência
readparam(bDex)     // Destreza
readparam(bLuk)     // Sorte

// Exemplo:
.@str = readparam(bStr);
.@int = readparam(bInt);

mes "Seus Atributos:";
mes "STR: " + .@str;
mes "INT: " + .@int;

// Requisito de stat
if (readparam(bStr) < 50) {
	mes "Você precisa de 50 STR!";
	mes "Seu STR: " + readparam(bStr);
	close;
}

// Verificar build
if (readparam(bStr) > readparam(bInt)) {
	mes "Você é focado em força!";
} else {
	mes "Você é focado em magia!";
}
```

**Todos os parâmetros:**

```javascript
bStr, bAgi, bVit, bInt, bDex, bLuk  // Stats
bAtk, bMatk                          // Ataque
bDef, bMdef                          // Defesa
bHit, bFlee, bCritical              // Precisão/Evasão
bAspd                                // Velocidade ataque
```

---

### 7. Social e Guild

#### Guild

```javascript
// Verificar se tem guild
if (getcharid(2) == 0) {
	mes "Você não está em uma guild!";
	close;
}

// Nome da guild
.@guild_id = getcharid(2);
.@guild_name$ = getguildname(.@guild_id);
mes "Guild: " + .@guild_name$;

// Informações de guild
getguildinfo(0, .@guild_id)  // Level da guild
getguildinfo(1, .@guild_id)  // Exp da guild
getguildinfo(2, .@guild_id)  // Número de membros
getguildinfo(3, .@guild_id)  // Skill points

mes "Guild Level: " + getguildinfo(0, getcharid(2));
mes "Membros: " + getguildinfo(2, getcharid(2));
```

#### Party

```javascript
// Verificar se tem party
if (getcharid(1) == 0) {
	mes "Você não está em party!";
	close;
}

mes "Party: " + strcharinfo(1);

// Contar membros online
.@party_id = getcharid(1);
.@count = getpartymember(.@party_id, 2);  // 2 = online
mes "Membros online: " + .@count;
```

---

### 8. Localização e Mapas

#### Mapa Atual

```javascript
// Nome do mapa
.@map$ = strcharinfo(3);
mes "Você está em: " + .@map$;

// Verificar mapa específico
if (strcharinfo(3) == "prontera") {
	mes "Bem-vindo a Prontera!";
}

// Bloquear em certos mapas
if (strcharinfo(3) == "pvp_y_1-1") {
	mes "Não disponível em PvP!";
	close;
}
```

---

## 📊 Exemplo Completo: NPC de Análise

```javascript
//═══════════════════════════════════════════════════════════
// ANALISADOR DE PERSONAGEM
//═══════════════════════════════════════════════════════════

prontera,160,180,4	script	Analisador	4_M_SAGE_C	{
	
	mes "[Analisador]";
	mes "Olá, ^0000FF" + strcharinfo(0) + "^000000!";
	mes "Vou analisar seu personagem.";
	next;
	
	// ═══ BÁSICO ═══
	mes "[Analisador]";
	mes "^FF0000═══ Informações Básicas ═══^000000";
	mes " ";
	mes "^FFD700Nome:^000000 " + strcharinfo(0);
	mes "^FFD700Classe:^000000 " + jobname(Class);
	mes "^FFD700Level:^000000 " + BaseLevel + "/" + JobLevel;
	mes "^FFD700ID:^000000 " + getcharid(0);
	next;
	
	// ═══ COMBATE ═══
	mes "[Analisador]";
	mes "^00FF00═══ Status de Combate ═══^000000";
	mes " ";
	
	.@hp_percent = (Hp * 100) / MaxHp;
	.@sp_percent = (Sp * 100) / MaxSp;
	
	mes "^FFD700HP:^000000 " + Hp + "/" + MaxHp;
	mes "      (" + .@hp_percent + "%)";
	mes "^FFD700SP:^000000 " + Sp + "/" + MaxSp;
	mes "      (" + .@sp_percent + "%)";
	next;
	
	// ═══ STATS ═══
	mes "[Analisador]";
	mes "^0000FF═══ Atributos ═══^000000";
	mes " ";
	mes "^FFD700STR:^000000 " + readparam(bStr);
	mes "^FFD700AGI:^000000 " + readparam(bAgi);
	mes "^FFD700VIT:^000000 " + readparam(bVit);
	mes "^FFD700INT:^000000 " + readparam(bInt);
	mes "^FFD700DEX:^000000 " + readparam(bDex);
	mes "^FFD700LUK:^000000 " + readparam(bLuk);
	next;
	
	// ═══ RECURSOS ═══
	mes "[Analisador]";
	mes "^FFD700═══ Recursos ═══^000000";
	mes " ";
	mes "^FFD700Zeny:^000000 " + Zeny + "z";
	
	.@weight_percent = (Weight * 100) / MaxWeight;
	mes "^FFD700Weight:^000000 " + Weight + "/" + MaxWeight;
	mes "           (" + .@weight_percent + "%)";
	next;
	
	// ═══ SOCIAL ═══
	mes "[Analisador]";
	mes "^FF00FF═══ Informações Sociais ═══^000000";
	mes " ";
	
	// Party
	if (getcharid(1) > 0) {
		mes "^FFD700Party:^000000 " + strcharinfo(1);
	} else {
		mes "^FFD700Party:^000000 ^777777Nenhuma^000000";
	}
	
	// Guild
	if (getcharid(2) > 0) {
		.@guild$ = getguildname(getcharid(2));
		mes "^FFD700Guild:^000000 " + .@guild$;
		mes "^FFD700Guild Lv:^000000 " + getguildinfo(0, getcharid(2));
	} else {
		mes "^FFD700Guild:^000000 ^777777Nenhuma^000000";
	}
	next;
	
	// ═══ LOCALIZAÇÃO ═══
	mes "[Analisador]";
	mes "^00FFFFLoc ═══ Localização ═══^000000";
	mes " ";
	mes "^FFD700Mapa:^000000 " + strcharinfo(3);
	next;
	
	// ═══ ANÁLISE ═══
	mes "[Analisador]";
	mes "^FFD700═══ Análise Rápida ═══^000000";
	mes " ";
	
	// Análise de build
	if (readparam(bStr) > 50) {
		mes "• Build focada em ^FF0000STR^000000";
	}
	if (readparam(bInt) > 50) {
		mes "• Build focada em ^0000FFINT^000000";
	}
	if (readparam(bAgi) > 50) {
		mes "• Build focada em ^00FF00AGI^000000";
	}
	
	// Status de peso
	if (.@weight_percent > 70) {
		mes "• ^FF0000Inventário pesado!^000000";
	}
	
	// HP baixo
	if (.@hp_percent < 50) {
		mes "• ^FF0000HP baixo! Curar recomendado.^000000";
	}
	
	close;
}
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **strcharinfo()** - Nome, party, guild, mapa  
✅ **getcharid()** - IDs do char, party, guild  
✅ **BaseLevel, JobLevel** - Níveis  
✅ **Zeny, Weight** - Recursos  
✅ **Hp, Sp, MaxHp, MaxSp** - Combate  
✅ **Class, jobname()** - Classe  
✅ **readparam()** - Stats (STR, AGI...)  
✅ **Guild functions** - Info de guild  

### Quando Usar Cada Uma?

```
strcharinfo(0)  → Personalizar diálogo
BaseLevel       → Requisitos de level
Zeny            → Cobrar/pagar
Class           → Restringir por classe
readparam()     → Verificar stats
Hp/MaxHp        → Checkar status
getcharid(2)    → Verificar guild
```

---

## 🔗 Próximos Passos

**Próxima Aula:** Debug e Boas Práticas

Você aprenderá:
- Técnicas de debugging profissionais
- debugmes vs dispbottom
- Como rastrear bugs
- Boas práticas de código
- Comentários efetivos
- Code organization

**Prepare-se para:** Escrever código profissional!

---

**[→ Próxima Aula: Debug e Boas Práticas](aula-11-debug.md)**

[← Aula Anterior](aula-09-variaveis.md) | [Voltar ao Módulo](README.md)
