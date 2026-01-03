# Aula 01: OnInit - Inicialização Automática de Sistemas

## 🎯 Objetivo da Aula

Dominar completamente o evento OnInit, entendendo seu papel crítico na inicialização de sistemas, quando e como usá-lo, e as melhores práticas para criar servidores robustos e bem estruturados.

**Duração estimada:** 2h  
**Nível:** Intermediário  
**Pré-requisito:** Módulos 1-5 completos

---

## 📖 Por Que Isso Importa?

Imagine que você abre uma loja física. Antes de abrir as portas para os clientes, você precisa:
- Ligar as luzes
- Configurar o caixa
- Organizar os produtos nas prateleiras
- Verificar o estoque
- Preparar a equipe

**OnInit é exatamente isso para seu servidor!**

Sem OnInit, seu servidor seria como uma loja que abre com as luzes apagadas, caixa desligado e produtos desorganizados. Os "clientes" (jogadores) entrariam em um ambiente confuso e quebrado.

### Analogia do Mundo Real

```
ABERTURA DE LOJA:              SERVIDOR rAthena:
┌─────────────────────┐       ┌──────────────────────┐
│ 1. Abrir a porta    │       │ 1. Servidor inicia   │
│ 2. Ligar luzes      │  ←→   │ 2. OnInit executa    │
│ 3. Preparar caixa   │       │ 3. Variáveis definidas│
│ 4. Organizar loja   │       │ 4. Sistemas prontos  │
│ 5. Receber clientes │       │ 5. Players conectam  │
└─────────────────────┘       └──────────────────────┘
```

**OnInit** = A preparação que acontece **ANTES** dos jogadores entrarem!

---

## 💡 O Que é OnInit?

OnInit é um **label especial** (rótulo/evento) que é executado automaticamente quando:

1. **O servidor inicia** pela primeira vez
2. **Scripts são recarregados** (comando `@reloadscript`)
3. **Um NPC específico é carregado** individualmente

### Como Funciona Internamente?

```
CICLO DE VIDA DO SERVIDOR
=========================

┌────────────────────────────┐
│ Servidor Iniciando...      │
│ (map-server.exe)           │
└──────────┬─────────────────┘
           ↓
┌────────────────────────────┐
│ 1. Carrega arquivos .txt   │
│    do scripts_custom.conf  │
└──────────┬─────────────────┘
           ↓
┌────────────────────────────┐
│ 2. Processa cada script    │
│    Registra NPCs           │
└──────────┬─────────────────┘
           ↓
┌────────────────────────────┐
│ 3. EXECUTA OnInit DE TODOS │  ← Momento crítico!
│    os scripts carregados   │
└──────────┬─────────────────┘
           ↓
┌────────────────────────────┐
│ 4. Servidor fica ATIVO     │
│    Aceita conexões         │
└────────────────────────────┘
           ↓
┌────────────────────────────┐
│ Loop Principal:            │
│ • OnClock (horários)       │
│ • OnTimer (contínuo)       │
│ • OnLogin (players)        │
│ • Eventos diversos         │
└────────────────────────────┘
```

**Ponto importante:** OnInit executa **UMA VEZ** ao carregar, **ANTES** de qualquer jogador conectar!

---

## 🔧 Quando Usar OnInit?

### ✅ Use OnInit Para:

1. **Inicializar variáveis globais e de NPC**
   ```javascript
   $server_name$ = "Meu Servidor";
   .healer_cost = 500;
   ```

2. **Spawnar monstros permanentes**
   ```javascript
   monster "prontera", 0, 0, "Poring", 1002, 50;
   ```

3. **Iniciar timers automáticos**
   ```javascript
   initnpctimer;
   ```

4. **Carregar configurações do banco de dados**
   ```javascript
   query_sql("SELECT config FROM settings", .@config$);
   ```

5. **Preparar sistemas complexos**
   ```javascript
   donpcevent "EventSystem::OnPrepare";
   ```

### ❌ NÃO Use OnInit Para:

1. **Interagir com jogadores específicos**
   - Ainda não há jogadores online!

2. **Criar loops infinitos**
   ```javascript
   // ✗ NUNCA FAÇA ISSO:
   OnInit:
       while(1) { }  // Trava o servidor!
       end;
   ```

3. **Operações muito lentas**
   - OnInit bloqueia a inicialização do servidor

4. **Processar comandos de chat**
   - Não há ninguém online ainda!

---

## 📝 Sintaxe e Estrutura

### Estrutura Básica de um NPC com OnInit

