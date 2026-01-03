# Aula 14: Validação e Sanitização - Segurança e Qualidade de Dados

## 🎯 Objetivo da Aula

Implementar validação robusta de input, criar sistemas de sanitização de dados, prevenir exploits e bugs, desenvolver mensagens de erro claras, construir formulários seguros, e garantir integridade de dados.

**Duração estimada:** 2h30  
**Nível:** Avançado  
**Pré-requisito:** Aulas 01-13

---

## 📖 Por Que Validar?

### Analogia do Mundo Real

```
PORTARIA DE PRÉDIO:

Sem Validação:             Com Validação:
═══════════════           ═══════════════

Qualquer um entra         ├─ Verificar ID
├─ Ladrões                ├─ Confirmar nome
├─ Vagabundos             ├─ Checar autorização
└─ Problemas!             └─ BLOQUEAR se inválido

                          ✓ Apenas autorizados
                          ✓ Registro de entrada
                          ✓ Segurança garantida
```

**Validação** = Porteiro digital que verifica TUDO antes de permitir entrada!

---

## 💡 Tipos de Validação

```javascript
//═══════════════════════════════════════════════════════════
// TIPOS DE VALIDAÇÃO
//═══════════════════════════════════════════════════════════

// ══════════════════════════════════════════════════════
// 1. VALIDAÇÃO DE TIPO
// ══════════════════════════════════════════════════════

É número?
É string?
É positivo?
É inteiro?

// ══════════════════════════════════════════════════════
// 2. VALIDAÇÃO DE RANGE
// ══════════════════════════════════════════════════════

Está entre min e max?
Não é zero?
Não é negativo?

// ══════════════════════════════════════════════════════
// 3. VALIDAÇÃO DE FORMATO
// ══════════════════════════════════════════════════════

Tamanho correto?
Caracteres permitidos?
Padrão esperado?

// ══════════════════════════════════════════════════════
// 4. VALIDAÇÃO DE LÓGICA
// ══════════════════════════════════════════════════════

Tem recursos necessários?
Pré-requisitos cumpridos?
Estado válido?
```

---

## 📊 Biblioteca de Validação

