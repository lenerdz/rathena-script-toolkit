# Aula 05: Efeitos Especiais em Diálogos

## 🎯 Objetivo da Aula

Dominar o uso de efeitos visuais (`specialeffect`), sonoros (`soundeffect`) e outras técnicas para criar diálogos cinematográficos e imersivos que prendem a atenção do jogador.

**Duração estimada:** 2 horas  
**Nível:** Intermediário  
**Pré-requisito:** Aulas 01-04

---

## 📖 Por Que Efeitos Especiais Importam?

Efeitos transformam diálogos **estáticos** em experiências **dinâmicas**!

### Analogia do Mundo Real

```
TEATRO vs CINEMA:

TEATRO:                    CINEMA:
├─ Cenário fixo           ├─ Efeitos visuais
├─ Apenas atores          ├─ CGI, explosões
├─ Som ambiente           ├─ Trilha sonora
└─ Limitado               └─ Ilimitado

DIÁLOGO SIMPLES:           COM EFEITOS:
"Você foi curado"         ✨ "Você foi curado" + luz verde
"Explosion!"              💥 "Explosion!" + efeito visual
"Level up!"               🎉 "Level up!" + som + efeito
```

**Efeitos** = Feedback visual/sonoro = Experiência memorable!

---

## 💡 Comando `specialeffect` - Efeitos no NPC

### Sintaxe

```javascript
specialeffect EF_<nome>;                // No NPC
specialeffect EF_<nome>, AREA, "<npc>"; // Em NPC específico
```

### O Que Faz

**Exibe um efeito visual** que aparece **uma vez** na posição do NPC.

```
    ✨ ← Efeito visual
   [NPC]
    │││
```

**Diferença de emotion:**
- **emotion** = Ícone que fica um tempo (expressão)
- **specialeffect** = Animação que toca e some (ação)

---

## 🎨 Categorias de Efeitos Visuais

### 1. Cura e Buffs

```javascript
EF_HEAL            // ✨ Luz verde de cura
EF_BLESSING        // 🌟 Blessing dourado
EF_INCAGILITY      // 💨 Increase AGI azul
EF_MAGNIFICAT      // ✨ Magnificat brilhante
EF_GLORIA          // 🌟 Gloria divina
EF_ANGELUS         // 👼 Angelus (asas)
EF_IMPOSITIO       // 📿 Impositio Manus
```

**Exemplo - Healer:**

```javascript
prontera,150,150,4	script	Healer	1_F_PRIEST	{
	
	mes "[Healer]";
	mes "Precisa de cura?";
	next;
	
	if (select("Sim:Não") == 1) {
		mes "[Healer]";
		mes "Que a luz te cure...";
		next;
		
		// Efeito de cura verde
		specialeffect2 EF_HEAL;
		percentheal 100, 100;
		
		mes "[Healer]";
		mes "^00FF00Curado!^000000";
		close;
	}
	
	close;
}
```

### 2. Magia e Elementos

```javascript
// FOGO
EF_FIREWALL        // 🔥 Parede de fogo
EF_FIREBALL        // 🔥 Bola de fogo
EF_METEOR          // ☄️ Meteoro

// GELO
EF_COLDBOLT        // ❄️ Cold Bolt
EF_FROSTDIVER      // 🧊 Frost Diver
EF_FREEZING        // 🥶 Congelamento

// RAIO
EF_LIGHTBOLT       // ⚡ Lightning Bolt
EF_THUNDERSTORM    // ⛈️ Thunder Storm

// VENTO
EF_EARTHSPIKE      // 🌪️ Earth Spike
EF_HEAVENSDRIVE    // 🌪️ Heavens Drive

// LUZ/SAGRADO
EF_HOLYCROSS       // ✝️ Holy Cross
EF_GRANDCROSS      // ✝️✝️ Grand Cross
EF_TURNUNDEAD      // 👻 Turn Undead

// TREVAS
EF_DARKBREATH      // 💀 Dark Breath
EF_DARKNESS        // 🌑 Darkness
```

**Exemplo - Mago Elemental:**

