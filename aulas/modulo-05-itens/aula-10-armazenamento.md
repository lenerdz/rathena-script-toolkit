# Aula 10: Sistemas de Armazenamento

## 🎯 Objetivo da Aula

Dominar completamente os sistemas de armazenamento do rAthena, incluindo armazém pessoal (storage), armazém de guild (guild storage), e criar sistemas de armazenamento customizados usando variáveis para expandir as possibilidades além dos limites do servidor.

**Duração estimada:** 2h  
**Nível:** Intermediário  
**Pré-requisito:** Aula 09 (Crafting)

---

## 📖 O Que É Storage?

### Analogia do Mundo Real

```
BANCO/COFRE:

Você tem:
├─ Carteira (inventário - limitado)
├─ Conta bancária (storage - mais espaço)
├─ Cofre empresarial (guild storage - compartilhado)
└─ Cofre em casa (custom storage - variáveis)

RAGNAROK = Mesma ideia!
├─ Inventário: 100 slots
├─ Storage: 600 slots
├─ Guild Storage: compartilhado
└─ Custom Storage: ilimitado (com código)
```

---

## 💡 Storage Oficial

### openstorage - Armazém Pessoal

```javascript
//═══════════════════════════════════════════════════════════
// OPENSTORAGE
// Abre o armazém PESSOAL do jogador
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Kafra Storage	4_F_KAFRA1	{
	mes "[Kafra]";
	mes "Bem-vindo à Kafra Corporation!";
	next;
	
	mes "[Kafra]";
	mes "Deseja usar o armazém?";
	mes " ";
	mes "^777777Capacidade: 600 itens^000000";
	
	if (select("Sim:Não") == 2) {
		mes "[Kafra]";
		mes "Volte sempre!";
		close;
	}
	
	mes "[Kafra]";
	mes "Abrindo armazém...";
	close2;  // Fecha diálogo mas mantém NPC ativo
	
	openstorage;
	// Interface de storage abre automaticamente
	
	end;
}

/*
IMPORTANTE:
- openstorage abre interface NATIVA do cliente
- Player pode adicionar/remover itens livremente
- Não há comandos para manipular DIRETO (sem abrir)
- Use close2 para fechar diálogo mas manter script ativo
*/

//═══════════════════════════════════════════════════════════
// OPENSTORAGE COM CUSTO
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Kafra Premium	4_F_KAFRA2	{
	mes "[Kafra Premium]";
	mes "Serviço de armazém premium!";
	mes " ";
	mes "Custo: ^FFD70060z^000000";
	next;
	
	if (select("Abrir Armazém:Cancelar") == 2) {
		close;
	}
	
	// Validar Zeny
	if (Zeny < 60) {
		mes "[Kafra]";
		mes "^FF0000Zeny insuficiente!^000000";
		close;
	}
	
	// Cobrar
	Zeny -= 60;
	
	mes "[Kafra]";
	mes "^00FF00Pagamento recebido!^000000";
	mes "Abrindo armazém...";
	close2;
	
	openstorage;
	end;
}

//═══════════════════════════════════════════════════════════
// OPENSTORAGE COM LOCALIZAÇÃO
// (Apenas em cidades, não em dungeons)
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Kafra Segura	4_F_KAFRA3	{
	mes "[Kafra]";
	mes "Serviço de armazém!";
	next;
	
	// Verificar se está em local seguro
	.@map$ = strcharinfo(3);
	
	// Lista de mapas permitidos
	setarray .@safe_maps$[0],
		"prontera",
		"geffen",
		"morocc",
		"payon",
		"alberta",
		"izlude";
	
	.@is_safe = 0;
	for (.@i = 0; .@i < getarraysize(.@safe_maps$); .@i++) {
		if (.@map$ == .@safe_maps$[.@i]) {
			.@is_safe = 1;
			break;
		}
	}
	
	if (!.@is_safe) {
		mes "[Kafra]";
		mes "^FF0000Esta localização não é segura!^000000";
		mes "Não posso abrir o armazém aqui.";
		close;
	}
	
	mes "[Kafra]";
	mes "Abrindo armazém...";
	close2;
	
	openstorage;
	end;
}
```

