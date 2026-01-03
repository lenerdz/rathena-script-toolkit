# Aula 01: Guild Storage Avançado - Gestão Completa

## 🎯 Objetivo da Aula

Dominar completamente o sistema de guild storage, compreendendo permissões, logs detalhados, controle de acesso e gestão avançada de itens compartilhados.

**Duração estimada:** 2 horas  
**Nível:** Avançado

---

## 📖 O Que É Guild Storage?

**Guild Storage** é um armazém COMPARTILHADO entre todos os membros de uma guild.

### Analogia do Mundo Real:

```
COFRE PESSOAL (Storage normal):
- Apenas você tem a chave
- Seus itens privados
- Ninguém mais acessa

COFRE DA EMPRESA (Guild Storage):
- Vários funcionários têm acesso
- Itens compartilhados da empresa
- Precisa de CONTROLE e REGISTRO
- Logs de quem pegou o quê
```

### Por Que Guild Storage Existe?

**Problema sem Guild Storage:**
```
Guild com 50 membros
    ↓
Quer compartilhar equipamentos
    ↓
Precisa dar item por item
    ↓
Não sabe quem tem o quê
    ↓
Desorganização total ❌
```

**Com Guild Storage:**
```
Guild Storage centralizado
    ↓
Todos depositam/retiram
    ↓
Sistema de permissões
    ↓
Logs automáticos
    ↓
Organização e controle ✅
```

---

## 💡 Diferenças: Storage Normal vs Guild Storage

### Storage Pessoal

```javascript
// Abrir storage pessoal
openstorage();

Características:
- 600 slots (padrão)
- Apenas você acessa
- Sem permissões necessárias
- Sem logs
- Instantâneo
```

### Guild Storage

```javascript
// Abrir guild storage
guildopenstorage();

Características:
- 600 slots COMPARTILHADOS
- Todos os membros acessam
- PRECISA de permissões
- Logs recomendados
- Controle de acesso
```

### Comparação Visual:

```
STORAGE PESSOAL:
Jogador A → Storage A (600 slots)
Jogador B → Storage B (600 slots)
Jogador C → Storage C (600 slots)

Total: 1800 slots individuais

GUILD STORAGE:
Jogador A ─┐
Jogador B ─┼→ Guild Storage (600 slots COMPARTILHADOS)
Jogador C ─┘

Total: 600 slots para TODOS
```

---

## 🔍 Sistema de Permissões de Guild

### Como Funciona?

Cada guild tem **posições** (ranks) e cada posição tem **permissões**.

### Estrutura de Posições:

```
Guild Master (Posição 0)
    ↓ Pode tudo
Vice Master (Posição 1)
    ↓ Quase tudo
Officer (Posição 2)
    ↓ Algumas coisas
Member (Posição 3+)
    ↓ Básico
```

### Permissões Binárias:

O rAthena usa **bits** para permissões:

```javascript
0x01 = Guild Master
0x02 = Usar Guild Storage
0x04 = Expulsar membros
0x08 = Ajustar posições
0x10 = Convocar membros
// etc...
```

### Verificar Permissões:

```javascript
// Verificar se jogador tem permissão específica
guild_has_permission(guild_id, permission)

// Retorna:
// 1 = Tem permissão
// 0 = Não tem
```

---

## 🎨 NPC Básico de Guild Storage (Didático)

Vamos criar um NPC passo a passo, explicando CADA linha:

