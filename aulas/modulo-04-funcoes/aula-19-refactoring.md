# Aula 19: Refatoração - Melhorar Código Existente

## 🎯 Objetivo da Aula

Entender o que é refatoração, identificar code smells (sinais de código ruim), aplicar técnicas de refatoração, melhorar código legado, transformar código ruim em bom código, e fazer refatoração segura sem quebrar funcionalidade.

**Duração estimada:** 2h30  
**Nível:** Avançado  
**Pré-requisito:** Aulas 01-18

---

## 📖 O Que É Refatoração?

**Refatoração** = Melhorar a estrutura interna do código SEM mudar seu comportamento externo!

### Analogia do Mundo Real

```
REFORMA DE CASA:

Sem Refatoração:          Com Refatoração:
════════════════         ═══════════════

Casa velha,              Mesma casa,
bagunçada,               mas:
difícil manutenção       ├─ Organizada
                         ├─ Limpa
"Se funciona,            ├─ Fácil manutenção
não mexe!"               └─ Mesma função!

                         Funciona MELHOR!
```

**Refatoração** = Limpeza profunda do código mantendo tudo funcionando!

---

## 💡 Code Smells (Sinais de Código Ruim)

```javascript
//═══════════════════════════════════════════════════════════
// CODE SMELLS - SINAIS DE ALERTA
//═══════════════════════════════════════════════════════════

// ══════════════════════════════════════════════════════
// 1. DUPLICAÇÃO
// ══════════════════════════════════════════════════════

❌ SMELL:
// NPC 1
mes "Bem-vindo ao servidor!";
mes "Regras: Não usar bot";
mes "Não spammar";

// NPC 2
mes "Bem-vindo ao servidor!";
mes "Regras: Não usar bot";
mes "Não spammar";

// NPC 3... (10 vezes!)

// ══════════════════════════════════════════════════════
// 2. FUNÇÃO MUITO LONGA
// ══════════════════════════════════════════════════════

❌ SMELL:
function ProcessQuest {
	// 500 linhas de código
	// Faz TUDO: validação, processamento, UI, DB, etc
}

// ══════════════════════════════════════════════════════
// 3. MUITOS PARÂMETROS
// ══════════════════════════════════════════════════════

❌ SMELL:
function CreateItem {
	.@id = getarg(0);
	.@qtd = getarg(1);
	.@refine = getarg(2);
	.@card1 = getarg(3);
	.@card2 = getarg(4);
	.@card3 = getarg(5);
	.@card4 = getarg(6);
	.@bound = getarg(7);
	.@unique_id = getarg(8);
	// 10+ parâmetros!
}

// ══════════════════════════════════════════════════════
// 4. NOME RUIM
// ══════════════════════════════════════════════════════

❌ SMELL:
.@temp = 100;
.@x = doStuff();
.@asdf = process();

// ══════════════════════════════════════════════════════
// 5. COMENTÁRIO EXPLICANDO CÓDIGO COMPLEXO
// ══════════════════════════════════════════════════════

❌ SMELL:
// Calcular bonus baseado em level, job, stats...
.@bonus = ((BaseLevel * 10) + (JobLevel * 5) + 
          ((readparam(bStr) * 2) + (readparam(bInt) * 3)));

// Se precisa comentário para entender,
// o código está complexo demais!
```

---

## 📊 Exemplo 1: Refatorar Duplicação

