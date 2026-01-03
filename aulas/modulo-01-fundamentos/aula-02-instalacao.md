# Aula 02: Instalação e Configuração do Ambiente

## 🎯 Objetivo da Aula

Transformar seu computador em um ambiente completo de desenvolvimento rAthena, com servidor funcional e pronto para testar seus scripts.

**Duração estimada:** 2 horas  
**Nível:** Iniciante  
**Tipo:** Prática (hands-on)

---

## 📖 Por Que Isso Importa?

Imagine que você quer aprender a cozinhar. Você pode ler receitas o dia todo, mas até montar sua cozinha (fogão, panelas, ingredientes), **você não cozinha de verdade**.

Esta aula é **montar sua cozinha de desenvolvimento**:
- Servidor = Seu "fogão"
- Database = Sua "geladeira" (armazena ingredientes)
- Cliente = Seu "prato" (onde você vê o resultado)
- Scripts = Suas "receitas"

### Analogia do Mundo Real

Pense em um **laboratório de ciências**:

```
LABORATÓRIO:                 DESENVOLVIMENTO RATHENA:
├─ Bancada                   ├─ Servidor rAthena
├─ Equipamentos              ├─ MySQL Database
├─ Microscópio               ├─ Cliente RO
├─ Reagentes                 ├─ Editor de código
└─ Caderno de anotações      └─ Git (versionamento)
```

Sem o laboratório montado, você não experimenta. Sem o ambiente configurado, você não programa!

---

## 💡 Visão Geral do Processo

### Roadmap Completo

```
┌────────────────────────────────────────┐
│  PASSO 1: Pré-requisitos               │
│  ├─ Git                                │
│  ├─ Visual Studio (Windows) ou GCC    │
│  └─ MySQL                              │
└────────────────────────────────────────┘
           ↓
┌────────────────────────────────────────┐
│  PASSO 2: Baixar rAthena               │
│  └─ Clone do GitHub                    │
└────────────────────────────────────────┘
           ↓
┌────────────────────────────────────────┐
│  PASSO 3: Configurar MySQL             │
│  ├─ Criar database                     │
│  ├─ Criar usuário                      │
│  └─ Importar estrutura SQL             │
└────────────────────────────────────────┘
           ↓
┌────────────────────────────────────────┐
│  PASSO 4: Configurar rAthena           │
│  ├─ Conexão com database               │
│  ├─ Nome do servidor                   │
│  └─ Portas de comunicação              │
└────────────────────────────────────────┘
           ↓
┌────────────────────────────────────────┐
│  PASSO 5: Compilar                     │
│  └─ Gerar executáveis                  │
└────────────────────────────────────────┘
           ↓
┌────────────────────────────────────────┐
│  PASSO 6: Executar Servidores          │
│  ├─ login-server                       │
│  ├─ char-server                        │
│  └─ map-server                         │
└────────────────────────────────────────┘
           ↓
┌────────────────────────────────────────┐
│  PASSO 7: Configurar Cliente           │
│  └─ Conectar ao servidor local         │
└────────────────────────────────────────┘
           ↓
┌────────────────────────────────────────┐
│  PASSO 8: Criar Conta GM               │
│  └─ Acesso administrativo              │
└────────────────────────────────────────┘
           ↓
┌────────────────────────────────────────┐
│  PASSO 9: Primeiro NPC de Teste        │
│  └─ Validar que tudo funciona!         │
└────────────────────────────────────────┘
           ↓
        ✅ PRONTO!
```

Parece muito? Vamos passo a passo, com capturas e solução de problemas!

---

## 🔧 PASSO 1: Instalar Pré-requisitos

### Para Windows

**1.1 - Git for Windows**

```
O QUE É: Sistema de controle de versão
POR QUE PRECISA: Baixar e atualizar rAthena

DOWNLOAD: https://git-scm.com/download/win

INSTALAÇÃO:
1. Execute o instalador
2. Deixe opções padrão
3. Clique "Next" até finalizar

TESTAR:
Abra cmd e digite: git --version
Saída esperada: git version 2.43.0 (ou similar)
```

**1.2 - Visual Studio 2022 Community**

