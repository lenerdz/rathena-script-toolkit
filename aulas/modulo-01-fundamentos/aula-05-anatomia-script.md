# Aula 05: Anatomia de um Script - Sintaxe Top-Level

## 🎯 Objetivo da Aula

Dissecar completamente a estrutura de um script rAthena, entendendo cada parte da sintaxe top-level (definição de NPCs) e como o código é interpretado.

**Duração estimada:** 2 horas  
**Nível:** Iniciante  
**Tipo:** Teórica/Prática

---

## 📖 Por Que Isso Importa?

Imagine aprender um idioma novo. Você não decora frases aleatórias - você aprende a **gramática**:
- Sujeito + Verbo + Objeto
- Como formar perguntas
- Como conjugar verbos

**Sintaxe de script = Gramática do rAthena**

Sem entender a estrutura, você apenas copia código sem saber o que está fazendo. **Com a anatomia**, você cria qualquer coisa!

### Analogia do Mundo Real

```
RECEITA DE BOLO:             SCRIPT RATHENA:
├─ Título do bolo            ├─ Nome do NPC
├─ Lista de ingredientes     ├─ Sintaxe top-level
├─ Temperatura do forno      ├─ Localização/sprite
└─ Passo a passo            └─ Código runtime { }
```

Você precisa saber **onde** colocar cada ingrediente e **quando** misturar!

---

## 💡 Dois Níveis de Sintaxe

rAthena tem **2 tipos** de sintaxe:

### 1. Sintaxe Top-Level

```
DEFINE O QUE É:
- Tipo de NPC (script, warp, shop, monster)
- Onde aparece (mapa, coordenadas)
- Como parece (sprite)
- Nome

USA TABS (não espaços!)
```

### 2. Sintaxe Runtime

```
DEFINE O QUE FAZ:
- Comandos executados
- Lógica (if/else, loops)
- Interação com jogador

Dentro de { }
USA PONTO-E-VÍRGULA ;
```

**Visualização:**

```javascript
// ════════ TOP-LEVEL (TABS) ════════
prontera,150,150,4	script	Vendedor	4_M_BARBER	{
	// ════════ RUNTIME (código) ════════
	mes "Olá!";
	close;
}
```

---

## 🎨 Anatomia Completa de um NPC

### Script Básico

```javascript
prontera,150,150,4	script	MeuNPC	1_M_01	{
	mes "Olá, mundo!";
	close;
}
```

### Dissecação Parte por Parte

```
┌─────────────────────────────────────────────────────┐
│ prontera,150,150,4  script  MeuNPC  1_M_01  {      │
└─────────────────────────────────────────────────────┘
   │        │   │  │    │       │        │      │
   │        │   │  │    │       │        │      └─ Abre bloco
   │        │   │  │    │       │        └─ Sprite (aparência)
   │        │   │  │    │       └─ Nome visível
   │        │   │  │    └─ Tipo (script/warp/shop/etc)
   │        │   │  └─ Direção (0-7)
   │        │   └─ Coordenada Y
   │        └─ Coordenada X
   └─ Nome do mapa
```

**Separadores: TAB (não espaço!)**

```
✓ CORRETO:
prontera[TAB]150[TAB]150[TAB]4[TAB]script[TAB]...

✗ ERRADO:
prontera 150 150 4 script ...
prontera    150    150...
```

---

## 🗺️ Parte 1: Localização (mapa,x,y,dir)

### Mapa

```javascript
prontera,150,150,4  // Mapa Prontera
geffen,100,100,4    // Mapa Geffen
payon,150,150,4     // Mapa Payon
```

**Mapas comuns:**

```
CIDADES:
prontera  - Capital
geffen    - Cidade mágica
payon     - Vila oriental
morroc    - Deserto
alberta   - Porto
izlude    - Ilha
aldebaran - Cidade do relógio

DUNGEONS:
prt_sewb1 - Esgoto de Prontera
gef_dun00 - Dungeon de Geffen
pay_dun00 - Caverna de Payon

ESPECIAIS:
new_1-1   - Training Ground
guild_vs1 - Arena PvP
```

