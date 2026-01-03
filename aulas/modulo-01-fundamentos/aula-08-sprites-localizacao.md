# Aula 08: Sprites, Localização e Orientação

## 🎯 Objetivo da Aula

Dominar o sistema de coordenadas do Ragnarok Online, entender como posicionar NPCs com precisão e escolher sprites adequados para cada tipo de personagem.

**Duração estimada:** 1h 30min  
**Nível:** Iniciante  
**Tipo:** Teórica/Prática

---

## 📖 Por Que Isso Importa?

Criar um NPC funcional é importante, mas **onde ele aparece** e **como ele parece** faz TODA diferença na experiência do jogador!

### Analogia do Mundo Real

```
LOJA FÍSICA:                NPC:
├─ Localização (Av. X, 123) ├─ Coordenadas (mapa, X, Y)
├─ Vitrine atrativa         ├─ Sprite adequado
├─ Voltada para rua         ├─ Direção correta
└─ Fácil de achar           └─ Local estratégico
```

Uma loja no meio do nada com vitrine feia **não vende**. Um NPC mal posicionado com sprite errado **ninguém usa**!

---

## 💡 Sistema de Coordenadas do RO

### Como Funciona o Sistema X,Y

```
   0                    X (Largura) →                   375
 0 ┌─────────────────────────────────────────────────────┐
   │                                                     │
   │                    MAPA PRONTERA                    │
   │                                                     │
 Y │                                                     │
 ( │                     (150,150)                       │
 A │                         ●                           │
 l │                      [NPC]                          │
 t │                                                     │
 u │                                                     │
 r │                                                     │
 a │                                                     │
 ) │                                                     │
 ↓ │                                                     │
375└─────────────────────────────────────────────────────┘

ORIGEM: Canto superior esquerdo (0,0)
X aumenta → para DIREITA
Y aumenta ↓ para BAIXO
```

**Cada mapa tem tamanho diferente:**

```
MAPAS COMUNS:
prontera: 0-374 x 0-374 (375×375)
geffen:   0-289 x 0-289 (290×290)
payon:    0-274 x 0-287 (275×288)
morocc:   0-287 x 0-287 (288×288)

Se usar coordenadas fora do limite:
→ NPC não aparece
→ Erro no console
```

---

## 🗺️ Descobrindo Coordenadas

### Método 1: Comando `/where`

```
In-game:
1. Abra chat (Enter)
2. Digite: /where
3. Resultado: "prontera (150, 180)"
            ├─ Mapa
            ├─ X
            └─ Y
```

### Método 2: Comando `@go`

```
@go 0  → Prontera (150, 180)
@go 1  → Morroc (156, 93)
@go 2  → Geffen (120, 59)
...

Observe o console do map-server:
[Info]: Player warped to prontera (150,180)
```

### Método 3: `@jump` (GM)

```
@jump 150 180

Teleporta para coordenadas específicas
Útil para testar posições!
```

### Método 4: Ver NPCs Oficiais

```
Abra: npc/pre-re/cities/prontera.txt

Exemplo:
prontera,146,86,6	script	Soldier#prt::PrtSoldier	4_M_JOB_KNIGHT1

Veja as coordenadas usadas
Aprenda com os oficiais!
```

---

## 🎯 Escolhendo Coordenadas Estratégicas

### Locais Ruins ❌

```
❌ Dentro de paredes
❌ Muito longe do spawn
❌ Sobrepondo outros NPCs
❌ Em áreas de PvP
❌ No meio do caminho (bloqueia)
❌ Coordenadas fora do mapa
```

### Locais Bons ✅

```
✅ Perto do spawn point
✅ Próximo a outros serviços (Kafra, loja)
✅ Área aberta (fácil de clicar)
✅ Visível no caminho
✅ Agrupado por função
```

### Exemplos Práticos

**Prontera:**

```javascript
// Centro (visível, movimentado)
prontera,150,180,4

// Perto da Kafra (serviços agrupados)
prontera,145,165,4

// Entrada do castelo (local icônico)
prontera,156,245,4

// Fountain area (ponto de encontro)
prontera,145,178,4
```

**Geffen:**

```javascript
// Centro da cidade (movimentado)
geffen,120,100,4

// Perto da Torre de Magia
geffen,120,59,4

// Área de lojas
geffen,123,150,4
```

---

## 🧭 Sistema de Direção (0-7)

### Os 8 Pontos Cardeais

```
        NORTE
          ↑
     7    0    1
      ↖   ↑   ↗

  6  ← [NPC] →  2
OESTE         LESTE

      ↙   ↓   ↘
     5    4    3
          ↓
         SUL

NÚMERO: DIREÇÃO
0: Norte (↑)
1: Nordeste (↗)
2: Leste (→)
3: Sudeste (↘)
4: Sul (↓)       ← MAIS USADO!
5: Sudoeste (↙)
6: Oeste (←)
7: Noroeste (↖)
```

