# Aula 01: Sistema de Diálogos - mes, next, close

## 🎯 Objetivo da Aula

Dominar completamente os comandos fundamentais de diálogo (`mes`, `next`, `close`, `close2`) e criar conversas fluidas, naturais e profissionais com os jogadores.

**Duração estimada:** 1h 30min  
**Nível:** Iniciante  
**Pré-requisito:** Módulo 1 completo

---

## 📖 Por Que Diálogos Importam?

Diálogos são a **alma** de um NPC! Um NPC sem diálogo interessante é apenas uma decoração no mapa.

### Analogia do Mundo Real

```
CONVERSA RUIM:              CONVERSA BOA:
├─ Monótona                 ├─ Envolvente
├─ Sem pausas               ├─ Ritmo natural
├─ Confusa                  ├─ Clara e objetiva
└─ Você perde interesse     └─ Você quer continuar
```

**Diálogos bem feitos** = Jogadores querem interagir mais!

---

## 💡 Os 3 Comandos Fundamentais

### 1. `mes` - Exibir Mensagem

**O QUE FAZ:**
- Exibe texto na janela de diálogo
- Acumula múltiplas linhas
- Suporta formatação e cores

**Sintaxe:**

```javascript
mes "texto";
mes expressão;
mes "[Nome do NPC]";
```

**Funcionamento Detalhado:**

```javascript
mes "Olá!";
  │    │    └─ Ponto-e-vírgula obrigatório
  │    └─ Texto entre aspas duplas
  └─ Comando mes (message)

// Resultado na tela:
┌──────────────┐
│ Olá!         │
│              │
└──────────────┘
```

**Múltiplas linhas acumulam:**

```javascript
mes "Linha 1";
mes "Linha 2";
mes "Linha 3";

// Resultado:
┌──────────────┐
│ Linha 1      │
│ Linha 2      │
│ Linha 3      │
└──────────────┘
```

**Limite de caracteres:**
- ~255 caracteres por `mes`
- Se ultrapassar → quebra automática
- Melhor: múltiplos `mes` curtos

---

### 2. `next` - Avançar Para Próxima Página

**O QUE FAZ:**
- Exibe botão [Next]
- Aguarda player clicar
- Limpa janela e continua

**Sintaxe:**

```javascript
next;
```

**Fluxo visual:**

```
CÓDIGO:                 TELA DO JOGADOR:

mes "Olá!";            ┌──────────────┐
next;                  │ Olá!         │ ← Página 1
                  →    │              │
mes "Tudo bem?";       │   [Next]     │
close;                 └──────────────┘
                            ↓ (clica)
                       ┌──────────────┐
                       │ Tudo bem?    │ ← Página 2
                       │              │
                       │  [Close]     │
                       └──────────────┘
```

**Quando usar `next`:**

```
✓ Dividir textos longos
✓ Criar pausas dramáticas
✓ Separar tópicos diferentes
✓ Dar tempo para o player ler

✗ NÃO usar entre cada mes (poluição)
✗ NÃO usar antes de close (redundante)
```

---

### 3. `close` - Fechar Janela

**O QUE FAZ:**
- Fecha a janela de diálogo
- Retorna controle ao player
- Câmera volta ao personagem
- **SEMPRE** necessário no fim

**Sintaxe:**

```javascript
close;
```

**ERRO COMUM - Esquecer close:**

```javascript
// ❌ ERRADO:
mes "Olá!";
// ← Janela fica aberta! Player não consegue se mover!

// ✅ CORRETO:
mes "Olá!";
close;  // ← Janela fecha, player pode agir
```

---

### 4. `close2` - Fechar Sem Voltar Câmera

**O QUE FAZ:**
- Fecha a janela
- Câmera NÃO volta (fica no NPC)
- Usado em casos especiais

**Diferença:**

```
close:                  close2:
- Fecha janela         - Fecha janela
- Câmera volta         - Câmera NÃO volta
- Uso: 99% dos casos   - Uso: Warps, eventos especiais
```

**Quando usar `close2`:**

```javascript
// Exemplo: Warp (evita ver câmera voltando)
mes "Te levarei até lá!";
close2;  // ← Fecha sem voltar câmera
warp "prontera", 150, 150;  // ← Warpa imediatamente

// vs com close:
mes "Te levarei!";
close;  // ← Câmera volta brevemente (feio)
warp "prontera", 150, 150;  // ← Player vê transição
```

---

## 🎨 Formatação de Texto

### Cores

**Formato:** `^RRGGBB texto ^000000`

```javascript
mes "^FF0000Vermelho^000000";
mes "^00FF00Verde^000000";
mes "^0000FFAzul^000000";
mes "^FFD700Dourado^000000";
mes "^FF00FFMagenta^000000";
mes "^00FFFFCiano^000000";
```

**Tabela de cores comuns:**

| Cor | Código | Uso |
|-----|--------|-----|
| Vermelho | `^FF0000` | Erro, perigo, aviso |
| Verde | `^00FF00` | Sucesso, confirmação |
| Azul | `^0000FF` | Informação, destaque |
| Dourado | `^FFD700` | Especial, VIP, raro |
| Cinza | `^777777` | Secundário, desabilitado |
| Preto | `^000000` | Normal (resetar cor) |

**IMPORTANTE:** Sempre fechar com `^000000` para voltar ao normal!

```javascript
// ❌ ERRADO:
mes "^FF0000Este texto é vermelho";
mes "Este texto TAMBÉM fica vermelho!";  // ← Cor vaza!

// ✅ CORRETO:
mes "^FF0000Este texto é vermelho^000000";
mes "Este texto é normal.";  // ← Cor resetou
```

