# Aula 05: Savepoint e Sistema de Retorno

## 🎯 Objetivo da Aula

Compreender e implementar o sistema de savepoint (ponto de salvamento) e comandos de retorno, essenciais para experiência do jogador.

**Duração estimada:** 1 hora  
**Nível:** Intermediário

---

## 📖 O que é Savepoint?

**Savepoint** é o local onde o jogador "reaparece" quando:
- Morre em combate
- Usa item Butterfly Wing
- Usa comando `@go 0` (se permitido)
- Logout e login novamente (em alguns servidores)

### Por que Savepoint é Importante?

Imagine estes cenários:

**Sem Sistema de Save:**
- Jogador explora dungeon longe
- Morre para um boss
- Reaparece... onde? (bug!)

**Com Sistema de Save:**
- Jogador salva em Prontera
- Morre na dungeon
- Volta para Prontera (seguro!)

**O savepoint é o "checkpoint" do jogo!**

---

## 💾 Comando Básico: `savepoint`

### Sintaxe:

```javascript
savepoint "mapa", x, y;
```

**Função:** Define onde o jogador vai reaparecer.

### Exemplo Simples:

```javascript
prontera,150,150,4	script	Save Point	4_M_SAGE_C	{
	mes "[Save Point]";
	mes "Deseja salvar sua localização?";
	next;
	
	if (select("Sim:Não") == 1) {
		// Salvar em Prontera
		savepoint "prontera", 150, 150;
		
		mes "[Save Point]";
		mes "Localização salva!";
		mes " ";
		mes "Se você morrer, retornará";
		mes "para este ponto.";
	}
	
	close;
}
```

**O que acontece:**
1. Jogador clica no NPC
2. Confirma que quer salvar
3. Savepoint é definido para Prontera 150,150
4. Ao morrer, reaparece ali!

---

## 🎓 Como Funciona Internamente?

Quando você usa `savepoint`, o servidor salva 3 informações na conta do jogador:

```
last_map: "prontera"
last_x: 150
last_y: 150
```

Essas informações são **permanentes** (salvam no banco de dados).

### Visualização:

```
Jogador explora mundo
         ↓
   Salva em Prontera (savepoint)
         ↓
   Vai para Dungeon perigosa
         ↓
      Morre! ☠️
         ↓
   Sistema lê: last_map, last_x, last_y
         ↓
   Respawn em Prontera!
```

---

## 🏥 NPC de Save Estratégico

Vamos criar um NPC de save que explica tudo ao jogador:

```javascript
//═══════════════════════════════════════════════════════════
// NPC DE SAVE POINT EXPLICATIVO
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Assistente de Save	4_F_SISTER	{
	
	mes "[Assistente de Save]";
	mes "Olá! Sou responsável por";
	mes "gerenciar seu ^0000FFSave Point^000000.";
	next;
	
	// Explicar o conceito
	mes "[Assistente de Save]";
	mes "^0000FFSave Point^000000 é o local onde";
	mes "você retorna quando:";
	mes " ";
	mes "• ^FF0000Morre em combate^000000";
	mes "• Usa ^0080FFButterfly Wing^000000";
	mes "• Faz logout (em alguns casos)";
	next;
	
	// Verificar save atual
	mes "[Assistente de Save]";
	mes "Quer ver seu save atual?";
	next;
	
	if (select("Sim:Não") == 1) {
		// Obter save atual
		.@save_map$ = getsavepoint(0);
		.@save_x = getsavepoint(1);
		.@save_y = getsavepoint(2);
		
		mes "[Assistente de Save]";
		mes "^00FF00Save Point Atual:^000000";
		mes "━━━━━━━━━━━━━━━━━━━━";
		mes "Mapa: ^0000FF" + .@save_map$ + "^000000";
		mes "Coordenadas: ^0000FF" + .@save_x + ", " + .@save_y + "^000000";
		next;
	}
	
	// Oferecer para salvar aqui
	mes "[Assistente de Save]";
	mes "Deseja salvar aqui em Prontera?";
	mes " ";
	mes "Local seguro e central!";
	next;
	
	if (select("Sim, salvar:Não") == 1) {
		savepoint "prontera", 150, 150;
		
		mes "[Assistente de Save]";
		mes "✓ Save Point definido!";
		mes " ";
		mes "Agora você retornará aqui";
		mes "caso algo aconteça.";
		mes " ";
		mes "Boa aventura!";
	} else {
		mes "[Assistente de Save]";
		mes "Ok! Seu save anterior";
		mes "permanece inalterado.";
	}
	
	close;
}
```

**Novidade:** Comando `getsavepoint()`!

---

## 🔍 Comando `getsavepoint()`

Permite **ler** o savepoint atual do jogador.

### Sintaxe:

```javascript
getsavepoint(tipo);
```

**Tipos:**
- `0` = Nome do mapa (string)
- `1` = Coordenada X (int)
- `2` = Coordenada Y (int)

### Exemplo Completo:

```javascript
prontera,155,150,4	script	Info de Save	4_M_SAGE_C	{
	// Ler informações
	.@map$ = getsavepoint(0);
	.@x = getsavepoint(1);
	.@y = getsavepoint(2);
	
	mes "[Info de Save]";
	mes "Seu Save Point:";
	mes " ";
	mes "Mapa: " + .@map$;
	mes "X: " + .@x;
	mes "Y: " + .@y;
	mes " ";
	mes "Se você morrer, voltará para lá!";
	close;
}
```

---

## 🎨 Sistema Completo: Rede de Save Points

Vamos criar saves em múltiplas cidades:

```javascript
//═══════════════════════════════════════════════════════════
// REDE DE SAVE POINTS
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════
// PRONTERA
// ═══════════════════════════════════════
prontera,150,150,4	script	Save - Prontera	4_F_SISTER	{
	callsub(L_SaveMenu, "prontera", 150, 150, "Prontera");
	end;

// ═══════════════════════════════════════
// GEFFEN
// ═══════════════════════════════════════
geffen,120,100,4	script	Save - Geffen	4_F_SISTER	{
	callsub(L_SaveMenu, "geffen", 120, 100, "Geffen");
	end;

// ═══════════════════════════════════════
// PAYON
// ═══════════════════════════════════════
payon,152,75,4	script	Save - Payon	4_F_SISTER	{
	callsub(L_SaveMenu, "payon", 152, 75, "Payon");
	end;

// ═══════════════════════════════════════
// SUBROUTINE COMPARTILHADA
// ═══════════════════════════════════════
L_SaveMenu:
	.@map$ = getarg(0);
	.@x = getarg(1);
	.@y = getarg(2);
	.@name$ = getarg(3);
	
	mes "[Save Point - " + .@name$ + "]";
	mes "Salvar sua localização aqui?";
	next;
	
	// Verificar se já está salvo aqui
	if (getsavepoint(0) == .@map$ && 
	    getsavepoint(1) == .@x && 
	    getsavepoint(2) == .@y) {
		mes "[Save Point - " + .@name$ + "]";
		mes "Você já está salvo aqui!";
		close;
	}
	
	mes "[Save Point - " + .@name$ + "]";
	mes "Ao salvar aqui, você retornará";
	mes "a ^0000FF" + .@name$ + "^000000 caso morra.";
	next;
	
	if (select("Salvar aqui:Cancelar") == 1) {
		savepoint .@map$, .@x, .@y;
		
		mes "[Save Point - " + .@name$ + "]";
		mes "✓ ^00FF00Salvo com sucesso!^000000";
		mes " ";
		mes "Save Point atualizado para:";
		mes "^0000FF" + .@name$ + "^000000";
	}
	
	close;
}
```

**Vantagens:**
- Código reutilizável
- Fácil adicionar novas cidades
- Verifica se já está salvo ali
- Interface consistente

---

## 🚀 Comando `save` (Alternativa Curta)

Existe um alias mais curto:

```javascript
save;  // Salva no local atual do jogador
```

**Exemplo:**
```javascript
prontera,150,150,4	script	Quick Save	4_M_SAGE_C	{
	mes "Salvando aqui...";
	close2;
	
	// Pega posição atual e salva
	getmapxy(.@map$, .@x, .@y, 0);
	savepoint .@map$, .@x, .@y;
	
	// Ou simplesmente:
	// save;  // Faz a mesma coisa!
	
	end;
}
```

**Diferença:**
- `save` = salva posição atual
- `savepoint` = escolhe posição manualmente

---

## 💡 Casos de Uso Práticos

### Caso 1: Save Automático ao Entrar na Cidade

```javascript
//═══════════════════════════════════════════════════════════
// AUTO-SAVE AO ENTRAR EM PRONTERA
//═══════════════════════════════════════════════════════════

-	script	AutoSave_Prontera	-1,{
end;

OnPCLoadMapEvent:
	// Verifica se entrou em Prontera
	if (strcharinfo(3) == "prontera") {
		// Primeira vez aqui?
		if (#prontera_save == 0) {
			#prontera_save = 1;
			
			savepoint "prontera", 150, 150;
			
			announce "Save Point definido para Prontera!", bc_self | bc_blue;
		}
	}
	end;
}
```