**Nome exato importa!**

```
✓ prontera
✗ Prontera (maiúscula)
✗ pront (incompleto)
✗ prontera.gat (não precisa .gat)
```

### Coordenadas X,Y

```
SISTEMA DE COORDENADAS:
   0,0 = Canto superior esquerdo
   
   0     X (largura) →    500
 0 ┌─────────────────────────┐
   │                         │
 Y │         (150,150)       │
 (altura)       ●            │
   │                         │
 ↓ │                         │
500└─────────────────────────┘
```

**Como descobrir coordenadas:**

```
In-game:
1. Digite: /where
2. Mostra: prontera (X:150 Y:180)

Ou use @go e observe console
```

**Limites:**

```
Cada mapa tem tamanho diferente:

prontera: 0-375 x 0-375
geffen: 0-290 x 0-290

Se usar coordenadas inválidas:
NPC não aparece (erro no console)
```

### Direção (0-7)

```
NPC OLHA PARA ONDE:

     7   0   1
      ↖  ↑  ↗
   6  ← NPC →  2
      ↙  ↓  ↘
     5   4   3

MAIS USADO:
4 = Sul (olhando pra baixo)
```

**Exemplo visual:**

```javascript
// NPC olhando para BAIXO (player vê o rosto)
prontera,150,150,4	script	Guia	1_M_01	{ }
                  ↑
              Direção 4 = Sul
```

---

## 🏷️ Parte 2: Tipo do Objeto

### script - NPC com código

```javascript
mapa,x,y,dir	script	Nome	Sprite	{
	// Código aqui
}
```

**Uso:** NPCs com diálogo, lógica, qualquer coisa!

### warp - Portal de teleporte

```javascript
mapa,x,y	warp	Nome	tamanhoX,tamanhoY,destinoMapa,destX,destY

// Exemplo:
prontera,155,100	warp	prt001	2,2,geffen,120,150
```

**Parâmetros:**

```
2,2 = Área 2x2 (player pisa e warpa)
geffen,120,150 = Destino
```

### shop - Loja de itens

```javascript
mapa,x,y,dir	shop	Nome	Sprite	item:preço,item:preço,...

// Exemplo:
prontera,150,200,4	shop	Farmácia	4_F_NURSE	501:50,502:200
```

**Itens:**

```
501 = Red Potion, preço 50z
502 = Orange Potion, preço 200z
```

### cashshop - Loja de Cash Points

```javascript
mapa,x,y,dir	cashshop	Nome	Sprite	item:preço,item:preço

// Exemplo:
prontera,150,210,4	cashshop	Shop VIP	4_M_MANAGER	7227:100
```

### monster - Spawn de monstro

```javascript
mapa,x,y,areaX,areaY	monster	Nome	MobID,Quantidade,RespawnTime

// Exemplo:
prontera,150,150,5,5	monster	Poring	1002,10,60000
```

**Parâmetros:**

```
5,5 = Área 5x5 onde mobs spawnam
1002 = ID do Poring
10 = Quantidade
60000 = 60 segundos para respawn
```

### duplicate - Duplicar NPC existente

```javascript
mapa,x,y,dir	duplicate(OriginalName)	NovoNome	Sprite

// Exemplo:
geffen,120,100,4	duplicate(Healer#prt)	Healer#gef	4_F_SISTER
```

**Por quê duplicar?**

```
✓ Reusar código
✓ Healer em várias cidades
✓ Não duplica lógica (menos bugs)
```

---

## 👤 Parte 3: Nome do NPC

### Sintaxe

```javascript
script	MeuNPC	Sprite
script	Vendedor#001	Sprite  // Com identificador único
```

**Regras:**

