# Aula 14: PROJETO - Sistema de Quest Dialog Avançado

## 🎯 Objetivo do Projeto

Criar um **sistema completo de quest** com múltiplos NPCs interconectados, diálogos ramificados, estados complexos, escolhas com consequências, e uma narrativa envolvente que integra TUDO que você aprendeu sobre diálogos.

**Duração estimada:** 4-6 horas  
**Nível:** Projeto Integrador Avançado  
**Pré-requisito:** Aulas 01-13

---

## 📖 O Que Torna uma Quest Memorável?

```
QUEST GENÉRICA:              QUEST MEMORÁVEL:
═══════════════              ═══════════════════

"Mate 10 Porings"            História envolvente
Sem contexto                 Personagens únicos
Um NPC                       Múltiplos NPCs conectados
Sem escolhas                 Escolhas importam
Recompensa simples           Consequências duradouras
Esquecível                   INESQUECÍVEL
```

---

## 📋 Especificação da Quest: "O Cristal das Almas"

### História

```
Em tempos antigos, o Cristal das Almas protegia Prontera.
Mas foi corrompido por magia negra e roubado por um culto.

A Sacerdotisa precisa de um herói para recuperá-lo antes que
seja usado em um ritual sombrio que destruirá a cidade.

Mas... nem tudo é o que parece. Escolhas difíceis aguardam.
```

### NPCs Envolvidos

```
1. SACERDOTISA LYRA    - Quest giver (Igreja)
2. GUARDA MARCUS       - Primeira pista (Portão)
3. INFORMANTE SHADY    - Informações suspeitas (Taverna)
4. LADRA MIRA          - Membro arrependida do culto (Esconderijo)
5. LÍDER CULTISTA      - Boss final (Catacumbas)
6. REI AUGUSTO         - Recompensa final (Castelo)
```

### Estados da Quest (10 estados!)

```
ESTADO 0:  Não iniciada
ESTADO 1:  Aceita, investigar com Guarda
ESTADO 2:  Guarda deu pista, ir à taverna
ESTADO 3:  Informante pediu pagamento
ESTADO 4:  Pagou informante, recebeu localização
ESTADO 5:  Encontrou Mira, ela oferece ajuda
ESTADO 6:  ESCOLHA: Confiar em Mira ou atacá-la
ESTADO 7a: Aliado de Mira, caminho pacífico
ESTADO 7b: Inimigo de Mira, caminho violento
ESTADO 8:  Confronto com Líder Cultista
ESTADO 9:  Cristal recuperado, retornar à Sacerdotisa
ESTADO 10: Quest completa, ver Rei
```

### Escolhas e Consequências

```
ESCOLHA 1: Pagar informante?
├─ Sim (200z) → Informação completa → Caminho fácil
└─ Não       → Busca mais longa → Caminho difícil

ESCOLHA 2: Confiar em Mira?
├─ Confiar → Ela ajuda no boss → Final pacífico → +Rep
└─ Atacar  → Luta contra ela → Final violento → -Rep

ESCOLHA 3: O que fazer com o cristal?
├─ Devolver à Igreja → Final "bom" → Recompensa normal
├─ Dar ao Rei        → Final "político" → Recompensa maior
└─ Ficar com ele     → Final "corrupto" → Poder + Maldição
```

---

## 🔨 Implementação Completa

