# Aula 14: Escopo de Variáveis - Gestão Avançada

## 🎯 Objetivo da Aula

Dominar completamente o sistema de escopo de variáveis do rAthena, entender quando usar cada tipo (`.@local`, `@temp`, `.npc`, `$global`, `#permanent`, `##account`, `'instance`), evitar conflitos, gerenciar memória e construir sistemas eficientes e organizados.

**Duração estimada:** 2h30  
**Nível:** Avançado  
**Pré-requisito:** Aulas 01-13

---

## 📖 O Que É Escopo?

**Escopo** determina **onde** e **por quanto tempo** uma variável existe!

### Analogia do Mundo Real

```
TIPOS DE MEMÓRIA:

.@local (Post-it):        @temp (Caderno):
══════════════           ═════════════════
Anotação rápida          Anotação da sessão
Joga fora após usar      Guarda até sair

.npc (Arquivo NPC):      $global (Quadro mural):
═══════════════════      ═══════════════════════
Arquivo do funcionário   Quadro de avisos público
Só ele acessa            Todos veem

#permanent (HD):         'instance (Sala privada):
════════════════         ════════════════════════
Salvo no HD do player    Apenas para quem está na sala
Nunca perde              Apaga quando sala fecha
```

---

## 💡 Tabela Completa de Escopos

```
╔════════════╦════════════╦═══════════════╦════════════╦═══════════╗
║ PREFIXO    ║ NOME       ║ DURAÇÃO       ║ ACESSO     ║ MEMÓRIA   ║
╠════════════╬════════════╬═══════════════╬════════════╬═══════════╣
║ .@         ║ Local      ║ Fim do bloco  ║ Só função  ║ Mínima    ║
║ @          ║ Temporária ║ Deslogar      ║ Player     ║ Baixa     ║
║ .          ║ NPC        ║ Restart srv   ║ Só NPC     ║ Média     ║
║ $          ║ Global     ║ Restart srv   ║ Todos      ║ Alta      ║
║ #          ║ Permanente ║ Sempre        ║ Char       ║ DB        ║
║ ##         ║ Acc Perm   ║ Sempre        ║ Conta      ║ DB        ║
║ '          ║ Instância  ║ Fim instância ║ Instância  ║ Média     ║
╚════════════╩════════════╩═══════════════╩════════════╩═══════════╝
```

---

## 📊 Exemplo 1: Demonstração de Todos os Escopos