```javascript
// Formato visual:

prontera,150,150,4    script    NomeDo NPC    SPRITE_ID    {
    // ┌─────────────────────────────────────┐
    // │ CÓDIGO DE INTERAÇÃO (quando clicam) │
    // └─────────────────────────────────────┘
    
    mes "[NPC]";
    mes "Olá!";
    close;

OnInit:
    // ┌──────────────────────────────────────┐
    // │ CÓDIGO DE INICIALIZAÇÃO (ao carregar)│
    // └──────────────────────────────────────┘
    
    .variavel = valor;
    debugmes "NPC inicializado!";
    end;
}
```

### Anatomia do OnInit

```javascript
OnInit:
  │    └─ Dois pontos obrigatórios
  └─ Nome exato do label (case-sensitive!)

    // Código de inicialização
    .config = 100;
    
    end;
    └─ end; obrigatório no final!
```

**Importante:** O label `OnInit:` deve estar escrito EXATAMENTE assim (com 'O' e 'I' maiúsculos).

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Básico - Inicializar Variável Simples

**Objetivo:** Criar um NPC que conta quantas vezes foi inicializado.

```javascript
prontera,150,150,4	script	Contador Init	4_M_SAGE_C	{
	mes "[Contador]";
	mes "Este NPC foi inicializado!";
	mes " ";
	mes "Total de inicializações: " + $init_counter;
	close;

OnInit:
	// Incrementar contador global
	$init_counter++;
	
	// Log no console do servidor
	debugmes "[INIT] Contador inicializado. Total: " + $init_counter;
	
	end;
}
```

**Teste:**
1. Carregue o script
2. Use `@reloadscript` no jogo
3. Veja o contador aumentar!

---

### Exemplo 2: Intermediário - Configurações do NPC

**Objetivo:** NPC Healer com preço configurável via OnInit.

```javascript
prontera,155,150,4	script	Healer Pro	1_F_PRIEST	{
	mes "[Healer]";
	mes "Cura completa por " + .heal_cost + " Zeny!";
	next;
	
	// Verificar Zeny
	if (Zeny < .heal_cost) {
		mes "[Healer]";
		mes "Você não tem Zeny suficiente!";
		mes " ";
		mes "Necessário: ^FF0000" + .heal_cost + "z^000000";
		mes "Você tem: ^00FF00" + Zeny + "z^000000";
		close;
	}
	
	// Cobrar e curar
	Zeny -= .heal_cost;
	percentheal 100, 100;
	
	mes "[Healer]";
	mes "Você foi curado!";
	close;

OnInit:
	// ═══════════════════════════════════════
	// CONFIGURAÇÕES DO HEALER
	// ═══════════════════════════════════════
	
	.heal_cost = 500;        // Custo da cura
	.min_level = 1;          // Level mínimo
	.enabled = 1;            // 1 = ativo, 0 = desativado
	
	// Log de inicialização
	debugmes "════════════════════════════════";
	debugmes "[INIT] Healer Pro carregado";
	debugmes "       Custo: " + .heal_cost + "z";
	debugmes "       Level mín: " + .min_level;
	debugmes "       Status: " + (.enabled ? "Ativo" : "Desativado");
	debugmes "════════════════════════════════";
	
	end;
}
```

**Por que isso é melhor?**
- Configurações centralizadas no OnInit
- Fácil modificar preço sem mexer na lógica
- Logs claros de inicialização
- Código organizado

---

### Exemplo 3: Avançado - Sistema de Spawn de Bosses

**Objetivo:** Sistema completo que spawna bosses em horários específicos.

