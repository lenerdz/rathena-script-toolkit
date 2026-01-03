# Aula 03: Party Instances (Instâncias de Grupo)

## 🎯 Objetivo da Aula

Aprender a criar instâncias para grupos (parties), gerenciar entrada de membros e coordenar ações em equipe.

**Duração estimada:** 1 hora e 30 minutos  
**Nível:** Intermediário

---

## 📖 O que São Party Instances?

**Party Instance** é uma instância compartilhada por todos os membros de um grupo (party).

### Diferença Fundamental:

```
SOLO INSTANCE:
Player A → Dungeon #1234 (só ele)
Player B → Dungeon #5678 (só ele)
Cada um sozinho!

PARTY INSTANCE:
Party (5 players) → Dungeon #9999 (todos juntos!)
Compartilham a mesma dungeon!
```

### Por que Party Instances?

1. **Cooperação:** Jogadores trabalham juntos
2. **Dificuldade:** Monstros mais fortes
3. **Recompensas:** Loot compartilhado
4. **Social:** Mais divertido em grupo!

---

## 💡 Comandos Específicos

### 1. Criar com Party ID

```javascript
// SOLO (sem party)
.@id = instance_create("Nome", 0);

// PARTY (com party)
.@party_id = getcharid(1);  // Pega ID da party
.@id = instance_create("Nome", .@party_id);
```

**Diferença:**
- `0` = Instância individual
- `party_id` = Instância da party (todos compartilham)

### 2. Verificar Party

```javascript
instance_check_party(.@party_id, [amount], [min_level], [max_level])
```

**Retorna:**
- `0` = Erro (party inválida, membros insuficientes, etc)
- `1` = OK (party válida e atende requisitos)

**Parâmetros:**
- `party_id` = ID da party
- `amount` = Mínimo de membros (opcional)
- `min_level` = Level mínimo (opcional)
- `max_level` = Level máximo (opcional)

### 3. Entrar com Party

```javascript
instance_enter("mapa");  // Apenas quem falar com NPC
```

OU

```javascript
// Teleportar TODA a party
.@map$ = instance_mapname("1@tower");
warpparty .@map$, x, y, .@party_id;
```

---

## 🎨 Script Completo: Party Dungeon