```javascript
//═══════════════════════════════════════════════════════════
// BIBLIOTECA DE VALIDAÇÃO COMPLETA
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: VALIDATE_NUMBER (Validar número)
// Retorna: 1 (válido), 0 (inválido)
// ═══════════════════════════════════════════════════════════
function	script	ValidateNumber	{
	.@value = getarg(0);
	.@min = getarg(1);
	.@max = getarg(2);
	
	if (.@value < .@min) return 0;
	if (.@value > .@max) return 0;
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: VALIDATE_POSITIVE (Validar positivo)
// ═══════════════════════════════════════════════════════════
function	script	ValidatePositive	{
	.@value = getarg(0);
	return (.@value > 0) ? 1 : 0;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: VALIDATE_STRING_LENGTH (Validar tamanho)
// ═══════════════════════════════════════════════════════════
function	script	ValidateStringLength	{
	.@str$ = getarg(0);
	.@min = getarg(1);
	.@max = getarg(2);
	
	.@len = getstrlen(.@str$);
	
	if (.@len < .@min) return 0;
	if (.@len > .@max) return 0;
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: VALIDATE_NOT_EMPTY (Não vazio)
// ═══════════════════════════════════════════════════════════
function	script	ValidateNotEmpty	{
	.@str$ = getarg(0);
	return (getstrlen(.@str$) > 0) ? 1 : 0;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: VALIDATE_ALPHANUMERIC (Apenas letras e números)
// ═══════════════════════════════════════════════════════════
function	script	ValidateAlphanumeric	{
	.@str$ = getarg(0);
	.@len = getstrlen(.@str$);
	
	for (.@i = 0; .@i < .@len; .@i++) {
		.@char$ = charat(.@str$, .@i);
		
		// Verificar se é letra (A-Z, a-z) ou número (0-9) ou espaço
		.@is_letter = (strcmp(.@char$, "A") >= 0 && strcmp(.@char$, "Z") <= 0) ||
		              (strcmp(.@char$, "a") >= 0 && strcmp(.@char$, "z") <= 0);
		.@is_number = (strcmp(.@char$, "0") >= 0 && strcmp(.@char$, "9") <= 0);
		.@is_space = (strcmp(.@char$, " ") == 0);
		
		if (!.@is_letter && !.@is_number && !.@is_space) {
			return 0;  // Caractere inválido
		}
	}
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: SANITIZE_STRING (Remover caracteres especiais)
// ═══════════════════════════════════════════════════════════
function	script	SanitizeString	{
	.@str$ = getarg(0);
	
	// Remover caracteres perigosos
	.@str$ = replacestr(.@str$, "^", "");
	.@str$ = replacestr(.@str$, "$", "");
	.@str$ = replacestr(.@str$, "#", "");
	.@str$ = replacestr(.@str$, "@", "");
	.@str$ = replacestr(.@str$, "!", "");
	.@str$ = replacestr(.@str$, "~", "");
	
	return .@str$;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: VALIDATE_ZENY (Validar valor de Zeny)
// ═══════════════════════════════════════════════════════════
function	script	ValidateZeny	{
	.@cost = getarg(0);
	
	// Não negativo
	if (.@cost < 0) {
		mes "^FF0000Erro: Valor inválido!^000000";
		return 0;
	}
	
	// Player tem Zeny suficiente?
	if (Zeny < .@cost) {
		mes "^FF0000Erro: Zeny insuficiente!^000000";
		mes " ";
		mes "Necessário: ^FFD700" + .@cost + "z^000000";
		mes "Você tem: ^FF0000" + Zeny + "z^000000";
		return 0;
	}
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: VALIDATE_ITEM (Validar se tem item)
// ═══════════════════════════════════════════════════════════
function	script	ValidateItem	{
	.@item_id = getarg(0);
	.@amount = getarg(1);
	
	if (.@amount <= 0) {
		mes "^FF0000Erro: Quantidade inválida!^000000";
		return 0;
	}
	
	if (countitem(.@item_id) < .@amount) {
		mes "^FF0000Erro: Item insuficiente!^000000";
		mes " ";
		mes "Necessário: ^FFD700" + getitemname(.@item_id) + " x" + .@amount + "^000000";
		mes "Você tem: ^FF0000x" + countitem(.@item_id) + "^000000";
		return 0;
	}
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: VALIDATE_LEVEL (Validar nível)
// ═══════════════════════════════════════════════════════════
function	script	ValidateLevel	{
	.@required_level = getarg(0);
	
	if (BaseLevel < .@required_level) {
		mes "^FF0000Erro: Nível insuficiente!^000000";
		mes " ";
		mes "Necessário: ^FFD700Level " + .@required_level + "^000000";
		mes "Seu level: ^FF0000" + BaseLevel + "^000000";
		return 0;
	}
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: VALIDATE_COOLDOWN (Validar cooldown)
// ═══════════════════════════════════════════════════════════
function	script	ValidateCooldown	{
	.@last_use = getarg(0);
	.@cooldown = getarg(1);
	
	if (.@last_use == 0) return 1;  // Nunca usado
	
	.@now = gettimetick(2);
	.@elapsed = .@now - .@last_use;
	.@remaining = .@cooldown - .@elapsed;
	
	if (.@remaining > 0) {
		.@min = .@remaining / 60;
		.@sec = .@remaining % 60;
		
		mes "^FF0000Erro: Em cooldown!^000000";
		mes " ";
		mes "Tempo restante: ^FFD700" + .@min + "m " + .@sec + "s^000000";
		return 0;
	}
	
	return 1;
}
```

---

## 🎮 Exemplo 1: Formulário com Validação Completa

