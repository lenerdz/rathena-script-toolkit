# Aula 02: Criar Primeira Instância

## 🎯 Objetivo da Aula

Criar sua primeira instância funcional do zero, entendendo cada linha de código e cada comando.

**Duração estimada:** 1 hora e 30 minutos  
**Nível:** Fundamentos Práticos

---

## 📖 Comandos Essenciais

Antes de começar, conheça os 3 comandos básicos:

### 1. `instance_create()`

**O que faz:** CRIA uma nova instância

```javascript
.@instance_id = instance_create("Nome da Instância", party_id);
```

**Retorna:**
- `> 0` = ID da instância criada (sucesso!)
- `-1` = Falha ao criar (erro!)
- `-2` = Party já tem instância
- `-3` = Limite de instâncias atingido
- `-4` = Outro erro

**Parâmetros:**
- `"Nome"` = Nome que aparece para jogador
- `party_id` = ID da party (ou 0 para solo)

### 2. `instance_enter()`

**O que faz:** ENTRA na instância criada

```javascript
instance_enter("mapa", instance_id);
```

**Parâmetros:**
- `"mapa"` = Nome do mapa da instância
- `instance_id` = ID retornado por instance_create

### 3. `instance_destroy()`

**O que faz:** DESTRÓI a instância

```javascript
instance_destroy(instance_id);
```

**Importante:** Sempre destruir quando terminar!

---

## 💡 Passo a Passo: Primeira Instância

Vamos criar uma dungeon simples onde o jogador:
1. Fala com NPC
2. Cria instância
3. Entra na dungeon
4. Mata boss
5. Instância é destruída

### Pré-requisitos

**1. Mapa da Instância:**
Você precisa ter um mapa configurado. Para este exemplo, usaremos `1@tower` (já existe no rAthena).

**2. Arquivo de Script:**
Crie: `npc/custom/my_first_instance.txt`

---

## 🎨 Script Completo Comentado

