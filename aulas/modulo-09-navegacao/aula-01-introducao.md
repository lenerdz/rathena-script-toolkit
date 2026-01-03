# Aula 01: Introdução ao Sistema de Navegação

## 🎯 Objetivo da Aula

Compreender os fundamentos do sistema de navegação em rAthena, incluindo coordenadas, mapas e a importância de um bom design de movimentação.

**Duração estimada:** 45 minutos  
**Nível:** Iniciante

---

## 📖 O que é Navegação em rAthena?

Navegação é como os jogadores se movem pelo seu servidor. Parece simples, mas um bom sistema de navegação pode fazer a diferença entre um servidor frustrante e um servidor agradável de jogar.

### Por que a Navegação é Importante?

Imagine um jogador novo no seu servidor:
- Ele quer ir para a dungeon de Porings
- Não sabe onde fica
- Não sabe o nome do mapa
- Se perde tentando chegar lá

**Resultado:** Frustração e possível abandono do servidor.

**Solução:** Sistema de navegação bem planejado!

---

## 🗺️ Entendendo Mapas e Coordenadas

### Estrutura de um Mapa

Todo mapa em Ragnarok Online tem:

1. **Nome do Mapa**: Identificador único (ex: `prontera`, `geffen`, `pay_dun01`)
2. **Dimensões**: Largura e altura em células
3. **Coordenadas**: Sistema X,Y que vai de 0,0 até largura,altura

```
Mapa: prontera
Dimensões: 400x400
Coordenadas válidas: X(0-400), Y(0-400)
```

### Como Funcionam as Coordenadas?

```
        Y (Norte)
         ↑
         |
    0,400|         prontera
         |
         |
    0,200|      [Centro]
         |
         |
      0,0|________________________→ X (Leste)
         0        200        400
```

**Ponto importante:** 
- X aumenta para a DIREITA (Leste)
- Y aumenta para CIMA (Norte)
- Origem (0,0) fica no canto INFERIOR ESQUERDO

### Exemplo Prático

O centro de Prontera fica aproximadamente em `150,150`:

```javascript
// Teleportar jogador para o centro
warp "prontera", 150, 150;
```

**Por que 150,150?** Porque Prontera tem ~300x300 de área útil, então 150,150 fica no meio.

---

## 🎓 Conceitos Fundamentais

### 1. Warp vs Teleporte

Muita gente confunde, mas há diferenças:

| Warp | Teleporte |
|------|-----------|
| Scripter controla | Jogador controla |
| Instantâneo | Pode ter delay |
| Força movimentação | Jogador pode cancelar |
| Usado em NPCs/Eventos | Usado via skills/itens |

**Nesta aula**: Vamos focar em WARP (controlado por script).

### 2. Tipos de Navegação

#### a) Warp Fixo
Sempre vai para o mesmo lugar:
```javascript
warp "geffen", 120, 100;  // Sempre vai para esta coordenada
```

#### b) Warp Aleatório
Coordenada 0,0 = posição aleatória válida:
```javascript
warp "prontera", 0, 0;  // Spawna em qualquer lugar do mapa
```

#### c) Warp Relativo
Move baseado na posição atual:
```javascript
// Avançar 10 células para frente (conceito, não comando real)
.@x = getmapxy(.@map$, .@x, .@y, 0);
warp .@map$, .@x + 10, .@y;
```

---

## 💡 Por que Você Precisa Entender Isso?

### Cenário Real 1: NPC de Warp Mal Posicionado

```javascript
// RUIM: Warp jogador para dentro de uma parede
prontera,150,150,4	script	Warper	4_M_SAGE_C	{
	warp "geffen", 5, 5;  // Coordenada 5,5 pode estar bloqueada!
	end;
}
```

**Problema:** Jogador fica preso!

**Solução:** Sempre testar coordenadas:
```javascript
prontera,150,150,4	script	Warper	4_M_SAGE_C	{
	warp "geffen", 120, 100;  // Coordenada testada e segura
	end;
}
```

### Cenário Real 2: Falta de Feedback

