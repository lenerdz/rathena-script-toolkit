# Aula 04: Ferramentas de Desenvolvimento e Debugging

## 🎯 Objetivo da Aula

Configurar um ambiente de desenvolvimento profissional com as melhores ferramentas para escrever, testar e debugar scripts rAthena.

**Duração estimada:** 1 hora  
**Nível:** Iniciante  
**Tipo:** Prática

---

## 📖 Por Que Isso Importa?

Imagine tentar construir uma casa com apenas as mãos nuas. Tecnicamente possível? Talvez. Eficiente? De jeito nenhum! 

**Ferramentas certas** =  Trabalho 10x mais rápido + menos erros

### Analogia do Mundo Real

```
CARPINTEIRO:              SCRIPTER:
├─ Martelo                ├─ Editor de código
├─ Serra                  ├─ Syntax highlighting
├─ Trena                  ├─ Auto-complete
├─ Nível                  ├─ Console de erros
└─ Esquadro               └─ Git
```

Você **pode** usar Notepad básico, mas é como cortar madeira com faca de manteiga!

---

## 💡 Editores de Código

### 1. Visual Studio Code (RECOMENDADO) ⭐

```
✓ Gratuito e open-source
✓ Extensões poderosas
✓ Syntax highlighting
✓ Auto-complete inteligente
✓ Git integrado
✓ Terminal embutido
✓ Multi-cursor
✓ Leve e rápido

DOWNLOAD: https://code.visualstudio.com/
```

**Por que VS Code é o melhor?**

```
NOTEPAD:                  VS CODE:
├─ Texto plano            ├─ Cores = fácil ler
├─ Sem auto-complete      ├─ Auto-complete
├─ Sem indicar erros      ├─ Mostra erros
├─ Buscar = Ctrl+F        ├─ Buscar avançado
└─ 1 arquivo por vez      └─ Workspace inteiro
```

### 2. Sublime Text

```
✓ Muito rápido
✓ Interface limpa
✓ Extensões via Package Control
✗ Pago ($99, trial ilimitado)

DOWNLOAD: https://www.sublimetext.com/
```

### 3. Notepad++

```
✓ Gratuito
✓ Leve
✓ Syntax highlighting básico
✗ Menos features que VS Code
✗ Só Windows

DOWNLOAD: https://notepad-plus-plus.org/
```

### 4. Atom (descontinuado)

```
✗ Projeto descontinuado em 2022
✗ Use VS Code (mesmo criador)
```

---

## 🔧 Configurando VS Code para rAthena

### Passo 1: Instalar VS Code

```
1. Baixe: https://code.visualstudio.com/
2. Execute o instalador
3. Marque todas as opções:
   ✓ Add "Open with Code" to context menu
   ✓ Add to PATH
   ✓ Register Code as editor for supported files
4. Install
```

### Passo 2: Abrir Workspace

```
1. Abra VS Code
2. File → Open Folder
3. Selecione: C:\rathena (ou ~/rathena)
4. Clique "Select Folder"
```

Agora você vê toda a estrutura do rAthena na sidebar!

### Passo 3: Extensões Essenciais

**Instalar extensões:**

```
1. Clique no ícone de extensões (quadrados)
   Ou pressione: Ctrl+Shift+X

2. Busque e instale cada uma:
```

#### 3.1 - C/C++ (Microsoft)

```
ID: ms-vscode.cpptools

POR QUÊ: rAthena é escrito em C++
BENEFÍCIOS: 
- Syntax highlighting para .cpp/.h
- Auto-complete de código C
```

#### 3.2 - Better Comments

```
ID: aaron-bond.better-comments

POR QUÊ: Comentários coloridos
BENEFÍCIOS:
// Comentário normal
// ! Alerta vermelho
// ? Questão azul
// TODO: Tarefa amarela
// * Destaque verde
```

#### 3.3 - Bracket Pair Colorizer 2

```
ID: CoenraadS.bracket-pair-colorizer-2

POR QUÊ: Ver pares de { } [ ] ( )
BENEFÍCIOS: Cada par tem cor diferente
```

#### 3.4 - GitLens

```
ID: eamodio.gitlens

POR QUÊ: Super poderes Git
BENEFÍCIOS:
- Ver histórico de mudanças
- Quem editou cada linha
- Comparar versões
```

#### 3.5 - Code Spell Checker

```
ID: streetsidesoftware.code-spell-checker

POR QUÊ: Verificar ortografia
BENEFÍCIOS: Sublinha erros de digitação
```

### Passo 4: Configurações do VS Code

**Abrir settings:** Ctrl+, (vírgula)

**Configurações recomendadas:**

