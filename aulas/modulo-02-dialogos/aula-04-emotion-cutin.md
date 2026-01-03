# Aula 04: Emotion e Cutin - Expressões Visuais nos Diálogos

## 🎯 Objetivo da Aula

Dominar o uso de `emotion` (expressões faciais e ícones) e `cutin` (imagens de personagem) para adicionar linguagem visual aos diálogos, criando experiências mais imersivas, emocionais e cinematográficas.

**Duração estimada:** 2 horas  
**Nível:** Intermediário  
**Pré-requisito:** Aulas 01-03 (Diálogos, Menus, Input)

---

## 📖 Por Que Emotions e Cutins Importam?

Humanos se comunicam **70% por linguagem corporal e expressões**, não apenas palavras!

### Analogia do Mundo Real

```
CONVERSA APENAS COM TEXTO:     COM EXPRESSÕES:
├─ "Estou feliz."             ├─ 😊 "Estou feliz!"
├─ "Que susto!"               ├─ 😱 "Que susto!"
├─ "Obrigado."                ├─ 🙏 "Obrigado."
└─ Impacto: 30%               └─ Impacto: 100%

LIVRO vs FILME:
Livro = Só texto              Filme = Visual + Som
Você imagina                  Você VÊ e SENTE
```

**Emotions e Cutins** = Transformar texto em cinema!

---

## 💡 Comando `emotion` - Expressões e Ícones

### O Que São Emotions?

**Emotions** são ícones/expressões que aparecem **acima** da cabeça de NPCs ou jogadores, como em animes/mangás.

```
     ❤️  ← Emotion
    [NPC]
     │││
     └┴┘
```

### Sintaxe Básica

```javascript
emotion e_<nome>;                    // No NPC atual
emotion e_<nome>, getnpcid(0);       // No NPC explícito
emotion e_<nome>, getcharid(3);      // No jogador
```

### Anatomia do Comando

```javascript
emotion e_ho;
  │      │  └─ Nome da emotion (ho = happy)
  │      └─ Prefixo obrigatório
  └─ Comando

// Resultado:
     😊  ← Aparece acima do NPC
    [NPC]
```

---

## 🎨 Catálogo Completo de Emotions

### 1. Alegria e Positividade

```javascript
e_ho        // 😊 Happy/Feliz - Sorriso simples
e_heh       // 😄 Laughing - Rindo
e_ok        // 👌 OK - Gesto de aprovação
e_lv        // ❤️ Love - Coração
e_lv2       // 💕 Love 2 - Dois corações
e_thx       // 🙏 Thanks - Agradecimento
e_heh2      // 😆 Big Laugh - Riso grande
```

**Exemplo:**

```javascript
prontera,150,150,4	script	Vendedor	4_M_BARBER	{
	
	emotion e_ho;  // 😊 Sorriso amigável
	
	mes "[Vendedor]";
	mes "Olá! Bem-vindo!";
	next;
	
	mes "[Vendedor]";
	mes "Hoje temos promoção!";
	
	emotion e_lv;  // ❤️ Mostra amor pela promoção
	next;
	
	mes "[Vendedor]";
	mes "Obrigado por visitar!";
	
	emotion e_thx;  // 🙏 Agradecimento
	close;
}
```

### 2. Surpresa e Alerta

```javascript
e_gasp      // 😮 Gasping - Surpreso/Boquiaberto
e_what      // ❓ What - Confuso/Questionando
e_omg       // ❗ Oh My God - Chocado
e_no1       // ❗ Exclamation - Alerta/Atenção
e_dots      // ... Three Dots - Pensativo/Suspense
```

**Exemplo:**

```javascript
mes "[Guarda]";
mes "Alto lá!";

emotion e_no1;  // ❗ Alerta!
next;

mes "[Guarda]";
mes "Você viu o dragão?";

emotion e_omg;  // ❗😱 Chocado
next;

mes "[Você]";
mes "(Que dragão?)";

emotion e_what, getcharid(3);  // ❓ no JOGADOR
```

### 3. Tristeza e Melancolia

