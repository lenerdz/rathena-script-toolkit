# Aula 02: areamonster - Spawn em Área Retangular

## 🎯 Objetivo da Aula

Dominar o comando `areamonster` para spawnar monstros em áreas específicas, criando zonas de dificuldade controlada e distribuição balanceada.

**Duração estimada:** 1h 30min  
**Nível:** Intermediário  
**Pré-requisito:** Aula 01 (monster básico) completa

---

## 📖 Por Que Isso Importa?

Controle de **onde** monstros aparecem = controle da experiência do player!

**Spawn sem controle de área:**
- ❌ Mobs em lugares errados
- ❌ Áreas seguras invadidas
- ❌ Densidade desbalanceada
- ❌ Gameplay frustante

**Spawn com área controlada:**
- ✅ Zonas de dificuldade definidas
- ✅ Áreas seguras respeitadas
- ✅ Densidade balanceada
- ✅ Gameplay profissional
- ✅ Controle total!

### Analogia do Mundo Real

```
ZOOLÓGICO:                  SERVIDOR RO:
┌──────────────────┐       ┌───────────────────────┐
│ Cercados          │       │ Áreas de spawn        │
│ definidos        │  ←→   │ definidas             │
│                  │       │                       │
│ • Leões → Savana │       │ • Boss → Arena        │
│ • Pinguins → Gelo│       │ • Porings → Planície  │
│ • Cobras → Réptil│       │ • MVPs → Dungeon      │
└──────────────────┘       └───────────────────────┘
```

**areamonster** = Cercados virtuais para organizar monstros!

---

## 💡 Como Funciona?

### Diferença: monster vs areamonster

```
MONSTER (ponto):            AREAMONSTER (área):
┌──────────────────┐       ┌───────────────────────┐
│      150,150     │       │  (x1,y1)    (x2,y1)   │
│         •        │  VS   │     ┌─────────┐       │
│    1 ponto       │       │     │ ÁREA    │       │
│                  │       │     │ spawn   │       │
│                  │       │     └─────────┘       │
└──────────────────┘       │  (x1,y2)    (x2,y2)   │
                           └───────────────────────┘
```

### Visualização de Área

```
DEFININDO ÁREA RETANGULAR:
══════════════════════════

    X: 100              X: 200
       ↓                   ↓
Y:100  •───────────────────•  (x1,y1)     (x2,y1)
       │                   │
       │   ZONA DE SPAWN   │
       │                   │
       │  Mobs aparecem    │
       │  aleatoriamente   │
       │  dentro desta     │
       │  área             │
       │                   │
Y:200  •───────────────────•  (x1,y2)     (x2,y2)
```

---

## 📝 Sintaxe Completa

### Formato Básico

```javascript
areamonster "mapa", x1, y1, x2, y2, "nome", mob_id, quantidade;
```

### Formato com Evento

```javascript
areamonster "mapa", x1, y1, x2, y2, "nome", mob_id, quantidade, "NPC::Label";
```

### Parâmetros Explicados

```javascript
areamonster "prontera", 100, 100, 200, 200, "Zone Mob", 1002, 50, "System::OnDead";
             │          │    │    │    │    │           │     │   │
             │          │    │    │    │    │           │     │   └─ 8. Evento (opt)
             │          │    │    │    │    │           │     └─ 7. Quantidade
             │          │    │    │    │    │           └─ 6. ID do monstro
             │          │    │    │    │    └─ 5. Nome exibido
             │          │    │    │    └─ 4. Y2 (canto inferior direito)
             │          │    │    └─ 3. X2 (canto inferior direito)
             │          │    └─ 2. Y1 (canto superior esquerdo)
             │          └─ 1. X1 (canto superior esquerdo)
             └─ 0. Nome do mapa
```

**IMPORTANTE:** 
- x1 < x2 e y1 < y2
- Área deve ser válida no mapa
- Quanto maior a área, mais disperso o spawn

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Básico - Área de Training

**Objetivo:** Criar zona de treino segura.

```javascript
//═══════════════════════════════════════════════════════════
// TRAINING ZONE - ÁREA CONTROLADA
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Training Zone	4_M_BARBER	{
	mes "[Mestre de Treino]";
	mes "Ativar zona de treino?";
	next;
	
	if (select("Sim:Não") == 2) {
		mes "Ok!";
		close;
	}
	
	// ═══════════════════════════════════════
	// SPAWNAR EM ÁREA PEQUENA (20x20)
	// ═══════════════════════════════════════
	
	areamonster "prontera", 140, 140, 160, 160, "Training Poring", 1002, 10;
	
	mes "^00FF00Zona de treino ativada!^000000";
	mes " ";
	mes "Área: 20x20";
	mes "Localização: Norte da fonte";
	mes "Monstros: 10 Porings";
	mes " ";
	mes "^808080Área segura para iniciantes^000000";
	
	announce "━━ Zona de Treino ativada! ━━", bc_map | bc_blue;
	
	close;
}
```

---

## 🔍 Análise Linha por Linha

```javascript
areamonster "prontera", 140, 140, 160, 160, "Training Poring", 1002, 10;
```
**→** **ÁREA PEQUENA:** 20x20 pixels (160-140 = 20)  
**→** Cantos: (140,140) → (160,160)  
**→** 10 mobs distribuídos aleatoriamente dentro  
**→** Ideal para zonas de treino/teste

```javascript
announce "━━ Zona de Treino ativada! ━━", bc_map | bc_blue;
```
**→** **BOA PRÁTICA:** Avisar players sobre nova área  
**→** bc_blue = informativo (não urgente)  

---