```javascript
//═══════════════════════════════════════════════════════════
// NPC: DEMONSTRAÇÃO DE ESCOPOS
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Escopo Demo	4_M_SAGE_C	{
	
	mes "[Escopo Demo]";
	mes "Vou mostrar todos os tipos de variáveis!";
	next;
	
	// ══════════════════════════════════════════════════════
	// 1. VARIÁVEL LOCAL (.@)
	// ══════════════════════════════════════════════════════
	
	.@local = 100;
	
	mes "[Escopo Demo]";
	mes "^00FF00.@local^000000 (Local)";
	mes "Valor: " + .@local;
	mes " ";
	mes "Existe APENAS neste bloco!";
	mes "Desaparece ao fim da execução.";
	next;
	
	callsub(L_TestarLocal);
	
	// ══════════════════════════════════════════════════════
	// 2. VARIÁVEL TEMPORÁRIA (@)
	// ══════════════════════════════════════════════════════
	
	@temp = 200;
	
	mes "[Escopo Demo]";
	mes "^FFD700@temp^000000 (Temporária)";
	mes "Valor: " + @temp;
	mes " ";
	mes "Existe até você DESLOGAR!";
	mes "Acessível em qualquer NPC.";
	next;
	
	// ══════════════════════════════════════════════════════
	// 3. VARIÁVEL NPC (.)
	// ══════════════════════════════════════════════════════
	
	.npc++;
	
	mes "[Escopo Demo]";
	mes "^0000FF.npc^000000 (NPC)";
	mes "Valor: " + .npc;
	mes " ";
	mes "Pertence a ESTE NPC!";
	mes "Persiste até restart do servidor.";
	mes "Outros players veem o mesmo valor!";
	next;
	
	// ══════════════════════════════════════════════════════
	// 4. VARIÁVEL GLOBAL ($)
	// ══════════════════════════════════════════════════════
	
	$global++;
	
	mes "[Escopo Demo]";
	mes "^FF0000$global^000000 (Global)";
	mes "Valor: " + $global;
	mes " ";
	mes "Compartilhada por TODO O SERVIDOR!";
	mes "Qualquer NPC pode acessar/modificar.";
	next;
	
	// ══════════════════════════════════════════════════════
	// 5. VARIÁVEL PERMANENTE (#)
	// ══════════════════════════════════════════════════════
	
	#permanent++;
	
	mes "[Escopo Demo]";
	mes "^FF00FF#permanent^000000 (Permanente)";
	mes "Valor: " + #permanent;
	mes " ";
	mes "Salva no BANCO DE DADOS!";
	mes "Nunca perde (até deletar char).";
	next;
	
	// ══════════════════════════════════════════════════════
	// 6. VARIÁVEL DE CONTA (##)
	// ══════════════════════════════════════════════════════
	
	##account++;
	
	mes "[Escopo Demo]";
	mes "^00FFFF##account^000000 (Conta)";
	mes "Valor: " + ##account;
	mes " ";
	mes "Compartilhada entre TODOS os chars!";
	mes "Da mesma conta.";
	next;
	
	// ══════════════════════════════════════════════════════
	// RESUMO
	// ══════════════════════════════════════════════════════
	
	mes "[Escopo Demo]";
	mes "^FFD700═══ RESUMO ═══^000000";
	mes " ";
	mes "^00FF00.@local^000000: " + .@local + " (100)";
	mes "^FFD700@temp^000000: " + @temp + " (200)";
	mes "^0000FF.npc^000000: " + .npc;
	mes "^FF0000$global^000000: " + $global;
	mes "^FF00FF#permanent^000000: " + #permanent;
	mes "^00FFFF##account^000000: " + ##account;
	
	close;

// ═══════════════════════════════════════════════════════════
// SUBROTINA: TESTAR LOCAL
// ═══════════════════════════════════════════════════════════

L_TestarLocal:
	.@local_sub = 999;
	
	mes "[Subrotina]";
	mes "Dentro da subrotina:";
	mes ".@local (main): ^FF0000VAZIO^000000";  // Não existe aqui!
	mes ".@local_sub: " + .@local_sub;
	next;
	
	// .@local do main NÃO existe aqui!
	// .@local_sub morre ao return
	
	return;
}
```

**Visualização de Vida das Variáveis:**

```
TIMELINE:

NPC inicia:
├─ .@local = 100     [NASCE]
├─ @temp = 200       [NASCE]
├─ .npc++            [JÁ EXISTE]
├─ $global++         [JÁ EXISTE]
├─ #permanent++      [JÁ EXISTE]
└─ ##account++       [JÁ EXISTE]

callsub(L_TestarLocal):
├─ .@local = ?       [MORREU! Novo escopo]
└─ .@local_sub = 999 [NASCE]

return:
└─ .@local_sub       [MORRE]

close:
└─ .@local           [MORRE]

Player desloga:
└─ @temp             [MORRE]

Servidor reinicia:
├─ .npc              [MORRE]
└─ $global           [MORRE]

Sempre persistem:
├─ #permanent        [NUNCA MORRE]
└─ ##account         [NUNCA MORRE]
```

---

## 🎮 Exemplo 2: Quando Usar Cada Tipo

