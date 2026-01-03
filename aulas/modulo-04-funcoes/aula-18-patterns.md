# Aula 18: Patterns e Best Practices - Código Profissional

## 🎯 Objetivo da Aula

Aprender design patterns aplicáveis, implementar best practices universais, criar código manutenível e escalável, desenvolver arquitetura limpa, aplicar princípios SOLID (adaptados), e escrever código que outros desenvolvedores admirem.

**Duração estimada:** 2h30  
**Nível:** Avançado  
**Pré-requisito:** Aulas 01-17

---

## 📖 O Que São Patterns?

**Design Patterns** = Soluções comprovadas para problemas comuns de programação!

### Analogia do Mundo Real

```
CONSTRUÇÃO DE CASAS:

Sem Pattern:              Com Pattern:
════════════             ═══════════

Cada casa diferente      Planta padrão
├─ Reinventar tudo       ├─ Estrutura testada
├─ Erros únicos          ├─ Problemas resolvidos
└─ Difícil manutenção    └─ Fácil entender

Caótico                  Profissional!
```

**Patterns** = Receitas de bolo testadas por milhares de desenvolvedores!

---

## 💡 Princípios Fundamentais

```javascript
//═══════════════════════════════════════════════════════════
// PRINCÍPIOS FUNDAMENTAIS
//═══════════════════════════════════════════════════════════

// ══════════════════════════════════════════════════════
// 1. DRY - Don't Repeat Yourself
// ══════════════════════════════════════════════════════

❌ RUIM: Código duplicado
mes "Bem-vindo!";
mes "Escolha uma opção:";
// ... em 10 NPCs diferentes

✅ BOM: Função reutilizável
function ShowWelcome {
	mes "Bem-vindo!";
	mes "Escolha uma opção:";
}

// ══════════════════════════════════════════════════════
// 2. KISS - Keep It Simple, Stupid
// ══════════════════════════════════════════════════════

❌ RUIM: Complexidade desnecessária
.@result = (.@x > 0) ? ((.@y > 0) ? 1 : 0) : 0;

✅ BOM: Simples e claro
.@result = (.@x > 0 && .@y > 0) ? 1 : 0;

// ══════════════════════════════════════════════════════
// 3. YAGNI - You Aren't Gonna Need It
// ══════════════════════════════════════════════════════

❌ RUIM: Código "por precaução"
// Criar 50 funções que TALVEZ sejam úteis

✅ BOM: Criar apenas o necessário
// Criar quando precisar

// ══════════════════════════════════════════════════════
// 4. SEPARATION OF CONCERNS
// ══════════════════════════════════════════════════════

❌ RUIM: Tudo junto
// UI + lógica + validação + DB no mesmo lugar

✅ BOM: Separado por responsabilidade
// UI em um lugar
// Lógica em outro
// Validação em outro
```

---

## 📊 Pattern 1: Factory (Criador de Objetos)

