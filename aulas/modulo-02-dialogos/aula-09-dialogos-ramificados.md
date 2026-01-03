# Aula 09: Diálogos Ramificados e Estados de Quest

## 🎯 Objetivo da Aula

Dominar a criação de diálogos ramificados complexos que mudam dinamicamente baseados em estados de quest, progresso do jogador e decisões anteriores, criando narrativas não-lineares e imersivas.

**Duração estimada:** 2h 30min  
**Nível:** Intermediário/Avançado  
**Pré-requisito:** Aulas 01-08

---

## 📖 Por Que Diálogos Ramificados Importam?

Diálogos lineares são como um **trilho de trem** - sempre o mesmo caminho. Diálogos ramificados são como uma **árvore de decisões** - cada escolha leva a um caminho diferente!

### Analogia do Mundo Real

```
LIVRO TRADICIONAL:           LIVRO DE ESCOLHAS:
├─ Página 1 → Página 2      ├─ Página 1
├─ Página 2 → Página 3      ├─ "Virar à esquerda?" → Pág 10
├─ Página 3 → Página 4      │  "Virar à direita?" → Pág 25
└─ Sempre o mesmo           ├─ "Voltar?" → Pág 5
                            └─ MÚLTIPLOS CAMINHOS E FINAIS

FILME LINEAR:                JOGO COM ESCOLHAS:
Todo mundo vê o mesmo       Cada pessoa tem experiência única
Uma história                Múltiplas histórias
Sem consequências           Escolhas têm peso
Previsível                  Surpreendente
```

**Diálogos ramificados** = Narrativas que o jogador **CO-CRIA** com suas escolhas!

---

## 💡 Conceito de Estados de Quest

### O Que São Estados?

**Estados** são variáveis que rastreiam onde o jogador está em uma história/quest. É como **checkpoints** em uma narrativa.

```javascript
// Estados de uma quest típica
#quest_sword = 0;  // Estado 0: Não iniciada
#quest_sword = 1;  // Estado 1: Quest aceita
#quest_sword = 2;  // Estado 2: Coletando materiais
#quest_sword = 3;  // Estado 3: Materiais completos
#quest_sword = 4;  // Estado 4: Espada sendo forjada
#quest_sword = 5;  // Estado 5: Quest completa
```

### Visualização de Fluxo de Estados

```
FLUXO LINEAR (ruim):
Início → Meio → Fim

FLUXO COM ESTADOS (bom):
     ┌──────┐
     │Estado│
     │  0   │ ← Não iniciada
     └──┬───┘
        ↓
   ┌────┴────┐
   │  Aceitar?│
   └────┬────┘
     Sim│  Não→ Fim
        ↓
     ┌──┴───┐
     │Estado│
     │  1   │ ← Aceita, buscando
     └──┬───┘
        ↓
   ┌────┴────┐
   │Tem itens?│
   └────┬────┘
     Sim│  Não→ Continua no Estado 1
        ↓
     ┌──┴───┐
     │Estado│
     │  2   │ ← Completa
     └──────┘
```

---

## 🌳 Tipos de Estados

### 1. Estados Sequenciais (Linear)

**Uso:** Quests com progressão em ordem

```javascript
// Cada estado vem DEPOIS do anterior
#quest_tutorial = 0;  // Não iniciada
#quest_tutorial = 1;  // Fale com NPC A
#quest_tutorial = 2;  // Fale com NPC B
#quest_tutorial = 3;  // Fale com NPC C
#quest_tutorial = 4;  // Completa
```

### 2. Estados Binários (Sim/Não)

**Uso:** Flags simples

```javascript
#tutorial_done = 0;      // Não fez
#tutorial_done = 1;      // Fez

#castle_visited = 0;     // Nunca visitou
#castle_visited = 1;     // Já visitou
```

### 3. Estados com Ramificações

**Uso:** Múltiplos caminhos possíveis

```javascript
// Escolha de facção
#faction = 0;  // Não escolheu
#faction = 1;  // Escolheu LUZ
#faction = 2;  // Escolheu TREVAS
#faction = 3;  // Escolheu NEUTRO

// Cada valor leva a diálogos diferentes!
```

### 4. Estados Compostos

**Uso:** Múltiplas variáveis trabalham juntas

