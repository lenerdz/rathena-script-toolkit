# Aula 06: Guild Manager System (Projeto Completo)

## 🎯 Objetivo da Aula

Criar um sistema completo de gerenciamento de guild que integra TODOS os conceitos aprendidos: storage, skills, ranking, GvG e benefícios.

**Duração estimada:** 3 horas  
**Nível:** Avançado/Expert

---

## 📖 O Que É um Guild Manager?

**Guild Manager** = Central única que gerencia TUDO relacionado à guild.

### Analogia:

```
PAINEL DE CONTROLE:
┌──────────────────────────────┐
│    GUILD MANAGER SYSTEM      │
├──────────────────────────────┤
│  Storage   Skills   Ranking  │
│  GvG      Benefits   Members │
│  Stats    History    Config  │
└──────────────────────────────┘

Um lugar só para TUDO!
```

### Por Que Centralizar?

```
SEM MANAGER:
NPC de storage ali →
NPC de skills lá →
NPC de ranking acolá →
Jogadores confusos ❌

COM MANAGER:
Tudo em um lugar →
Interface organizada →
Fácil de usar ✅
```

---

## 💡 Funcionalidades do Manager

### Para Membros Normais:
```
✓ Ver informações da guild
✓ Acessar guild storage (se tiver permissão)
✓ Ver ranking
✓ Ver estatísticas pessoais
✓ Ver benefícios ativos
✓ Histórico de eventos
✓ Calendário de WoE/GvG
```

### Para Vice/Officers:
```
✓ Tudo acima +
✓ Ver logs de storage
✓ Gerenciar membros
✓ Aceitar/Recusar desafios GvG
✓ Configurar eventos
```

### Para Guild Master:
```
✓ Tudo acima +
✓ Aprender guild skills
✓ Ativar buffs
✓ Gerenciar permissões
✓ Configurações avançadas
✓ Dissolver guild
```

---

## 🎨 NPC Guild Manager Completo