```javascript
// RUIM: Sem aviso
prontera,150,150,4	script	Warper	4_M_SAGE_C	{
	warp "geffen", 120, 100;
	end;
}
```

**Problema:** Jogador clica, é teleportado sem saber o que aconteceu.

**Solução:** Sempre dar feedback:
```javascript
prontera,150,150,4	script	Warper	4_M_SAGE_C	{
	mes "[Warper]";
	mes "Deseja ir para Geffen?";
	next;
	
	if (select("Sim:Não") == 1) {
		mes "Teleportando...";
		close2;
		warp "geffen", 120, 100;
		end;
	}
	
	mes "Ok, até mais!";
	close;
}
```

---

## 🔍 Explorando o Comando warp

### Sintaxe Básica

```javascript
warp "mapa", x, y;
```

### Parâmetros Explicados

1. **"mapa"**: Nome do mapa de destino
   - Deve estar entre aspas
   - Case-sensitive (maiúsculas/minúsculas importam)
   - Deve existir no servidor
   
2. **x**: Coordenada X (horizontal)
   - Número inteiro
   - 0 = posição aleatória
   - Deve estar dentro dos limites do mapa
   
3. **y**: Coordenada Y (vertical)
   - Número inteiro
   - 0 = posição aleatória
   - Deve estar dentro dos limites do mapa

### Exemplos Comentados

```javascript
// Exemplo 1: Warp fixo para o centro de Prontera
warp "prontera", 150, 150;

// Exemplo 2: Warp aleatório em Geffen
warp "geffen", 0, 0;

// Exemplo 3: Warp para dungeon
warp "pay_dun00", 21, 183;  // Entrada da Pyramid

// Exemplo 4: Warp para PvP
warp "pvp_y_1-1", 0, 0;  // Spawn aleatório em arena PvP
```

---

## ✅ Primeiro Script Prático

Vamos criar seu primeiro NPC de warp com boas práticas:

```javascript
//═══════════════════════════════════════════════════════════
// MEU PRIMEIRO WARPER - TUTORIAL
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Meu Primeiro Warper	4_M_SAGE_C	{
	// Saudação
	mes "[Warper Tutorial]";
	mes "Olá! Sou um NPC de teleporte!";
	mes " ";
	mes "Posso te levar para Geffen.";
	next;
	
	// Explicar o destino
	mes "[Warper Tutorial]";
	mes "Geffen é a cidade dos magos,";
	mes "localizada ao norte de Prontera.";
	mes " ";
	mes "Deseja ir para lá?";
	next;
	
	// Dar escolha ao jogador
	mes "[Warper Tutorial]";
	if (select("Sim, me leve!:Não, obrigado") == 2) {
		mes "Sem problemas!";
		mes "Volte quando quiser viajar.";
		close;
	}
	
	// Confirmar antes de warpar
	mes "[Warper Tutorial]";
	mes "Ótimo! Preparando teleporte...";
	mes " ";
	mes "Você será levado para o";
	mes "centro de Geffen!";
	close2;  // Fecha a janela
	
	// Executar warp
	warp "geffen", 120, 100;
	end;
}
```

### 📝 Análise do Script

Vamos entender cada parte:

**1. Cabeçalho do NPC:**
```javascript
prontera,150,150,4	script	Meu Primeiro Warper	4_M_SAGE_C
```
- `prontera` = mapa onde o NPC está
- `150,150` = posição do NPC
- `4` = direção que o NPC olha
- `Meu Primeiro Warper` = nome que aparece
- `4_M_SAGE_C` = sprite (aparência)

**2. Diálogo Informativo:**
```javascript
mes "[Warper Tutorial]";
mes "Olá! Sou um NPC de teleporte!";
```
- Sempre explique o que o NPC faz
- Use nome entre colchetes para identificar quem fala

**3. Dar Contexto:**
```javascript
mes "Geffen é a cidade dos magos,";
mes "localizada ao norte de Prontera.";
```
- Explique ONDE o jogador vai
- Dê informações úteis sobre o destino