```
✓ Sem espaços: Vendedor_Legal
✗ Com espaços: Vendedor Legal (erro!)

✓ Alfanumérico: Healer123
✗ Caracteres especiais: Vendedor@teste (erro!)

✓ Underscores: Meu_NPC
✓ Hashtag para ID: Healer#prt, Healer#gef
```

### Por Que Usar # (Identificador)?

```javascript
// Se você tem Healer em 3 cidades:

prontera,150,150,4	script	Healer	1_F_PRIEST	{ }
geffen,120,100,4	script	Healer	1_F_PRIEST	{ }
                              ↑
                        ERRO: Nome duplicado!

// CORRETO:
prontera,150,150,4	script	Healer#prt	1_F_PRIEST	{ }
geffen,120,100,4	script	Healer#gef	1_F_PRIEST	{ }
                              ↑
                        Nome único!
```

**Nome exibido vs Nome interno:**

```javascript
// Nome interno: Healer#prt
// Nome exibido in-game: [Healer]

mes "[Healer]";  // Aparece "Healer" (sem #prt)
```

---

## 🎭 Parte 4: Sprite (Aparência)

### Como Funciona

```javascript
script	Nome	1_M_01
              ↑
         ID do sprite
```

**Sprite = Modelo 3D/2D do NPC**

### Sprites Comuns

```
KAFRAS (Assistentes):
4_F_KAFRA1 até 4_F_KAFRA8

MERCHANTS:
4_M_BARBER       - Barbeiro
4_M_MANAGER      - Gerente
4_M_ORIENT01     - Oriental

PRIESTS/HEALERS:
1_F_PRIEST       - Padre (F = feminino)
1_M_PASTOR       - Padre (M = masculino)
4_F_SISTER       - Freira

WARRIORS:
4_M_JOB_KNIGHT1  - Cavaleiro
4_M_SWORDMAN     - Espadachim

MAGES:
4_M_SAGE_C       - Sábio
4_F_GENETIC      - Alquimista

MONSTERS (SIM!):
PORING           - Poring
DROPS            - Drops

INVISÍVEL:
HIDDEN_NPC       - NPC invisível
FAKE_NPC         - NPC fantasma
```

### Como Descobrir IDs de Sprite

**Método 1: Ver código oficial**

```
Abra: npc/pre-re/merchants/refine.txt
Veja sprites usados
```

**Método 2: Database online**

```
https://rathena.org/board/files/file/2766-sprites/
Lista completa de sprites
```

**Método 3: Trial and error**

```
Tente sprites e veja in-game (@reloadscript)
```

### Quando Usar Sprite Invisível

```javascript
// NPC que apenas executa código (sem clique)
prontera,0,0	script	EventController	HIDDEN_NPC	{
	// Evento automático
}
```

---

## 🧬 Sintaxe Completa em Exemplos

### Exemplo 1: NPC de Diálogo Simples

```javascript
prontera,150,180,4	script	Guia	4_F_KAFRA1	{
	mes "[Guia]";
	mes "Bem-vindo a Prontera!";
	close;
}
```

**Lendo:**

```
- Mapa: prontera
- Posição: 150,180
- Olhando: Sul (4)
- Tipo: script
- Nome: Guia
- Aparência: Kafra
- Faz: Mostra mensagem
```

### Exemplo 2: Portal de Teleporte

```javascript
prontera,156,100	warp	warp001	2,2,geffen,120,150
```

**Lendo:**

```
- Em: prontera (156,100)
- Tipo: warp
- Nome: warp001
- Área: 2x2 tiles
- Destino: geffen (120,150)
```

### Exemplo 3: Loja de Itens

```javascript
prontera,140,200,4	shop	Farmácia	4_F_NURSE	501:50,502:200,503:500
```

**Lendo:**