```json
{
  // Tabs vs Spaces
  "editor.insertSpaces": false,
  "editor.detectIndentation": true,
  
  // Visual
  "editor.fontSize": 14,
  "editor.lineNumbers": "on",
  "editor.minimap.enabled": true,
  
  // Auto-save
  "files.autoSave": "afterDelay",
  "files.autoSaveDelay": 1000,
  
  // Encoding (importante!)
  "files.encoding": "utf8",
  
  // Terminal
  "terminal.integrated.fontSize": 12,
  
  // Git
  "git.enableSmartCommit": true,
  "git.confirmSync": false
}
```

**Como aplicar:**

```
1. Ctrl+Shift+P
2. Digite: "Open Settings (JSON)"
3. Cole as configurações acima
4. Salve (Ctrl+S)
```

### Passo 5: Syntax Highlighting para Scripts

VS Code não reconhece `.txt` como código por padrão. Vamos configurar:

**Método 1: Associação Global**

```
1. Ctrl+Shift+P
2. Digite: "Change Language Mode"
3. Selecione: "JavaScript"
4. Clique: "Configure File Association for '.txt'"
5. Selecione: "JavaScript"
```

Agora todos `.txt` em `npc/` terão syntax highlighting JavaScript (similar ao rAthena script)!

**Método 2: Por Arquivo**

```
1. Abra um script .txt
2. Canto inferior direito clique em "Plain Text"
3. Selecione "JavaScript"
```

---

## 🐛 Debugging: Console do Map-Server

### O Que é o Console?

```
Quando map-server.exe está rodando, a janela
mostra TUDO que acontece:

- Scripts carregados
- Erros de parse
- Comandos executados
- Warnings
- Logs customizados
```

### Como Ler o Console

**Mensagens Comuns:**

```
[Status]: Server is ready and listening on port 5121.
→ Servidor iniciou com sucesso!

[Info]: Loading NPC file: npc/custom/teste.txt
→ Carregando seu script

[Warning]: NPC 'MeuNPC' is overriding another NPC.
→ Aviso: NPC duplicado

[Error]: script error in file 'npc/custom/teste.txt'
→ ERRO no seu script!

[Debug]: mes: Olá mundo
→ Comando executado (se debug ativo)
```

### Níveis de Log

**Arquivo:** `conf/map_athena.conf` (ou import)

```ini
// Nível de console
console_silent: 0

// 0 = Mostrar tudo
// 1 = Ocultar [Info]
// 2 = Ocultar [Info] e [Status]
// 3 = Apenas [Error]
```

**Para desenvolvimento:** Use `0` (ver tudo)  
**Para produção:** Use `1` ou `2` (menos poluído)

---

## 🔍 Técnicas de Debugging

### 1. debugmes - Seu Melhor Amigo

```javascript
// Use debugmes para ver valores de variáveis

.@hp = 100;
.@sp = 50;

debugmes "HP: " + .@hp;  // Aparece no console!
debugmes "SP: " + .@sp;

debugmes "Checkpoint 1";  // Saber onde o código chegou
// código...
debugmes "Checkpoint 2";
```

**Saída no console:**

```
[Debug]: HP: 100
[Debug]: SP: 50
[Debug]: Checkpoint 1
[Debug]: Checkpoint 2
```

### 2. dispbottom - Debug In-Game

```javascript
// Mostra mensagem na tela do jogador

.@count = 10;
dispbottom "Valor de count: " + .@count;

// Aparece embaixo da tela (amarelo)
```

### 3. Comentários Estratégicos

```javascript
// ✓ BOM: Comentar blocos durante teste

mes "Olá!";
next;

// TEMPORARIAMENTE DESABILITADO PARA TESTE
/*
if (.@erro) {
	mes "Erro aconteceu!";
	close;
}
*/

mes "Continuando...";
close;
```

### 4. Testar Incrementalmente

```
❌ RUIM:
Escrever 200 linhas → testar
   (50 erros, não sabe onde!)

✓ BOM:
Escrever 10 linhas → testar → OK
Escrever mais 10 → testar → OK
Escrever mais 10 → testar → OK
```

### 5. Parse Errors - Como Entender

**Exemplo de erro:**

```
[Error]: script error in file 'npc/custom/teste.txt' line 5
    mes "Olá
        ^
```

**Traduzindo:**

```
- Arquivo: npc/custom/teste.txt
- Linha: 5
- Problema: ^ indica onde
- Causa: String não fechada (falta ")
```

**Erros comuns:**

```
ERRO: Missing ';'
CAUSA: Esqueceu ponto-e-vírgula
SOLUÇÃO: Adicione ; no fim da linha

ERRO: Unexpected '}'
CAUSA: Chave extra ou faltando abertura {
SOLUÇÃO: Conte {}: deve ser igual

ERRO: Undefined function
CAUSA: Nome de comando errado
SOLUÇÃO: Confira script_commands.txt

ERRO: Label not found
CAUSA: goto para label inexistente
SOLUÇÃO: Defina o label com L_Nome:
```

