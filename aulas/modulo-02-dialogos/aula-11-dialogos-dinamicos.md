# Aula 11: Diálogos Dinâmicos por Contexto

## 🎯 Objetivo da Aula

Dominar a criação de diálogos que mudam dinamicamente baseados em **contexto**: horário do dia, localização, clima, party status, guild, level, classe, quest progress, e outros fatores ambientais e sociais, criando NPCs que parecem vivos e atentos ao mundo ao seu redor.

**Duração estimada:** 2-3 horas  
**Nível:** Avançado  
**Pré-requisito:** Aulas 01-10

---

## 📖 Por Que Contexto Importa?

NPCs que respondem ao **contexto** não parecem "robôs com script" - parecem **habitantes reais** de um mundo vivo!

### Analogia do Mundo Real

```
PESSOA SEM CONTEXTO:         PESSOA COM CONTEXTO:
═══════════════════          ═══════════════════

6h da manhã:                 6h da manhã:
"Olá!"                       "Bom dia! Acordou cedo!"

23h da noite:                23h da noite:
"Olá!"                       "Boa noite! Ainda acordado?"

Pessoa sozinha:              Pessoa sozinha:
"Olá!"                       "Olá! Jogando solo hoje?"

Pessoa em grupo:             Pessoa em grupo:
"Olá!"                       "Olá! Bela party que tem aí!"

Level 1:                     Level 1:
"Olá!"                       "Olá, novato! Precisa de ajuda?"

Level 99:                    Level 99:
"Olá!"                       "Olá, veterano! Que honra!"
```

**Contexto** = NPC presta atenção no **MUNDO AO REDOR**!

---

## 💡 Tipos de Contexto

### 1. Contexto Temporal (Tempo)

```javascript
// Horário do dia
.@hour = gettime(3);    // 0-23
.@minute = gettime(2);  // 0-59

// Dia da semana
.@weekday = gettime(4);  // 0=Dom, 1=Seg, ..., 6=Sáb

// Dia do mês
.@day = gettime(5);      // 1-31

// Mês
.@month = gettime(6);    // 1-12

// Ano
.@year = gettime(7);     // ex: 2024
```

**Visualização de Horários:**

```
00h-05h  🌙  Madrugada   "O que faz acordado?"
06h-11h  🌅  Manhã       "Bom dia!"
12h-13h  ☀️  Meio-dia    "Hora do almoço!"
14h-17h  🌤️  Tarde       "Boa tarde!"
18h-20h  🌆  Entardecer  "Está escurecendo..."
21h-23h  🌃  Noite       "Boa noite!"
```

### 2. Contexto Social

```javascript
// Party
.@in_party = (getcharid(1) > 0);  // true/false
.@party_name$ = getpartyname(getcharid(1));

// Guild
.@in_guild = (getcharid(2) > 0);
.@guild_name$ = getguildname(getcharid(2));

// Casamento
.@married = (getpartnerid() > 0);
.@partner$ = getpartnername();

// Amigos online
.@friends = getfriendcount();
```

### 3. Contexto do Jogador

```javascript
// Level
.@base_level = BaseLevel;
.@job_level = JobLevel;

// Classe
.@class = Class;
.@job_name$ = jobname(Class);

// Gênero
.@gender = Sex;  // 0=Feminino, 1=Masculino

// Zeny
.@zeny = Zeny;
```

### 4. Contexto de Localização

```javascript
// Mapa atual
.@map$ = strcharinfo(3);

// Coordenadas
getmapxy(.@map$, .@x, .@y, 0);

// Temperatura (customizado)
if (.@map$ == "ice_dun01") {
	.@temp = -20;  // Frio!
}
else if (.@map$ == "mag_dun01") {
	.@temp = 50;   // Calor!
}
```

### 5. Contexto de Progresso

```javascript
// Quest progress
.@quest_done = #main_quest_state;

// Achievements
.@achievements = #achievement_count;

// Visitas anteriores
.@visits = #npc_visits;

// Última vez que falou
.@last_talk = #npc_last_talk;
.@time_since = gettimetick(2) - .@last_talk;
```

---

## 📊 Exemplo 1: NPC com Contexto Temporal

