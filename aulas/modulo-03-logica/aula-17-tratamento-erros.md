# Aula 17: Tratamento de Erros e Validações

## Contexto & Objetivo

Validar inputs e tratar erros previne bugs e melhora experiência do usuário.

**Duração**: 1h 30min

---

## Por que Validar?

### ❌ SEM validação

```javascript
mes "Digite sua idade:";
input .@age;

// E se digitarem 999? Ou -5?
if (.@age >= 18) {
    mes "Maior de idade";
}
```

### ✅ COM validação

```javascript
mes "Digite sua idade (1-150):";
input .@age, 1, 150;  // Limita input!

if (.@age >= 18) {
    mes "Maior de idade";
}
```

---

## Validação de Input

### Números

```javascript
// Input com limites
mes "Quantidade (1-100):";
input .@amount, 1, 100;

// Verificar se é par
if (.@amount % 2 != 0) {
    mes "^FF0000Deve ser número par!^000000";
    close;
}
```

### Strings

```javascript
mes "Digite seu nome:";
input .@name$;

// Verificar comprimento
if (getstrlen(.@name$) < 3) {
    mes "^FF0000Nome muito curto!^000000";
    close;
}

if (getstrlen(.@name$) > 20) {
    mes "^FF0000Nome muito longo!^000000";
    close;
}

// Verificar caracteres permitidos
if (!callfunc("F_IsAlphanumeric", .@name$)) {
    mes "^FF0000Use apenas letras e números!^000000";
    close;
}
```

---

## Sistema de Validação Robusto

```javascript
//===== Validation Library =====

function	script	F_ValidateZeny	{
    // getarg(0) = quantidade necessária
    // getarg(1) = mostrar erro? (opcional, default = 1)
    
    .@required = getarg(0);
    .@show_error = getarg(1, 1);
    
    if (Zeny < .@required) {
        if (.@show_error) {
            mes "^FF0000Zeny insuficiente!^000000";
            mes "Necessário: ^FFD700" + callfunc("F_FormatNumber", .@required) + "z^000000";
            mes "Você tem: ^777777" + callfunc("F_FormatNumber", Zeny) + "z^000000";
        }
        return 0;
    }
    
    return 1;
}

function	script	F_ValidateWeight	{
    // getarg(0) = peso a adicionar
    // getarg(1) = mostrar erro? (opcional)
    
    .@weight = getarg(0);
    .@show_error = getarg(1, 1);
    
    if ((Weight + .@weight) > MaxWeight) {
        if (.@show_error) {
            mes "^FF0000Peso insuficiente!^000000";
            mes "Peso atual: " + Weight + "/" + MaxWeight;
            mes "Tentando adicionar: " + .@weight;
        }
        return 0;
    }
    
    return 1;
}

function	script	F_ValidateInventorySpace	{
    .@show_error = getarg(0, 1);
    
    getinventorylist;
    
    if (@inventorylist_count >= 100) {
        if (.@show_error) {
            mes "^FF0000Inventário cheio!^000000";
            mes "(" + @inventorylist_count + "/100 slots)";
        }
        return 0;
    }
    
    return 1;
}

function	script	F_ValidateLevel	{
    // getarg(0) = level mínimo
    // getarg(1) = level máximo (opcional, 0 = sem máximo)
    // getarg(2) = mostrar erro? (opcional)
    
    .@min = getarg(0);
    .@max = getarg(1, 0);
    .@show_error = getarg(2, 1);
    
    if (BaseLevel < .@min) {
        if (.@show_error) {
            mes "^FF0000Level muito baixo!^000000";
            mes "Necessário: Level " + .@min;
            mes "Você: Level " + BaseLevel;
        }
        return 0;
    }
    
    if (.@max > 0 && BaseLevel > .@max) {
        if (.@show_error) {
            mes "^FF0000Level muito alto!^000000";
            mes "Máximo: Level " + .@max;
            mes "Você: Level " + BaseLevel;
        }
        return 0;
    }
    
    return 1;
}

function	script	F_ValidateItem	{
    // getarg(0) = item ID
    // getarg(1) = quantidade necessária
    // getarg(2) = remover se tiver? (opcional, default = 0)
    // getarg(3) = mostrar erro? (opcional)
    
    .@item_id = getarg(0);
    .@amount = getarg(1);
    .@remove = getarg(2, 0);
    .@show_error = getarg(3, 1);
    
    .@count = countitem(.@item_id);
    
    if (.@count < .@amount) {
        if (.@show_error) {
            mes "^FF0000Item insuficiente!^000000";
            mes "Necessário: " + getitemname(.@item_id) + " x" + .@amount;
            mes "Você tem: x" + .@count;
        }
        return 0;
    }
    
    if (.@remove) {
        delitem .@item_id, .@amount;
    }
    
    return 1;
}

function	script	F_ValidateClass	{
    // getarg(0) = array de classes permitidas (usar variável global)
    // getarg(1) = tamanho do array
    // getarg(2) = mostrar erro? (opcional)
    
    .@size = getarg(1);
    .@show_error = getarg(2, 1);
    
    .@allowed = 0;
    
    for (.@i = 0; .@i < .@size; .@i++) {
        if (Class == $@temp_classes[.@i]) {
            .@allowed = 1;
            break;
        }
    }
    
    if (!.@allowed && .@show_error) {
        mes "^FF0000Classe não permitida!^000000";
    }
    
    return .@allowed;
}

function	script	F_ValidateCooldown	{
    // getarg(0) = nome do cooldown (variável)
    // getarg(1) = tempo de cooldown (segundos)
    // getarg(2) = mostrar erro? (opcional)
    
    .@var_name$ = getarg(0);
    .@cooldown = getarg(1);
    .@show_error = getarg(2, 1);
    
    // Usar variáveis de conta para cooldowns
    // (isso é simplificado; em produção use variáveis dinâmicas)
    .@last_use = getd("#" + .@var_name$);
    .@current_time = gettimetick(2);
    .@time_left = (.@last_use + .@cooldown) - .@current_time;
    
    if (.@time_left > 0) {
        if (.@show_error) {
            mes "^FF0000Cooldown ativo!^000000";
            mes "Aguarde: " + callfunc("F_FormatTime", .@time_left);
        }
        return 0;
    }
    
    // Atualizar último uso
    setd "#" + .@var_name$, .@current_time;
    
    return 1;
}
```

