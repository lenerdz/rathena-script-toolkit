# Aula 06: Primeiro NPC - Projeto Diálogo Simples

## 🎯 Objetivo da Aula

Criar seu primeiro NPC completo e funcional do zero, aplicando toda a teoria das aulas anteriores em um projeto prático hands-on.

**Duração estimada:** 1h 30min  
**Nível:** Iniciante  
**Tipo:** Projeto Prático

---

## 📖 Por Que Isso Importa?

Até agora você estudou **teoria**: sintaxe, estrutura, comandos. Mas teoria sem prática é como:
- Ler um livro de culinária sem cozinhar
- Ver vídeos de natação sem entrar na piscina
- Estudar violão sem tocar

**AGORA você vai colocar a mão na massa!**

### Analogia do Mundo Real

```
APRENDER A COZINHAR:           APRENDER A SCRIPTAR:
├─ Teoria: tipos de corte      ├─ Aulas 1-5: Sintaxe
├─ Prática: fazer salada       ├─ AULA 6: Primeiro NPC
├─ Resultado: comer salada     ├─ Resultado: NPC funcional
└─ Confiança: +100%            └─ Confiança: +100%
```

Depois desta aula, você terá **confiança** para criar NPCs sozinho!

---

## 💡 O Projeto: NPC Guia de Prontera

### O Que Vamos Criar?

Um NPC que:
```
✓ Aparece em Prontera
✓ Saúda o jogador pelo nome
✓ Oferece informações úteis
✓ Usa cores e formatação
✓ Mostra menu de opções
✓ Exibe dados do servidor
✓ Mostra stats do jogador
```

### Por Que Este Projeto?

É o tipo mais comum de NPC em servidores RO:
- Guias para novatos
- NPCs informativos
- Assistentes de boas-vindas
- Central de ajuda

**Dominando este, você domina 30% dos NPCs que vai criar!**

---

## 🚀 Desenvolvimento Passo a Passo

### PASSO 0: Preparação

**Antes de começar:**

```
1. Servidor rodando?
   ✓ login-server.exe
   ✓ char-server.exe
   ✓ map-server.exe

2. VS Code aberto?
   ✓ Workspace: C:\rathena

3. Arquivo pronto?
   ✓ Criar: npc/custom/guia_prontera.txt
```

**Criar o arquivo:**

```
Método 1 (VS Code):
1. File → New File
2. Salvar como: npc/custom/guia_prontera.txt

Método 2 (Terminal):
cd C:\rathena\npc\custom
notepad guia_prontera.txt
```

---

### PASSO 1: Estrutura Mínima

Vamos começar com o **mínimo necessário** para o NPC aparecer:

```javascript
prontera,155,180,4	script	Guia	4_F_KAFRA1	{
	mes "Olá!";
	close;
}
```

**Análise linha por linha:**

```javascript
prontera,155,180,4
  │       │   │   └─ Direção: 4 (olhando para baixo)
  │       │   └─ Coordenada Y: 180
  │       └─ Coordenada X: 155
  └─ Mapa: prontera

	script
	  └─ Tipo: script (NPC com código)

	Guia
	  └─ Nome interno do NPC

	4_F_KAFRA1
	  └─ Sprite: Kafra feminina
```

**Dentro do bloco `{ }`:**

```javascript
mes "Olá!";
  │    │    └─ Ponto-e-vírgula (obrigatório!)
  │    └─ Mensagem entre aspas
  └─ Comando mes (message)

close;
  └─ Fecha a janela de diálogo
```

**Testar:**

```
1. Registrar em scripts_custom.conf:
   npc: npc/custom/guia_prontera.txt

2. No jogo:
   @reloadscript

3. Ir para local:
   @go 0 (Prontera)
   /where (ver sua posição)

4. Caminhar até (155, 180)

5. Clicar no NPC
```

**Resultado esperado:**

```
┌────────────────────┐
│ [Guia]             │
│ Olá!               │
│                    │
│        [Close]     │
└────────────────────┘
```