```javascript
//═══════════════════════════════════════════════════════════
// FORMULÁRIO SEGURO
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Secure Form	4_M_SAGE_C	{
	
	mes "[Secure Form]";
	mes "Cadastro de Personagem";
	mes "^FFD700══════════════════════════^000000";
	next;
	
	// ══════════════════════════════════════════════════════
	// CAMPO 1: NOME
	// ══════════════════════════════════════════════════════
	
	mes "[Secure Form]";
	mes "Digite o nome do personagem:";
	mes "^777777(3-20 caracteres, apenas letras)^000000";
	next;
	
	input .@nome$;
	
	// Validar não vazio
	if (!callfunc("ValidateNotEmpty", .@nome$)) {
		mes "[Secure Form]";
		mes "^FF0000Erro: Nome não pode ser vazio!^000000";
		close;
	}
	
	// Validar tamanho
	if (!callfunc("ValidateStringLength", .@nome$, 3, 20)) {
		.@len = getstrlen(.@nome$);
		mes "[Secure Form]";
		mes "^FF0000Erro: Nome inválido!^000000";
		mes " ";
		mes "Tamanho atual: " + .@len;
		mes "Permitido: 3-20 caracteres";
		close;
	}
	
	// Validar apenas alfanumérico
	if (!callfunc("ValidateAlphanumeric", .@nome$)) {
		mes "[Secure Form]";
		mes "^FF0000Erro: Nome inválido!^000000";
		mes " ";
		mes "Apenas letras e números são permitidos.";
		mes "Caracteres especiais não são aceitos.";
		close;
	}
	
	// Sanitizar (por segurança)
	.@nome$ = callfunc("SanitizeString", .@nome$);
	
	mes "[Secure Form]";
	mes "^00FF00✓ Nome válido: " + .@nome$ + "^000000";
	next;
	
	// ══════════════════════════════════════════════════════
	// CAMPO 2: IDADE
	// ══════════════════════════════════════════════════════
	
	mes "[Secure Form]";
	mes "Digite a idade do personagem:";
	mes "^777777(10-100)^000000";
	next;
	
	input .@idade;
	
	// Validar range
	if (!callfunc("ValidateNumber", .@idade, 10, 100)) {
		mes "[Secure Form]";
		mes "^FF0000Erro: Idade inválida!^000000";
		mes " ";
		mes "Valor informado: " + .@idade;
		mes "Permitido: 10-100";
		close;
	}
	
	mes "[Secure Form]";
	mes "^00FF00✓ Idade válida: " + .@idade + "^000000";
	next;
	
	// ══════════════════════════════════════════════════════
	// CAMPO 3: CLASSE
	// ══════════════════════════════════════════════════════
	
	mes "[Secure Form]";
	mes "Escolha a classe:";
	next;
	
	.@classe = select("Guerreiro:Mago:Arqueiro:Suporte") - 1;
	
	setarray .@classes$[0], "Guerreiro", "Mago", "Arqueiro", "Suporte";
	
	mes "[Secure Form]";
	mes "^00FF00✓ Classe: " + .@classes$[.@classe] + "^000000";
	next;
	
	// ══════════════════════════════════════════════════════
	// CONFIRMAÇÃO
	// ══════════════════════════════════════════════════════
	
	mes "[Secure Form]";
	mes "^FFD700═══ CONFIRMAR DADOS ═══^000000";
	mes " ";
	mes "Nome: ^00FF00" + .@nome$ + "^000000";
	mes "Idade: ^00FF00" + .@idade + "^000000";
	mes "Classe: ^00FF00" + .@classes$[.@classe] + "^000000";
	mes " ";
	mes "Confirmar cadastro?";
	next;
	
	if (select("Sim:Não") == 2) {
		mes "[Secure Form]";
		mes "Cadastro cancelado.";
		close;
	}
	
	// ══════════════════════════════════════════════════════
	// SALVAR (simulado)
	// ══════════════════════════════════════════════════════
	
	#char_nome$ = .@nome$;
	#char_idade = .@idade;
	#char_classe = .@classe;
	
	mes "[Secure Form]";
	mes "^00FF00╔═══════════════════════════╗^000000";
	mes "^00FF00║  CADASTRO CONCLUÍDO!      ║^000000";
	mes "^00FF00╚═══════════════════════════╝^000000";
	mes " ";
	mes "Seus dados foram salvos com sucesso!";
	
	close;
}
```

---

## 🔢 Exemplo 2: Validação de Transação

