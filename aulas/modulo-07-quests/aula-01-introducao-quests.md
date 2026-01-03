# Aula 01: Introdução ao Sistema de Quests

## 🎯 Objetivo da Aula

Compreender profundamente o que são quests no rAthena, seus tipos, estrutura fundamental e como criar sua primeira quest funcional seguindo as melhores práticas da indústria de MMORPGs.

**Duração estimada:** 2h 30min  
**Nível:** Intermediário  
**Pré-requisito:** Módulos 1-6 completos

---

## 📖 Por Que Quests Importam?

Imagine um jogo de RPG onde você apenas mata monstros repetidamente, sem propósito, sem história, sem recompensa especial. **Você perderia o interesse rapidamente.**

Quests são a **alma de um MMORPG**! Elas:
- Dão **propósito** às ações do jogador
- Contam **histórias** envolventes
- Criam **progressão** e sensação de conquista
- Mantêm jogadores **engajados** por horas/dias/meses
- Recompensam **esforço** de forma gratificante

### Analogia do Mundo Real

```
JOGO SEM QUESTS:              JOGO COM QUESTS:
┌─────────────────┐          ┌──────────────────────┐
│ Matar mobs      │          │ ⚔ Missão: Salvar Vila│
│ Matar mobs      │          │ 📖 História envolvente│
│ Matar mobs      │  VS      │ 🎯 Objetivos claros   │
│ ...repetição... │          │ 🏆 Recompensas épicas │
│ ENTEDIANTE!     │          │ 😊 SATISFAÇÃO!        │
└─────────────────┘          └──────────────────────┘
```

**Quests transformam grinding em aventura!**

---

## 💡 O Que São Quests?

**Quest** (missão) é uma **tarefa estruturada** que um jogador aceita, completa e recebe recompensa.

### Componentes de uma Quest

```
ANATOMIA DE UMA QUEST
====================

┌─────────────────────────────────────┐
│ 1. QUEST GIVER (NPC)                │
│    "Preciso de sua ajuda!"          │
└──────────┬──────────────────────────┘
           ↓
┌─────────────────────────────────────┐
│ 2. DESCRIÇÃO/HISTÓRIA               │
│    "Monstros atacaram a vila..."    │
└──────────┬──────────────────────────┘
           ↓
┌─────────────────────────────────────┐
│ 3. OBJETIVOS                        │
│    ☐ Coletar 10 Jellopy             │
│    ☐ Matar 5 Porings                │
└──────────┬──────────────────────────┘
           ↓
┌─────────────────────────────────────┐
│ 4. PROGRESSO                        │
│    Player trabalha nos objetivos    │
└──────────┬──────────────────────────┘
           ↓
┌─────────────────────────────────────┐
│ 5. VERIFICAÇÃO                      │
│    NPC checa se completou           │
└──────────┬──────────────────────────┘
           ↓
┌─────────────────────────────────────┐
│ 6. RECOMPENSA                       │
│    ✓ EXP, Itens, Zeny               │
└─────────────────────────────────────┘
```

---

## 🎮 Tipos de Quests

### 1. Collection Quest (Coleta)

**Objetivo:** Coletar X quantidade de itens

```
Exemplo: "Traga 10 Jellopy"
Mecânica: countitem() para verificar
Recompensa: EXP + Zeny
```

### 2. Hunting Quest (Caça)

**Objetivo:** Matar X quantidade de monstros

```
Exemplo: "Mate 20 Porings"
Mecânica: Usar variáveis para contar kills
Recompensa: EXP + Item especial
```

### 3. Delivery Quest (Entrega)

**Objetivo:** Levar item de NPC A para NPC B

```
Exemplo: "Entregue esta carta ao Rei"
Mecânica: getitem no NPC A, delitem no NPC B
Recompensa: Zeny + Reputação
```

### 4. Exploration Quest (Exploração)

**Objetivo:** Visitar locais específicos

```
Exemplo: "Explore as 5 cidades principais"
Mecânica: OnPCLoadMapEvent ou warps especiais
Recompensa: Título + EXP
```

