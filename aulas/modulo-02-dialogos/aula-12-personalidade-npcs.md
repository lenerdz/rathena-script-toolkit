# Aula 12: Personalidade de NPCs - Criando Personagens Memoráveis

## 🎯 Objetivo da Aula

Dominar a arte de criar NPCs com personalidades únicas, consistentes e memoráveis através de padrões de fala, maneirismos, quirks, backstory e desenvolvimento de personagem, transformando NPCs genéricos em personagens inesquecíveis que os jogadores adoram (ou adoram odiar).

**Duração estimada:** 3-4 horas  
**Nível:** Avançado  
**Pré-requisito:** Aulas 01-11

---

## 📖 Por Que Personalidade Importa?

NPCs sem personalidade são **robôs**. NPCs com personalidade são **pessoas** que vivem no seu mundo!

### Analogia do Mundo Real

```
PESSOA GENÉRICA:              PESSOA COM PERSONALIDADE:
═══════════════              ═══════════════════════════

"Olá."                       "Nyah~! Olá-meow! >w<"
"Como posso ajudar?"         "*sussurra* Psiu... tem uns
                              itens aqui que... *olha
                              ao redor* não conte pra
                              ninguém, tá?"

"Adeus."                     "Até logo, desgraçado! 
                              HAHAHA! *tapa nas costas*"

RESULTADO:                   RESULTADO:
Você esquece                 Você NUNCA esquece
em 5 segundos                desse personagem!
```

### Por Que Personalidade Cria Conexão?

```
SEM PERSONALIDADE:           COM PERSONALIDADE:
├─ Todos iguais              ├─ Cada um único
├─ Previsível                ├─ Surpreendente  
├─ Sem emoção                ├─ Emocionante
├─ Esquecível                ├─ Memorável
└─ "Mais um NPC"             └─ "MEU NPC FAVORITO!"
```

---

## 💡 Os 7 Pilares da Personalidade

### 1. PADRÃO DE FALA (Voice)

Como o personagem FALA revela quem ele É.

```javascript
// FORMAL/ARISTOCRATA
mes "[Duque]";
mes "Vossa Excelência nos honra";
mes "com vossa ilustre presença.";
mes "Em que podemos servi-lo?";

// CASUAL/JOVEM
mes "[Pedro]";
mes "E aí, mano! Beleza?";
mes "Chega mais! Tá precisando";
mes "de alguma parada?";

// INTELECTUAL/PROFESSOR
mes "[Professor]";
mes "Interessante... muito interessante.";
mes "Veja bem, a questão que você";
mes "levantou possui múltiplas facetas";
mes "que devemos analisar cuidadosamente.";

// TÍMIDO/NERVOSO
mes "[Aprendiz]";
mes "A-ah! V-você...";
mes "*engole seco*";
mes "D-desculpe... eu s-sou meio...";
mes "*voz tremendo*";
mes "...nervoso com estranhos...";

// SARCÁSTICO/CÍNICO
mes "[Veterano]";
mes "Ah, claro. Mais um 'herói'.";
mes "*revira os olhos*";
mes "Deixa eu adivinhar: vai";
mes "'salvar o mundo', certo?";
mes "Que original...";

// ALEGRE/ENERGÉTICO
mes "[Animador]";
mes "AAAAH! OLÁ!!!";
mes "*pula excitado*";
mes "Que DIA MARAVILHOSO!";
mes "Você está INCRÍVEL hoje!";
mes "VAMOS FAZER ALGO DIVERTIDO!";
```

### 2. MANEIRISMOS (Tiques)

Comportamentos repetidos que definem o personagem.

```javascript
// GAGUEIRA
mes "[Timothy]";
mes "E-eu t-tenho... *respira fundo*";
mes "...t-tenho itens p-para v-vender...";

// TOSSE (DOENTE/IDOSO)
mes "[Ancião]";
mes "Ah... *tosse* *tosse*";
mes "Nos meus tempos... *tosse*";
mes "As coisas eram... *tosse* diferentes...";

// LIMPAR GARGANTA
mes "[Burocrata]";
mes "*limpa garganta* Aham.";
mes "De acordo com o protocolo";
mes "da seção 4.2, parágrafo 3...";
mes "*limpa garganta novamente*";

// COÇAR CABEÇA (CONFUSO)
mes "[Distraído]";
mes "Hmm... onde eu deixei mesmo?";
mes "*coça a cabeça*";
mes "Tinha certeza que estava aqui...";
mes "*continua coçando*";

// RISADA CARACTERÍSTICA
mes "[Pirata]";
mes "ARRR! HARR HARR HARR!";
mes "*bate na própria perna*";
mes "Boa essa, marujo!";

// CHEIRAR (INVESTIGADOR)
mes "[Detetive]";
mes "*cheira o ar*";
mes "Hmm... interessante...";
mes "*cheira novamente*";
mes "Alguém esteve aqui recentemente...";
```