```javascript
//═══════════════════════════════════════════════════════════
// LOJA COM VALIDAÇÃO COMPLETA
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Validated Shop	4_M_SAGE_A	{
	
	mes "[Validated Shop]";
	mes "^FFD700╔════════════════════════╗^000000";
	mes "^FFD700║   LOJA SEGURA          ║^000000";
	mes "^FFD700╚════════════════════════╝^000000";
	mes " ";
	mes "^00FF00Red Potion^000000";
	mes "Preço: ^FFD700500z^000000";
	next;
	
	mes "[Validated Shop]";
	mes "Quantos deseja comprar?";
	mes "^777777(1-100)^000000";
	next;
	
	input .@quantidade;
	
	// ══════════════════════════════════════════════════════
	// VALIDAÇÃO 1: QUANTIDADE
	// ══════════════════════════════════════════════════════
	
	if (!callfunc("ValidatePositive", .@quantidade)) {
		mes "[Validated Shop]";
		mes "^FF0000Erro: Quantidade deve ser positiva!^000000";
		close;
	}
	
	if (!callfunc("ValidateNumber", .@quantidade, 1, 100)) {
		mes "[Validated Shop]";
		mes "^FF0000Erro: Quantidade inválida!^000000";
		mes " ";
		mes "Mínimo: 1";
		mes "Máximo: 100";
		mes "Informado: " + .@quantidade;
		close;
	}
	
	// ══════════════════════════════════════════════════════
	// VALIDAÇÃO 2: CUSTO
	// ══════════════════════════════════════════════════════
	
	.@custo_total = 500 * .@quantidade;
	
	if (!callfunc("ValidateZeny", .@custo_total)) {
		// Mensagem já mostrada por ValidateZeny
		close;
	}
	
	// ══════════════════════════════════════════════════════
	// VALIDAÇÃO 3: PESO
	// ══════════════════════════════════════════════════════
	
	.@peso_item = 7;  // Red Potion pesa 7
	.@peso_total = .@peso_item * .@quantidade;
	.@peso_disponivel = MaxWeight - Weight;
	
	if (.@peso_total > .@peso_disponivel) {
		mes "[Validated Shop]";
		mes "^FF0000Erro: Peso insuficiente!^000000";
		mes " ";
		mes "Peso dos itens: ^FFD700" + .@peso_total + "^000000";
		mes "Espaço disponível: ^FF0000" + .@peso_disponivel + "^000000";
		mes " ";
		mes "Você pode carregar no máximo:";
		mes "^00FF00" + (.@peso_disponivel / .@peso_item) + " unidades^000000";
		close;
	}
	
	// ══════════════════════════════════════════════════════
	// VALIDAÇÃO 4: ESPAÇO NO INVENTÁRIO
	// ══════════════════════════════════════════════════════
	
	if (checkweight(501, .@quantidade) == 0) {
		mes "[Validated Shop]";
		mes "^FF0000Erro: Inventário cheio!^000000";
		mes " ";
		mes "Libere espaço e tente novamente.";
		close;
	}
	
	// ══════════════════════════════════════════════════════
	// CONFIRMAÇÃO
	// ══════════════════════════════════════════════════════
	
	mes "[Validated Shop]";
	mes "^FFD700═══ CONFIRMAR COMPRA ═══^000000";
	mes " ";
	mes "Item: ^00FF00Red Potion x" + .@quantidade + "^000000";
	mes "Custo: ^FFD700" + .@custo_total + "z^000000";
	mes "Peso: ^00FF00" + .@peso_total + "^000000";
	mes " ";
	mes "Confirmar?";
	next;
	
	if (select("Sim:Não") == 2) {
		mes "[Validated Shop]";
		mes "Compra cancelada.";
		close;
	}
	
	// ══════════════════════════════════════════════════════
	// TRANSAÇÃO
	// ══════════════════════════════════════════════════════
	
	Zeny -= .@custo_total;
	getitem 501, .@quantidade;
	
	mes "[Validated Shop]";
	mes "^00FF00╔═══════════════════════════╗^000000";
	mes "^00FF00║  COMPRA REALIZADA!        ║^000000";
	mes "^00FF00╚═══════════════════════════╝^000000";
	mes " ";
	mes "Você recebeu:";
	mes "^FFD700Red Potion x" + .@quantidade + "^000000";
	mes " ";
	mes "Zeny restante: ^00FF00" + Zeny + "z^000000";
	
	close;
}
```

---

## 📚 Checklist de Validação Universal

