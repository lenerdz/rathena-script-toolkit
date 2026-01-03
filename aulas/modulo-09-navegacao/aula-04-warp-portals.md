# Aula 04: Warp NPCs e Portais

## 🎯 Objetivo da Aula

Dominar a criação de NPCs warp e portais invisíveis, compreendendo quando usar cada tipo e suas aplicações práticas.

**Duração estimada:** 1 hora  
**Nível:** Intermediário

---

## 📖 NPCs vs Portais: Qual a Diferença?

Até agora criamos NPCs que o jogador clica e conversa. Mas e se você quiser que o teleporte seja **automático** quando pisar em um local?

### Tipos de Warp:

| Tipo | Como Funciona | Quando Usar |
|------|---------------|-------------|
| **NPC Script** | Jogador clica no NPC | Menu de escolhas, diálogos |
| **Warp Portal** | Jogador pisa e teleporta | Conexões entre mapas |
| **Warp Invisível** | Portal invisível | Transições suaves |

Nesta aula focaremos em **Warp Portals**!

---

## 🌀 Entendendo Warp Portals

###  O que é um Warp Portal?

É uma área no mapa que, quando pisada, teleporta automaticamente o jogador.

**Exemplo visual:**
```
Mapa A          Warp           Mapa B
┌─────────┐     Portal      ┌─────────┐
│         │      [◉]  ──────→│         │
│ Player ─┘                  └─ Player │
└─────────┘                   └─────────┘
```

### Sintaxe Básica:

```javascript
mapa_origem, x, y, direção	warp	nome	span_x, span_y, mapa_destino, dest_x, dest_y
```

**Parâmetros explicados:**

1. **mapa_origem**: Onde o warp está
2. **x, y**: Posição do centro do warp
3. **direção**: Direção visual (geralmente 0)
4. **nome**: Nome único do warp
5. **span_x, span_y**: Tamanho da área do warp
6. **mapa_destino**: Para onde teleporta
7. **dest_x, dest_y**: Coordenadas de chegada

---

## 💡 Exemplo Básico: Portal Entre Cidades

Vamos criar um portal que conecta Prontera a Geffen:

```javascript
//═══════════════════════════════════════════════════════════
// PORTAL: PRONTERA → GEFFEN
//═══════════════════════════════════════════════════════════

// Portal em Prontera (leva para Geffen)
prontera,200,200,0	warp	prt2gef	2,2,geffen,120,100
```

**Análise linha por linha:**

```javascript
prontera,200,200,0
```
- Portal está em Prontera na posição 200,200
- Direção 0 (não importa muito para warp)

```javascript
warp	prt2gef
```
- Tipo: `warp` (portal automático)
- Nome: `prt2gef` (único, use convenção clara)

```javascript
2,2
```
- **span_x = 2**: Portal tem 2 células para cada lado (total: 5 células na horizontal)
- **span_y = 2**: Portal tem 2 células para cima/baixo (total: 5 células na vertical)
- Área total: 5x5 células

```javascript
geffen,120,100
```
- Destino: mapa `geffen`
- Posição de chegada: 120,100

### Visualização do Span:

```
span_x=2, span_y=2

      y
      ↑
    2 | [ ][ ][ ][ ][ ]
    1 | [ ][ ][ ][ ][ ]
    0 | [ ][ ][X][ ][ ]  ← X = centro (200,200)
   -1 | [ ][ ][ ][ ][ ]
   -2 | [ ][ ][ ][ ][ ]
      └──────────────→ x
       -2 -1  0 +1 +2

Qualquer célula com [ ] ativa o warp!
```

---

## 🎓 Portal Bidirecional

Geralmente você quer ir E voltar:

```javascript
//═══════════════════════════════════════════════════════════
// PORTAIS BIDIRECIONAIS: PRONTERA ↔ GEFFEN
//═══════════════════════════════════════════════════════════

// Portal em Prontera (vai para Geffen)
prontera,200,200,0	warp	prt2gef	2,2,geffen,120,100

// Portal em Geffen (volta para Prontera)
geffen,120,100,0	warp	gef2prt	2,2,prontera,200,200
```

**Importante:** 
- São 2 warps SEPARADOS
- Cada um precisa de nome único
- Coordenadas de destino do segundo = origem do primeiro

---

## 🔍 Tamanho do Portal: Span Explicado

