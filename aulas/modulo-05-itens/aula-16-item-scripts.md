# Aula 16: Item Scripts Customizados

## 🎯 Objetivo da Aula

Dominar a criação de scripts customizados para itens consumíveis, implementando efeitos especiais únicos, validações complexas, cooldowns, interações com o ambiente, e criando experiências de gameplay inovadoras através de itens programáveis que vão além das mecânicas padrão.

**Duração estimada:** 2h30  
**Nível:** Avançado  
**Pré-requisito:** Aula 15 (Combos)

---

## 📖 O Que São Item Scripts?

### Analogia do Mundo Real

```
POÇÃO MÁGICA vs POÇÃO PROGRAMÁVEL:

Poção Normal:
├─ Cura 100 HP
└─ Fim

Poção Programável:
├─ SE está em combate: cura 100 HP
├─ SE está seguro: cura 150 HP + remove poison
├─ SE é mago: +MATK por 5 min
├─ COOLDOWN: 30 segundos
└─ = COMPORTAMENTO INTELIGENTE!

RAGNAROK = Scripts em itens = PODER INFINITO!
```

---

## 💡 Scripts no item_db.yml

### Estrutura Básica

```yaml
#═══════════════════════════════════════════════════════════
# ESTRUTURA NO item_db.yml
#═══════════════════════════════════════════════════════════

- Id: 12000
  AegisName: Custom_Potion
  Name: Custom Healing Potion
  Type: Healing
  Buy: 1000
  Weight: 10
  Script: |
    // SEU CÓDIGO AQUI!
    itemheal 100, 0;
    dispbottom "Você se sente melhor!";

/*
IMPORTANTE:
- Script: | indica início do bloco
- Indentação obrigatória (2-4 espaços)
- Usa TODOS os comandos de script
- Executa quando item é usado
- Sem function/NPC wrapper
*/

#═══════════════════════════════════════════════════════════
# EXEMPLO 1: Poção com Efeito Extra
#═══════════════════════════════════════════════════════════

- Id: 12001
  AegisName: Power_Potion
  Name: Power Potion
  Type: Healing
  Script: |
    // Cura HP
    itemheal 150, 0;
    
    // Buff temporário
    sc_start SC_INCATKRATE, 60000, 20;
    
    // Feedback
    dispbottom "HP restaurado + ATK aumentado!";
    specialeffect2 EF_HEAL;

/*
EFEITO:
1. Cura 150 HP
2. +20% ATK por 1 minuto
3. Mensagem + efeito visual
*/

#═══════════════════════════════════════════════════════════
# EXEMPLO 2: Item com Validação
#═══════════════════════════════════════════════════════════

- Id: 12002
  AegisName: Combat_Potion
  Name: Combat Potion
  Type: Healing
  Script: |
    // Verificar se está em PvP
    if (getmapflag(strcharinfo(3), mf_pvp)) {
        dispbottom "Não pode usar em PvP!";
        end;
    }
    
    // Verificar cooldown
    if (#combat_potion_cd > gettimetick(2)) {
        .@remaining = #combat_potion_cd - gettimetick(2);
        dispbottom "Cooldown: " + .@remaining + "s";
        end;
    }
    
    // Aplicar efeito
    percentheal 50, 50;
    #combat_potion_cd = gettimetick(2) + 30;
    
    dispbottom "50% HP/SP restaurados!";

/*
CARACTERÍSTICAS:
- Bloqueado em PvP
- Cooldown de 30 segundos
- Cura 50% HP/SP
*/

#═══════════════════════════════════════════════════════════
# EXEMPLO 3: Item de Teleporte
#═══════════════════════════════════════════════════════════

- Id: 12003
  AegisName: Random_Teleport_Scroll
  Name: Random Teleport Scroll
  Type: Usable
  Script: |
    // Verificar se pode teleportar
    if (getmapflag(strcharinfo(3), mf_noteleport)) {
        dispbottom "Não pode teleportar neste mapa!";
        end;
    }
    
    // Verificar se está em combate
    if (checkoption(Option_InCombat)) {
        dispbottom "Não pode usar em combate!";
        end;
    }
    
    // Teleportar para posição aleatória
    .@map$ = strcharinfo(3);
    .@x = rand(50, 300);
    .@y = rand(50, 300);
    
    warp .@map$, .@x, .@y;
    
    specialeffect2 EF_TELEPORTATION;
    dispbottom "Teleportado!";

#═══════════════════════════════════════════════════════════
# EXEMPLO 4: Item de Buff Complexo
#═══════════════════════════════════════════════════════════

- Id: 12004
  AegisName: Power_Elixir
  Name: Power Elixir
  Type: Usable
  Script: |
    // Cooldown global
    if (#power_elixir_cd > gettimetick(2)) {
        .@wait = #power_elixir_cd - gettimetick(2);
        .@minutes = .@wait / 60;
        .@seconds = .@wait % 60;
        dispbottom "Cooldown: " + .@minutes + "m " + .@seconds + "s";
        end;
    }
    
    // Múltiplos buffs
    sc_start SC_INCATKRATE, 300000, 30;    // +30% ATK
    sc_start SC_INCMATKRATE, 300000, 30;   // +30% MATK
    sc_start SC_INCHITRATE, 300000, 20;    // +20% Hit
    sc_start SC_INCDEFRATE, 300000, 15;    // +15% DEF
    
    // Cura completa
    percentheal 100, 100;
    
    // Cooldown de 10 minutos
    #power_elixir_cd = gettimetick(2) + 600;
    
    // Feedback épico
    announce "POWER ELIXIR ATIVADO! Buffs por 5 minutos!", bc_self | bc_blue;
    specialeffect2 EF_ANGEL;
    specialeffect2 EF_BLESSING;
```