### 3. QUIRKS (Peculiaridades)

Comportamentos únicos que tornam o personagem INESQUECÍVEL.

```javascript
// CONTA SEMPRE ATÉ 3
mes "[Contador]";
mes "Bem, são três coisas:";
mes "Um, você precisa do item.";
mes "Dois, eu tenho o item.";
mes "Três, fazemos negócio!";
mes "Três coisas! Sempre três!";

// RIMA TUDO
mes "[Poeta]";
mes "Na cidade de Prontera,";
mes "Onde a aventura é certa,";
mes "Venha e participe,";
mes "Desta jornada feliz!";

// FALA EM TERCEIRA PESSOA
mes "[Grok]";
mes "Grok vende itens!";
mes "Grok tem preços bons!";
mes "Você compra de Grok, sim?";

// SUPERSTICIOSO
mes "[Místico]";
mes "Espere! *observa lua*";
mes "A lua está crescente...";
mes "Bom sinal! Podemos prosseguir!";
mes "*toca amuleto*";

// CITA LIVROS SEMPRE
mes "[Bibliotecário]";
mes "Como diria o Grande Sábio:";
mes "'Conhecimento é poder'.";
mes "*ajusta óculos*";
mes "Citação do Tomo III, página 47.";
```

### 4. EMOTICONS E EXPRESSÕES

Usar emotions e efeitos para MOSTRAR personalidade.

```javascript
// ROMÂNTICO
mes "[Donzela]";
emotion e_kis2;
specialeffect EF_HEARTCASTING;
mes "♥ Ah, o amor está no ar! ♥";

// NERVOSO
mes "[Covarde]";
emotion e_omg;
mes "*tremendo*";
mes "M-monstros! AJUDA!";

// RAIVOSO
mes "[Guerreiro Irritado]";
emotion e_an;
specialeffect EF_HIT1;
mes "GRRRR! Isso me irrita!";
mes "*soca a parede*";

// SONOLENTO
mes "[Preguiçoso]";
emotion e_zzz;
mes "*boceja*";
mes "Que sono... *espreguiça*";
mes "Você não quer dormir também?";

// GANANCIOSO
mes "[Avarento]";
emotion e_cash;
specialeffect EF_COIN;
mes "*olhos brilhando*";
mes "DINHEIRO! $$$ Quero MAIS!";
```

### 5. BACKSTORY (História)

Cada personagem tem um PASSADO que explica quem ele é.

```javascript
//═══════════════════════════════════════════════════════════
// NPC COM BACKSTORY PROFUNDA
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Ferreiro Marcado	4_M_ORIENT01	{
	
	mes "[Ferreiro]";
	mes "*martelando ferro*";
	mes "Hmm? Precisa de algo?";
	next;
	
	switch(select("Sobre você:Forjar arma:Sair")) {
		case 1:  // BACKSTORY
			mes "[Ferreiro]";
			mes "*para de martelar*";
			mes "Sobre mim?";
			mes "*olha para cicatriz no braço*";
			next;
			
			mes "[Ferreiro]";
			mes "Eu era o melhor ferreiro";
			mes "de Geffen... há 10 anos.";
			next;
			
			mes "[Ferreiro]";
			mes "Um dia, um cliente encomendou";
			mes "uma espada 'especial'...";
			mes "*aperta os punhos*";
			next;
			
			mes "[Ferreiro]";
			mes "Era amaldiçoada.";
			mes "Quando terminei de forjar,";
			mes "a espada... atacou.";
			next;
			
			cutin "blacksmith_sad", 2;
			
			mes "[Ferreiro]";
			mes "Perdi meu aprendiz naquele dia.";
			mes "*toca cicatriz*";
			mes "Essa marca me lembra dele...";
			next;
			
			mes "[Ferreiro]";
			mes "Por isso nunca mais forjei";
			mes "armas mágicas. Só o básico.";
			mes "Não quero mais sangue nas";
			mes "minhas mãos...";
			
			cutin "", 255;
			next;
			
			mes "[Ferreiro]";
			mes "*volta a martelar*";
			mes "Mas trabalho honesto...";
			mes "trabalho honesto eu faço.";
			break;
		
		case 2:
			// Forjar arma
			break;
	}
	
	close;
}
```