O `span` define a área de ativação. Quanto maior, mais fácil ativar!

### Span Pequeno (1,1):

```javascript
prontera,150,150,0	warp	small_portal	1,1,geffen,120,100
```

Área: 3x3 células
```
[ ][ ][ ]
[ ][X][ ]
[ ][ ][ ]
```

**Uso:** Portais secretos, entrada de dungeons

### Span Médio (2,2):

```javascript
prontera,150,150,0	warp	medium_portal	2,2,geffen,120,100
```

Área: 5x5 células
```
[ ][ ][ ][ ][ ]
[ ][ ][ ][ ][ ]
[ ][ ][X][ ][ ]
[ ][ ][ ][ ][ ]
[ ][ ][ ][ ][ ]
```

**Uso:** Conexões entre mapas normais

### Span Grande (5,5):

```javascript
prontera,150,150,0	warp	large_portal	5,5,geffen,120,100
```

Área: 11x11 células

**Uso:** Entradas de cidades, portões principais

---

## 🎨 Portais Invisíveis vs Visíveis

### Portal Invisível (Padrão)

Por padrão, portais são invisíveis:

```javascript
prontera,150,150,0	warp	invisible	2,2,geffen,120,100
```

Jogador não vê nada, só pisa e teleporta!

**Uso:** 
- Conexões naturais entre mapas
- Transições suaves
- Saídas de dungeons

### Portal Visível (Warp Portal)

Para criar um portal VISÍVEL (com efeito azul):

```javascript
// Usar o comando warpportal dentro de um script
prontera,150,150,4	script	Portal Maker	HIDDEN_WARP_NPC	{
OnInit:
	// Criar portal visual
	warpportal 150, 150, "geffen", 120, 100, 1, "Portal para Geffen";
	end;
}
```

**Nota:** `warpportal` é avançado, vamos focar em warps normais nesta aula!

---

## 🏗️ Casos Práticos

### Caso 1: Conectar Cidade ao Campo

```javascript
//═══════════════════════════════════════════════════════════
// SAÍDA DE PRONTERA PARA CAMPO SUL
//═══════════════════════════════════════════════════════════

// Saída sul de Prontera
prontera,156,22,0	warp	prt_exit_south	3,2,prt_fild08,170,375

// Entrada de volta (norte do campo)
prt_fild08,170,378,0	warp	field_entrance_north	3,2,prontera,156,25
```

**Por que coordenadas diferentes?**
- Saída: 156,**22** (sul de Prontera)
- Chegada no campo: 170,**375** (norte do mapa)
- Entrada de volta: 170,**378** (alguns pixels ao norte)
- Chegada em Prontera: 156,**25** (alguns pixels ao sul)

Isso evita que o jogador fique "pingando" entre os warps!

### Caso 2: Entrada de Dungeon

```javascript
//═══════════════════════════════════════════════════════════
// ENTRADA: PYRAMID DUNGEON
//═══════════════════════════════════════════════════════════

// Entrada (em Morocc)
moc_ruins,64,164,0	warp	pyramid_entrance	2,2,moc_pryd01,192,9

// Saída (1º andar da pyramid)
moc_pryd01,192,4,0	warp	pyramid_exit	2,2,moc_ruins,64,161
```

**Atenção:** 
- Entrada e saída em posições ligeiramente diferentes
- Evita loop infinito!

### Caso 3: Escadas Entre Andares

```javascript
//═══════════════════════════════════════════════════════════
// PYRAMID: ESCADAS ENTRE ANDARES
//═══════════════════════════════════════════════════════════

// 1º andar → 2º andar (escada para cima)
moc_pryd01,195,9,0	warp	pyramid_up1	2,2,moc_pryd02,10,195

// 2º andar → 1º andar (escada para baixo)
moc_pryd02,10,192,0	warp	pyramid_down1	2,2,moc_pryd01,195,7
```

---

## ⚠️ Erros Comuns

### Erro 1: Loop Infinito

```javascript
// ERRADO:
prontera,150,150,0	warp	bad1	2,2,geffen,120,100
geffen,120,100,0	warp	bad2	2,2,prontera,150,150
```

**Problema:** Chegada = origem do outro warp!  
**Resultado:** Jogador fica "pingando" entre mapas infinitamente!