---

## 🎓 Demonstração: NPC Item Scripter

```javascript
//═══════════════════════════════════════════════════════════
// ITEM SCRIPTER DEMONSTRATION
// NPC que demonstra conceitos de item scripts
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Scriptador de Itens	4_M_SAGE_C	{
	
	mes "[Scriptador de Itens]";
	mes "^FFD700╔══════════════════════════╗^000000";
	mes "^FFD700║  ITEM SCRIPT MASTER      ║^000000";
	mes "^FFD700╚══════════════════════════╝^000000";
	mes " ";
	mes "Demonstração de item scripts avançados!";
	next;
	
	while(1) {
		mes "[Scriptador]";
		mes "Escolha uma categoria:";
		
		switch(select("Teleporte:Buffs:Quest Items:Combat:Utility:Especiais:Sair")) {
		case 1:
			callsub(S_TeleportItems);
			break;
		case 2:
			callsub(S_BuffItems);
			break;
		case 3:
			callsub(S_QuestItems);
			break;
		case 4:
			callsub(S_CombatItems);
			break;
		case 5:
			callsub(S_UtilityItems);
			break;
		case 6:
			callsub(S_SpecialItems);
			break;
		case 7:
			mes "[Scriptador]";
			mes "Até mais!";
			close;
		}
	}
	end;

//═══════════════════════════════════════════════════════════
// CATEGORIA: Itens de Teleporte
//═══════════════════════════════════════════════════════════

S_TeleportItems:
	mes "[Itens de Teleporte]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	next;
	
	mes "[1. Random Teleport Scroll]";
	mes " ";
	mes "^FFD700Efeito:^000000";
	mes "Teleporta para posição aleatória";
	mes "no mapa atual.";
	mes " ";
	mes "^00FF00Script Exemplo:^000000";
	mes "```";
	mes "if (getmapflag(..., mf_noteleport)) {";
	mes "    dispbottom \"Bloqueado!\";";
	mes "    end;";
	mes "}";
	mes "warp strcharinfo(3), rand(50,300), rand(50,300);";
	mes "```";
	next;
	
	mes "[2. Return Scroll]";
	mes " ";
	mes "^FFD700Efeito:^000000";
	mes "Volta para SavePoint.";
	mes " ";
	mes "^00FF00Script:^000000";
	mes "```";
	mes "if (getmapflag(..., mf_nowarp)) {";
	mes "    end;";
	mes "}";
	mes "warp \"SavePoint\", 0, 0;";
	mes "```";
	next;
	
	mes "[3. Party Teleport]";
	mes " ";
	mes "^FFD700Efeito:^000000";
	mes "Teleporta toda a party para você.";
	mes " ";
	mes "^00FF00Script:^000000";
	mes "```";
	mes "getpartymember getcharid(1), 1;";
	mes "for (.@i = 0; .@i < $@partymembercount; .@i++) {";
	mes "    warp_party_member .@aid, strcharinfo(3), x, y;";
	mes "}";
	mes "```";
	next;
	
	return;