```javascript
//═══════════════════════════════════════════════════════════
// MINHA PRIMEIRA INSTÂNCIA
// Tutorial passo a passo
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════
// NPC DE ENTRADA
// ═══════════════════════════════════════

prontera,150,150,4	script	First Instance NPC	4_M_SAGE_C	{
	
	// ────────────────────────────────────
	// PASSO 1: APRESENTAÇÃO
	// ────────────────────────────────────
	
	mes "[Instance Master]";
	mes "Olá! Vou te ensinar sobre instâncias!";
	mes " ";
	mes "Uma instância é uma dungeon PRIVADA";
	mes "apenas para você ou seu grupo.";
	next;
	
	// ────────────────────────────────────
	// PASSO 2: VERIFICAÇÕES
	// ────────────────────────────────────
	
	mes "[Instance Master]";
	mes "Verificando requisitos...";
	next;
	
	// Verificar se já está em instância
	if (instance_id() > 0) {
		mes "[Instance Master]";
		mes "Você já está em uma instância!";
		mes " ";
		mes "Deseja retornar para ela?";
		next;
		
		if (select("Sim:Não") == 1) {
			// Retornar para instância existente
			mes "Teleportando...";
			close2;
			
			// Entrar na instância
			// Note: usamos instance_mapname para garantir o nome correto
			instance_enter("1@tower");
			end;
		}
		
		close;
	}
	
	// Verificar level mínimo
	if (BaseLevel < 50) {
		mes "[Instance Master]";
		mes "Desculpe, você precisa de";
		mes "Base Level 50 ou mais!";
		mes " ";
		mes "Seu level: " + BaseLevel;
		close;
	}
	
	// ────────────────────────────────────
	// PASSO 3: CRIAR INSTÂNCIA
	// ────────────────────────────────────
	
	mes "[Instance Master]";
	mes "Tudo certo!";
	mes " ";
	mes "Vou criar uma dungeon privada para você!";
	next;
	
	mes "[Instance Master]";
	mes "Criando instância...";
	
	// CRIAR INSTÂNCIA
	// Parâmetro 1: Nome que aparece
	// Parâmetro 2: 0 = solo (sem party)
	.@instance_id = instance_create("Minha Primeira Dungeon", 0);
	
	// ────────────────────────────────────
	// PASSO 4: VERIFICAR CRIAÇÃO
	// ────────────────────────────────────
	
	// Verificar se deu certo
	if (.@instance_id < 0) {
		// Erro ao criar!
		mes "^FF0000ERRO!^000000";
		mes " ";
		
		// Explicar o erro
		switch (.@instance_id) {
			case -1:
				mes "Falha geral ao criar instância.";
				break;
			case -2:
				mes "Você já tem uma instância ativa!";
				break;
			case -3:
				mes "Limite de instâncias do servidor atingido.";
				mes "Tente novamente mais tarde.";
				break;
			case -4:
				mes "Erro desconhecido.";
				break;
		}
		
		close;
	}
	
	// Sucesso!
	next;
	mes "[Instance Master]";
	mes "^00FF00Instância criada com sucesso!^000000";
	mes " ";
	mes "ID da sua dungeon: " + .@instance_id;
	next;
	
	// ────────────────────────────────────
	// PASSO 5: ANEXAR MAPA À INSTÂNCIA
	// ────────────────────────────────────
	
	// Precisamos "anexar" o mapa à instância
	// Isso diz ao servidor: "este mapa faz parte desta instância"
	
	if (instance_attachmap("1@tower", .@instance_id) == "") {
		// Falha ao anexar mapa
		mes "[Instance Master]";
		mes "^FF0000Erro ao preparar mapa!^000000";
		
		// Destruir instância falhada
		instance_destroy(.@instance_id);
		close;
	}
	
	// ────────────────────────────────────
	// PASSO 6: CONFIGURAR INSTÂNCIA
	// ────────────────────────────────────
	
	// Opcional: Definir tempo limite (em segundos)
	// instance_set_timeout(3600, 300, .@instance_id);
	// 3600 segundos = 1 hora (idle timeout)
	// 300 segundos = 5 minutos (aviso antes de fechar)
	
	mes "[Instance Master]";
	mes "Dungeon preparada!";
	mes " ";
	mes "Pronto para entrar?";
	next;
	
	if (select("Sim, vamos!:Não, ainda não") == 2) {
		mes "[Instance Master]";
		mes "Ok! Quando quiser entrar,";
		mes "fale comigo novamente.";
		mes " ";
		mes "Sua dungeon ficará ativa";
		mes "por 1 hora.";
		close;
	}
	
	// ────────────────────────────────────
	// PASSO 7: ENTRAR NA INSTÂNCIA
	// ────────────────────────────────────
	
	mes "[Instance Master]";
	mes "Teleportando...";
	mes "Boa sorte!";
	close2;
	
	// ENTRAR NA INSTÂNCIA
	// Isso teleporta o jogador para dentro
	instance_enter("1@tower");
	
	end;
}

// ═══════════════════════════════════════
// CONTROLE DENTRO DA INSTÂNCIA
// ═══════════════════════════════════════

1@tower,50,50,4	script	Instance Controller#1st	-1,{
end;

// ────────────────────────────────────
// QUANDO JOGADOR ENTRA
// ────────────────────────────────────
OnInstanceInit:
	// Este label é chamado quando a instância é criada
	
	// Avisar jogador
	mapannounce instance_mapname("1@tower"), "Bem-vindo à sua dungeon privada!", bc_map | bc_blue;
	
	// Spawnar monstros
	// Usamos instance_mapname() para pegar o nome correto do mapa instanciado
	.@map$ = instance_mapname("1@tower");
	
	// Spawn monstros de exemplo
	monster .@map$, 0, 0, "Poring da Dungeon", 1002, 10;
	
	// Spawn boss
	monster .@map$, 100, 100, "Boss Final", 1046, 1, instance_npcname("Instance Controller#1st") + "::OnBossKilled";
	
	end;

// ────────────────────────────────────
// QUANDO BOSS MORRE
// ────────────────────────────────────
OnBossKilled:
	// Avisar
	mapannounce instance_mapname("1@tower"), "Boss derrotado! Parabéns!", bc_map | bc_green;
	
	// Dar recompensa
	getexp 100000, 50000;
	getitem 512, 100;
	
	// Aguardar 10 segundos
	sleep 10000;
	
	// Avisar que vai fechar
	mapannounce instance_mapname("1@tower"), "A dungeon será fechada em 30 segundos!", bc_map | bc_yellow;
	
	sleep 30000;
	
	// Teleportar jogador para fora
	.@map$ = instance_mapname("1@tower");
	mapwarp .@map$, "SavePoint", 0, 0;
	
	// Aguardar um pouco
	sleep 2000;
	
	// DESTRUIR INSTÂNCIA
	instance_destroy(instance_id());
	
	end;
}
```

---

## 🔍 Análise Detalhada