**4. Pedir Confirmação:**
```javascript
if (select("Sim, me leve!:Não, obrigado") == 2) {
```
- SEMPRE dê opção de cancelar
- Use `select()` para escolhas simples

**5. Feedback Antes do Warp:**
```javascript
mes "Ótimo! Preparando teleporte...";
close2;  // Importante: close2 fecha E continua o script
```
- `close2` fecha a janela mas permite o script continuar
- Isso permite executar o `warp` logo depois

**6. Executar Warp:**
```javascript
warp "geffen", 120, 100;
end;
```
- Warp é executado APÓS fechar a janela
- `end;` finaliza o script

---

## ⚠️ Erros Comuns e Como Evitar

### Erro 1: Usar `close` em vez de `close2`

```javascript
// ERRADO:
mes "Teleportando...";
close;  // ❌ Script para aqui!
warp "geffen", 120, 100;  // Nunca é executado
end;

// CORRETO:
mes "Teleportando...";
close2;  // ✅ Fecha E continua
warp "geffen", 120, 100;  // É executado!
end;
```

### Erro 2: Nome de Mapa Errado

```javascript
// ERRADO:
warp "Prontera", 150, 150;  // ❌ "Prontera" com P maiúsculo não existe!

// CORRETO:
warp "prontera", 150, 150;  // ✅ Minúsculo
```

### Erro 3: Coordenadas Inválidas

```javascript
// ERRADO:
warp "prontera", 999, 999;  // ❌ Fora dos limites!

// CORRETO:
warp "prontera", 150, 150;  // ✅ Dentro do mapa
// OU
warp "prontera", 0, 0;      // ✅ Aleatório (sempre seguro)
```

### Erro 4: Não Dar Feedback

```javascript
// RUIM:
prontera,150,150,4	script	Warper	4_M_SAGE_C	{
	warp "geffen", 120, 100;  // ❌ Jogador é teleportado sem saber por quê
	end;
}

// BOM:
prontera,150,150,4	script	Warper	4_M_SAGE_C	{
	mes "[Warper]";
	mes "Indo para Geffen!";
	close2;
	warp "geffen", 120, 100;  // ✅ Jogador sabe o que está acontecendo
	end;
}
```

---

## 🎯 Exercício Prático

**Desafio:** Crie um NPC que teleporte o jogador para 3 cidades diferentes!

**Requisitos:**
1. Ofereça 3 opções: Prontera, Geffen, Payon
2. Explique brevemente cada cidade
3. Peça confirmação antes de teleportar
4. Use coordenadas seguras (centro das cidades)

**Dica de Coordenadas:**
- Prontera: 150, 150
- Geffen: 120, 100
- Payon: 152, 75

Tente fazer sozinho antes de ver a solução na próxima aula!

---

## 📚 Resumo da Aula

Nesta aula você aprendeu:

✅ O que é navegação e por que é importante  
✅ Como funcionam coordenadas de mapa (sistema X,Y)  
✅ Diferença entre warp e teleporte  
✅ Sintaxe do comando `warp`  
✅ Importância de `close2` vs `close`  
✅ Boas práticas: feedback, confirmação, coordenadas válidas  
✅ Erros comuns e como evitá-los  

---

## 🔜 Próxima Aula

Na próxima aula, vamos aprender sobre **Warpers com Menu**, onde você criará NPCs que oferecem múltiplos destinos de forma organizada!

**Preview:** Você vai aprender a criar menus elegantes, organizar destinos por categoria, e até cobrar taxa de teleporte!

---

## 💭 Reflita

Antes de prosseguir, pense em:
- Quantos warpers você precisa no seu servidor?
- Onde eles devem estar localizados?
- Quais destinos são mais importantes para novos jogadores?
- Como tornar a navegação intuitiva?

Um bom sistema de navegação pode ser o diferencial do seu servidor! 🚀

---

**[→ Próxima Aula: Warpers com Menu](aula-02-warper-menu.md)**

[Voltar ao Módulo](README.md)

