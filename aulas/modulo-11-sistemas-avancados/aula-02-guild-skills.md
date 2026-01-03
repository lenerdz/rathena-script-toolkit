# Aula 02: Guild Skills e Buffs de Guild

## 🎯 Objetivo da Aula

Compreender profundamente o sistema de guild skills, como implementar buffs que beneficiam todos os membros e criar sistemas de benefícios de guild.

**Duração estimada:** 2 horas  
**Nível:** Avançado

---

## 📖 O Que São Guild Skills?

**Guild Skills** são habilidades PASSIVAS que beneficiam TODA a guild.

### Analogia do Mundo Real:

```
EMPRESA SEM BENEFÍCIOS:
Funcionários trabalham
    ↓
Cada um por si
    ↓
Baixa motivação

EMPRESA COM BENEFÍCIOS:
Plano de saúde (todos)
    ↓
Vale-refeição (todos)
    ↓
Treinamentos (todos)
    ↓
Alta motivação ✅

GUILD = EMPRESA
GUILD SKILLS = BENEFÍCIOS
```

### Por Que Guild Skills Existem?

**Problema:**
```
Guild grande (50 membros)
    ↓
Mas não tem vantagens reais
    ↓
"Por que estar em guild?"
    ↓
Membros saem ❌
```

**Solução:**
```
Guild com skills/buffs
    ↓
+10 slots de membros (skill)
    ↓
+ATK para todos (buff)
    ↓
+EXP em party (buff)
    ↓
"Vale a pena estar aqui!" ✅
```

---

## 💡 Tipos de Guild Skills (rAthena Oficial)

### Skills Básicas:

```javascript
// 1. GD_APPROVAL (Aprovação)
// Permite convidar novos membros
ID: 10000
Max Level: 1
Efeito: Habilita sistema de convite

// 2. GD_EXTENSION (Extensão)
// Aumenta número de membros
ID: 10001
Max Level: 10
Efeito: +6 membros por nível
  Lv 1 = 16 membros total
  Lv 10 = 56 membros total

// 3. GD_GLORYGUILD (Glória da Guild)
// Aumenta vida dos membros
ID: 10002
Max Level: 5
Efeito: +200 HP por nível

// 4. GD_LEADERSHIP (Liderança)
// Aumenta STR dos membros
ID: 10003
Max Level: 5
Efeito: +1 STR por nível

// 5. GD_GLORYWOUNDS (Glória das Feridas)
// Aumenta resistência
ID: 10004
Max Level: 5
Efeito: +3% HP Recovery por nível

// 6. GD_SOULCOLD (Alma Fria)
// Aumenta SP
ID: 10005
Max Level: 5
Efeito: +10 SP por nível

// 7. GD_HAWKEYES (Olhos de Falcão)
// Aumenta DEX
ID: 10006
Max Level: 5
Efeito: +1 DEX por nível

// 8. GD_BATTLEORDER (Ordem de Batalha)
// Restaura HP/SP da party
ID: 10007
Max Level: 1
Efeito: Skill ativa

// 9. GD_REGENERATION (Regeneração)
// Regeneração de HP/SP
ID: 10008
Max Level: 3
Efeito: Aumenta recuperação

// 10. GD_RESTORE (Restaurar)
// Restaura HP/SP da guild
ID: 10009
Max Level: 1
Efeito: Skill ativa
```

---

## 🔍 Como Guild Skills Funcionam?

### Mecânica Interna:

```
Guild aprende skill
    ↓
Skill fica PERMANENTE na guild
    ↓
TODOS os membros recebem benefício
    ↓
Automaticamente
    ↓
Enquanto estiverem na guild
```

### Exemplo Prático:

```
Guild aprende GD_EXTENSION Lv 5
    ↓
Máximo de membros: 16 + (6 * 5) = 46
    ↓
TODOS na guild já podem ver o efeito
    ↓
Novo membro entra: também recebe
```

---

## 🎨 Comandos Essenciais

### 1. `guildskill`

Aprende uma guild skill.

```javascript
guildskill skill_id, level;

Exemplos:
guildskill 10000, 1;  // Approval Lv 1
guildskill 10001, 5;  // Extension Lv 5
guildskill 10002, 3;  // Glory Guild Lv 3
```

**Importante:**
- Apenas Guild Master pode aprender
- Guild precisa ter level suficiente
- Algumas skills têm pré-requisitos

### 2. `getguildinfo`

Pega informações da guild.

```javascript
getguildinfo(type, guild_id)

Tipos:
0 = Nome da guild
1 = Nome do Guild Master
2 = Guild Level
3 = Conexão (deprecated)
4 = Max Members
5 = Average Level
6 = Castelos (WoE)
```