```javascript
prontera,150,150,4	script	Mago Elemental	4_M_WIZARD	{
	
	mes "[Mago]";
	mes "Qual elemento deseja ver?";
	next;
	
	switch(select("Fogo:Gelo:Raio:Vento")) {
		case 1:  // Fogo
			mes "[Mago]";
			mes "^FF0000Invoco o poder do fogo!^000000";
			
			specialeffect EF_FIREWALL, AREA, strnpcinfo(0);
			sleep2 1000;
			specialeffect EF_FIREBALL, AREA, strnpcinfo(0);
			break;
		
		case 2:  // Gelo
			mes "[Mago]";
			mes "^0000FFCongele!^000000";
			
			specialeffect EF_COLDBOLT, AREA, strnpcinfo(0);
			sleep2 1000;
			specialeffect EF_FROSTDIVER, AREA, strnpcinfo(0);
			break;
		
		case 3:  // Raio
			mes "[Mago]";
			mes "^FFD700Poder do trovão!^000000";
			
			specialeffect EF_LIGHTBOLT, AREA, strnpcinfo(0);
			sleep2 1000;
			specialeffect EF_THUNDERSTORM, AREA, strnpcinfo(0);
			break;
		
		case 4:  // Vento
			mes "[Mago]";
			mes "^00FF00Ventos da terra!^000000";
			
			specialeffect EF_EARTHSPIKE, AREA, strnpcinfo(0);
			break;
	}
	
	next;
	mes "[Mago]";
	mes "Impressionante, não?";
	close;
}
```

### 3. Combate e Impacto

```javascript
EF_HIT1, EF_HIT2, EF_HIT3    // 💥 Impacto físico
EF_HIT4, EF_HIT5, EF_HIT6    // 💥 Mais variações

EF_ENTRY             // ⚔️ Entrada em combate
EF_EXIT              // 🚪 Saída
EF_WARP              // 🌀 Teleporte
EF_ENHANCE           // ⬆️ Melhoria/Upgrade

EF_REPAIRWEAPON      // 🔨 Reparar arma
EF_CRASHEARTH        // 💥 Crash Earth
EF_BRANDISH          // ⚔️ Brandish
```

**Exemplo - Arena de Combate:**

```javascript
mes "[Anunciador]";
mes "LUTA 1!";

specialeffect EF_ENTRY;
sleep2 500;

mes "[Anunciador]";
mes "ATAQUE!";

specialeffect EF_HIT5;
sleep2 500;
specialeffect EF_HIT6;
next;

mes "[Anunciador]";
mes "NOCAUTE!";

specialeffect EF_CRASHEARTH;
close;
```

### 4. Especiais e Eventos

```javascript
EF_LEVEL99          // 🎉 Level up / Comemoração
EF_LEVEL99_2        // 🎊 Level up alternativo
EF_PORTAL           // 🌀 Portal mágico
EF_CONE             // 📍 Cone de luz (marcador)
EF_STEAL            // 💰 Roubar/Pegar item
EF_ENHANCE          // ✨ Melhoria/Brilho

EF_COIN             // 💰 Moeda
EF_ENDURE           // 🛡️ Endure (escudo)
EF_MAGNUMBREAK      // 💥 Magnum Break
EF_RECOVERY         // 💚 Recuperação

EF_TELEPORTATION    // ✨ Teleporte brilhante
EF_ASPERSIO         // 💧 Aspersio (água benta)
EF_LEXAETERNA       // ⭐ Lex Aeterna
```

**Exemplo - Level Up Event:**

```javascript
mes "[Sistema]";
mes "Parabéns!";

specialeffect2 EF_LEVEL99;
soundeffect "_joblvup.wav", 0;

mes "[Sistema]";
mes "^FFD700VOCÊ SUBIU DE LEVEL!^000000";

BaseLevel++;
StatusPoint += 5;

close;
```

---

## 💡 `specialeffect2` - Efeitos no Jogador

### Diferença Fundamental

```javascript
specialeffect EF_HEAL;   // Efeito no NPC
specialeffect2 EF_HEAL;  // Efeito no JOGADOR
```

**Quando usar cada um:**

```
specialeffect:           specialeffect2:
- Efeito no cenário     - Efeito no player
- NPC fazendo magia     - Player recebendo
- Decoração             - Feedback direto
```

**Exemplo comparativo:**

```javascript
mes "[Mago]";
mes "Vou te dar poder!";

// Mago conjura (efeito nele)
specialeffect EF_MAGNIFICAT;
next;

mes "[Mago]";
mes "Receba!";

// Player recebe (efeito nele)
specialeffect2 EF_BLESSING;
sc_start SC_BLESSING, 300000, 10;

mes "[Mago]";
mes "Poder concedido!";
close;
```