```javascript
//═══════════════════════════════════════════════════════════
// PATTERN: FACTORY
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// PROBLEMA: Criar diferentes tipos de inimigos
// ═══════════════════════════════════════════════════════════

// SEM FACTORY (código repetitivo)
if (.@type$ == "goblin") {
	.@hp = 100;
	.@atk = 10;
	.@def = 5;
}
else if (.@type$ == "orc") {
	.@hp = 200;
	.@atk = 20;
	.@def = 10;
}
// ... repetir para 50 tipos

// ═══════════════════════════════════════════════════════════
// COM FACTORY (centralizado e organizado)
// ═══════════════════════════════════════════════════════════

function	script	CreateEnemy	{
	.@type$ = getarg(0);
	
	// Inicializar arrays com dados
	// (na prática, carregar de arquivo/DB)
	
	// Goblin = índice 0
	// Orc = índice 1
	// Dragon = índice 2
	
	setarray .enemy_name$[0], "Goblin", "Orc", "Dragon";
	setarray .enemy_hp[0], 100, 200, 500;
	setarray .enemy_atk[0], 10, 20, 50;
	setarray .enemy_def[0], 5, 10, 20;
	
	// Encontrar índice
	.@idx = -1;
	for (.@i = 0; .@i < 3; .@i++) {
		if (strcmp(.enemy_name$[.@i], .@type$) == 0) {
			.@idx = .@i;
			break;
		}
	}
	
	if (.@idx == -1) {
		debugmes "ERROR: Enemy type not found: " + .@type$;
		return 0;
	}
	
	// "Criar" inimigo (retornar índice)
	// Em uso real, salvaria em variáveis
	@enemy_type = .@idx;
	@enemy_hp = .enemy_hp[.@idx];
	@enemy_atk = .enemy_atk[.@idx];
	@enemy_def = .enemy_def[.@idx];
	
	return 1;
}

prontera,150,150,4	script	Factory Demo	4_M_SAGE_C	{
	
	mes "[Factory Demo]";
	mes "Criar inimigo!";
	next;
	
	mes "[Factory Demo]";
	mes "Escolha o tipo:";
	next;
	
	switch(select("Goblin:Orc:Dragon")) {
		case 1: .@type$ = "Goblin"; break;
		case 2: .@type$ = "Orc"; break;
		case 3: .@type$ = "Dragon"; break;
	}
	
	// Usar factory
	if (callfunc("CreateEnemy", .@type$)) {
		mes "[Factory Demo]";
		mes "^00FF00Inimigo criado!^000000";
		mes " ";
		mes "Tipo: ^FFD700" + .@type$ + "^000000";
		mes "HP: " + @enemy_hp;
		mes "ATK: " + @enemy_atk;
		mes "DEF: " + @enemy_def;
	}
	else {
		mes "[Factory Demo]";
		mes "^FF0000Erro ao criar inimigo!^000000";
	}
	
	close;
}
```

**Benefícios do Factory:**
- Centraliza criação
- Fácil adicionar novos tipos
- Dados separados da lógica
- Reutilizável

---

## 🎮 Pattern 2: Strategy (Comportamentos Intercambiáveis)

```javascript
//═══════════════════════════════════════════════════════════
// PATTERN: STRATEGY
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// PROBLEMA: Diferentes estratégias de ataque
// ═══════════════════════════════════════════════════════════

function	script	Attack	{
	.@strategy$ = getarg(0);  // "melee", "magic", "ranged"
	.@target_def = getarg(1);
	
	// Selecionar estratégia
	if (strcmp(.@strategy$, "melee") == 0) {
		.@base_dmg = readparam(bStr) * 2;
		.@dmg = .@base_dmg - (.@target_def / 2);
	}
	else if (strcmp(.@strategy$, "magic") == 0) {
		.@base_dmg = readparam(bInt) * 3;
		.@dmg = .@base_dmg - (.@target_def / 4);  // Ignora mais DEF
	}
	else if (strcmp(.@strategy$, "ranged") == 0) {
		.@base_dmg = readparam(bDex) * 2;
		.@dmg = .@base_dmg - (.@target_def / 3);
	}
	else {
		.@dmg = 1;  // Default
	}
	
	// Garantir mínimo
	if (.@dmg < 1) .@dmg = 1;
	
	return .@dmg;
}

prontera,155,155,4	script	Strategy Demo	4_M_SAGE_A	{
	
	mes "[Strategy Demo]";
	mes "Escolha estratégia de ataque:";
	next;
	
	switch(select("Melee (STR):Magic (INT):Ranged (DEX)")) {
		case 1: .@strategy$ = "melee"; break;
		case 2: .@strategy$ = "magic"; break;
		case 3: .@strategy$ = "ranged"; break;
	}
	
	.@target_def = 50;
	
	.@dmg = callfunc("Attack", .@strategy$, .@target_def);
	
	mes "[Strategy Demo]";
	mes "^FFD700Estratégia: " + .@strategy$ + "^000000";
	mes " ";
	mes "DEF do alvo: " + .@target_def;
	mes "Dano causado: ^FF0000" + .@dmg + "^000000";
	
	close;
}
```

**Benefícios do Strategy:**
- Fácil adicionar novas estratégias
- Comportamento selecionável em runtime
- Código organizado por estratégia

---

## 🔢 Pattern 3: Singleton (Instância Única)