---

## Projeto: Sistema de Compra Seguro

```javascript
//===== Safe Shop System =====

prontera,150,150,4	script	Safe Shop	4_M_MERCHANT	{
    mes "[Loja Segura]";
    mes "Bem-vindo!";
    next;
    
    // Definir produtos
    setarray .@items[0], 501, 502, 503, 505;
    setarray .@names$[0], "Red Potion", "Orange Potion", "Yellow Potion", "Blue Potion";
    setarray .@prices[0], 50, 200, 500, 1000;
    setarray .@weights[0], 7, 10, 13, 15;
    
    while(1) {
        mes "[Loja]";
        mes "O que deseja comprar?";
        
        .@menu$ = "";
        for (.@i = 0; .@i < getarraysize(.@items); .@i++) {
            .@menu$ += .@names$[.@i] + " (" + .@prices[.@i] + "z):";
        }
        .@menu$ += "Sair";
        
        .@choice = select(.@menu$) - 1;
        
        if (.@choice >= getarraysize(.@items)) {
            mes "[Loja]";
            mes "Volte sempre!";
            close;
        }
        
        // Dados do item escolhido
        .@item_id = .@items[.@choice];
        .@item_name$ = .@names$[.@choice];
        .@price = .@prices[.@choice];
        .@weight = .@weights[.@choice];
        
        mes "[Loja]";
        mes "^00FF00" + .@item_name$ + "^000000";
        mes "Preço: ^FFD700" + .@price + "z^000000";
        mes "Peso: " + .@weight;
        next;
        
        mes "[Loja]";
        mes "Quantos quer comprar? (1-100)";
        input .@amount, 1, 100;
        
        // === VALIDAÇÕES ===
        
        // 1. Calcular custo total
        .@total_price = .@price * .@amount;
        .@total_weight = .@weight * .@amount;
        
        mes "[Loja]";
        mes "Resumo da compra:";
        mes "━━━━━━━━━━━━━━━━━━━━";
        mes "Item: " + .@item_name$;
        mes "Quantidade: " + .@amount;
        mes "Total: ^FFD700" + callfunc("F_FormatNumber", .@total_price) + "z^000000";
        mes "Peso total: " + .@total_weight;
        next;
        
        // 2. Validar Zeny
        if (!callfunc("F_ValidateZeny", .@total_price)) {
            next;
            continue;
        }
        
        // 3. Validar Peso
        if (!callfunc("F_ValidateWeight", .@total_weight)) {
            mes " ";
            mes "^777777Dica: Guarde itens no armazém!^000000";
            next;
            continue;
        }
        
        // 4. Validar Espaço
        if (!callfunc("F_ValidateInventorySpace")) {
            mes " ";
            mes "^777777Dica: Venda itens desnecessários!^000000";
            next;
            continue;
        }
        
        // 5. Confirmação final
        mes "[Loja]";
        mes "Confirmar compra?";
        mes " ";
        mes .@item_name$ + " x" + .@amount;
        mes "Total: ^FFD700" + callfunc("F_FormatNumber", .@total_price) + "z^000000";
        
        if (select("Sim:Não") == 2) {
            mes "[Loja]";
            mes "Compra cancelada.";
            next;
            continue;
        }
        
        // === TRANSAÇÃO ===
        
        Zeny -= .@total_price;
        getitem .@item_id, .@amount;
        
        mes "[Loja]";
        mes "^00FF00Compra realizada com sucesso!^000000";
        mes " ";
        mes "Você recebeu:";
        mes "• " + .@item_name$ + " x" + .@amount;
        
        // Log da transação
        logmes "Comprou " + .@item_name$ + " x" + .@amount + " por " + .@total_price + "z";
        
        next;
    }
}
```

**Linhas**: ~150  
**Conceito**: Validação completa de compras  
**Features**: Multi-validação, mensagens de erro, confirmação

---

## Checklist de Validação

### ✅ Sempre Valide

- [ ] Input do usuário (números, strings)
- [ ] Recursos (Zeny, itens, peso)
- [ ] Permissões (level, classe, quest)
- [ ] Estado do jogo (cooldowns, flags)
- [ ] Lógica de negócio (preços, limites)

### ✅ Boas Práticas

- [ ] Mensagens de erro claras
- [ ] Sugestões de solução
- [ ] Confirmação antes de ações importantes
- [ ] Log de transações
- [ ] Rollback em caso de erro

---

## Resumo

✅ SEMPRE valide inputs  
✅ Use `input` com limites  
✅ Verifique recursos antes de usar  
✅ Mensagens de erro claras  
✅ Confirme ações importantes  
✅ Crie funções de validação reutilizáveis  

---

**[→ Próxima Aula: Strings Avançadas](aula-18-strings-avancadas.md)**

[← Aula Anterior](aula-16-arrays-avancados.md) | [Voltar ao Módulo](README.md)