---

## 🔊 Comando `soundeffect` - Efeitos Sonoros

### Sintaxe

```javascript
soundeffect "arquivo.wav", tipo;

// Tipos:
0 = Apenas para o player
1 = Para área
```

### Sons Comuns do RO

```javascript
// SISTEMA
"_joblvup.wav"       // Level up!
"_baselvup.wav"      // Base level up
"_lvup.wav"          // Level up genérico

// REFINE
"_re01.wav"          // Refine sucesso
"_re02.wav"          // Refine falha
"_re03.wav"          // Refine crítico

// ITENS/DINHEIRO
"_kaching.wav"       // Dinheiro/Moeda
"_chest_open.wav"    // Baú abrindo
"_suiton.wav"        // Som de água

// EMOCIONAIS
"_lullaby.wav"       // Música suave
"_scream4.wav"       // Grito
"_curse.wav"         // Maldição

// COMBATE
"_hit.wav"           // Impacto
"_miss.wav"          // Erro
```

**Exemplo - Sistema de Upgrade:**

```javascript
mes "[Ferreiro]";
mes "Vou tentar refinar sua arma...";
next;

mes "[Ferreiro]";
mes "^FFD700*Martela*^000000";

specialeffect2 EF_REPAIRWEAPON;
sleep2 1000;

.@chance = rand(1,100);

if (.@chance > 50) {
	// SUCESSO
	soundeffect "_re01.wav", 0;
	specialeffect2 EF_ENHANCE;
	
	mes "[Ferreiro]";
	mes "^00FF00SUCESSO!^000000";
	mes "Arma refinada!";
} else {
	// FALHA
	soundeffect "_re02.wav", 0;
	specialeffect2 EF_SUI_EXPLOSION;
	
	mes "[Ferreiro]";
	mes "^FF0000FALHOU!^000000";
	mes "A arma quebrou...";
}

close;
```

---

## 🎬 Técnicas Cinematográficas Avançadas

### 1. Sequência com Timing

```javascript
mes "[Boss]";
mes "VOCÊS OUSAM ME DESAFIAR?";

specialeffect EF_GRANDCROSS;
soundeffect "_scream4.wav", 0;
sleep2 1000;

specialeffect EF_EARTHQUAKE;
sleep2 500;

specialeffect EF_DARKBREATH;
sleep2 500;

mes "[Boss]";
mes "MORRAM!";

specialeffect2 EF_HIT6;
close;
```

### 2. Ritual Mágico

```javascript
mes "[Sacerdotisa]";
mes "Vou invocar o poder divino...";
next;

mes "[Sacerdotisa]";
mes "^FFD700*Canta mantra*^000000";

specialeffect EF_GLORIA;
sleep2 1000;

specialeffect EF_ANGELUS;
sleep2 1000;

specialeffect EF_MAGNIFICAT;
sleep2 1000;

mes "[Sacerdotisa]";
mes "^00FF00INVOCAÇÃO COMPLETA!^000000";

specialeffect2 EF_BLESSING;
soundeffect "_lullaby.wav", 0;

close;
```

### 3. Teleporte Dramático

```javascript
mes "[Sábio]";
mes "Vou te levar até lá!";
next;

mes "[Sábio]";
mes "Prepare-se!";

emotion e_bzz;
sleep2 500;

mes "[Sábio]";
mes "^0000FF*Conjura portal*^000000";

specialeffect2 EF_PORTAL;
soundeffect "_suiton.wav", 0;
sleep2 1000;

specialeffect2 EF_TELEPORTATION;

close2;
warp "geffen", 120, 100;
end;
```

---

## 📊 Exemplo Completo: NPC de Quest Cinematográfico