```
- Loja em: prontera (140,200)
- Vendedora: Enfermeira
- Vende:
  * Red Potion (501) por 50z
  * Orange Potion (502) por 200z
  * Yellow Potion (503) por 500z
```

### Exemplo 4: Spawn de Monstros

```javascript
prontera,180,200,10,10	monster	Poring	1002,5,30000
```

**Lendo:**

```
- Área: prontera (180,200) ±10 tiles
- Monster: Poring (ID 1002)
- Quantidade: 5
- Respawn: 30 segundos (30000ms)
```

### Exemplo 5: NPC Duplicado

```javascript
// Original
prontera,150,150,4	script	Healer#prt	1_F_PRIEST	{
	mes "[Healer]";
	mes "Cura grátis!";
	percentheal 100,100;
	close;
}

// Duplicatas em outras cidades
geffen,120,100,4	duplicate(Healer#prt)	Healer#gef	1_F_PRIEST
payon,180,150,4	duplicate(Healer#prt)	Healer#pay	1_F_PRIEST
alberta,120,80,4	duplicate(Healer#prt)	Healer#alb	1_F_PRIEST
```

**Benefício:** Código em 1 lugar só!

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Espaços ao invés de TABs

```javascript
// ✗ ERRADO (espaços):
prontera 150 150 4 script Teste 1_M_01 { }

// ✓ CORRETO (tabs):
prontera[TAB]150[TAB]150[TAB]4[TAB]script[TAB]Teste[TAB]1_M_01	{ }
```

**Solução VS Code:**

```
1. Selecione a linha
2. Ctrl+H (Find and Replace)
3. Find: "    " (4 espaços)
4. Replace: "\t" (TAB)
```

### Erro 2: Nome de Mapa Errado

```javascript
// ✗ ERRADO:
Prontera,150,150,4  // Maiúscula
pront,150,150,4     // Incompleto

// ✓ CORRETO:
prontera,150,150,4
```

**Console mostra:**

```
[Error]: Unknown map 'Prontera'
```

### Erro 3: Coordenadas Inválidas

```javascript
// ✗ ERRADO (fora do mapa):
prontera,999,999,4

// ✓ CORRETO (dentro):
prontera,150,150,4
```

**Console mostra:**

```
[Warning]: NPC is outside map boundaries
```

### Erro 4: Sprite Inexistente

```javascript
// ✗ ERRADO:
script	Teste	SPRITE_FAKE

// ✓ CORRETO:
script	Teste	1_M_01
```

**Console mostra:**

```
[Warning]: Unknown sprite 'SPRITE_FAKE'
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **2 níveis de sintaxe**: Top-level e Runtime  
✅ **Anatomia completa**: mapa,x,y,dir tipo nome sprite  
✅ **5 tipos de objetos**: script, warp, shop, cashshop, monster  
✅ **Sistema de coordenadas**: X,Y, direção 0-7  
✅ **Sprites**: Como escolher aparência do NPC  
✅ **Duplicação**: Reusar código com duplicate  
✅ **Erros comuns**: TABs, nomes, coordenadas  

### Checklist de Compreensão

- [ ] Sei a diferença entre top-level e runtime?
- [ ] Entendo cada parte da sintaxe?
- [ ] Posso criar um NPC simples do zero?
- [ ] Sei usar TABs corretamente?
- [ ] Conheço os tipos de objetos?

Se SIM para todas → **Próxima aula!** 🎉

---

## 🔗 Próximos Passos

**Próxima Aula:** Primeiro NPC - Projeto Prático

Finalmente vamos **criar de verdade**:
- NPC informativo completo
- Aplicar toda a sintaxe aprendida
- Testar in-game
- Iterar e melhorar

**Prepare-se para:** Programar seu primeiro NPC funcional!

---

**[→ Próxima Aula: Primeiro NPC](aula-06-primeiro-npc.md)**

[← Aula Anterior](aula-04-ferramentas.md) | [Voltar ao Módulo](README.md)
