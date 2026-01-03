# Aula 01: monster - Spawn Básico de Monstros

## 🎯 Objetivo da Aula

Dominar completamente o comando `monster`, entendendo como spawnar monstros de forma eficiente, segura e profissional, aplicando conceitos de balanceamento e design de gameplay.

**Duração estimada:** 2h  
**Nível:** Intermediário  
**Pré-requisito:** Módulos 1-6 completos

---

## 📖 Por Que Spawn de Monstros Importa?

Imagine um mundo de RPG completamente vazio. Sem desafios, sem recompensas, sem ameaças. **Seria extremamente entediante!**

Monstros são o **coração do gameplay** de um MMORPG:
- Proporcionam **desafios** e combate
- Dropam **loot** e recursos
- Dão **experiência** para progression
- Criam **economia** (farm de itens)
- Definem **dificuldade** de áreas

**Um servidor sem monstros bem configurados = um servidor morto!**

### Analogia do Mundo Real

```
JARDIM:                     SERVIDOR RO:
┌──────────────────┐       ┌───────────────────────┐
│ 1. Preparar solo │       │ 1. Escolher mapa      │
│ 2. Plantar seeds │  ←→   │ 2. Spawnar monstros   │
│ 3. Regar/cuidar  │       │ 3. Configurar respawn │
│ 4. Colher frutos │       │ 4. Players caçam/loot │
└──────────────────┘       └───────────────────────┘
```

**Spawnar monstros** = Plantar sementes que crescem e renascem constantemente!

---

## 💡 O Que é o Comando monster?

`monster` é o comando **fundamental** para criar monstros no rAthena. Ele:
- Spawna (cria) monstros em mapas específicos
- Define localização exata ou aleatória
- Configura quantidade e respawn
- Pode vincular eventos de morte

### Como Funciona Internamente?

```
CICLO DE VIDA DE UM MONSTRO
===========================

monster "mapa", x, y, "nome", ID, qty;
    ↓
┌─────────────────────────────┐
│ [SPAWN] Monstro aparece     │
│ • Carrega dados (HP, ATK)   │
│ • Posiciona no mapa         │
│ • Ativa AI (inteligência)   │
└──────────┬──────────────────┘
           ↓
┌─────────────────────────────┐
│ [ATIVO] Monstro vivo        │
│ • Patrulha/espera           │
│ • Detecta players           │
│ • Ataca/defende             │
└──────────┬──────────────────┘
           ↓
┌─────────────────────────────┐
│ [MORTE] Player derrota      │
│ • Dropa itens (loot table)  │
│ • Dá experiência            │
│ • Dispara evento (se houver)│
└──────────┬──────────────────┘
           ↓
┌─────────────────────────────┐
│ [RESPAWN] Timer ativo       │
│ • Aguarda tempo configurado │
│ • Volta ao [SPAWN]          │
└─────────────────────────────┘
           ↓ (Loop infinito)
      Volta para [SPAWN]
```

**Importante:** Este ciclo continua **INFINITAMENTE** enquanto o servidor estiver ativo!

---

## 📝 Sintaxe Completa do Comando

### Formato Básico

```javascript
monster "mapa", x, y, "nome", mob_id, quantidade;
```

### Formato com Evento

```javascript
monster "mapa", x, y, "nome", mob_id, quantidade, "evento_label";
```

### Parâmetros Explicados

```javascript
monster "prontera", 150, 150, "Boss Poring", 1002, 1, "NPC::OnBossDead";
         │          │    │    │              │     │   │
         │          │    │    │              │     │   └─ 7. Evento ao morrer (opcional)
         │          │    │    │              │     └─ 6. Quantidade a spawnar
         │          │    │    │              └─ 5. ID do monstro (mob_db.yml)
         │          │    │    └─ 4. Nome customizado exibido
         │          │    └─ 3. Coordenada Y
         │          └─ 2. Coordenada X (0 = aleatório)
         └─ 1. Nome do mapa
```