```javascript
#quest_main = 2;           // Estado principal
#quest_main_subquest1 = 1; // Sub-quest 1
#quest_main_subquest2 = 0; // Sub-quest 2
#quest_main_bonus = 1;     // Quest bônus
```

---

## 🔀 Estrutura Básica de Diálogo Ramificado

### Padrão com switch/case

```javascript
prontera,150,150,4	script	Quest_NPC	4_M_SAGE_C	{
	
	// ══════ VERIFICAR ESTADO ATUAL ══════
	switch (#quest_state) {
		case 0:  // Não iniciada
			callsub(S_Intro);
			break;
		
		case 1:  // Em progresso
			callsub(S_Progress);
			break;
		
		case 2:  // Pronta para entregar
			callsub(S_Turnin);
			break;
		
		case 3:  // Completa
			callsub(S_PostQuest);
			break;
		
		default:  // Estado inválido
			mes "Erro no estado da quest!";
			close;
	}
	
	close;

// ══════════════════════════════════════════════════════════
// SUBROUTINES POR ESTADO
// ══════════════════════════════════════════════════════════

S_Intro:
	mes "[NPC]";
	mes "Preciso de ajuda!";
	next;
	
	if (select("Aceitar:Recusar") == 1) {
		#quest_state = 1;  // Muda para próximo estado
		mes "Obrigado!";
	}
	return;

S_Progress:
	mes "[NPC]";
	mes "Já completou a tarefa?";
	// ... verificações
	return;

S_Turnin:
	mes "[NPC]";
	mes "Ótimo! Aqui está sua recompensa!";
	#quest_state = 3;  // Quest completa
	return;

S_PostQuest:
	mes "[NPC]";
	mes "Obrigado pela ajuda!";
	return;
}
```

---

## 📊 Exemplo Completo: Quest "A Espada Lendária"

### Especificação da Quest

```
QUEST: A Espada Lendária
═══════════════════════════════════════

ESTADOS:
0 = Não iniciada
1 = Quest aceita, precisa coletar materiais
2 = Materiais coletados, esperando forjar
3 = Espada sendo forjada (timer de 5 minutos)
4 = Espada pronta, precisa entregar ao Rei
5 = Quest completa, pode repetir daily

NPCS ENVOLVIDOS:
- Ferreiro (quest giver)
- Rei (recompensa final)
- Minerador (opcional, dá dicas)

MATERIAIS NECESSÁRIOS:
- 10x Steel (999)
- 5x Oridecon (984)
- 1x Mystic Ore (757)

RECOMPENSA:
- 100,000 Zeny
- 50,000 Base EXP
- 10,000 Job EXP
- 1x Legendary Sword
```

### Código Completo