```javascript
//═══════════════════════════════════════════════════════════
// PATTERN: SINGLETON
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// PROBLEMA: Garantir apenas UMA instância de algo
// Exemplo: Sistema de configuração global
// ═══════════════════════════════════════════════════════════

-	script	ConfigSingleton	-1	{

OnInit:
	// Inicializar APENAS uma vez
	if ($config_initialized) {
		debugmes "ERROR: Config já foi inicializado!";
		end;
	}
	
	$config_initialized = 1;
	
	// Carregar configurações
	$config_exp_rate = 100;
	$config_drop_rate = 100;
	$config_max_level = 200;
	$config_server_name$ = "My Server";
	
	announce "Config Singleton initialized!", bc_all;
	
	end;

// ═══════════════════════════════════════════════════════════
// GETTER: Acesso seguro às configs
// ═══════════════════════════════════════════════════════════
function	script	GetConfig	{
	.@key$ = getarg(0);
	
	if (strcmp(.@key$, "exp_rate") == 0) {
		return $config_exp_rate;
	}
	else if (strcmp(.@key$, "drop_rate") == 0) {
		return $config_drop_rate;
	}
	else if (strcmp(.@key$, "max_level") == 0) {
		return $config_max_level;
	}
	
	return 0;
}

function	script	GetConfigString	{
	.@key$ = getarg(0);
	
	if (strcmp(.@key$, "server_name") == 0) {
		return $config_server_name$;
	}
	
	return "";
}

// ═══════════════════════════════════════════════════════════
// SETTER: Modificação controlada
// ═══════════════════════════════════════════════════════════
function	script	SetConfig	{
	.@key$ = getarg(0);
	.@value = getarg(1);
	
	// Validar
	if (.@value < 0 || .@value > 1000) {
		debugmes "ERROR: Invalid config value: " + .@value;
		return 0;
	}
	
	// Aplicar
	if (strcmp(.@key$, "exp_rate") == 0) {
		$config_exp_rate = .@value;
		announce "EXP Rate alterado para " + .@value + "%", bc_all;
	}
	else if (strcmp(.@key$, "drop_rate") == 0) {
		$config_drop_rate = .@value;
		announce "Drop Rate alterado para " + .@value + "%", bc_all;
	}
	
	return 1;
}
}

prontera,160,160,4	script	Singleton Demo	4_M_SAGE_B	{
	
	mes "[Singleton Demo]";
	mes "Configurações do servidor!";
	next;
	
	mes "[Singleton Demo]";
	mes "^FFD700Configurações Atuais:^000000";
	mes " ";
	mes "Server: ^00FF00" + callfunc("GetConfigString", "server_name") + "^000000";
	mes "EXP Rate: " + callfunc("GetConfig", "exp_rate") + "%";
	mes "Drop Rate: " + callfunc("GetConfig", "drop_rate") + "%";
	mes "Max Level: " + callfunc("GetConfig", "max_level");
	next;
	
	mes "[Singleton Demo]";
	mes "Alterar EXP Rate?";
	next;
	
	if (select("Sim:Não") == 2) {
		close;
	}
	
	mes "[Singleton Demo]";
	mes "Novo valor (0-1000):";
	next;
	
	input .@new_rate;
	
	if (callfunc("SetConfig", "exp_rate", .@new_rate)) {
		mes "[Singleton Demo]";
		mes "^00FF00✓ Configuração alterada!^000000";
	}
	else {
		mes "[Singleton Demo]";
		mes "^FF0000✗ Valor inválido!^000000";
	}
	
	close;
}
```

**Benefícios do Singleton:**
- Apenas uma instância
- Acesso global controlado
- Estado consistente
- Fácil modificar sem afetar código

---

## 📚 Best Practices Universais