### Por Que a Direção Importa?

**Direção 4 (Sul) - Mais Comum:**

```
┌─────────┐
│  NPC    │ ← Sprite de costas
│   ↓     │
│  O O    │ ← Jogadores veem o ROSTO
│ [Players]
└─────────┘

VANTAGEM:
- Jogadores veem rosto do NPC
- Visual mais amigável
- Padrão do RO oficial
```

**Direção 0 (Norte) - Menos Usado:**

```
┌─────────┐
│ [Players]│
│  O O    │ ← Jogadores
│   ↑     │
│  NPC    │ ← Sprite de frente (costas para player)
└─────────┘

DESVANTAGEM:
- Jogadores veem costas do NPC
- Menos convidativo
```

### Quando Usar Cada Direção?

**Direção 4 (Sul) - 90% dos casos:**
```javascript
prontera,150,150,4	script	Vendedor	4_M_BARBER
                  ↑
              Olhando para baixo
```

**Direção 2/6 (Leste/Oeste) - NPCs em fila:**
```javascript
prontera,140,150,2	script	NPC1	1_M_01  // →
prontera,145,150,2	script	NPC2	1_M_01  // →
prontera,150,150,2	script	NPC3	1_M_01  // →

RESULTADO:
← Player   → NPC1  → NPC2  → NPC3
```

**Direção 0/4 (Norte/Sul) - NPCs face-to-face:**
```javascript
prontera,150,150,4	script	Guarda1	4_M_JOB_KNIGHT1  // ↓
prontera,150,155,0	script	Guarda2	4_M_JOB_KNIGHT1  // ↑

RESULTADO:
  Guarda1 ↓
     ↕ (se olhando)
  Guarda2 ↑
```

---

## 🎭 Sprites: Aparência do NPC

### O Que São Sprites?

**Sprite** = Modelo 3D/2D que representa visualmente o NPC.

```
CÓDIGO:                    VISUALIZAÇÃO:
script	Healer	1_F_PRIEST    →    [👩‍⚕️ Freira]
script	Vendor	4_M_BARBER     →    [💈 Barbeiro]
script	Guard	4_M_JOB_KNIGHT1 →    [⚔️ Cavaleiro]
```

### Categorias de Sprites

#### 1. Kafras (Assistentes)

```javascript
4_F_KAFRA1  // Kafra padrão (roxa)
4_F_KAFRA2  // Kafra verde
4_F_KAFRA3  // Kafra azul
4_F_KAFRA4  // Kafra vermelha
4_F_KAFRA5  // Kafra laranja
4_F_KAFRA6  // Kafra rosa
4_F_KAFRA7  // Kafra marrom
4_F_KAFRA8  // Kafra preta

USO: NPCs de serviço, assistentes
```

#### 2. Comerciantes/Vendedores

```javascript
4_M_BARBER      // Barbeiro
4_M_MANAGER     // Gerente
4_M_ORIENT01    // Oriental masculino
4_F_ORIENT01    // Oriental feminino
4_M_SITDOWN     // Sentado
4_M_INDE        // Indiano

USO: Lojas, vendedores
```

#### 3. Religiosos/Healers

```javascript
1_F_PRIEST      // Padre feminino
1_M_PASTOR      // Padre masculino
4_F_SISTER      // Freira
1_M_PASTOR      // Pastor
4_F_MONK        // Monge feminino
1_M_MONK        // Monge masculino

USO: Healers, NPCs de quest
```

#### 4. Guerreiros/Guardas

```javascript
4_M_JOB_KNIGHT1  // Cavaleiro 1
4_M_JOB_KNIGHT2  // Cavaleiro 2
4_M_SWORDMAN     // Espadachim
4_M_ROGUE        // Rogue
4_F_VALKYRIE     // Valkyrie

USO: Guardas, NPCs de combate
```

#### 5. Magos/Sábios

```javascript
4_M_SAGE_C       // Sábio
4_M_WIZARD       // Mago masculino
4_F_WIZARD       // Mago feminino
4_M_ALCHE_A      // Alquimista
4_F_GENETIC      // Geneticista

USO: NPCs de magia, professores
```

#### 6. Classes de Jogador

```javascript
// 1st Jobs
4_M_THIEF01      // Thief
4_F_ARCHER       // Archer
4_M_ACOLYTE      // Acolyte

// 2nd Jobs
4_M_ASSASSIN     // Assassin
4_M_HUNTER       // Hunter
4_F_PRIEST       // Priest

USO: NPCs que representam classes
```

#### 7. NPCs Especiais

```javascript
4_M_SANTA        // Papai Noel
4_F_MASK1        // Mascarada
4_M_KHMAN        // Koreano
4_M_YOYOROGUE    // Yoyo Rogue
4_M_YOUNGKNIGHT  // Cavaleiro jovem

USO: Eventos, NPCs temáticos
```