### 6. RELACIONAMENTOS

Como o NPC interage com OUTROS NPCs.

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE RELACIONAMENTOS ENTRE NPCS
//═══════════════════════════════════════════════════════════

// NPC 1: IRMÃ MAIS VELHA
prontera,150,150,4	script	Clara	4_F_KAFRA1	{
	
	mes "[Clara]";
	mes "Olá! Precisa de algo?";
	next;
	
	if (select("Sobre você:Sobre seu irmão:Sair") == 2) {
		emotion e_an;
		
		mes "[Clara]";
		mes "Meu irmão? *suspira*";
		mes "Aquele PREGUIÇOSO?";
		next;
		
		mes "[Clara]";
		mes "Ele fica o dia TODO dormindo";
		mes "perto da fonte!";
		mes "Enquanto EU trabalho duro aqui!";
		next;
		
		emotion e_ag;
		
		mes "[Clara]";
		mes "Se você vê-lo, diga que";
		mes "a irmã dele está MUITO BRAVA!";
		
		// Marcar flag
		@clara_angry = 1;
	}
	
	close;
}

// NPC 2: IRMÃO MAIS NOVO
prontera,160,140,4	script	Bruno	4_M_KID1	{
	
	mes "[Bruno]";
	emotion e_zzz;
	mes "*dormindo*";
	mes "Zzzzz...";
	next;
	
	mes "^777777(Ele está dormindo...)^000000";
	next;
	
	if (select("Acordar:Deixar dormindo") == 1) {
		specialeffect2 EF_HIT1;
		emotion e_omg;
		
		mes "[Bruno]";
		mes "GAH! QUE?! QUEM?!";
		mes "*pula assustado*";
		next;
		
		emotion e_swt;
		
		mes "[Bruno]";
		mes "*boceja*";
		mes "Ah... você...";
		mes "Que susto...";
		next;
		
		// Verificar se Clara está brava
		if (@clara_angry == 1) {
			emotion e_omg;
			
			mes "[Bruno]";
			mes "ESPERA! Você falou";
			mes "com minha irmã?!";
			next;
			
			mes "[Bruno]";
			mes "Ela está brava de novo?";
			mes "*nervoso*";
			mes "Eu... eu ia trabalhar!";
			mes "Sério! Só mais 5 minutinhos...";
			next;
			
			emotion e_sob;
			
			mes "[Bruno]";
			mes "Ela é tão MANDONA!";
			mes "*murmurando*";
			mes "Só porque é mais velha...";
		}
	}
	
	close;
}
```

### 7. DESENVOLVIMENTO (Arco de Personagem)

Personagem MUDA ao longo do tempo baseado em interações.

```javascript
//═══════════════════════════════════════════════════════════
// NPC COM ARCO DE DESENVOLVIMENTO
// Começa tímido, vai ganhando confiança
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Aprendiz Mago	4_M_SAGE_A	{
	
	// ══════ ESTÁGIO 1: MUITO TÍMIDO (0-5 conversas) ══════
	if (#mage_friendship < 5) {
		emotion e_omg;
		
		mes "[Aprendiz]";
		mes "A-ah! *esconde rosto*";
		mes "V-você... falou comigo?";
		next;
		
		mes "[Aprendiz]";
		mes "*voz baixa*";
		mes "E-eu... não sou bom";
		mes "com... p-pessoas...";
		mes "*olha para o chão*";
		next;
		
		mes "[Aprendiz]";
		mes "D-desculpe...";
		mes "*vira de costas*";
		
		#mage_friendship++;
		close;
	}
	
	// ══════ ESTÁGIO 2: COMEÇANDO A ABRIR (6-15) ══════
	else if (#mage_friendship < 15) {
		emotion e_shy;
		
		mes "[Aprendiz]";
		mes "Ah... é você de novo...";
		mes "*pequeno sorriso*";
		next;
		
		mes "[Aprendiz]";
		mes "V-você sempre fala comigo...";
		mes "Isso é... legal...";
		next;
		
		if (#mage_friendship == 10) {
			// MOMENTO ESPECIAL
			emotion e_ho;
			
			mes "[Aprendiz]";
			mes "S-sabe... você é a única";
			mes "pessoa que conversa comigo...";
			next;
			
			mes "[Aprendiz]";
			mes "Os outros sempre...";
			mes "*olha para baixo*";
			mes "...ignoram ou riem de mim...";
			next;
			
			mes "[Aprendiz]";
			mes "Mas você... é diferente.";
			mes "Obrigado... por ser gentil.";
			
			specialeffect2 EF_BLESSING;
		}
		
		#mage_friendship++;
		close;
	}
	
	// ══════ ESTÁGIO 3: CONFIANTE (16-30) ══════
	else if (#mage_friendship < 30) {
		emotion e_ho;
		
		mes "[Aprendiz Mago]";
		mes "Olá, " + strcharinfo(0) + "!";
		mes "*acena*";
		next;
		
		mes "[Aprendiz Mago]";
		mes "Sabe, tenho praticado magia!";
		mes "Quer ver?";
		next;
		
		if (select("Sim!:Talvez depois") == 1) {
			specialeffect EF_FIREWALL;
			emotion e_no1;
			
			mes "[Aprendiz Mago]";
			mes "Olha! Consegui!";
			mes "*feliz*";
			next;
			
			mes "[Aprendiz Mago]";
			mes "Tudo graças à sua amizade!";
			mes "Você me deu confiança!";
		}
		
		#mage_friendship++;
		close;
	}
	
	// ══════ ESTÁGIO 4: MESTRE CONFIANTE (31+) ══════
	else {
		emotion e_no1;
		specialeffect EF_ENHANCE;
		
		mes "[Mestre Mago]";
		mes "Meu amigo!";
		mes "*abraça*";
		next;
		
		mes "[Mestre Mago]";
		mes "Me tornei um Mestre!";
		mes "E foi tudo graças a você!";
		next;
		
		mes "[Mestre Mago]";
		mes "Lembra quando eu era tímido?";
		mes "*ri*";
		mes "Mal conseguia falar!";
		next;
		
		mes "[Mestre Mago]";
		mes "Agora ensino outros aprendizes!";
		mes "E sempre digo: 'Acredite em si mesmo,";
		mes "como meu amigo acreditou em mim!'";
		next;
		
		mes "[Mestre Mago]";
		mes "Posso te dar um presente especial?";
		next;
		
		if (select("Claro!:Não precisa") == 1) {
			getitem 2626, 1;  // Exemplo: Magical item
			
			emotion e_thx;
			
			mes "[Mestre Mago]";
			mes "Este item mágico é meu";
			mes "presente de gratidão!";
			mes "Guarde-o com carinho!";
		}
		
		close;
	}
}
```

---

## 📊 Exemplo Completo: 5 Personalidades Distintas

```javascript
//═══════════════════════════════════════════════════════════
// GALERIA DE PERSONALIDADES ÚNICAS
// 5 NPCs completamente diferentes
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// 1. MIA - VENDEDORA KAWAII/ANIME
// ═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Mia#kawaii	4_F_KAFRA1	{
	
	// Sempre começa com emotion fofa
	.@greetings = rand(1,3);
	
	switch(.@greetings) {
		case 1:
			emotion e_lv;
			break;
		case 2:
			emotion e_kis2;
			break;
		case 3:
			emotion e_ho;
			break;
	}
	
	// Kaomojis aleatórios
	.@kaomoji = rand(1,5);
	.@kao$ = "";
	
	switch(.@kaomoji) {
		case 1: .@kao$ = "^_^"; break;
		case 2: .@kao$ = ">w<"; break;
		case 3: .@kao$ = "♥‿♥"; break;
		case 4: .@kao$ = "*^▽^*"; break;
		case 5: .@kao$ = "(ノ◕ヮ◕)ノ*:・゚✧"; break;
	}
	
	mes "[Mia]";
	mes "Nyah~! Olá, " + strcharinfo(0) + "-san! " + .@kao$;
	mes "Bem-vindo à lojinha da Mia! ♥";
	next;
	
	mes "[Mia]";
	mes "Tenho muuuitas coisinhas fofas! >w<";
	mes "Quer ver? Quer ver? Quer ver? ^o^";
	next;
	
	switch(select("^00FF00Sim, mostrar! :3^000000:^FF0000Não, obrigado^000000:^0000FFPor que você fala assim?^000000")) {
		case 1:
			emotion e_ho;
			specialeffect2 EF_ANGEL;
			
			mes "[Mia]";
			mes "Yaaaay~! \\(^o^)/";
			mes "Você é tão legal! ♥♥♥";
			mes "*pula de alegria*";
			next;
			
			mes "[Mia]";
			mes "Mia adora clientes gentis! >w<";
			mes "Vai ter desconto especial, tá? ^_~";
			// Loja aqui
			break;
		
		case 2:
			emotion e_sob;
			specialeffect2 EF_RAIN;
			
			mes "[Mia]";
			mes "Awwww... ;___;";
			mes "Mia ficou tristinha... </3";
			next;
			
			mes "[Mia]";
			mes "*olhos de cachorrinho*";
			mes "Tem certeza, certezinha? ;w;";
			mes "Mia promete preços bons! >.<";
			break;
		
		case 3:
			emotion e_heh;
			
			mes "[Mia]";
			mes "Nyah? ^^ Por que falo assim?";
			mes "*inclina cabeça*";
			next;
			
			mes "[Mia]";
			mes "Porque... Mia É assim! >w<";
			mes "Fofura atrai clientes, nyah~! :3";
			mes "E Mia realmente AMA ser fofa! ♥";
			next;
			
			emotion e_kis;
			
			mes "[Mia]";
			mes "Você não gosta? ;w;";
			mes "Aww... mas tudo bem! ^^";
			mes "Mia gosta de VOCÊ do jeito";
			mes "que você é! (◕‿◕)♡";
			break;
	}
	
	close;
}