```javascript
//═══════════════════════════════════════════════════════════
// GUIA PRÁTICO: QUANDO USAR CADA ESCOPO
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Loja Exemplo	4_M_01	{
	
	// ══════════════════════════════════════════════════════
	// .@local - CÁLCULOS TEMPORÁRIOS
	// ══════════════════════════════════════════════════════
	
	mes "[Loja]";
	mes "Red Potion: 50z";
	mes "Quantidade?";
	input .@quantidade, 1, 100;
	
	.@total = .@quantidade * 50;  // ← Cálculo temporário
	
	if (Zeny < .@total) {
		mes "[Loja]";
		mes "^FF0000Zeny insuficiente!^000000";
		close;
	}
	
	// ══════════════════════════════════════════════════════
	// @temp - DADOS DA SESSÃO
	// ══════════════════════════════════════════════════════
	
	@ultima_compra = gettimetick(2);  // ← Timestamp da compra
	@vezes_comprou++;                  // ← Contador de sessão
	
	// ══════════════════════════════════════════════════════
	// .npc - ESTADO DO NPC
	// ══════════════════════════════════════════════════════
	
	.vendas_total++;                   // ← Total de vendas do NPC
	.lucro_total += .@total;           // ← Lucro acumulado
	
	// ══════════════════════════════════════════════════════
	// $ global - EVENTOS DO SERVIDOR
	// ══════════════════════════════════════════════════════
	
	if ($evento_desconto) {            // ← Evento global ativo?
		.@total = .@total * 80 / 100;  // 20% desconto
		mes "[Loja]";
		mes "^00FF00Desconto de evento: 20%!^000000";
	}
	
	// ══════════════════════════════════════════════════════
	// #permanent - PROGRESSO DO PLAYER
	// ══════════════════════════════════════════════════════
	
	#total_compras++;                  // ← Total de compras (sempre)
	#total_gasto += .@total;           // ← Total gasto (permanente)
	
	// Sistema de fidelidade
	if (#total_compras >= 100) {
		mes "[Loja]";
		mes "^FFD700Você é cliente VIP!^000000";
		mes "Ganhou 10% de desconto!";
		.@total = .@total * 90 / 100;
	}
	
	// ══════════════════════════════════════════════════════
	// ##account - DADOS DA CONTA
	// ══════════════════════════════════════════════════════
	
	##compras_conta++;                 // ← Todas chars da conta
	
	// ══════════════════════════════════════════════════════
	// EXECUTAR COMPRA
	// ══════════════════════════════════════════════════════
	
	Zeny -= .@total;
	getitem 501, .@quantidade;
	
	emotion e_cash;
	
	mes "[Loja]";
	mes "^00FF00Compra realizada!^000000";
	mes " ";
	mes "Itens: " + .@quantidade + "x Red Potion";
	mes "Total: " + .@total + "z";
	mes " ";
	mes "^FFD700Estatísticas:^000000";
	mes "Compras (sessão): " + @vezes_comprou;
	mes "Compras (char): " + #total_compras;
	mes "Compras (conta): " + ##compras_conta;
	
	close;
	
// ═══════════════════════════════════════════════════════════
// OnInit - INICIALIZAÇÃO DO NPC
// ═══════════════════════════════════════════════════════════

OnInit:
	// Variáveis .npc são inicializadas aqui
	.vendas_total = 0;
	.lucro_total = 0;
	end;
}
```

**Decisão de Escopo:**

```
PERGUNTA: "Preciso lembrar disso..."

...apenas neste cálculo?
└─→ .@local

...até o player deslogar?
└─→ @temp

...entre diferentes players usando este NPC?
└─→ .npc

...em TODO o servidor?
└─→ $global

...permanentemente para este char?
└─→ #permanent

...permanentemente para toda a conta?
└─→ ##account

...apenas nesta instância/dungeon?
└─→ 'instance
```

---

## 🔢 Exemplo 3: Conflitos e Soluções