### 5. Story Quest (História)

**Objetivo:** Progredir na narrativa principal

```
Exemplo: "Descubra o segredo da torre"
Mecânica: Múltiplos NPCs, diálogos, etapas
Recompensa: Plot + Itens únicos
```

### 6. Daily/Repeatable Quest

**Objetivo:** Quest que pode ser feita repetidamente

```
Exemplo: "Quest diária de caça"
Mecânica: Verificar tempo desde última vez
Recompensa: Moeda especial + EXP
```

---

## 🔧 Máquina de Estados de uma Quest

Quests funcionam como uma **máquina de estados**. Entenda este conceito crítico:

```
MÁQUINA DE ESTADOS - QUEST
==========================

    ┌─────────────────┐
    │  ESTADO INICIAL │
    │   (não existe)  │
    └────────┬────────┘
             ↓
┌────────────────────────┐
│ Estado 0: DISPONÍVEL   │ → Quest ainda não iniciada
│                        │   Player nunca falou com NPC
│ Ações disponíveis:     │   Ícone ! aparece no NPC
│ • Aceitar quest        │
│ • Recusar quest        │
└────────┬───────────────┘
         ↓ (Player aceita)
┌────────────────────────┐
│ Estado 1: EM PROGRESSO │ → Quest ativa
│                        │   Trabalhando nos objetivos
│ Ações disponíveis:     │   • Coletar itens
│ • Verificar progresso  │   • Matar monstros
│ • Completar objetivos  │   • Explorar mapas
└────────┬───────────────┘
         ↓ (Objetivos completos)
┌────────────────────────┐
│ Estado 2: COMPLETA     │ → Quest finalizada
│                        │   Recompensa recebida
│ Ações disponíveis:     │   Não pode repetir
│ • Diálogo de conclusão │   (a menos que seja daily)
└────────────────────────┘
```

**Transições de estado:**
- 0 → 1: Player **aceita** a quest
- 1 → 2: Player **completa** os objetivos

**Importante:** Uma vez no estado 2, não volta mais (exceto quests resetáveis).

---

## 📝 Estrutura Básica de uma Quest

### Template Fundamental

Todo script de quest segue esta estrutura:

```javascript
prontera,150,150,4	script	Quest Giver	4_M_BARBER	{
    
    // ═══════════════════════════════════════
    // ROTEAMENTO POR ESTADO
    // ═══════════════════════════════════════
    
    if (#quest_variable == 0) {
        // Estado 0: Quest disponível
        goto L_Offer;
    } 
    else if (#quest_variable == 1) {
        // Estado 1: Quest em progresso
        goto L_Progress;
    } 
    else if (#quest_variable == 2) {
        // Estado 2: Quest completa
        goto L_Complete;
    }
    
    // ═══════════════════════════════════════
    // LABEL: OFERECER QUEST
    // ═══════════════════════════════════════
    
L_Offer:
    mes "[NPC]";
    mes "Apresentação e história...";
    next;
    
    mes "[NPC]";
    mes "Aceita a missão?";
    
    if (select("Aceitar:Recusar") == 2) {
        mes "Volte se mudar de ideia.";
        close;
    }
    
    // Aceitar quest
    #quest_variable = 1;
    mes "Quest aceita!";
    close;
    
    // ═══════════════════════════════════════
    // LABEL: VERIFICAR PROGRESSO
    // ═══════════════════════════════════════
    
L_Progress:
    mes "[NPC]";
    
    // Verificar se completou objetivos
    if (/* condição de sucesso */) {
        mes "Você completou!";
        next;
        
        // Remover itens (se necessário)
        delitem ITEM_ID, QUANTIDADE;
        
        // Dar recompensas
        getexp BASE_EXP, JOB_EXP;
        getitem REWARD_ID, QUANTIDADE;
        
        // Marcar como completa
        #quest_variable = 2;
        
        mes "Recompensa recebida!";
        close;
    } 
    else {
        mes "Ainda precisa completar objetivos.";
        close;
    }
    
    // ═══════════════════════════════════════
    // LABEL: QUEST COMPLETA
    // ═══════════════════════════════════════
    
L_Complete:
    mes "[NPC]";
    mes "Obrigado pela ajuda!";
    close;
}
```