// ═══════════════════════════════════════════════════════════
// 2. BORIS - FERREIRO GROSSO MAS BOM CORAÇÃO
// ═══════════════════════════════════════════════════════════

prontera,160,150,4	script	Boris#tough	4_M_BARBER	{
	
	emotion e_ag;
	specialeffect EF_HIT1;
	
	mes "[Boris]";
	mes "Ô! O que quer, moleque?!";
	mes "*cospe no chão*";
	next;
	
	mes "[Boris]";
	mes "Tô ocupado aqui, viu?!";
	mes "*martelando ferro*";
	mes "Se não vai comprar nada, VAZA!";
	next;
	
	switch(select("Preciso de ajuda...:Ok, vou embora:Você é muito grosso!")) {
		case 1:  // Pede ajuda
			emotion e_dots;
			
			mes "[Boris]";
			mes "...";
			mes "*para de martelar*";
			mes "*suspira*";
			next;
			
			mes "[Boris]";
			mes "Tá... o que precisa?";
			mes "*voz mais baixa*";
			next;
			
			mes "[Boris]";
			mes "Só porque você pediu EDUCADO...";
			mes "Diferente desses outros moleques";
			mes "que só sabem EXIGIR...";
			next;
			
			emotion e_swt;
			
			mes "[Boris]";
			mes "Aqui. *entrega item*";
			mes "E não me AGRADEÇA!";
			mes "*vira de costas rapidamente*";
			mes "^777777*murmurando: de nada, garoto...*^000000";
			
			getitem 501, 5;  // Red Potion
			break;
		
		case 2:  // Vai embora
			emotion e_gg;
			
			mes "[Boris]";
			mes "É... *murmura*";
			mes "Tchau...";
			mes "^777777*olha para baixo tristemente*^000000";
			next;
			
			mes "^777777(Você ouve ele murmurar)^000000";
			mes "^777777'Ninguém nunca fica...'^000000";
			break;
		
		case 3:  // Chama de grosso
			emotion e_omg;
			
			mes "[Boris]";
			mes "EU?! GROSSO?!";
			mes "*para tudo*";
			next;
			
			emotion e_sob;
			
			mes "[Boris]";
			mes "...";
			mes "Eu sei... *olha para baixo*";
			next;
			
			mes "[Boris]";
			mes "Minha mulher sempre dizia...";
			mes "'Boris, você precisa ser";
			mes "mais gentil com as pessoas...'";
			next;
			
			cutin "blacksmith_sad", 2;
			
			mes "[Boris]";
			mes "Mas ela... já se foi...";
			mes "*limpa lágrima*";
			mes "Faz 5 anos...";
			next;
			
			mes "[Boris]";
			mes "Desde então... não consigo...";
			mes "*voz embargada*";
			mes "...ser gentil com ninguém...";
			next;
			
			cutin "", 255;
			emotion e_sob2;
			
			mes "[Boris]";
			mes "Desculpa, garoto...";
			mes "Desculpa por ser... assim...";
			mes "*volta a martelar, chorando*";
			break;
	}
	
	close;
}