### guildopenstorage - Armazém da Guild

```javascript
//═══════════════════════════════════════════════════════════
// GUILDOPENSTORAGE
// Abre o armazém COMPARTILHADO da guild
//═══════════════════════════════════════════════════════════

prontera,155,150,4	script	Guild Storage	4_M_MANAGER	{
	mes "[Guild Manager]";
	mes "Armazém da Guild!";
	next;
	
	// ════════════════════════════════════
	// VALIDAÇÃO 1: Está em guild?
	// ════════════════════════════════════
	
	.@guild_id = getcharid(2);
	
	if (.@guild_id == 0) {
		mes "[Manager]";
		mes "^FF0000Você não está em uma guild!^000000";
		close;
	}
	
	// ════════════════════════════════════
	// VALIDAÇÃO 2: Tem permissão?
	// ════════════════════════════════════
	
	// Verificar permissão (simplificado)
	// Em produção, usar sistema de permissões da guild
	
	.@position = getguildmaster(getcharid(2));
	
	// Se não for master, verificar cargo
	if (strcharinfo(0) != .@position) {
		// Aqui você verificaria permissões específicas
		// Por simplicidade, vamos permitir todos
	}
	
	mes "[Manager]";
	mes "Abrindo armazém da guild...";
	close2;
	
	guildopenstorage;
	// Interface abre para o player
	
	end;
}

/*
DIFERENÇAS: Storage vs Guild Storage

┌─────────────────┬──────────────────────────────┐
│ Storage         │ Guild Storage                │
├─────────────────┼──────────────────────────────┤
│ Pessoal         │ Compartilhado                │
│ 600 itens       │ Depende do nível da guild    │
│ Sempre acessível│ Requer permissão             │
│ openstorage     │ guildopenstorage             │
└─────────────────┴──────────────────────────────┘
*/

//═══════════════════════════════════════════════════════════
// GUILD STORAGE COM LOG
//═══════════════════════════════════════════════════════════

prontera,155,150,4	script	Guild Storage Pro	4_M_MANAGER	{
	mes "[Guild Manager Pro]";
	mes "Armazém da Guild com logs!";
	next;
	
	// Validar guild
	if (getcharid(2) == 0) {
		mes "[Manager]";
		mes "^FF0000Sem guild!^000000";
		close;
	}
	
	mes "[Manager]";
	mes "Ao usar o armazém da guild,";
	mes "suas ações serão registradas.";
	mes " ";
	mes "Continuar?";
	
	if (select("Sim:Não") == 2) {
		close;
	}
	
	// Registrar acesso
	.@guild_id = getcharid(2);
	.@guild_name$ = getguildname(.@guild_id);
	.@player_name$ = strcharinfo(0);
	.@timestamp = gettimetick(2);
	
	// Log (em produção, salvar em SQL)
	announce "[Guild Storage] " + .@player_name$ + " acessou armazém de " + .@guild_name$, bc_self;
	
	mes "[Manager]";
	mes "Abrindo armazém...";
	close2;
	
	guildopenstorage;
	end;
}
```

---

## 🏦 Storage Manager Completo