### Por Que Esta Estrutura?

1. **Roteamento claro:** Código organizado por estado
2. **Fácil manutenção:** Cada seção é independente
3. **Segurança:** Impossível completar sem cumprir objetivos
4. **Escalável:** Fácil adicionar mais etapas

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Básico - Quest de Coleta Simples

**Quest:** "Colete 10 Jellopy"

```javascript
prontera,150,150,4	script	Coletor de Geleias	4_M_BARBER	{
    
    // Verificar estado da quest
    if (#jellopy_quest == 0) {
        goto L_Offer;
    } else if (#jellopy_quest == 1) {
        goto L_Check;
    } else {
        goto L_Done;
    }

// ═══════════════════════════════════════
// OFERECER QUEST
// ═══════════════════════════════════════

L_Offer:
    mes "[Coletor]";
    mes "Olá, aventureiro!";
    mes "Preciso de geleias para";
    mes "fazer poções.";
    next;
    
    mes "[Coletor]";
    mes "Pode me trazer";
    mes "^FF000010 Jellopy^000000?";
    next;
    
    mes "[Coletor]";
    mes "^00FF00Recompensa:^000000";
    mes "• 1,000 Base EXP";
    mes "• 500 Job EXP";
    mes "• 5,000 Zeny";
    next;
    
    mes "[Coletor]";
    mes "Aceita a missão?";
    
    if (select("Aceitar:Recusar") == 2) {
        mes "[Coletor]";
        mes "Tudo bem, volte depois!";
        close;
    }
    
    // Aceitar quest
    #jellopy_quest = 1;
    
    mes "[Coletor]";
    mes "^00FF00Quest aceita!^000000";
    mes " ";
    mes "Traga 10 Jellopy.";
    mes "Boa sorte!";
    close;

// ═══════════════════════════════════════
// VERIFICAR PROGRESSO
// ═══════════════════════════════════════

L_Check:
    // Contar quantos Jellopy o player tem
    .@jellopy_amount = countitem(909);  // 909 = Jellopy
    
    mes "[Coletor]";
    mes "Como está a coleta?";
    next;
    
    mes "[Coletor]";
    mes "^FFD700Progresso:^000000";
    
    // Mostrar progresso colorido
    if (.@jellopy_amount >= 10) {
        mes "Jellopy: ^00FF00" + .@jellopy_amount + "/10^000000 ✓";
    } else {
        mes "Jellopy: ^FF0000" + .@jellopy_amount + "/10^000000";
    }
    next;
    
    // Verificar se completou
    if (.@jellopy_amount >= 10) {
        mes "[Coletor]";
        mes "^00FF00Perfeito!^000000";
        mes "Você coletou tudo!";
        next;
        
        // Remover itens
        delitem 909, 10;
        
        // Dar recompensas
        getexp 1000, 500;
        Zeny += 5000;
        
        // Marcar como completa
        #jellopy_quest = 2;
        
        mes "[Coletor]";
        mes "^00FF00Quest Completa!^000000";
        mes " ";
        mes "Recompensas recebidas:";
        mes "• 1,000 Base EXP";
        mes "• 500 Job EXP";
        mes "• 5,000 Zeny";
        
        // Efeito visual
        specialeffect2 EF_Angel;
        
        close;
    } else {
        mes "[Coletor]";
        mes "Você ainda não tem";
        mes "Jellopy suficiente.";
        mes " ";
        mes "Porings dropam Jellopy!";
        close;
    }

// ═══════════════════════════════════════
// QUEST COMPLETA
// ═══════════════════════════════════════

L_Done:
    mes "[Coletor]";
    mes "Obrigado novamente";
    mes "pelos Jellopy!";
    mes " ";
    mes "As poções ficaram ótimas!";
    close;
}
```

**Teste:** Mate Porings até ter 10 Jellopy, volte ao NPC!