```javascript
//═══════════════════════════════════════════════════════════
// BEST PRACTICES
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Best Practices	4_M_SAGE_C	{
	
	mes "[Best Practices]";
	mes "^FFD700╔════════════════════════════╗^000000";
	mes "^FFD700║   BEST PRACTICES           ║^000000";
	mes "^FFD700╚════════════════════════════╝^000000";
	next;
	
L_Menu:
	mes "[Best Practices]";
	mes "Escolha um tópico:";
	next;
	
	switch(select("Nomenclatura:Comentários:Estrutura:Magic Numbers:Error Handling:Sair")) {
		case 1: callsub(L_Naming); break;
		case 2: callsub(L_Comments); break;
		case 3: callsub(L_Structure); break;
		case 4: callsub(L_MagicNumbers); break;
		case 5: callsub(L_ErrorHandling); break;
		case 6: close;
	}
	
	goto L_Menu;

L_Naming:
	// ══════════════════════════════════════════════════════
	// NOMENCLATURA
	// ══════════════════════════════════════════════════════
	
	mes "[Best Practices]";
	mes "^FFD700NOMENCLATURA^000000";
	mes " ";
	mes "^FF0000Ruim:^000000";
	mes ".@x = 10;";
	mes ".@temp = calculateStuff();";
	mes ".@asdf = doSomething();";
	mes " ";
	mes "^00FF00Bom:^000000";
	mes ".@player_level = 10;";
	mes ".@damage_multiplier = calculateDamage();";
	mes ".@quest_status = checkQuestProgress();";
	next;
	
	mes "[Best Practices]";
	mes "^FFD700REGRAS:^000000";
	mes " ";
	mes "1. Nome descritivo";
	mes "   └─ Diz O QUE é";
	mes " ";
	mes "2. Evite abreviações";
	mes "   ├─ .@lvl → .@level";
	mes "   └─ .@dmg → .@damage";
	mes " ";
	mes "3. Use convenção consistente";
	mes "   ├─ camelCase ou";
	mes "   └─ snake_case";
	mes " ";
	mes "4. Booleanos com is/has/can";
	mes "   ├─ .@is_complete";
	mes "   └─ .@has_permission";
	
	next;
	return;

L_Comments:
	// ══════════════════════════════════════════════════════
	// COMENTÁRIOS
	// ══════════════════════════════════════════════════════
	
	mes "[Best Practices]";
	mes "^FFD700COMENTÁRIOS^000000";
	mes " ";
	mes "^FF0000Ruim - Óbvio:^000000";
	mes ".@x = 10;  // Atribuir 10 a x";
	mes " ";
	mes "^00FF00Bom - Explica POR QUÊ:^000000";
	mes ".@bonus = 10;  // Bonus de evento natalino";
	next;
	
	mes "[Best Practices]";
	mes "^FFD700QUANDO COMENTAR:^000000";
	mes " ";
	mes "✓ Lógica complexa";
	mes "✓ Fórmulas matemáticas";
	mes "✓ Workarounds";
	mes "✓ TODOs";
	mes " ";
	mes "✗ Código óbvio";
	mes "✗ Repetir o que o código diz";
	next;
	
	mes "[Best Practices]";
	mes "^00FF00Exemplo BOM:^000000";
	mes " ";
	mes "// Fórmula de dano inspirada em DnD";
	mes "// d = (ATK * 2) - (DEF / 2) + random(0, STR)";
	mes ".@damage = (@atk * 2) - (@def / 2) + rand(readparam(bStr));";
	mes " ";
	mes "// TODO: Adicionar critical chance";
	
	next;
	return;

L_Structure:
	// ══════════════════════════════════════════════════════
	// ESTRUTURA DE CÓDIGO
	// ══════════════════════════════════════════════════════
	
	mes "[Best Practices]";
	mes "^FFD700ESTRUTURA^000000";
	mes " ";
	mes "Organize código em blocos lógicos:";
	next;
	
	mes "[Best Practices]";
	mes "^00FF00Estrutura Recomendada:^000000";
	mes " ";
	mes "1. Validação";
	mes "2. Processamento";
	mes "3. Resultado";
	mes " ";
	mes "Exemplo:";
	mes "// ═══ VALIDAÇÃO ═══";
	mes "if (!valid) return;";
	mes " ";
	mes "// ═══ PROCESSAR ═══";
	mes ".@result = process();";
	mes " ";
	mes "// ═══ RESULTADO ═══";
	mes "mes \"Resultado: \" + .@result;";
	
	next;
	return;

L_MagicNumbers:
	// ══════════════════════════════════════════════════════
	// MAGIC NUMBERS
	// ══════════════════════════════════════════════════════
	
	mes "[Best Practices]";
	mes "^FFD700MAGIC NUMBERS^000000";
	mes " ";
	mes "^FF0000Ruim - Números sem contexto:^000000";
	mes "if (Zeny < 5000) {";
	mes "  mes \"Zeny insuficiente!\";";
	mes "}";
	mes " ";
	mes "^00FF00Bom - Constantes nomeadas:^000000";
	mes ".@TELEPORT_COST = 5000;";
	mes "if (Zeny < .@TELEPORT_COST) {";
	mes "  mes \"Zeny insuficiente!\";";
	mes "}";
	next;
	
	mes "[Best Practices]";
	mes "^FFD700BENEFÍCIOS:^000000";
	mes " ";
	mes "1. Fácil entender";
	mes "2. Fácil modificar";
	mes "3. Evita erros de digitação";
	mes "4. Centraliza valores";
	mes " ";
	mes "Se usar um número 2+ vezes,";
	mes "crie uma constante!";
	
	next;
	return;

L_ErrorHandling:
	// ══════════════════════════════════════════════════════
	// ERROR HANDLING
	// ══════════════════════════════════════════════════════
	
	mes "[Best Practices]";
	mes "^FFD700ERROR HANDLING^000000";
	mes " ";
	mes "^FF0000Ruim - Ignorar erros:^000000";
	mes ".@result = riskyOperation();";
	mes "// Assumir que funcionou";
	mes " ";
	mes "^00FF00Bom - Verificar SEMPRE:^000000";
	mes ".@result = riskyOperation();";
	mes "if (.@result == 0) {";
	mes "  mes \"^FF0000Erro!^000000\";";
	mes "  close;";
	mes "}";
	next;
	
	mes "[Best Practices]";
	mes "^FFD700REGRA:^000000";
	mes " ";
	mes "Se algo pode falhar,";
	mes "SEMPRE verifique o resultado!";
	mes " ";
	mes "Exemplos:";
	mes "• delitem → verificar retorno";
	mes "• Zeny -= → verificar se tem";
	mes "• Array access → verificar bounds";
	
	next;
	return;
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **Princípios** - DRY, KISS, YAGNI, Separation of Concerns  
✅ **Factory Pattern** - Criação centralizada de objetos  
✅ **Strategy Pattern** - Comportamentos intercambiáveis  
✅ **Singleton Pattern** - Instância única global  
✅ **Nomenclatura** - Nomes descritivos e consistentes  
✅ **Comentários** - Explicar POR QUÊ, não O QUÊ  
✅ **Estrutura** - Validação → Processamento → Resultado  
✅ **Magic Numbers** - Usar constantes nomeadas  

### Checklist de Maestria

- [ ] Código segue DRY (sem duplicação)?
- [ ] Nomenclatura é descritiva?
- [ ] Comentários explicam POR QUÊ?
- [ ] Estrutura é clara (validação, processamento, resultado)?
- [ ] Sem magic numbers?
- [ ] Patterns aplicados onde apropriado?
- [ ] Código é legível por outros desenvolvedores?

### Code Review Checklist

```
LEGIBILIDADE:
□ Nomes de variáveis descritivos?
□ Funções têm responsabilidade única?
□ Comentários onde necessário?
□ Indentação consistente?

QUALIDADE:
□ Sem código duplicado (DRY)?
□ Validação de input?
□ Error handling?
□ Edge cases cobertos?

PERFORMANCE:
□ Loops otimizados?
□ Sem cálculos desnecessários?
□ Cache onde apropriado?

MANUTENIBILIDADE:
□ Fácil adicionar features?
□ Fácil corrigir bugs?
□ Patterns aplicados?
□ Código testável?
```

### Quando Aplicar Patterns?

```
✓ Sim: Problema comum recorrente
✓ Sim: Código complexo precisa estrutura
✓ Sim: Múltiplos comportamentos similares
✓ Sim: Estado global precisa controle

✗ Não: Problema simples
✗ Não: "Over-engineering"
✗ Não: Pattern força solução complexa
✗ Não: Apenas para parecer "profissional"
```

---

**[→ Próxima Aula: Refatoração](aula-19-refactoring.md)**

[← Aula Anterior](aula-17-performance.md) | [Voltar ao Módulo](README.md)