//═══════════════════════════════════════════════════════════
// CATEGORIA: Itens de Buff
//═══════════════════════════════════════════════════════════

S_BuffItems:
	mes "[Itens de Buff]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	next;
	
	mes "[1. Power Elixir]";
	mes " ";
	mes "^FFD700Efeitos:^000000";
	mes "• +30% ATK (5 min)";
	mes "• +30% MATK (5 min)";
	mes "• +20% Hit (5 min)";
	mes "• Cura 100% HP/SP";
	mes " ";
	mes "^FF0000Cooldown: 10 minutos^000000";
	next;
	
	mes "[Script Completo]";
	mes "```yaml";
	mes "Script: |";
	mes "  if (#cd > gettimetick(2)) {";
	mes "    dispbottom \"Cooldown: ...\"";
	mes "    end;";
	mes "  }";
	mes "  sc_start SC_INCATKRATE, 300000, 30;";
	mes "  sc_start SC_INCMATKRATE, 300000, 30;";
	mes "  percentheal 100, 100;";
	mes "  #cd = gettimetick(2) + 600;";
	mes "```";
	next;
	
	mes "[2. Class-Specific Buff]";
	mes " ";
	mes "^FFD700Conceito:^000000";
	mes "Buff diferente para cada classe!";
	mes " ";
	mes "^00FF00Script:^000000";
	mes "```";
	mes "switch (Class) {";
	mes "case Job_Swordman:";
	mes "    sc_start SC_INCATKRATE, 300000, 50;";
	mes "    break;";
	mes "case Job_Magician:";
	mes "    sc_start SC_INCMATKRATE, 300000, 50;";
	mes "    break;";
	mes "}";
	mes "```";
	next;
	
	return;

//═══════════════════════════════════════════════════════════
// CATEGORIA: Quest Items
//═══════════════════════════════════════════════════════════

S_QuestItems:
	mes "[Quest Items]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	next;
	
	mes "[1. Experience Tome]";
	mes " ";
	mes "^FFD700Efeitos:^000000";
	mes "• +100,000 Base EXP";
	mes "• +50,000 Job EXP";
	mes "• 100x Red Potion";
	mes " ";
	mes "^FF0000Uso único^000000";
	mes "^FFD700Level mínimo: 50^000000";
	next;
	
	mes "[Script]";
	mes "```yaml";
	mes "Script: |";
	mes "  if (#exp_tome_used) {";
	mes "    dispbottom \"Já usado!\";";
	mes "    end;";
	mes "  }";
	mes "  if (BaseLevel < 50) {";
	mes "    dispbottom \"Level 50 necessário!\";";
	mes "    end;";
	mes "  }";
	mes "  #exp_tome_used = 1;";
	mes "  getexp 100000, 50000;";
	mes "  getitem 501, 100;";
	mes "  announce \"Tome usado!\", bc_self;";
	mes "```";
	next;
	
	mes "[2. Reward Box]";
	mes " ";
	mes "^FFD700Conceito:^000000";
	mes "Caixa que dá itens aleatórios";
	mes "baseado em probabilidades.";
	mes " ";
	mes "^00FF00Script:^000000";
	mes "```";
	mes ".@roll = rand(1, 100);";
	mes "if (.@roll <= 50) {";
	mes "    getitem 501, 10;  // 50%";
	mes "} else if (.@roll <= 80) {";
	mes "    getitem 502, 5;   // 30%";
	mes "} else if (.@roll <= 95) {";
	mes "    getitem 503, 3;   // 15%";
	mes "} else {";
	mes "    getitem 714, 1;   // 5%";
	mes "}";
	mes "```";
	next;
	
	return;