### Detalhamento de Cada Parâmetro

**1. Mapa (string):**
- Nome do mapa onde spawnar
- **Deve existir** no servidor
- Case-sensitive: `"prontera"` ≠ `"Prontera"`
- Entre aspas duplas

**2. Coordenada X (integer):**
- Posição horizontal no mapa
- `0` = posição aleatória válida
- Valores típicos: 0-400 (depende do mapa)
- Se inválido, spawn falha silenciosamente

**3. Coordenada Y (integer):**
- Posição vertical no mapa
- `0` = posição aleatória válida
- Ambos X e Y devem ser 0 para aleatoriedade

**4. Nome (string):**
- Nome exibido sobre o monstro
- Pode ser diferente do nome padrão
- Útil para bosses especiais
- Suporta códigos de cor

**5. Mob ID (integer):**
- ID único do monstro no `mob_db.yml`
- Exemplos: 1002 (Poring), 1046 (Doppelganger)
- Deve existir no banco de dados
- Não pode ser 0

**6. Quantidade (integer):**
- Quantos monstros spawnar
- Mínimo: 1
- Máximo: limitado por performance
- Todos spawnam no mesmo ponto (ou aleatório se X,Y = 0)

**7. Evento Label (string, opcional):**
- Label chamado quando monstro morre
- Formato: `"NomeDoNPC::LabelDoEvento"`
- Permite lógica customizada
- Útil para bosses, quests, contadores

---

## 🗺️ Sistema de Coordenadas

### Entendendo o Mapa

Mapas no RO são grids (malhas) com coordenadas X e Y:

```
        Y (Norte)
         ↑
    300  |
         |         ┌─────────┐
    200  |         │  Área   │
         |    •    │ Segura  │  ← (150,150) Centro
    100  |         └─────────┘
         |
      0  └──────────────────────→ X (Leste)
         0    100   200   300

PONTOS IMPORTANTES:
• (0, 0) = Canto inferior esquerdo
• (150, 150) = Aproximadamente centro de Prontera
• Coordenadas inválidas = spawn falha
• (0, 0) no comando = ALEATÓRIO
```

### Spawn Fixo vs Aleatório

```javascript
// ═══════════════════════════════════════
// SPAWN FIXO - Coordenadas específicas
// ═══════════════════════════════════════

monster "prontera", 150, 150, "Poring", 1002, 1;
// Spawna EXATAMENTE em (150, 150)

Vantagem: Controle preciso
Desvantagem: Players sabem onde encontrar
Uso: Bosses em arenas, eventos fixos


// ═══════════════════════════════════════
// SPAWN ALEATÓRIO - Coordenadas 0,0
// ═══════════════════════════════════════

monster "prontera", 0, 0, "Poring", 1002, 1;
// Spawna em QUALQUER lugar válido do mapa

Vantagem: Imprevisível, distribuição natural
Desvantagem: Pode spawnar em lugares inconvenientes
Uso: Mobs normais de campo


// ═══════════════════════════════════════
// SPAWN SEMI-ALEATÓRIO - Loop com rand()
// ═══════════════════════════════════════

for (.@i = 0; .@i < 10; .@i++) {
    .@x = rand(100, 200);  // X entre 100-200
    .@y = rand(100, 200);  // Y entre 100-200
    monster "prontera", .@x, .@y, "Poring", 1002, 1;
}
// Spawna em área controlada mas variada

Vantagem: Controle + aleatoriedade
Desvantagem: Mais código
Uso: Áreas específicas, dungeons
```

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Básico - Spawn Simples

**Objetivo:** Spawnar 1 Poring em Prontera.

```javascript
prontera,150,150,4	script	Spawner Básico	4_M_SAGE_C	{
	mes "[Spawner]";
	mes "Spawnar um Poring?";
	next;
	
	if (select("Sim:Não") == 2) {
		mes "Ok, até mais!";
		close;
	}
	
	mes "[Spawner]";
	mes "Spawnando...";
	close2;
	
	// Spawnar 1 Poring em posição fixa
	monster "prontera", 155, 155, "Poring de Teste", 1002, 1;
	
	// Feedback ao player
	announce "Um Poring apareceu em Prontera!", bc_self | bc_blue;
	
	end;
}
```