```javascript
e_sob       // 😢 Sobbing - Chorando
e_sob2      // 😭 Crying Loud - Chorando muito
e_swt       // 😓 Sweating - Suando frio
e_swt2      // 😰 Cold Sweat - Suor nervoso
e_hmm       // 🤔 Hmm - Pensativo
e_gg        // 💀 GG - Derrotado/Morto
```

**Exemplo:**

```javascript
mes "[Órfão]";
mes "Perdi minha família...";

emotion e_sob;  // 😢 Chorando
next;

mes "[Órfão]";
mes "Ninguém pode me ajudar...";

emotion e_sob2;  // 😭 Chorando alto
next;

if (select("Ajudar:Ignorar") == 1) {
	mes "[Órfão]";
	mes "Obrigado!";
	
	emotion e_thx;  // 🙏
} else {
	mes "[Órfão]";
	mes "...";
	
	emotion e_gg;  // 💀 Desanimado
}
```

### 4. Raiva e Frustração

```javascript
e_ag        // 😠 Angry - Irritado
e_an        // 😡 Furious - Furioso
e_dum       // 😤 Pissed - Muito irritado
e_dots      // 💢 Popping Veins - Veias saltando
```

**Exemplo:**

```javascript
mes "[Cliente Insatisfeito]";
mes "Isso é um absurdo!";

emotion e_ag;  // 😠
next;

mes "[Cliente Insatisfeito]";
mes "INACEITÁVEL!";

emotion e_an;  // 😡 Furioso
next;

mes "[Você]";
mes "Calma, vou resolver...";

emotion e_swt, getcharid(3);  // 😓 Você suando
```

### 5. Outros e Especiais

```javascript
e_zzz       // 😴 Sleeping - Dormindo
e_bzz       // 💡 Idea - Teve uma ideia
e_ic        // 🧊 Ice - Congelado
e_kis       // 😘 Kiss - Beijo
e_kis2      // 💋 Kiss Mark - Marca de batom
e_scissors  // ✌️ Peace/Victory - Vitória
e_rock      // ✊ Rock - Pedra (jokenpo)
e_paper     // 🖐️ Paper - Papel
e_cash      // 💰 Cash - Dinheiro
e_dice1     // 🎲 Dice - Dado (várias faces)
```

**Exemplo - NPC que dá dica:**

```javascript
mes "[Sábio]";
mes "Hmm, deixe-me pensar...";

emotion e_hmm;  // 🤔 Pensando
next;

mes "[Sábio]";
mes "Ah! Já sei!";

emotion e_bzz;  // 💡 Teve ideia!
next;

mes "[Sábio]";
mes "A resposta é 42!";
close;
```

---

## 🎬 Emotions no Jogador vs NPC

### Emotion no NPC (Padrão)

```javascript
emotion e_ho;  // Aparece acima do NPC que executou
```

### Emotion no Jogador

```javascript
emotion e_lv, getcharid(3);
//            └─ ID do jogador
//               Aparece acima do PLAYER
```

### Exemplo Comparativo

```javascript
prontera,150,150,4	script	Cupido	4_M_ORIENT01	{
	
	mes "[Cupido]";
	mes "Vou te dar sorte no amor!";
	
	emotion e_lv;  // ❤️ no CUPIDO
	next;
	
	specialeffect2 EF_BLESSING;
	
	mes "[Cupido]";
	mes "Pronto! Agora você está";
	mes "irresistível!";
	
	emotion e_lv, getcharid(3);  // ❤️ no JOGADOR
	next;
	
	mes "[Cupido]";
	mes "Boa sorte!";
	
	emotion e_scissors;  // ✌️ Vitória
	close;
}
```

**Resultado visual:**

```
PASSO 1:          PASSO 2:          PASSO 3:
  ❤️               ❤️                 ✌️
[Cupido]         [Player]          [Cupido]
```

---

## 🖼️ Comando `cutin` - Imagens de Personagem

### O Que São Cutins?

**Cutins** são imagens grandes de personagens que aparecem na tela durante diálogos, estilo **visual novel** ou RPGs japoneses.

```
┌─────────────────────────────────┐
│ Texto do diálogo aqui...        │
│                                 │
│                    ┌──────────┐ │
│                    │          │ │
│                    │  IMAGEM  │ │← Cutin
│                    │  DO NPC  │ │
│                    │          │ │
│                    └──────────┘ │
└─────────────────────────────────┘
```