```
O QUE É: IDE e compilador C++
POR QUE PRECISA: Compilar código-fonte do rAthena

DOWNLOAD: https://visualstudio.microsoft.com/downloads/

INSTALAÇÃO:
1. Execute o instalador
2. Selecione "Desktop development with C++"
3. Na direita, marque:
   ✓ MSVC v143
   ✓ Windows 10 SDK
   ✓ C++ CMake tools
4. Clique "Install" (~4GB download)

TEMPO: 15-30 minutos
```

**1.3 - MySQL Server 8.0**

```
O QUE É: Sistema de banco de dados
POR QUE PRECISA: Armazenar contas, chars, itens

DOWNLOAD: https://dev.mysql.com/downloads/installer/

INSTALAÇÃO:
1. Baixe "mysql-installer-community-8.0.XX.X.msi"
2. Execute o instalador
3. Escolha "Developer Default"
4. Next → Next → Execute (baixa componentes)
5. Na tela "Accounts and Roles":
   Root Password: ragnarok
   (ANOTE ISSO!)
6. Next → Execute → Finish

COMPONENTES INSTALADOS:
✓ MySQL Server
✓ MySQL Workbench (GUI)
✓ MySQL Shell
```

### Para Linux (Ubuntu/Debian)

```bash
# Atualizar sistema
sudo apt-get update && sudo apt-get upgrade -y

# Instalar dependências
sudo apt-get install -y \
    git \
    make \
    gcc \
    g++ \
    libmysqlclient-dev \
    zlib1g-dev \
    libpcre3-dev \
    mysql-server

# Testar instalação
git --version
gcc --version
mysql --version
```

---

## 📥 PASSO 2: Baixar rAthena

### Via Git (Recomendado)

**Windows:**

```bash
# Abra Git Bash (Iniciar → Git Bash)

# Navegue para onde quer instalar
cd C:/Users/SeuUsuario/Documents

# Clone o repositório
git clone https://github.com/rathena/rathena.git

# Entre na pasta
cd rathena
```

**Linux:**

```bash
# Escolha um diretório
cd ~/

# Clone
git clone https://github.com/rathena/rathena.git
cd rathena
```

### Vantagens do Git

```
✓ FÁCIL DE ATUALIZAR:
  git pull

✓ CONTROLE DE VERSÃO:
  Voltar para versão anterior se algo quebrar

✓ CONTRIBUIR:
  Enviar melhorias para o projeto
```

### Download Direto (Alternativa)

Se não quiser usar Git:

1. Vá para: https://github.com/rathena/rathena
2. Clique em "Code" → "Download ZIP"
3. Extraia em `C:/rathena/`

**Desvantagem:** Atualizar requer baixar tudo novamente.

---

## 🗄️ PASSO 3: Configurar MySQL

### 3.1 - Criar Database

**Via MySQL Workbench (Windows):**

```
1. Abra MySQL Workbench
2. Conecte ao servidor local
   (clique na conexão "Local instance MySQL80")
3. Digite a senha: ragnarok
4. No menu: Database → Create Schema
5. Nome: ragnarok
6. Clique "Apply"
```

**Via Linha de Comando:**

```bash
# Abra MySQL Shell ou cmd
mysql -u root -p

# Digite a senha: ragnarok

# No prompt mysql>, execute:
CREATE DATABASE ragnarok;
exit;
```

### 3.2 - Criar Usuário

```sql
# Conecte ao MySQL
mysql -u root -p

# Execute estes comandos:
CREATE USER 'ragnarok'@'localhost' IDENTIFIED BY 'ragnarok';
GRANT ALL PRIVILEGES ON ragnarok.* TO 'ragnarok'@'localhost';
FLUSH PRIVILEGES;
exit;
```

**O que fizemos:**

```
Usuario: ragnarok
Senha: ragnarok
Permissões: Tudo no database 'ragnarok'
```

### 3.3 - Importar Estrutura SQL

O rAthena vem com arquivos SQL que criam todas as tabelas necessárias.

**Localização:** `rathena/sql-files/`

```bash
# Navegue para pasta do rAthena
cd C:/rathena  # ou ~/rathena no Linux

# Importe cada arquivo
mysql -u ragnarok -p ragnarok < sql-files/main.sql
mysql -u ragnarok -p ragnarok < sql-files/logs.sql
mysql -u ragnarok -p ragnarok < sql-files/item_db.sql
mysql -u ragnarok -p ragnarok < sql-files/item_db_re.sql
mysql -u ragnarok -p ragnarok < sql-files/mob_db.sql
mysql -u ragnarok -p ragnarok < sql-files/mob_db_re.sql

# Senha: ragnarok (quando solicitar)
```