**Análise:**
- Spawn em coordenada fixa (155, 155)
- Nome customizado: "Poring de Teste"
- Feedback visual com `announce`
- `bc_self` = apenas para quem usou o NPC
- `bc_blue` = cor azul no anúncio

---

### Exemplo 2: Intermediário - Spawn Múltiplo Aleatório

**Objetivo:** Spawnar 10 monstros aleatoriamente em Prontera.

```javascript
prontera,160,150,4	script	Spawner Múltiplo	4_M_BARBER	{
	// Verificar se é GM
	if (getgmlevel() < 90) {
		mes "[Spawner]";
		mes "Acesso restrito a GMs!";
		close;
	}
	
	mes "[Spawner Múltiplo]";
	mes "Spawnar monstros aleatórios?";
	next;
	
	// Menu de monstros
	mes "[Spawner]";
	mes "Escolha o monstro:";
	next;
	
	switch(select("Poring:Drops:Poporing:Angeling:Cancelar")) {
	case 1:
		.@mob_id = 1002;
		.@mob_name$ = "Poring";
		break;
	case 2:
		.@mob_id = 1113;
		.@mob_name$ = "Drops";
		break;
	case 3:
		.@mob_id = 1031;
		.@mob_name$ = "Poporing";
		break;
	case 4:
		.@mob_id = 1096;
		.@mob_name$ = "Angeling";
		break;
	case 5:
		mes "Cancelado.";
		close;
	}
	
	// Pedir quantidade
	mes "[Spawner]";
	mes "Quantos " + .@mob_name$ + "? (1-50)";
	next;
	
	input .@amount;
	
	// Validar quantidade
	if (.@amount < 1 || .@amount > 50) {
		mes "[Spawner]";
		mes "^FF0000Quantidade inválida!^000000";
		mes "Digite entre 1 e 50.";
		close;
	}
	
	mes "[Spawner]";
	mes "Spawnando ^00FF00" + .@amount + "^000000 " + .@mob_name$ + "...";
	close2;
	
	// ═══════════════════════════════════════
	// SPAWN MÚLTIPLO ALEATÓRIO
	// ═══════════════════════════════════════
	
	// Coordenadas 0,0 = totalmente aleatório
	monster "prontera", 0, 0, .@mob_name$, .@mob_id, .@amount;
	
	// Anúncio no mapa inteiro
	announce "[Spawn System] " + .@amount + " " + .@mob_name$ + " apareceram em Prontera!", bc_map | bc_yellow, "prontera";
	
	end;
}
```

**Novidades:**
- `getgmlevel()` para restringir acesso
- Menu interativo com `switch/select`
- `input` para quantidade customizada
- Validação de entrada do usuário
- `bc_map` = anúncio no mapa inteiro
- Variável local `.@` para dados temporários

---

### Exemplo 3: Avançado - Sistema de Boss com Respawn Automático

**Objetivo:** Boss que respawna automaticamente e anuncia morte.