✅ Se apareceu → **Parabéns! Seu primeiro NPC funciona!** 🎉

---

### PASSO 2: Saudação Personalizada

Agora vamos tornar o NPC **pessoal** - ele vai saber seu nome!

```javascript
prontera,155,180,4	script	Guia	4_F_KAFRA1	{
	mes "[Guia]";
	mes "Olá, ^0000FF" + strcharinfo(0) + "^000000!";
	mes "Bem-vindo a Prontera!";
	close;
}
```

**O que mudou?**

**1. `[Guia]` no mes:**

```javascript
mes "[Guia]";
  └─ Aparece como nome do NPC na janela
```

**Visualização:**

```
ANTES:                  DEPOIS:
┌────────────┐         ┌────────────┐
│ Olá!       │         │ [Guia]     │
│            │         │ Olá!       │
└────────────┘         └────────────┘
```

**Por que usar `[Nome]`?**
- Fica claro quem está falando
- Padrão do RO oficial
- Profissional

**2. `strcharinfo(0)` - Nome do jogador:**

```javascript
strcharinfo(0)
  │          └─ Parâmetro 0 = nome do personagem
  └─ Função que retorna informações do char

RETORNA:
Se seu char se chama "Guerreiro":
strcharinfo(0) = "Guerreiro"
```

**3. Cores com `^RRGGBB`:**

```javascript
^0000FF...^000000
  │       └─ Fim da cor (volta ao normal)
  └─ Código hexadecimal da cor

^0000FF = Azul
^FF0000 = Vermelho
^00FF00 = Verde
^FFD700 = Dourado
```

**Como funciona a concatenação:**

```javascript
"Olá, " + strcharinfo(0) + "!"
  │         │                 └─ Texto fixo
  │         └─ Nome do jogador (variável)
  └─ Texto fixo

SE O JOGADOR SE CHAMA "João":
"Olá, " + "João" + "!"
= "Olá, João!"
```

**Testar:**

```
@reloadscript
Clique no NPC

Resultado:
[Guia]
Olá, João!  ← (seu nome aqui, em azul)
Bem-vindo a Prontera!
```

---

### PASSO 3: Adicionar `next` (Páginas)

Quando você tem muito texto, precisa dividir em "páginas":

```javascript
prontera,155,180,4	script	Guia	4_F_KAFRA1	{
	mes "[Guia]";
	mes "Olá, ^0000FF" + strcharinfo(0) + "^000000!";
	mes "Bem-vindo a Prontera!";
	next;
	
	mes "[Guia]";
	mes "Esta é a capital de";
	mes "Rune-Midgard.";
	next;
	
	mes "[Guia]";
	mes "Desfrute sua estadia!";
	close;
}
```

**O comando `next`:**

```javascript
next;
  └─ Mostra botão "Next" (Próximo)
     Jogador clica → próxima página
```

**Visualização do fluxo:**

```
PÁGINA 1:               PÁGINA 2:               PÁGINA 3:
┌──────────────┐       ┌──────────────┐       ┌──────────────┐
│ [Guia]       │       │ [Guia]       │       │ [Guia]       │
│ Olá, João!   │  →    │ Esta é a     │  →    │ Desfrute sua │
│ Bem-vindo!   │ NEXT  │ capital...   │ NEXT  │ estadia!     │
│              │       │              │       │              │
│    [Next]    │       │    [Next]    │       │   [Close]    │
└──────────────┘       └──────────────┘       └──────────────┘
```

**Por que usar `next`?**

```
SEM NEXT (tudo junto):           COM NEXT (dividido):
┌────────────────────┐           ┌────────────────────┐
│ [Guia]             │           │ [Guia]             │
│ Olá!               │           │ Olá!               │
│ Bem-vindo!         │           │ Bem-vindo!         │
│ Esta é capital     │           │                    │
│ Desfrute estadia   │           │      [Next]        │
│ ... (muito texto!) │           └────────────────────┘
│                    │           ↓ Melhor de ler!
│    [Close]         │
└────────────────────┘
✗ Difícil de ler
```