```javascript
-	script	BossSpawnSystem	-1,{
end;

OnInit:
	// ═══════════════════════════════════════
	// CONFIGURAÇÕES DO SISTEMA
	// ═══════════════════════════════════════
	
	debugmes "════════════════════════════════════════";
	debugmes "  BOSS SPAWN SYSTEM - INICIALIZANDO";
	debugmes "════════════════════════════════════════";
	
	// Variáveis globais
	$boss_active = 0;           // Boss está vivo?
	$boss_kills = 0;            // Total de kills desde boot
	$last_killer$ = "";         // Último player que matou
	
	// Configurações do sistema
	.boss_id = 1046;            // Mob ID (Doppelganger)
	.boss_name$ = "World Boss"; // Nome do boss
	.spawn_map$ = "prontera";   // Mapa de spawn
	.spawn_x = 150;             // Coordenada X
	.spawn_y = 150;             // Coordenada Y
	.respawn_time = 7200;       // 2 horas em segundos
	
	// Schedule de horários (horas que o boss spawna)
	setarray .spawn_hours[0], 12, 18, 21;  // Meio-dia, 6PM, 9PM
	
	debugmes "[1/3] Configurações carregadas";
	debugmes "      Boss: " + .boss_name$ + " (ID " + .boss_id + ")";
	debugmes "      Mapa: " + .spawn_map$ + " (" + .spawn_x + "," + .spawn_y + ")";
	debugmes "      Horários: 12:00, 18:00, 21:00";
	
	// ═══════════════════════════════════════
	// SPAWN INICIAL
	// ═══════════════════════════════════════
	
	// Spawnar boss imediatamente ao iniciar
	callsub(S_SpawnBoss);
	
	debugmes "[2/3] Boss inicial spawnado";
	
	// ═══════════════════════════════════════
	// REGISTRAR EVENTOS DE HORÁRIO
	// ═══════════════════════════════════════
	
	// OnClock não precisa ser registrado, apenas existir
	
	debugmes "[3/3] Sistema de horários registrado";
	debugmes "";
	debugmes "════════════════════════════════════════";
	debugmes "  BOSS SPAWN SYSTEM ATIVO!";
	debugmes "════════════════════════════════════════";
	
	end;

// ═══════════════════════════════════════
// SUB-ROTINA: SPAWNAR BOSS
// ═══════════════════════════════════════

S_SpawnBoss:
	// Verificar se já existe boss ativo
	if ($boss_active) {
		debugmes "[BOSS] Tentativa de spawn ignorada - boss já existe";
		return;
	}
	
	// Spawnar boss com evento de morte
	monster .spawn_map$, .spawn_x, .spawn_y, .boss_name$, .boss_id, 1, 
	        "BossSpawnSystem::OnBossDead";
	
	$boss_active = 1;
	
	// Anúncio global
	announce "═════════════════════════════════", bc_all | bc_blue;
	announce "  ⚔ " + .boss_name$ + " APARECEU! ⚔", bc_all | bc_blue;
	announce "  Local: " + .spawn_map$ + " (" + .spawn_x + "," + .spawn_y + ")", bc_all | bc_blue;
	announce "═════════════════════════════════", bc_all | bc_blue;
	
	debugmes "[BOSS] " + .boss_name$ + " spawnado em " + .spawn_map$;
	
	return;

// ═══════════════════════════════════════
// EVENTO: BOSS MORREU
// ═══════════════════════════════════════

OnBossDead:
	$boss_active = 0;
	$boss_kills++;
	$last_killer$ = strcharinfo(0);
	
	// Anúncio de morte
	announce "═════════════════════════════════", bc_all | bc_yellow;
	announce "  ⚔ " + .boss_name$ + " FOI DERROTADO! ⚔", bc_all | bc_yellow;
	announce "  Por: " + $last_killer$, bc_all | bc_yellow;
	announce "  Total de mortes: " + $boss_kills, bc_all | bc_yellow;
	announce "  Próximo spawn em " + (.respawn_time/60) + " minutos", bc_all | bc_yellow;
	announce "═════════════════════════════════", bc_all | bc_yellow;
	
	debugmes "[BOSS] Morto por " + $last_killer$ + ". Respawn em " + .respawn_time + "s";
	
	// Recompensa especial para quem matou
	getitem 674, 1;  // Mithril Coin
	getexp 100000, 50000;
	
	announce "Você recebeu recompensa especial!", bc_self | bc_blue;
	
	// Agendar respawn
	sleep .respawn_time * 1000;  // Converter segundos para milissegundos
	callsub(S_SpawnBoss);
	
	end;

// ═══════════════════════════════════════
// EVENTOS DE HORÁRIO AUTOMÁTICOS
// ═══════════════════════════════════════

OnClock1200:  // Meio-dia
OnClock1800:  // 6 da tarde
OnClock2100:  // 9 da noite
	callsub(S_SpawnBoss);
	end;
}
```

**O que este sistema faz:**
- Inicializa configurações completas no OnInit
- Spawna boss automaticamente ao iniciar o servidor
- Registra todos os eventos de horário
- Sistema de respawn automático
- Logs detalhados de debug
- Anúncios globais formatados
- Recompensas automáticas

---

## 🔍 Análise Linha por Linha

Vamos analisar o **Exemplo 2** (Healer Pro) em detalhes:

```javascript
prontera,155,150,4	script	Healer Pro	1_F_PRIEST	{
```
**→** Define cabeçalho do NPC: localização (prontera 155,150), direção (4=sul), nome, sprite

