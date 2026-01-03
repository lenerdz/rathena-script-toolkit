# Aula 03: Taxa de Teleporte e Restrições

## 🎯 Objetivo da Aula

Aprender a implementar sistemas de cobrança por teleporte, restrições de acesso e sistemas VIP, criando economia no servidor.

**Duração estimada:** 1 hora e 15 minutos  
**Nível:** Intermediário

---

## 📖 Por que Cobrar por Teleporte?

Teleporte gratuito é conveniente, mas pode ter impactos negativos:

### Problemas do Teleporte Gratuito Ilimitado:

**1. Economia Fraca:**
- Jogadores não gastam Zeny em nada
- Ite sem valor de transporte (Fly Wing, Butterfly Wing)
- Falta de "money sink" (forma de gastar dinheiro)

**2. Mundo Sem Escala:**
- Tudo parece próximo
- Perde sensação de distância
- Mundo parece menor do que é

**3. Falta de Progressão:**
- Novato e veterano têm mesma mobilidade
- Não há recompensa por evoluir

### Benefícios de Taxa de Teleporte:

✅ **Economia Saudável**: Dinheiro circula  
✅ **Sensação de Progressão**: VIP/premium tem vantagens  
✅ **Decisões Táticas**: "Vale a pena teleportar ou ir a pé?"  
✅ **Valor aos Itens**: Fly Wing volta a ser útil  

---

## 💰 Sistema Básico: Cobrando Zeny

Vamos começar simples: cobrar pela viagem.

### Conceito: Variável `Zeny`

```javascript
Zeny  // Dinheiro atual do jogador (apenas leitura e escrita)
```

**Exemplos:**
```javascript
// Ver quanto o jogador tem
mes "Você tem: " + Zeny + " Zeny";

// Cobrar 1000 Zeny
Zeny -= 1000;  // Subtrai 1000

// Dar 500 Zeny
Zeny += 500;   // Adiciona 500

// Verificar se tem dinheiro suficiente
if (Zeny >= 1000) {
	mes "Você pode pagar!";
} else {
	mes "Dinheiro insuficiente!";
}
```

### Exemplo Prático: Warper Pago

```javascript
prontera,150,150,4	script	Warper Pago	4_M_SAGE_C	{
	mes "[Warper Pago]";
	mes "Teleporte expresso para Geffen!";
	mes " ";
	mes "Taxa: ^FF00001000 Zeny^000000";
	next;
	
	// Verificar se tem dinheiro
	if (Zeny < 1000) {
		mes "[Warper Pago]";
		mes "Desculpe, você não tem";
		mes "dinheiro suficiente.";
		mes " ";
		mes "Você tem: ^0000FF" + Zeny + "^000000 Zeny";
		mes "Necessário: ^FF00001000^000000 Zeny";
		close;
	}
	
	// Confirmar pagamento
	mes "[Warper Pago]";
	mes "Deseja pagar 1000 Zeny";
	mes "para ir a Geffen?";
	next;
	
	if (select("Sim:Não") == 2) {
		mes "[Warper Pago]";
		mes "Sem problemas!";
		close;
	}
	
	// Cobrar e teleportar
	Zeny -= 1000;
	
	mes "[Warper Pago]";
	mes "Pagamento recebido!";
	mes "Teleportando...";
	close2;
	
	warp "geffen", 120, 100;
	end;
}
```

**Análise:**
1. Verifica se tem dinheiro ANTES de perguntar
2. Mostra quanto falta se não tiver
3. Pede confirmação
4. Cobra ANTES de teleportar
5. Dá feedback claro

---

## 🎓 Taxa Dinâmica: Preço por Distância

E se o preço variar conforme a distância?

### Conceito: Tabela de Preços

```javascript
// Dentro do NPC
OnInit:
	// Configurar preços
	.price_prontera = 0;      // Grátis (já está aqui)
	.price_geffen = 1000;     // Próximo
	.price_payon = 1500;      // Médio
	.price_alberta = 2000;    // Longe
	.price_morocc = 2500;     // Muito longe
	end;
```

### Exemplo Completo:

```javascript
prontera,150,150,4	script	Warper Dinâmico	4_M_SAGE_C	{
	
	mes "[Warper Dinâmico]";
	mes "Teleporte para cidades!";
	mes "Preço varia por distância.";
	next;
	
	while (1) {
		mes "[Warper Dinâmico]";
		mes "Seu dinheiro: ^0000FF" + Zeny + "^000000 Zeny";
		mes " ";
		mes "Escolha seu destino:";
		next;
		
		switch(select(
			"Prontera (Grátis):"+
			"Geffen (1000z):"+
			"Payon (1500z):"+
			"Alberta (2000z):"+
			"Morocc (2500z):"+
			"Sair"
		)) {
			case 1:  // Prontera
				callsub(L_Warp, "prontera", 150, 150, 0, "Prontera");
				break;
				
			case 2:  // Geffen
				callsub(L_Warp, "geffen", 120, 100, 1000, "Geffen");
				break;
				
			case 3:  // Payon
				callsub(L_Warp, "payon", 152, 75, 1500, "Payon");
				break;
				
			case 4:  // Alberta
				callsub(L_Warp, "alberta", 117, 56, 2000, "Alberta");
				break;
				
			case 5:  // Morocc
				callsub(L_Warp, "morocc", 159, 93, 2500, "Morocc");
				break;
				
			case 6:  // Sair
				mes "[Warper Dinâmico]";
				mes "Até mais!";
				close;
		}
	}
	
	// Subroutine que processa o warp
	L_Warp:
		// getarg(0) = mapa
		// getarg(1) = x
		// getarg(2) = y
		// getarg(3) = preço
		// getarg(4) = nome do local
		
		.@map$ = getarg(0);
		.@x = getarg(1);
		.@y = getarg(2);
		.@price = getarg(3);
		.@name$ = getarg(4);
		
		// Se for grátis
		if (.@price == 0) {
			mes "[Warper Dinâmico]";
			mes "Teleporte grátis!";
			close2;
			warp .@map$, .@x, .@y;
			end;
		}
		
		// Verificar dinheiro
		if (Zeny < .@price) {
			mes "[Warper Dinâmico]";
			mes "^FF0000Dinheiro insuficiente!^000000";
			mes " ";
			mes "Necessário: " + .@price + " Zeny";
			mes "Você tem: " + Zeny + " Zeny";
			mes "Faltam: ^FF0000" + (.@price - Zeny) + "^000000 Zeny";
			next;
			return;
		}
		
		// Confirmar
		mes "[Warper Dinâmico]";
		mes "Destino: ^0000FF" + .@name$ + "^000000";
		mes "Taxa: ^FF0000" + .@price + " Zeny^000000";
		mes " ";
		mes "Confirmar teleporte?";
		next;
		
		if (select("Sim:Não") == 2) {
			mes "[Warper Dinâmico]";
			mes "Cancelado!";
			next;
			return;
		}
		
		// Cobrar e teleportar
		Zeny -= .@price;
		
		mes "[Warper Dinâmico]";
		mes "Pagamento recebido!";
		mes "Teleportando para " + .@name$ + "...";
		close2;
		
		warp .@map$, .@x, .@y;
		end;
}
```

**Por que usar subroutine?**
- Evita repetir código
- Fácil de manter (mudar preço = editar 1 linha)
- Código mais limpo

---

## 🔒 Restrições: Controle de Acesso

Além de cobrança, você pode restringir quem pode usar o warper.

### Restrição por Nível

```javascript
prontera,150,150,4	script	Warper VIP	4_M_SAGE_C	{
	mes "[Warper VIP]";
	mes "Teleporte para dungeons avançadas!";
	next;
	
	// Verificar nível
	if (BaseLevel < 50) {
		mes "[Warper VIP]";
		mes "^FF0000Acesso Negado!^000000";
		mes " ";
		mes "Nível mínimo: ^0000FF50^000000";
		mes "Seu nível: ^FF0000" + BaseLevel + "^000000";
		mes " ";
		mes "Volte quando for mais forte!";
		close;
	}
	
	mes "[Warper VIP]";
	mes "Bem-vindo, aventureiro experiente!";
	// ... resto do código
	close;
}
```

### Restrição por Item

```javascript
prontera,150,150,4	script	Warper Especial	4_M_SAGE_C	{
	mes "[Warper Especial]";
	mes "Teleporte premium!";
	next;
	
	// Verificar se tem o item "Teleport Ticket" (ID 7059)
	if (countitem(7059) == 0) {
		mes "[Warper Especial]";
		mes "Você precisa de um ^0000FFTeleport Ticket^000000!";
		mes " ";
		mes "Compre na loja de itens especiais.";
		close;
	}
	
	mes "[Warper Especial]";
	mes "Ticket detectado!";
	mes "Para onde deseja ir?";
	next;
	
	// ... menu de destinos ...
	
	// Ao teleportar, consome o ticket
	delitem 7059, 1;
	
	mes "Consumindo ticket...";
	close2;
	warp "destino", x, y;
	end;
}
```

### Restrição por Variável Permanente

Imagine um sistema de assinatura VIP:

```javascript
prontera,150,150,4	script	Warper Premium	4_M_SAGE_C	{
	mes "[Warper Premium]";
	mes "Serviço exclusivo para membros VIP!";
	next;
	
	// Verificar se é VIP (variável de conta permanente)
	if (#vip_status == 0) {
		mes "[Warper Premium]";
		mes "^FF0000Acesso Exclusivo para VIPs!^000000";
		mes " ";
		mes "Adquira o status VIP para";
		mes "ter acesso a teleporte ilimitado!";
		mes " ";
		mes "Benefícios VIP:";
		mes "• Teleporte grátis";
		mes "• Sem restrições";
		mes "• Acesso a locais exclusivos";
		close;
	}
	
	mes "[Warper Premium]";
	mes "Bem-vindo de volta, ^FF0000VIP^000000!";
	mes "Teleporte ilimitado e gratuito!";
	next;
	
	// ... menu completo sem custos ...
	
	close;
}
```