```javascript
//═══════════════════════════════════════════════════════════
// PARTY DUNGEON - 5 JOGADORES
//═══════════════════════════════════════════════════════════

prontera,155,150,4	script	Party Dungeon NPC	4_M_KNIGHT_SILVER	{
	
	// ────────────────────────────────────
	// PASSO 1: VERIFICAR SE ESTÁ EM PARTY
	// ────────────────────────────────────
	
	.@party_id = getcharid(1);
	
	if (.@party_id == 0) {
		mes "[Party Master]";
		mes "Você precisa estar em uma";
		mes "^FF0000party^000000 para entrar!";
		mes " ";
		mes "Esta dungeon é para grupos!";
		close;
	}
	
	// ────────────────────────────────────
	// PASSO 2: VERIFICAR SE É LÍDER
	// ────────────────────────────────────
	
	// Apenas o líder pode criar a instância
	if (getpartyleader(.@party_id, 2) != getcharid(0)) {
		mes "[Party Master]";
		mes "Apenas o ^0000FFlíder da party^000000";
		mes "pode criar a dungeon!";
		mes " ";
		mes "Líder: " + getpartyleader(.@party_id);
		close;
	}
	
	// ────────────────────────────────────
	// APRESENTAÇÃO
	// ────────────────────────────────────
	
	mes "[Party Master]";
	mes "Olá, líder " + strcharinfo(0) + "!";
	mes " ";
	mes "Esta é uma dungeon para";
	mes "^FF00005 jogadores^000000 trabalhando juntos!";
	next;
	
	// ────────────────────────────────────
	// PASSO 3: VERIFICAR PARTY
	// ────────────────────────────────────
	
	mes "[Party Master]";
	mes "Verificando sua party...";
	
	// Verificar:
	// - Mínimo 3 membros
	// - Level mínimo 75
	// - Level máximo 150
	if (!instance_check_party(.@party_id, 3, 75, 150)) {
		next;
		mes "[Party Master]";
		mes "^FF0000Requisitos não atendidos!^000000";
		mes " ";
		mes "Necessário:";
		mes "- Mínimo 3 membros";
		mes "- Todos level 75-150";
		mes "- Todos no mesmo mapa";
		close;
	}
	
	next;
	mes "[Party Master]";
	mes "^00FF00Party verificada!^000000";
	mes " ";
	
	// Contar membros
	.@members = getpartymember(.@party_id, 0);
	mes "Membros online: " + .@members;
	next;
	
	// ────────────────────────────────────
	// PASSO 4: VERIFICAR SE JÁ TEM INSTÂNCIA
	// ────────────────────────────────────
	
	// Verificar se a party já tem instância ativa
	.@instance_id = instance_id();
	
	if (.@instance_id > 0) {
		mes "[Party Master]";
		mes "Sua party já tem uma dungeon ativa!";
		mes " ";
		mes "Deseja entrar nela?";
		next;
		
		if (select("Sim, entrar:Não") == 1) {
			mes "Teleportando...";
			close2;
			instance_enter("1@tower");
			end;
		}
		
		close;
	}
	
	// ────────────────────────────────────
	// PASSO 5: CRIAR INSTÂNCIA DA PARTY
	// ────────────────────────────────────
	
	mes "[Party Master]";
	mes "Criando dungeon para sua party...";
	
	// CRIAR COM PARTY ID
	.@instance_id = instance_create("Party Dungeon", .@party_id);
	
	if (.@instance_id < 0) {
		next;
		mes "[Party Master]";
		mes "^FF0000Erro ao criar instância!^000000";
		
		switch (.@instance_id) {
			case -1: mes "Falha geral."; break;
			case -2: mes "Party já tem instância!"; break;
			case -3: mes "Limite do servidor atingido."; break;
			case -4: mes "Erro desconhecido."; break;
		}
		
		close;
	}
	
	// Anexar mapa
	if (instance_attachmap("1@tower", .@instance_id) == "") {
		mes "^FF0000Erro ao preparar mapa!^000000";
		instance_destroy(.@instance_id);
		close;
	}
	
	// Configurar timeout (1 hora)
	instance_set_timeout(3600, 300, .@instance_id);
	
	next;
	mes "[Party Master]";
	mes "^00FF00Dungeon criada!^000000";
	mes " ";
	mes "Todos os membros da party";
	mes "podem entrar falando comigo!";
	next;
	
	// ────────────────────────────────────
	// PASSO 6: ANUNCIAR PARA PARTY
	// ────────────────────────────────────
	
	// Avisar todos os membros
	announce "Party Dungeon criada! Falem com o NPC para entrar!", bc_party | bc_blue;
	
	mes "[Party Master]";
	mes "Pronto para entrar?";
	next;
	
	if (select("Sim!:Ainda não") == 2) {
		mes "[Party Master]";
		mes "Ok! Quando quiser entrar,";
		mes "fale comigo novamente.";
		close;
	}
	
	// ────────────────────────────────────
	// ENTRAR NA INSTÂNCIA
	// ────────────────────────────────────
	
	mes "[Party Master]";
	mes "Boa sorte!";
	close2;
	
	instance_enter("1@tower");
	end;
}

// ═══════════════════════════════════════
// CONTROLADOR DA PARTY DUNGEON
// ═══════════════════════════════════════

1@tower,50,50,4	script	Party Controller#prt	-1,{
end;

OnInstanceInit:
	// Pegar nome do mapa instanciado
	.@map$ = instance_mapname("1@tower");
	
	// ────────────────────────────────────
	// AVISOS INICIAIS
	// ────────────────────────────────────
	
	mapannounce .@map$, "=== Party Dungeon ===", bc_map | bc_blue;
	sleep 2000;
	mapannounce .@map$, "Trabalhem juntos para derrotar o boss!", bc_map | bc_blue;
	sleep 2000;
	
	// ────────────────────────────────────
	// WAVE 1: MONSTROS BÁSICOS
	// ────────────────────────────────────
	
	mapannounce .@map$, "WAVE 1: Monstros básicos!", bc_map | bc_yellow;
	
	// Spawnar 20 monstros
	monster .@map$, 0, 0, "Poring Selvagem", 1002, 20, 
	        instance_npcname("Party Controller#prt") + "::OnWave1Clear";
	
	// Guardar contador
	.wave1_count = 20;
	
	end;

// ────────────────────────────────────
// WAVE 1 CONCLUÍDA
// ────────────────────────────────────
OnWave1Clear:
	.wave1_count--;
	
	// Ainda tem monstros?
	if (.wave1_count > 0) end;
	
	// Wave concluída!
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "WAVE 1 concluída! Próxima wave em 10 segundos...", bc_map | bc_green;
	
	sleep 10000;
	
	// ────────────────────────────────────
	// WAVE 2: MONSTROS MÉDIOS
	// ────────────────────────────────────
	
	mapannounce .@map$, "WAVE 2: Monstros mais fortes!", bc_map | bc_yellow;
	
	monster .@map$, 0, 0, "Drops Poderoso", 1113, 15,
	        instance_npcname("Party Controller#prt") + "::OnWave2Clear";
	
	.wave2_count = 15;
	end;

// ────────────────────────────────────
// WAVE 2 CONCLUÍDA
// ────────────────────────────────────
OnWave2Clear:
	.wave2_count--;
	
	if (.wave2_count > 0) end;
	
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "WAVE 2 concluída! Boss aparecerá em 15 segundos!", bc_map | bc_green;
	
	sleep 15000;
	
	// ────────────────────────────────────
	// BOSS FINAL
	// ────────────────────────────────────
	
	mapannounce .@map$, "=== BOSS APARECEU! ===", bc_map | bc_red;
	
	// Spawnar boss
	monster .@map$, 100, 100, "Boss da Party", 1046, 1,
	        instance_npcname("Party Controller#prt") + "::OnBossKilled";
	
	end;

// ────────────────────────────────────
// BOSS DERROTADO
// ────────────────────────────────────
OnBossKilled:
	.@map$ = instance_mapname("1@tower");
	
	// Anunciar vitória
	mapannounce .@map$, "=== BOSS DERROTADO! ===", bc_map | bc_green;
	sleep 2000;
	mapannounce .@map$, "Parabéns! Vocês trabalharam bem juntos!", bc_map | bc_green;
	
	// ────────────────────────────────────
	// DAR RECOMPENSAS PARA TODOS
	// ────────────────────────────────────
	
	sleep 3000;
	mapannounce .@map$, "Distribuindo recompensas...", bc_map | bc_yellow;
	
	// Dar recompensa para TODOS no mapa
	setmapflagnosave .@map$;
	getmapxy(.@m$, .@x, .@y, UNITTYPE_PC);
	
	// Percorrer todos os jogadores no mapa
	.@count = getmapusers(.@map$);
	
	for (.@i = 0; .@i < .@count; .@i++) {
		// Cada jogador recebe:
		attachrid(getmapusers(.@map$, .@i));
		
		getexp 200000, 100000;
		getitem 512, 200;
		getitem 607, 10;
		
		dispbottom "Recompensa recebida!";
	}
	
	// ────────────────────────────────────
	// FECHAR DUNGEON
	// ────────────────────────────────────
	
	sleep 10000;
	mapannounce .@map$, "Dungeon será fechada em 30 segundos!", bc_map | bc_yellow;
	
	sleep 30000;
	
	// Teleportar todos
	mapwarp .@map$, "SavePoint", 0, 0;
	
	sleep 2000;
	
	// Destruir instância
	instance_destroy(instance_id());
	
	end;
}
```