```javascript
-	script	BossSpawnSystem	-1,{
end;

OnInit:
	// ═══════════════════════════════════════
	// CONFIGURAÇÕES DO SISTEMA
	// ═══════════════════════════════════════
	
	debugmes "════════════════════════════════════";
	debugmes "  BOSS SPAWN SYSTEM INICIALIZANDO";
	debugmes "════════════════════════════════════";
	
	// Configurações
	.boss_id = 1046;                    // Doppelganger
	.boss_name$ = "Doppelganger Boss";  // Nome customizado
	.spawn_map$ = "prontera";           // Mapa de spawn
	.spawn_x = 150;                     // Coordenada X
	.spawn_y = 150;                     // Coordenada Y
	.respawn_minutes = 120;             // 2 horas
	
	// Variáveis globais
	$boss_alive = 0;                    // Boss está vivo?
	$boss_total_kills = 0;              // Total de mortes
	$boss_last_killer$ = "";            // Último killer
	
	debugmes "[CONFIG] Boss: " + .boss_name$;
	debugmes "[CONFIG] Mapa: " + .spawn_map$ + " (" + .spawn_x + "," + .spawn_y + ")";
	debugmes "[CONFIG] Respawn: " + .respawn_minutes + " minutos";
	
	// ═══════════════════════════════════════
	// SPAWN INICIAL
	// ═══════════════════════════════════════
	
	callsub(S_SpawnBoss);
	
	debugmes "════════════════════════════════════";
	debugmes "  BOSS SYSTEM ATIVO!";
	debugmes "════════════════════════════════════";
	
	end;

// ═══════════════════════════════════════
// SUB: SPAWNAR BOSS
// ═══════════════════════════════════════

S_SpawnBoss:
	// Verificar se já existe
	if ($boss_alive) {
		debugmes "[BOSS] Spawn ignorado - boss já existe";
		return;
	}
	
	// Spawnar com evento de morte
	monster .spawn_map$, .spawn_x, .spawn_y, .boss_name$, .boss_id, 1,
	        "BossSpawnSystem::OnBossDead";
	
	$boss_alive = 1;
	
	// ═══════════════════════════════════════
	// ANÚNCIOS GLOBAIS
	// ═══════════════════════════════════════
	
	announce "════════════════════════════════════", bc_all | bc_blue;
	announce "  ⚔ BOSS APARECEU! ⚔", bc_all | bc_blue;
	announce "  " + .boss_name$, bc_all | bc_blue;
	announce "  Local: " + .spawn_map$ + " (" + .spawn_x + "," + .spawn_y + ")", bc_all | bc_blue;
	announce "════════════════════════════════════", bc_all | bc_blue;
	
	debugmes "[BOSS] Spawnado com sucesso";
	
	return;

// ═══════════════════════════════════════
// EVENTO: BOSS MORREU
// ═══════════════════════════════════════

OnBossDead:
	$boss_alive = 0;
	$boss_total_kills++;
	$boss_last_killer$ = strcharinfo(0);
	
	debugmes "[BOSS] Morto por: " + $boss_last_killer$;
	debugmes "[BOSS] Total de mortes: " + $boss_total_kills;
	
	// ═══════════════════════════════════════
	// ANÚNCIOS DE MORTE
	// ═══════════════════════════════════════
	
	announce "════════════════════════════════════", bc_all | bc_yellow;
	announce "  ⚔ BOSS FOI DERROTADO! ⚔", bc_all | bc_yellow;
	announce "  Vencedor: " + $boss_last_killer$, bc_all | bc_yellow;
	announce "  Total de vitórias: " + $boss_total_kills, bc_all | bc_yellow;
	announce "  Respawn em " + .respawn_minutes + " minutos", bc_all | bc_yellow;
	announce "════════════════════════════════════", bc_all | bc_yellow;
	
	// ═══════════════════════════════════════
	// RECOMPENSAS ESPECIAIS
	// ═══════════════════════════════════════
	
	// Recompensa para quem matou
	getitem 674, 5;  // 5x Mithril Coin
	getexp 100000, 50000;
	
	announce "Você recebeu recompensa especial de boss!", bc_self | bc_blue;
	specialeffect2 EF_ANGEL;
	
	// ═══════════════════════════════════════
	// AGENDAR RESPAWN
	// ═══════════════════════════════════════
	
	debugmes "[BOSS] Respawn agendado para " + .respawn_minutes + " minutos";
	
	sleep .respawn_minutes * 60000;  // Converter minutos para milissegundos
	
	callsub(S_SpawnBoss);
	
	end;
}

// ═══════════════════════════════════════
// NPC DE INFORMAÇÕES DO BOSS
// ═══════════════════════════════════════

prontera,155,160,4	script	Boss Info	4_F_SISTER	{
	mes "[Boss Information]";
	mes "Informações do World Boss:";
	next;
	
	mes "[Boss Info]";
	mes "^FFD700Status:^000000";
	
	if ($boss_alive) {
		mes "• Boss: ^00FF00VIVO^000000";
		mes "• Local: prontera (150,150)";
	} else {
		mes "• Boss: ^FF0000MORTO^000000";
		mes "• Aguardando respawn...";
	}
	
	mes " ";
	mes "^FFD700Estatísticas:^000000";
	mes "• Total de mortes: " + $boss_total_kills;
	mes "• Último vencedor: " + ($boss_last_killer$ == "" ? "Nenhum" : $boss_last_killer$);
	
	close;
}
```