//═══════════════════════════════════════════════════════════
// CATEGORIA: Combat Items
//═══════════════════════════════════════════════════════════

S_CombatItems:
	mes "[Combat Items]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	next;
	
	mes "[1. Emergency Heal]";
	mes " ";
	mes "^FFD700Conceito:^000000";
	mes "Cura APENAS se HP < 30%!";
	mes " ";
	mes "^00FF00Script:^000000";
	mes "```";
	mes ".@hp_percent = (Hp * 100) / MaxHp;";
	mes "if (.@hp_percent >= 30) {";
	mes "    dispbottom \"HP ainda alto!\";";
	mes "    end;";
	mes "}";
	mes "percentheal 100, 0;";
	mes "dispbottom \"Emergência curada!\";";
	mes "```";
	next;
	
	mes "[2. Combat Boost]";
	mes " ";
	mes "^FFD700Efeito:^000000";
	mes "Buffs APENAS em combate.";
	mes " ";
	mes "^00FF00Script:^000000";
	mes "```";
	mes "if (!checkoption(Option_InCombat)) {";
	mes "    dispbottom \"Use em combate!\";";
	mes "    end;";
	mes "}";
	mes "sc_start SC_INCREASEAGI, 60000, 10;";
	mes "sc_start SC_BLESSING, 60000, 10;";
	mes "```";
	next;
	
	mes "[3. Last Stand]";
	mes " ";
	mes "^FFD700Efeito:^000000";
	mes "Se HP < 10%: Invulnerável 5s!";
	mes " ";
	mes "^00FF00Script:^000000";
	mes "```";
	mes ".@hp_percent = (Hp * 100) / MaxHp;";
	mes "if (.@hp_percent >= 10) {";
	mes "    end;";
	mes "}";
	mes "sc_start SC_AETERNA_IMMUNE, 5000, 1;";
	mes "announce \"LAST STAND ATIVADO!\", bc_self;";
	mes "```";
	next;
	
	return;

//═══════════════════════════════════════════════════════════
// CATEGORIA: Utility Items
//═══════════════════════════════════════════════════════════

S_UtilityItems:
	mes "[Utility Items]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	next;
	
	mes "[1. Identify All]";
	mes " ";
	mes "^FFD700Efeito:^000000";
	mes "Identifica TODOS os itens.";
	mes " ";
	mes "^00FF00Script:^000000";
	mes "```";
	mes "getinventorylist;";
	mes ".@identified = 0;";
	mes "for (.@i = 0; .@i < @inventorylist_count; .@i++) {";
	mes "    if (!@inventorylist_identify[.@i]) {";
	mes "        // Identificar item";
	mes "        .@identified++;";
	mes "    }";
	mes "}";
	mes "dispbottom \"Identificados: \" + .@identified;";
	mes "```";
	next;
	
	mes "[2. Repair Kit]";
	mes " ";
	mes "^FFD700Efeito:^000000";
	mes "Repara equipamentos quebrados.";
	mes " ";
	mes "^00FF00Script:^000000";
	mes "```";
	mes "getinventorylist;";
	mes ".@repaired = 0;";
	mes "for (.@i = 0; .@i < @inventorylist_count; .@i++) {";
	mes "    if (@inventorylist_attribute[.@i] == 1) {";
	mes "        // Reparar (attribute = 0)";
	mes "        .@repaired++;";
	mes "    }";
	mes "}";
	mes "dispbottom \"Reparados: \" + .@repaired;";
	mes "```";
	next;
	
	mes "[3. Weight Reducer]";
	mes " ";
	mes "^FFD700Efeito:^000000";
	mes "Reduz peso temporariamente.";
	mes " ";
	mes "^00FF00Script:^000000";
	mes "```";
	mes "if (#weight_reducer_active) {";
	mes "    dispbottom \"Já ativo!\";";
	mes "    end;";
	mes "}";
	mes "#weight_reducer_active = 1;";
	mes "// Aumentar MaxWeight por 5 min";
	mes "sc_start SC_INCMAXWEIGHT, 300000, 2000;";
	mes "addtimer 300000, \"OnWeightEnd\";";
	mes "```";
	next;
	
	return;