---

### PASSO 4: Menu de Opções com `select`

Agora vamos dar **escolhas** ao jogador:

```javascript
prontera,155,180,4	script	Guia	4_F_KAFRA1	{
	mes "[Guia]";
	mes "Olá, ^0000FF" + strcharinfo(0) + "^000000!";
	next;
	
	mes "[Guia]";
	mes "Sobre o que deseja saber?";
	next;
	
	.@choice = select("Sobre Prontera:Comandos Úteis:Meus Stats:Nada");
	
	mes "[Guia]";
	
	if (.@choice == 1) {
		mes "Prontera é a capital!";
		mes "Aqui você encontra tudo!";
	}
	else if (.@choice == 2) {
		mes "Comandos úteis:";
		mes "@go - Teleporte";
		mes "@time - Hora";
	}
	else if (.@choice == 3) {
		mes "Seu level: " + BaseLevel;
		mes "Seu Zeny: " + Zeny + "z";
	}
	else {
		mes "Até mais!";
	}
	
	close;
}
```

**O comando `select`:**

```javascript
.@choice = select("Opção1:Opção2:Opção3");
  │          │       │
  │          │       └─ Opções separadas por :
  │          └─ Retorna número (1, 2, 3...)
  └─ Armazena em variável local
```

**Visualização do menu:**

```
┌────────────────────────┐
│ [Guia]                 │
│ Sobre o que deseja     │
│ saber?                 │
│                        │
│ 1. Sobre Prontera      │ ← Jogador clica
│ 2. Comandos Úteis      │
│ 3. Meus Stats          │
│ 4. Nada                │
└────────────────────────┘

SE CLICAR EM "2":
.@choice = 2
```

**O if/else:**

```javascript
if (.@choice == 1) {
  └─ SE escolha for 1

	mes "Prontera é...";
	  └─ Executa este código

} else if (.@choice == 2) {
  └─ SENÃO SE escolha for 2

	mes "Comandos...";

} else {
  └─ SENÃO (qualquer outro)

	mes "Até mais!";
}
```

---

### PASSO 5: Usar `switch/case` (Melhor para Menus)

Para menus, `switch/case` é mais limpo que `if/else`:

```javascript
prontera,155,180,4	script	Guia	4_F_KAFRA1	{
	mes "[Guia]";
	mes "Olá, ^0000FF" + strcharinfo(0) + "^000000!";
	next;
	
	mes "[Guia]";
	mes "O que deseja saber?";
	next;
	
	switch(select("Sobre Prontera:Comandos:Stats:Sair")) {
		case 1:
			mes "[Guia]";
			mes "^FF0000Sobre Prontera^000000";
			mes "─────────────────";
			mes "Capital de Rune-Midgard";
			mes "Cidade mais populosa";
			mes "Centro comercial";
			break;
		
		case 2:
			mes "[Guia]";
			mes "^00FF00Comandos Úteis^000000";
			mes "─────────────────";
			mes "@go <número> - Teleporte";
			mes "@time - Hora do servidor";
			mes "@mi <item> - Info do item";
			break;
		
		case 3:
			mes "[Guia]";
			mes "^0000FFSeus Stats^000000";
			mes "─────────────────";
			mes "Level: " + BaseLevel + "/" + JobLevel;
			mes "Zeny: " + Zeny + "z";
			mes "Classe: " + jobname(Class);
			break;
		
		case 4:
			mes "[Guia]";
			mes "Até logo!";
			close;
	}
	
	close;
}
```

**Anatomia do switch/case:**

```javascript
switch(select("Op1:Op2:Op3")) {
  │      │
  │      └─ Gera menu, retorna número
  └─ Avalia o valor retornado

	case 1:
	  └─ SE o valor for 1
	
		mes "Opção 1";
		  └─ Executa este código
		
		break;
		  └─ SAI do switch
	
	case 2:
	  └─ SE o valor for 2
	
		mes "Opção 2";
		break;
}
```