```javascript
//═══════════════════════════════════════════════════════════
// DEMONSTRAÇÃO DE CONFLITOS
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Conflito Demo	4_M_SAGE_A	{
	
	// ══════════════════════════════════════════════════════
	// PROBLEMA: VARIÁVEL @temp COMPARTILHADA
	// ══════════════════════════════════════════════════════
	
	mes "[Conflito Demo]";
	mes "^FF0000PROBLEMA:^000000 @temp é compartilhado!";
	next;
	
	@valor = 100;
	
	mes "[Conflito Demo]";
	mes "Setei @valor = 100";
	next;
	
	callsub(L_Modificar);
	
	mes "[Conflito Demo]";
	mes "Depois da subrotina:";
	mes "@valor = " + @valor;  // ← MUDOU para 999!
	mes " ";
	mes "^FF0000Foi modificado pela subrotina!^000000";
	next;
	
	// ══════════════════════════════════════════════════════
	// SOLUÇÃO: USE .@local
	// ══════════════════════════════════════════════════════
	
	mes "[Conflito Demo]";
	mes "^00FF00SOLUÇÃO:^000000 Use .@local!";
	next;
	
	.@valor = 100;
	
	mes "[Conflito Demo]";
	mes "Setei .@valor = 100";
	next;
	
	callsub(L_ModificarLocal);
	
	mes "[Conflito Demo]";
	mes "Depois da subrotina:";
	mes ".@valor = " + .@valor;  // ← CONTINUA 100!
	mes " ";
	mes "^00FF00Não foi afetado!^000000";
	
	close;

L_Modificar:
	@valor = 999;  // ← Modifica a variável do main!
	return;

L_ModificarLocal:
	.@valor = 999;  // ← Variável LOCAL da subrotina
	return;  // .@valor morre aqui
}

//═══════════════════════════════════════════════════════════
// OUTRO EXEMPLO: CONFLITO ENTRE NPCs
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	NPC A	4_M_01	{
	
	@compartilhado = 100;
	
	mes "[NPC A]";
	mes "Setei @compartilhado = 100";
	mes "Agora fale com NPC B!";
	
	close;
}

prontera,157,155,4	script	NPC B	4_M_02	{
	
	mes "[NPC B]";
	mes "@compartilhado = " + @compartilhado;
	mes " ";
	
	if (@compartilhado == 100) {
		mes "^00FF00Recebi o valor do NPC A!^000000";
		mes " ";
		mes "Isso pode ser útil ou PERIGOSO!";
	} else {
		mes "Variável vazia ou de outro NPC.";
	}
	
	close;
}
```

**Regra de Ouro:**

```
✅ USE .@local para:
   └─ Cálculos temporários
   └─ Loops
   └─ Variáveis auxiliares

✅ USE @temp para:
   └─ Passar dados entre NPCs
   └─ Armazenar escolhas do player
   └─ Dados da sessão

❌ EVITE @temp se:
   └─ Não precisa persistir
   └─ Pode causar conflito
   └─ É só um cálculo
```

---

## 🎯 Exemplo 4: Sistema de Quest com Múltiplos Escopos

```javascript
//═══════════════════════════════════════════════════════════
// QUEST: CAÇADOR DE RECOMPENSAS
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Quest Master	4_M_SAGE_B	{
	
	// ══════════════════════════════════════════════════════
	// #permanent - ESTADO DA QUEST
	// ══════════════════════════════════════════════════════
	
	switch(#quest_estado) {
		case 0: goto L_Inicio;
		case 1: goto L_Progresso;
		case 2: goto L_Completa;
	}

L_Inicio:
	mes "[Quest Master]";
	mes "Mate ^FF000050 Porings^000000!";
	next;
	
	if (select("Aceitar:Recusar") == 2) close;
	
	#quest_estado = 1;
	#quest_mortes = 0;  // ← Contador permanente
	
	mes "[Quest Master]";
	mes "Boa sorte!";
	close;

L_Progresso:
	// .@local - Cálculo temporário
	.@falta = 50 - #quest_mortes;
	.@percent = (#quest_mortes * 100) / 50;
	
	mes "[Quest Master]";
	mes "Progresso: ^00FF00" + #quest_mortes + "/50^000000";
	mes "Faltam: " + .@falta;
	mes "Progresso: " + .@percent + "%";
	next;
	
	if (#quest_mortes >= 50) {
		#quest_estado = 2;
		
		// .npc - Estatística do NPC
		.quests_completas++;
		
		// $ global - Ranking global
		$total_quests_completas++;
		
		mes "[Quest Master]";
		mes "^00FF00Quest Completa!^000000";
		mes "Pegue sua recompensa!";
		next;
		
		goto L_Completa;
	}
	
	mes "[Quest Master]";
	mes "Continue caçando!";
	close;

L_Completa:
	// ## account - Recompensa única por conta
	if (##quest_recompensa_pega == 0) {
		getitem 501, 50;
		Zeny += 50000;
		##quest_recompensa_pega = 1;
		
		mes "[Quest Master]";
		mes "^00FF00Recompensa:^000000";
		mes "- 50 Red Potions";
		mes "- 50,000 Zeny";
	} else {
		mes "[Quest Master]";
		mes "Você já pegou a recompensa!";
		mes "(limite: 1 por conta)";
	}
	
	close;

// ═══════════════════════════════════════════════════════════
// OnNPCKillEvent - CONTADOR DE MORTES
// ═══════════════════════════════════════════════════════════

OnNPCKillEvent:
	// Verifica se é Poring (ID 1002)
	if (killedrid == 1002 && #quest_estado == 1) {
		#quest_mortes++;
		
		// @temp - Feedback visual
		@ultima_morte = gettimetick(2);
		
		dispbottom "Poring morto! [" + #quest_mortes + "/50]";
		
		if (#quest_mortes >= 50) {
			announce strcharinfo(0) + " completou a quest Caçador de Recompensas!", bc_all;
		}
	}
	end;
}
```