```javascript
//═══════════════════════════════════════════════════════════
// ADVANCED STORAGE MANAGER
// Sistema completo com múltiplas funcionalidades
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Storage Manager	4_M_MANAGER	{
	
	mes "[Storage Manager]";
	mes "^FFD700╔══════════════════════════╗^000000";
	mes "^FFD700║  STORAGE SERVICES        ║^000000";
	mes "^FFD700╚══════════════════════════╝^000000";
	mes " ";
	mes "Bem-vindo ao centro de armazenamento!";
	next;
	
	while(1) {
		mes "[Manager]";
		mes "Qual serviço deseja?";
		
		.@menu$ = "Armazém Pessoal:";
		
		// Adicionar Guild Storage se aplicável
		if (getcharid(2) > 0) {
			.@menu$ += "Armazém da Guild:";
		}
		
		.@menu$ += "Status:Organizar:Info:Sair";
		
		.@choice = select(.@menu$);
		
		// Ajustar escolha baseado em guild
		.@has_guild = (getcharid(2) > 0) ? 1 : 0;
		
		switch (.@choice) {
		case 1:  // Personal Storage
			callsub(S_OpenPersonalStorage);
			break;
		case 2:
			if (.@has_guild) {
				callsub(S_OpenGuildStorage);
			}
			else {
				callsub(S_ShowStatus);
			}
			break;
		case 3:
			if (.@has_guild) {
				callsub(S_ShowStatus);
			}
			else {
				callsub(S_OrganizeTips);
			}
			break;
		case 4:
			if (.@has_guild) {
				callsub(S_OrganizeTips);
			}
			else {
				callsub(S_Info);
			}
			break;
		case 5:
			if (.@has_guild) {
				callsub(S_Info);
			}
			else {
				mes "[Manager]";
				mes "Até mais!";
				close;
			}
			break;
		case 6:
			mes "[Manager]";
			mes "Até mais!";
			close;
		}
	}
	end;

//═══════════════════════════════════════════════════════════
// SUB: Abrir Storage Pessoal
//═══════════════════════════════════════════════════════════

S_OpenPersonalStorage:
	mes "[Manager]";
	mes "^00FF00Armazém Pessoal^000000";
	mes " ";
	mes "Capacidade: 600 itens";
	mes "Custo: ^FFD70050z^000000";
	next;
	
	if (select("Abrir:Cancelar") == 2) {
		next;
		return;
	}
	
	// Validar Zeny
	if (Zeny < 50) {
		mes "[Manager]";
		mes "^FF0000Zeny insuficiente!^000000";
		next;
		return;
	}
	
	// Cobrar
	Zeny -= 50;
	
	// Incrementar uso
	#storage_uses++;
	
	mes "[Manager]";
	mes "Abrindo armazém...";
	close2;
	
	openstorage;
	end;

//═══════════════════════════════════════════════════════════
// SUB: Abrir Guild Storage
//═══════════════════════════════════════════════════════════

S_OpenGuildStorage:
	.@guild_id = getcharid(2);
	.@guild_name$ = getguildname(.@guild_id);
	
	mes "[Manager]";
	mes "^FFD700Armazém da Guild^000000";
	mes " ";
	mes "Guild: " + .@guild_name$;
	mes "Custo: ^FFD700100z^000000";
	next;
	
	if (select("Abrir:Cancelar") == 2) {
		next;
		return;
	}
	
	// Validar Zeny
	if (Zeny < 100) {
		mes "[Manager]";
		mes "^FF0000Zeny insuficiente!^000000";
		next;
		return;
	}
	
	// Cobrar
	Zeny -= 100;
	
	mes "[Manager]";
	mes "Abrindo armazém da guild...";
	close2;
	
	guildopenstorage;
	end;

//═══════════════════════════════════════════════════════════
// SUB: Status
//═══════════════════════════════════════════════════════════

S_ShowStatus:
	mes "[Status de Armazenamento]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	mes "^00FF00Armazém Pessoal^000000";
	mes "• Capacidade: 600 itens";
	mes "• Usos: " + #storage_uses + "x";
	mes " ";
	
	if (getcharid(2) > 0) {
		.@guild_name$ = getguildname(getcharid(2));
		mes "^FFD700Armazém da Guild^000000";
		mes "• Guild: " + .@guild_name$;
		mes "• Disponível!";
	}
	else {
		mes "^777777Armazém da Guild^000000";
		mes "• Não disponível (sem guild)";
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Dicas de Organização
//═══════════════════════════════════════════════════════════

S_OrganizeTips:
	mes "[Dicas de Organização]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Como organizar seu armazém:^000000";
	next;
	
	mes "[Dicas]";
	mes "^FFD7001. Separar por Tipo^000000";
	mes " ";
	mes "Dedique áreas para:";
	mes "• Consumíveis (1-100)";
	mes "• Equipamentos (101-200)";
	mes "• Materiais (201-300)";
	mes "• Cartas (301-400)";
	mes "• Etc (401-600)";
	next;
	
	mes "[Dicas]";
	mes "^FFD7002. Itens Raros em Destaque^000000";
	mes " ";
	mes "Coloque itens valiosos";
	mes "nos primeiros slots para";
	mes "fácil visualização!";
	next;
	
	mes "[Dicas]";
	mes "^FFD7003. Limpeza Regular^000000";
	mes " ";
	mes "Venda itens desnecessários";
	mes "periodicamente para liberar";
	mes "espaço!";
	next;
	
	mes "[Dicas]";
	mes "^FFD7004. Use Guild Storage^000000";
	mes " ";
	mes "Para itens compartilháveis,";
	mes "use o armazém da guild!";
	next;
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Informações
//═══════════════════════════════════════════════════════════

S_Info:
	mes "[Informações]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Storage System^000000";
	mes " ";
	mes "Expande seu inventário com";
	mes "600 slots adicionais!";
	next;
	
	mes "[Info]";
	mes "^FFD700Tipos de Storage:^000000";
	mes " ";
	mes "• ^00FF00Pessoal^000000";
	mes "  └─ Apenas você acessa";
	mes " ";
	mes "• ^FFD700Guild^000000";
	mes "  └─ Membros da guild";
	next;
	
	mes "[Info]";
	mes "^0000FFImportante:^000000";
	mes " ";
	mes "• Storage é GLOBAL";
	mes "  (acessível de qualquer Kafra)";
	mes " ";
	mes "• Guild Storage requer";
	mes "  permissão específica";
	next;
	
	return;
}
```