---

## 🛠️ Ferramentas Auxiliares

### 1. MySQL Workbench

```
O QUE: Interface gráfica para MySQL
USO: Ver/editar database facilmente

DOWNLOAD: Já vem com MySQL Installer
```

**Como usar:**

```
1. Abra MySQL Workbench
2. Conecte ao servidor local
3. Database → ragnarok
4. Veja tabelas:
   - login (contas)
   - char (personagens)
   - inventory (items)
```

**Queries úteis:**

```sql
-- Ver todas as contas
SELECT * FROM login;

-- Ver personagens de uma conta
SELECT * FROM char WHERE account_id = 2000000;

-- Ver inventário de um char
SELECT * FROM inventory WHERE char_id = 150000;

-- Criar conta GM
INSERT INTO login (userid, user_pass, sex, group_id) 
VALUES ('teste', 'teste', 'M', 99);
```

### 2. Git for Windows

```
O QUE: Controle de versão
USO: Salvar histórico de mudanças

DOWNLOAD: https://git-scm.com/
```

**Comandos essenciais:**

```bash
# Ver mudanças
git status

# Adicionar arquivos
git add npc/custom/

# Salvar commit
git commit -m "Adicionado NPC Healer"

# Ver histórico
git log

# Voltar para versão anterior
git checkout HEAD~1 npc/custom/teste.txt

# Criar branch para testar
git checkout -b teste-nova-feature
```

### 3. NEMO Patcher

```
O QUE: Patcher de cliente RO
USO: Modificar ragexe

DOWNLOAD: https://github.com/MStr3am/NEMO
```

**Patches úteis:**

```
✓ Disable Packet Encryption
✓ Increase Zoom Out Max
✓ Use Custom Window Title
✓ Disable Ragexok/Gravity Logo
✓ Load Custom lua file
```

### 4. GRF Editor

```
O QUE: Editor de arquivos .grf
USO: Modificar resources do cliente

DOWNLOAD: http://www.grf-editor.net/
```

### 5. ROBrowser (Web Client)

```
O QUE: Cliente RO no navegador
USO: Testar sem instalar cliente

GITHUB: https://github.com/vthibault/roBrowser
```

---

## ⌨️ Atalhos de Produtividade

### VS Code Essenciais

```
Ctrl+P          → Buscar arquivo rapidamente
Ctrl+Shift+F    → Buscar em todos os arquivos
Ctrl+/          → Comentar/descomentar linha
Ctrl+D          → Selecionar próxima ocorrência
Alt+↑/↓         → Mover linha para cima/baixo
Ctrl+Shift+K    → Deletar linha
Ctrl+Space      → Trigger auto-complete
F12             → Ir para definição
Alt+F12         → Peek definition
Ctrl+`          → Abrir terminal integrado
```

### Multi-Cursor (Super Poder!)

```
Alt+Click       → Adicionar cursor
Ctrl+Alt+↑/↓    → Cursor acima/abaixo
Ctrl+Shift+L    → Cursor em todas ocorrências

EXEMPLO:
Você tem:
  mes "Olá";
  mes "Mundo";
  mes "Teste";

Quer adicionar next; depois de cada:
1. Selecione "mes"
2. Ctrl+Shift+L (seleciona todas)
3. End (vai pro fim da linha)
4. Digite: " next;"

Resultado:
  mes "Olá"; next;
  mes "Mundo"; next;
  mes "Teste"; next;
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **Editores**: VS Code é o melhor para rAthena  
✅ **Extensões**: 5 extensões essenciais  
✅ **Configuração**: Settings otimizados  
✅ **Console**: Como ler logs do map-server  
✅ **Debug**: debugmes, dispbottom, parse errors  
✅ **Ferramentas**: MySQL Workbench, Git, NEMO  
✅ **Atalhos**: Produtividade 10x  

### Checklist de Ambiente

- [ ] VS Code instalado e configurado?
- [ ] Extensões essenciais instaladas?
- [ ] Syntax highlighting funcionando?
- [ ] Console do map-server visível?
- [ ] MySQL Workbench funcionando?
- [ ] Sabe usar debugmes?

Se SIM para todas → **Ambiente profissional pronto!** 🎉

---

## 🔗 Próximos Passos

**Próxima Aula:** Anatomia de um Script

Finalmente vamos **dissecar código**:
- Sintaxe top-level
- Sintaxe runtime
- Comandos fundamentais
- Estrutura completa de um NPC

**Prepare-se para:** Escrever seu primeiro código de verdade!

---

**[→ Próxima Aula: Anatomia de um Script](aula-05-anatomia-script.md)**

[← Aula Anterior](aula-03-estrutura-arquivos.md) | [Voltar ao Módulo](README.md)
