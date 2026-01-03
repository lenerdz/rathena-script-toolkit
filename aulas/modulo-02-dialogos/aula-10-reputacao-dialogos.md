# Aula 10: Sistema de Reputação em Diálogos

## 🎯 Objetivo da Aula

Implementar um sistema completo de reputação que afeta como NPCs interagem com o jogador, criando um mundo vivo onde suas ações têm consequências duradouras e relacionamentos evoluem organicamente.

**Duração estimada:** 2-3 horas  
**Nível:** Avançado  
**Pré-requisito:** Aulas 01-09

---

## 📖 Por Que Reputação Importa?

Em jogos sem reputação, você pode fazer **QUALQUER COISA** e o mundo não muda. Em jogos com reputação, o mundo **RESPONDE** às suas ações!

### Analogia do Mundo Real

```
MUNDO SEM REPUTAÇÃO:           MUNDO COM REPUTAÇÃO:
═══════════════════            ═══════════════════

Você ajuda 100 pessoas         Você ajuda 100 pessoas
↓                               ↓
Nada muda                       ✓ NPCs te reconhecem
                                ✓ Preços melhores
                                ✓ Acesso a áreas VIP
                                ✓ Quests especiais
                                ✓ Diálogos únicos

Você rouba de alguém           Você rouba de alguém
↓                               ↓
Nada muda                       ✗ Guardas te vigiam
                                ✗ Lojas te recusam
                                ✗ NPCs evitam você
                                ✗ Facções te odeiam
                                ✗ Consequências reais
```

**Sistema de reputação** = O mundo tem **MEMÓRIA**!

---

## 💡 Conceitos Fundamentais

### O Que É Reputação?

Reputação é um **valor numérico** que representa como NPCs/facções veem você.

```javascript
// Variável global de reputação
#reputation = 0;   // Neutro

// Escala típica
#reputation = -100;  // Inimigo mortal
#reputation = -50;   // Malvisto
#reputation = 0;     // Desconhecido/Neutro
#reputation = +50;   // Respeitado
#reputation = +100;  // Herói lendário
```

### Visualização da Escala

```
     VILÃO          NEUTRO          HERÓI
    ◄────────────────┼────────────────►
   -100            0             +100
    
   ████░░░░░░░░░░░░░░░░░░░░░░░░░░░░
   Hostil
   
   ░░░░░░░░░████░░░░░░░░░░░░░░░░░░░
   Malvisto
   
   ░░░░░░░░░░░░░████░░░░░░░░░░░░░░░
   Neutro (padrão)
   
   ░░░░░░░░░░░░░░░░░████░░░░░░░░░░░
   Respeitado
   
   ░░░░░░░░░░░░░░░░░░░░░░░░████████
   Herói
```

---

## 🎚️ Tipos de Sistema de Reputação

### 1. Reputação Global (Simples)

**Uso:** Uma única variável para todo o servidor

```javascript
#reputation = 0;  // Todo mundo te vê assim

// Ação boa
#reputation += 10;

// Ação ruim
#reputation -= 5;
```

**Prós:**
- ✅ Simples de implementar
- ✅ Fácil de entender
- ✅ Consistente

**Contras:**
- ❌ Não diferencia facções
- ❌ Todas as ações afetam todos
- ❌ Menos realista

### 2. Reputação por Facção (Avançado)

**Uso:** Cada facção/grupo tem sua própria reputação

```javascript
#rep_prontera = 0;    // Cidade de Prontera
#rep_geffen = 0;      // Cidade de Geffen
#rep_thieves = 0;     // Guilda dos Ladrões
#rep_knights = 0;     // Ordem dos Cavaleiros

// Ajudar Prontera aumenta lá, mas não afeta Geffen
#rep_prontera += 10;

// Ajudar ladrões pode diminuir com cavaleiros!
#rep_thieves += 20;
#rep_knights -= 10;  // Eles não gostam de ladrões
```

**Prós:**
- ✅ Muito mais realista
- ✅ Escolhas complexas
- ✅ Rejogabilidade
- ✅ Conflitos interessantes

**Contras:**
- ❌ Mais complexo
- ❌ Precisa balanceamento
- ❌ Mais variáveis

### 3. Reputação Híbrida

**Uso:** Global + facções específicas