**Como funciona:**
- `OnPCLoadMapEvent` = executado ao entrar em qualquer mapa
- Verifica se é Prontera
- Se for primeira vez (#prontera_save == 0), salva
- Marca que já salvou (#prontera_save = 1)

### Caso 2: Save antes de Boss Perigoso

```javascript
//═══════════════════════════════════════════════════════════
// SAVE ANTES DE BOSS FIGHT
//═══════════════════════════════════════════════════════════

boss_room,50,50,4	script	Warning Sign	4_BOARD3	{
	mes "[⚠️ AVISO]";
	mes "Área de BOSS à frente!";
	mes " ";
	mes "Recomendado salvar antes.";
	next;
	
	mes "[⚠️ AVISO]";
	mes "Deseja salvar aqui?";
	next;
	
	if (select("Sim, melhor salvar:Não, vou direto") == 1) {
		savepoint "boss_room", 50, 50;
		
		mes "[✓ Save Point]";
		mes "Salvo! Se você morrer,";
		mes "voltará aqui (antes do boss).";
	}
	
	close;
}
```

**Benefício:** Jogador não precisa andar tudo de novo!

### Caso 3: Save VIP Exclusivo

```javascript
//═══════════════════════════════════════════════════════════
// SAVE POINT VIP
//═══════════════════════════════════════════════════════════

vip_room,50,50,4	script	VIP Save	4_F_KAFRA6	{
	// Verificar VIP
	if (#vip_status == 0) {
		mes "[VIP Save]";
		mes "Este save point é exclusivo";
		mes "para membros VIP.";
		close;
	}
	
	mes "[VIP Save]";
	mes "Bem-vindo, ^FF0000VIP^000000!";
	mes " ";
	mes "Este é um save point exclusivo";
	mes "na sala VIP.";
	next;
	
	savepoint "vip_room", 50, 50;
	
	mes "[VIP Save]";
	mes "✓ Salvo na sala VIP!";
	mes " ";
	mes "Você retornará aqui ao morrer.";
	close;
}
```

---

## ⚠️ Cuidados Importantes

### 1. Não Salve em Locais Perigosos!

```javascript
// RUIM:
savepoint "pvp_room", 50, 50;  // ❌ Vai morrer de novo!
```

**Problema:** Jogador morre, respawna no PvP, morre de novo = loop infinito!

**Solução:** Save em locais SEGUROS apenas.

### 2. Coordenadas Válidas

```javascript
// RUIM:
savepoint "prontera", 999, 999;  // ❌ Fora do mapa!
```

**Resultado:** Jogador pode ficar preso ou dar erro!

**Solução:** Sempre teste as coordenadas antes.

### 3. Mapa Deve Existir

```javascript
// RUIM:
savepoint "mapa_que_nao_existe", 100, 100;  // ❌
```

**Resultado:** Erro ao morrer/relogar!

---

## 🎯 Sistema Avançado: Save com Histórico

Vamos criar um sistema que lembra os últimos saves:

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE SAVE COM HISTÓRICO
//═══════════════════════════════════════════════════════════

prontera,160,150,4	script	Save Manager	4_F_KAFRA6	{
	
	mes "[Save Manager]";
	mes "Gerenciador avançado de saves!";
	next;
	
	while (1) {
		mes "[Save Manager]";
		mes "^00FF00Save Atual:^000000";
		mes getsavepoint(0) + " (" + getsavepoint(1) + "," + getsavepoint(2) + ")";
		mes " ";
		mes "O que deseja fazer?";
		next;
		
		switch(select("Salvar Aqui:Ver Info:Salvar em Outra Cidade:Sair")) {
			case 1:  // Salvar aqui
				getmapxy(.@map$, .@x, .@y, 0);
				savepoint .@map$, .@x, .@y;
				
				// Salvar no histórico
				#save_history_1$ = #save_history_0$;
				#save_history_0$ = .@map$ + " (" + .@x + "," + .@y + ")";
				
				mes "[Save Manager]";
				mes "✓ Salvo!";
				next;
				break;
				
			case 2:  // Ver info
				mes "[Save Manager]";
				mes "^0000FFHistórico de Saves:^000000";
				mes "━━━━━━━━━━━━━━━━━━━━";
				mes " ";
				mes "Atual: " + #save_history_0$;
				if (#save_history_1$ != "")
					mes "Anterior: " + #save_history_1$;
				next;
				break;
				
			case 3:  // Menu de cidades
				mes "[Save Manager]";
				mes "Escolha a cidade:";
				next;
				
				switch(select("Prontera:Geffen:Payon:Voltar")) {
					case 1: savepoint "prontera", 150, 150; break;
					case 2: savepoint "geffen", 120, 100; break;
					case 3: savepoint "payon", 152, 75; break;
					case 4: break;
				}
				
				if (@menu != 4) {
					mes "✓ Save atualizado!";
					next;
				}
				break;
				
			case 4:  // Sair
				mes "[Save Manager]";
				mes "Até mais!";
				close;
		}
	}
}
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ O que é savepoint e por que é importante  
✅ Comando `savepoint` para definir ponto de retorno  
✅ Comando `getsavepoint()` para ler save atual  
✅ Criar NPCs de save em múltiplas cidades  
✅ Auto-save ao entrar em mapas  
✅ Saves especiais (boss, VIP)  
✅ Cuidados com locais perigosos  
✅ Sistema de histórico de saves  

---

## 🔜 Próxima Aula

Na próxima aula vamos aprender sobre **Comandos de Navegação Avançados**, incluindo `warpparty`, `warpguild`, `areawarp` e muito mais!

---

**[→ Próxima Aula: Navegação Avançada](aula-06-navegacao-avancada.md)**

[← Aula Anterior](aula-04-warp-portals.md) | [Voltar ao Módulo](README.md)