// ═══════════════════════════════════════════════════════════
// 3. VOVÔ ESQUECIDO - SENIL MAS SÁBIO
// ═══════════════════════════════════════════════════════════

prontera,140,160,4	script	Vovô Esquecido	4_M_GRANDPA	{
	
	emotion e_hmm;
	
	mes "[Vovô]";
	mes "*ajusta óculos*";
	mes "Hmm? Quem é você?";
	next;
	
	mes "[Vovô]";
	mes "Você me lembra... alguém...";
	mes "Como era mesmo o nome...?";
	mes "*coça cabeça*";
	next;
	
	// Sempre esquece o nome do player
	.@wrong_names$ = "João:Maria:Pedro:Ana:Carlos";
	.@wrong = rand(1,5);
	
	mes "[Vovô]";
	mes "Ah sim! " + .@wrong + "!";
	mes "Como vai, " + .@wrong + "?";
	next;
	
	mes "[" + strcharinfo(0) + "]";
	mes "Na verdade, meu nome é";
	mes strcharinfo(0) + "...";
	next;
	
	emotion e_omg;
	
	mes "[Vovô]";
	mes "Ah! Desculpe, desculpe!";
	mes "A memória não é mais";
	mes "a mesma... *tosse* *tosse*";
	next;
	
	mes "[Vovô]";
	mes "No MEU tempo... *tosse*";
	mes "As coisas eram diferentes...";
	mes "*começa a cochilar*";
	next;
	
	mes "[Vovô]";
	mes "*roncando* Zzzzz...";
	next;
	
	if (select("Deixar dormir:Acordar gentilmente") == 2) {
		specialeffect2 EF_HIT6;
		emotion e_omg;
		
		mes "[Vovô]";
		mes "GAH! O QUE?! A GUERRA?!";
		mes "PEGUEM AS ARMAS!";
		next;
		
		emotion e_swt;
		
		mes "[Vovô]";
		mes "Ah... não... desculpe...";
		mes "*ajusta óculos*";
		mes "Sonhei com a guerra de novo...";
		next;
		
		// MOMENTO DE LUCIDEZ
		emotion e_dots;
		
		mes "[Vovô]";
		mes "...";
		mes "Sabe, jovem...";
		next;
		
		mes "[Vovô]";
		mes "Posso esquecer nomes...";
		mes "Posso esquecer rostos...";
		mes "Mas NUNCA esqueço...";
		next;
		
		cutin "oldman_wise", 2;
		
		mes "[Vovô]";
		mes "...de que bondade";
		mes "SEMPRE vale a pena.";
		next;
		
		mes "[Vovô]";
		mes "Você foi gentil comigo.";
		mes "Um velho esquecido...";
		mes "Isso é raro hoje em dia.";
		next;
		
		mes "[Vovô]";
		mes "Tome. *entrega medalhão antigo*";
		mes "Era da minha falecida esposa...";
		mes "Cuide bem dele...";
		
		getitem 2613, 1;  // Medalhão
		
		cutin "", 255;
		
		next;
		
		emotion e_zzz;
		
		mes "[Vovô]";
		mes "*volta a cochilar*";
		mes "Zzzzz... obrigado, João... Zzzzz...";
	}
	
	close;
}