**Por que `break` é importante?**

```javascript
// SEM BREAK (ERRADO):
switch(.@choice) {
	case 1:
		mes "Opção 1";
		// Sem break → continua!
	case 2:
		mes "Opção 2";  ← Executa também!
}

// COM BREAK (CORRETO):
switch(.@choice) {
	case 1:
		mes "Opção 1";
		break;  ← Para aqui
	case 2:
		mes "Opção 2";
}
```

---

### PASSO 6: Adicionar Cores e Formatação

Vamos deixar **bonito e profissional**:

```javascript
prontera,155,180,4	script	Guia de Prontera	4_F_KAFRA1	{
	
	mes "[Guia]";
	mes "Olá, ^0000FF" + strcharinfo(0) + "^000000!";
	mes "Bem-vindo a ^FF0000Prontera^000000!";
	next;
	
	mes "[Guia]";
	mes "Como posso ajudar?";
	next;
	
	switch(select("Info do Servidor:Locais:Comandos:Meus Dados:Sair")) {
		
		case 1:  // INFO DO SERVIDOR
			mes "[Guia]";
			mes "^FF0000═══ Informações do Servidor ═══^000000";
			mes " ";
			mes "^FFD700Rates:^000000 100x/100x/50x";
			mes "^FFD700Max Level:^000000 99/70";
			mes "^FFD700Tipo:^000000 Pre-Renewal";
			mes "^FFD700Players Online:^000000 " + getusers(0);
			break;
		
		case 2:  // LOCAIS
			mes "[Guia]";
			mes "^00FF00═══ Locais Importantes ═══^000000";
			mes " ";
			mes "^0000FFBanco^000000 - Norte";
			mes "^FF0000Armas^000000 - Leste";
			mes "^00FF00Kafra^000000 - Centro";
			mes "^FFD700Castelo^000000 - Norte";
			break;
		
		case 3:  // COMANDOS
			mes "[Guia]";
			mes "^FFD700═══ Comandos Úteis ═══^000000";
			mes " ";
			mes "^0000FF@go <num>^000000";
			mes "  Teleportar para cidades";
			mes " ";
			mes "^0000FF@time^000000";
			mes "  Ver hora do servidor";
			mes " ";
			mes "^0000FF@mi <item>^000000";
			mes "  Info detalhada de item";
			break;
		
		case 4:  // MEUS DADOS
			mes "[Guia]";
			mes "^0000FF═══ Suas Informações ═══^000000";
			mes " ";
			mes "^FFD700Nome:^000000 " + strcharinfo(0);
			mes "^FFD700Classe:^000000 " + jobname(Class);
			mes "^FFD700Level:^000000 " + BaseLevel + "/" + JobLevel;
			mes "^FFD700Zeny:^000000 " + Zeny + "z";
			
			// Mostrar guild se tiver
			if (getcharid(2) > 0) {
				mes "^FFD700Guild:^000000 " + getguildname(getcharid(2));
			}
			break;
		
		case 5:  // SAIR
			mes "[Guia]";
			mes "Boa sorte em suas aventuras!";
			close;
	}
	
	close;
}
```

**Elementos de formatação usados:**

**1. Títulos com separadores:**
```javascript
mes "^FF0000═══ Título ═══^000000";
     │           │           └─ Fim da cor
     │           └─ Caracteres de borda
     └─ Cor vermelha
```

**2. Labels (rótulos):**
```javascript
mes "^FFD700Label:^000000 Valor";
     │      │      │       └─ Valor normal
     │      │      └─ Fim da cor
     │      └─ Dois-pontos
     └─ Cor dourada para destaque
```

**3. Espaçamento:**
```javascript
mes " ";
  └─ Linha em branco = espaço visual
```