```javascript
//═══════════════════════════════════════════════════════════
// QUEST CINEMATOGRÁFICA - EXEMPLO INTEGRADO
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Guardião Místico	4_M_SAGE_C	{
	
	// ══════ INTRODUÇÃO ══════
	cutin "wizard", 2;
	emotion e_gasp;
	
	mes "[Guardião]";
	mes "Você... pode me ver?";
	next;
	
	mes "[Guardião]";
	mes "Poucos possuem essa visão...";
	
	emotion e_hmm;
	specialeffect EF_MAGNIFICAT;
	next;
	
	// ══════ REVELAÇÃO ══════
	mes "[Guardião]";
	mes "Sou o guardião de um";
	mes "segredo ancestral...";
	
	specialeffect EF_CONE;
	sleep2 500;
	specialeffect EF_GLORIA;
	next;
	
	mes "[Guardião]";
	mes "Um poder que pode salvar";
	mes "ou destruir este mundo!";
	
	emotion e_omg;
	specialeffect EF_DARKBREATH;
	next;
	
	// ══════ ESCOLHA ══════
	mes "[Guardião]";
	mes "Você está pronto para";
	mes "conhecer esse poder?";
	next;
	
	if (select("Sim, estou pronto:Não, tenho medo") == 2) {
		emotion e_swt;
		
		mes "[Guardião]";
		mes "Compreendo seu medo...";
		mes "Volte quando estiver pronto.";
		
		cutin "", 255;
		close;
	}
	
	// ══════ ACEITOU ══════
	emotion e_no1;
	specialeffect EF_ENHANCE;
	
	mes "[Guardião]";
	mes "Muito bem! Sua coragem";
	mes "será recompensada!";
	next;
	
	// ══════ RITUAL ══════
	mes "[Guardião]";
	mes "^FFD700Feche os olhos...^000000";
	
	specialeffect EF_GLORIA;
	sleep2 1000;
	
	mes "[Guardião]";
	mes "^FFD700Sinta o poder fluir...^000000";
	
	specialeffect2 EF_MAGNIFICAT;
	soundeffect "_lullaby.wav", 0;
	sleep2 1000;
	
	mes "[Guardião]";
	mes "^FFD700Receba a bênção ancestral!^000000";
	
	specialeffect2 EF_BLESSING;
	specialeffect2 EF_ANGELUS;
	soundeffect "_joblvup.wav", 0;
	sleep2 1000;
	
	// ══════ CONCLUSÃO ══════
	emotion e_thx;
	
	mes "[Guardião]";
	mes "^00FF00Está feito!^000000";
	mes " ";
	mes "Você agora possui o";
	mes "^FFD700Poder Ancestral^000000!";
	next;
	
	// Dar buff permanente
	sc_start SC_BLESSING, 600000, 10;
	sc_start SC_INC_AGI, 600000, 10;
	
	emotion e_lv, getcharid(3);
	
	mes "[Guardião]";
	mes "Use-o sabiamente...";
	mes "E proteja este mundo!";
	
	cutin "", 255;
	close;
}
```

**Análise do exemplo:**
- ✅ Cutin para estabelecer presença
- ✅ Emotions sincronizadas
- ✅ Efeitos visuais progressivos
- ✅ Sons em momentos-chave
- ✅ Timing com sleep2
- ✅ Feedback no player
- ✅ Narrativa cinematográfica

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **specialeffect** - Efeitos no NPC/cenário  
✅ **specialeffect2** - Efeitos no jogador  
✅ **100+ efeitos visuais** - Cura, magia, combate  
✅ **soundeffect** - Sons e música  
✅ **sleep2** - Controlar timing  
✅ **Combinações** - Efeitos + sons + emotions  
✅ **Sequências** - Criar cinematics  
✅ **Feedback visual** - Reforçar ações  

### Checklist de Efeitos Profissionais

- [ ] Efeitos combinam com ação?
- [ ] Timing natural (não muito rápido)?
- [ ] Sons reforçam momentos-chave?
- [ ] Não abusa (poluição visual)?
- [ ] Testa performance (lag)?
- [ ] Feedback claro para player?
- [ ] Sequências fazem sentido?

---

## 🔗 Próximos Passos

**Próxima Aula:** Viewpoint - Marcadores no Mapa

Você aprenderá:
- Sistema de viewpoint completo
- Adicionar marcadores no minimapa
- Cores e IDs de marcadores
- Gerenciar múltiplos pontos
- Criar sistema de guia visual
- Integrar com diálogos

**Prepare-se para:** Guiar jogadores visualmente!

---

**[→ Próxima Aula: Viewpoint](aula-06-viewpoint.md)**

[← Aula Anterior](aula-04-emotion-cutin.md) | [Voltar ao Módulo](README.md)
