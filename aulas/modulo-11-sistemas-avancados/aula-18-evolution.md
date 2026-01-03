# Aula 18: Evolution Systems (Pet/Hom/Merc)

## 🎯 Objetivo da Aula

Criar sistemas customizados de evolução para pets, homunculus e mercenários com mecânicas únicas.

**Duração estimada:** 1h 30min | **Nível:** Expert

---

## 📖 Conceito de Evolution Systems

**Evolution** = Transformação de companheiros em formas mais poderosas.

### Mecânicas Possíveis:

```
1. Level-based (Lv 99 → Evolve)
2. Item-based (Collect items → Evolve)
3. Quest-based (Complete quest → Evolve)
4. Time-based (X dias → Evolve)
5. Hybrid (Multiple requirements)
```

---

## 💡 Sistema de Pet Evolution Customizado

```javascript
//═══════════════════════════════════════════════════════════
// CUSTOM PET EVOLUTION SYSTEM
//═══════════════════════════════════════════════════════════

prontera,160,185,4	script	Pet Evolutionist	4_F_VALKYRIE	{
	
	if (getpetinfo(0) == 0) {
		mes "Você precisa de um pet!";
		close;
	}
	
	.@pet_class = getpetinfo(1);
	.@intimacy = getpetinfo(3);
	
	mes "[Pet Evolutionist]";
	mes "Sistema de Evolução de Pets!";
	next;
	
	// Definir evoluções possíveis
	setarray .@from[0], 1002, 1113, 1063, 1031;  // Poring, Drops, Lunatic, Poporing
	setarray .@to[0], 1242, 1784, 1219, 1784;     // Marin, Gremlin Familiar...
	setarray .@items[0], 969, 991, 7938, 7227;    // Items necessários
	setarray .@amounts[0], 10, 5, 20, 15;
	
	// Buscar evolução
	.@found = -1;
	for (.@i = 0; .@i < getarraysize(.@from); .@i++) {
		if (.@from[.@i] == .@pet_class) {
			.@found = .@i;
			break;
		}
	}
	
	if (.@found == -1) {
		mes "Seu pet não pode evoluir!";
		close;
	}
	
	// Mostrar requisitos
	mes "Evoluir para: ^00FF00" + strmobinfo(1, .@to[.@found]) + "^000000";
	mes " ";
	mes "Requisitos:";
	mes "• Intimacy: 1000";
	mes "• " + .@amounts[.@found] + "x " + getitemname(.@items[.@found]);
	next;
	
	// Verificar
	if (.@intimacy < 1000) {
		mes "Intimacy insuficiente!";
		close;
	}
	
	if (countitem(.@items[.@found]) < .@amounts[.@found]) {
		mes "Itens insuficientes!";
		close;
	}
	
	// Evoluir
	delitem .@items[.@found], .@amounts[.@found];
	
	// Remover pet atual e dar novo egg
	makepet .@to[.@found];
	
	mes "^00FF00Pet evoluído!^000000";
	specialeffect2 EF_ABSORBSPIRITS;
	close;
}
```

---

## 🔥 Sistema de Homunculus Growth

```javascript
//═══════════════════════════════════════════════════════════
// HOMUNCULUS GROWTH STAGES
//═══════════════════════════════════════════════════════════

-	script	HomGrowthSystem	-1,{
end;

OnPCLevelUpEvent:
	// Verificar se tem homunculus
	if (!checkhomcall()) end;
	
	.@hom_level = gethominfo(6);
	
	// Growth stages com bônus
	if (.@hom_level == 50) {
		announce "Seu Homunculus atingiu nível 50! Bônus desbloqueado!", bc_self | bc_blue;
		// Dar item de recompensa
		getitem 12414, 1;  // Aspersio Scroll
	}
	else if (.@hom_level == 75) {
		announce "Seu Homunculus atingiu nível 75! Skill especial!", bc_self | bc_blue;
		getitem 12415, 1;  // Assumptio Scroll
	}
	else if (.@hom_level == 99) {
		announce "Seu Homunculus atingiu nível MÁXIMO! Pronto para evoluir!", bc_self | bc_WoE;
		getitem 7227, 5;  // TCG Card
	}
	
	end;
}
```

---

## 🎁 Mercenary Upgrade System

```javascript
//═══════════════════════════════════════════════════════════
// MERCENARY TIER UPGRADE
//═══════════════════════════════════════════════════════════

prontera,145,185,4	script	Merc Upgrader	4_M_ARMORMAN	{
	
	mes "[Merc Upgrader]";
	mes "Upgrade de Mercenários!";
	mes " ";
	mes "Transforme seu mercenário";
	mes "em uma versão ELITE!";
	next;
	
	if (getmercinfo(0) == 0) {
		mes "Você precisa de um mercenário!";
		close;
	}
	
	.@merc_class = getmercinfo(1);
	.@merc_kills = getmercinfo(6);
	
	// Definir upgrades
	switch (.@merc_class) {
		case 6017:  // Archer → Elite Archer
			.@new_merc = 6020;
			.@req_kills = 100;
			.@req_item = 1723;  // Arbalest
			break;
		case 6018:  // Swordsman → Elite Swordsman
			.@new_merc = 6021;
			.@req_kills = 100;
			.@req_item = 1185;  // Violet Fear
			break;
		default:
			mes "Seu mercenário não pode ser upado!";
			close;
	}
	
	mes "Upgrade para: ELITE";
	mes " ";
	mes "Requisitos:";
	mes "• 100 Kills (atual: " + .@merc_kills + ")";
	mes "• 1x " + getitemname(.@req_item);
	next;
	
	if (.@merc_kills < .@req_kills) {
		mes "Kills insuficientes!";
		close;
	}
	
	if (countitem(.@req_item) < 1) {
		mes "Item faltando!";
		close;
	}
	
	// Upgrade
	delitem .@req_item, 1;
	mercenary_delete;
	mercenary_create .@new_merc, 3600000;  // 1h
	
	mes "^00FF00MERCENARY UPGRADED!^000000";
	specialeffect2 EF_COIN;
	close;
}
```

---

## 📚 Resumo

✅ Pet evolution customizada  
✅ Homunculus growth stages  
✅ Mercenary tier upgrades  
✅ Reward systems  

---

**[→ Próxima Aula: Achievement System](aula-19-achievement-system.md)**

[← Aula Anterior](aula-17-mercenary.md) | [Voltar ao Módulo](README.md)