// ═══════════════════════════════════════════════════════════
// 4. MERCADOR MISTERIOSO - SOMBRIO/ENIGMÁTICO
// ═══════════════════════════════════════════════════════════

prontera,170,150,4	script	???#mysterious	4_M_ORIENT01	{
	
	// Só aparece à noite
	.@hour = gettime(3);
	
	if (.@hour >= 6 && .@hour < 21) {
		mes "^777777(Não há ninguém aqui...)^000000";
		close;
	}
	
	// APARIÇÃO DRAMÁTICA
	specialeffect EF_DARKBREATH;
	cutin "merchant_mysterious", 2;
	
	mes "[???]";
	mes "*sussurra das sombras*";
	mes "Pssssiuuu...";
	next;
	
	mes "[???]";
	mes "Você... *olha ao redor*";
	mes "...procura algo... especial?";
	next;
	
	mes "[???]";
	mes "*abre capa revelando itens*";
	mes "Tenho coisas que você...";
	mes "...NÃO encontrará...";
	mes "..em NENHUM outro lugar...";
	next;
	
	switch(select("O que você tem?:Quem é você?:Sair")) {
		case 1:  // Itens
			mes "[???]";
			mes "*sorri misteriosamente*";
			mes "Ah... interessado...";
			next;
			
			mes "[???]";
			mes "Mas PRIMEIRO...";
			mes "...preciso saber...";
			mes "...se posso CONFIAR...";
			next;
			
			mes "[???]";
			mes "Responda: O que você";
			mes "mais deseja?";
			next;
			
			switch(select("Poder:Riqueza:Conhecimento:Vingança")) {
				case 1:  // Poder
					mes "[???]";
					mes "Poder... *ri baixo*";
					mes "Todos querem poder...";
					mes "Mas poucos... MERECEM...";
					break;
				
				case 2:  // Riqueza
					emotion e_cash;
					mes "[???]";
					mes "Riqueza... *balança cabeça*";
					mes "Tão... temporária...";
					mes "Tão... vazia...";
					break;
				
				case 3:  // Conhecimento
					emotion e_omg;
					mes "[???]";
					mes "Conhecimento! *se anima*";
					mes "ISSO sim... é valioso!";
					mes "Você... é sábio...";
					next;
					
					mes "[???]";
					mes "Muito bem...";
					mes "Você MERECE ver...";
					mes "...minha coleção...";
					// Loja especial
					break;
				
				case 4:  // Vingança
					emotion e_gg;
					mes "[???]";
					mes "Vingança... *voz sombria*";
					mes "Cuidado... jovem...";
					mes "Ela consome... a alma...";
					break;
			}
			break;
		
		case 2:  // Identidade
			mes "[???]";
			mes "Quem... sou eu?";
			mes "*ri misteriosamente*";
			next;
			
			mes "[???]";
			mes "Sou... ninguém...";
			mes "Sou... todos...";
			mes "Sou... a sombra...";
			mes "...entre mundos...";
			next;
			
			mes "[???]";
			mes "Já fui... muitas coisas...";
			mes "Mas agora... sou apenas...";
			mes "...um mercador...";
			mes "...das sombras...";
			break;
		
		case 3:  // Sair
			mes "[???]";
			mes "Vá então... *acena*";
			mes "Mas lembre-se...";
			next;
			
			specialeffect EF_TELEPORTATION;
			
			mes "[???]";
			mes "...estarei sempre...";
			mes "...nas sombras...";
			mes "...esperando...";
			mes "*desaparece*";
			break;
	}
	
	cutin "", 255;
	close;
}