**Via MySQL Workbench:**

```
1. File → Open SQL Script
2. Selecione sql-files/main.sql
3. Clique no raio (Execute)
4. Repita para cada arquivo .sql
```

### Verificar Sucesso

```sql
mysql -u ragnarok -p ragnarok

# No prompt:
SHOW TABLES;

# Saída esperada (parcial):
+----------------------+
| Tables_in_ragnarok   |
+----------------------+
| login                |
| char                 |
| inventory            |
| guild                |
| party                |
... (60+ tabelas)
+----------------------+
```

✅ Se vê tabelas, sucesso!

---

## ⚙️ PASSO 4: Configurar rAthena

Agora vamos dizer ao rAthena como conectar ao MySQL.

### 4.1 - Conexão com Database

**Arquivo:** `conf/import/inter_conf.txt`

```ini
// ════════════════════════════════════════
// CONFIGURAÇÃO DE BANCO DE DADOS
// ════════════════════════════════════════

// Conexão principal
sql.db_hostname: 127.0.0.1
sql.db_port: 3306
sql.db_username: ragnarok
sql.db_password: ragnarok
sql.db_database: ragnarok

// Log database (mesmas configurações)
log_db_hostname: 127.0.0.1
log_db_port: 3306
log_db_username: ragnarok
log_db_password: ragnarok
log_db_database: ragnarok
```

**Explicação:**

```
127.0.0.1 = localhost (seu PC)
3306 = porta padrão do MySQL
ragnarok = usuário que criamos
ragnarok = senha que definimos
ragnarok = nome do database
```

### 4.2 - Configuração do Char Server

**Arquivo:** `conf/import/char_conf.txt`

```ini
// Nome do servidor (aparece no cliente)
server_name: MeuServidor

// Posição inicial de novos chars
start_point: new_1-1,53,111:new_2-1,53,111:new_3-1,53,111

// Permitir criação de chars
max_char_num: 9

// Taxa de experiência
exp_rate: 100
job_exp_rate: 100
```

### 4.3 - Configuração do Map Server

**Arquivo:** `conf/import/map_conf.txt`

```ini
// Comunicação com Char Server
userid: s1
passwd: p1

// Porta do Map Server
map_port: 5121

// Server name (deve ser igual ao char_conf.txt)
server_name: MeuServidor
```

**Por que estas configurações?**

```
userid/passwd: Segurança entre servidores
               (login ↔ char ↔ map)

map_port: Onde o cliente se conecta
          (padrão 5121)

server_name: DEVE ser IDÊNTICO em char_conf
             e map_conf, senão não conecta!
```

---

## 🔨 PASSO 5: Compilar

### Windows - Via Visual Studio

```
1. Navegue para pasta do rAthena
2. Abra o arquivo: rAthena.sln
   (Visual Studio abrirá automaticamente)

3. No topo da janela:
   Altere "Debug" para → "Release"
   Altere "x86" para → "x64"

4. Menu: Build → Build Solution
   Ou pressione: Ctrl + Shift + B

5. Aguarde compilação (~5-10 minutos)

6. Verifique na pasta raiz:
   ✓ login-server.exe
   ✓ char-server.exe
   ✓ map-server.exe
```

**Durante a compilação você verá:**

```
1>------ Build started: Project: login-server ------
2>------ Build started: Project: char-server ------
3>------ Build started: Project: map-server ------

... (muitas linhas) ...

========== Build: 3 succeeded, 0 failed ==========
```

✅ **"3 succeeded"** = Sucesso!

### Linux - Via Make

```bash
cd ~/rathena

# Configurar
./configure

# Limpar compilações antigas (se houver)
make clean

# Compilar tudo
make server

# Aguarde ~5-10 minutos

# Verificar arquivos gerados
ls -lh login-server char-server map-server
```

**Saída esperada:**

```
-rwxr-xr-x 1 user user 2.1M login-server
-rwxr-xr-x 1 user user 3.4M char-server
-rwxr-xr-x 1 user user 8.9M map-server
```

---

## 🚀 PASSO 6: Executar Servidores

### Windows

**Método 1: 3 Janelas de CMD**