**4. Comentários no código:**
```javascript
case 1:  // INFO DO SERVIDOR
  └─ Comentário explica o que faz
```

---

## 🎨 Código Final Completo e Profissional

```javascript
//═══════════════════════════════════════════════════════════
// GUIA DE PRONTERA - NPC INFORMATIVO
//═══════════════════════════════════════════════════════════
// Descrição: NPC que fornece informações úteis sobre o
//            servidor, comandos e dados do jogador
// Autor: [Seu Nome]
// Versão: 1.0
// Data: 28/12/2025
// Localização: prontera (155, 180)
//═══════════════════════════════════════════════════════════

prontera,155,180,4	script	Guia de Prontera	4_F_KAFRA1	{
	
	// ══════════════════════════════════════════════════════
	// SAUDAÇÃO INICIAL
	// ══════════════════════════════════════════════════════
	mes "[Guia]";
	mes "Olá, ^0000FF" + strcharinfo(0) + "^000000!";
	mes "Bem-vindo a ^FF0000Prontera^000000,";
	mes "capital de Rune-Midgard!";
	next;
	
	// ══════════════════════════════════════════════════════
	// MENU PRINCIPAL
	// ══════════════════════════════════════════════════════
	mes "[Guia]";
	mes "Como posso ajudar você hoje?";
	next;
	
	switch(select(
		"Informações do Servidor:" +
		"Locais Importantes:" +
		"Comandos Úteis:" +
		"Meus Dados:" +
		"Sair"
	)) {
		
		// ══════════════════════════════════════════════════
		// OPÇÃO 1: INFORMAÇÕES DO SERVIDOR
		// ══════════════════════════════════════════════════
		case 1:
			mes "[Guia]";
			mes "^FF0000═══════════════════════════^000000";
			mes "^FF0000    Informações do Servidor    ^000000";
			mes "^FF0000═══════════════════════════^000000";
			mes " ";
			mes "^FFD700Rates:^000000 100x/100x/50x";
			mes "^FFD700Max Level:^000000 Base 99 / Job 70";
			mes "^FFD700Tipo:^000000 Pre-Renewal";
			mes "^FFD700Players Online:^000000 " + getusers(0);
			next;
			
			mes "[Guia]";
			mes "Este é um servidor de teste";
			mes "focado em aprendizado de";
			mes "scripting rAthena!";
			mes " ";
			mes "Divirta-se explorando!";
			break;
		
		// ══════════════════════════════════════════════════
		// OPÇÃO 2: LOCAIS IMPORTANTES
		// ══════════════════════════════════════════════════
		case 2:
			mes "[Guia]";
			mes "^00FF00═══════════════════════════^000000";
			mes "^00FF00    Locais Importantes       ^000000";
			mes "^00FF00═══════════════════════════^000000";
			mes " ";
			mes "^0000FF● Banco^000000";
			mes "  Localização: Norte";
			mes "  Coords: (132, 217)";
			mes " ";
			mes "^FF0000● Loja de Armas^000000";
			mes "  Localização: Leste";
			mes "  Coords: (175, 185)";
			next;
			
			mes "[Guia]";
			mes "^00FF00● Kafra^000000";
			mes "  Localização: Centro";
			mes "  Coords: (143, 165)";
			mes " ";
			mes "^FFD700● Castelo^000000";
			mes "  Localização: Norte";
			mes "  Coords: (156, 360)";
			mes " ";
			mes "Use o comando ^0000FF/where^000000";
			mes "para ver sua localização atual!";
			break;
		
		// ══════════════════════════════════════════════════
		// OPÇÃO 3: COMANDOS ÚTEIS
		// ══════════════════════════════════════════════════
		case 3:
			mes "[Guia]";
			mes "^FFD700═══════════════════════════^000000";
			mes "^FFD700      Comandos Úteis         ^000000";
			mes "^FFD700═══════════════════════════^000000";
			mes " ";
			mes "^0000FF@go <número>^000000";
			mes "  Teleportar para cidades";
			mes "  Exemplo: @go 0 (Prontera)";
			mes " ";
			mes "^0000FF@time^000000";
			mes "  Ver hora do servidor";
			next;
			
			mes "[Guia]";
			mes "^0000FF@mi <nome>^000000";
			mes "  Informações detalhadas";
			mes "  sobre um item";
			mes "  Exemplo: @mi Potion";
			mes " ";
			mes "^0000FF@rates^000000";
			mes "  Ver rates do servidor";
			mes " ";
			mes "^0000FF@whodrops <item>^000000";
			mes "  Ver quem dropa o item";
			break;
		
		// ══════════════════════════════════════════════════
		// OPÇÃO 4: DADOS DO JOGADOR
		// ══════════════════════════════════════════════════
		case 4:
			mes "[Guia]";
			mes "^0000FF═══════════════════════════^000000";
			mes "^0000FF    Suas Informações         ^000000";
			mes "^0000FF═══════════════════════════^000000";
			mes " ";
			mes "^FFD700Nome:^000000 " + strcharinfo(0);
			mes "^FFD700Classe:^000000 " + jobname(Class);
			mes "^FFD700Base Level:^000000 " + BaseLevel;
			mes "^FFD700Job Level:^000000 " + JobLevel;
			next;
			
			mes "[Guia]";
			mes "^FFD700Zeny:^000000 " + Zeny + "z";
			mes "^FFD700Mapa Atual:^000000 " + strcharinfo(3);
			mes " ";
			
			// Verificar se está em party
			if (getcharid(1) > 0) {
				mes "^FFD700Party:^000000 " + strcharinfo(1);
			} else {
				mes "^FFD700Party:^000000 Nenhuma";
			}
			
			// Verificar se está em guild
			if (getcharid(2) > 0) {
				mes "^FFD700Guild:^000000 " + getguildname(getcharid(2));
			} else {
				mes "^FFD700Guild:^000000 Nenhuma";
			}
			break;
		
		// ══════════════════════════════════════════════════
		// OPÇÃO 5: SAIR
		// ══════════════════════════════════════════════════
		case 5:
			mes "[Guia]";
			mes "Boa sorte em suas aventuras,";
			mes "^0000FF" + strcharinfo(0) + "^000000!";
			mes " ";
			mes "Volte sempre que precisar!";
			close;
	}
	
	// Se não escolheu "Sair", volta ao início
	close;
}
```