```javascript
#rep_global = 0;      // Reputação geral do mundo
#rep_prontera = 0;    // Específica de Prontera
#rep_thieves = 0;     // Específica dos ladrões

// Algumas ações afetam global
// Outras afetam apenas facção
```

---

## 📊 Categorias de Reputação

```javascript
// Função para obter título baseado em reputação
function	script	GetRepTitle	{
	.@rep = getarg(0);
	
	if (.@rep >= 100) return "Lenda Viva";
	else if (.@rep >= 75) return "Herói";
	else if (.@rep >= 50) return "Honrado";
	else if (.@rep >= 25) return "Respeitado";
	else if (.@rep >= 10) return "Conhecido";
	else if (.@rep >= -10) return "Desconhecido";
	else if (.@rep >= -25) return "Suspeito";
	else if (.@rep >= -50) return "Malvisto";
	else if (.@rep >= -75) return "Criminoso";
	else if (.@rep >= -99) return "Inimigo";
	else return "Arqui-Inimigo";
}

// Usar:
.@title$ = callfunc("GetRepTitle", #reputation);
mes "Status: ^FFD700" + .@title$ + "^000000";
```

### Tabela de Categorias

```
PONTOS       TÍTULO            COR        TRATAMENTO
══════       ══════════        ════       ═══════════════════
 100+        Lenda Viva        ⚡ Ouro    Reverência total
 75-99       Herói             ✨ Verde+  Tratamento VIP
 50-74       Honrado           ✓ Verde    Muito respeitado
 25-49       Respeitado        ● Azul     Bom tratamento
 10-24       Conhecido         ○ Branco+  Tratamento amigável
 -9 a +9     Desconhecido      ○ Cinza    Tratamento neutro
-10 a -24    Suspeito          ! Amarelo  Tratamento frio
-25 a -49    Malvisto          ⚠ Laranja  Tratamento ruim
-50 a -74    Criminoso         ✗ Vermelho Hostilidade
-75 a -99    Inimigo           ☠ Roxo     Muito hostil
-100 ou -    Arqui-Inimigo     ☠ Preto    Ataques ao ver
```

---

## 🎭 Exemplo Completo: Sistema de Reputação de Prontera

### Especificação do Sistema

```
SISTEMA DE REPUTAÇÃO DE PRONTERA
═══════════════════════════════════════════════

VARIÁVEL: #rep_prontera (escala -100 a +100)

NPCS AFETADOS:
- Guarda da Entrada (trata diferente)
- Mercador (desconto baseado em rep)
- Kafra (buffs especiais)
- Rei (acesso a quests VIP)

FORMAS DE GANHAR REPUTAÇÃO:
+ Completar quests
+ Doar para caridade
+ Ajudar cidadãos
+ Derrotar monstros perto da cidade

FORMAS DE PERDER REPUTAÇÃO:
- Recusar ajudar NPCs
- Roubar/trapacear
- Atacar guardas
- Associar-se com facções rivais
```

### Código Completo

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE REPUTAÇÃO DE PRONTERA
//═══════════════════════════════════════════════════════════
// NPCs reagem baseado em #rep_prontera (-100 a +100)
//═══════════════════════════════════════════════════════════

// ══════════════════════════════════════════════════════════
// FUNÇÃO: OBTER TÍTULO DE REPUTAÇÃO
// ══════════════════════════════════════════════════════════

function	script	GetProteraRepTitle	{
	.@rep = #rep_prontera;
	
	if (.@rep >= 100) return "Lenda de Prontera";
	else if (.@rep >= 75) return "Herói de Prontera";
	else if (.@rep >= 50) return "Honrado Cidadão";
	else if (.@rep >= 25) return "Cidadão Respeitado";
	else if (.@rep >= 10) return "Conhecido";
	else if (.@rep >= -10) return "Estranho";
	else if (.@rep >= -25) return "Suspeito";
	else if (.@rep >= -50) return "Perturbador da Paz";
	else if (.@rep >= -75) return "Criminoso";
	else return "Inimigo de Prontera";
}

// ══════════════════════════════════════════════════════════
// FUNÇÃO: OBTER COR BASEADA EM REPUTAÇÃO
// ══════════════════════════════════════════════════════════