---

### Exemplo 2: Intermediário - Quest com Múltiplos Itens

**Quest:** "Colete ervas medicinais"

```javascript
prontera,155,150,4	script	Herbalista	4_F_SISTER	{
    
    if (#herb_quest == 0) {
        goto L_Offer;
    } else if (#herb_quest == 1) {
        goto L_Check;
    } else {
        goto L_Done;
    }

L_Offer:
    mes "[Herbalista]";
    mes "Sou uma herbalista!";
    mes "Preparo remédios para";
    mes "os doentes da vila.";
    next;
    
    mes "[Herbalista]";
    mes "Mas estou sem ervas...";
    mes "Pode me ajudar?";
    next;
    
    mes "[Herbalista]";
    mes "^FFD700Objetivos:^000000";
    mes "• Red Herb x20";
    mes "• Yellow Herb x15";
    mes "• White Herb x10";
    next;
    
    mes "[Herbalista]";
    mes "^00FF00Recompensas:^000000";
    mes "• 5,000 Base EXP";
    mes "• 2,500 Job EXP";
    mes "• 10,000 Zeny";
    mes "• 3x Potion";
    next;
    
    mes "[Herbalista]";
    mes "Aceita a missão?";
    
    if (select("Aceitar:Recusar") == 2) {
        mes "[Herbalista]";
        mes "Entendo...";
        close;
    }
    
    #herb_quest = 1;
    
    mes "[Herbalista]";
    mes "^00FF00Quest aceita!^000000";
    mes " ";
    mes "As ervas podem ser";
    mes "encontradas nos campos!";
    close;

L_Check:
    // Contar ervas
    .@red = countitem(507);     // Red Herb
    .@yellow = countitem(508);  // Yellow Herb
    .@white = countitem(509);   // White Herb
    
    mes "[Herbalista]";
    mes "Como está a coleta?";
    next;
    
    mes "[Herbalista]";
    mes "^FFD700Progresso:^000000";
    mes "• Red Herb: " + (.@red >= 20 ? "^00FF00" : "^FF0000") + .@red + "/20^000000";
    mes "• Yellow Herb: " + (.@yellow >= 15 ? "^00FF00" : "^FF0000") + .@yellow + "/15^000000";
    mes "• White Herb: " + (.@white >= 10 ? "^00FF00" : "^FF0000") + .@white + "/10^000000";
    next;
    
    // Verificar se tem todas
    if (.@red >= 20 && .@yellow >= 15 && .@white >= 10) {
        mes "[Herbalista]";
        mes "^00FF00Maravilhoso!^000000";
        mes "Você conseguiu todas!";
        next;
        
        // Remover ervas
        delitem 507, 20;
        delitem 508, 15;
        delitem 509, 10;
        
        // Recompensas
        getexp 5000, 2500;
        Zeny += 10000;
        getitem 501, 3;  // 3x Red Potion
        
        #herb_quest = 2;
        
        mes "[Herbalista]";
        mes "^00FF00Quest Completa!^000000";
        mes " ";
        mes "Recompensas recebidas:";
        mes "• 5,000 Base EXP";
        mes "• 2,500 Job EXP";
        mes "• 10,000 Zeny";
        mes "• 3x Red Potion";
        
        specialeffect2 EF_HEAL;
        
        announce strcharinfo(0) + " completou 'Coletor de Ervas'!", bc_self;
        
        close;
    } else {
        mes "[Herbalista]";
        mes "Continue procurando!";
        mes " ";
        mes "^999999Dica: Explore os^000000";
        mes "^999999campos ao redor das cidades.^000000";
        close;
    }

L_Done:
    mes "[Herbalista]";
    mes "Obrigada pela ajuda!";
    mes " ";
    mes "Os remédios estão";
    mes "salvando muitas vidas!";
    close;
}
```

---

### Exemplo 3: Avançado - Quest com Validações Complexas

**Quest:** "Teste do Guerreiro" - Quest com requisitos de level e classe