```javascript
//═══════════════════════════════════════════════════════════
// CHECKLIST DE VALIDAÇÃO
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Validation Checklist	4_M_SAGE_B	{
	
	mes "[Validation Checklist]";
	mes "^FFD700CHECKLIST DE VALIDAÇÃO UNIVERSAL^000000";
	mes " ";
	mes "Sempre valide:";
	next;
	
	mes "[Validation Checklist]";
	mes "^00FF00✓ INPUT DO USUÁRIO^000000";
	mes "  • Não vazio?";
	mes "  • Tipo correto?";
	mes "  • Range válido?";
	mes "  • Tamanho adequado?";
	mes "  • Caracteres permitidos?";
	next;
	
	mes "[Validation Checklist]";
	mes "^00FF00✓ RECURSOS^000000";
	mes "  • Zeny suficiente?";
	mes "  • Itens necessários?";
	mes "  • Peso disponível?";
	mes "  • Espaço no inventário?";
	next;
	
	mes "[Validation Checklist]";
	mes "^00FF00✓ PRÉ-REQUISITOS^000000";
	mes "  • Nível mínimo?";
	mes "  • Classe correta?";
	mes "  • Quest completada?";
	mes "  • Cooldown acabou?";
	next;
	
	mes "[Validation Checklist]";
	mes "^00FF00✓ LÓGICA^000000";
	mes "  • Estado válido?";
	mes "  • Operação permitida?";
	mes "  • Resultado faz sentido?";
	next;
	
	mes "[Validation Checklist]";
	mes "^00FF00✓ SEGURANÇA^000000";
	mes "  • Sanitizar strings?";
	mes "  • Prevenir overflow?";
	mes "  • Limitar tentativas?";
	mes "  • Log de ações suspeitas?";
	next;
	
	mes "[Validation Checklist]";
	mes "^FFD700MENSAGENS DE ERRO^000000";
	mes " ";
	mes "Sempre forneça:";
	mes "  • Qual o problema?";
	mes "  • Por que falhou?";
	mes "  • Como corrigir?";
	mes "  • Valores esperados vs atuais";
	
	close;
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **Por que validar** - Segurança e integridade  
✅ **Tipos de validação** - Tipo, range, formato, lógica  
✅ **Biblioteca completa** - 10+ funções de validação  
✅ **Formulário seguro** - Nome, idade, classe  
✅ **Validação de transação** - Quantidade, Zeny, peso, espaço  
✅ **Mensagens claras** - Informar erro e solução  
✅ **Checklist universal** - Validar tudo sempre  
✅ **Sanitização** - Remover caracteres perigosos  

### Checklist de Maestria

- [ ] Valido TODOS os inputs do usuário?
- [ ] Verifico recursos ANTES de executar?
- [ ] Mensagens de erro são claras e úteis?
- [ ] Sanitizo strings potencialmente perigosas?
- [ ] Previno valores negativos/zero quando inadequados?
- [ ] Limito ranges para evitar exploits?
- [ ] Testo edge cases (valores extremos)?

### Mensagens de Erro Eficazes

```javascript
// ❌ RUIM
mes "Erro!";

// ✅ BOM
mes "^FF0000Erro: Zeny insuficiente!^000000";
mes " ";
mes "Necessário: ^FFD700" + custo + "z^000000";
mes "Você tem: ^FF0000" + Zeny + "z^000000";

// ESTRUTURA:
// 1. O que deu errado? (Erro: Zeny insuficiente)
// 2. Valores esperados (Necessário: 1000z)
// 3. Valores atuais (Você tem: 500z)
// 4. Como corrigir (implícito: obter mais Zeny)
```

### Exploits Comuns a Prevenir

```
❌ Valores negativos para ganhar em vez de perder
❌ Overflow de inteiros (valores muito grandes)
❌ Bypass de cooldown (manipular variáveis)
❌ Duplicação de itens (transações não atômicas)
❌ SQL injection (strings não sanitizadas)
❌ Cross-script (caracteres especiais em nomes)
❌ Division by zero
❌ Array out of bounds
```

---

**[→ Próxima Aula: Tratamento de Erros](aula-15-error-handling.md)**

[← Aula Anterior](aula-13-matematica.md) | [Voltar ao Módulo](README.md)