```javascript
//═══════════════════════════════════════════════════════════
// ANTES: CÓDIGO DUPLICADO
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	NPC 1	4_M_BARBER	{
	mes "[NPC 1]";
	mes "Bem-vindo ao servidor!";
	mes " ";
	mes "^FFD700Regras:^000000";
	mes "1. Não usar bot";
	mes "2. Não spammar";
	mes "3. Respeitar outros players";
	next;
	
	mes "[NPC 1]";
	mes "Violar regras = ban!";
	close;
}

prontera,160,160,4	script	NPC 2	4_M_BARBER	{
	mes "[NPC 2]";
	mes "Bem-vindo ao servidor!";
	mes " ";
	mes "^FFD700Regras:^000000";
	mes "1. Não usar bot";
	mes "2. Não spammar";
	mes "3. Respeitar outros players";
	next;
	
	mes "[NPC 2]";
	mes "Violar regras = ban!";
	close;
}

// ... 10 NPCs com código IDÊNTICO!

//═══════════════════════════════════════════════════════════
// DEPOIS: REFATORADO (DRY)
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNÇÃO COMPARTILHADA
// ═══════════════════════════════════════════════════════════
function	script	ShowServerRules	{
	.@npc_name$ = getarg(0);
	
	mes "[" + .@npc_name$ + "]";
	mes "Bem-vindo ao servidor!";
	mes " ";
	mes "^FFD700Regras:^000000";
	mes "1. Não usar bot";
	mes "2. Não spammar";
	mes "3. Respeitar outros players";
	next;
	
	mes "[" + .@npc_name$ + "]";
	mes "Violar regras = ban!";
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// NPCs USAM A FUNÇÃO
// ═══════════════════════════════════════════════════════════
prontera,150,150,4	script	NPC 1	4_M_BARBER	{
	callfunc("ShowServerRules", "NPC 1");
	close;
}

prontera,160,160,4	script	NPC 2	4_M_BARBER	{
	callfunc("ShowServerRules", "NPC 2");
	close;
}

// Agora modificar regras = mudar em 1 lugar apenas!
```

**Benefícios:**
- ✅ Código em 1 lugar apenas
- ✅ Fácil modificar
- ✅ Menos bugs
- ✅ Manutenção simples

---

## 🎮 Exemplo 2: Refatorar Função Longa

```javascript
//═══════════════════════════════════════════════════════════
// ANTES: FUNÇÃO GIGANTE (500 linhas)
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Quest NPC	4_M_SAGE_C	{
	
	// VALIDAÇÃO (50 linhas)
	if (BaseLevel < 50) {
		mes "Level baixo!";
		close;
	}
	
	if (Zeny < 10000) {
		mes "Zeny insuficiente!";
		close;
	}
	
	if (countitem(501) < 10) {
		mes "Faltam itens!";
		close;
	}
	
	// ... 40 linhas de validação
	
	// PROCESSAMENTO (300 linhas)
	.@bonus = 0;
	.@bonus += BaseLevel * 10;
	.@bonus += JobLevel * 5;
	
	// ... 290 linhas de cálculos
	
	// UI (100 linhas)
	mes "[Quest NPC]";
	mes "Quest completa!";
	
	// ... 90 linhas de diálogo
	
	// RECOMPENSA (50 linhas)
	getitem 607, 1;
	Zeny += 50000;
	
	// ... 40 linhas de rewards
	
	close;
}

//═══════════════════════════════════════════════════════════
// DEPOIS: REFATORADO EM FUNÇÕES MENORES
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Quest NPC Refactored	4_M_SAGE_C	{
	
	// ══════════════════════════════════════════════════════
	// FUNÇÃO PRINCIPAL (ORQUESTRAÇÃO)
	// ══════════════════════════════════════════════════════
	
	// Validar
	if (!callsub(L_Validate)) {
		close;
	}
	
	// Processar
	.@bonus = callsub(L_CalculateBonus);
	
	// Mostrar UI
	callsub(L_ShowQuestComplete, .@bonus);
	
	// Dar recompensa
	callsub(L_GiveReward, .@bonus);
	
	close;

L_Validate:
	// ══════════════════════════════════════════════════════
	// VALIDAÇÃO (SEPARADA)
	// ══════════════════════════════════════════════════════
	
	if (BaseLevel < 50) {
		mes "[Quest NPC]";
		mes "^FF0000Nível insuficiente!^000000";
		mes " ";
		mes "Necessário: Level 50";
		mes "Seu level: " + BaseLevel;
		return 0;
	}
	
	if (Zeny < 10000) {
		mes "[Quest NPC]";
		mes "^FF0000Zeny insuficiente!^000000";
		mes " ";
		mes "Necessário: 10.000z";
		mes "Você tem: " + Zeny + "z";
		return 0;
	}
	
	if (countitem(501) < 10) {
		mes "[Quest NPC]";
		mes "^FF0000Itens insuficientes!^000000";
		mes " ";
		mes "Necessário: 10x Red Potion";
		mes "Você tem: " + countitem(501);
		return 0;
	}
	
	return 1;  // Validação OK

L_CalculateBonus:
	// ══════════════════════════════════════════════════════
	// CÁLCULO DE BONUS (SEPARADO)
	// ══════════════════════════════════════════════════════
	
	.@bonus = 0;
	
	// Level bonus
	.@bonus += BaseLevel * 10;
	.@bonus += JobLevel * 5;
	
	// Stats bonus
	.@bonus += readparam(bStr) * 2;
	.@bonus += readparam(bInt) * 2;
	
	// Item bonus
	.@bonus += countitem(501) * 100;
	
	return .@bonus;

L_ShowQuestComplete:
	// ══════════════════════════════════════════════════════
	// UI (SEPARADA)
	// ══════════════════════════════════════════════════════
	
	.@bonus = getarg(0);
	
	mes "[Quest NPC]";
	mes "^00FF00╔═══════════════════════════╗^000000";
	mes "^00FF00║  QUEST COMPLETA!          ║^000000";
	mes "^00FF00╚═══════════════════════════╝^000000";
	mes " ";
	mes "Bonus total: ^FFD700" + .@bonus + "^000000";
	next;
	
	return 1;

L_GiveReward:
	// ══════════════════════════════════════════════════════
	// RECOMPENSA (SEPARADA)
	// ══════════════════════════════════════════════════════
	
	.@bonus = getarg(0);
	
	// Base reward
	getitem 607, 1;  // Yggdrasil Berry
	Zeny += 50000;
	
	// Bonus reward
	.@extra_zeny = .@bonus * 100;
	Zeny += .@extra_zeny;
	
	mes "[Quest NPC]";
	mes "^00FF00Recompensas:^000000";
	mes "• 1x Yggdrasil Berry";
	mes "• " + (50000 + .@extra_zeny) + " Zeny";
	next;
	
	return 1;
}
```