//═══════════════════════════════════════════════════════════
// CATEGORIA: Itens Especiais
//═══════════════════════════════════════════════════════════

S_SpecialItems:
	mes "[Itens Especiais]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	next;
	
	mes "[1. Summon Pet Helper]";
	mes " ";
	mes "^FFD700Efeito:^000000";
	mes "Invoca mob amigável.";
	mes " ";
	mes "^00FF00Script:^000000";
	mes "```";
	mes "if (getmapflag(strcharinfo(3), mf_nomob)) {";
	mes "    dispbottom \"Não pode invocar aqui!\";";
	mes "    end;";
	mes "}";
	mes "// Invocar Poring";
	mes "monster strcharinfo(3), 0, 0, \"Helper\", 1002, 1;";
	mes "dispbottom \"Poring invocado!\";";
	mes "```";
	next;
	
	mes "[2. Guild Buff Item]";
	mes " ";
	mes "^FFD700Efeito:^000000";
	mes "Buffa todos os membros da guild online!";
	mes " ";
	mes "^00FF00Script:^000000";
	mes "```";
	mes "if (getcharid(2) == 0) {";
	mes "    dispbottom \"Sem guild!\";";
	mes "    end;";
	mes "}";
	mes "// Buff para toda guild";
	mes "getguildmember getcharid(2), 1;";
	mes "for (.@i = 0; .@i < $@guildmembercount; .@i++) {";
	mes "    // Aplicar buff se online";
	mes "}";
	mes "```";
	next;
	
	mes "[3. Map-Wide Announcement]";
	mes " ";
	mes "^FFD700Efeito:^000000";
	mes "Envia mensagem para TODO o mapa.";
	mes " ";
	mes "^00FF00Script:^000000";
	mes "```";
	mes "announce strcharinfo(0) + \" usou item especial!\",";
	mes "    bc_map | bc_blue;";
	mes "// Efeito em todos no mapa";
	mes "mapannounce strcharinfo(3),";
	mes "    \"Energia mágica no ar!\",";
	mes "    bc_map;";
	mes "```";
	next;
	
	return;
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **Scripts em itens** - Código no item_db.yml  
✅ **Validações** - Mapflags, cooldowns, requisitos  
✅ **Teleporte** - Warp, random, return  
✅ **Buffs complexos** - Múltiplos efeitos  
✅ **Quest items** - Uso único, recompensas  
✅ **Combat items** - Condicionais em batalha  
✅ **Utility** - Identificar, reparar, peso  
✅ **Especiais** - Summon, guild, map-wide  

### Checklist de Maestria

- [ ] Sei adicionar scripts no item_db.yml?
- [ ] Implemento validações adequadas?
- [ ] Uso cooldowns efetivamente?
- [ ] Crio feedback visual e textual?
- [ ] Considero balance e exploits?
- [ ] Documento scripts claramente?

### Erros Comuns

```javascript
// ❌ ERRO 1: Esquecer indentação no YAML
Script: |
itemheal 100, 0;  // ERRADO! Precisa indentar!

// ✅ CORRETO:
Script: |
  itemheal 100, 0;  // 2 espaços de indentação

// ❌ ERRO 2: Não validar cooldown
sc_start SC_INCATKRATE, 300000, 30;
// Player pode usar infinitamente!

// ✅ CORRETO:
if (#cd > gettimetick(2)) {
    end;
}
sc_start SC_INCATKRATE, 300000, 30;
#cd = gettimetick(2) + 600;

// ❌ ERRO 3: Não consumir o item
// No script do item, ele já é consumido automaticamente
// MAS se usar end; antes de aplicar efeito:
if (condition) {
    end;  // Item consumido mas sem efeito!
}

// ✅ CORRETO:
if (condition) {
    dispbottom "Não pode usar!";
    // Adicionar item de volta se necessário
    // getitem XXX, 1;
    end;
}
```

---

**[→ Próxima Aula: Trade Systems](aula-17-trade-systems.md)**

[← Aula Anterior](aula-15-combos.md) | [Voltar ao Módulo](README.md)