function	script	GetRepColor	{
	.@rep = getarg(0);
	
	if (.@rep >= 75) return "^FFD700";       // Ouro
	else if (.@rep >= 50) return "^00FF00";  // Verde+
	else if (.@rep >= 25) return "^88FF88";  // Verde
	else if (.@rep >= 10) return "^00AAFF";  // Azul
	else if (.@rep >= -10) return "^CCCCCC"; // Cinza
	else if (.@rep >= -25) return "^FFFF00"; // Amarelo
	else if (.@rep >= -50) return "^FF8800"; // Laranja
	else if (.@rep >= -75) return "^FF0000"; // Vermelho
	else return "^880088";                    // Roxo
}

//═══════════════════════════════════════════════════════════
// NPC 1: GUARDA DA ENTRADA
// Trata jogador baseado em reputação
//═══════════════════════════════════════════════════════════

prontera,150,300,4	script	Guarda#rep	4_M_JOB_KNIGHT1	{
	
	// ══════ OBTER INFORMAÇÕES DE REPUTAÇÃO ══════
	.@rep = #rep_prontera;
	.@title$ = callfunc("GetProteraRepTitle");
	.@color$ = callfunc("GetRepColor", .@rep);
	
	// ══════ DEBUG ══════
	debugmes "Player: " + strcharinfo(0) + " | Rep: " + .@rep + " | Título: " + .@title$;
	
	// ══════ COMPORTAMENTO BASEADO EM REPUTAÇÃO ══════
	
	if (.@rep >= 75) {
		// ═══════ HERÓI ═══════
		emotion e_lv;
		specialeffect2 EF_BLESSING;
		
		mes "[Guarda]";
		mes "^FFD700" + .@title$ + " " + strcharinfo(0) + "!^000000";
		mes "*faz continência*";
		next;
		
		mes "[Guarda]";
		mes "É uma honra tê-lo em nossa cidade!";
		mes "O que posso fazer por vossa excelência?";
		next;
		
		switch(select(
			"Informações da cidade:" +
			"Cura completa (GRÁTIS):" +
			"Teleporte rápido:" +
			"Ver minha reputação:" +
			"Sair"
		)) {
			case 1:  // Info
				callsub(S_CityInfo);
				break;
			
			case 2:  // Cura grátis
				emotion e_ho;
				
				mes "[Guarda]";
				mes "Com prazer, herói!";
				
				specialeffect2 EF_HEAL;
				percentheal 100, 100;
				
				mes "^00FF00Completamente curado!^000000";
				break;
			
			case 3:  // Teleporte
				mes "[Guarda]";
				mes "Para onde deseja ir?";
				next;
				
				switch(select("Castelo:Praça Central:Loja VIP:Cancelar")) {
					case 1:
						warp "prt_castle", 100, 100;
						end;
					case 2:
						warp "prontera", 156, 191;
						end;
					case 3:
						warp "prt_in", 50, 50;
						end;
				}
				break;
			
			case 4:  // Rep info
				callsub(S_RepInfo);
				break;
		}
	}
	else if (.@rep >= 25) {
		// ═══════ RESPEITADO ═══════
		emotion e_ho;
		
		mes "[Guarda]";
		mes "Olá, " + .@color$ + .@title$ + "^000000 " + strcharinfo(0) + "!";
		mes "Bem-vindo a Prontera!";
		next;
		
		mes "[Guarda]";
		mes "Posso ajudar em algo?";
		next;
		
		switch(select(
			"Informações da cidade:" +
			"Cura (1,000z):" +
			"Ver minha reputação:" +
			"Sair"
		)) {
			case 1:
				callsub(S_CityInfo);
				break;
			
			case 2:
				if (Zeny < 1000) {
					mes "[Guarda]";
					mes "Você precisa de 1,000 Zeny.";
					close;
				}
				
				Zeny -= 1000;
				percentheal 100, 100;
				
				mes "[Guarda]";
				mes "Pronto!";
				break;
			
			case 3:
				callsub(S_RepInfo);
				break;
		}
	}
	else if (.@rep >= -10) {
		// ═══════ NEUTRO/DESCONHECIDO ═══════
		mes "[Guarda]";
		mes "Alto lá.";
		mes "Estado seu nome e intenções.";
		next;
		
		mes "[" + strcharinfo(0) + "]";
		mes "Sou " + strcharinfo(0) + ",";
		mes "apenas passando pela cidade.";
		next;
		
		mes "[Guarda]";
		mes "Hmm... muito bem.";
		mes "Bem-vindo a Prontera.";
		mes "Comporte-se.";
		next;
		
		mes "[Guarda]";
		mes "Informações?";
		next;
		
		if (select("Sim:Não") == 1) {
			callsub(S_CityInfo);
		}
	}
	else if (.@rep >= -50) {
		// ═══════ SUSPEITO/MALVISTO ═══════
		emotion e_an;
		
		mes "[Guarda]";
		mes "Você...";
		mes "*aperta os olhos*";
		next;
		
		mes "[Guarda]";
		mes "Reconheço você...";
		mes .@color$ + .@title$ + "^000000...";
		mes "*mão na espada*";
		next;
		
		mes "[Guarda]";
		mes "Não cause problemas.";
		mes "Estou de olho em você.";
		next;
		
		mes "[Guarda]";
		mes "^FF0000E não pense em roubar nada!^000000";
		
		// Vigilância ativa
		sc_start SC_SIGHT, 30000, 1;
	}
	else {
		// ═══════ CRIMINOSO/INIMIGO ═══════
		emotion e_omg;
		specialeffect2 EF_HIT1;
		
		mes "[Guarda]";
		mes "^FF0000VOCÊ!^000000";
		mes "*desembainha espada*";
		next;
		
		mes "[Guarda]";
		mes "^FF0000" + .@title$ + "!^000000";
		mes "Você não é bem-vindo aqui!";
		next;
		
		mes "[Guarda]";
		mes "SAIA IMEDIATAMENTE";
		mes "ou será PRESO!";
		next;
		
		if (select("Sair da cidade:Tentar subornar (10,000z)") == 1) {
			// Expulso
			emotion e_gg;
			
			mes "[Guarda]";
			mes "E não volte!";
			
			warp "prt_fild08", 170, 375;  // Campo fora da cidade
			end;
		}
		else {
			// Tentar suborno
			if (Zeny < 10000) {
				emotion e_pif;
				
				mes "[Guarda]";
				mes "Nem tem o dinheiro!";
				mes "*te chuta para fora*";
				
				warp "prt_fild08", 170, 375;
				end;
			}
			
			emotion e_cash;
			
			mes "[Guarda]";
			mes "*pega o dinheiro*";
			mes "...";
			mes "Você tem 5 minutos.";
			mes "Depois, te expulso.";
			
			Zeny -= 10000;
			#rep_prontera -= 5;  // Perde ainda mais rep!
			
			// Timer de expulsão
			@prt_timer = gettimetick(2) + 300;  // 5 minutos
		}
	}
	
	close;