### Exemplo 2: Intermediário - Múltiplas Zonas de Dificuldade

**Objetivo:** Criar zonas fácil, média e difícil.

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE ZONAS DE DIFICULDADE
//═══════════════════════════════════════════════════════════

prontera,155,150,4	script	Zone Manager	4_F_SISTER	{
	mes "[Gerenciador de Zonas]";
	mes "Ativar sistema de zonas?";
	next;
	
	if (select("Sim:Não") == 2) {
		mes "Ok!";
		close;
	}
	
	mes "Ativando 3 zonas...";
	close2;
	
	// ═══════════════════════════════════════
	// ZONA 1: FÁCIL (Noroeste)
	// ═══════════════════════════════════════
	
	areamonster "prontera", 50, 50, 100, 100, "Zone 1: Poring", 1002, 15;
	
	// ═══════════════════════════════════════
	// ZONA 2: MÉDIA (Nordeste)
	// ═══════════════════════════════════════
	
	areamonster "prontera", 200, 50, 250, 100, "Zone 2: Drops", 1113, 20;
	
	// ═══════════════════════════════════════
	// ZONA 3: DIFÍCIL (Sul)
	// ═══════════════════════════════════════
	
	areamonster "prontera", 100, 250, 200, 300, "Zone 3: Poporing", 1031, 25;
	
	// ═══════════════════════════════════════
	// ANÚNCIOS POR ZONA
	// ═══════════════════════════════════════
	
	announce "━━━━━━━━━━━━━━━━━━━━", bc_map | bc_blue;
	announce "Sistema de Zonas Ativo!", bc_map | bc_blue;
	announce "━━━━━━━━━━━━━━━━━━━━", bc_map | bc_blue;
	sleep 1000;
	announce "Zona 1 (Noroeste): Fácil", bc_map | bc_green;
	sleep 1000;
	announce "Zona 2 (Nordeste): Média", bc_map | bc_yellow;
	sleep 1000;
	announce "Zona 3 (Sul): Difícil", bc_map | bc_red;
	
	end;
}
```

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Coordenadas Invertidas

```javascript
// ✗ PROBLEMA:
areamonster "prontera", 200, 200, 100, 100, "Bug", 1002, 10;
// x1 > x2 e y1 > y2 = área inválida!
```

```javascript
// ✓ CORRETO:
areamonster "prontera", 100, 100, 200, 200, "OK", 1002, 10;
// x1 < x2 e y1 < y2
```

---

### Erro 2: Área Muito Pequena

```javascript
// ✗ PROBLEMA:
areamonster "prontera", 100, 100, 101, 101, "Tiny", 1002, 50;
// Área 1x1 com 50 mobs = todos no mesmo lugar!
```

```javascript
// ✓ CORRETO:
// Regra: pelo menos 5x5 por mob para boa distribuição
areamonster "prontera", 100, 100, 150, 150, "OK", 1002, 50;
// Área 50x50 = boa distribuição
```

---

### Erro 3: Sobreposição de Áreas

```javascript
// ✗ PROBLEMA:
areamonster "prontera", 100, 100, 200, 200, "A", 1002, 20;
areamonster "prontera", 150, 150, 250, 250, "B", 1113, 20;
// Áreas se sobrepõem = conflito de dificuldade!
```

```javascript
// ✓ CORRETO:
// Áreas separadas e bem definidas
areamonster "prontera", 100, 100, 190, 190, "A", 1002, 20;
areamonster "prontera", 210, 210, 300, 300, "B", 1113, 20;
// Gap de 20px entre áreas
```

---

## 🎮 Exercícios Práticos

### Desafio 1: Básico - Zona Pequena

**Objetivo:** Criar área 30x30 com 15 mobs

**Requisitos:**
- Área definida claramente
- Feedback visual
- announce apropriado

---

### Desafio 2: Intermediário - 3 Zonas

**Objetivo:** Sistema com 3 dificuldades

**Requisitos:**
- Fácil: 20x20, 10 Porings
- Média: 40x40, 20 Drops
- Difícil: 60x60, 30 Poporings
- Áreas não se sobrepõem
- Anúncios por zona

---

### Desafio 3: Avançado - Arena Circular

**Objetivo:** Simular área circular com múltiplos areamonster

**Requisitos:**
- Usar 4+ áreas pequenas
- Aproximar formato circular
- Diferentes mobs por "anel"
- Sistema de waves

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **areamonster** - spawn em área retangular  
✅ **x1,y1 → x2,y2** - definir cantos da área  
✅ **Distribuição** - mobs aleatórios dentro  
✅ **Zonas de dificuldade** - áreas separadas  
✅ **Densidade** - tamanho da área vs quantidade  
✅ **Erros comuns** (coordenadas, sobreposição)  

### Checklist de Verificação

- [ ] Sei definir área retangular?
- [ ] Entendo x1,y1 e x2,y2?
- [ ] Posso criar múltiplas zonas?
- [ ] Evito sobreposição?
- [ ] Densidade balanceada?

---

## 🔗 Próximos Passos

**Próxima Aula:** [Spawn Aleatório Avançado](aula-03-spawn-aleatorio.md)

Na próxima aula você aprenderá:
- Padrões de spawn aleatório
- Probabilidades customizadas
- Spawn com timers
- Variação dinâmica

**Prepare-se para:** Criar sistemas dinâmicos!

---

**[→ Próxima Aula: Spawn Aleatório](aula-03-spawn-aleatorio.md)**

[← Aula Anterior: monster](aula-01-monster.md) | [Voltar ao Módulo 8](README.md) | [📚 Índice Geral](../README.md)