```javascript
//═══════════════════════════════════════════════════════════
// QUEST: A ESPADA LENDÁRIA
//═══════════════════════════════════════════════════════════
// Descrição: Quest complexa com múltiplos estados,
//            timer de crafting e NPCs interconectados
//
// Estados:
// 0 = Não iniciada
// 1 = Coletando materiais
// 2 = Materiais entregues
// 3 = Forjando (aguardando timer)
// 4 = Pronta para entregar ao Rei
// 5 = Completa
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Ferreiro Mestre	4_M_ORIENT01	{
	
	// ══════════════════════════════════════════════════════
	// DEBUG: Mostrar estado atual (remover em produção)
	// ══════════════════════════════════════════════════════
	debugmes "Player: " + strcharinfo(0) + " | Estado: " + #quest_sword;
	
	// ══════════════════════════════════════════════════════
	// ROTEAMENTO BASEADO EM ESTADO
	// ══════════════════════════════════════════════════════
	
	switch (#quest_sword) {
		case 0:  // ESTADO 0: NÃO INICIADA
			callsub(S_Introduction);
			break;
		
		case 1:  // ESTADO 1: COLETANDO MATERIAIS
			callsub(S_CollectingMaterials);
			break;
		
		case 2:  // ESTADO 2: MATERIAIS ENTREGUES
			callsub(S_MaterialsTurnin);
			break;
		
		case 3:  // ESTADO 3: FORJANDO (TIMER)
			callsub(S_Crafting);
			break;
		
		case 4:  // ESTADO 4: ENTREGAR AO REI
			callsub(S_DeliverToKing);
			break;
		
		case 5:  // ESTADO 5: PÓS-QUEST
			callsub(S_PostQuest);
			break;
		
		default:
			mes "[Sistema]";
			mes "^FF0000ERRO: Estado inválido!^000000";
			mes "Estado atual: " + #quest_sword;
			mes "Contacte um GM.";
			close;
	}
	
	close;

// ══════════════════════════════════════════════════════════
// ESTADO 0: INTRODUÇÃO E ACEITAR QUEST
// ══════════════════════════════════════════════════════════

S_Introduction:
	debugmes "ESTADO 0: Introdução";
	
	// Efeito dramático
	emotion e_sob;
	cutin "blacksmith", 2;
	
	mes "[Ferreiro Mestre]";
	mes "^FF0000*soluça*^000000";
	mes "Minha obra-prima...";
	mes "A ^FFD700Espada do Destino^000000...";
	next;
	
	mes "[Ferreiro Mestre]";
	mes "Anos de trabalho...";
	mes "Décadas de experiência...";
	mes "Tudo perdido!";
	
	emotion e_sob2;
	next;
	
	mes "[Ferreiro Mestre]";
	mes "*levanta a cabeça*";
	mes "Você... ^0000FF" + strcharinfo(0) + "^000000...";
	mes "Parece forte...";
	next;
	
	// Explicar a situação
	mes "[Ferreiro Mestre]";
	mes "Ladrões invadiram minha oficina";
	mes "ontem à noite e roubaram a espada!";
	mes "Sem ela, não posso completar a";
	mes "encomenda do ^FFD700Rei^000000!";
	next;
	
	mes "[Ferreiro Mestre]";
	mes "Mas... ainda há esperança!";
	mes "Se eu conseguir os materiais certos,";
	mes "posso forjar outra espada!";
	
	emotion e_bzz;
	specialeffect EF_ENHANCE;
	next;
	
	// Listar materiais
	mes "[Ferreiro Mestre]";
	mes "^00FF00Materiais Necessários:^000000";
	mes "════════════════";
	mes "^FF0000• 10x Steel^000000";
	mes "  (Minérios básicos)";
	mes " ";
	mes "^0000FF• 5x Oridecon^000000";
	mes "  (Pedra de refinamento)";
	mes " ";
	mes "^FFD700• 1x Mystic Ore^000000";
	mes "  (Minério místico raro)";
	next;
	
	mes "[Ferreiro Mestre]";
	mes "Você... poderia me ajudar?";
	mes "O destino do reino pode";
	mes "depender disso!";
	next;
	
	// Escolha aceitar/recusar
	switch(select("^00FF00Vou ajudar!^000000:^777777Desculpe, não posso...^000000:^0000FFOnde encontro esses materiais?^000000")) {
		case 1:  // ACEITA
			debugmes "Player aceitou quest";
			
			#quest_sword = 1;  // ← MUDA PARA ESTADO 1
			
			emotion e_thx;
			specialeffect2 EF_ENHANCE;
			soundeffect "_joblvup.wav", 0;
			
			mes "[Ferreiro Mestre]";
			mes "^00FF00Obrigado!^000000";
			mes "Que os deuses te abençoem!";
			next;
			
			mes "[Ferreiro Mestre]";
			mes "^FFD700QUEST ACEITA:^000000";
			mes "A Espada Lendária";
			mes " ";
			mes "Colete os materiais e volte!";
			next;
			
			mes "[Ferreiro Mestre]";
			mes "^0000FFDica:^000000 Fale com o";
			mes "^00FF00Minerador^000000 próximo à mina.";
			mes "Ele pode te dar dicas sobre";
			mes "onde encontrar os materiais!";
			break;
		
		case 2:  // RECUSA
			debugmes "Player recusou quest";
			
			emotion e_sob2;
			
			mes "[Ferreiro Mestre]";
			mes "*abaixa a cabeça*";
			mes "Entendo...";
			mes "É uma tarefa difícil mesmo...";
			next;
			
			mes "[Ferreiro Mestre]";
			mes "Se mudar de ideia...";
			mes "Estarei aqui...";
			mes "*volta ao trabalho tristemente*";
			break;
		
		case 3:  // INFO
			mes "[Ferreiro Mestre]";
			mes "^FF0000Steel^000000 pode ser comprado";
			mes "em lojas ou dropado por";
			mes "monstros de metal.";
			next;
			
			mes "[Ferreiro Mestre]";
			mes "^0000FFOridecon^000000 é mais raro,";
			mes "dropado por monstros fortes";
			mes "ou comprado de outros players.";
			next;
			
			mes "[Ferreiro Mestre]";
			mes "^FFD700Mystic Ore^000000 é o mais raro!";
			mes "Apenas certos bosses dropam.";
			mes "Ou você pode ter sorte em";
			mes "mineração avançada.";
			next;
			
			// Voltar ao menu
			goto S_Introduction;
	}
	
	cutin "", 255;
	return;

// ══════════════════════════════════════════════════════════
// ESTADO 1: COLETANDO MATERIAIS
// ══════════════════════════════════════════════════════════

S_CollectingMaterials:
	debugmes "ESTADO 1: Coletando materiais";
	
	mes "[Ferreiro Mestre]";
	mes "Ah, ^0000FF" + strcharinfo(0) + "^000000!";
	mes "Conseguiu os materiais?";
	next;
	
	// Mostrar checklist
	mes "[Ferreiro Mestre]";
	mes "^00FF00Lista de Materiais:^000000";
	mes "════════════════";
	
	.@has_steel = countitem(999);
	.@has_oridecon = countitem(984);
	.@has_mystic = countitem(757);
	
	// Steel
	if (.@has_steel >= 10) {
		mes "^00FF00✓^000000 Steel: " + .@has_steel + "/10";
	} else {
		mes "^FF0000✗^000000 Steel: " + .@has_steel + "/10";
	}
	
	// Oridecon
	if (.@has_oridecon >= 5) {
		mes "^00FF00✓^000000 Oridecon: " + .@has_oridecon + "/5";
	} else {
		mes "^FF0000✗^000000 Oridecon: " + .@has_oridecon + "/5";
	}
	
	// Mystic Ore
	if (.@has_mystic >= 1) {
		mes "^00FF00✓^000000 Mystic Ore: " + .@has_mystic + "/1";
	} else {
		mes "^FF0000✗^000000 Mystic Ore: " + .@has_mystic + "/1";
	}
	
	next;
	
	// Verificar se tem TODOS os itens
	if (.@has_steel < 10 || .@has_oridecon < 5 || .@has_mystic < 1) {
		// AINDA FALTAM MATERIAIS
		mes "[Ferreiro Mestre]";
		mes "Ainda faltam alguns materiais...";
		mes "Continue procurando!";
		next;
		
		mes "[Ferreiro Mestre]";
		mes "Precisa de dicas?";
		next;
		
		if (select("Sim, me ajude:Não, vou sozinho") == 1) {
			mes "[Ferreiro Mestre]";
			mes "Fale com o ^00FF00Minerador^000000";
			mes "próximo à entrada da mina.";
			mes "Ele conhece os melhores locais!";
		}
		
		return;
	}
	
	// ══════ TEM TODOS OS MATERIAIS! ══════
	debugmes "Player tem todos os materiais!";
	
	emotion e_omg;
	specialeffect2 EF_COIN;
	
	mes "[Ferreiro Mestre]";
	mes "^00FF00VOCÊ CONSEGUIU TUDO!^000000";
	mes "Incrível!";
	next;
	
	mes "[Ferreiro Mestre]";
	mes "Com esses materiais, posso";
	mes "forjar a espada mais poderosa";
	mes "que já criei!";
	
	emotion e_ho;
	next;
	
	mes "[Ferreiro Mestre]";
	mes "Deixe-me pegar os materiais...";
	next;
	
	// Confirmar entrega
	mes "[Ferreiro Mestre]";
	mes "^FFD700ATENÇÃO:^000000";
	mes "Vou pegar os materiais agora.";
	mes "Confirma a entrega?";
	mes " ";
	mes "^FF0000Esta ação não pode ser desfeita!^000000";
	next;
	
	if (select("^00FF00Sim, entregar materiais^000000:^FF0000Não, ainda não^000000") == 2) {
		mes "[Ferreiro Mestre]";
		mes "Ok, volte quando estiver pronto!";
		return;
	}
	
	// ══════ ENTREGAR MATERIAIS ══════
	debugmes "Removendo materiais do inventário";
	
	delitem 999, 10;  // Steel
	delitem 984, 5;   // Oridecon
	delitem 757, 1;   // Mystic Ore
	
	#quest_sword = 2;  // ← MUDA PARA ESTADO 2
	
	emotion e_no1;
	specialeffect EF_REPAIRWEAPON;
	soundeffect "_re01.wav", 0;
	
	mes "[Ferreiro Mestre]";
	mes "^00FF00Materiais recebidos!^000000";
	next;
	
	// Transição imediata para próximo estado
	goto S_MaterialsTurnin;

// ══════════════════════════════════════════════════════════
// ESTADO 2: MATERIAIS ENTREGUES (TRANSIÇÃO)
// ══════════════════════════════════════════════════════════

S_MaterialsTurnin:
	debugmes "ESTADO 2: Materiais entregues";
	
	mes "[Ferreiro Mestre]";
	mes "Perfeito! Vou começar agora!";
	mes "*pega martelo*";
	next;
	
	mes "[Ferreiro Mestre]";
	mes "Forjar uma espada desta qualidade";
	mes "leva tempo... cerca de ^FFD7005 minutos^000000.";
	next;
	
	mes "[Ferreiro Mestre]";
	mes "Volte daqui a pouco!";
	mes "Vou estar aqui martelando...";
	mes "♪ Clang! Clang! ♪";
	
	// Definir timer de 5 minutos
	@sword_craft_time = gettimetick(2) + 300;  // 300 segundos = 5 minutos
	
	#quest_sword = 3;  // ← MUDA PARA ESTADO 3
	
	debugmes "Timer definido para: " + @sword_craft_time;
	
	return;

// ══════════════════════════════════════════════════════════
// ESTADO 3: FORJANDO (AGUARDANDO TIMER)
// ══════════════════════════════════════════════════════════

S_Crafting:
	debugmes "ESTADO 3: Forjando";
	
	.@current_time = gettimetick(2);
	
	// Verificar se timer ainda está ativo
	if (@sword_craft_time > .@current_time) {
		// AINDA FORJANDO
		.@time_left = @sword_craft_time - .@current_time;
		.@minutes = .@time_left / 60;
		.@seconds = .@time_left % 60;
		
		mes "[Ferreiro Mestre]";
		mes "♪ *Clang! Clang! Clang!* ♪";
		mes "*martelando intensamente*";
		
		specialeffect EF_REPAIRWEAPON;
		next;
		
		mes "[Ferreiro Mestre]";
		mes "A espada ainda não está pronta...";
		mes " ";
		mes "Tempo restante:";
		mes "^FFD700" + .@minutes + " minutos e " + .@seconds + " segundos^000000";
		next;
		
		mes "[Ferreiro Mestre]";
		mes "Aproveite para descansar,";
		mes "comer algo, ou explorar a cidade!";
		mes "Volte logo!";
		
		return;
	}
	
	// ══════ ESPADA PRONTA! ══════
	debugmes "Timer completo! Espada pronta!";
	
	emotion e_no1;
	specialeffect EF_ENHANCE;
	specialeffect EF_BLESSING;
	soundeffect "_re01.wav", 0;
	
	mes "[Ferreiro Mestre]";
	mes "^00FF00ESTÁ PRONTA!^000000";
	mes "*levanta a espada*";
	next;
	
	// Mostrar cutin da espada
	cutin "sword", 3;  // Fullscreen
	
	mes "[Ferreiro Mestre]";
	mes "A ^FFD700Espada do Destino II^000000!";
	mes " ";
	mes "Mais forte que a original!";
	mes "Mais bela que qualquer outra!";
	mes "Digna de um Rei!";
	next;
	
	cutin "", 255;
	
	mes "[Ferreiro Mestre]";
	mes "*embrulha a espada cuidadosamente*";
	mes "Leve-a ao ^FFD700Rei^000000 no castelo!";
	next;
	
	mes "[Ferreiro Mestre]";
	mes "Diga a ele que o ^0000FFFe rreiro Mestre^000000";
	mes "cumpriu sua promessa!";
	next;
	
	mes "[Ferreiro Mestre]";
	mes "Depois de entregar, volte aqui";
	mes "para receber sua recompensa!";
	
	// Dar item simbólico da espada
	getitem 1185, 1;  // Exemplo: Blade (substitua pelo ID correto)
	
	#quest_sword = 4;  // ← MUDA PARA ESTADO 4
	
	debugmes "Player agora deve ir ao Rei";
	
	return;

// ══════════════════════════════════════════════════════════
// ESTADO 4: ENTREGAR AO REI
// ══════════════════════════════════════════════════════════

S_DeliverToKing:
	debugmes "ESTADO 4: Aguardando entrega ao Rei";
	
	mes "[Ferreiro Mestre]";
	mes "Leve a espada ao ^FFD700Rei^000000!";
	mes "Ele está no castelo ao norte!";
	next;
	
	mes "[Ferreiro Mestre]";
	mes "Depois de entregar, volte aqui";
	mes "para sua recompensa!";
	
	// Adicionar viewpoint para o castelo
	emotion e_no1;
	viewpoint 1, 156, 360, 1, 0xFFD700;
	
	mes "[Ferreiro Mestre]";
	mes "Marquei o castelo no seu mapa!";
	
	return;

// ══════════════════════════════════════════════════════════
// ESTADO 5: QUEST COMPLETA
// ══════════════════════════════════════════════════════════

S_PostQuest:
	debugmes "ESTADO 5: Quest completa";
	
	emotion e_ho;
	
	mes "[Ferreiro Mestre]";
	mes "^0000FF" + strcharinfo(0) + "^000000!";
	mes "Herói do reino!";
	next;
	
	mes "[Ferreiro Mestre]";
	mes "Graças a você, o Rei ficou";
	mes "muito satisfeito!";
	mes "Minha reputação foi salva!";
	next;
	
	mes "[Ferreiro Mestre]";
	mes "Se precisar de qualquer coisa,";
	mes "é só me procurar!";
	next;
	
	// Oferecer serviços especiais
	mes "[Ferreiro Mestre]";
	mes "Como agradecimento, posso";
	mes "oferecer serviços especiais:";
	next;
	
	switch(select("Reparar equipamento:Melhorar arma:Apenas conversar:Sair")) {
		case 1:
			mes "[Ferreiro Mestre]";
			mes "Serviço de reparo!";
			mes "(Funcionalidade futura)";
			break;
		
		case 2:
			mes "[Ferreiro Mestre]";
			mes "Melhoria de arma!";
			mes "(Funcionalidade futura)";
			break;
		
		case 3:
			mes "[Ferreiro Mestre]";
			mes "Sempre bom ter uma";
			mes "conversa amigável!";
			break;
		
		case 4:
			mes "[Ferreiro Mestre]";
			mes "Até mais, herói!";
			break;
	}
	
	return;
}

//═══════════════════════════════════════════════════════════
// NPC DO REI - PARA COMPLETAR A QUEST
//═══════════════════════════════════════════════════════════

prt_castle,100,100,4	script	Rei de Prontera	4_M_KING	{
	
	// Verificar se player está no estado correto
	if (#quest_sword == 4) {
		// ══════ ENTREGAR ESPADA ══════
		
		cutin "king", 2;
		emotion e_omg;
		
		mes "[Rei]";
		mes "Ah! A espada!";
		mes "Finalmente chegou!";
		next;
		
		mes "[Rei]";
		mes "*pega a espada delicadamente*";
		mes "Magnífica obra de arte!";
		mes "O Ferreiro Mestre realmente";
		mes "é um gênio!";
		next;
		
		// Examinar a espada
		cutin "sword", 3;
		
		mes "[Rei]";
		mes "*observa a lâmina*";
		mes "O equilíbrio perfeito...";
		mes "O brilho impecável...";
		mes "Digna de um rei!";
		next;
		
		cutin "king", 2;
		
		mes "[Rei]";
		mes "E você, ^0000FF" + strcharinfo(0) + "^000000,";
		mes "foi essencial para isto!";
		next;
		
		mes "[Rei]";
		mes "Sem sua ajuda, a espada";
		mes "nunca teria sido forjada!";
		mes "O reino te agradece!";
		next;
		
		// ══════ DAR RECOMPENSA ══════
		
		mes "[Rei]";
		mes "Como recompensa, concedo-lhe:";
		next;
		
		specialeffect2 EF_COIN;
		soundeffect "_kaching.wav", 0;
		
		Zeny += 100000;
		getexp 50000, 10000;
		
		// Remover espada temporária e dar recompensa
		delitem 1185, 1;
		getitem 1187, 1;  // Exemplo: Excalibur (ajuste ID)
		
		mes "[Rei]";
		mes "^00FF00═══ RECOMPENSAS ═══^000000";
		mes " ";
		mes "^FFD700• 100,000 Zeny^000000";
		mes "^00FF00• 50,000 Base EXP^000000";
		mes "^00FF00• 10,000 Job EXP^000000";
		mes "^FF0000• 1x Legendary Sword^000000";
		next;
		
		#quest_sword = 5;  // ← QUEST COMPLETA!
		
		mes "[Rei]";
		mes "Você honrou o reino!";
		mes "Será sempre bem-vindo aqui!";
		next;
		
		cutin "", 255;
		
		mes "[Rei]";
		mes "Agora volte ao Ferreiro";
		mes "e conte as boas novas!";
		
		close;
	}
	else if (#quest_sword == 5) {
		// Já completou
		cutin "king", 2;
		
		mes "[Rei]";
		mes "Ah, ^0000FF" + strcharinfo(0) + "^000000!";
		mes "Herói do reino!";
		mes "Sempre é bom vê-lo!";
		
		cutin "", 255;
		close;
	}
	else {
		// Estado errado ou não tem quest
		mes "[Rei]";
		mes "Saudações, aventureiro.";
		mes "Que a paz esteja convosco.";
		close;
	}
}

//═══════════════════════════════════════════════════════════
// NPC OPCIONAL: MINERADOR (DICAS)
//═══════════════════════════════════════════════════════════

mjolnir_01,100,100,4	script	Minerador	4_M_ORIENT01	{
	
	mes "[Minerador]";
	mes "Olá! Procura minérios?";
	next;
	
	if (#quest_sword == 1) {
		// Dar dicas específicas
		emotion e_bzz;
		
		mes "[Minerador]";
		mes "Ah! Você está ajudando";
		mes "o Ferreiro Mestre!";
		next;
		
		mes "[Minerador]";
		mes "Posso te dar algumas dicas:";
		next;
		
		mes "[Minerador]";
		mes "^FF0000Steel^000000 - Compre em lojas";
		mes "ou drope de Steels Golem.";
		mes " ";
		mes "^0000FFOridecon^000000 - Dropa de";
		mes "Martin, Goblin Leader, etc.";
		mes " ";
		mes "^FFD700Mystic Ore^000000 - Muito raro!";
		mes "Baphomet, Amon Ra dropam.";
		
		close;
	}
	
	mes "[Minerador]";
	mes "Se precisar de minérios,";
	mes "me avise!";
	close;
}
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **Conceito de estados** - Checkpoints narrativos  
✅ **4 tipos de estados** - Sequencial, binário, ramificado, composto  
✅ **Estrutura com switch/case** - Organização clara  
✅ **Subroutines por estado** - Código modular  
✅ **Timers** - Eventos temporais  
✅ **Múltiplos NPCs** - Quest distribuída  
✅ **Validação de itens** - Checklist visual  
✅ **Transições de estado** - Fluxo suave  
✅ **Debug logging** - Rastreamento  
✅ **Feedback constante** - Jogador sempre informado  

### Checklist de Quest Ramificada

- [ ] Estados claramente definidos (0-5)
- [ ] Comentários explicam cada estado
- [ ] Validações antes de mudar estado
- [ ] Feedback visual em transições
- [ ] Múltiplos caminhos testados
- [ ] Timer implementado corretamente
- [ ] NPCs interconectados
- [ ] Debug logging ativo

---

**[→ Próxima Aula: Sistema de Reputação em Diálogos](aula-10-reputacao-dialogos.md)**

[← Aula Anterior](aula-08-npctalk-chatmes.md) | [Voltar ao Módulo](README.md)