// ══════════════════════════════════════════════════════════
// SUBROUTINE: INFORMAÇÕES DA CIDADE
// ══════════════════════════════════════════════════════════

S_CityInfo:
	mes "[Guarda]";
	mes "^00FF00Informações de Prontera:^000000";
	mes "════════════════";
	mes "• Castelo ao Norte";
	mes "• Praça Central";
	mes "• Lojas a Oeste";
	mes "• Igreja a Leste";
	mes "• Kafra em todo lugar";
	next;
	return;

// ══════════════════════════════════════════════════════════
// SUBROUTINE: INFO DE REPUTAÇÃO
// ══════════════════════════════════════════════════════════

S_RepInfo:
	.@rep = #rep_prontera;
	.@title$ = callfunc("GetProteraRepTitle");
	.@color$ = callfunc("GetRepColor", .@rep);
	
	mes "[Guarda]";
	mes "^00FF00Sua Reputação em Prontera:^000000";
	mes "════════════════";
	mes "Pontos: " + .@color$ + .@rep + "/100^000000";
	mes "Título: " + .@color$ + .@title$ + "^000000";
	next;
	
	// Barra visual
	mes "[Guarda]";
	mes "Progresso:";
	
	.@bars = (.@rep + 100) / 4;  // 0-50 bars
	.@filled$ = "";
	.@empty$ = "";
	
	for (.@i = 0; .@i < .@bars; .@i++) {
		.@filled$ += "█";
	}
	
	for (.@i = .@bars; .@i < 50; .@i++) {
		.@empty$ += "░";
	}
	
	mes .@color$ + .@filled$ + "^777777" + .@empty$ + "^000000";
	next;
	
	// Dicas para melhorar
	if (.@rep < 50) {
		mes "[Guarda]";
		mes "^FFD700Como melhorar:^000000";
		mes "• Complete quests";
		mes "• Ajude cidadãos";
		mes "• Doe para caridade";
		mes "• Derrote monstros";
		next;
	}
	
	return;
}