```javascript
prontera,160,150,4	script	Mestre Guerreiro	4_M_KN_KNT	{
    
    // Verificar estado
    if (#warrior_test == 0) {
        goto L_Offer;
    } else if (#warrior_test == 1) {
        goto L_Check;
    } else {
        goto L_Done;
    }

L_Offer:
    mes "[Mestre Guerreiro]";
    mes "Sou o Mestre dos Guerreiros.";
    mes "Treino apenas os mais fortes!";
    next;
    
    // ═══════════════════════════════════════
    // VALIDAÇÕES DE REQUISITOS
    // ═══════════════════════════════════════
    
    // Verificar level mínimo
    if (BaseLevel < 30) {
        mes "[Mestre Guerreiro]";
        mes "Você ainda é muito fraco!";
        mes " ";
        mes "^FF0000Requisito: Level 30+^000000";
        mes "Você: Level " + BaseLevel;
        close;
    }
    
    // Verificar classe
    if (Class != Job_Swordman) {
        mes "[Mestre Guerreiro]";
        mes "Apenas treino Swordsmen!";
        mes " ";
        mes "Sua classe não é compatível.";
        close;
    }
    
    // Verificar se já tem a quest de outro char
    if (#warrior_test == 2) {
        mes "[Mestre Guerreiro]";
        mes "Você já completou meu teste";
        mes "com outro personagem!";
        close;
    }
    
    // ═══════════════════════════════════════
    // OFERECER QUEST
    // ═══════════════════════════════════════
    
    mes "[Mestre Guerreiro]";
    mes "Você parece promissor!";
    mes "Quer provar sua força?";
    next;
    
    mes "[Mestre Guerreiro]";
    mes "^FFD700Teste do Guerreiro^000000";
    mes " ";
    mes "^FF0000Objetivos:^000000";
    mes "• Derrotar 50 Orc Warriors";
    mes "• Coletar 30 Orcish Voucher";
    mes "• Trazer 1 Katana [3]";
    next;
    
    mes "[Mestre Guerreiro]";
    mes "^00FF00Recompensas:^000000";
    mes "• 50,000 Base EXP";
    mes "• 25,000 Job EXP";
    mes "• Ring [1] (+1 STR)";
    mes "• Título: 'Guerreiro'";
    next;
    
    mes "[Mestre Guerreiro]";
    mes "Aceita o desafio?";
    
    if (select("Aceitar:Recusar") == 2) {
        mes "[Mestre Guerreiro]";
        mes "Volte quando estiver pronto!";
        close;
    }
    
    #warrior_test = 1;
    #orc_kills = 0;  // Inicializar contador de kills
    
    mes "[Mestre Guerreiro]";
    mes "^00FF00Desafio aceito!^000000";
    mes " ";
    mes "Mostre sua força!";
    mes "Os Orcs aguardam em Geffen Field!";
    close;

L_Check:
    // Verificar progresso
    .@vouchers = countitem(931);  // Orcish Voucher
    .@katana = countitem(1163);   // Katana [3]
    
    mes "[Mestre Guerreiro]";
    mes "Como está o teste?";
    next;
    
    mes "[Mestre Guerreiro]";
    mes "^FFD700Progresso:^000000";
    mes "• Orc Warriors: " + (#orc_kills >= 50 ? "^00FF00" : "^FF0000") + #orc_kills + "/50^000000";
    mes "• Orcish Voucher: " + (.@vouchers >= 30 ? "^00FF00" : "^FF0000") + .@vouchers + "/30^000000";
    mes "• Katana [3]: " + (.@katana >= 1 ? "^00FF00" : "^FF0000") + .@katana + "/1^000000";
    next;
    
    // Verificar se completou tudo
    if (#orc_kills >= 50 && .@vouchers >= 30 && .@katana >= 1) {
        mes "[Mestre Guerreiro]";
        mes "^00FF00IMPRESSIONANTE!^000000";
        mes " ";
        mes "Você provou ser um";
        mes "verdadeiro guerreiro!";
        next;
        
        // Remover itens
        delitem 931, 30;  // Vouchers
        delitem 1163, 1;  // Katana
        
        // Recompensas
        getexp 50000, 25000;
        getitem 2601, 1;  // Ring [1] (exemplo)
        
        #warrior_test = 2;
        
        mes "[Mestre Guerreiro]";
        mes "^00FF00Quest Completa!^000000";
        mes " ";
        mes "Você ganhou o título:";
        mes "^FF0000'Guerreiro'!^000000";
        
        // Efeitos visuais épicos
        specialeffect2 EF_LORD;
        specialeffect2 EF_ENHANCE;
        
        // Anúncio global
        announce "[Teste do Guerreiro] " + strcharinfo(0) + " completou o teste épico!", bc_all | bc_blue;
        
        close;
    } else {
        mes "[Mestre Guerreiro]";
        mes "Continue o teste!";
        mes " ";
        mes "^999999Dica: Orc Warriors estão^000000";
        mes "^999999em Geffen Field 10.^000000";
        close;
    }

L_Done:
    mes "[Mestre Guerreiro]";
    mes "Guerreiro " + strcharinfo(0) + "!";
    mes " ";
    mes "Você provou seu valor!";
    mes "Continue treinando!";
    close;
}

// ═══════════════════════════════════════
// SISTEMA DE CONTAGEM DE KILLS
// ═══════════════════════════════════════

-	script	OrcKillCounter	-1,{
end;

OnNPCKillEvent:
    // Verificar se player tem a quest ativa
    if (#warrior_test != 1) end;
    
    // Verificar se matou Orc Warrior
    if (killedrid == 1023) {  // 1023 = Orc Warrior
        #orc_kills++;
        
        // Feedback ao player
        dispbottom "Orc Warriors mortos: " + #orc_kills + "/50";
        
        // Marco de progresso
        if (#orc_kills == 25) {
            announce "Você está na metade! Continue!", bc_self | bc_blue;
        }
        else if (#orc_kills == 50) {
            announce "Objetivo de kills completo! Volte ao Mestre Guerreiro!", bc_self | bc_yellow;
            specialeffect2 EF_ENHANCE;
        }
    }
    
    end;
}
```