```javascript
//═══════════════════════════════════════════════════════════
// GUILD MANAGER SYSTEM - CENTRAL COMPLETA
//═══════════════════════════════════════════════════════════

prontera,150,200,4	script	Guild Manager	4_M_MANAGER	{
	
	.@guild_id = getcharid(2);
	
	// ────────────────────────────────────
	// VERIFICAÇÃO INICIAL
	// ────────────────────────────────────
	
	if (.@guild_id == 0) {
		mes "[Guild Manager]";
		mes "Você precisa estar em uma";
		mes "^0000FFguild^000000 para usar este sistema!";
		next;
		
		mes "[Guild Manager]";
		mes "Deseja criar uma guild?";
		mes " ";
		mes "Requisitos:";
		mes "• Level 50+";
		mes "• 50,000 Zeny";
		mes "• Emperium (item)";
		next;
		
		if (select("Talvez depois:Ver Tutorial") == 1) {
			close;
		}
		
		// Tutorial de guilds (implementar)
		goto L_Tutorial;
	}
	
	// ────────────────────────────────────
	// PEGAR INFORMAÇÕES DA GUILD
	// ────────────────────────────────────
	
	.@guild_name$ = getguildname(.@guild_id);
	.@guild_master$ = getguildinfo(1, .@guild_id);
	.@guild_level = getguildinfo(2, .@guild_id);
	.@max_members = getguildinfo(4, .@guild_id);
	
	// Verificar permissões do jogador
	.@is_gm = guild_has_permission(.@guild_id, 0x01);
	.@can_storage = guild_has_permission(.@guild_id, 0x02);
	
	// Buscar rank da guild
	callfunc "GetGuildRank", .@guild_id;
	.@rank = $@guild_rank;
	.@points = $@guild_points;
	.@reputation$ = $@guild_reputation$;
	
	// ────────────────────────────────────
	// TELA INICIAL
	// ────────────────────────────────────
	
	mes "[Guild Manager]";
	mes "^0000FF╔════════════════════════╗^000000";
	mes "^0000FF║   GUILD MANAGER SYSTEM   ║^000000";
	mes "^0000FF╚════════════════════════╝^000000";
	mes " ";
	mes "^FFD700" + .@guild_name$ + "^000000";
	mes "Guild Master: " + .@guild_master$;
	mes "Level: " + .@guild_level + " | Rank: ^00FF00#" + .@rank + "^000000";
	mes "Reputação: ^FF00FF" + .@reputation$ + "^000000";
	next;
	
	// ────────────────────────────────────
	// MENU PRINCIPAL
	// ────────────────────────────────────
	
	mes "[Guild Manager]";
	mes "O que deseja acessar?";
	next;
	
	// Menu dinâmico baseado em permissões
	if (.@is_gm) {
		// Guild Master - menu completo
		.@menu$ = "Informações Gerais:Guild Storage:Guild Skills:Buffs Temporários:Ranking & Stats:Gerenciar Membros:GvG System:Configurações:Sair";
	}
	else if (.@can_storage) {
		// Membro com storage
		.@menu$ = "Informações Gerais:Guild Storage:Ver Skills:Ver Buffs:Ranking & Stats:Minhas Stats:GvG System:Sair";
	}
	else {
		// Membro básico
		.@menu$ = "Informações Gerais:Ver Skills:Ver Buffs:Ranking & Stats:Minhas Stats:GvG System:Sair";
	}
	
	.@choice = select(.@menu$);
	
	// ────────────────────────────────────
	// ROUTER DE ESCOLHAS
	// ────────────────────────────────────
	
	switch (.@choice) {
		case 1: goto L_Info;
		case 2: 
			if (.@is_gm || .@can_storage) goto L_Storage;
			else goto L_ViewSkills;
		case 3:
			if (.@is_gm) goto L_GuildSkills;
			else goto L_ViewSkills;
		case 4:
			if (.@is_gm) goto L_Buffs;
			else goto L_ViewBuffs;
		case 5: goto L_Ranking;
		case 6:
			if (.@is_gm) goto L_ManageMembers;
			else goto L_MyStats;
		case 7: goto L_GvG;
		case 8:
			if (.@is_gm) goto L_Config;
			else close;
		case 9: close;
	}

// ════════════════════════════════════════════════════════
// INFORMAÇÕES GERAIS
// ════════════════════════════════════════════════════════

L_Info:
	mes "[Guild Info]";
	mes "^0000FF" + .@guild_name$ + "^000000";
	mes "═══════════════════════";
	mes " ";
	mes "^FFD700Guild Master:^000000 " + .@guild_master$;
	mes "^FFD700Level:^000000 " + .@guild_level;
	mes "^FFD700Membros:^000000 " + getpartymember(.@guild_id, 0) + "/" + .@max_members;
	mes " ";
	mes "^FFD700Ranking:^000000 #" + .@rank;
	mes "^FFD700Pontos:^000000 " + .@points;
	mes "^FFD700Reputação:^000000 " + .@reputation$;
	next;
	
	// Buscar estatísticas
	.@query$ = "SELECT woe_wins, woe_losses, gvg_wins, gvg_losses, mvp_kills " +
	            "FROM guild_ranking WHERE guild_id = " + .@guild_id;
	
	if (query_sql(.@query$, .@woe_w, .@woe_l, .@gvg_w, .@gvg_l, .@mvps) > 0) {
		mes "[Guild Info]";
		mes "^FF0000Estatísticas de Guerra^000000";
		mes " ";
		mes "WoE: ^00FF00" + .@woe_w + "W^000000 / ^FF0000" + .@woe_l + "L^000000";
		mes "GvG: ^00FF00" + .@gvg_w + "W^000000 / ^FF0000" + .@gvg_l + "L^000000";
		mes "MVPs: " + .@mvps;
		next;
	}
	
	// Verificar castelos WoE
	mes "[Guild Info]";
	mes "^FFD700Castelos Conquistados:^000000";
	mes " ";
	
	setarray .@castles$[0],
		"prtg_cas01", "prtg_cas02", "prtg_cas03", "prtg_cas04", "prtg_cas05",
		"gefg_cas01", "gefg_cas02", "gefg_cas03", "gefg_cas04", "gefg_cas05";
	
	.@castle_count = 0;
	
	for (.@i = 0; .@i < getarraysize(.@castles$); .@i++) {
		if (getcastledata(.@castles$[.@i], 1) == .@guild_id) {
			.@castle_count++;
			mes "• ^00FF00" + .@castles$[.@i] + "^000000";
		}
	}
	
	if (.@castle_count == 0) {
		mes "^FF0000Nenhum castelo^000000";
	}
	
	next;
	goto L_Start;

// ════════════════════════════════════════════════════════
// GUILD STORAGE
// ════════════════════════════════════════════════════════

L_Storage:
	mes "[Guild Storage]";
	mes "Abrindo guild storage...";
	mes " ";
	mes "^FFD700Lembre-se:^000000";
	mes "• Itens são compartilhados";
	mes "• Suas ações são registradas";
	mes "• Organize após usar";
	close2;
	
	// Registrar log
	.@log_query$ = "INSERT INTO guild_storage_log " +
	                "(guild_id, char_id, char_name, action, timestamp) " +
	                "VALUES (" + .@guild_id + ", " + getcharid(0) + ", '" +
	                escape_sql(strcharinfo(0)) + "', 'OPEN', " + gettimetick(2) + ")";
	query_sql(.@log_query$);
	
	// Abrir
	if (guildopenstorage() == 0) {
		dispbottom "Erro ao abrir guild storage!";
	}
	
	end;

// ════════════════════════════════════════════════════════
// GUILD SKILLS (Guild Master)
// ════════════════════════════════════════════════════════

L_GuildSkills:
	mes "[Guild Skills]";
	mes "Sistema de Guild Skills";
	mes " ";
	mes "Guild Level: " + .@guild_level;
	mes " ";
	mes "Skills disponíveis:";
	next;
	
	switch (select("Extension:Glory Guild:Leadership:Soul Cold:Hawk Eyes:Voltar")) {
		case 1:
			// Extension
			mes "[Guild Skills]";
			mes "^0000FFExtension^000000";
			mes " ";
			mes "Aumenta número de membros.";
			mes "+6 membros por nível (Max 10)";
			mes " ";
			mes "Custo: 50,000 Zeny/nível";
			next;
			
			mes "Qual nível? (1-10)";
			next;
			input .@level, 1, 10;
			
			.@cost = 50000 * .@level;
			
			if (Zeny < .@cost) {
				mes "Zeny insuficiente!";
				close;
			}
			
			mes "Confirmar por " + .@cost + " Zeny?";
			next;
			
			if (select("Sim:Não") == 2) {
				mes "Cancelado.";
				close;
			}
			
			Zeny -= .@cost;
			guildskill 10001, .@level;
			
			mes "^00FF00Extension Lv " + .@level + " aprendida!^000000";
			
			// Dar pontos à guild
			callfunc "GuildAddPoints", .@guild_id, 50, "Aprendeu Guild Skill";
			
			close;
			
		case 2:
		case 3:
		case 4:
		case 5:
			// Implementação similar
			mes "Em desenvolvimento!";
			close;
			
		case 6:
			goto L_Start;
	}

// ════════════════════════════════════════════════════════
// BUFFS TEMPORÁRIOS
// ════════════════════════════════════════════════════════

L_Buffs:
	mes "[Guild Buffs]";
	mes "Ativar buff para toda a guild!";
	next;
	
	// Verificar se já tem buff
	.@buff_expire = getd("$guild_" + .@guild_id + "_buff_expire");
	
	if (.@buff_expire > gettimetick(2)) {
		.@remaining = (.@buff_expire - gettimetick(2)) / 60;
		mes "Buff já ativo!";
		mes "Tempo restante: " + .@remaining + " min";
		close;
	}
	
	mes "Escolha um buff:";
	mes "1. ATK +10% (1h) - 100k";
	mes "2. DEF +20% (1h) - 100k";
	mes "3. EXP +50% (30min) - 200k";
	next;
	
	.@choice = select("ATK:DEF:EXP:Cancelar");
	
	if (.@choice == 4) close;
	
	// Definir dados
	switch (.@choice) {
		case 1: .@name$ = "ATK +10%"; .@cost = 100000; .@duration = 3600; break;
		case 2: .@name$ = "DEF +20%"; .@cost = 100000; .@duration = 3600; break;
		case 3: .@name$ = "EXP +50%"; .@cost = 200000; .@duration = 1800; break;
	}
	
	if (Zeny < .@cost) {
		mes "Zeny insuficiente!";
		close;
	}
	
	Zeny -= .@cost;
	
	// Ativar buff
	setd "$guild_" + .@guild_id + "_buff_expire", gettimetick(2) + .@duration;
	setd "$guild_" + .@guild_id + "_buff_name$", .@name$;
	
	announce "Guild Buff: " + .@name$ + " ativado!", bc_guild | bc_blue;
	
	mes "^00FF00Buff ativado!^000000";
	close;

// ════════════════════════════════════════════════════════
// VIEW SKILLS (Membros)
// ════════════════════════════════════════════════════════

L_ViewSkills:
	mes "[Guild Skills]";
	mes "Skills da guild:";
	mes " ";
	mes "Abra a janela de Guild (Alt+G)";
	mes "e vá na aba Skills para ver";
	mes "todas as skills aprendidas.";
	close;

// ════════════════════════════════════════════════════════
// VIEW BUFFS (Membros)
// ════════════════════════════════════════════════════════

L_ViewBuffs:
	.@buff_expire = getd("$guild_" + .@guild_id + "_buff_expire");
	
	mes "[Guild Buffs]";
	
	if (.@buff_expire <= gettimetick(2)) {
		mes "Nenhum buff ativo no momento.";
	}
	else {
		.@buff_name$ = getd("$guild_" + .@guild_id + "_buff_name$");
		.@remaining = (.@buff_expire - gettimetick(2)) / 60;
		
		mes "Buff ativo: ^00FF00" + .@buff_name$ + "^000000";
		mes "Tempo restante: ^0000FF" + .@remaining + " minutos^000000";
	}
	
	close;

// ════════════════════════════════════════════════════════
// RANKING & STATS
// ════════════════════════════════════════════════════════

L_Ranking:
	mes "[Ranking]";
	mes "Ver ranking de guilds?";
	next;
	
	// Redirecionar para NPC de ranking
	mes "Use o NPC ^0000FFGuild Ranking^000000";
	mes "em Prontera (185,190) para";
	mes "ver o ranking completo!";
	close;

// ════════════════════════════════════════════════════════
// MINHAS STATS
// ════════════════════════════════════════════════════════

L_MyStats:
	mes "[Minhas Stats]";
	mes "^0000FF" + strcharinfo(0) + "^000000";
	mes " ";
	
	// Buscar stats GvG
	.@query$ = "SELECT kills, deaths, assists, mvp_count " +
	            "FROM gvg_player_stats WHERE char_id = " + getcharid(0);
	
	if (query_sql(.@query$, .@k, .@d, .@a, .@mvp) > 0) {
		mes "^FFD700Stats GvG:^000000";
		mes "Kills: " + .@k;
		mes "Deaths: " + .@d;
		mes "Assists: " + .@a;
		mes "MVPs: " + .@mvp;
	}
	else {
		mes "Você ainda não participou";
		mes "de nenhum GvG!";
	}
	
	close;

// ════════════════════════════════════════════════════════
// GVG SYSTEM
// ════════════════════════════════════════════════════════

L_GvG:
	mes "[GvG System]";
	mes "Sistema de Guild vs Guild";
	next;
	
	if (.@is_gm) {
		mes "Use o NPC ^0000FFGvG Arena^000000";
		mes "para desafiar outras guilds!";
	}
	else {
		mes "Ver stats e histórico de GvG.";
		// Implementar
	}
	
	close;

// ════════════════════════════════════════════════════════
// GERENCIAR MEMBROS (GM/Officers)
// ════════════════════════════════════════════════════════

L_ManageMembers:
	mes "[Manage Members]";
	mes "Gerenciamento de membros";
	mes " ";
	mes "Use a janela de Guild (Alt+G)";
	mes "para gerenciar membros, posições";
	mes "e permissões.";
	next;
	
	mes "[Manage Members]";
	mes "Funções disponíveis:";
	mes "• Convidar/Expulsar";
	mes "• Mudar posições";
	mes "• Ajustar permissões";
	mes "• Ver membros offline";
	close;

// ════════════════════════════════════════════════════════
// CONFIGURAÇÕES (Guild Master)
// ════════════════════════════════════════════════════════

L_Config:
	mes "[Configurações]";
	mes "^FF0000Área Restrita - Guild Master^000000";
	next;
	
	mes "[Configurações]";
	mes "O que deseja configurar?";
	next;
	
	switch (select("Mensagem do Dia:Emblem:Notice:Dissolver Guild:Voltar")) {
		case 1:
			mes "Sistema de mensagem do dia";
			mes "em desenvolvimento!";
			close;
		case 2:
			mes "Emblem pode ser mudado";
			mes "na janela de Guild (Alt+G).";
			close;
		case 3:
			mes "Notice system em desenvolvimento!";
			close;
		case 4:
			mes "^FF0000ATENÇÃO!^000000";
			mes "Dissolver guild é PERMANENTE!";
			mes "Todos os dados serão perdidos!";
			next;
			mes "Confirmar dissolução?";
			next;
			if (select("NÃO:SIM, dissolver") == 1) {
				mes "Cancelado.";
				close;
			}
			mes "Digite o nome da guild";
			mes "para confirmar:";
			next;
			input .@confirm$;
			if (.@confirm$ != .@guild_name$) {
				mes "Nome incorreto!";
				close;
			}
			// Implementar dissolução
			mes "Funcionalidade em desenvolvimento!";
			close;
		case 5:
			goto L_Start;
	}

// ════════════════════════════════════════════════════════
// TUTORIAL
// ════════════════════════════════════════════════════════

L_Tutorial:
	mes "[Guild Tutorial]";
	mes "Tutorial completo sobre guilds!";
	// Implementar tutorial
	close;
}
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ Criar Guild Manager centralizado  
✅ Menus dinâmicos por permissão  
✅ Integrar storage, skills, buffs  
✅ Sistema de ranking integrado  
✅ Gerenciamento de membros  
✅ Configurações avançadas  
✅ Interface organizada  
✅ UX/UI otimizada  

---

**Parabéns! Você completou o bloco de Guild Systems!** 🎉

---

**[→ Próxima Aula: Battleground Básico](aula-07-bg-basico.md)**

[← Aula Anterior](aula-05-guild-ranking.md) | [Voltar ao Módulo](README.md)