#### 8. Monstros Como NPCs

```javascript
PORING           // Poring
DROPS            // Drops
POPORING         // Poporing
LUNATIC          // Lunatic
BAPHOMET         // Baphomet (boss)

USO: NPCs cômicos, eventos
```

#### 9. NPCs Invisíveis

```javascript
HIDDEN_NPC       // Completamente invisível
FAKE_NPC         // NPC fantasma
CLEAR_NPC        // Limpo

USO: Scripts de background, events
```

---

## 🎨 Escolhendo o Sprite Certo

### Por Função do NPC

```
FUNÇÃO           SPRITE RECOMENDADO
═══════════════  ══════════════════
Healer           1_F_PRIEST, 4_F_SISTER
Warper           4_M_SAGE_C, 4_F_TELEPORTER
Vendedor         4_M_BARBER, 4_M_MANAGER
Guarda           4_M_JOB_KNIGHT1
Quest Giver      4_F_KAFRA1, 4_M_ORIENT01
Event NPC        4_M_SANTA (sazonal)
Background       HIDDEN_NPC
Buffer           1_M_PASTOR, 4_F_SISTER
Info/Guia        4_F_KAFRA1, 4_M_SAGE_C
```

### Dicas de Seleção

```
✓ BOM:
- Sprite combina com função
- Healer → Priest/Sister
- Warper → Sage/Mage
- Vendedor → Merchant

✗ RUIM:
- Healer → 4_M_BARBER (?)
- Warper → PORING (confuso)
- Vendedor → 4_M_JOB_KNIGHT1 (?)
```

---

## 🧪 Exercício Prático: Posicionar NPCs

### Desafio 1: Healer em 5 Cidades

Crie um healer em 5 cidades principais:

```javascript
// Prontera - Centro
prontera,150,185,4	script	Healer#prt	4_F_SISTER	{
	mes "Cura grátis!";
	percentheal 100,100;
	close;
}

// Geffen - Perto da torre
geffen,120,59,4	duplicate(Healer#prt)	Healer#gef	4_F_SISTER

// Payon - Centro
payon,152,75,4	duplicate(Healer#prt)	Healer#pay	4_F_SISTER

// Morroc - Oasis
morocc,156,93,4	duplicate(Healer#prt)	Healer#moc	4_F_SISTER

// Alberta - Porto
alberta,28,234,4	duplicate(Healer#prt)	Healer#alb	4_F_SISTER
```

### Desafio 2: Guardas na Entrada

Crie guardas olhando um para o outro:

```javascript
// Guarda esquerdo (olhando →)
prontera,140,200,2	script	Guarda#1	4_M_JOB_KNIGHT1	{
	mes "Alto lá!";
	close;
}

// Guarda direito (olhando ←)
prontera,145,200,6	script	Guarda#2	4_M_JOB_KNIGHT1	{
	mes "Identificação!";
	close;
}

VISUALIZAÇÃO:
  Guarda#1 → ← Guarda#2
```

### Desafio 3: Linha de Vendedores

```javascript
prontera,130,150,4	script	Vendor1	4_M_BARBER	{
	mes "Vendo armas!";
	close;
}

prontera,135,150,4	script	Vendor2	4_M_MANAGER	{
	mes "Vendo armaduras!";
	close;
}

prontera,140,150,4	script	Vendor3	4_M_ORIENT01	{
	mes "Vendo acessórios!";
	close;
}
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **Sistema de coordenadas** - X,Y, origem e limites  
✅ **Como descobrir coordenadas** - /where, @jump, arquivos  
✅ **Locais estratégicos** - Onde posicionar NPCs  
✅ **Sistema de direção** - 0-7, quando usar cada  
✅ **Sprites por categoria** - 100+ opções  
✅ **Escolher sprite certo** - Função → Aparência  
✅ **Duplicate** - Reusar NPCs em múltiplos locais  

### Checklist de Compreensão

- [ ] Entendo o sistema X,Y de coordenadas?
- [ ] Sei usar /where para descobrir posição?
- [ ] Conheço a direção mais usada (4)?
- [ ] Sei escolher sprite adequado por função?
- [ ] Consigo posicionar NPCs estrategicamente?

Se SIM para todas → **Próxima aula!** 🎉

---

## 🔗 Próximos Passos

**Próxima Aula:** Variáveis - Tipos e Escopos

Você aprenderá:
- Todos os 6 tipos de variáveis em detalhes
- Quando usar cada escopo
- Persistência vs temporariedade
- Arrays e strings
- Boas práticas com variáveis

**Prepare-se para:** Dominar o gerenciamento de dados!

---

**[→ Próxima Aula: Variáveis](aula-09-variaveis.md)**

[← Aula Anterior](aula-07-sintaxe-runtime.md) | [Voltar ao Módulo](README.md)