---

## 🔧 Custom Storage System

### Storage Simulado com Variáveis

```javascript
//═══════════════════════════════════════════════════════════
// CUSTOM STORAGE SYSTEM
// Sistema de armazenamento usando variáveis de conta
//═══════════════════════════════════════════════════════════

prontera,155,150,4	script	Personal Vault	4_TREASURE_BOX	{
	
	mes "[Cofre Pessoal]";
	mes "^FFD700╔══════════════════════════╗^000000";
	mes "^FFD700║  PERSONAL VAULT          ║^000000";
	mes "^FFD700╚══════════════════════════╝^000000";
	mes " ";
	mes "Sistema de armazenamento privado!";
	mes " ";
	mes "^00FF00Capacidade: 10 slots^000000";
	next;
	
	while(1) {
		mes "[Cofre]";
		mes "O que deseja fazer?";
		
		switch(select("Ver Conteúdo:Guardar Item:Retirar Item:Limpar Cofre:Info:Sair")) {
		case 1:
			callsub(S_ViewVault);
			break;
		case 2:
			callsub(S_StoreItem);
			break;
		case 3:
			callsub(S_RetrieveItem);
			break;
		case 4:
			callsub(S_ClearVault);
			break;
		case 5:
			callsub(S_VaultInfo);
			break;
		case 6:
			mes "[Cofre]";
			mes "Até mais!";
			close;
		}
	}
	end;

//═══════════════════════════════════════════════════════════
// SUB: Ver Conteúdo
//═══════════════════════════════════════════════════════════

S_ViewVault:
	mes "[Conteúdo do Cofre]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	.@empty = 1;
	.@total_value = 0;
	
	for (.@i = 0; .@i < 10; .@i++) {
		.@item_id = getd("#vault_item_" + .@i);
		.@amount = getd("#vault_amount_" + .@i);
		
		if (.@item_id > 0 && .@amount > 0) {
			.@name$ = getitemname(.@item_id);
			mes "^FFD700Slot " + .@i + ":^000000 " + .@name$ + " ^00FF00x" + .@amount + "^000000";
			
			// Calcular valor
			.@price = getiteminfo(.@item_id, 0);  // Buy price
			.@total_value += (.@price * .@amount);
			
			.@empty = 0;
		}
	}
	
	if (.@empty) {
		mes "^777777Cofre vazio.^000000";
	}
	else {
		mes " ";
		mes "Valor estimado: ^FFD700" + .@total_value + "z^000000";
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Guardar Item
//═══════════════════════════════════════════════════════════

S_StoreItem:
	// Encontrar slot vazio
	.@free_slot = -1;
	
	for (.@i = 0; .@i < 10; .@i++) {
		if (getd("#vault_item_" + .@i) == 0) {
			.@free_slot = .@i;
			break;
		}
	}
	
	if (.@free_slot == -1) {
		mes "[Cofre]";
		mes "^FF0000Cofre cheio!^000000";
		mes " ";
		mes "Libere espaço retirando";
		mes "alguns itens primeiro.";
		next;
		return;
	}
	
	mes "[Guardar Item]";
	mes "Digite o ID do item:";
	mes "^777777(ex: 501 = Red Potion)^000000";
	
	input .@item_id, 0, 65535;
	
	// Validar item
	.@name$ = getitemname(.@item_id);
	
	if (.@name$ == "null" || .@name$ == "") {
		mes "[Guardar]";
		mes "^FF0000Item inválido!^000000";
		next;
		return;
	}
	
	mes "[Guardar]";
	mes "Item: ^00FF00" + .@name$ + "^000000";
	mes " ";
	mes "Quantidade:";
	
	input .@amount, 1, 30000;
	
	// Verificar se possui
	.@has = countitem(.@item_id);
	
	if (.@has < .@amount) {
		mes "[Guardar]";
		mes "^FF0000Você não tem essa quantidade!^000000";
		mes " ";
		mes "Você tem: ^FFD700" + .@has + "^000000";
		mes "Tentou guardar: " + .@amount;
		next;
		return;
	}
	
	mes "[Guardar]";
	mes "Guardar no slot ^FFD700" + .@free_slot + "^000000?";
	mes " ";
	mes "Item: " + .@name$;
	mes "Quantidade: " + .@amount;
	
	if (select("Confirmar:Cancelar") == 2) {
		next;
		return;
	}
	
	// Processar
	delitem .@item_id, .@amount;
	setd "#vault_item_" + .@free_slot, .@item_id;
	setd "#vault_amount_" + .@free_slot, .@amount;
	
	mes "[Guardar]";
	mes "^00FF00Item guardado com sucesso!^000000";
	mes " ";
	mes "Slot: ^FFD700" + .@free_slot + "^000000";
	
	specialeffect2 EF_STEAL;
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Retirar Item
//═══════════════════════════════════════════════════════════

S_RetrieveItem:
	mes "[Retirar Item]";
	mes "Qual slot deseja retirar?";
	mes "^777777(0-9)^000000";
	
	input .@slot, 0, 9;
	
	// Verificar slot
	.@item_id = getd("#vault_item_" + .@slot);
	.@amount = getd("#vault_amount_" + .@slot);
	
	if (.@item_id == 0 || .@amount == 0) {
		mes "[Retirar]";
		mes "^FF0000Slot vazio!^000000";
		next;
		return;
	}
	
	.@name$ = getitemname(.@item_id);
	
	mes "[Retirar]";
	mes "Slot ^FFD700" + .@slot + "^000000:";
	mes "• " + .@name$ + " ^00FF00x" + .@amount + "^000000";
	mes " ";
	mes "O que fazer?";
	
	switch(select("Retirar Tudo:Quantidade Específica:Cancelar")) {
	case 1:
		.@retrieve_amount = .@amount;
		break;
	case 2:
		mes "[Retirar]";
		mes "Quantidade? (1-" + .@amount + ")";
		input .@retrieve_amount, 1, .@amount;
		break;
	case 3:
		next;
		return;
	}
	
	// Validar peso
	if (!checkweight(.@item_id, .@retrieve_amount)) {
		mes "[Retirar]";
		mes "^FF0000Peso insuficiente!^000000";
		next;
		return;
	}
	
	// Processar
	getitem .@item_id, .@retrieve_amount;
	
	.@new_amount = .@amount - .@retrieve_amount;
	
	if (.@new_amount <= 0) {
		// Limpar slot
		setd "#vault_item_" + .@slot, 0;
		setd "#vault_amount_" + .@slot, 0;
		
		mes "[Retirar]";
		mes "^00FF00Item retirado!^000000";
		mes "Slot liberado.";
	}
	else {
		// Atualizar quantidade
		setd "#vault_amount_" + .@slot, .@new_amount;
		
		mes "[Retirar]";
		mes "^00FF00Item retirado!^000000";
		mes "Restante: " + .@new_amount;
	}
	
	specialeffect2 EF_STEAL;
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Limpar Cofre
//═══════════════════════════════════════════════════════════

S_ClearVault:
	mes "[Limpar Cofre]";
	mes "^FF0000ATENÇÃO!^000000";
	mes " ";
	mes "Isso devolverá TODOS os itens";
	mes "ao seu inventário!";
	next;
	
	mes "[Limpar]";
	mes "Tem certeza?";
	
	if (select("Sim:Não") == 2) {
		mes "Cancelado.";
		next;
		return;
	}
	
	// Verificar espaço
	.@total_items = 0;
	for (.@i = 0; .@i < 10; .@i++) {
		if (getd("#vault_item_" + .@i) > 0) {
			.@total_items++;
		}
	}
	
	if (.@total_items == 0) {
		mes "[Limpar]";
		mes "Cofre já está vazio!";
		next;
		return;
	}
	
	mes "[Limpar]";
	mes "Devolvendo itens...";
	next;
	
	.@returned = 0;
	.@failed = 0;
	
	for (.@i = 0; .@i < 10; .@i++) {
		.@item_id = getd("#vault_item_" + .@i);
		.@amount = getd("#vault_amount_" + .@i);
		
		if (.@item_id > 0 && .@amount > 0) {
			if (checkweight(.@item_id, .@amount)) {
				getitem .@item_id, .@amount;
				setd "#vault_item_" + .@i, 0;
				setd "#vault_amount_" + .@i, 0;
				.@returned++;
			}
			else {
				.@failed++;
			}
		}
	}
	
	mes "[Limpar]";
	if (.@returned > 0) {
		mes "^00FF00Itens devolvidos: " + .@returned + "^000000";
	}
	if (.@failed > 0) {
		mes "^FF0000Falhas (peso): " + .@failed + "^000000";
		mes "Libere espaço e tente novamente!";
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Informações
//═══════════════════════════════════════════════════════════

S_VaultInfo:
	mes "[Informações]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Personal Vault^000000";
	mes " ";
	mes "Sistema de armazenamento";
	mes "privado com 10 slots.";
	next;
	
	mes "[Info]";
	mes "^FFD700Vantagens:^000000";
	mes "• Gratuito";
	mes "• Sempre acessível";
	mes "• Independente do storage";
	next;
	
	mes "[Info]";
	mes "^0000FFLimitações:^000000";
	mes "• Apenas 10 slots";
	mes "• Manual (sem interface)";
	next;
	
	return;
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **openstorage** - Armazém pessoal (600 slots)  
✅ **guildopenstorage** - Armazém da guild (compartilhado)  
✅ **close2** - Fechar diálogo mas manter NPC ativo  
✅ **Custom storage** - Sistema com variáveis  
✅ **Validações** - Permissões, peso, espaço  
✅ **Custos** - Cobrar pelo serviço  
✅ **Logs** - Rastrear uso  
✅ **Organização** - Dicas para players  

### Checklist de Maestria

- [ ] Entendo a diferença entre storage e guild storage?
- [ ] Sei validar permissões de guild?
- [ ] Uso close2 corretamente?
- [ ] Crio sistemas custom com variáveis?
- [ ] Implemento validações de peso?
- [ ] Adiciono feedback adequado?

### Erros Comuns

```javascript
// ❌ ERRO 1: Usar close em vez de close2
mes "Abrindo storage...";
close;  // Fecha tudo!
openstorage;  // Nunca executa!

// ✅ CORRETO:
mes "Abrindo storage...";
close2;  // Fecha diálogo mas continua
openstorage;

// ❌ ERRO 2: Não validar guild
guildopenstorage;
// Erro se player não tem guild!

// ✅ CORRETO:
if (getcharid(2) == 0) {
	mes "Sem guild!";
	close;
}
guildopenstorage;

// ❌ ERRO 3: Custom storage sem validar peso
getitem .@item_id, .@amount;
// Pode causar overweight!

// ✅ CORRETO:
if (checkweight(.@item_id, .@amount)) {
	getitem .@item_id, .@amount;
}
```

---

**[→ Próxima Aula: Shops e Comércio](aula-11-shops.md)**

[← Aula Anterior](aula-09-crafting.md) | [Voltar ao Módulo](README.md)