**Estatísticas do código:**
- **Linhas:** ~140
- **Funcionalidades:** 5
- **Comandos usados:** 12
- **Nível:** Iniciante/Intermediário

---

## 🧪 Testando Seu NPC

### Checklist de Testes Completo

```
✓ 1. CARREGAMENTO
   - Arquivo em npc/custom/guia_prontera.txt
   - Registrado em scripts_custom.conf
   - @reloadscript sem erros
   - Console: "Loading NPC file..."

✓ 2. APARÊNCIA
   - NPC aparece em (155, 180)
   - Sprite correto (Kafra)
   - Clicável

✓ 3. DIÁLOGO INICIAL
   - Nome aparece corretamente
   - Cores funcionando
   - Texto legível

✓ 4. MENU
   - 5 opções visíveis
   - Numeradas corretamente
   - Clicáveis

✓ 5. OPÇÃO 1 (Info Servidor)
   - Mostra rates
   - Mostra players online
   - Formatação OK

✓ 6. OPÇÃO 2 (Locais)
   - Lista locais
   - Coordenadas corretas
   - Cores distinguem locais

✓ 7. OPÇÃO 3 (Comandos)
   - Lista comandos
   - Exemplos claros
   - Formatação OK

✓ 8. OPÇÃO 4 (Meus Dados)
   - Nome correto
   - Classe correta
   - Levels corretos
   - Zeny correto
   - Party/Guild (se tiver)

✓ 9. OPÇÃO 5 (Sair)
   - Fecha janela
   - Mensagem de despedida

✓ 10. EDGE CASES
   - Spam clique → não trava
   - Fechar janela no meio → sem erro
   - Falar novamente → funciona
```