//═══════════════════════════════════════════════════════════
// NPC 2: MERCADOR COM DESCONTO
// Preços mudam baseado em reputação
//═══════════════════════════════════════════════════════════

prontera,160,150,4	script	Mercador#rep	4_M_04	{
	
	.@rep = #rep_prontera;
	.@title$ = callfunc("GetProteraRepTitle");
	.@color$ = callfunc("GetRepColor", .@rep);
	
	// ══════ CALCULAR DESCONTO ══════
	// Reputação 100 = 20% desconto
	// Reputação 0 = sem desconto
	// Reputação -100 = 50% mais caro!
	
	.@discount = (.@rep / 5);  // -20 a +20
	
	// ══════ SAUDAÇÃO ══════
	if (.@rep >= 50) {
		emotion e_ho;
		mes "[Mercador]";
		mes "Ah! " + .@color$ + .@title$ + "^000000!";
		mes "Que prazer vê-lo!";
	}
	else if (.@rep >= 0) {
		mes "[Mercador]";
		mes "Bem-vindo à minha loja!";
	}
	else {
		emotion e_an;
		mes "[Mercador]";
		mes "Você... *franze a testa*";
		mes "Dinheiro na frente.";
	}
	next;
	
	// ══════ MOSTRAR DESCONTO ══════
	mes "[Mercador]";
	mes "Sua reputação: " + .@color$ + .@rep + "^000000";
	
	if (.@discount > 0) {
		mes "^00FF00Desconto: " + .@discount + "%^000000";
	}
	else if (.@discount < 0) {
		mes "^FF0000Acréscimo: +" + (-.@discount) + "%^000000";
	}
	else {
		mes "Preço normal";
	}
	next;
	
	// ══════ LOJA ══════
	mes "[Mercador]";
	mes "O que deseja?";
	next;
	
	switch(select("Red Potion:Blue Potion:Ver reputação:Sair")) {
		case 1:  // Red Potion
			.@base_price = 50;
			.@final_price = .@base_price - (.@base_price * .@discount / 100);
			
			mes "[Mercador]";
			mes "^00FF00Red Potion^000000";
			mes "Preço base: " + .@base_price + "z";
			
			if (.@discount != 0) {
				mes "Seu preço: ^FFD700" + .@final_price + "z^000000";
			}
			
			mes " ";
			mes "Quantas deseja?";
			next;
			
			input .@amount;
			
			if (.@amount <= 0) {
				mes "Cancelado.";
				close;
			}
			
			.@total = .@final_price * .@amount;
			
			if (Zeny < .@total) {
				emotion e_dots;
				mes "[Mercador]";
				mes "Zeny insuficiente!";
				close;
			}
			
			if (checkweight(501, .@amount) == 0) {
				mes "[Mercador]";
				mes "Muito peso!";
				close;
			}
			
			Zeny -= .@total;
			getitem 501, .@amount;
			
			emotion e_thx;
			mes "[Mercador]";
			mes "Obrigado!";
			
			// Pequeno aumento de reputação
			#rep_prontera += 1;
			
			close;
		
		case 2:  // Blue Potion (similar)
			mes "[Mercador]";
			mes "(Implementar similarmente)";
			close;
		
		case 3:  // Ver rep
			.@rep = #rep_prontera;
			.@title$ = callfunc("GetProteraRepTitle");
			.@color$ = callfunc("GetRepColor", .@rep);
			
			mes "[Mercador]";
			mes "Reputação: " + .@color$ + .@rep + "^000000";
			mes "Título: " + .@title$ + "^000000";
			close;
	}
	
	close;
}

//═══════════════════════════════════════════════════════════
// NPC 3: SISTEMA DE DOAÇÃO (GANHAR REPUTAÇÃO)
//═══════════════════════════════════════════════════════════