```bash
# Janela 1 - Login Server
cd C:\rathena
login-server.exe

# Janela 2 - Char Server
cd C:\rathena
char-server.exe

# Janela 3 - Map Server
cd C:\rathena
map-server.exe
```

**Método 2: Arquivo .bat (automatizado)**

Crie `start-server.bat` na pasta rAthena:

```batch
@echo off
title Login Server
start "Login Server" login-server.exe
timeout /t 2
start "Char Server" char-server.exe
timeout /t 2
start "Map Server" map-server.exe
```

Agora basta dar duplo-clique em `start-server.bat`!

### Linux

**Método 1: Terminais Separados**

```bash
# Terminal 1
cd ~/rathena
./login-server

# Terminal 2
cd ~/rathena
./char-server

# Terminal 3
cd ~/rathena
./map-server
```

**Método 2: Screen/Tmux (Background)**

```bash
# Com screen
screen -dmS login ./login-server
screen -dmS char ./char-server
screen -dmS map ./map-server

# Ver logs
screen -r login  # Ctrl+A+D para sair
```

### Saídas Esperadas

**Login Server:**

```
[Status]: Server is 'ready' and listening on port 6900.
```

**Char Server:**

```
[Status]: The char-server is ready (Server is listening on the port 6121).
```

**Map Server:**

```
[Status]: Server is 'ready' and listening on port 5121.
[Status]: Loaded 1355 maps.
```

✅ Se vê estas mensagens, está funcionando!

---

## 🎮 PASSO 7: Configurar Cliente

### Baixar Cliente RO

Você precisa de um cliente Ragnarok Online. Opções:

```
OPÇÃO 1: kRO (Korean Ragnarok Official)
✓ Compatível com rAthena
✓ Atualizações frequentes
✗ Textos em coreano (irrelevante para testes)

OPÇÃO 2: iRO (International RO)
✓ Textos em inglês
✓ Estável
✗ Pode ser mais antigo

OPÇÃO 3: Cliente customizado de servidor
✓ Já vem configurado
✓ Pode ter recursos extras
```

**Para aprendizado, qualquer um serve!**

### Configurar clientinfo.xml

**Localização:** `data/clientinfo.xml` (dentro da pasta do cliente)

```xml
<?xml version="1.0" encoding="euc-kr"?>
<clientinfo>
    <servicetype>korea</servicetype>
    <servertype>primary</servertype>
    <connection>
        <display>MeuServidor</display>
        <address>127.0.0.1</address>
        <port>6900</port>
        <version>55</version>
        <langtype>1</langtype>
    </connection>
</clientinfo>
```

**Campos importantes:**

```
display: Nome que aparece na tela
address: 127.0.0.1 (local) ou IP do servidor
port: 6900 (Login Server)
version: Deixe 55 (compatível com maioria)
```

### Patchear Cliente (se necessário)

Alguns clientes precisam de patches. Use **NEMO Patcher**:

```
DOWNLOAD: https://github.com/MStr3am/NEMO

PATCHES ESSENCIAIS:
✓ Disable Packet Encryption
✓ Use Custom Window Title
✓ Ignore Missing Palette Files
✓ Remove Gravity Ads
✓ Extend Chat Box
```

---

## 👤 PASSO 8: Criar Conta GM

### Via SQL (Recomendado)

```sql
# Conecte ao MySQL
mysql -u ragnarok -p ragnarok

# Crie conta admin
INSERT INTO login (userid, user_pass, sex, group_id) 
VALUES ('admin', 'admin', 'M', 99);

# Confirme
SELECT * FROM login WHERE userid = 'admin';

exit;
```

**O que criamos:**

```
Usuário: admin
Senha: admin
Sexo: M (Male)
GM Level: 99 (acesso total)
```

### Níveis de GM

```
LEVEL 0: Player normal
LEVEL 1-9: Helper (comandos básicos)
LEVEL 10-49: Moderator (kick, jail)
LEVEL 50-98: GM (spawn, item)
LEVEL 99: Admin (tudo!)
```

---

## ✅ PASSO 9: Teste Final

### 9.1 - Conectar ao Servidor

```
1. Execute os 3 servidores (login, char, map)
2. Execute o cliente RO
3. Na tela de login:
   Usuário: admin
   Senha: admin
4. Clique "Connect"
```