### Como Testar Cada Parte

**1. Teste básico:**
```
@reloadscript
@go 0
/where
→ Vá para (155, 180)
→ Clique no NPC
```

**2. Teste de cores:**
```
Veja se as cores aparecem:
- Azul no nome
- Vermelho nos títulos
- Dourado nos labels
```

**3. Teste de dados dinâmicos:**
```
Crie chars diferentes:
- Novice level 1
- Swordman level 50
- Com/sem guild
→ Dados devem mudar!
```

---

## 📚 Resumo da Aula

### O Que Você Criou

✅ NPC completo e funcional  
✅ Menu interativo com 5 opções  
✅ Formatação profissional com cores  
✅ Dados dinâmicos (nome, level, etc)  
✅ Informações úteis do servidor  
✅ Lista de comandos  
✅ Código comentado e organizado  

### Comandos Dominados

```javascript
mes "texto"           // Mensagem
next                  // Próxima página
close                 // Fechar janela
select("op1:op2")     // Menu
switch/case           // Seleção múltipla
strcharinfo(0)        // Nome do char
BaseLevel, JobLevel   // Levels
Zeny                  // Dinheiro
jobname(Class)        // Nome da classe
getcharid(tipo)       // IDs
getguildname(id)      // Nome da guild
getusers(0)           // Players online
```

### Conceitos Aprendidos

✅ Sintaxe top-level vs runtime  
✅ Uso de variáveis locais (.@)  
✅ Concatenação de strings  
✅ Cores em mensagens  
✅ Estrutura switch/case  
✅ Funções de informação  
✅ Boas práticas de código  

### Habilidades Desbloqueadas

Agora você consegue:
- ✅ Criar NPCs do zero
- ✅ Usar menus interativos
- ✅ Formatar texto profissionalmente
- ✅ Acessar dados do jogador
- ✅ Testar e debugar scripts
- ✅ Seguir padrões profissionais

---

## 🎯 Desafios de Extensão

Quer praticar mais? Tente adicionar:

### Desafio 1: Viewpoint (Marcar Mapa)

Adicione uma opção que marca os locais no minimapa:

```javascript
case 6:  // Nova opção
	viewpoint 1, 132, 217, 1, 0x0000FF;  // Banco
	viewpoint 1, 175, 185, 2, 0xFF0000;  // Armas
	mes "Locais marcados no mapa!";
	break;
```

### Desafio 2: Horário do Servidor

Mostre a hora atual:

```javascript
.@hour = gettime(3);
.@minute = gettime(2);
mes "Hora: " + .@hour + ":" + .@minute;
```

### Desafio 3: Contador de Visitas

Conte quantas vezes o player falou com o NPC:

```javascript
@visits++;
mes "Visita #" + @visits;
```

---

## 🔗 Próximos Passos

**Próxima Aula:** Sintaxe Runtime e Comandos Básicos

Na próxima aula você aprenderá:
- Todos os comandos de diálogo em detalhes
- Controle de fluxo (if/else, loops)
- Operadores e expressões
- Manipulação de strings
- Comandos de sistema

**Prepare-se para:** Dominar a sintaxe runtime completamente!

---

## 💬 Parabéns!

**Você criou seu primeiro NPC completo!** 🎉

Este é um marco importante:
- ✅ Saiu da teoria para a prática
- ✅ Criou algo tangível e funcional
- ✅ Aplicou todos os conceitos aprendidos
- ✅ Tem uma base sólida para continuar

**Continue praticando e experimentando!** A melhor forma de aprender é fazendo. 💪

---

**[→ Próxima Aula: Sintaxe Runtime e Comandos Básicos](aula-07-sintaxe-runtime.md)**

[← Aula Anterior](aula-05-anatomia-script.md) | [Voltar ao Módulo](README.md)
