# Aula 03: Estrutura de Arquivos e Carregamento de Scripts

## 🎯 Objetivo da Aula

Dominar a organização interna do rAthena e entender como scripts são carregados, permitindo trabalhar de forma profissional e organizada.

**Duração estimada:** 1h 30min  
**Nível:** Iniciante  
**Tipo:** Teórica/Prática

---

## 📖 Por Que Isso Importa?

Imagine que você chegou em uma biblioteca gigantesca sem saber onde estão os livros. Você pode até encontrar o que precisa... eventualmente. Mas se você entende o sistema de organização (ficção em A, história em B, etc.), **você navega 10x mais rápido**.

O rAthena tem **centenas de arquivos**. Entender a estrutura é a diferença entre:
- ❌ "Onde diabos eu coloco meu script??"
- ✅ "Ah, scripts customizados vão em `npc/custom/`, registro em `scripts_custom.conf`!"

### Analogia do Mundo Real

Pense no rAthena como uma **cidade**:

```
🏢 conf/ = Prefeitura (regulamentos e leis)
📚 db/ = Biblioteca (informações de referência)
🏘️ npc/ = Bairros residenciais (onde vivem os NPCs)
💾 sql-files/ = Cartório (registros permanentes)
🏗️ src/ = Fundação da cidade (estrutura base)
```

Você não constrói casas (scripts) na prefeitura! Vai para o bairro certo (`npc/custom/`).

---

## 💡 Estrutura Completa de Diretórios

### Visão Geral

```
rathena/
├── conf/           📋 Configurações
├── db/             📚 Databases
├── npc/            🎭 Scripts (NOSSO FOCO!)
├── sql-files/      💾 Estruturas SQL
├── src/            ⚙️ Código C++
├── tools/          🔧 Ferramentas auxiliares
└── 3rdparty/       📦 Bibliotecas externas
```

### conf/ - Configurações do Servidor

```
conf/
├── import/                    ← SUAS customizações!
│   ├── inter_conf.txt        ← Conexão MySQL
│   ├── char_conf.txt         ← Config do Char Server
│   └── map_conf.txt          ← Config do Map Server
│
├── battle/                    ← Regras de combate
│   ├── battle.conf           ← Dano, HP, SP
│   ├── skill.conf            ← Skills
│   ├── items.conf            ← Itens
│   └── ... (40+ arquivos!)
│
├── login_athena.conf          ← Login Server
├── char_athena.conf           ← Char Server
└── map_athena.conf            ← Map Server
```

**REGRA DE OURO:**

```
❌ NUNCA edite arquivos na raiz de conf/
✅ SEMPRE edite em conf/import/

POR QUÊ?
- Facilita atualizar rAthena (git pull)
- Suas mudanças não são sobrescritas
- import/ tem prioridade sobre configs padrão
```

**Como funciona:**

```
1. Servidor lê battle/battle.conf
   base_exp_rate: 100

2. Depois lê import/battle_conf.txt
   base_exp_rate: 1000

3. Resultado final: 1000 (import vence!)
```

### db/ - Databases

```
db/
├── import/              ← Seus items/mobs customizados
│   ├── item_db.yml
│   └── mob_db.yml
│
├── item_db.yml          ← 10,000+ itens
├── item_db2.yml         ← Itens adicionais
├── mob_db.yml           ← Todos os monstros
├── skill_db.yml         ← Todas as skills
├── quest_db.yml         ← Quest log
└── ... (100+ arquivos)
```

**Formato:** YAML (fácil de ler)

```yaml
# Exemplo de item
- Id: 501
  AegisName: Red_Potion
  Name: Red Potion
  Type: Healing
  Buy: 50
  Weight: 70
  Script: |
    itemheal rand(45,65),0;
```

### npc/ - Scripts (⭐ NOSSO TERRITÓRIO)

```
npc/
├── scripts_main.conf          ← Carrega scripts oficiais
├── scripts_custom.conf        ← CARREGA SEUS SCRIPTS!
│
├── custom/                    ← SEUS NPCS AQUI!
│   ├── healer.txt
│   ├── warper.txt
│   └── events/
│
├── pre-re/                    ← Scripts Pre-Renewal
│   ├── cities/
│   ├── quests/
│   └── merchants/
│
├── re/                        ← Scripts Renewal
│   └── (mesma estrutura)
│
├── warps/                     ← Portais entre mapas
├── merchants/                 ← Lojas
├── quests/                    ← Quests oficiais
├── events/                    ← Eventos
├── guild/                     ← WoE, Guilds
└── ... (20+ categorias)
```

**Estrutura Recomendada para custom/:**

