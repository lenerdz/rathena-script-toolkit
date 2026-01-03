# Aula 15: Recursão (Funções Recursivas)

## Contexto & Objetivo

Recursão é quando uma função chama a si mesma. Útil para problemas que se dividem em subproblemas similares.

**Duração**: 1h 30min

---

## Conceito Básico

```javascript
function	script	F_Countdown	{
    .@num = getarg(0);
    
    if (.@num <= 0) {
        mes "BOOM!";
        return;
    }
    
    mes .@num;
    
    // Chama a si mesma com num - 1
    callfunc("F_Countdown", .@num - 1);
    return;
}

// Usar:
callfunc("F_Countdown", 5);
// Output: 5, 4, 3, 2, 1, BOOM!
```

---

## Caso Base (Importante!)

**SEMPRE** tenha uma condição de parada, ou terá loop infinito!

### ❌ SEM caso base (ERRO!)

```javascript
function	script	F_Bad	{
    .@n = getarg(0);
    mes .@n;
    callfunc("F_Bad", .@n - 1);  // Nunca para!
    return;
}
```

### ✅ COM caso base

```javascript
function	script	F_Good	{
    .@n = getarg(0);
    
    if (.@n <= 0) return;  // CASO BASE!
    
    mes .@n;
    callfunc("F_Good", .@n - 1);
    return;
}
```

---

## Exemplos Clássicos

### Fatorial

```javascript
function	script	F_Factorial	{
    .@n = getarg(0);
    
    // Caso base
    if (.@n <= 1) {
        return 1;
    }
    
    // Recursão
    return .@n * callfunc("F_Factorial", .@n - 1);
}

// 5! = 5 × 4 × 3 × 2 × 1 = 120
.@result = callfunc("F_Factorial", 5);
mes "5! = " + .@result;  // 120
```

**Como funciona:**
```
F_Factorial(5)
= 5 * F_Factorial(4)
= 5 * (4 * F_Factorial(3))
= 5 * (4 * (3 * F_Factorial(2)))
= 5 * (4 * (3 * (2 * F_Factorial(1))))
= 5 * (4 * (3 * (2 * 1)))
= 5 * (4 * (3 * 2))
= 5 * (4 * 6)
= 5 * 24
= 120
```

### Fibonacci

```javascript
function	script	F_Fibonacci	{
    .@n = getarg(0);
    
    // Casos base
    if (.@n <= 0) return 0;
    if (.@n == 1) return 1;
    
    // Recursão
    return callfunc("F_Fibonacci", .@n - 1) + 
           callfunc("F_Fibonacci", .@n - 2);
}

// Sequência: 0, 1, 1, 2, 3, 5, 8, 13, 21...
for (.@i = 0; .@i < 10; .@i++) {
    mes "Fib(" + .@i + ") = " + callfunc("F_Fibonacci", .@i);
}
```

### Potência

```javascript
function	script	F_Power	{
    .@base = getarg(0);
    .@exp = getarg(1);
    
    // Caso base
    if (.@exp == 0) return 1;
    
    // Recursão
    return .@base * callfunc("F_Power", .@base, .@exp - 1);
}

// 2^5 = 32
mes "2^5 = " + callfunc("F_Power", 2, 5);
```

---

## Projeto: Sistema de Árvore de Skills

```javascript
//===== Recursive Skill Tree =====

prontera,150,150,4	script	Skill Tree	4_M_SAGE	{
    mes "[Árvore de Skills]";
    mes "Vou mostrar pré-requisitos!";
    next;
    
    mes "[Skill Tree]";
    mes "Que skill quer verificar?";
    
    switch(select("Magnum Break:Bowling Bash:Brandish Spear")) {
    case 1:
        callfunc("F_ShowSkillTree", "Magnum Break", 1);
        break;
    case 2:
        callfunc("F_ShowSkillTree", "Bowling Bash", 2);
        break;
    case 3:
        callfunc("F_ShowSkillTree", "Brandish Spear", 3);
        break;
    }
    
    close;
}

function	script	F_ShowSkillTree	{
    .@skill_name$ = getarg(0);
    .@depth = getarg(1, 0);  // Profundidade (para indentação)
    
    // Indentação baseada na profundidade
    .@indent$ = "";
    for (.@i = 0; .@i < .@depth; .@i++) {
        .@indent$ += "  ";
    }
    
    mes .@indent$ + "• " + .@skill_name$;
    
    // Verificar pré-requisitos e chamar recursivamente
    switch (.@skill_name$) {
    case "Magnum Break":
        callfunc("F_ShowSkillTree", "Bash", .@depth + 1);
        break;
        
    case "Bash":
        callfunc("F_ShowSkillTree", "Swordsman Training", .@depth + 1);
        break;
        
    case "Bowling Bash":
        callfunc("F_ShowSkillTree", "Magnum Break", .@depth + 1);
        callfunc("F_ShowSkillTree", "Provoke", .@depth + 1);
        break;
        
    case "Provoke":
        callfunc("F_ShowSkillTree", "Swordsman Training", .@depth + 1);
        break;
        
    case "Brandish Spear":
        callfunc("F_ShowSkillTree", "Pierce", .@depth + 1);
        callfunc("F_ShowSkillTree", "Spear Stab", .@depth + 1);
        break;
        
    case "Pierce":
        callfunc("F_ShowSkillTree", "Spear Mastery", .@depth + 1);
        break;
        
    case "Spear Stab":
        callfunc("F_ShowSkillTree", "Spear Mastery", .@depth + 1);
        break;
        
    case "Spear Mastery":
        callfunc("F_ShowSkillTree", "Knight Training", .@depth + 1);
        break;
        
    // Casos base (sem pré-requisitos)
    case "Swordsman Training":
    case "Knight Training":
        // Não chama recursão (fim da árvore)
        break;
    }
    
    return;
}
```