```javascript
//═══════════════════════════════════════════════════════════
// GUILD STORAGE NPC - VERSÃO BÁSICA
// Cada passo explicado em detalhes
//═══════════════════════════════════════════════════════════

prontera,150,190,4	script	Guild Storage	4_M_MANAGER	{
	
	// ────────────────────────────────────
	// PASSO 1: VERIFICAR SE ESTÁ EM GUILD
	// ────────────────────────────────────
	
	// getcharid(2) retorna o ID da guild do jogador
	// Se retornar 0 = não está em guild
	.@guild_id = getcharid(2);
	
	if (.@guild_id == 0) {
		// Jogador NÃO está em guild
		mes "[Storage Manager]";
		mes "Desculpe, você precisa estar";
		mes "em uma ^FF0000guild^000000 para usar";
		mes "o guild storage!";
		close;
	}
	
	// Se chegou aqui, jogador TEM guild
	
	// ────────────────────────────────────
	// PASSO 2: MOSTRAR INFORMAÇÕES
	// ────────────────────────────────────
	
	mes "[Storage Manager]";
	mes "Bem-vindo ao Guild Storage!";
	mes " ";
	
	// getguildname() pega o nome da guild
	mes "Guild: ^0000FF" + getguildname(.@guild_id) + "^000000";
	next;
	
	// ────────────────────────────────────
	// PASSO 3: VERIFICAR PERMISSÃO
	// ────────────────────────────────────
	
	// guild_has_permission verifica se jogador pode usar storage
	// 0x02 = Permissão para usar guild storage
	if (!guild_has_permission(.@guild_id, 0x02)) {
		// Jogador NÃO tem permissão!
		mes "[Storage Manager]";
		mes "^FF0000Você não tem permissão^000000";
		mes "para usar o guild storage!";
		mes " ";
		mes "Fale com seu ^0000FFGuild Master^000000";
		mes "para obter permissão.";
		close;
	}
	
	// Se chegou aqui, TEM permissão!
	
	// ────────────────────────────────────
	// PASSO 4: ABRIR GUILD STORAGE
	// ────────────────────────────────────
	
	mes "[Storage Manager]";
	mes "Abrindo guild storage...";
	mes " ";
	mes "^FFD700Lembre-se:^000000";
	mes "- Itens são COMPARTILHADOS";
	mes "- Não pegue sem avisar a guild";
	mes "- Organize os itens";
	close2;
	
	// guildopenstorage() abre o storage
	// Retorna: 1 = sucesso, 0 = erro
	if (guildopenstorage() == 0) {
		// Erro ao abrir!
		dispbottom "Erro ao abrir guild storage!";
		dispbottom "Tente novamente ou contate um GM.";
	}
	
	end;
}
```

### Por Que Cada Verificação?

**1. Verificar Guild:**
- Evita erro no servidor
- Mensagem clara para jogador

**2. Mostrar Info:**
- Jogador sabe qual guild
- Confirmação visual

**3. Verificar Permissão:**
- Segurança da guild
- Apenas autorizados acessam

**4. Abrir Storage:**
- Verificar erro
- Feedback ao jogador

---

## 🔥 Sistema Avançado: Guild Storage com Logs Completos

Agora vamos criar um sistema PROFISSIONAL com logs detalhados:

### Por Que Logs São Importantes?

```
SEM LOGS:
Itens somem do storage
    ↓
"Quem pegou minhas 100 White Potions?"
    ↓
Ninguém sabe
    ↓
Desconfiança na guild ❌

COM LOGS:
Sistema registra tudo
    ↓
"Logs: Player X pegou 100 White Potions em 27/12/2025 15:30"
    ↓
Transparência
    ↓
Confiança na guild ✅
```

### Estrutura SQL para Logs:

```sql
-- Criar tabela de logs no MySQL
CREATE TABLE IF NOT EXISTS `guild_storage_log` (
  `id` INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `guild_id` INT NOT NULL,
  `char_id` INT NOT NULL,
  `char_name` VARCHAR(30) NOT NULL,
  `action` VARCHAR(20) NOT NULL,
  `item_id` INT DEFAULT 0,
  `item_name` VARCHAR(50) DEFAULT '',
  `amount` INT DEFAULT 0,
  `timestamp` INT NOT NULL,
  INDEX `idx_guild` (`guild_id`),
  INDEX `idx_time` (`timestamp`)
) ENGINE=MyISAM;
```

**Explicação dos Campos:**
- `id`: Identificador único do log
- `guild_id`: Qual guild
- `char_id`: ID do personagem
- `char_name`: Nome (para fácil leitura)
- `action`: O que fez (OPEN, DEPOSIT, WITHDRAW)
- `item_id`: ID do item (se aplicável)
- `item_name`: Nome do item (legível)
- `amount`: Quantidade
- `timestamp`: Quando aconteceu

### NPC Completo com Logs:

```javascript
//═══════════════════════════════════════════════════════════
// GUILD STORAGE AVANÇADO COM LOGS
//═══════════════════════════════════════════════════════════

prontera,155,190,4	script	Advanced Guild Storage	4_M_MANAGER	{
	
	.@guild_id = getcharid(2);
	
	if (.@guild_id == 0) {
		mes "[Advanced Storage]";
		mes "Apenas membros de guild!";
		close;
	}
	
	// ────────────────────────────────────
	// MENU PRINCIPAL
	// ────────────────────────────────────
	
	mes "[Advanced Storage]";
	mes "^0000FF" + getguildname(.@guild_id) + "^000000";
	mes "════════════════════";
	mes " ";
	mes "O que deseja fazer?";
	next;
	
	switch (select("Abrir Storage:Ver Logs Recentes:Ver Minhas Ações:Ver Estatísticas:Cancelar")) {
		case 1: goto L_OpenStorage;
		case 2: goto L_ViewLogs;
		case 3: goto L_MyActions;
		case 4: goto L_Statistics;
		case 5: close;
	}

// ════════════════════════════════════════════════════════
// OPÇÃO 1: ABRIR STORAGE
// ════════════════════════════════════════════════════════

L_OpenStorage:
	// Verificar permissão
	if (!guild_has_permission(.@guild_id, 0x02)) {
		mes "[Advanced Storage]";
		mes "^FF0000Sem permissão!^000000";
		mes " ";
		mes "Você precisa de permissão";
		mes "de usar o guild storage.";
		close;
	}
	
	mes "[Advanced Storage]";
	mes "Abrindo guild storage...";
	mes " ";
	mes "^FFD700Avisos:^000000";
	mes "• Suas ações serão registradas";
	mes "• Não pegue itens sem avisar";
	mes "• Organize após usar";
	close2;
	
	// ────────────────────────────────────
	// REGISTRAR ACESSO NOS LOGS
	// ────────────────────────────────────
	
	// Montar query SQL
	.@query$ = "INSERT INTO guild_storage_log " +
	            "(guild_id, char_id, char_name, action, timestamp) " +
	            "VALUES (" +
	            .@guild_id + ", " +
	            getcharid(0) + ", '" +
	            escape_sql(strcharinfo(0)) + "', " +
	            "'OPEN', " +
	            gettimetick(2) + ")";
	
	// Executar query
	query_sql(.@query$);
	
	// Abrir storage
	if (guildopenstorage() == 0) {
		dispbottom "Erro ao abrir storage!";
	}
	
	end;

// ════════════════════════════════════════════════════════
// OPÇÃO 2: VER LOGS RECENTES
// ════════════════════════════════════════════════════════

L_ViewLogs:
	mes "[Logs Recentes]";
	mes "Últimos 15 acessos:";
	mes "════════════════════";
	mes " ";
	
	// Query SQL para pegar últimos logs
	.@query$ = "SELECT char_name, action, FROM_UNIXTIME(timestamp) " +
	            "FROM guild_storage_log " +
	            "WHERE guild_id = " + .@guild_id + " " +
	            "ORDER BY timestamp DESC " +
	            "LIMIT 15";
	
	// Executar query
	.@rows = query_sql(.@query$, .@names$, .@actions$, .@times$);
	
	if (.@rows == 0) {
		mes "^FF0000Nenhum log ainda!^000000";
		mes " ";
		mes "Os logs aparecerão aqui quando";
		mes "membros acessarem o storage.";
		close;
	}
	
	// Exibir logs
	for (.@i = 0; .@i < .@rows; .@i++) {
		// Formatar ação
		switch (.@actions$[.@i]) {
			case "OPEN":
				.@action_text$ = "^0000FFAbriu^000000";
				break;
			case "DEPOSIT":
				.@action_text$ = "^00FF00Depositou^000000";
				break;
			case "WITHDRAW":
				.@action_text$ = "^FF0000Retirou^000000";
				break;
			default:
				.@action_text$ = .@actions$[.@i];
		}
		
		mes "• " + .@names$[.@i] + " - " + .@action_text$;
		mes "  " + .@times$[.@i];
		
		if (.@i < .@rows - 1) mes " ";
	}
	
	next;
	
	mes "[Logs Recentes]";
	mes "Estes são os últimos 15 acessos.";
	mes " ";
	mes "Para ver logs completos,";
	mes "fale com o Guild Master.";
	close;

// ════════════════════════════════════════════════════════
// OPÇÃO 3: VER MINHAS AÇÕES
// ════════════════════════════════════════════════════════

L_MyActions:
	mes "[Minhas Ações]";
	mes "Seus últimos 10 acessos:";
	mes "════════════════════";
	mes " ";
	
	// Query apenas das ações deste jogador
	.@query$ = "SELECT action, FROM_UNIXTIME(timestamp) " +
	            "FROM guild_storage_log " +
	            "WHERE guild_id = " + .@guild_id + " " +
	            "AND char_id = " + getcharid(0) + " " +
	            "ORDER BY timestamp DESC " +
	            "LIMIT 10";
	
	.@rows = query_sql(.@query$, .@actions$, .@times$);
	
	if (.@rows == 0) {
		mes "Você ainda não acessou";
		mes "o guild storage!";
		close;
	}
	
	// Exibir
	for (.@i = 0; .@i < .@rows; .@i++) {
		mes "• " + .@actions$[.@i];
		mes "  " + .@times$[.@i];
		if (.@i < .@rows - 1) mes " ";
	}
	
	next;
	
	mes "[Minhas Ações]";
	mes "Total de acessos: ^0000FF" + .@rows + "^000000";
	close;

// ════════════════════════════════════════════════════════
// OPÇÃO 4: VER ESTATÍSTICAS
// ════════════════════════════════════════════════════════

L_Statistics:
	mes "[Estatísticas]";
	mes "Guild: " + getguildname(.@guild_id);
	mes "════════════════════";
	mes " ";
	
	// Total de acessos
	.@query1$ = "SELECT COUNT(*) FROM guild_storage_log WHERE guild_id = " + .@guild_id;
	query_sql(.@query1$, .@total_access);
	
	mes "Total de acessos: ^0000FF" + .@total_access + "^000000";
	
	// Membro mais ativo
	.@query2$ = "SELECT char_name, COUNT(*) as count " +
	             "FROM guild_storage_log " +
	             "WHERE guild_id = " + .@guild_id + " " +
	             "GROUP BY char_name " +
	             "ORDER BY count DESC " +
	             "LIMIT 1";
	
	if (query_sql(.@query2$, .@top_name$, .@top_count) > 0) {
		mes "Membro mais ativo: ^FFD700" + .@top_name$ + "^000000";
		mes "  (" + .@top_count + " acessos)";
	}
	
	// Acessos hoje
	.@query3$ = "SELECT COUNT(*) " +
	             "FROM guild_storage_log " +
	             "WHERE guild_id = " + .@guild_id + " " +
	             "AND timestamp >= UNIX_TIMESTAMP(CURDATE())";
	
	query_sql(.@query3$, .@today_count);
	
	mes "Acessos hoje: ^00FF00" + .@today_count + "^000000";
	
	close;
}
```