Se conectar → ✅ Sucesso!

### 9.2 - Criar Personagem

```
1. Clique "Create"
2. Escolha:
   - Nome do char
   - Estilo de cabelo/cor
   - Sexo
3. Clique "OK"
4. Entre no jogo
```

### 9.3 - Testar Comandos GM

```
Digite no chat (abra com Enter):

@go 0           → Ir para Prontera
@item 501 10    → 10x Red Potion
@blvl 99        → Level 99
@jlvl 50        → Job level 50
@reloadscript   → Recarregar scripts
@commands       → Ver todos comandos
```

Se os comandos funcionam → ✅ Você é GM!

### 9.4 - Criar NPC de Teste

**Arquivo:** `npc/custom/teste.txt`

```javascript
prontera,150,150,4	script	MeuPrimeiroNPC	1_M_01	{
	mes "[Teste]";
	mes "Olá, ^0000FF" + strcharinfo(0) + "^000000!";
	mes " ";
	mes "Se você está vendo isso,";
	mes "seu servidor está 100% funcional!";
	close;
}
```

**Carregar o script:**

1. Edite `npc/scripts_custom.conf`
2. Adicione a linha:
   ```
   npc: npc/custom/teste.txt
   ```
3. Salve
4. No jogo, digite: `@reloadscript`
5. Vá para Prontera (150,150)
6. Clique no NPC

Se ele aparecer e falar → 🎉 **TUDO FUNCIONANDO!**

---

## ⚠️ Troubleshooting

### Erro: "Can't connect to MySQL"

**Causa:** MySQL não está rodando ou configuração errada.

**Solução:**

```
1. Verifique se MySQL está ativo:
   Windows: Services.msc → MySQL80 → Started
   Linux: sudo systemctl status mysql

2. Teste conexão manual:
   mysql -u ragnarok -p
   (senha: ragnarok)

3. Confira inter_conf.txt:
   - IP correto (127.0.0.1)
   - Usuário/senha corretos
```

### Erro: "Address already in use"

**Causa:** Porta já está sendo usada por outro processo.

**Solução:**

```
Windows:
netstat -ano | findstr :6900
taskkill /PID <número> /F

Linux:
netstat -tulpn | grep 6900
kill -9 <PID>
```

### Erro: "Failed to connect to server"

**Causa:** clientinfo.xml incorreto ou servidor não rodando.

**Solução:**

```
1. Confirme que login-server está ativo
2. Verifique clientinfo.xml:
   - IP: 127.0.0.1
   - Port: 6900
3. Firewall pode estar bloqueando
```

### Erro: "Parse error" ao carregar NPC

**Causa:** Sintaxe incorreta no script.

**Solução:**

```
1. Verifique TABs vs espaços na linha top-level
2. Confira chaves {} balanceadas
3. Ponto-e-vírgula ; no fim das linhas
4. Veja console do map-server para detalhes
```

### NPC não aparece no jogo

**Causa:** Arquivo não carregado ou coordenadas erradas.

**Checklist:**

```
✓ Arquivo está em scripts_custom.conf?
✓ Usou @reloadscript?
✓ Coordenadas estão dentro do mapa?
✓ Sem erros no console do map-server?
```

---

## 📚 Resumo da Aula

Você completou:

✅ Instalou todos os pré-requisitos  
✅ Baixou rAthena do GitHub  
✅ Configurou MySQL (database, usuário, tabelas)  
✅ Editou arquivos de configuração  
✅ Compilou os servidores  
✅ Executou login/char/map servers  
✅ Configurou cliente RO  
✅ Criou conta GM  
✅ Testou comandos in-game  
✅ Criou e carregou primeiro NPC  

**Você agora tem um ambiente completo de desenvolvimento!** 🎉

---

## 🔗 Próximos Passos

**Próxima Aula:** Estrutura de Arquivos e Carregamento de Scripts

Você aprenderá:
- Como o rAthena organiza arquivos
- Onde colocar seus scripts
- Sistema de configuração avançado
- Git workflow para scripts

**Prepare-se para:** Explorar a estrutura interna do rAthena

---

**[→ Próxima Aula: Estrutura de Arquivos](aula-03-estrutura-arquivos.md)**

[← Aula Anterior](aula-01-introducao.md) | [Voltar ao Módulo](README.md)