### Sintaxe

```javascript
cutin "arquivo", posição;

// Posições:
0 = Esquerda inferior
1 = Centro inferior
2 = Direita inferior
3 = Centro tela (fullscreen)
255 = Fechar/Remover cutin
```

### Visualização de Posições

```
POSIÇÃO 0 (esquerda):
┌─────────────────────────┐
│ Diálogo...              │
│ ┌────┐                  │
│ │IMG │                  │
│ └────┘                  │
└─────────────────────────┘

POSIÇÃO 1 (centro):
┌─────────────────────────┐
│ Diálogo...              │
│      ┌────┐             │
│      │IMG │             │
│      └────┘             │
└─────────────────────────┘

POSIÇÃO 2 (direita):
┌─────────────────────────┐
│ Diálogo...              │
│                  ┌────┐ │
│                  │IMG │ │
│                  └────┘ │
└─────────────────────────┘

POSIÇÃO 3 (fullscreen):
┌─────────────────────────┐
│     ┌────────────┐      │
│     │            │      │
│     │   IMAGEM   │      │
│     │  FULLSIZE  │      │
│     │            │      │
│     └────────────┘      │
└─────────────────────────┘
```

### Cutins Disponíveis

#### Kafras

```javascript
"kafra_01"  // Kafra padrão (roxa)
"kafra_02"  // Kafra verde
"kafra_03"  // Kafra azul
"kafra_04"  // Kafra vermelha
"kafra_05"  // Kafra laranja
"kafra_06"  // Kafra rosa
"kafra_07"  // Kafra marrom
"kafra_08"  // Kafra preta
"kafra_09"  // Kafra especial
```

#### Classes e NPCs

```javascript
"soldier"       // Soldado
"swordman"      // Espadachim
"magician"      // Mago
"archer"        // Arqueiro
"acolyte"       // Acólito
"merchant"      // Mercador
"thief"         // Ladino

"priest"        // Padre/Priest
"wizard"        // Wizard
"blacksmith"    // Ferreiro
"hunter"        // Hunter
"assassin"      // Assassin
"knight"        // Knight
```

#### Monstros e Bosses

```javascript
"poring"        // Poring
"drops"         // Drops
"baphomet"      // Baphomet
"osiris"        // Osiris
"drake"         // Drake
"eddga"         // Eddga
```

---

## 📝 Exemplo Básico de Cutin

```javascript
prontera,150,150,4	script	Kafra	4_F_KAFRA1	{
	
	// Mostrar cutin no canto direito
	cutin "kafra_01", 2;
	
	mes "[Kafra]";
	mes "Bem-vindo aos serviços Kafra!";
	next;
	
	mes "[Kafra]";
	mes "Como posso ajudar você hoje?";
	next;
	
	// ★ CRÍTICO: Sempre fechar cutin!
	cutin "", 255;
	
	close;
}
```

**⚠️ IMPORTANTÍSSIMO:** Sempre feche o cutin com `cutin "", 255;` antes de `close`!

**Erro comum:**

```javascript
// ❌ ERRADO:
cutin "kafra_01", 2;
mes "Olá!";
close;  // ← Cutin fica presa na tela!

// ✅ CORRETO:
cutin "kafra_01", 2;
mes "Olá!";
cutin "", 255;  // ← Fecha cutin
close;
```

---

## 🎭 Combinando Emotions e Cutins

**O poder real está na combinação!**