```javascript
	mes "[Healer]";
	mes "Cura completa por " + .heal_cost + " Zeny!";
```
**→** Usa `.heal_cost` (variável do NPC) que será definida no OnInit  
**→** Se OnInit não executou, `.heal_cost` será 0!

```javascript
	if (Zeny < .heal_cost) {
```
**→** Compara Zeny do jogador com o custo configurado  
**→** `Zeny` é variável built-in (dinheiro do char)

```javascript
		mes "Necessário: ^FF0000" + .heal_cost + "z^000000";
```
**→** `^FF0000` = cor vermelha, `^000000` = cor padrão  
**→** Formatação visual para destacar custo

```javascript
OnInit:
```
**→** Label especial executado automaticamente ao carregar  
**→** Nome exato, case-sensitive!

```javascript
	.heal_cost = 500;
```
**→** **Variável de NPC** (`.` no início)  
**→** Pertence a este NPC, compartilhada entre todos os players  
**→** Persiste durante toda a vida do NPC

```javascript
	.enabled = 1;
```
**→** Flag booleana: 1 = true, 0 = false  
**→** Pode ser verificada para desativar NPC temporariamente

```javascript
	debugmes "════════════════════════════════";
```
**→** `debugmes` = mensagem no console do servidor (não no jogo)  
**→** Útil para logs e debugging  
**→** Jogadores NÃO veem essas mensagens

```javascript
	debugmes "       Custo: " + .heal_cost + "z";
```
**→** Log formatado com informações da configuração  
**→** Aparece no `map-server` console ao iniciar

```javascript
	debugmes "       Status: " + (.enabled ? "Ativo" : "Desativado");
```
**→** Operador ternário: `condição ? se_verdadeiro : se_falso`  
**→** Converte número em string legível

```javascript
	end;
```
**→** **Obrigatório** no final do OnInit!  
**→** Sem `end;` o script continuaria e causaria erros

---

## 🎯 Casos de Uso Reais

### Quando Usar OnInit?

**1. Servidor de PvP:**
```javascript
OnInit:
    $pvp_kills = 0;
    $pvp_deaths = 0;
    $top_killer$ = "";
    announce "Sistema de PvP inicializado!", bc_all;
    end;
```

**2. Servidor com Eventos Automáticos:**
```javascript
OnInit:
    .event_schedule$[0] = "12:00";
    .event_schedule$[1] = "18:00";
    .event_schedule$[2] = "21:00";
    debugmes "Eventos agendados para: " + implode(.event_schedule$, ", ");
    end;
```

**3. Servidor com Sistema de Ranking:**
```javascript
OnInit:
    // Carregar ranking do banco
    query_sql("SELECT name, kills FROM ranking ORDER BY kills DESC LIMIT 10", 
              $ranking_name$, $ranking_kills);
    debugmes "Ranking carregado: " + getarraysize($ranking_name$) + " players";
    end;
```

### Quando NÃO Usar OnInit?

**❌ Para interação com jogadores:**
```javascript
// ERRADO:
OnInit:
    mes "Olá!";  // NÃO FUNCIONA - nenhum player online ainda!
    end;
```

**❌ Para processar comandos:**
```javascript
// ERRADO:
OnInit:
    if (strcharinfo(0) == "Admin") { }  // ERRO - sem player ativo!
    end;
```

**✓ Use outro evento:**
```javascript
// CORRETO:
OnPCLoginEvent:  // Executa quando player faz login
    if (strcharinfo(0) == "Admin") {
        announce "Admin conectou!", bc_all;
    }
    end;
```

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Esquecer `end;` no OnInit

```javascript
// ✗ ERRADO:
OnInit:
    .cost = 500;
    // Esqueceu end;!

// Resultado: Script continua executando código não intencional
```

```javascript
// ✓ CORRETO:
OnInit:
    .cost = 500;
    end;  // Sempre finalize com end;
```

**Como debugar:** Se o NPC se comporta estranhamente ao carregar, verifique se tem `end;` no OnInit.

---

### Erro 2: Usar variável temporária (.@) no OnInit

```javascript
// ✗ ERRADO:
OnInit:
    .@cost = 500;  // Variável LOCAL - desaparece!
    end;

// Mais tarde no código:
    mes "Custo: " + .@cost;  // VAZIO! Variável não existe mais!
```

```javascript
// ✓ CORRETO:
OnInit:
    .cost = 500;  // Variável de NPC - persiste!
    end;

// Código funciona:
    mes "Custo: " + .cost;  // OK!
```

**Por que isso acontece?**  
Variáveis locais (`.@`) só existem durante a execução imediata. OnInit termina, a variável some.

---

### Erro 3: Loop infinito no OnInit