---

## 📊 Explicação do Sistema de Logs

### Como os Logs Funcionam?

**1. Ao Abrir Storage:**
```
Jogador clica em "Abrir Storage"
    ↓
Sistema registra no banco:
  - ID da guild
  - ID do jogador
  - Nome do jogador
  - Ação: "OPEN"
  - Timestamp atual
    ↓
Storage abre normalmente
```

**2. Ao Consultar Logs:**
```
Jogador clica em "Ver Logs"
    ↓
Sistema busca no banco:
  - Últimos 15 registros
  - Da guild deste jogador
  - Ordenados por data
    ↓
Exibe em formato legível
```

### Queries SQL Explicadas:

**Query de Inserção:**
```sql
INSERT INTO guild_storage_log 
(guild_id, char_id, char_name, action, timestamp)
VALUES (12345, 67890, 'PlayerName', 'OPEN', 1735363200)
```

**Query de Leitura:**
```sql
SELECT char_name, action, FROM_UNIXTIME(timestamp)
FROM guild_storage_log
WHERE guild_id = 12345
ORDER BY timestamp DESC
LIMIT 15
```

**Query de Estatísticas:**
```sql
SELECT COUNT(*) 
FROM guild_storage_log 
WHERE guild_id = 12345
```

---

## ⚠️ Problemas Comuns e Soluções

### Problema 1: "Erro ao abrir storage"

**Causa:** Jogador não tem permissão OU guild não tem storage ativo.

**Solução:**
```javascript
// Verificar ANTES de tentar abrir
if (!guild_has_permission(.@guild_id, 0x02)) {
	mes "Sem permissão!";
	close;
}

// Tentar abrir e verificar retorno
if (guildopenstorage() == 0) {
	// Falhou!
	mes "Erro! Contate um GM.";
}
```

### Problema 2: Logs não salvam

**Causa:** Tabela não existe OU query com erro.

**Solução:**
```javascript
// Sempre usar escape_sql para nomes
.@name$ = escape_sql(strcharinfo(0));

// Verificar se query funcionou
if (!query_sql(.@query$)) {
	debugmes "Erro na query SQL!";
	debugmes .@query$;
}
```

### Problema 3: Jogador não vê suas permissões

**Causa:** Sistema de permissões não está claro.

**Solução:**
```javascript
// Exibir claramente
mes "Suas permissões:";

if (guild_has_permission(.@guild_id, 0x01)) {
	mes "✓ Guild Master (tudo)";
}
if (guild_has_permission(.@guild_id, 0x02)) {
	mes "✓ Usar Guild Storage";
}
// etc...
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ O que é Guild Storage e por que existe  
✅ Diferenças entre storage pessoal e de guild  
✅ Sistema de permissões (guild_has_permission)  
✅ Como abrir guild storage (guildopenstorage)  
✅ Criar NPC básico com verificações  
✅ Sistema avançado com logs SQL  
✅ Registrar acessos automaticamente  
✅ Consultar logs e estatísticas  
✅ Resolver problemas comuns  

---

## 🔜 Próxima Aula

Na próxima aula: **Guild Skills e Buffs** - habilidades de guild e benefícios para membros!

---

**[→ Próxima Aula: Guild Skills e Buffs](aula-02-guild-skills.md)**

[← Voltar ao Módulo](README.md)