prontera,145,175,4	script	Padre da Igreja	4_M_PASTOR	{
	
	mes "[Padre]";
	mes "Que a luz te guie, filho.";
	next;
	
	mes "[Padre]";
	mes "A igreja aceita doações para";
	mes "ajudar os necessitados.";
	next;
	
	mes "[Padre]";
	mes "Gostaria de doar?";
	next;
	
	switch(select("1,000z:5,000z:10,000z:50,000z:Não doar")) {
		case 1:
			.@amount = 1000;
			.@rep_gain = 2;
			break;
		case 2:
			.@amount = 5000;
			.@rep_gain = 5;
			break;
		case 3:
			.@amount = 10000;
			.@rep_gain = 10;
			break;
		case 4:
			.@amount = 50000;
			.@rep_gain = 25;
			break;
		case 5:
			mes "[Padre]";
			mes "Tudo bem, filho.";
			mes "Volte quando puder.";
			close;
	}
	
	// Verificar Zeny
	if (Zeny < .@amount) {
		mes "[Padre]";
		mes "Você não tem o suficiente...";
		mes "Mas a intenção já conta!";
		close;
	}
	
	// Processar doação
	Zeny -= .@amount;
	#rep_prontera += .@rep_gain;
	
	emotion e_thx;
	specialeffect2 EF_BLESSING;
	soundeffect "_blessing.wav", 0;
	
	mes "[Padre]";
	mes "Que Deus te abençoe!";
	mes "Sua generosidade será lembrada!";
	next;
	
	mes "^00FF00Reputação em Prontera +" + .@rep_gain + "!^000000";
	mes "Reputação atual: ^FFD700" + #rep_prontera + "^000000";
	
	close;
}

//═══════════════════════════════════════════════════════════
// NPC 4: QUEST VIP (APENAS PARA HERÓIS)
//═══════════════════════════════════════════════════════════

prt_castle,100,100,4	script	Rei#rep	4_M_KING	{
	
	.@rep = #rep_prontera;
	.@title$ = callfunc("GetProteraRepTitle");
	.@color$ = callfunc("GetRepColor", .@rep);
	
	if (.@rep < 75) {
		// NÃO É HERÓI
		mes "[Guarda Real]";
		mes "Alto lá!";
		mes "O Rei não recebe qualquer um.";
		next;
		
		mes "[Guarda Real]";
		mes "Volte quando for ao menos";
		mes "^FFD700Herói de Prontera^000000!";
		mes " ";
		mes "(Reputação mínima: 75)";
		mes "Sua reputação atual: " + .@color$ + .@rep + "^000000";
		
		close;
	}
	
	// ══════ É HERÓI! ══════
	cutin "king", 2;
	emotion e_ho;
	
	mes "[Rei]";
	mes .@color$ + .@title$ + " " + strcharinfo(0) + "!^000000";
	mes "Seja bem-vindo!";
	next;
	
	mes "[Rei]";
	mes "Sua fama chegou aos meus ouvidos!";
	mes "Tenho uma missão especial...";
	mes "Apenas os mais confiáveis podem";
	mes "recebê-la.";
	next;
	
	mes "[Rei]";
	mes "Aceita?";
	next;
	
	if (select("Aceitar:Recusar") == 1) {
		mes "[Rei]";
		mes "(Quest VIP aqui!)";
		// Implementar quest especial
	}
	
	cutin "", 255;
	close;
}
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **Conceito de reputação** - Memória do mundo  
✅ **3 tipos de sistemas** - Global, facção, híbrido  
✅ **Escala de valores** - -100 a +100  
✅ **Categorias e títulos** - 11 níveis diferentes  
✅ **Cores dinâmicas** - Feedback visual  
✅ **NPCs reativos** - Tratamento baseado em rep  
✅ **Sistema de desconto** - Economia afetada  
✅ **Doações** - Ganhar reputação  
✅ **Quests VIP** - Conteúdo exclusivo  
✅ **Barra visual** - Progresso claro  
✅ **Consequências duradouras** - Ações importam  

### Checklist de Sistema de Reputação

- [ ] Variável de reputação definida
- [ ] Escala clara (-100 a +100)
- [ ] Categorias com títulos
- [ ] Cores para feedback
- [ ] Múltiplos NPCs afetados
- [ ] Formas de ganhar rep
- [ ] Formas de perder rep
- [ ] Visualização de progresso
- [ ] Recompensas escaláveis
- [ ] Sistema balanceado

---

**[→ Próxima Aula: Diálogos Dinâmicos por Contexto](aula-11-dialogos-dinamicos.md)**

[← Aula Anterior](aula-09-dialogos-ramificados.md) | [Voltar ao Módulo](README.md)