---

## 🔍 Análise Linha por Linha (Exemplo 1)

Vamos dissecar o código da quest de Jellopy:

```javascript
if (#jellopy_quest == 0) {
```
**→** Verifica estado da quest usando variável permanente (`#`)  
**→** `#` = salvo no banco de dados, persiste entre logouts  
**→** `0` = quest não iniciada (disponível)

```javascript
    goto L_Offer;
```
**→** `goto` = pula para o label especificado  
**→** Organiza código por seções lógicas (oferecer/verificar/concluir)

```javascript
L_Offer:
```
**→** Label (rótulo) que marca início de uma seção  
**→** Nome descritivo ajuda na leitura

```javascript
    mes "Pode me trazer";
    mes "^FF000010 Jellopy^000000?";
```
**→** `^FF0000` = cor vermelha (destaque)  
**→** `^000000` = volta cor padrão  
**→** Formatação visual torna objetivo claro

```javascript
    if (select("Aceitar:Recusar") == 2) {
```
**→** `select()` retorna índice da opção escolhida (1 ou 2)  
**→** `== 2` = player escolheu "Recusar"

```javascript
    #jellopy_quest = 1;
```
**→** Muda estado para `1` (em progresso)  
**→** Esta linha é CRÍTICA - sem ela, quest nunca avança!

```javascript
L_Check:
    .@jellopy_amount = countitem(909);
```
**→** `countitem(ID)` = conta quantos itens player tem  
**→** `909` = ID do Jellopy no banco de dados  
**→** `.@` = variável local (temporária, só existe neste diálogo)

```javascript
    if (.@jellopy_amount >= 10) {
        mes "Jellopy: ^00FF00" + .@jellopy_amount + "/10^000000 ✓";
    } else {
        mes "Jellopy: ^FF0000" + .@jellopy_amount + "/10^000000";
    }
```
**→** Operador ternário visual: verde se completo, vermelho se não  
**→** Feedback instantâneo e visual para o player  
**→** `✓` = símbolo de check (Unicode)