// ═══════════════════════════════════════════════════════════
// 5. BOBO DA CORTE - COMEDIANTE IRRITANTE
// ═══════════════════════════════════════════════════════════

prontera,155,140,4	script	Bobo	4_M_SITDOWN	{
	
	emotion e_heh;
	specialeffect2 EF_HIT5;
	
	mes "[Bobo]";
	mes "EI! EI! EI!";
	mes "*pula na sua frente*";
	mes "Quer ouvir uma PIADA?!";
	next;
	
	// Sempre insiste 3 vezes
	.@tries = 0;
	
	while(.@tries < 3) {
		if (select("SIM!:NÃO!") == 2) {
			.@tries++;
			
			switch(.@tries) {
				case 1:
					emotion e_sob;
					mes "[Bobo]";
					mes "Awww! Mas... mas...";
					mes "É ENGRAÇADA! Prometo!";
					next;
					break;
				
				case 2:
					emotion e_sob2;
					mes "[Bobo]";
					mes "POR FAVOOOR! ;__;";
					mes "*olhos de cachorrinho*";
					mes "Só UMA piadinha!";
					next;
					break;
				
				case 3:
					emotion e_ag;
					mes "[Bobo]";
					mes "GRRRR! VOCÊ É CHATO!";
					mes "*joga balde de água*";
					specialeffect2 EF_WATERBALL;
					mes "TOME ISSO!";
					close;
			}
		}
		else {
			break;  // Aceitou
		}
	}
	
	// PIADA!
	emotion e_no1;
	
	mes "[Bobo]";
	mes "ÓTIMO! *esfrega mãos*";
	mes "Presta MUITA atenção!";
	next;
	
	// Piada aleatória
	.@piada = rand(1,5);
	
	switch(.@piada) {
		case 1:
			mes "[Bobo]";
			mes "Por que o Poring";
			mes "não atravessa a rua?";
			next;
			
			mes "^777777(Você espera...)^000000";
			next;
			
			mes "[Bobo]";
			mes "Porque ele PULA!";
			mes "AHAHAHAHA!";
			break;
		
		case 2:
			mes "[Bobo]";
			mes "O que o Healer disse";
			mes "para o guerreiro machucado?";
			next;
			
			mes "^777777(...)^000000";
			next;
			
			mes "[Bobo]";
			mes "'HEAL with it!'";
			mes "HAHAHAHA! Entendeu?!";
			mes "HEAL! DEAL! AHAHA!";
			break;
		
		case 3:
			mes "[Bobo]";
			mes "Knock knock!";
			next;
			
			mes "[" + strcharinfo(0) + "]";
			mes "Quem é?";
			next;
			
			mes "[Bobo]";
			mes "Poring!";
			next;
			
			mes "[" + strcharinfo(0) + "]";
			mes "Poring quem?";
			next;
			
			mes "[Bobo]";
			mes "Poring you later!";
			mes "AHAHAHAHA! *ri muito*";
			break;
	}
	
	emotion e_heh2;
	
	mes "[Bobo]";
	mes "*rolando no chão de rir*";
	mes "AHAHAHAHA!";
	mes "Não é HILÁRIO?!";
	next;
	
	switch(select("Muito engraçado!:...não teve graça:Foi TERRÍVEL")) {
		case 1:  // Gostou
			emotion e_kis2;
			specialeffect2 EF_ANGEL;
			
			mes "[Bobo]";
			mes "VOCÊ É INCRÍVEL!";
			mes "*abraça forte*";
			mes "FINALMENTE alguém que";
			mes "APRECIA meu trabalho!";
			next;
			
			mes "[Bobo]";
			mes "Tome! Meu presente!";
			mes "*entrega item*";
			
			getitem 12016, 1;  // Speed Potion
			
			mes "^00FF00Speed Potion!^000000";
			mes "Para você rir MAIS RÁPIDO!";
			mes "AHAHAHA!";
			break;
		
		case 2:  // Meh
			emotion e_dots;
			
			mes "[Bobo]";
			mes "...";
			mes "Você não tem senso de humor.";
			mes "*murmura: filisteu...*";
			break;
		
		case 3:  // Odiou
			emotion e_sob2;
			specialeffect2 EF_RAIN;
			
			mes "[Bobo]";
			mes "*chora dramaticamente*";
			mes "WAAAAH! ;____;";
			mes "NINGUÉM ME AMA!";
			next;
			
			mes "[Bobo]";
			mes "*soluçando*";
			mes "Eu... *snif* ...só queria...";
			mes "*snif* ...fazer as pessoas...";
			mes "*snif* ...RIREM! ;__;";
			next;
			
			mes "^777777(Você se sente mal...)^000000";
			break;
	}
	
	close;
}
```

---

## 📚 Resumo da Aula

Você dominou:

✅ **7 Pilares da Personalidade** - Voz, maneirismos, quirks, emotions, backstory, relacionamentos, desenvolvimento  
✅ **Padrões de fala únicos** - 6+ estilos diferentes  
✅ **Maneirismos memoráveis** - Tiques que definem  
✅ **Quirks inesquecíveis** - Comportamentos únicos  
✅ **Uso expressivo de emotions** - Mostrar, não dizer  
✅ **Backstories profundas** - História que explica  
✅ **Relacionamentos entre NPCs** - Mundo conectado  
✅ **Arcos de desenvolvimento** - Personagens evoluem  
✅ **5 personalidades completas** - Exemplos práticos  
✅ **Consistência de personagem** - Sempre coerente  

### Checklist de Criação de Personalidade

- [ ] Definir 3-5 traços principais
- [ ] Escolher padrão de fala único
- [ ] Adicionar 2-3 maneirismos
- [ ] Criar 1-2 quirks memoráveis
- [ ] Definir emotions características
- [ ] Escrever backstory (opcional)
- [ ] Criar relacionamentos (opcional)
- [ ] Planejar arco de desenvolvimento (opcional)
- [ ] Testar consistência em múltiplos diálogos
- [ ] Obter feedback de outros players

### Dicas de Ouro

```
1. MENOS É MAIS: 3 traços fortes > 10 fracos
2. CONSISTÊNCIA: Personagem não muda sem razão
3. MOSTRE, NÃO DIGA: Use actions, não exposição
4. SUBTEXTO: O que NÃO é dito importa
5. EVOLUÇÃO: Personagens podem mudar com tempo
6. TESTE: Leia diálogos em voz alta
7. DIVERSIDADE: Evite estereótipos
8. MOTIVAÇÃO: Todo personagem quer ALGO
9. FALHAS: Personagens perfeitos são chatos
10. AMOR: Crie personagens que VOCÊ adora
```

---

**[→ Próxima Aula: PROJETO - NPC Mercador Completo](aula-13-projeto-mercador.md)**

[← Aula Anterior](aula-11-dialogos-dinamicos.md) | [Voltar ao Módulo](README.md)