**Recursos avançados:**
- Sistema completo com OnInit
- Respawn automático após X minutos
- Variáveis globais para estado do servidor
- Anúncios formatados e coloridos
- Recompensas automáticas
- Logs de debug detalhados
- NPC de informações
- Sub-rotinas organizadas

---

## 🔍 Análise Linha por Linha (Exemplo 3)

```javascript
-	script	BossSpawnSystem	-1,{
```
**→** `-` = NPC invisível/sem sprite  
**→** `-1` = não aparece no mapa (script de background)  
**→** Usado para sistemas que rodam sem interação

```javascript
OnInit:
```
**→** Executado automaticamente ao carregar servidor  
**→** Perfeito para spawnar bosses permanentes

```javascript
.boss_id = 1046;
```
**→** Variável de NPC (`.`) = configuração  
**→** Persiste durante vida do servidor  
**→** Compartilhada entre todas as execuções

```javascript
$boss_alive = 0;
```
**→** Variável global (`$`) = estado do servidor  
**→** Todos os players veem o mesmo valor  
**→** Usado para sincronizar estado

```javascript
monster .spawn_map$, .spawn_x, .spawn_y, .boss_name$, .boss_id, 1,
        "BossSpawnSystem::OnBossDead";
```
**→** Linha quebrada com espaços para legibilidade  
**→** 7º parâmetro = evento que dispara ao morrer  
**→** Formato: `"NomeDoScript::Label"`

```javascript
announce "  ⚔ BOSS APARECEU! ⚔", bc_all | bc_blue;
```
**→** `bc_all` = broadcast para TODOS os players  
**→** `|` = operador OR bit-a-bit (combina flags)  
**→** `bc_blue` = define cor do anúncio  
**→** Símbolos Unicode (⚔) funcionam!

```javascript
OnBossDead:
```
**→** Label customizado (não é evento padrão)  
**→** Chamado APENAS quando este boss específico morre  
**→** `strcharinfo(0)` aqui = player que matou

```javascript
getitem 674, 5;
```
**→** Executado no contexto do player que matou  
**→** Recompensa automática, sem precisar clicar em NPC

```javascript
sleep .respawn_minutes * 60000;
```
**→** `sleep` = pausar execução por X milissegundos  
**→** Minutos × 60 segundos × 1000 milissegundos  
**→** Após sleep, continua na próxima linha

```javascript
callsub(S_SpawnBoss);
```
**→** Chama sub-rotina (função local)  
**→** Reutilização de código  
**→** Mantém lógica organizada

---

## 🎯 Casos de Uso Reais

### Quando Usar Spawn Fixo?

✅ **Bosses de Arena/Evento**
```javascript
// Boss aparece sempre no centro da arena
monster "pvp_n_1-1", 50, 50, "Arena Boss", 1046, 1;
```

✅ **Guardiões de Portal**
```javascript
// Monstros guardam entrada de dungeon
monster "pay_dun00", 21, 183, "Guardian", 1063, 2;
```

✅ **Decoração/Ambiente**
```javascript
// NPCs monstros que não atacam (modo específico)
monster "prontera", 100, 100, "Mascote Poring", 1002, 1;
```