```javascript
    delitem 909, 10;
```
**→** **SEMPRE** remover itens ANTES de dar recompensa  
**→** Se fazer ao contrário, player pode fechar e ter itens + recompensa (exploit!)

```javascript
    getexp 1000, 500;
```
**→** `getexp(base, job)` = dar experiência  
**→** Primeiro parâmetro = Base EXP  
**→** Segundo parâmetro = Job EXP

```javascript
    Zeny += 5000;
```
**→** `Zeny` = variável built-in (dinheiro do personagem)  
**→** `+=` = incrementar (adicionar ao valor atual)

```javascript
    #jellopy_quest = 2;
```
**→** Muda estado para `2` (completa)  
**→** Player não pode mais repetir a quest

```javascript
    specialeffect2 EF_ANGEL;
```
**→** Efeito visual no personagem do player  
**→** `EF_ANGEL` = efeito de asas de anjo  
**→** Feedback visual de sucesso

---

## 🎯 Casos de Uso Reais

### Quando Usar Cada Tipo de Quest?

**Collection Quests:**
- ✅ Tutorial inicial (simples e direto)
- ✅ Farm de materiais
- ✅ Quest diária rápida
- ❌ História principal (muito simples)

**Hunting Quests:**
- ✅ Level grinding com propósito
- ✅ Desafios de combate
- ✅ Desbloqueio de áreas
- ❌ Players pacifistas (sem combate)

**Story Quests:**
- ✅ História principal do servidor
- ✅ Lore e worldbuilding
- ✅ Engajamento de longo prazo
- ❌ Players casuais (muito longa)

**Daily Quests:**
- ✅ Retenção de players
- ✅ Atividade diária no servidor
- ✅ Farmáveis mas limitadas
- ❌ Players hardcore (muito repetitivo)

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Esquecer de Mudar Estado da Quest

```javascript
// ✗ ERRADO:
L_Offer:
    mes "Quest aceita!";
    // Esqueceu: #quest = 1;
    close;

// Resultado: Player clica de novo, quest é oferecida novamente!
```

```javascript
// ✓ CORRETO:
L_Offer:
    mes "Quest aceita!";
    #quest = 1;  // CRÍTICO!
    close;
```

---

### Erro 2: Dar Recompensa ANTES de Remover Itens

```javascript
// ✗ ERRADO (EXPLOITÁVEL!):
getexp 5000, 2500;  // Dar recompensa primeiro
delitem 909, 10;    // Remover itens depois

// Exploit: Player fecha janela entre as duas linhas!
// Resultado: Ganhou EXP mas ficou com itens!
```

```javascript
// ✓ CORRETO:
delitem 909, 10;    // SEMPRE remover primeiro
getexp 5000, 2500;  // Recompensa depois
#quest = 2;         // Marcar completa por último
```

**Por quê?** Se player fechar janela antes de `#quest = 2`, pode repetir infinitamente!

---

### Erro 3: Usar Variável Temporária para Quest

```javascript
// ✗ ERRADO:
@quest_status = 1;  // Temporária - perde ao deslogar!

// Resultado: Player desloga e perde progresso!
```

```javascript
// ✓ CORRETO:
#quest_status = 1;  // Permanente - salva no banco!

// Player pode deslogar e voltar sem perder progresso
```

**Regra de ouro:** Quests **SEMPRE** usam `#` (permanente)!

---

### Erro 4: Não Validar Requisitos

```javascript
// ✗ PROBLEMA:
L_Offer:
    // Aceita qualquer player, sem verificar nada!
    #quest = 1;
```

```javascript
// ✓ MELHOR:
L_Offer:
    // Verificar level mínimo
    if (BaseLevel < 10) {
        mes "Você precisa ser level 10+";
        close;
    }
    
    // Verificar se tem espaço no inventário
    if (checkweight(501, 10) == 0) {
        mes "Seu inventário está cheio!";
        close;
    }
    
    // Tudo OK, aceitar quest
    #quest = 1;
```