**Benefícios:**
- ✅ Função principal legível (10 linhas)
- ✅ Cada função tem 1 responsabilidade
- ✅ Fácil testar cada parte
- ✅ Fácil modificar
- ✅ Reutilizável

---

## 🔢 Exemplo 3: Refatorar Parâmetros Excessivos

```javascript
//═══════════════════════════════════════════════════════════
// ANTES: MUITOS PARÂMETROS
//═══════════════════════════════════════════════════════════

function	script	CreateEnhancedItem	{
	.@item_id = getarg(0);
	.@quantity = getarg(1);
	.@refine = getarg(2);
	.@card1 = getarg(3);
	.@card2 = getarg(4);
	.@card3 = getarg(5);
	.@card4 = getarg(6);
	.@bound = getarg(7);
	.@unique_id = getarg(8);
	.@expire_time = getarg(9);
	
	// ... processar
	
	return 1;
}

// Uso: HORRÍVEL!
callfunc("CreateEnhancedItem", 1201, 1, 10, 4001, 4002, 0, 0, 1, 12345, 0);
// Qual parâmetro é qual???

//═══════════════════════════════════════════════════════════
// DEPOIS: USAR ARRAY OU VARIÁVEIS GLOBAIS
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// OPÇÃO 1: BUILDER PATTERN (preparar dados)
// ═══════════════════════════════════════════════════════════

function	script	PrepareItem	{
	// Limpar estado anterior
	deletearray @item_data[0], 128;
	
	@item_data[0] = getarg(0);  // item_id
	@item_data[1] = getarg(1);  // quantity
	// Valores padrão para o resto
	@item_data[2] = 0;  // refine
	@item_data[3] = 0;  // card1
	@item_data[4] = 0;  // card2
	@item_data[5] = 0;  // card3
	@item_data[6] = 0;  // card4
	@item_data[7] = 0;  // bound
	
	return 1;
}

function	script	SetItemRefine	{
	@item_data[2] = getarg(0);
	return 1;
}

function	script	SetItemCards	{
	@item_data[3] = getarg(0);
	@item_data[4] = getarg(1);
	@item_data[5] = getarg(2);
	@item_data[6] = getarg(3);
	return 1;
}

function	script	CreateItemFromData	{
	.@item_id = @item_data[0];
	.@quantity = @item_data[1];
	.@refine = @item_data[2];
	.@card1 = @item_data[3];
	.@card2 = @item_data[4];
	.@card3 = @item_data[5];
	.@card4 = @item_data[6];
	.@bound = @item_data[7];
	
	// Criar item
	getitem2 .@item_id, .@quantity, 1, .@refine, 0,
	         .@card1, .@card2, .@card3, .@card4;
	
	if (.@bound) {
		// Aplicar bound
	}
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// USO: MUITO MAIS LEGÍVEL!
// ═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Item Builder Demo	4_M_SAGE_A	{
	
	mes "[Item Builder]";
	mes "Criar item customizado!";
	next;
	
	// Preparar item base
	callfunc("PrepareItem", 1201, 1);  // Knife x1
	
	// Adicionar refino
	callfunc("SetItemRefine", 10);  // +10
	
	// Adicionar cards
	callfunc("SetItemCards", 4001, 4002, 0, 0);  // 2 cards
	
	// Criar!
	if (callfunc("CreateItemFromData")) {
		mes "[Item Builder]";
		mes "^00FF00Item criado com sucesso!^000000";
	}
	
	close;
}
```