### Quando Usar Spawn Aleatório?

✅ **Mobs de Campo (Leveling)**
```javascript
// Distribuição natural em todo o mapa
monster "prt_fild08", 0, 0, "Poring Selvagem", 1002, 50;
```

✅ **Dungeons**
```javascript
// Monstros aparecem em lugares variados
monster "gef_dun01", 0, 0, "Wanderer", 1208, 30;
```

✅ **Eventos Aleatórios**
```javascript
// Invasão em locais imprevisíveis
monster "prontera", 0, 0, "Invasor", 1002, 100;
```

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Mapa Inválido

```javascript
// ✗ ERRADO:
monster "Prontera", 150, 150, "Poring", 1002, 1;
// "Prontera" com P maiúsculo NÃO EXISTE!

// Resultado: Nada acontece, sem erro visível
```

```javascript
// ✓ CORRETO:
monster "prontera", 150, 150, "Poring", 1002, 1;
// Sempre usar nomes exatos do map_cache

// Como descobrir nome correto?
// 1. Ver pasta /map/
// 2. Usar @mapinfo no jogo
// 3. Conferir map_index.txt
```

---

### Erro 2: Coordenadas Inválidas

```javascript
// ✗ PROBLEMA:
monster "prontera", 999, 999, "Poring", 1002, 1;
// Coordenadas fora do mapa!

// Resultado: Spawn falha silenciosamente
```

```javascript
// ✓ SOLUÇÃO 1: Usar coordenadas válidas
monster "prontera", 150, 150, "Poring", 1002, 1;

// ✓ SOLUÇÃO 2: Usar spawn aleatório
monster "prontera", 0, 0, "Poring", 1002, 1;

// ✓ SOLUÇÃO 3: Testar antes de usar
// Use @go prontera no jogo
// Use @where para ver suas coordenadas
// Teste diferentes posições
```

---

### Erro 3: ID de Monstro Errado

```javascript
// ✗ ERRADO:
monster "prontera", 150, 150, "Poring", 9999, 1;
// ID 9999 não existe no mob_db.yml!

// Resultado: Nada spawna
```

```javascript
// ✓ CORRETO:
monster "prontera", 150, 150, "Poring", 1002, 1;
// Verificar IDs em mob_db.yml

// IDs Comuns:
// 1002 - Poring
// 1113 - Drops
// 1031 - Poporing
// 1046 - Doppelganger
// 1039 - Baphomet
```

**Como encontrar IDs?**
- Abrir `db/re/mob_db.yml` (ou `db/pre-re/mob_db.yml`)
- Buscar por nome do monstro
- Ver campo `Id:`

---

### Erro 4: Spawnar Demais

```javascript
// ✗ PROBLEMA:
monster "prontera", 0, 0, "Poring", 1002, 10000;
// 10.000 Porings em Prontera!

// Resultado: SERVER LAG EXTREMO!
```

```javascript
// ✓ BOAS PRÁTICAS:
// Cidades: 0-20 mobs decorativos
// Campos: 50-200 mobs dependendo do mapa
// Dungeons: 100-500 mobs dependendo dos andares
// Bosses: 1-5 por área

// Exemplo balanceado:
monster "prt_fild01", 0, 0, "Poring", 1002, 80;
monster "prt_fild01", 0, 0, "Lunatic", 1063, 60;
monster "prt_fild01", 0, 0, "Fabre", 1007, 40;
// Total: 180 mobs - razoável para um campo
```

---

### Erro 5: Esquecer Evento de Morte em Boss

```javascript
// ✗ PROBLEMA:
monster "prontera", 150, 150, "World Boss", 1046, 1;
// Boss spawna mas não há evento de respawn!

// Resultado: Morre uma vez e nunca mais volta
```