### Nome do NPC

**Padrão:** `[Nome]` no primeiro `mes`

```javascript
mes "[Vendedor]";
mes "Olá, aventureiro!";

// Resultado:
┌──────────────────┐
│ [Vendedor]       │
│ Olá, aventureiro!│
└──────────────────┘
```

**Por que usar:**
- Fica claro quem está falando
- Profissional
- Padrão do RO oficial

### Caracteres Especiais

```javascript
// Aspas dentro de string
mes "Ele disse: \"Olá!\"";
// Resultado: Ele disse: "Olá!"

// Não funciona: \n (quebra de linha)
mes "Linha 1\nLinha 2";  // ← \n não funciona em mes!
// Use múltiplos mes:
mes "Linha 1";
mes "Linha 2";
```

---

## 🎭 Técnicas de Diálogo Profissional

### 1. Ritmo e Pausas

```javascript
// ❌ TUDO DE UMA VEZ (ruim):
mes "Olá! Bem-vindo! Eu vendo itens! Quer comprar? Tenho poções, armas, armaduras e muito mais! Confira meus preços!";
close;

// ✅ DIVIDIDO COM PAUSAS (bom):
mes "[Vendedor]";
mes "Olá! Bem-vindo à minha loja!";
next;

mes "[Vendedor]";
mes "Vendo diversos itens:";
mes "Poções, armas, armaduras...";
next;

mes "[Vendedor]";
mes "Quer dar uma olhada?";
close;
```

### 2. Diálogo Natural

```javascript
// ❌ ROBÓTICO:
mes "Iniciar processo de cura.";
mes "Cura completa.";
mes "Fim.";

// ✅ NATURAL:
mes "[Healer]";
mes "Você parece ferido!";
mes "Deixe-me cuidar disso...";
next;

specialeffect2 EF_HEAL;
percentheal 100, 100;

mes "[Healer]";
mes "Pronto! Como novo!";
mes "Cuide-se por aí, ok?";
close;
```

### 3. Personalidade

```javascript
// NPC FORMAL:
mes "[Conselheiro Real]";
mes "Vossa Majestade requer";
mes "vossa presença no castelo.";
mes "Dignai-vos comparecer.";

// NPC CASUAL:
mes "[Pedro]";
mes "E aí, cara! Beleza?";
mes "Chega mais aqui!";

// NPC MISTERIOSO:
mes "[???]";
mes "...";
mes "Você... pode ver... a verdade?";
mes "...";
```

---

## 📊 Exemplo Completo: NPC Conversacional

```javascript
//═══════════════════════════════════════════════════════════
// NPC CONVERSACIONAL - EXEMPLO DIDÁTICO
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Vendedor Amigável	4_M_BARBER	{
	
	// ══════ SAUDAÇÃO ══════
	mes "[Vendedor]";
	mes "Olá, ^0000FF" + strcharinfo(0) + "^000000!";
	mes "Seja bem-vindo à minha loja!";
	next;
	
	// ══════ APRESENTAÇÃO ══════
	mes "[Vendedor]";
	mes "Trabalho aqui há 10 anos.";
	mes "Conheço ^FFD700todos os itens^000000";
	mes "desta região!";
	next;
	
	// ══════ OFERTA ══════
	mes "[Vendedor]";
	mes "Hoje tenho uma ^00FF00promoção^000000";
	mes "especial em poções!";
	next;
	
	mes "[Vendedor]";
	mes "^FF0000● Red Potion^000000 - 50z";
	mes "^FFA500● Orange Potion^000000 - 200z";
	mes "^FFFF00● Yellow Potion^000000 - 550z";
	next;
	
	// ══════ PERGUNTA ══════
	mes "[Vendedor]";
	mes "Interessado em alguma coisa?";
	mes "Posso explicar mais sobre";
	mes "qualquer item!";
	next;
	
	// ══════ DESPEDIDA ══════
	mes "[Vendedor]";
	mes "Volte sempre que precisar!";
	mes "Estarei aqui. ^_^";
	close;
}
```

**Análise:**
- ✅ Usa `[Nome]` em cada página
- ✅ Personaliza com nome do player
- ✅ Usa cores para destacar
- ✅ Divide com `next` em pontos lógicos
- ✅ Tom amigável e natural
- ✅ Emoticon no final (`^_^`)

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **mes** - Exibir mensagens com formatação  
✅ **next** - Criar pausas e páginas  
✅ **close** - Fechar janela (sempre!)  
✅ **close2** - Fechar sem voltar câmera  
✅ **Cores** - Formatação com `^RRGGBB`  
✅ **Nome NPC** - Padrão `[Nome]`  
✅ **Ritmo** - Pausas naturais  
✅ **Personalidade** - Tom do diálogo  

### Checklist de Diálogo Profissional

- [ ] Usa `[Nome do NPC]` consistentemente?
- [ ] Divide textos longos com `next`?
- [ ] Sempre fecha com `close`?
- [ ] Usa cores para destacar informações?
- [ ] Diálogo tem ritmo natural?
- [ ] Tom combina com personalidade do NPC?
- [ ] Reseta cores com `^000000`?

---

## 🔗 Próximos Passos

**Próxima Aula:** Sistema de Menu - menu e select

Você aprenderá:
- Criar menus interativos
- `menu` vs `select`
- Processar escolhas do player
- Menus dinâmicos
- Validação de seleção

**Prepare-se para:** Dar escolhas aos jogadores!

---

**[→ Próxima Aula: Menu e Select](aula-02-menu-select.md)**

[← Módulo Anterior](../modulo-01-fundamentos/README.md) | [Voltar ao Módulo](README.md)