**Output exemplo (Bowling Bash):**
```
• Bowling Bash
  • Magnum Break
    • Bash
      • Swordsman Training
  • Provoke
    • Swordsman Training
```

---

## Projeto: Sistema de Diretórios

```javascript
//===== File System Browser =====

prontera,155,150,4	script	File Browser	4_M_MANAGER	{
    mes "[Navegador de Arquivos]";
    mes "Estrutura de pastas:";
    next;
    
    mes "[Sistema]";
    callfunc("F_ShowDirectory", "/", 0);
    
    close;
}

function	script	F_ShowDirectory	{
    .@path$ = getarg(0);
    .@depth = getarg(1);
    
    // Indentação
    .@indent$ = "";
    for (.@i = 0; .@i < .@depth; .@i++) {
        .@indent$ += "  ";
    }
    
    mes .@indent$ + "📁 " + .@path$;
    
    // Simular estrutura de pastas
    switch (.@path$) {
    case "/":
        callfunc("F_ShowDirectory", "npc", .@depth + 1);
        callfunc("F_ShowDirectory", "db", .@depth + 1);
        callfunc("F_ShowDirectory", "conf", .@depth + 1);
        break;
        
    case "npc":
        callfunc("F_ShowDirectory", "custom", .@depth + 1);
        callfunc("F_ShowDirectory", "pre-re", .@depth + 1);
        callfunc("F_ShowFile", "scripts_custom.conf", .@depth + 1);
        break;
        
    case "custom":
        callfunc("F_ShowFile", "healer.txt", .@depth + 1);
        callfunc("F_ShowFile", "warper.txt", .@depth + 1);
        break;
        
    case "pre-re":
        callfunc("F_ShowDirectory", "quests", .@depth + 1);
        callfunc("F_ShowDirectory", "merchants", .@depth + 1);
        break;
        
    case "quests":
        callfunc("F_ShowFile", "eden.txt", .@depth + 1);
        callfunc("F_ShowFile", "job_quests.txt", .@depth + 1);
        break;
        
    case "merchants":
        callfunc("F_ShowFile", "shops.txt", .@depth + 1);
        break;
        
    case "db":
        callfunc("F_ShowFile", "item_db.yml", .@depth + 1);
        callfunc("F_ShowFile", "mob_db.yml", .@depth + 1);
        break;
        
    case "conf":
        callfunc("F_ShowFile", "battle.conf", .@depth + 1);
        callfunc("F_ShowFile", "char.conf", .@depth + 1);
        break;
    }
    
    return;
}

function	script	F_ShowFile	{
    .@filename$ = getarg(0);
    .@depth = getarg(1);
    
    .@indent$ = "";
    for (.@i = 0; .@i < .@depth; .@i++) {
        .@indent$ += "  ";
    }
    
    mes .@indent$ + "📄 " + .@filename$;
    return;
}
```

**Output:**
```
📁 /
  📁 npc
    📁 custom
      📄 healer.txt
      📄 warper.txt
    📁 pre-re
      📁 quests
        📄 eden.txt
        📄 job_quests.txt
      📁 merchants
        📄 shops.txt
    📄 scripts_custom.conf
  📁 db
    📄 item_db.yml
    📄 mob_db.yml
  📁 conf
    📄 battle.conf
    📄 char.conf
```

---

## Cuidados com Recursão

### ⚠️ Limite de Profundidade

rAthena tem limite de stack calls (~100-200). Evite recursões muito profundas!

### ❌ RUIM: Recursão ineficiente (Fibonacci)

```javascript
// Calcula F(5) → chama F(4) + F(3)
// F(4) → chama F(3) + F(2)
// F(3) é calculado DUAS VEZES!
// Muito lento para n > 20
callfunc("F_Fibonacci", 30);  // LENTO!
```

### ✅ BOM: Use iteração quando possível

```javascript
function	script	F_FibonacciIterative	{
    .@n = getarg(0);
    
    if (.@n <= 0) return 0;
    if (.@n == 1) return 1;
    
    .@prev = 0;
    .@curr = 1;
    
    for (.@i = 2; .@i <= .@n; .@i++) {
        .@next = .@prev + .@curr;
        .@prev = .@curr;
        .@curr = .@next;
    }
    
    return .@curr;
}

callfunc("F_FibonacciIterative", 30);  // RÁPIDO!
```

---

## Resumo

✅ Função chama a si mesma  
✅ SEMPRE tenha caso base  
✅ Útil para estruturas em árvore  
✅ Cuidado com profundidade  
✅ Considere iteração quando possível  
✅ Use para problemas naturalmente recursivos  

---

**[→ Próxima Aula: Arrays Avançados](aula-16-arrays-avancados.md)**

[← Aula Anterior](aula-14-escopo-variaveis.md) | [Voltar ao Módulo](README.md)