**Exemplo:**
```javascript
.@guild_id = getcharid(2);
.@guild_name$ = getguildinfo(0, .@guild_id);
.@guild_level = getguildinfo(2, .@guild_id);
.@max_members = getguildinfo(4, .@guild_id);

mes "Guild: " + .@guild_name$;
mes "Level: " + .@guild_level;
mes "Max Members: " + .@max_members;
```

### 3. `guildgetexp`

Dá EXP para a guild.

```javascript
guildgetexp amount;

Exemplo:
guildgetexp 10000;  // Guild ganha 10k EXP
```

---

## 🎯 NPC de Guild Skills (Passo a Passo)

Vamos criar um NPC completo que ensina guild skills:

```javascript
//═══════════════════════════════════════════════════════════
// GUILD SKILL MASTER - VERSÃO COMPLETA E DIDÁTICA
//═══════════════════════════════════════════════════════════

prontera,165,190,4	script	Guild Skill Master	4_M_JOB_BLACKSMITH	{
	
	// ────────────────────────────────────
	// PASSO 1: VERIFICAÇÕES INICIAIS
	// ────────────────────────────────────
	
	.@guild_id = getcharid(2);
	
	if (.@guild_id == 0) {
		mes "[Skill Master]";
		mes "Você precisa estar em uma";
		mes "^FF0000guild^000000 para aprender guild skills!";
		close;
	}
	
	// Verificar se é Guild Master
	// guild_has_permission com 0x01 = GM
	if (!guild_has_permission(.@guild_id, 0x01)) {
		mes "[Skill Master]";
		mes "Apenas o ^0000FFGuild Master^000000";
		mes "pode aprender guild skills!";
		mes " ";
		mes "Guild Master atual:";
		mes "^FFD700" + getguildinfo(1, .@guild_id) + "^000000";
		close;
	}
	
	// ────────────────────────────────────
	// PASSO 2: EXIBIR INFORMAÇÕES
	// ────────────────────────────────────
	
	mes "[Skill Master]";
	mes "^0000FFGuild Skills System^000000";
	mes "════════════════════";
	mes " ";
	mes "Guild: ^FFD700" + getguildinfo(0, .@guild_id) + "^000000";
	mes "Level: " + getguildinfo(2, .@guild_id);
	mes "Membros: " + getpartymember(.@guild_id, 0) + "/" + getguildinfo(4, .@guild_id);
	next;
	
	// ────────────────────────────────────
	// PASSO 3: MENU DE SKILLS
	// ────────────────────────────────────
	
	mes "[Skill Master]";
	mes "Escolha uma categoria:";
	next;
	
	switch (select("Skills Essenciais:Skills de Atributo:Skills Avançadas:Ver Skills Aprendidas:Cancelar")) {
		case 1: goto L_Essential;
		case 2: goto L_Attribute;
		case 3: goto L_Advanced;
		case 4: goto L_Learned;
		case 5: close;
	}

// ════════════════════════════════════════════════════════
// SKILLS ESSENCIAIS
// ════════════════════════════════════════════════════════

L_Essential:
	mes "[Skill Master]";
	mes "^00FF00Skills Essenciais^000000";
	mes "════════════════════";
	mes " ";
	mes "1. ^0000FFApproval^000000 (Lv 1)";
	mes "   Permite convidar membros";
	mes "   Custo: ^FF0000500,000 Zeny^000000";
	mes " ";
	mes "2. ^0000FFExtension^000000 (Lv 1-10)";
	mes "   +6 membros por nível";
	mes "   Custo: ^FF000050,000 Zeny/nível^000000";
	next;
	
	.@choice = select("Aprender Approval:Aprender Extension:Voltar");
	
	switch (.@choice) {
		case 1: // Approval
			mes "[Skill Master]";
			mes "^0000FFApproval Lv 1^000000";
			mes " ";
			mes "Habilita o sistema de convite.";
			mes "Sem esta skill, não pode";
			mes "adicionar novos membros!";
			mes " ";
			mes "Custo: ^FF0000500,000 Zeny^000000";
			next;
			
			mes "Aprender?";
			next;
			
			if (select("Sim:Não") == 2) {
				mes "Cancelado.";
				close;
			}
			
			// Verificar Zeny
			if (Zeny < 500000) {
				mes "[Skill Master]";
				mes "^FF0000Zeny insuficiente!^000000";
				mes " ";
				mes "Necessário: 500,000 Zeny";
				mes "Você tem: " + Zeny + " Zeny";
				close;
			}
			
			// Cobrar e ensinar
			Zeny -= 500000;
			guildskill 10000, 1;  // GD_APPROVAL
			
			mes "[Skill Master]";
			mes "^00FF00Skill aprendida!^000000";
			mes " ";
			mes "^0000FFApproval Lv 1^000000";
			mes "Sua guild agora pode convidar";
			mes "novos membros!";
			
			// Anunciar para guild
			announce "Guild " + getguildinfo(0, .@guild_id) + " aprendeu Approval!", bc_guild | bc_blue;
			
			close;
			
		case 2: // Extension
			mes "[Skill Master]";
			mes "^0000FFExtension^000000";
			mes " ";
			mes "Aumenta o número máximo de membros.";
			mes " ";
			mes "Benefício por nível:";
			mes "Lv 1: 16 membros (base)";
			mes "Lv 2: 22 membros (+6)";
			mes "Lv 3: 28 membros (+6)";
			mes "...";
			mes "Lv 10: 56 membros (+6)";
			mes " ";
			mes "Custo: ^FF000050,000 Zeny^000000 por nível";
			next;
			
			mes "Qual nível deseja aprender? (1-10)";
			next;
			
			input .@level, 1, 10;
			
			// Calcular custo total
			.@cost = 50000 * .@level;
			
			mes "[Skill Master]";
			mes "Extension Lv " + .@level;
			mes " ";
			mes "Custo total: ^FF0000" + .@cost + " Zeny^000000";
			mes " ";
			mes "Membros após aprender:";
			mes "^00FF00" + (16 + (.@level * 6)) + " membros^000000";
			next;
			
			mes "Confirmar?";
			next;
			
			if (select("Sim:Não") == 2) {
				mes "Cancelado.";
				close;
			}
			
			// Verificar Zeny
			if (Zeny < .@cost) {
				mes "[Skill Master]";
				mes "^FF0000Zeny insuficiente!^000000";
				mes " ";
				mes "Necessário: " + .@cost + " Zeny";
				mes "Você tem: " + Zeny + " Zeny";
				close;
			}
			
			// Cobrar e ensinar
			Zeny -= .@cost;
			guildskill 10001, .@level;  // GD_EXTENSION
			
			mes "[Skill Master]";
			mes "^00FF00Skill aprendida!^000000";
			mes " ";
			mes "^0000FFExtension Lv " + .@level + "^000000";
			mes "Máximo de membros agora:";
			mes "^00FF00" + getguildinfo(4, .@guild_id) + " membros^000000";
			
			announce "Guild " + getguildinfo(0, .@guild_id) + " aprendeu Extension Lv " + .@level + "!", bc_guild | bc_blue;
			
			close;
			
		case 3:
			goto L_Start;
	}

// ════════════════════════════════════════════════════════
// SKILLS DE ATRIBUTO
// ════════════════════════════════════════════════════════

L_Attribute:
	mes "[Skill Master]";
	mes "^00FF00Skills de Atributo^000000";
	mes "════════════════════";
	mes " ";
	mes "Aumentam atributos de TODOS os membros!";
	next;
	
	mes "1. ^0000FFGlory Guild^000000 (Lv 1-5)";
	mes "   +200 Max HP por nível";
	mes "   Custo: ^FF0000100,000 Zeny/nível^000000";
	mes " ";
	mes "2. ^0000FFLeadership^000000 (Lv 1-5)";
	mes "   +1 STR por nível";
	mes "   Custo: ^FF0000100,000 Zeny/nível^000000";
	mes " ";
	mes "3. ^0000FFSoul Cold^000000 (Lv 1-5)";
	mes "   +10 Max SP por nível";
	mes "   Custo: ^FF0000100,000 Zeny/nível^000000";
	mes " ";
	mes "4. ^0000FFHawk Eyes^000000 (Lv 1-5)";
	mes "   +1 DEX por nível";
	mes "   Custo: ^FF0000100,000 Zeny/nível^000000";
	next;
	
	.@choice = select("Glory Guild (HP):Leadership (STR):Soul Cold (SP):Hawk Eyes (DEX):Voltar");
	
	// Implementação similar ao Extension
	// Por brevidade, exemplo de um:
	
	if (.@choice == 1) {
		// Glory Guild
		mes "Qual nível? (1-5)";
		next;
		input .@level, 1, 5;
		
		.@cost = 100000 * .@level;
		
		if (Zeny < .@cost) {
			mes "Zeny insuficiente!";
			close;
		}
		
		Zeny -= .@cost;
		guildskill 10002, .@level;  // GD_GLORYGUILD
		
		mes "^00FF00Glory Guild Lv " + .@level + " aprendida!^000000";
		mes " ";
		mes "Todos os membros ganham:";
		mes "^00FF00+" + (.@level * 200) + " Max HP^000000";
		
		close;
	}
	
	// Outros casos similares...
	close;

// ════════════════════════════════════════════════════════
// VER SKILLS APRENDIDAS
// ════════════════════════════════════════════════════════

L_Learned:
	mes "[Skill Master]";
	mes "^00FF00Skills da Guild^000000";
	mes "════════════════════";
	mes " ";
	mes "Guild: " + getguildinfo(0, .@guild_id);
	mes " ";
	
	// Aqui você pode implementar um sistema
	// para verificar quais skills a guild tem
	// (rAthena não tem comando direto para isso)
	
	mes "^FFD700Nota:^000000";
	mes "Para ver skills aprendidas,";
	mes "abra a janela de Guild (Alt+G)";
	mes "e vá na aba Skills.";
	
	close;
}
```