**Benefícios:**
- ✅ Legível
- ✅ Fácil adicionar opções
- ✅ Valores padrão automáticos
- ✅ Menos erros

---

## 📚 Técnicas de Refatoração

```javascript
//═══════════════════════════════════════════════════════════
// TÉCNICAS DE REFATORAÇÃO
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Refactoring Guide	4_M_SAGE_B	{
	
	mes "[Refactoring Guide]";
	mes "^FFD700╔════════════════════════════╗^000000";
	mes "^FFD700║  TÉCNICAS DE REFATORAÇÃO   ║^000000";
	mes "^FFD700╚════════════════════════════╝^000000";
	next;
	
L_Menu:
	mes "[Refactoring Guide]";
	mes "Escolha uma técnica:";
	next;
	
	switch(select("Extract Function:Rename Variable:Inline Temp:Replace Magic Number:Consolidate Conditional:Sair")) {
		case 1: callsub(L_ExtractFunction); break;
		case 2: callsub(L_Rename); break;
		case 3: callsub(L_InlineTemp); break;
		case 4: callsub(L_ReplaceMagic); break;
		case 5: callsub(L_Consolidate); break;
		case 6: close;
	}
	
	goto L_Menu;

L_ExtractFunction:
	mes "[Refactoring Guide]";
	mes "^FFD700EXTRACT FUNCTION^000000";
	mes " ";
	mes "Quando: Código duplicado ou longo";
	mes " ";
	mes "^FF0000ANTES:^000000";
	mes "// Calcular dano";
	mes ".@dmg = (ATK * 2) - (DEF / 2);";
	mes "if (.@dmg < 1) .@dmg = 1;";
	mes " ";
	mes "// ... repetir 10 vezes";
	next;
	
	mes "[Refactoring Guide]";
	mes "^00FF00DEPOIS:^000000";
	mes " ";
	mes "function CalculateDamage {";
	mes "  .@atk = getarg(0);";
	mes "  .@def = getarg(1);";
	mes "  .@dmg = (.@atk * 2) - (.@def / 2);";
	mes "  return (.@dmg < 1) ? 1 : .@dmg;";
	mes "}";
	mes " ";
	mes "// Usar:";
	mes ".@dmg = callfunc(\"CalculateDamage\", ATK, DEF);";
	
	next;
	return;

L_Rename:
	mes "[Refactoring Guide]";
	mes "^FFD700RENAME VARIABLE^000000";
	mes " ";
	mes "Quando: Nome não é descritivo";
	mes " ";
	mes "^FF0000ANTES:^000000";
	mes ".@x = 100;";
	mes ".@temp = .@x * 2;";
	mes ".@asdf = .@temp + 50;";
	next;
	
	mes "[Refactoring Guide]";
	mes "^00FF00DEPOIS:^000000";
	mes " ";
	mes ".@base_damage = 100;";
	mes ".@doubled_damage = .@base_damage * 2;";
	mes ".@final_damage = .@doubled_damage + 50;";
	mes " ";
	mes "Agora é ÓBVIO o que cada variável faz!";
	
	next;
	return;

L_InlineTemp:
	mes "[Refactoring Guide]";
	mes "^FFD700INLINE TEMP^000000";
	mes " ";
	mes "Quando: Variável usada 1x apenas";
	mes " ";
	mes "^FF0000ANTES:^000000";
	mes ".@base = BaseLevel * 10;";
	mes ".@bonus = .@base;";
	mes "// .@base nunca mais usado";
	next;
	
	mes "[Refactoring Guide]";
	mes "^00FF00DEPOIS:^000000";
	mes " ";
	mes ".@bonus = BaseLevel * 10;";
	mes " ";
	mes "Menos variáveis = código mais limpo!";
	
	next;
	return;

L_ReplaceMagic:
	mes "[Refactoring Guide]";
	mes "^FFD700REPLACE MAGIC NUMBER^000000";
	mes " ";
	mes "Quando: Número sem contexto";
	mes " ";
	mes "^FF0000ANTES:^000000";
	mes "if (Zeny < 5000) {";
	mes "  mes \"Insuficiente!\";";
	mes "}";
	next;
	
	mes "[Refactoring Guide]";
	mes "^00FF00DEPOIS:^000000";
	mes " ";
	mes ".@TELEPORT_COST = 5000;";
	mes "if (Zeny < .@TELEPORT_COST) {";
	mes "  mes \"Insuficiente!\";";
	mes "}";
	mes " ";
	mes "Agora sabemos que 5000 é o custo de teleporte!";
	
	next;
	return;

L_Consolidate:
	mes "[Refactoring Guide]";
	mes "^FFD700CONSOLIDATE CONDITIONAL^000000";
	mes " ";
	mes "Quando: Múltiplas condições com mesma ação";
	mes " ";
	mes "^FF0000ANTES:^000000";
	mes "if (BaseLevel < 50) return 0;";
	mes "if (Zeny < 1000) return 0;";
	mes "if (countitem(501) < 10) return 0;";
	next;
	
	mes "[Refactoring Guide]";
	mes "^00FF00DEPOIS:^000000";
	mes " ";
	mes "if (BaseLevel < 50 ||";
	mes "    Zeny < 1000 ||";
	mes "    countitem(501) < 10) {";
	mes "  return 0;";
	mes "}";
	mes " ";
	mes "Mais compacto e fácil de ler!";
	
	next;
	return;
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **O que é refatoração** - Melhorar sem mudar comportamento  
✅ **Code smells** - Sinais de código ruim  
✅ **Extract Function** - Separar código em funções  
✅ **Rename** - Nomes descritivos  
✅ **Remove Duplication** - DRY  
✅ **Simplify Parameters** - Builder pattern  
✅ **Replace Magic Numbers** - Constantes nomeadas  
✅ **Consolidate Conditional** - Juntar condições  

### Checklist de Mestria

- [ ] Identifico code smells?
- [ ] Refatoro antes que fique pior?
- [ ] Testo após cada refatoração?
- [ ] Commits pequenos e frequentes?
- [ ] Código fica mais legível após refatoração?
- [ ] Mantenho funcionalidade intacta?
- [ ] Aplico técnicas apropriadas?

### Processo de Refatoração Seguro

```
1. IDENTIFICAR code smell
   └─ Duplicação? Função longa? Nome ruim?

2. ESCREVER TESTES (se possível)
   └─ Garantir comportamento atual

3. REFATORAR EM PEQUENOS PASSOS
   └─ Mudar pouco de cada vez
   └─ Testar após cada mudança

4. VERIFICAR que funciona igual
   └─ Executar testes
   └─ Testar manualmente

5. COMMIT
   └─ Salvar progresso

6. REPETIR até código estar limpo
```

### Quando Refatorar?

```
✓ Sim: Ao adicionar nova feature (limpar antes)
✓ Sim: Ao corrigir bug (melhorar ao redor)
✓ Sim: Code review detectou smell
✓ Sim: Código difícil de entender

✗ Não: Sem testes (alto risco)
✗ Não: Deadline apertado (fazer depois)
✗ Não: Código funciona e ninguém mais mexe
✗ Não: Refatoração completa de uma vez (fazer incremental)
```

---

**[→ Próxima Aula: Projeto Final](aula-20-projeto-final.md)**

[← Aula Anterior](aula-18-patterns.md) | [Voltar ao Módulo](README.md)