Vamos entender cada parte:

### Parte 1: Criar Instância

```javascript
.@instance_id = instance_create("Minha Primeira Dungeon", 0);
```

**O que acontece:**
1. Sistema reserva memória
2. Cria estrutura de dados
3. Atribui ID único (#1234)
4. Retorna o ID

**Importante:** Ainda NÃO existe mapa! Apenas a "casca" da instância.

### Parte 2: Anexar Mapa

```javascript
instance_attachmap("1@tower", .@instance_id);
```

**O que acontece:**
1. Sistema copia o mapa "1@tower"
2. Cria versão instanciada: "1@tower#1234"
3. Vincula à instância
4. Retorna nome do mapa instanciado

**Agora sim:** Mapa existe e está pronto!

### Parte 3: Entrar

```javascript
instance_enter("1@tower");
```

**O que acontece:**
1. Sistema busca instância do jogador
2. Pega o mapa instanciado correto
3. Teleporta jogador
4. Chama "OnInstanceInit" se existir

### Parte 4: OnInstanceInit

```javascript
OnInstanceInit:
	// Código executado quando instância é inicializada
	// Perfeito para spawnar monstros!
end;
```

**Quando é chamado:**
- Primeira vez que alguém entra
- Apenas UMA vez por instância
- Ideal para setup inicial

### Parte 5: Destruir

```javascript
instance_destroy(instance_id());
```

**O que acontece:**
1. Kick todos os jogadores
2. Limpa monstros e NPCs
3. Libera memória
4. ID fica inválido

**Importante:** SEMPRE destruir quando terminar!

---

## ⚠️ Erros Comuns

### Erro 1: Esquecer instance_attachmap

```javascript
// ERRADO:
.@id = instance_create("Dungeon", 0);
instance_enter("1@tower");  // ❌ Não vai funcionar!

// CERTO:
.@id = instance_create("Dungeon", 0);
instance_attachmap("1@tower", .@id);  // ✅ Anexar antes!
instance_enter("1@tower");
```

### Erro 2: Não verificar retorno

```javascript
// ERRADO:
.@id = instance_create("Dungeon", 0);
instance_enter("1@tower");  // ❌ E se falhou?

// CERTO:
.@id = instance_create("Dungeon", 0);
if (.@id < 0) {
	mes "Erro ao criar!";
	close;
}
// ✅ Verificou!
```

### Erro 3: Não destruir instância

```javascript
// ERRADO:
OnBossKilled:
	// Boss morreu, acabou...
	// ❌ Instância fica no limbo!
	end;

// CERTO:
OnBossKilled:
	mapwarp instance_mapname("1@tower"), "SavePoint", 0, 0;
	sleep 2000;
	instance_destroy(instance_id());  // ✅ Destruiu!
	end;
```

---

## 🎯 Testando Sua Instância

### Passo 1: Adicionar ao Script

Adicione ao `scripts_custom.conf`:
```
npc: npc/custom/my_first_instance.txt
```

### Passo 2: Recarregar

```
@reloadscript
```

### Passo 3: Testar

1. Fale com "First Instance NPC" em Prontera (150,150)
2. Siga o diálogo
3. Entre na instância
4. Mate o boss
5. Receba recompensa
6. Seja teleportado de volta

### Passo 4: Testar Novamente

Fale com o NPC de novo - você poderá criar OUTRA instância!

---

## 📊 Fluxo Completo

```
Jogador fala com NPC
    ↓
Verificações (level, etc)
    ↓
instance_create() → ID criado
    ↓
instance_attachmap() → Mapa anexado
    ↓
instance_enter() → Jogador entra
    ↓
OnInstanceInit → Monstros spawnam
    ↓
Jogador joga/mata boss
    ↓
OnBossKilled → Recompensas
    ↓
instance_destroy() → Limpa tudo
    ↓
FIM
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ Comandos básicos (create, enter, destroy)  
✅ Criar instância passo a passo  
✅ Anexar mapa à instância  
✅ Entrar na instância  
✅ OnInstanceInit para setup  
✅ Destruir instância corretamente  
✅ Erros comuns e como evitar  
✅ Testar sua primeira instância  

---

## 🔜 Próxima Aula

Na próxima aula vamos aprender sobre **Party Instances** - instâncias para grupos!

---

**[→ Próxima Aula: Party Instances](aula-03-party-instances.md)**

[← Aula Anterior](aula-01-introducao-instancias.md) | [Voltar ao Módulo](README.md)