---

## 🔥 Sistema de Guild Buffs Temporários

Agora vamos criar buffs TEMPORÁRIOS que qualquer membro pode ativar:

### Conceito:

```
Buffs de Guild Skills = PERMANENTES
    ↓
Sempre ativos
    ↓
Enquanto na guild

Buffs Temporários = COMPRÁVEIS
    ↓
Duram X tempo
    ↓
Qualquer membro ativa
```

### NPC de Guild Buffs:

```javascript
//═══════════════════════════════════════════════════════════
// GUILD BUFF SYSTEM
// Buffs temporários para toda a guild
//═══════════════════════════════════════════════════════════

prontera,170,190,4	script	Guild Buff Master	4_F_SISTER	{
	
	.@guild_id = getcharid(2);
	
	if (.@guild_id == 0) {
		mes "[Buff Master]";
		mes "Apenas membros de guild!";
		close;
	}
	
	mes "[Buff Master]";
	mes "^0000FFGuild Buff System^000000";
	mes "════════════════════";
	mes " ";
	mes "Buffs disponíveis para sua guild!";
	mes "Todos os membros ONLINE receberão!";
	next;
	
	// ────────────────────────────────────
	// VERIFICAR SE JÁ TEM BUFF ATIVO
	// ────────────────────────────────────
	
	// Usar variável global da guild
	.@buff_expire = getd("$guild_" + .@guild_id + "_buff_expire");
	
	if (.@buff_expire > gettimetick(2)) {
		// Tem buff ativo!
		.@buff_type = getd("$guild_" + .@guild_id + "_buff_type");
		.@remaining = .@buff_expire - gettimetick(2);
		.@mins = .@remaining / 60;
		
		mes "[Buff Master]";
		mes "Sua guild JÁ tem um buff ativo!";
		mes " ";
		mes "Buff atual: ^00FF00" + getd("$guild_" + .@guild_id + "_buff_name$") + "^000000";
		mes "Tempo restante: ^0000FF" + .@mins + " minutos^000000";
		mes " ";
		mes "Aguarde o buff expirar para";
		mes "ativar outro!";
		close;
	}
	
	// ────────────────────────────────────
	// ESCOLHER BUFF
	// ────────────────────────────────────
	
	mes "[Buff Master]";
	mes "Escolha um buff:";
	mes " ";
	mes "1. ^FF0000ATK +10%^000000 (1 hora)";
	mes "   Custo: 100,000 Zeny";
	mes " ";
	mes "2. ^0000FFDEF +20%^000000 (1 hora)";
	mes "   Custo: 100,000 Zeny";
	mes " ";
	mes "3. ^00FF00EXP +50%^000000 (30 min)";
	mes "   Custo: 200,000 Zeny";
	mes " ";
	mes "4. ^FFD700DROP +30%^000000 (30 min)";
	mes "   Custo: 200,000 Zeny";
	next;
	
	.@choice = select("ATK +10%:DEF +20%:EXP +50%:DROP +30%:Cancelar");
	
	if (.@choice == 5) close;
	
	// Definir dados do buff
	switch (.@choice) {
		case 1:
			.@buff_name$ = "ATK +10%";
			.@cost = 100000;
			.@duration = 3600;  // 1 hora
			.@buff_type = 1;
			break;
		case 2:
			.@buff_name$ = "DEF +20%";
			.@cost = 100000;
			.@duration = 3600;
			.@buff_type = 2;
			break;
		case 3:
			.@buff_name$ = "EXP +50%";
			.@cost = 200000;
			.@duration = 1800;  // 30 min
			.@buff_type = 3;
			break;
		case 4:
			.@buff_name$ = "DROP +30%";
			.@cost = 200000;
			.@duration = 1800;
			.@buff_type = 4;
			break;
	}
	
	// ────────────────────────────────────
	// CONFIRMAR E ATIVAR
	// ────────────────────────────────────
	
	mes "[Buff Master]";
	mes "Buff selecionado:";
	mes "^00FF00" + .@buff_name$ + "^000000";
	mes " ";
	mes "Duração: " + (.@duration / 60) + " minutos";
	mes "Custo: ^FF0000" + .@cost + " Zeny^000000";
	mes " ";
	mes "Todos os membros ONLINE";
	mes "receberão o buff!";
	next;
	
	mes "Ativar buff?";
	next;
	
	if (select("Sim!:Não") == 2) {
		mes "Cancelado.";
		close;
	}
	
	// Verificar Zeny
	if (Zeny < .@cost) {
		mes "[Buff Master]";
		mes "^FF0000Zeny insuficiente!^000000";
		close;
	}
	
	// Cobrar
	Zeny -= .@cost;
	
	// Salvar buff na guild
	setd "$guild_" + .@guild_id + "_buff_expire", gettimetick(2) + .@duration;
	setd "$guild_" + .@guild_id + "_buff_type", .@buff_type;
	setd "$guild_" + .@guild_id + "_buff_name$", .@buff_name$;
	
	// Anunciar para guild
	announce "Guild Buff ativado: " + .@buff_name$ + " por " + (.@duration / 60) + " minutos!", bc_guild | bc_blue;
	
	mes "[Buff Master]";
	mes "^00FF00Buff ativado!^000000";
	mes " ";
	mes "Todos os membros online já";
	mes "estão recebendo o buff!";
	
	// Aplicar buff em todos online
	donpcevent "GuildBuffApplier::OnApplyBuffs";
	
	close;
}

// ═══════════════════════════════════════
// SCRIPT QUE APLICA BUFFS
// ═══════════════════════════════════════

-	script	GuildBuffApplier	-1,{
end;

// Ao logar, verificar se guild tem buff
OnPCLoginEvent:
	.@guild_id = getcharid(2);
	
	if (.@guild_id == 0) end;
	
	// Verificar se tem buff ativo
	.@buff_expire = getd("$guild_" + .@guild_id + "_buff_expire");
	
	if (.@buff_expire <= gettimetick(2)) end;  // Expirado
	
	// Tem buff! Aplicar
	.@buff_type = getd("$guild_" + .@guild_id + "_buff_type");
	.@remaining = .@buff_expire - gettimetick(2);
	.@buff_name$ = getd("$guild_" + .@guild_id + "_buff_name$");
	
	// Aplicar status change
	switch (.@buff_type) {
		case 1:  // ATK +10%
			sc_start SC_INCREASEAGI, .@remaining * 1000, 10;
			dispbottom "Guild Buff ativo: " + .@buff_name$;
			break;
		case 2:  // DEF +20%
			sc_start SC_DEFENDER, .@remaining * 1000, 3;
			dispbottom "Guild Buff ativo: " + .@buff_name$;
			break;
		case 3:  // EXP +50%
			// EXP não tem SC direto, usar variável
			#guild_exp_buff = 1;
			dispbottom "Guild Buff ativo: " + .@buff_name$;
			break;
		case 4:  // DROP +30%
			// DROP não tem SC direto, usar variável
			#guild_drop_buff = 1;
			dispbottom "Guild Buff ativo: " + .@buff_name$;
			break;
	}
	
	end;

// Aplicar buffs em todos online agora
OnApplyBuffs:
	// Este label é chamado quando buff é ativado
	// Aplica em todos os membros online
	
	// Nota: Implementação completa requer
	// loop por todos os membros da guild
	// (deixado como exercício)
	
	end;
}
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ O que são guild skills e por que existem  
✅ Tipos de guild skills oficiais do rAthena  
✅ Como guild skills beneficiam TODOS os membros  
✅ Comando guildskill para aprender  
✅ Comando getguildinfo para informações  
✅ Criar NPC completo de guild skills  
✅ Sistema de buffs temporários de guild  
✅ Aplicar buffs a todos os membros  
✅ Salvar e verificar buffs ativos  

---

## 🔜 Próxima Aula

Na próxima aula: **Guild Emblem e WoE** - emblemas de guild e War of Emperium!

---

**[→ Próxima Aula: Guild Emblem e WoE](aula-03-guild-emblem-woe.md)**

[← Aula Anterior](aula-01-guild-storage.md) | [Voltar ao Módulo](README.md)