```javascript
// ✓ CORRETO:
monster "prontera", 150, 150, "World Boss", 1046, 1,
        "BossSystem::OnBossDead";

OnBossDead:
    announce "Boss foi derrotado!", bc_all;
    
    // Respawn após 2 horas
    sleep 7200000;
    monster "prontera", 150, 150, "World Boss", 1046, 1,
            "BossSystem::OnBossDead";
    end;
```

---

## 🎮 Exercícios Práticos

### Desafio 1: Básico - Spawnar em Pontos Fixos

**Objetivo:** Criar NPC que spawna 5 Porings em pontos estratégicos.

**Requisitos:**
- 5 coordenadas fixas diferentes
- Usar loop `for`
- Arrays para armazenar coordenadas X e Y
- Anúncio ao completar

**Dica:**
```javascript
setarray .@x[0], 100, 120, 140, 160, 180;
setarray .@y[0], 100, 120, 140, 160, 180;

for (.@i = 0; .@i < 5; .@i++) {
    monster "prontera", .@x[.@i], .@y[.@i], "Poring", 1002, 1;
}
```

---

### Desafio 2: Intermediário - Sistema de Invasão

**Objetivo:** Evento de invasão que spawna ondas de monstros.

**Requisitos:**
- Spawnar 3 ondas progressivas (10, 20, 30 mobs)
- Delay de 1 minuto entre ondas
- Tipos diferentes (Poring → Drops → Poporing)
- Anúncios de início de cada onda
- Limpar mobs ao final (`killmonsterall`)

**Dica:** Use `sleep` entre ondas e `switch` para tipos.

---

### Desafio 3: Avançado - Boss Rotation System

**Objetivo:** Sistema que rotaciona 3 bosses diferentes.

**Requisitos:**
- Array com 3 IDs de boss
- Array com 3 nomes
- Spawnar boss diferente a cada morte
- Contador de rotação
- Informação de qual boss é o próximo
- Respawn de 30 minutos
- NPC que mostra status do sistema

**Dica:**
```javascript
setarray .boss_ids[0], 1046, 1039, 1038;
setarray .boss_names$[0], "Doppelganger", "Baphomet", "Osiris";

.current_boss = 0;

OnBossDead:
    .current_boss = (.current_boss + 1) % 3;  // Rotacionar 0→1→2→0
    // Spawnar próximo...
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **monster** = comando fundamental para spawnar monstros  
✅ **7 parâmetros**: mapa, x, y, nome, ID, quantidade, evento  
✅ **Coordenadas 0,0** = spawn completamente aleatório  
✅ **Ciclo de vida**: spawn → ativo → morte → respawn  
✅ **Evento de morte**: 7º parâmetro opcional  
✅ **Validar**: mapa, coordenadas, ID antes de spawnar  
✅ **Balanceamento**: não spawnar demais (lag!)  
✅ **Bosses**: sempre usar evento para respawn  
✅ **Anúncios**: `bc_all`, `bc_map`, `bc_self` para feedback  
✅ **Debug**: `debugmes` para logs no console  

### Checklist de Verificação

- [ ] Sei spawnar monstro em coordenada fixa?
- [ ] Sei spawnar monstro aleatoriamente (0,0)?
- [ ] Entendo cada um dos 7 parâmetros?
- [ ] Sei criar evento de morte para boss?
- [ ] Sei usar `sleep` para respawn automático?
- [ ] Entendo diferença entre `bc_all`, `bc_map`, `bc_self`?
- [ ] Sei validar coordenadas e IDs?

---

## 🔗 Próximos Passos

**Próxima Aula:** [areamonster - Spawn em Área Retangular](aula-02-areamonster.md)

Na próxima aula você aprenderá:
- Comando `areamonster` para spawn em área
- Diferença entre `monster` e `areamonster`
- Como calcular densidade de spawn
- Spawn em áreas irregulares
- Otimização de performance

**Prepare-se para:** Criar distribuições naturais de monstros!

---

**[→ Próxima Aula: areamonster](aula-02-areamonster.md)**

[← Voltar ao Módulo 8](README.md) | [📚 Índice Geral](../README.md)