```javascript
// ✗ ERRADO - NUNCA FAÇA ISSO:
OnInit:
    while(1) {
        debugmes "Loop!";  // TRAVA O SERVIDOR!
    }
    end;
```

**Resultado:** Servidor nunca termina de inicializar e trava completamente!

```javascript
// ✓ CORRETO - Use timer se precisa de loop:
OnInit:
    initnpctimer;  // Inicia timer do NPC
    end;

OnTimer5000:  // A cada 5 segundos
    debugmes "Timer executando!";
    initnpctimer;  // Reinicia
    end;
```

---

### Erro 4: Confundir escopo de variáveis

```javascript
// ✗ PROBLEMA:
OnInit:
    $global = 100;   // Global - todo servidor
    .npc = 200;      // NPC - este NPC específico
    @temp = 300;     // Temporária - não faz sentido no OnInit!
    #perm = 400;     // Permanente - não faz sentido no OnInit!
    end;
```

**Por quê @ e # não fazem sentido no OnInit?**
- `@temp` e `#perm` são variáveis **de personagem**
- No OnInit, **não há nenhum personagem ativo**!
- Essas variáveis simplesmente não existirão quando você tentar usá-las

```javascript
// ✓ CORRETO:
OnInit:
    $global = 100;   // OK - servidor inteiro
    .npc = 200;      // OK - configuração do NPC
    end;

// Em código de interação (quando player clica):
    @temp = 300;     // OK - jogador ativo
    #perm = 400;     // OK - salvar progresso do player
```

---

## 🎮 Exercícios Práticos

### Desafio 1: Básico - NPC com Configuração

**Objetivo:** Criar um NPC Warper que teleporta com custo configurável.

**Requisitos:**
- Use OnInit para definir `.warp_cost = 100`
- NPC deve verificar se jogador tem Zeny suficiente
- Teleportar para Geffen (120, 100)
- Log de debug ao inicializar

**Dica:** Base-se no Exemplo 2 (Healer Pro).

---

### Desafio 2: Intermediário - Contador Global

**Objetivo:** Criar sistema que conta quantos jogadores já visitaram o NPC.

**Requisitos:**
- Use `$total_visitors` (global) inicializada no OnInit em 0
- A cada clique, incrementar `$total_visitors++`
- Mostrar mensagem: "Você é o visitante número X!"
- Log de debug mostrando total

**Dica:** Combine variável global com incremento no código de interação.

---

### Desafio 3: Avançado - Sistema de Spawn Múltiplo

**Objetivo:** Criar sistema que spawna diferentes tipos de monstros em OnInit.

**Requisitos:**
- Spawnar 10 Porings aleatoriamente em Prontera
- Spawnar 5 Drops em Geffen
- Spawnar 1 Boss especial em coordenada fixa
- Usar arrays para armazenar IDs de monstros
- Logs detalhados de cada spawn
- Anúncio global quando completo

**Dica:** Use `setarray` para IDs, loop `for` para spawnar múltiplos.

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **OnInit** = evento executado ao carregar o servidor  
✅ Executa **UMA VEZ**, **ANTES** dos jogadores conectarem  
✅ Usado para **inicializar** variáveis, spawn, timers, sistemas  
✅ Variáveis de NPC (`.variavel`) são perfeitas para configurações  
✅ Variáveis globais (`$variavel`) para estado do servidor  
✅ **Sempre** terminar OnInit com `end;`  
✅ **Nunca** criar loops infinitos no OnInit  
✅ `debugmes` para logs no console do servidor  
✅ OnInit não tem acesso a jogadores específicos  

### Checklist de Verificação

Antes de continuar, responda:

- [ ] Entendo quando OnInit é executado?
- [ ] Sei a diferença entre `.variavel` e `$variavel`?
- [ ] Sei que devo sempre usar `end;` no OnInit?
- [ ] Entendo por que não posso usar `mes` no OnInit?
- [ ] Consigo criar um OnInit que inicializa configurações?

---

## 🔗 Próximos Passos

**Próxima Aula:** [OnClock - Eventos em Horários Específicos](aula-02-onclock.md)

Na próxima aula você aprenderá:
- OnClock para eventos em horários reais
- OnMinute para eventos a cada minuto
- Como criar sistema de eventos automáticos diários
- Diferença entre OnClock e timers

**Prepare-se para:** Criar sistemas que executam em horários específicos do dia!

---

**[→ Próxima Aula: OnClock](aula-02-onclock.md)**

[← Voltar ao Módulo 6](README.md) | [📚 Índice Geral](../README.md)