---

## 🔍 Conceitos Importantes

### 1. Party ID vs Instance ID

```javascript
// Party ID = Identificador do GRUPO
.@party_id = getcharid(1);  // Ex: 12345

// Instance ID = Identificador da DUNGEON
.@instance_id = instance_create("Nome", .@party_id);  // Ex: 67890

// São diferentes!
// Party ID: permanente enquanto party existir
// Instance ID: temporário, destruído no fim
```

### 2. Apenas Líder Cria

**Por quê?**
- Evita múltiplas criações
- Líder decide quando começar
- Organização

```javascript
// Verificar se é líder
if (getpartyleader(.@party_id, 2) != getcharid(0)) {
	mes "Apenas o líder pode criar!";
	close;
}
```

### 3. Membros Podem Entrar Depois

```javascript
// Líder cria
instance_create("Dungeon", party_id);

// Membros entram quando quiserem
// Apenas precisam falar com NPC
instance_enter("1@tower");
```

**Vantagem:** Flexibilidade!

### 4. Compartilhamento Automático

Uma vez criada com `party_id`:
- TODOS os membros compartilham
- Veem uns aos outros
- Mesmos monstros
- Mesmo progresso

### 5. Recompensas para Todos

```javascript
// DAR PARA TODOS NO MAPA
.@map$ = instance_mapname("1@tower");

// Percorrer jogadores
.@count = getmapusers(.@map$);
for (.@i = 0; .@i < .@count; .@i++) {
	// Attach ao jogador
	// (código específico varia)
	
	// Dar recompensa
	getexp 100000, 50000;
	getitem 512, 100;
}
```