```javascript
prontera,150,150,4	script	Sacerdotisa	4_F_SISTER	{
	
	// Mostrar cutin
	cutin "priest", 2;
	
	mes "[Sacerdotisa]";
	mes "Aventureiro! Preciso de sua ajuda!";
	
	// Adicionar emotion de urgência
	emotion e_omg, getnpcid(0);  // ❗😱
	next;
	
	mes "[Sacerdotisa]";
	mes "Monstros invadiram o templo!";
	mes "Eles estão destruindo tudo!";
	
	emotion e_sob, getnpcid(0);  // 😢 Chorando
	next;
	
	mes "[Sacerdotisa]";
	mes "Por favor, você pode nos salvar?";
	next;
	
	// Menu de escolha
	switch(select("Sim, vou ajudar!:Desculpe, não posso...")) {
		case 1:  // Aceita
			emotion e_thx, getnpcid(0);  // 🙏 Agradecimento
			
			mes "[Sacerdotisa]";
			mes "Obrigada! Que os deuses";
			mes "te protejam!";
			
			// Emotion no player
			emotion e_lv, getcharid(3);  // ❤️ no jogador
			next;
			
			mes "[Sacerdotisa]";
			mes "Aqui, leve esta bênção!";
			
			specialeffect2 EF_BLESSING;
			sc_start SC_BLESSING, 300000, 10;
			break;
		
		case 2:  // Recusa
			emotion e_swt, getnpcid(0);  // 😓 Desapontada
			
			mes "[Sacerdotisa]";
			mes "Entendo... Que pena...";
			
			emotion e_sob2, getnpcid(0);  // 😭
			break;
	}
	
	// Fechar cutin
	cutin "", 255;
	close;
}
```

**Análise do exemplo:**
- ✅ Cutin estabelece visual
- ✅ Emotions mostram emoções
- ✅ Emotions no player criam conexão
- ✅ Timing sincronizado
- ✅ Cutin fechado corretamente

---

## 🎬 Técnicas Cinematográficas

### 1. Mudança de Cutin (Troca de Personagem)

```javascript
mes "[Rei]";
cutin "king", 2;
mes "Traga-me a espada lendária!";
next;

// Trocar para outro personagem
cutin "", 255;  // Fecha anterior
cutin "knight", 0;  // Abre novo (esquerda)

mes "[Cavaleiro]";
mes "Sim, Vossa Majestade!";
next;

cutin "", 255;
```

### 2. Sequência Dramática

```javascript
mes "[???]";
cutin "baphomet", 3;  // Fullscreen (intimidador)
mes "Vocês... ousam me desafiar?";

emotion e_an;  // 😡 Furioso
next;

mes "[Baphomet]";
mes "MORRAM!";

specialeffect EF_FIREWALL;
next;

cutin "", 255;
```

### 3. Revelação Surpresa

```javascript
mes "[Mercador]";
cutin "merchant", 2;
mes "Tenho algo especial para você...";

emotion e_bzz;  // 💡 Ideia
next;

mes "[Mercador]";
mes "Mas... você está preparado?";

emotion e_hmm;  // 🤔
next;

// Revelar identidade
cutin "", 255;
cutin "wizard", 2;  // Troca para mago!

mes "[Grande Mago]";
mes "Na verdade, sou o Grande Mago!";

emotion e_omg, getcharid(3);  // ❗ Player surpreso!
next;

cutin "", 255;
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **emotion** - Expressões visuais acima da cabeça  
✅ **50+ emotions** - Todas as categorias  
✅ **Emotion no NPC** - `emotion e_nome;`  
✅ **Emotion no jogador** - `emotion e_nome, getcharid(3);`  
✅ **cutin** - Imagens de personagem  
✅ **4 posições** - 0, 1, 2, 3, 255  
✅ **Sempre fechar** - `cutin "", 255;`  
✅ **Combinação** - Emotions + Cutins  
✅ **Timing** - Sincronizar com diálogo  
✅ **Técnicas cinematográficas** - Troca, drama, surpresa  

### Checklist de Uso Profissional

- [ ] Emotions combinam com contexto emocional?
- [ ] Timing natural (não spam)?
- [ ] Cutins fecham antes de close?
- [ ] Usa emotions no player quando apropriado?
- [ ] Posição do cutin adequada?
- [ ] Não abusa (menos é mais)?
- [ ] Testa visualmente no jogo?

---

## 🔗 Próximos Passos

**Próxima Aula:** Efeitos Especiais em Diálogos

Você aprenderá:
- specialeffect e specialeffect2
- Efeitos visuais completos (fogo, gelo, luz)
- soundeffect (sons)
- Timing de efeitos
- Criar sequências cinematográficas
- Combinar tudo para máximo impacto

**Prepare-se para:** Transformar diálogos em cinema!

---

**[→ Próxima Aula: Efeitos Especiais](aula-05-efeitos-especiais.md)**

[← Aula Anterior](aula-03-input-prompt.md) | [Voltar ao Módulo](README.md)