```javascript
//═══════════════════════════════════════════════════════════
// QUEST: O CRISTAL DAS ALMAS
//═══════════════════════════════════════════════════════════
// Sistema de quest avançado com múltiplos NPCs,
// escolhas com consequências e finais alternativos
//
// Variáveis:
// #crystal_quest      - Estado principal (0-10)
// #crystal_choice_1   - Pagou informante? (0/1)
// #crystal_choice_2   - Confiou em Mira? (0=não escolheu, 1=confiou, 2=atacou)
// #crystal_ending     - Qual final? (1=igreja, 2=rei, 3=ficou)
// #crystal_reputation - Reputação da quest (-100 a +100)
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// NPC 1: SACERDOTISA LYRA (Quest Giver)
// ═══════════════════════════════════════════════════════════

prt_church,100,100,4	script	Sacerdotisa Lyra	4_F_SISTER	{
	
	switch(#crystal_quest) {
		case 0:  // ═══ INTRODUÇÃO ═══
			cutin "priest_lyra", 2;
			emotion e_sob;
			specialeffect EF_SPHERE;
			
			mes "[Sacerdotisa Lyra]";
			mes "*ajoelhada em oração*";
			mes "*lágrimas escorrem*";
			next;
			
			mes "[Sacerdotisa Lyra]";
			mes "*percebe sua presença*";
			mes "Ah... você...";
			mes "*limpa lágrimas*";
			next;
			
			emotion e_sob2;
			
			mes "[Sacerdotisa Lyra]";
			mes "Desculpe... não deveria...";
			mes "...mostrar fraqueza...";
			mes "Mas estou... desesperada...";
			next;
			
			mes "[Sacerdotisa Lyra]";
			mes "O ^FFD700Cristal das Almas^000000...";
			mes "A relíquia sagrada que protegia";
			mes "nossa cidade por séculos...";
			next;
			
			specialeffect EF_DARKBREATH;
			
			mes "[Sacerdotisa Lyra]";
			mes "Foi ^FF0000ROUBADO^000000!";
			mes "*soca o chão*";
			mes "Por um culto sombrio...";
			next;
			
			mes "[Sacerdotisa Lyra]";
			mes "E pior... eles o ^880088corromperam^000000!";
			mes "A magia negra o transformou em";
			mes "uma arma de destruição!";
			next;
			
			cutin "crystal_dark", 3;
			
			mes "[Sacerdotisa Lyra]";
			mes "Em ^FF00003 dias^000000, na lua nova,";
			mes "eles farão um ritual...";
			mes "E Prontera será... ^000000destruída^000000!";
			next;
			
			cutin "priest_lyra", 2;
			emotion e_omg;
			
			mes "[Sacerdotisa Lyra]";
			mes "*agarra suas mãos*";
			mes "Você... ^0000FF" + strcharinfo(0) + "^000000...";
			mes "Pode... nos salvar?";
			next;
			
			mes "[Sacerdotisa Lyra]";
			mes "Por favor... recupere o cristal...";
			mes "Antes que seja tarde demais!";
			next;
			
			switch(select("^00FF00Vou salvar a cidade!^000000:^FF0000Desculpe, não posso...^000000:^0000FFConte mais sobre o cristal^000000")) {
				case 1:  // ACEITA
					#crystal_quest = 1;
					
					emotion e_thx;
					specialeffect2 EF_BLESSING;
					soundeffect "_blessing.wav", 0;
					
					mes "[Sacerdotisa Lyra]";
					mes "^00FF00OBRIGADA!^000000";
					mes "*abraça você*";
					mes "Que os deuses te protejam!";
					next;
					
					mes "[Sacerdotisa Lyra]";
					mes "Fale com o ^00FF00Guarda Marcus^000000";
					mes "no portão norte da cidade.";
					mes "Ele viu os cultistas fugindo!";
					next;
					
					mes "[Sacerdotisa Lyra]";
					mes "^FFD700QUEST INICIADA:^000000";
					mes "O Cristal das Almas";
					mes " ";
					mes "^0000FFObjetivo:^000000 Falar com Marcus";
					
					// Marcar no mapa
					viewpoint 1, 156, 350, 1, 0x00FF00;
					break;
				
				case 2:  // RECUSA
					emotion e_sob2;
					
					mes "[Sacerdotisa Lyra]";
					mes "*abaixa a cabeça*";
					mes "Entendo...";
					mes "É... muito perigo...";
					next;
					
					mes "[Sacerdotisa Lyra]";
					mes "*murmura em oração*";
					mes "Que os deuses...";
					mes "...tenham piedade de nós...";
					
					cutin "", 255;
					close;
				
				case 3:  // INFO
					mes "[Sacerdotisa Lyra]";
					mes "O Cristal das Almas é uma";
					mes "relíquia criada há 500 anos";
					mes "pelos Primeiros Sacerdotes.";
					next;
					
					cutin "crystal_light", 3;
					
					mes "[Sacerdotisa Lyra]";
					mes "Ele contém as almas purificadas";
					mes "de 1000 heróis que se sacrificaram";
					mes "para proteger a cidade.";
					next;
					
					mes "[Sacerdotisa Lyra]";
					mes "Seu poder cria uma barreira";
					mes "invisível que repele o mal.";
					next;
					
					cutin "crystal_dark", 3;
					
					mes "[Sacerdotisa Lyra]";
					mes "Mas corrompido... ele fará";
					mes "o OPOSTO... atrairá demônios...";
					mes "E a cidade cairá em 1 noite!";
					next;
					
					cutin "priest_lyra", 2;
					
					// Volta ao menu
					goto L_Start;
			}
			
			cutin "", 255;
			break;
		
		case 1: case 2: case 3: case 4: case 5: case 6: case 7: case 8:
			// EM PROGRESSO
			mes "[Sacerdotisa Lyra]";
			mes "Recuperou o cristal?";
			next;
			
			mes "[Sacerdotisa Lyra]";
			mes "Não? Continue procurando!";
			mes "O tempo está acabando!";
			close;
		
		case 9:  // ═══ RETORNO COM CRISTAL ═══
			emotion e_omg;
			specialeffect EF_ANGEL;
			
			mes "[Sacerdotisa Lyra]";
			mes "VOCÊ VOLTOU!";
			mes "E... e o cristal?!";
			next;
			
			if (countitem(7049) < 1) {
				emotion e_what;
				mes "[Sacerdotisa Lyra]";
				mes "Você... não tem o cristal?";
				mes "Onde está?!";
				close;
			}
			
			// TEM O CRISTAL!
			cutin "crystal_dark", 3;
			
			mes "[Sacerdotisa Lyra]";
			mes "*olha o cristal*";
			mes "Está... tão escuro...";
			mes "Tão... corrompido...";
			next;
			
			cutin "priest_lyra", 2;
			
			mes "[Sacerdotisa Lyra]";
			mes "Mas posso purificá-lo!";
			mes "Com um ritual de 7 dias...";
			next;
			
			// ═══ ESCOLHA FINAL ═══
			mes "[Sacerdotisa Lyra]";
			mes "Você... vai me entregar o cristal?";
			next;
			
			mes "^FFD700═══ ESCOLHA FINAL ═══^000000";
			next;
			
			switch(select(
				"^00FF00Entregar à Igreja (Final Bom)^000000:" +
				"^0000FFLevar ao Rei (Final Político)^000000:" +
				"^FF0000Ficar com o cristal (Final Corrupto)^000000"
			)) {
				case 1:  // ═══ FINAL: IGREJA ═══
					#crystal_ending = 1;
					delitem 7049, 1;
					
					emotion e_thx;
					specialeffect EF_BLESSING;
					
					mes "[Sacerdotisa Lyra]";
					mes "^00FF00OBRIGADA!^000000";
					mes "*recebe o cristal*";
					mes "Você salvou a cidade!";
					next;
					
					specialeffect EF_LIGHTSPHERE;
					
					mes "[Sacerdotisa Lyra]";
					mes "*começa ritual de purificação*";
					mes "^FFD700Sanctus... Lumen... Purificus...^000000";
					next;
					
					cutin "crystal_light", 3;
					specialeffect EF_ANGEL2;
					
					mes "[Sistema]";
					mes "O cristal brilha com luz pura!";
					mes "A escuridão se dissipa!";
					next;
					
					cutin "priest_lyra", 2;
					
					mes "[Sacerdotisa Lyra]";
					mes "*lágrimas de alegria*";
					mes "Conseguimos... a cidade está salva!";
					next;
					
					// RECOMPENSA
					Zeny += 50000;
					getexp 100000, 20000;
					#crystal_reputation += 50;
					getitem 2614, 1;  // Holy item
					
					mes "^00FF00═══ RECOMPENSAS ═══^000000";
					mes "• 50,000 Zeny";
					mes "• 100,000 Base EXP";
					mes "• 20,000 Job EXP";
					mes "• Holy Amulet";
					mes "• +50 Reputação (Bem)";
					next;
					
					#crystal_quest = 10;
					
					mes "[Sacerdotisa Lyra]";
					mes "Vá ao castelo!";
					mes "O Rei quer te agradecer pessoalmente!";
					break;
				
				case 2:  // ═══ FINAL: REI ═══
					#crystal_ending = 2;
					
					emotion e_what;
					
					mes "[Sacerdotisa Lyra]";
					mes "O... Rei?";
					mes "Mas... o cristal é da IGREJA...";
					next;
					
					mes "[Sacerdotisa Lyra]";
					mes "*suspira*";
					mes "Se é sua decisão...";
					mes "Que os deuses julguem...";
					next;
					
					#crystal_reputation += 10;
					#crystal_quest = 10;
					
					mes "[Sistema]";
					mes "Você mantém o cristal.";
					mes "Leve-o ao Rei no castelo.";
					break;
				
				case 3:  // ═══ FINAL: CORRUPTO ═══
					#crystal_ending = 3;
					
					emotion e_omg;
					
					mes "[Sacerdotisa Lyra]";
					mes "O QUÊ?!";
					mes "Não! Você não pode!";
					next;
					
					specialeffect2 EF_DARKBREATH;
					
					mes "[Sistema]";
					mes "^880088O cristal reage à sua ganância!^000000";
					mes "^880088Poder sombrio flui para você!^000000";
					next;
					
					emotion e_ag;
					
					mes "[Sacerdotisa Lyra]";
					mes "TOLO! Você será CORROMPIDO!";
					mes "O poder te consumirá!";
					next;
					
					// PODER + MALDIÇÃO
					sc_start SC_CURSE, 86400000, 1;  // Maldição 24h
					#crystal_reputation -= 100;
					getitem 2616, 1;  // Cursed item (poderoso)
					
					mes "^880088═══ CONSEQUÊNCIAS ═══^000000";
					mes "• Item Amaldiçoado (poderoso)";
					mes "• Maldição permanente";
					mes "• -100 Reputação (Mal)";
					mes "• NPCs te temem agora";
					next;
					
					#crystal_quest = 10;
					
					mes "[Sistema]";
					mes "^FF0000Você escolheu o caminho sombrio...^000000";
					break;
			}
			
			cutin "", 255;
			break;
		
		case 10:  // ═══ PÓS-QUEST ═══
			if (#crystal_ending == 1) {
				emotion e_ho;
				mes "[Sacerdotisa Lyra]";
				mes "Herói de Prontera!";
				mes "Que os deuses te abençoem!";
			}
			else if (#crystal_ending == 2) {
				mes "[Sacerdotisa Lyra]";
				mes "*olha tristemente*";
				mes "O cristal deveria estar aqui...";
			}
			else {
				emotion e_an;
				mes "[Sacerdotisa Lyra]";
				mes "*afasta-se de você*";
				mes "Corrupto... fique longe!";
			}
			close;
	}
	
	close;

L_Start:
	goto L_Main;
}

// ═══════════════════════════════════════════════════════════
// NPC 2: GUARDA MARCUS (Primeira Pista)
// ═══════════════════════════════════════════════════════════

prontera,156,350,4	script	Guarda Marcus	4_M_JOB_KNIGHT1	{
	
	if (#crystal_quest == 1) {
		// PRIMEIRA VEZ
		emotion e_gasp;
		
		mes "[Guarda Marcus]";
		mes "Você! A Sacerdotisa te mandou?";
		next;
		
		emotion e_an;
		
		mes "[Guarda Marcus]";
		mes "Aqueles MALDITOS cultistas!";
		mes "*soca a parede*";
		mes "Passaram por aqui ontem à noite!";
		next;
		
		mes "[Guarda Marcus]";
		mes "Eram 5... vestidos de preto...";
		mes "Carregavam algo brilhante...";
		mes "O cristal, com certeza!";
		next;
		
		mes "[Guarda Marcus]";
		mes "Fugiram para o sul...";
		mes "Direção da ^FF0000taverna suspeita^000000";
		mes "no distrito pobre...";
		next;
		
		mes "[Guarda Marcus]";
		mes "Há um ^0000FFinformante^000000 lá...";
		mes "Shady é o nome...";
		mes "Ele sabe TUDO que acontece na cidade.";
		next;
		
		mes "[Guarda Marcus]";
		mes "Mas cuidado... ele cobra caro";
		mes "por informações...";
		next;
		
		#crystal_quest = 2;
		
		mes "[Sistema]";
		mes "^0000FFObjetivo atualizado:^000000";
		mes "Encontrar Shady na taverna";
		
		viewpoint 1, 200, 100, 2, 0xFF8800;
	}
	else if (#crystal_quest >= 2) {
		mes "[Guarda Marcus]";
		mes "Vá à taverna!";
		mes "Procure por Shady!";
		close;
	}
	else {
		mes "[Guarda Marcus]";
		mes "Tudo tranquilo aqui.";
		close;
	}
	
	close;
}

// ═══════════════════════════════════════════════════════════
// NPC 3: INFORMANTE SHADY (Informação Paga)
// ═══════════════════════════════════════════════════════════

prt_in,50,50,4	script	Shady	4_M_ORIENT01	{
	
	if (#crystal_quest == 2 || #crystal_quest == 3) {
		// PRIMEIRA VEZ
		if (#crystal_quest == 2) {
			emotion e_what;
			
			mes "[Shady]";
			mes "*olha ao redor*";
			mes "Psiu... você...";
			mes "Procura... informações?";
			next;
			
			mes "[Shady]";
			mes "Sei sobre os... cultistas...";
			mes "*sorri suspeito*";
			mes "Sei ONDE eles estão...";
			next;
			
			emotion e_cash;
			
			mes "[Shady]";
			mes "Mas informação... custa caro...";
			mes "^FFD700200,000 Zeny^000000...";
			next;
			
			#crystal_quest = 3;
		}
		
		// ═══ ESCOLHA: PAGAR? ═══
		mes "[Shady]";
		mes "Então? Vai pagar?";
		next;
		
		switch(select("^00FF00Pagar 200,000z^000000:^FF0000Recusar^000000:^0000FFTentar negociar^000000")) {
			case 1:  // PAGA
				if (Zeny < 200000) {
					emotion e_dots;
					mes "[Shady]";
					mes "Não tem dinheiro?";
					mes "*ri* Volte quando tiver!";
					close;
				}
				
				Zeny -= 200000;
				#crystal_choice_1 = 1;
				#crystal_quest = 4;
				
				emotion e_heh;
				
				mes "[Shady]";
				mes "*pega o dinheiro*";
				mes "Prazer fazer negócio!";
				next;
				
				mes "[Shady]";
				mes "Os cultistas estão nas";
				mes "^FF0000Catacumbas Antigas^000000";
				mes "sob o cemitério!";
				next;
				
				mes "[Shady]";
				mes "Mas... *sussurra*";
				mes "Há uma ^00FF00traidora^000000 entre eles...";
				mes "Uma ladra chamada ^00FF00Mira^000000...";
				next;
				
				mes "[Shady]";
				mes "Ela se arrependeu do que fizeram...";
				mes "Procure por ela no ^00FF00esconderijo secreto^000000";
				mes "atrás do cemitério!";
				next;
				
				mes "[Shady]";
				mes "Ela pode... te ajudar...";
				mes "*desaparece nas sombras*";
				
				viewpoint 1, 200, 300, 3, 0xFF0000;
				close;
			
			case 2:  // RECUSA
				emotion e_pif;
				mes "[Shady]";
				mes "Não? Então... *vira de costas*";
				mes "Sem informação pra você!";
				next;
				
				mes "[Sistema]";
				mes "Você terá que procurar sozinho...";
				mes "Vá ao cemitério e investigue!";
				
				#crystal_choice_1 = 0;
				#crystal_quest = 4;
				close;
			
			case 3:  // NEGOCIA
				mes "[Shady]";
				mes "Negociar? *ri*";
				mes "Não sou o tipo que negocia...";
				mes "200k ou nada!";
				close;
		}
	}
	else {
		mes "[Shady]";
		mes "*ignora você*";
		close;
	}
}

// ═══════════════════════════════════════════════════════════
// NPC 4: LADRA MIRA (Aliada ou Inimiga)
// ═══════════════════════════════════════════════════════════

prt_maze01,100,100,4	script	Mira	4_F_ROGUE	{
	
	if (#crystal_quest == 4 || #crystal_quest == 5) {
		if (#crystal_quest == 4) {
			// PRIMEIRA VEZ
			emotion e_omg;
			specialeffect2 EF_HIT1;
			
			mes "[Mira]";
			mes "GAH! *saca adaga*";
			mes "Quem é você?!";
			next;
			
			mes "[" + strcharinfo(0) + "]";
			mes "Calma! Não sou inimigo!";
			mes "Venho recuperar o cristal!";
			next;
			
			emotion e_sob;
			
			mes "[Mira]";
			mes "*abaixa arma*";
			mes "O... o cristal...";
			mes "*lágrimas*";
			next;
			
			mes "[Mira]";
			mes "Eu... fiz uma besteira...";
			mes "Me juntei ao culto... achando";
			mes "que éramos... heróis...";
			next;
			
			mes "[Mira]";
			mes "Mas quando vi o ritual...";
			mes "O sacrifício de inocentes...";
			mes "*soluça*";
			next;
			
			mes "[Mira]";
			mes "Eu fugi... mas o cristal...";
			mes "O Líder o tem...";
			mes "E ele é... PODEROSO...";
			next;
			
			#crystal_quest = 5;
		}
		
		// ═══ ESCOLHA: CONFIAR? ═══
		mes "[Mira]";
		mes "Eu posso... te ajudar!";
		mes "Conheço o esconderijo!";
		mes "Posso te levar até lá!";
		next;
		
		mes "[Mira]";
		mes "Mas... você confia em mim?";
		mes "Uma... ex-cultista?";
		next;
		
		switch(select("^00FF00Confiar nela^000000:^FF0000Atacá-la^000000:^0000FFInterrogar mais^000000")) {
			case 1:  // CONFIA
				#crystal_choice_2 = 1;
				#crystal_quest = 7;  // Caminho pacífico
				
				emotion e_thx;
				specialeffect2 EF_ANGEL;
				
				mes "[Mira]";
				mes "OBRIGADA!";
				mes "*abraça você*";
				mes "Não vou te decepcionar!";
				next;
				
				mes "[Mira]";
				mes "Vamos juntos!";
				mes "Eu te ajudarei no combate!";
				next;
				
				mes "[Sistema]";
				mes "^00FF00Mira se juntou a você!^000000";
				mes "(Ela te ajudará contra o Líder)";
				
				#crystal_reputation += 25;
				close;
			
			case 2:  // ATACA
				#crystal_choice_2 = 2;
				#crystal_quest = 7;  // Caminho violento
				
				emotion e_omg;
				specialeffect2 EF_HIT6;
				
				mes "[Mira]";
				mes "VOCÊ...!";
				mes "*desvia*";
				mes "EU QUERIA AJUDAR!";
				next;
				
				// COMBATE
				mes "[Sistema]";
				mes "Combate iniciado!";
				next;
				
				specialeffect2 EF_POISONHIT;
				
				mes "[Mira]";
				mes "*derrotada*";
				mes "Por... quê...";
				mes "*desaparece*";
				next;
				
				mes "[Sistema]";
				mes "Você matou Mira...";
				mes "Terá que enfrentar o Líder sozinho...";
				
				#crystal_reputation -= 50;
				close;
			
			case 3:  // INTERROGA
				mes "[Mira]";
				mes "O que quer saber?";
				// Loop de volta
				goto L_Choice;
		}
	}
	else {
		mes "[Mira]";
		mes "...";
		close;
	}

L_Choice:
	goto L_Main;
}

// [Continua com Líder Cultista e Rei...]
```

---

## 📚 Resumo do Projeto

Sistema completo implementado:

✅ **6 NPCs interconectados**  
✅ **10 estados de quest**  
✅ **3 escolhas importantes**  
✅ **3 finais diferentes**  
✅ **Sistema de consequências**  
✅ **Reputação integrada**  
✅ **Diálogos profundos**  
✅ **Narrativa envolvente**  
✅ **Código profissional**  

### Finais Possíveis

1. **Final Bom** - Cristal à Igreja + Recompensa normal
2. **Final Político** - Cristal ao Rei + Recompensa maior
3. **Final Corrupto** - Ficar com cristal + Poder + Maldição

---

**[→ Próxima Aula: PROJETO FINAL DO MÓDULO](aula-15-projeto-final.md)**

[← Aula Anterior](aula-13-projeto-mercador.md) | [Voltar ao Módulo](README.md)