---

## ⚠️ Problemas Comuns

### Problema 1: Membro não consegue entrar

**Causa:** Não está na party que criou a instância

**Solução:**
```javascript
// Verificar se está na party certa
.@my_party = getcharid(1);
.@instance_party = instance_id();

if (.@my_party != .@instance_party) {
	mes "Você não está na party desta dungeon!";
	close;
}
```

### Problema 2: Party dissolvida

**O que acontece:**
- Party é dissolvida
- Instância continua existindo
- Membros ficam "presos"

**Solução:**
```javascript
// Verificar periodicamente
OnTimer60000:  // A cada 1 minuto
	.@party_id = instance_check_party_id();
	
	if (.@party_id == 0) {
		// Party não existe mais!
		mapannounce instance_mapname("1@tower"), 
		            "Party dissolvida! Fechando dungeon...", 
		            bc_map | bc_red;
		
		sleep 5000;
		mapwarp instance_mapname("1@tower"), "SavePoint", 0, 0;
		instance_destroy(instance_id());
	}
	
	end;
```

### Problema 3: Diferentes níveis de progresso

**Problema:**
- Jogador A mata boss
- Jogador B ainda está lutando

**Solução:**
- Aguardar TODOS completarem
- OU: progresso compartilhado
- Sistema de checkpoint

---

## 🎯 Exercício Prático

Modifique o script para:

1. **Adicionar Wave 3** com monstros ainda mais fortes
2. **Recompensar por tempo:**
   - Menos de 10 min: Bonus 2x
   - 10-20 min: Bonus 1.5x
   - Mais de 20 min: Bonus 1x
3. **Adicionar MVP Card** (1% chance) para o líder

**Dica:** Use `gettimetick()` para medir tempo!

---

## 📚 Resumo da Aula

Você aprendeu:

✅ Diferença entre solo e party instances  
✅ Criar instância com party_id  
✅ Verificar requisitos de party  
✅ Apenas líder cria instância  
✅ Membros podem entrar depois  
✅ Sistema de waves progressivas  
✅ Dar recompensas para todos  
✅ Gerenciar party dissolvida  

---

## 🔜 Próxima Aula

Na próxima aula: **Solo Instances Avançadas** - sistemas de progresso individual!

---

**[→ Próxima Aula: Solo Instances Avançadas](aula-04-solo-instances.md)**

[← Aula Anterior](aula-02-primeira-instancia.md) | [Voltar ao Módulo](README.md)