```javascript
//═══════════════════════════════════════════════════════════
// NPC: INNKEEPER COM CONTEXTO TEMPORAL
// Muda diálogos baseado em hora, dia, mês
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Innkeeper	4_F_KAFRA1	{
	
	// ══════ OBTER CONTEXTO TEMPORAL ══════
	.@hour = gettime(3);      // Hora (0-23)
	.@weekday = gettime(4);   // Dia da semana
	.@day = gettime(5);       // Dia do mês
	.@month = gettime(6);     // Mês
	
	debugmes "Horário: " + .@hour + "h | Dia: " + .@weekday + " | Mês: " + .@month;
	
	// ══════ SAUDAÇÃO BASEADA EM HORÁRIO ══════
	
	if (.@hour >= 0 && .@hour < 6) {
		// MADRUGADA (00h-05h)
		emotion e_omg;
		
		mes "[Innkeeper]";
		mes "✨ *boceja* ✨";
		mes "Você ainda está acordado?";
		mes "Ou já acordou?";
		next;
		
		mes "[Innkeeper]";
		mes "A essa hora... só os";
		mes "aventureiros mais dedicados";
		mes "estão por aí...";
		next;
		
		mes "[Innkeeper]";
		mes "Precisa descansar?";
		mes "Tenho um quarto silencioso...";
	}
	else if (.@hour >= 6 && .@hour < 12) {
		// MANHÃ (06h-11h)
		emotion e_ho;
		specialeffect EF_BLESSING;
		
		mes "[Innkeeper]";
		mes "☀️ ^FFD700Bom dia^000000, " + strcharinfo(0) + "!";
		mes "*sorriso animado*";
		next;
		
		mes "[Innkeeper]";
		mes "Que lindo dia para aventuras!";
		mes "O sol está brilhando!";
		next;
		
		mes "[Innkeeper]";
		mes "Já tomou café da manhã?";
		mes "Tenho pães frescos saindo do forno!";
	}
	else if (.@hour == 12 || .@hour == 13) {
		// MEIO-DIA (12h-13h)
		emotion e_rice;
		
		mes "[Innkeeper]";
		mes "🍽️ Meio-dia!";
		mes "*cheiro de comida no ar*";
		next;
		
		mes "[Innkeeper]";
		mes "Hora do almoço!";
		mes "Está com fome?";
		next;
		
		mes "[Innkeeper]";
		mes "Hoje temos:";
		mes "• Ensopado de Poring";
		mes "• Assado de Fabrem";
		mes "• Torta de maçã";
	}
	else if (.@hour >= 14 && .@hour < 18) {
		// TARDE (14h-17h)
		emotion e_ok;
		
		mes "[Innkeeper]";
		mes "🌤️ Boa tarde!";
		mes "A taverna está calma agora...";
		next;
		
		mes "[Innkeeper]";
		mes "Quer sentar e conversar?";
		mes "Ou prefere explorar?";
	}
	else if (.@hour >= 18 && .@hour < 21) {
		// ENTARDECER (18h-20h)
		emotion e_dots;
		
		mes "[Innkeeper]";
		mes "🌆 Boa tarde/noite!";
		mes "O sol está se pondo...";
		next;
		
		mes "[Innkeeper]";
		mes "Logo a taverna vai encher!";
		mes "Aventureiros voltando de suas jornadas...";
	}
	else {
		// NOITE (21h-23h)
		emotion e_swt2;
		
		mes "[Innkeeper]";
		mes "🌃 Boa noite!";
		mes "*taverna barulhenta ao fundo*";
		next;
		
		mes "[Innkeeper]";
		mes "A noite é quando a taverna";
		mes "realmente ganha vida!";
		mes "Histórias, músicas, risadas...";
	}
	
	next;
	
	// ══════ DIÁLOGO BASEADO EM DIA DA SEMANA ══════
	
	switch (.@weekday) {
		case 0:  // Domingo
			mes "[Innkeeper]";
			mes "É domingo! Dia de descanso!";
			mes "Tire o dia de folga, aventureiro!";
			break;
		
		case 1:  // Segunda
			emotion e_sob;
			mes "[Innkeeper]";
			mes "*suspira*";
			mes "Segunda-feira... começo de semana...";
			mes "Mas você parece animado!";
			break;
		
		case 5:  // Sexta
			emotion e_no1;
			mes "[Innkeeper]";
			mes "SEXTOU!";
			mes "Fim de semana chegando!";
			mes "Hoje vai ter festa na taverna!";
			break;
		
		case 6:  // Sábado
			mes "[Innkeeper]";
			mes "Sábado! A taverna está lotada!";
			mes "*barulho de comemoração*";
			break;
		
		default:  // Terça a Quinta
			mes "[Innkeeper]";
			mes "Dia de semana... movimento normal.";
			break;
	}
	
	next;
	
	// ══════ EVENTOS ESPECIAIS POR MÊS ══════
	
	if (.@month == 12 && .@day >= 20) {
		// NATAL
		emotion e_lv;
		specialeffect EF_BLESSING;
		
		mes "[Innkeeper]";
		mes "🎄 ^FF0000Feliz Natal^000000!";
		mes "A pousada está decorada!";
		mes "*luzes e enfeites por todo lado*";
		next;
		
		mes "[Innkeeper]";
		mes "Tenho quentão e rabanada!";
		mes "Quer experimentar? (^00FF00GRÁTIS^000000)";
		next;
		
		if (select("Sim!:Não, obrigado") == 1) {
			specialeffect2 EF_FOOD01;
			sc_start SC_BLESSING, 600000, 10;
			sc_start SC_INC_AGI, 600000, 10;
			
			mes "[Innkeeper]";
			mes "Feliz Natal! 🎄";
			mes " ";
			mes "^00FF00Buff de Natal aplicado!^000000";
			mes "• Blessing Lv10 (10 min)";
			mes "• AGI +10 (10 min)";
		}
	}
	else if (.@month == 10 && .@day >= 25) {
		// HALLOWEEN
		emotion e_gg;
		specialeffect EF_POKJUK;
		
		mes "[Innkeeper]";
		mes "🎃 ^FF8800Feliz Halloween^000000!";
		mes "*decorações assustadoras*";
		mes "Boo! Te assustei?";
		next;
		
		mes "[Innkeeper]";
		mes "Travessuras ou gostosuras?";
		// Mini-event aqui
	}
	else if (.@month == 2 && .@day == 14) {
		// DIA DOS NAMORADOS
		emotion e_kis;
		specialeffect EF_HEARTCASTING;
		
		mes "[Innkeeper]";
		mes "💕 ^FF0088Feliz Dia dos Namorados^000000!";
		
		if (getpartnerid() > 0) {
			mes "Ah! Você é casado(a)!";
			mes "Trouxe seu amor hoje? ♥";
		} else {
			mes "Procurando alguém especial?";
			mes "A taverna é um ótimo lugar!";
		}
	}
	
	close;
}
```