**Solução:** Separar alguns pixels:
```javascript
// CORRETO:
prontera,150,150,0	warp	good1	2,2,geffen,120,100
geffen,120,103,0	warp	good2	2,2,prontera,150,153
```

### Erro 2: Span Muito Pequeno

```javascript
// RUIM:
prontera,150,150,0	warp	tiny	0,0,geffen,120,100
```

Área: apenas 1 célula! Difícil de ativar!

**Solução:** Use no mínimo `1,1` (área 3x3).

### Erro 3: Nome Duplicado

```javascript
// ERRADO:
prontera,150,150,0	warp	portal	2,2,geffen,120,100
geffen,120,100,0	warp	portal	2,2,prontera,150,150  // ❌ Mesmo nome!
```

**Solução:** Nomes únicos:
```javascript
// CORRETO:
prontera,150,150,0	warp	prt2gef	2,2,geffen,120,100
geffen,120,100,0	warp	gef2prt	2,2,prontera,150,150
```

---

## 🎯 Sistema Completo: Rede de Portais

Vamos criar uma rede conectando 3 cidades:

```javascript
//═══════════════════════════════════════════════════════════
// REDE DE PORTAIS: PRONTERA - GEFFEN - PAYON
//═══════════════════════════════════════════════════════════

// ─────────────────────────────────────
// PRONTERA ↔ GEFFEN
// ─────────────────────────────────────

// Prontera Norte → Geffen Sul
prontera,150,300,0	warp	prt_north_to_gef	3,2,geffen,120,50

// Geffen Sul → Prontera Norte
geffen,120,47,0	warp	gef_south_to_prt	3,2,prontera,150,297

// ─────────────────────────────────────
// PRONTERA ↔ PAYON
// ─────────────────────────────────────

// Prontera Leste → Payon Oeste
prontera,300,150,0	warp	prt_east_to_pay	2,3,payon,25,150

// Payon Oeste → Prontera Leste
payon,22,150,0	warp	pay_west_to_prt	2,3,prontera,297,150

// ─────────────────────────────────────
// GEFFEN ↔ PAYON
// ─────────────────────────────────────

// Geffen Leste → Payon Norte
geffen,200,120,0	warp	gef_east_to_pay	2,3,payon,152,250

// Payon Norte → Geffen Leste
payon,152,253,0	warp	pay_north_to_gef	2,3,geffen,200,123
```

**Resultado:** 
```
    Prontera
       ↕
    Geffen ←→ Payon
       ↖     ↗
         ↘ ↙
```

Todas as cidades conectadas!

---

## 💡 Dicas de Design

### 1. Convenção de Nomes

Use padrão claro:
```javascript
origem_direção_to_destino
```

Exemplos:
- `prt_north_to_gef` (Prontera Norte para Geffen)
- `gef_south_to_prt` (Geffen Sul para Prontera)
- `dun_floor1_to_floor2` (Dungeon andar 1 para 2)

### 2. Separe Entrada e Saída

Sempre coloque warps de volta alguns pixels afastados:
```javascript
// Entrada
mapa1,100,100,0	warp	entrada	2,2,mapa2,50,50

// Saída (não em 50,50, mas perto!)
mapa2,50,53,0	warp	saida	2,2,mapa1,100,103
```

### 3. Span Apropriado

- Portões de cidade: 3-5
- Escadas: 2-3
- Portas: 1-2
- Portais secretos: 0-1

### 4. Teste Sempre!

Teste cada portal:
- Vai para o lugar certo?
- Volta funciona?
- Não tem loop infinito?
- Área de ativação está boa?

---

## 📚 Resumo da Aula

Você aprendeu:

✅ Diferença entre NPC warp e warp portal  
✅ Sintaxe completa do comando `warp`  
✅ Como funciona o `span` (área de ativação)  
✅ Criar portais bidirecionais  
✅ Evitar loops infinitos  
✅ Conectar mapas, cidades e dungeons  
✅ Boas práticas de nomenclatura  
✅ Sistemas de rede de portais  

---

## 🔜 Próxima Aula

Na próxima aula vamos aprender sobre **savepoint e Retorno**, incluindo pontos de save, morte/respawn e sistema de retorno ao local salvo!

---

**[→ Próxima Aula: Savepoint e Retorno](aula-05-savepoint.md)**

[← Aula Anterior](aula-03-taxa-teleporte.md) | [Voltar ao Módulo](README.md)