---

### Erro 5: Contadores de Kill Sem Reset

```javascript
// ✗ PROBLEMA:
OnNPCKillEvent:
    #kills++;  // Incrementa infinitamente!
    end;

// Resultado: Contador nunca reseta, mesmo após completar
```

```javascript
// ✓ CORRETO:
OnNPCKillEvent:
    if (#quest != 1) end;  // Só contar se quest ativa
    
    #kills++;
    
    if (#kills >= 50) {
        // Parar de contar quando atingir objetivo
    }
    end;

// No NPC, ao completar:
L_Complete:
    #kills = 0;  // RESETAR contador!
    #quest = 2;
```

---

## 🎮 Exercícios Práticos

### Desafio 1: Básico - Quest de Coleta Única

**Objetivo:** Criar quest "Colete 5 Apple"

**Requisitos:**
- NPC em Prontera
- Coletar 5 Apple (ID: 512)
- Recompensa: 500 Base EXP, 2,000 Zeny
- Usar `#apple_quest` como variável
- 3 estados: oferecer, verificar, completo

**Dica:** Base-se no Exemplo 1 (Jellopy Quest)

---

### Desafio 2: Intermediário - Quest com Validação de Level

**Objetivo:** Quest "Caça aos Spore" - apenas para level 15+

**Requisitos:**
- Validar `BaseLevel >= 15` antes de oferecer
- Coletar 10 Spore (ID: 921)
- Mensagem de erro clara se level insuficiente
- Recompensa: 2,000 Base EXP, 1,000 Job EXP
- Efeito visual ao completar

**Dica:** Use `if (BaseLevel < 15)` para validar

---

### Desafio 3: Avançado - Quest com Múltiplas Etapas

**Objetivo:** Quest "O Ferreiro" em 3 etapas

**Etapas:**
1. Estado 1: Coletar 5 Iron Ore
2. Estado 2: Levar os ores para NPC em Geffen
3. Estado 3: Voltar para NPC original em Prontera

**Requisitos:**
- 2 NPCs (Prontera e Geffen)
- Variável de estado com 4 valores (0,1,2,3)
- Itens intermediários
- Recompensa final: Dagger [3]

**Dica:** Use estados numerados e `goto` para cada etapa

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **Quests** = tarefas estruturadas com recompensas  
✅ **6 tipos** principais: Collection, Hunting, Delivery, Exploration, Story, Daily  
✅ **Máquina de estados**: 0 (disponível) → 1 (progresso) → 2 (completa)  
✅ **Estrutura básica**: Roteamento por estado + Labels + Validação  
✅ Usar `#` (permanente) para variáveis de quest  
✅ **SEMPRE** remover itens ANTES de dar recompensa  
✅ Validar requisitos (level, classe, inventário)  
✅ Feedback visual com cores e efeitos  
✅ `countitem()` para verificar itens  
✅ `delitem()` para remover itens  

### Checklist de Verificação

- [ ] Entendo a máquina de estados de uma quest?
- [ ] Sei diferenciar os tipos de quest?
- [ ] Sei criar estrutura básica com 3 estados?
- [ ] Entendo por que usar `#` e não `@`?
- [ ] Sei por que remover itens antes de dar recompensa?
- [ ] Posso criar uma quest simples sozinho?

---

## 🔗 Próximos Passos

**Próxima Aula:** [Variáveis de Quest - Armazenamento e Gerenciamento](aula-02-variaveis-quest.md)

Na próxima aula você aprenderá:
- Diferença entre `#`, `##`, `@` para quests
- Como estruturar variáveis de quest complexas
- Bitwise operations para economizar variáveis
- Quest flags e bitmasks
- Organização de progresso multi-etapas

**Prepare-se para:** Gerenciar quests complexas com múltiplas variáveis!

---

**[→ Próxima Aula: Variáveis de Quest](aula-02-variaveis-quest.md)**

[← Voltar ao Módulo 7](README.md) | [📚 Índice Geral](../README.md)