---

## 📊 Exemplo 2: NPC com Contexto Social

```javascript
//═══════════════════════════════════════════════════════════
// NPC: MENTOR COM CONTEXTO SOCIAL
// Reage a party, guild, level, classe
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Mentor	4_M_SAGE_C	{
	
	// ══════ OBTER CONTEXTO SOCIAL ══════
	.@in_party = (getcharid(1) > 0);
	.@in_guild = (getcharid(2) > 0);
	.@party_name$ = getpartyname(getcharid(1));
	.@guild_name$ = getguildname(getcharid(2));
	.@job_name$ = jobname(Class);
	.@married = (getpartnerid() > 0);
	.@partner$ = getpartnername();
	
	// ══════ SAUDAÇÃO BASEADA EM CONTEXTO ══════
	
	mes "[Mentor]";
	mes "Ah, " + strcharinfo(0) + "!";
	mes "Um " + .@job_name$ + "!";
	next;
	
	// ══════ REAÇÃO A PARTY ══════
	if (.@in_party) {
		emotion e_ho;
		
		mes "[Mentor]";
		mes "Vejo que está em party!";
		mes "^00FF00[" + .@party_name$ + "]^000000";
		next;
		
		// Contar membros
		getpartymember getcharid(1);
		.@members = $@partymembercount;
		
		mes "[Mentor]";
		
		if (.@members == 2) {
			mes "Party dupla! Ótimo para";
			mes "dungeons de dificuldade média!";
		}
		else if (.@members >= 3 && .@members <= 5) {
			mes "Party de " + .@members + " membros!";
			mes "Tamanho ideal para a maioria";
			mes "dos conteúdos!";
		}
		else if (.@members >= 6) {
			mes "Party grande com " + .@members + " membros!";
			mes "Prontos para um raid?";
		}
		
		next;
		
		// Dica baseada em party
		mes "[Mentor]";
		mes "^FFD700Dica para Party:^000000";
		mes "Dungeons de grupo dão";
		mes "+50% EXP quando em party!";
		mes "Aproveitem!";
		next;
	}
	else {
		// SOLO
		mes "[Mentor]";
		mes "Jogando solo hoje?";
		next;
		
		if (BaseLevel < 50) {
			mes "[Mentor]";
			mes "Em níveis baixos, jogar";
			mes "em party pode ser mais rápido!";
			mes "Já pensou em procurar um grupo?";
		}
		else {
			mes "[Mentor]";
			mes "Às vezes é bom jogar sozinho...";
			mes "Mais tranquilo, no seu ritmo.";
		}
		
		next;
	}
	
	// ══════ REAÇÃO A GUILD ══════
	if (.@in_guild) {
		emotion e_no1;
		
		mes "[Mentor]";
		mes "Você faz parte da guild";
		mes "^0000FF<" + .@guild_name$ + ">^000000!";
		next;
		
		mes "[Mentor]";
		mes "Guilds são essenciais para:";
		mes "• Guild vs Guild (GvG)";
		mes "• War of Emperium (WoE)";
		mes "• Guild Dungeons";
		mes "• Suporte mútuo";
		next;
		
		// Verificar posição na guild
		.@guild_position = getguildmaster(getcharid(2));
		
		if (strcharinfo(0) == .@guild_position$) {
			emotion e_omg;
			mes "[Mentor]";
			mes "Espere... VOCÊ É O MESTRE!";
			mes "Que honra falar com a liderança!";
		}
	}
	else {
		mes "[Mentor]";
		mes "Você ainda não está em uma guild...";
		next;
		
		if (BaseLevel >= 30) {
			mes "[Mentor]";
			mes "Com Level " + BaseLevel + ",";
			mes "já está pronto para entrar em uma!";
			mes "Guilds oferecem muitos benefícios!";
		}
	}
	
	next;
	
	// ══════ REAÇÃO A CASAMENTO ══════
	if (.@married) {
		emotion e_kis2;
		specialeffect2 EF_HEARTCASTING;
		
		mes "[Mentor]";
		mes "Ah! Você é casado(a)!";
		mes "Seu par: ^FF0088" + .@partner$ + "^000000 ♥";
		next;
		
		mes "[Mentor]";
		mes "O amor é lindo!";
		mes "Casais ganham bônus especiais";
		mes "quando jogam juntos!";
		next;
	}
	
	// ══════ REAÇÃO A LEVEL ══════
	if (BaseLevel < 20) {
		// NOVATO
		emotion e_ok;
		
		mes "[Mentor]";
		mes "Você é novato! (Lv " + BaseLevel + ")";
		mes "Precisa de ajuda?";
		next;
		
		mes "[Mentor]";
		mes "Posso te dar algumas dicas:";
		next;
		
		switch(select("Onde upar?:Como ganhar Zeny?:Quests iniciantes:Não preciso")) {
			case 1:
				mes "[Mentor]";
				mes "^00FF00Locais para Lv 1-20:^000000";
				mes "• Poring (prt_fild08)";
				mes "• Lunatic (prt_fild01)";
				mes "• Fabre (prt_fild02)";
				break;
			
			case 2:
				mes "[Mentor]";
				mes "^FFD700Como ganhar Zeny:^000000";
				mes "• Vender drops de monstros";
				mes "• Completar quests";
				mes "• Coletar itens raros";
				break;
			
			case 3:
				mes "[Mentor]";
				mes "^0000FFQuests iniciantes:^000000";
				mes "• Tutorial Quest (Novice)";
				mes "• Poring Quest (fácil)";
				mes "• Delivery Quest (rápida)";
				break;
		}
	}
	else if (BaseLevel >= 20 && BaseLevel < 50) {
		// INTERMEDIÁRIO
		mes "[Mentor]";
		mes "Level " + BaseLevel + "! Progredindo bem!";
		next;
		
		mes "[Mentor]";
		mes "Já pensou em fazer a quest";
		mes "de mudança de classe?";
		
		if (Class == Job_Novice) {
			mes " ";
			mes "^FFD700Você ainda é Novice!^000000";
			mes "Com Level " + BaseLevel + ", já pode";
			mes "virar uma classe 1-1!";
		}
	}
	else if (BaseLevel >= 50 && BaseLevel < 99) {
		// AVANÇADO
		emotion e_no1;
		
		mes "[Mentor]";
		mes "Level " + BaseLevel + "!";
		mes "Você é experiente!";
		next;
		
		mes "[Mentor]";
		mes "Nesse nível, você pode:";
		mes "• Dungeons intermediários";
		mes "• MVP solo (alguns)";
		mes "• PvP competitivo";
		mes "• WoE (War of Emperium)";
	}
	else {
		// MÁXIMO/VETERANO
		emotion e_omg;
		specialeffect2 EF_ANGEL;
		
		mes "[Mentor]";
		mes "^FFD700LEVEL " + BaseLevel + "!^000000";
		mes "Você é um VETERANO!";
		next;
		
		mes "[Mentor]";
		mes "Não tenho nada a ensinar...";
		mes "VOCÊ deveria me ensinar!";
		next;
		
		mes "[Mentor]";
		mes "Obrigado por dedicar tanto";
		mes "tempo ao jogo!";
	}
	
	close;
}
```

