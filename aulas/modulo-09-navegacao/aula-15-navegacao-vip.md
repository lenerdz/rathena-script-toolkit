# Aula 15: Navegação VIP Avançada

## 🎯 Objetivo da Aula

Criar recursos de navegação exclusivos para jogadores VIP, incentivando suporte ao servidor.

**Duração estimada:** 1 hora  
**Nível:** Avançado

---

## 📖 Recursos VIP para Navegação

### Benefícios Típicos:

✅ **Teleporte Ilimitado** (sem cooldown)  
✅ **Teleporte Gratuito** ou com desconto  
✅ **Locais Exclusivos** só para VIP  
✅ **Teleporte para Party** (levar amigos)  
✅ **Bookmarks Pessoais** (salvar locais favoritos)  
✅ **Teleporte Instantâneo** (sem delay)  

---

## 💡 Sistema VIP Completo

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA VIP DE NAVEGAÇÃO
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	VIP Warper	4_F_KAFRA7	{
	
	// Verificar VIP
	if (#vip_status == 0) {
		mes "[VIP Warper]";
		mes "^FFD700Serviço Exclusivo VIP!^000000";
		mes " ";
		mes "Benefícios VIP:";
		mes "• Teleporte ilimitado";
		mes "• Sem custos";
		mes "• Locais exclusivos";
		mes "• Teleporte de party";
		mes "• Bookmarks pessoais";
		next;
		
		mes "[VIP Warper]";
		mes "Interessado em se tornar VIP?";
		mes "Fale com o NPC VIP Manager!";
		close;
	}
	
	// É VIP!
	mes "[VIP Warper]";
	mes "Bem-vindo, ^FFD700⭐ VIP^000000!";
	next;
	
	while (1) {
		mes "[VIP Warper]";
		mes "Serviços VIP:";
		next;
		
		switch(select(
			"Teleporte Padrão:"+
			"Áreas VIP Exclusivas:"+
			"Teleporte de Party:"+
			"Meus Bookmarks:"+
			"Teleporte para Player:"+
			"Sair"
		)) {
			case 1:  // Padrão (grátis)
				callsub(L_StandardWarp);
				break;
				
			case 2:  // Exclusivo
				callsub(L_VIPAreas);
				break;
				
			case 3:  // Party
				callsub(L_PartyWarp);
				break;
				
			case 4:  // Bookmarks
				callsub(L_Bookmarks);
				break;
				
			case 5:  // Player
				callsub(L_PlayerWarp);
				break;
				
			case 6:  // Sair
				mes "Até mais, VIP!";
				close;
		}
	}

// ═══════════════════════════════════════
// TELEPORTE PADRÃO (GRÁTIS)
// ═══════════════════════════════════════
L_StandardWarp:
	mes "[Teleporte Padrão]";
	mes "^00FF00Sem custo para VIP!^000000";
	next;
	
	switch(select(
		"Prontera:Geffen:Payon:Alberta:Morocc:Voltar"
	)) {
		case 1: warp "prontera", 150, 150; end;
		case 2: warp "geffen", 120, 100; end;
		case 3: warp "payon", 152, 75; end;
		case 4: warp "alberta", 117, 56; end;
		case 5: warp "morocc", 159, 93; end;
		case 6: return;
	}

// ═══════════════════════════════════════
// ÁREAS VIP EXCLUSIVAS
// ═══════════════════════════════════════
L_VIPAreas:
	mes "[Áreas VIP]";
	mes "Locais exclusivos para membros!";
	next;
	
	switch(select(
		"VIP Lounge:VIP Hunting Ground:VIP Boss Room:Voltar"
	)) {
		case 1:
			mes "Indo para VIP Lounge...";
			close2;
			warp "vip_lounge", 50, 50;
			end;
			
		case 2:
			mes "Indo para VIP Hunting Ground...";
			close2;
			warp "vip_hunt", 100, 100;
			end;
			
		case 3:
			mes "Indo para VIP Boss Room...";
			close2;
			warp "vip_boss", 150, 150;
			end;
			
		case 4:
			return;
	}

// ═══════════════════════════════════════
// TELEPORTE DE PARTY
// ═══════════════════════════════════════
L_PartyWarp:
	mes "[Teleporte de Party]";
	mes "Leve sua party junto!";
	next;
	
	// Verificar party
	if (!getcharid(1)) {
		mes "Você não está em party!";
		next;
		return;
	}
	
	// Verificar se é líder
	if (!getpartyleader(getcharid(1), 2)) {
		mes "Apenas o líder pode usar!";
		next;
		return;
	}
	
	mes "Destino:";
	next;
	
	switch(select("Dungeon:Boss Room:Voltar")) {
		case 1:
			mes "Teleportando party...";
			close2;
			warpparty "dungeon", 100, 100, getcharid(1), "";
			end;
			
		case 2:
			mes "Teleportando party...";
			close2;
			warpparty "boss_room", 50, 50, getcharid(1), "";
			end;
			
		case 3:
			return;
	}

// ═══════════════════════════════════════
// BOOKMARKS PESSOAIS
// ═══════════════════════════════════════
L_Bookmarks:
	mes "[Bookmarks]";
	mes "Locais salvos por você!";
	next;
	
	// Sistema de 5 bookmarks
	mes "Gerenciar Bookmarks:";
	next;
	
	switch(select(
		"Ver Bookmarks:Salvar Local Atual:Teleportar para Bookmark:Remover Bookmark:Voltar"
	)) {
		case 1:  // Ver
			mes "[Seus Bookmarks]";
			mes "━━━━━━━━━━━━━━━━━━━━";
			
			for (.@i = 0; .@i < 5; .@i++) {
				if (#vip_bm_map$[.@i] != "") {
					mes (.@i + 1) + ". " + #vip_bm_name$[.@i];
					mes "   " + #vip_bm_map$[.@i] + " (" + #vip_bm_x[.@i] + "," + #vip_bm_y[.@i] + ")";
				} else {
					mes (.@i + 1) + ". ^808080(vazio)^000000";
				}
			}
			next;
			break;
			
		case 2:  // Salvar
			mes "Salvar em qual slot? (1-5)";
			next;
			input .@slot;
			
			if (.@slot < 1 || .@slot > 5) {
				mes "Slot inválido!";
				next;
				break;
			}
			
			.@slot--;
			
			mes "Nome do bookmark:";
			next;
			input .@name$;
			
			// Obter posição atual
			getmapxy(.@map$, .@x, .@y, 0);
			
			// Salvar
			#vip_bm_name$[.@slot] = .@name$;
			#vip_bm_map$[.@slot] = .@map$;
			#vip_bm_x[.@slot] = .@x;
			#vip_bm_y[.@slot] = .@y;
			
			mes "Bookmark salvo!";
			next;
			break;
			
		case 3:  // Teleportar
			mes "Qual bookmark? (1-5)";
			next;
			input .@slot;
			
			if (.@slot < 1 || .@slot > 5) {
				mes "Slot inválido!";
				next;
				break;
			}
			
			.@slot--;
			
			if (#vip_bm_map$[.@slot] == "") {
				mes "Bookmark vazio!";
				next;
				break;
			}
			
			mes "Teleportando para:";
			mes #vip_bm_name$[.@slot];
			close2;
			
			warp #vip_bm_map$[.@slot], #vip_bm_x[.@slot], #vip_bm_y[.@slot];
			end;
			
		case 4:  // Remover
			mes "Remover qual? (1-5)";
			next;
			input .@slot;
			
			if (.@slot < 1 || .@slot > 5) {
				mes "Slot inválido!";
				next;
				break;
			}
			
			.@slot--;
			
			#vip_bm_name$[.@slot] = "";
			#vip_bm_map$[.@slot] = "";
			
			mes "Bookmark removido!";
			next;
			break;
			
		case 5:  // Voltar
			return;
	}
	
	return;

// ═══════════════════════════════════════
// TELEPORTE PARA PLAYER
// ═══════════════════════════════════════
L_PlayerWarp:
	mes "[Teleporte para Player]";
	mes "Ir até um jogador online!";
	next;
	
	mes "Digite o nome do jogador:";
	next;
	input .@player$;
	
	// Verificar se está online
	if (!isloggedin(getcharid(3, .@player$))) {
		mes "Jogador offline ou não existe!";
		next;
		return;
	}
	
	// Obter posição do player
	attachrid(getcharid(3, .@player$));
	getmapxy(.@map$, .@x, .@y, 0);
	detachrid();
	
	mes "Teleportar para:";
	mes "^0000FF" + .@player$ + "^000000";
	mes .@map$ + " (" + .@x + "," + .@y + ")";
	next;
	
	if (select("Sim:Não") == 1) {
		mes "Teleportando...";
		close2;
		warp .@map$, .@x, .@y;
		end;
	}
	
	return;
}
```

---

## 📚 Resumo da Aula

Recursos VIP criados:

✅ Teleporte gratuito ilimitado  
✅ Áreas exclusivas VIP  
✅ Teleporte de party  
✅ Sistema de bookmarks (5 slots)  
✅ Teleporte para jogadores  

---

## 🔜 Próxima Aula

**PROJETO: Sistema de Taxi** - Sistema de transporte pago com NPCs motoristas!

---

**[→ Próxima Aula: PROJETO - Sistema de Taxi](aula-16-projeto-taxi.md)**

[← Aula Anterior](aula-14-fast-travel.md) | [Voltar ao Módulo](README.md)