**Como ativar VIP (em outro NPC):**
```javascript
// NPC vendedor de VIP
#vip_status = 1;  // Ativa VIP
#vip_expire = gettimetick(2) + (30 * 24 * 3600);  // 30 dias
```

---

## 🎨 Sistema Híbrido: Cobrar OU Ser VIP

O melhor dos dois mundos:

```javascript
prontera,150,150,4	script	Warper Inteligente	4_M_SAGE_C	{
	
	mes "[Warper Inteligente]";
	
	// Verificar status VIP
	if (#vip_status == 1) {
		// É VIP
		mes "Bem-vindo, ^FF0000VIP^000000!";
		mes "Teleporte ^00FF00GRATUITO^000000!";
		.@is_vip = 1;
	} else {
		// Não é VIP
		mes "Teleporte pago disponível!";
		.@is_vip = 0;
	}
	next;
	
	while (1) {
		mes "[Warper Inteligente]";
		
		if (.@is_vip) {
			mes "Status: ^00FF00VIP^000000";
			mes "Custo: ^00FF00GRÁTIS^000000";
		} else {
			mes "Status: ^808080Normal^000000";
			mes "Dinheiro: " + Zeny + " Zeny";
		}
		
		mes " ";
		mes "Escolha seu destino:";
		next;
		
		// Exemplo: Geffen
		switch(select("Geffen:Sair")) {
			case 1:
				if (.@is_vip) {
					// VIP = grátis
					mes "[Warper Inteligente]";
					mes "Teleporte VIP para Geffen!";
					close2;
					warp "geffen", 120, 100;
					end;
				} else {
					// Normal = pagar
					.@price = 1000;
					
					if (Zeny < .@price) {
						mes "[Warper Inteligente]";
						mes "Dinheiro insuficiente!";
						mes "Necessário: " + .@price + " Zeny";
						next;
						break;
					}
					
					mes "[Warper Inteligente]";
					mes "Taxa: " + .@price + " Zeny";
					mes "Confirmar?";
					next;
					
					if (select("Sim:Não") == 1) {
						Zeny -= .@price;
						mes "Teleportando...";
						close2;
						warp "geffen", 120, 100;
						end;
					}
					
					break;
				}
				
			case 2:
				mes "[Warper Inteligente]";
				mes "Até mais!";
				close;
		}
	}
}
```

---

## 💡 Dicas de Design

### 1. Mostre o Valor

Sempre mostre claramente:
- Quanto custa
- Quanto o jogador tem
- Quanto falta (se não tiver)

### 2. Ofereça Alternativas

```javascript
mes "Dinheiro insuficiente!";
mes " ";
mes "Alternativas:";
mes "• Use Fly Wing (item)";
mes "• Caminhe até lá";
mes "• Compre status VIP";
```

### 3. Balance os Preços

```
Cidade próxima: 500-1000z
Cidade média: 1500-2000z
Cidade longe: 2500-3000z
Dungeon: 1000-2000z
Campo especial: 500z
```

### 4. Considere Economia

Se jogadores ganham 10k Zeny/hora:
- 1000z = 6 minutos de farm
- Razoável para conveniência

---

## ⚠️ Erros Comuns

### Erro 1: Cobrar DEPOIS do Warp

```javascript
// ERRADO:
warp "geffen", 120, 100;
Zeny -= 1000;  // ❌ Jogador já foi embora!
```

### Erro 2: Não Verificar Dinheiro

```javascript
// ERRADO:
Zeny -= 1000;  // ❌ E se não tiver 1000?
```

### Erro 3: Preços Desequilibrados

```javascript
// RUIM:
.price_geffen = 100000;  // ❌ Muito caro!
// ou
.price_geffen = 1;       // ❌ Muito barato!
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ Por que cobrar por teleporte  
✅ Como verificar e cobrar Zeny  
✅ Sistema de preços dinâmicos  
✅ Restrições por nível, item e variável  
✅ Sistema VIP vs Normal  
✅ Boas práticas de precificação  
✅ Feedback claro ao jogador  

---

## 🔜 Próxima Aula

Na próxima aula vamos aprender sobre **Warp NPCs e Portais**, incluindo portais invisíveis, warps automáticos e warp portals visuais!

---

**[→ Próxima Aula: Warp NPCs e Portais](aula-04-warp-portals.md)**

[← Aula Anterior](aula-02-warper-menu.md) | [Voltar ao Módulo](README.md)