```
npc/custom/
├── npcs/
│   ├── healer.txt
│   ├── warper.txt
│   └── buffer.txt
├── quests/
│   ├── quest_iniciante.txt
│   └── quest_avancada.txt
├── events/
│   ├── pvp_automatico.txt
│   └── boss_spawn.txt
└── systems/
    ├── points_system.txt
    └── ranking.txt
```

### sql-files/ - Estruturas SQL

```
sql-files/
├── main.sql              ← Tabelas principais
├── logs.sql              ← Tabelas de log
├── item_db.sql           ← Items (alternativa a YAML)
├── mob_db.sql            ← Mobs (alternativa a YAML)
└── upgrades/             ← Updates de schema
```

### src/ - Código Fonte C++

```
src/
├── char/                 ← Char Server
├── login/                ← Login Server
├── map/                  ← Map Server
│   ├── script.cpp        ← Motor de scripts!
│   ├── npc.cpp           ← Sistema de NPCs
│   └── ...
├── common/               ← Código compartilhado
└── ...
```

**Você raramente mexe aqui**, mas é bom saber que existe!

---

## 🔄 Como Scripts São Carregados

### Fluxo de Carregamento

```
1. Map Server inicia
        ↓
2. Lê map_athena.conf
        ↓
3. map_athena.conf diz:
   "import: conf/import/map_conf.txt"
        ↓
4. map_conf.txt diz:
   "import: npc/scripts_main.conf"
   "import: npc/scripts_custom.conf"
        ↓
5. scripts_main.conf lista:
   npc: npc/warps/cities/prontera.txt
   npc: npc/merchants/prontera.txt
   ... (centenas de arquivos)
        ↓
6. scripts_custom.conf lista:
   npc: npc/custom/healer.txt
   npc: npc/custom/warper.txt
   ... (SEUS arquivos!)
        ↓
7. Map Server carrega cada arquivo .txt
        ↓
8. Scripts compilados e ativos!
```

### Arquivo scripts_custom.conf

**Localização:** `npc/scripts_custom.conf`

```javascript
// ════════════════════════════════════════
// CUSTOM SCRIPTS
// ════════════════════════════════════════

// NPCs básicos
npc: npc/custom/healer.txt
npc: npc/custom/warper.txt
npc: npc/custom/buffer.txt

// Quests
npc: npc/custom/quests/quest_iniciante.txt
npc: npc/custom/quests/quest_avancada.txt

// Eventos
npc: npc/custom/events/pvp_automatico.txt
npc: npc/custom/events/boss_spawn.txt

// Sistemas
npc: npc/custom/systems/points_system.txt
npc: npc/custom/systems/ranking.txt
```

**Sintaxe:**

```
npc: caminho/para/arquivo.txt

CORRETO:
npc: npc/custom/teste.txt

ERRADO:
npc npc/custom/teste.txt        (falta :)
npc: custom/teste.txt            (falta npc/)
npc: npc\custom\teste.txt        (use /, não \)
```

### Recarregar Scripts

**Durante desenvolvimento**, você vai alterar scripts frequentemente:

```
MÉTODO 1: Comando in-game
@reloadscript

MÉTODO 2: Reiniciar Map Server
Feche e abra map-server.exe

MÉTODO 3: Recarregar arquivo específico
@reloadnpc npc/custom/teste.txt
```

**Comparação:**

```
@reloadscript:
✓ Rápido (poucos segundos)
✓ Players não desconectam
✗ Pode ter bugs em scripts complexos
✗ Variáveis globais resetam

Reiniciar Map Server:
✓ 100% limpo
✓ Sem bugs de reload
✗ Players desconectam
✗ Mais demorado (~30 segundos)
```

**Para desenvolvimento:** Use `@reloadscript`  
**Para produção:** Reinicie o servidor

---

## 📝 Criando Seu Primeiro Script Organizado

### Passo 1: Criar Estrutura de Pastas

```bash
# Navegue para rathena/npc/
cd C:/rathena/npc

# Crie sua estrutura
mkdir custom/meus_npcs
mkdir custom/meus_npcs/cidades
mkdir custom/meus_npcs/quests
mkdir custom/meus_npcs/eventos
```

### Passo 2: Criar Um NPC

**Arquivo:** `npc/custom/meus_npcs/cidades/guia_prontera.txt`

```javascript
//═══════════════════════════════════════════════════════════
// GUIA DE PRONTERA
//═══════════════════════════════════════════════════════════
// Descrição: NPC que fornece informações sobre Prontera
// Autor: Seu Nome
// Versão: 1.0
// Última atualização: 28/12/2025
//═══════════════════════════════════════════════════════════

prontera,150,180,4	script	Guia de Prontera	4_F_KAFRA1	{
	mes "[Guia]";
	mes "Bem-vindo a ^0000FFProntera^000000,";
	mes "a capital de Rune-Midgard!";
	next;
	
	mes "[Guia]";
	mes "Posso te ajudar em algo?";
	next;
	
	switch(select("Onde fica o banco?:Onde fica a loja de armas?:Nada, obrigado")) {
		case 1:
			mes "[Guia]";
			mes "O banco fica ao norte,";
			mes "próximo ao castelo!";
			viewpoint 1, 132, 217, 1, 0x0000FF;
			break;
		case 2:
			mes "[Guia]";
			mes "A loja de armas fica a leste,";
			mes "no mercado!";
			viewpoint 1, 175, 185, 2, 0xFF0000;
			break;
		case 3:
			mes "[Guia]";
			mes "Boa sorte em suas aventuras!";
			break;
	}
	
	close;
}
```