---

## 📊 Exemplo 3: Sistema Completo de Contexto Múltiplo

```javascript
//═══════════════════════════════════════════════════════════
// NPC: GUIA TURÍSTICO CONTEXTUAL COMPLETO
// Combina TODOS os tipos de contexto
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Guia Turístico	4_F_TELEPORTER	{
	
	// ══════════════════════════════════════════════════════
	// COLETAR TODOS OS CONTEXTOS
	// ══════════════════════════════════════════════════════
	
	// TEMPORAL
	.@hour = gettime(3);
	.@weekday = gettime(4);
	.@month = gettime(6);
	
	// SOCIAL
	.@in_party = (getcharid(1) > 0);
	.@in_guild = (getcharid(2) > 0);
	.@married = (getpartnerid() > 0);
	
	// JOGADOR
	.@level = BaseLevel;
	.@job$ = jobname(Class);
	.@zeny = Zeny;
	
	// PROGRESSO
	.@visits = #guide_visits;
	.@last_visit = #guide_last_visit;
	.@time_since = gettimetick(2) - .@last_visit;
	
	// ══════════════════════════════════════════════════════
	// SAUDAÇÃO CONTEXTUAL COMPLEXA
	// ══════════════════════════════════════════════════════
	
	// Primeira visita vs retorno
	if (.@visits == 0) {
		// PRIMEIRA VEZ
		emotion e_ho;
		
		mes "[Guia Turístico]";
		mes "Olá! Primeira vez em Prontera?";
		mes "Seja bem-vindo(a)!";
		next;
		
		mes "[Guia Turístico]";
		mes "Sou o Guia Turístico oficial!";
		mes "Posso te mostrar a cidade!";
		next;
		
		#guide_visits = 1;
		#guide_last_visit = gettimetick(2);
	}
	else {
		// JÁ VISITOU ANTES
		
		// Saudação baseada em tempo desde última visita
		if (.@time_since < 3600) {
			// Menos de 1 hora
			mes "[Guia Turístico]";
			mes "Ah! Você de novo!";
			mes "Esqueceu algo?";
		}
		else if (.@time_since < 86400) {
			// Menos de 1 dia
			mes "[Guia Turístico]";
			mes "Olá novamente!";
			mes "Voltou para outro tour?";
		}
		else if (.@time_since < 604800) {
			// Menos de 1 semana
			mes "[Guia Turístico]";
			mes "Olá! Faz alguns dias!";
			mes "Como tem passado?";
		}
		else {
			// Mais de 1 semana
			emotion e_omg;
			mes "[Guia Turístico]";
			mes "Quanto tempo!";
			mes "Já faz semanas!";
			mes "Sentimos sua falta!";
		}
		
		next;
		
		#guide_visits++;
		#guide_last_visit = gettimetick(2);
		
		mes "[Guia Turístico]";
		mes "Esta é sua visita #" + .@visits;
	}
	
	next;
	
	// ══════ SAUDAÇÃO BASEADA EM HORÁRIO ══════
	mes "[Guia Turístico]";
	
	if (.@hour < 6) {
		mes "Visitando a cidade de madrugada?";
		mes "A cidade está tranquila...";
	}
	else if (.@hour < 12) {
		mes "Linda manhã para um tour!";
	}
	else if (.@hour < 18) {
		mes "Ótima tarde para explorar!";
	}
	else {
		mes "A cidade à noite é linda!";
		mes "Tudo iluminado...";
	}
	
	next;
	
	// ══════ OBSERVAÇÃO DE CONTEXTO SOCIAL ══════
	if (.@in_party) {
		getpartymember getcharid(1);
		.@members = $@partymembercount;
		
		mes "[Guia Turístico]";
		mes "Vejo que está com amigos!";
		mes "(" + .@members + " pessoas na party)";
		mes " ";
		mes "Querem um tour em grupo?";
		mes "É mais divertido!";
		next;
	}
	
	if (.@married) {
		emotion e_kis;
		mes "[Guia Turístico]";
		mes "Ah! Você é casado(a)!";
		mes "Tour romântico pela cidade?";
		next;
	}
	
	// ══════ MENU CONTEXTUAL ══════
	mes "[Guia Turístico]";
	mes "O que gostaria de ver?";
	next;
	
	// Menu dinâmico baseado em level
	.@menu$ = "Tour completo da cidade";
	
	if (.@level < 20) {
		.@menu$ += ":Áreas para iniciantes";
	}
	
	if (.@level >= 50) {
		.@menu$ += ":Locais avançados";
	}
	
	if (.@in_guild) {
		.@menu$ += ":Guild Hall";
	}
	
	if (.@married) {
		.@menu$ += ":Locais românticos ♥";
	}
	
	.@menu$ += ":Voltar";
	
	switch(select(.@menu$)) {
		case 1:  // Tour completo
			callsub(S_FullTour);
			break;
		
		// Outros casos baseados no menu dinâmico
		// ...
	}
	
	close;

S_FullTour:
	mes "[Guia Turístico]";
	mes "Tour completo iniciando!";
	// Implementar tour
	return;
}
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **5 tipos de contexto** - Temporal, social, jogador, localização, progresso  
✅ **Horários dinâmicos** - 6 períodos do dia  
✅ **Dias especiais** - Fins de semana, feriados  
✅ **Eventos sazonais** - Natal, Halloween, etc  
✅ **Contexto social** - Party, guild, casamento  
✅ **Reação a level** - Novato vs veterano  
✅ **Reação a classe** - Cada job é único  
✅ **Histórico de visitas** - NPCs lembram  
✅ **Tempo desde última visita** - Memória temporal  
✅ **Menus dinâmicos** - Mudam com contexto  
✅ **Combinação de contextos** - Sistema completo  

### Checklist de Diálogos Contextuais

- [ ] Horário do dia implementado
- [ ] Dias da semana considerados
- [ ] Eventos sazonais (opcional)
- [ ] Party status verificado
- [ ] Guild status verificado
- [ ] Level do jogador considerado
- [ ] Classe do jogador reconhecida
- [ ] Histórico de visitas rastreado
- [ ] Tempo desde última visita calculado
- [ ] Menus adaptam ao contexto
- [ ] Múltiplos contextos combinados

---

**[→ Próxima Aula: Personalidade de NPCs - Criando Personagens Únicos](aula-12-personalidade-npcs.md)**

[← Aula Anterior](aula-10-reputacao-dialogos.md) | [Voltar ao Módulo](README.md)