**Uso de Escopos:**

```
#quest_estado      → Permanente (progresso)
#quest_mortes      → Permanente (contador)
##quest_recompensa → Conta (limite por conta)
.@falta            → Local (cálculo temporário)
.@percent          → Local (cálculo temporário)
@ultima_morte      → Temp (feedback visual)
.quests_completas  → NPC (estatística do NPC)
$total_quests      → Global (ranking servidor)
```

---

## 📚 Boas Práticas

### Performance

```
VELOCIDADE (mais rápido → mais lento):
1. .@local     (MUITO RÁPIDO)
2. @temp       (RÁPIDO)
3. .npc        (MÉDIO)
4. $global     (MÉDIO)
5. #permanent  (LENTO - acessa DB)
6. ##account   (LENTO - acessa DB)

REGRA: Use o escopo MAIS RESTRITO possível!
```

### Memória

```
CONSUMO DE MEMÓRIA (menor → maior):
1. .@local     (mínimo - morre rápido)
2. @temp       (baixo - até logout)
3. .npc        (médio - por NPC)
4. $global     (alto - servidor todo)
5. #permanent  (DB - permanente)
6. ##account   (DB - permanente)

REGRA: Não use #permanent para dados temporários!
```

### Nomenclatura

```
✅ BOM:
.@total_preco
@quest_progresso
.vendas_hoje
$evento_ativo
#nivel_vip
##pontos_cash

❌ RUIM:
.@a
@x
.var
$g
#p
##temp
```

---

## 📚 Resumo

Você aprendeu:

✅ **7 tipos de escopo** - .@, @, ., $, #, ##, '  
✅ **Duração** - Quando cada variável morre  
✅ **Acesso** - Quem pode ver cada variável  
✅ **Performance** - Velocidade e memória  
✅ **Conflitos** - Como evitar bugs  
✅ **Quando usar** - Decisão correta  
✅ **Boas práticas** - Código limpo  
✅ **Exemplos reais** - Quest completa  

### Checklist de Maestria

- [ ] Conheço os 7 escopos?
- [ ] Sei quando usar cada um?
- [ ] Evito @temp desnecessariamente?
- [ ] Uso .@local para cálculos?
- [ ] Uso #permanent apenas para dados importantes?
- [ ] Nomeio variáveis descritivamente?
- [ ] Entendo impacto em performance?

### Tabela de Decisão Rápida

```
SITUAÇÃO                               ESCOPO
══════════════════════════════════     ══════
Cálculo temporário                  → .@local
Loop                                → .@local
Passar dado entre NPCs (sessão)     → @temp
Progresso de quest (permanente)     → #permanent
Evento do servidor                  → $global
Estatística do NPC                  → .npc
Limite por conta                    → ##account
Dungeon/Instância                   → 'instance
```

---

**[→ Próxima Aula: Recursão](aula-15-recursao.md)**

[← Aula Anterior](aula-13-callfunc.md) | [Voltar ao Módulo](README.md)