**Anatomia do cabeçalho:**

```javascript
//═══════════════════════════════════════════════════════════
// TÍTULO DO SCRIPT
//═══════════════════════════════════════════════════════════
// Descrição: O que este script faz
// Autor: Quem criou
// Versão: Número da versão (1.0, 1.1, 2.0...)
// Última atualização: Data
//═══════════════════════════════════════════════════════════
```

**Por que fazer cabeçalho?**

```
✓ Você lembra o que o script faz (depois de 6 meses!)
✓ Outros entendem rapidamente
✓ Profissionalismo
✓ Facilita manutenção
```

### Passo 3: Registrar no scripts_custom.conf

**Edite:** `npc/scripts_custom.conf`

```javascript
// ════════════════════════════════════════
// MEUS NPCs
// ════════════════════════════════════════

// Guias de cidades
npc: npc/custom/meus_npcs/cidades/guia_prontera.txt
```

### Passo 4: Testar

```
1. No jogo, digite: @reloadscript
2. Vá para Prontera (150, 180)
3. Clique no NPC
4. Teste todas as opções
```

---

## 🗂️ Boas Práticas de Organização

### 1. Estrutura de Arquivos

```
✓ BOM:
npc/custom/
├── cities/
│   ├── prontera_guia.txt
│   ├── geffen_guia.txt
│   └── payon_guia.txt
├── warpers/
│   ├── warper_cities.txt
│   └── warper_dungeons.txt
└── healers/
    ├── healer_free.txt
    └── healer_premium.txt

✗ RUIM:
npc/custom/
├── script1.txt
├── script2.txt
├── teste.txt
├── npc_novo.txt
└── asdfgh.txt
```

### 2. Nomenclatura de Arquivos

```
✓ BOM:
quest_iniciante_1.txt
warper_cidades.txt
healer_prontera.txt
event_pvp_automatico.txt

✗ RUIM:
q1.txt
warp.txt
heal.txt
pvp.txt
```

**Padrão recomendado:**

```
<tipo>_<nome>_<variante>.txt

Exemplos:
npc_guia_prontera.txt
quest_novice_tutorial.txt
event_halloween_2025.txt
system_points_ranking.txt
```

### 3. Comentários no Código

```javascript
// ✓ BOM: Comentários descritivos
.@cost = 500;  // Custo da cura em Zeny
.@delay = 300;  // Delay de 5 minutos (300 segundos)

// ✗ RUIM: Sem comentários ou óbvios
.@cost = 500;
.@delay = 300;  // define delay
```

### 4. Versionamento

Use Git para controlar versões:

```bash
# Inicializar repositório
git init

# Adicionar arquivos
git add npc/custom/

# Commit
git commit -m "Adicionado Guia de Prontera v1.0"

# Ver histórico
git log
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **Estrutura de diretórios** do rAthena  
✅ **conf/import/** para customizações  
✅ **npc/custom/** para seus scripts  
✅ **Como scripts são carregados** (scripts_custom.conf)  
✅ **Recarregar scripts** com @reloadscript  
✅ **Organização profissional** de arquivos  
✅ **Boas práticas** de nomenclatura e comentários  
✅ **Cabeçalhos** informativos em scripts  

### Checklist de Compreensão

- [ ] Sei onde ficam as configurações do servidor?
- [ ] Entendo a diferença entre conf/ e conf/import/?
- [ ] Sei onde criar meus scripts?
- [ ] Consigo registrar um script em scripts_custom.conf?
- [ ] Sei recarregar scripts sem reiniciar servidor?

Se respondeu SIM para todas → **Próxima aula!** 🎉

---

## 🔗 Próximos Passos

**Próxima Aula:** Ferramentas de Desenvolvimento e Debugging

Você aprenderá:
- Editores de código (VS Code, Notepad++)
- Extensões úteis
- Debugging de scripts
- Console do map-server
- Ferramentas auxiliares

**Prepare-se para:** Instalar editor e configurar ambiente dev

---

**[→ Próxima Aula: Ferramentas de Desenvolvimento](aula-04-ferramentas.md)**

[← Aula Anterior](aula-02-instalacao.md) | [Voltar ao Módulo](README.md)
