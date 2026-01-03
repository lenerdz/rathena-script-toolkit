# Aula 15: Pet System Completo

## 🎯 Objetivo da Aula

Dominar o sistema de pets do rAthena: captura, evolução, intimacy, skills de pet e customização completa.

**Duração estimada:** 2 horas  
**Nível:** Avançado

---

## 📖 Sistema de Pets - Conceitos

### O Que São Pets?

**Pets** = Companheiros que seguem o jogador e fornecem benefícios.

### Como Funciona:

```
1. CAPTURAR um monstro com Taming Item
2. Monstro vira OVO (Egg)
3. CHOCAR o ovo → Pet nasce
4. Pet SEGUE o jogador
5. Alimentar para manter INTIMACY
6. Intimacy alta = BÔNUS
```

---

## 💡 Comandos de Pet

### 1. `bpet` - Criar Pet Direto

```javascript
bpet mob_id;

// Exemplo: Criar pet Poring
bpet 1002;
```

**Nota:** Cria pet SEM precisar de ovo ou taming item.

### 2. `catchpet` - Capturar Pet

```javascript
catchpet mob_id;

// Exemplo: Tentar capturar Poring
catchpet 1002;
```

**Nota:** Precisa estar próximo do monstro.

### 3. `birthpet` - Chocar Ovo

```javascript
birthpet;
```

Transforma ovo no inventário em pet ativo.

### 4. `makepet` - Dar Ovo

```javascript
makepet mob_id;

// Dá o ovo do pet (não chocado)
makepet 1002;  // Ovo de Poring
```

### 5. `getpetinfo` - Informações do Pet

```javascript
getpetinfo(type)

Tipos:
0 = Pet ID
1 = Pet Class (mob_id)
2 = Pet Name
3 = Intimacy (0-1000)
4 = Hunger (0-100)
5 = Rename flag
```

**Exemplo:**
```javascript
.@intimacy = getpetinfo(3);

if (.@intimacy >= 900) {
	mes "Seu pet te ama!";
}
```

### 6. Pet Skills e Bônus

```javascript
// petskillbonus - Bônus passivo
petskillbonus bonus_type, value, duration, time_active;

// petskillsupport - Skill de suporte
petskillsupport skill_id, skill_level, delay, hp_rate, sp_rate;

// petskillattack - Skill de ataque
petskillattack skill_id, damage, target_count, rate, bonusrate;
```

---

## 🎨 Pet Database (mob_db.txt / pet_db.txt)

### Estrutura pet_db.txt:

```
// MobID, PetName, JName, LureID, EggID, EquipID, FoodID, Fullness, HungryDelay, ...

1002,PORING,Poring,619,9001,10013,531,80,60,1,30,250,400,...
```

**Campos:**
- `MobID`: ID do monstro
- `LureID`: Item para capturar (Taming Item)
- `EggID`: ID do ovo
- `EquipID`: Acessório do pet
- `FoodID`: Comida favorita
- `Intimacy`: Taxa de crescimento

---

## 🔧 NPC de Pet System

### 1. NPC de Taming Items

```javascript
//═══════════════════════════════════════════════════════════
// PET TAMER NPC
//═══════════════════════════════════════════════════════════

prontera,145,175,4	script	Pet Tamer	4_M_YOUNGKNIGHT	{
	
	mes "[Pet Tamer]";
	mes "Bem-vindo ao Pet System!";
	mes " ";
	mes "Eu vendo itens para capturar pets.";
	next;
	
	mes "[Pet Tamer]";
	mes "Qual pet deseja capturar?";
	next;
	
	switch (select("Poring:Drops:Lunatic:Savage Babe:Yoyo:Cancelar")) {
		case 1:
			.@item = 619;    // Unripe Apple (Poring)
			.@name$ = "Poring";
			.@price = 5000;
			break;
		case 2:
			.@item = 620;    // Orange Juice (Drops)
			.@name$ = "Drops";
			.@price = 5000;
			break;
		case 3:
			.@item = 622;    // Rainbow Carrot (Lunatic)
			.@name$ = "Lunatic";
			.@price = 10000;
			break;
		case 4:
			.@item = 623;    // Earthworm the Dude (Savage Babe)
			.@name$ = "Savage Babe";
			.@price = 15000;
			break;
		case 5:
			.@item = 624;    // Singing Flower (Yoyo)
			.@name$ = "Yoyo";
			.@price = 20000;
			break;
		case 6:
			close;
	}
	
	mes "[Pet Tamer]";
	mes "Taming Item: ^0000FF" + getitemname(.@item) + "^000000";
	mes "Preço: ^FF0000" + .@price + " Zeny^000000";
	next;
	
	mes "Comprar?";
	next;
	
	if (select("Sim:Não") == 2) {
		mes "Volte quando quiser!";
		close;
	}
	
	if (Zeny < .@price) {
		mes "[Pet Tamer]";
		mes "Zeny insuficiente!";
		close;
	}
	
	if (checkweight(.@item, 1) == 0) {
		mes "Inventário cheio!";
		close;
	}
	
	Zeny -= .@price;
	getitem .@item, 1;
	
	mes "[Pet Tamer]";
	mes "^00FF00Compra realizada!^000000";
	mes " ";
	mes "Use o item próximo a um " + .@name$ + " para capturá-lo!";
	close;
}
```

### 2. NPC de Pet Info

```javascript
//═══════════════════════════════════════════════════════════
// PET INFORMATION NPC
//═══════════════════════════════════════════════════════════

prontera,150,175,4	script	Pet Info	4_F_TELEPORTER	{
	
	// Verificar se tem pet
	if (getpetinfo(0) == 0) {
		mes "[Pet Info]";
		mes "Você não tem um pet ativo!";
		mes " ";
		mes "Capture um monstro com";
		mes "um Taming Item e choque o ovo!";
		close;
	}
	
	// Pegar informações
	.@pet_class = getpetinfo(1);
	.@pet_name$ = getpetinfo(2);
	.@intimacy = getpetinfo(3);
	.@hunger = getpetinfo(4);
	
	mes "[Pet Info]";
	mes "^0000FFInformações do Pet^000000";
	mes "════════════════════";
	mes " ";
	mes "Nome: ^FFD700" + .@pet_name$ + "^000000";
	mes "Tipo: " + strmobinfo(1, .@pet_class);
	mes " ";
	mes "Intimacy: ^00FF00" + .@intimacy + "/1000^000000";
	mes "Fome: ^FF0000" + .@hunger + "/100^000000";
	next;
	
	// Status baseado em intimacy
	mes "[Pet Info]";
	mes "Status do relacionamento:";
	mes " ";
	
	if (.@intimacy >= 900) {
		mes "^00FF00❤ MUITO AMIGÁVEL ❤^000000";
		mes "Seu pet te ama muito!";
		mes "Bônus máximo ativo!";
	}
	else if (.@intimacy >= 750) {
		mes "^0000FF😊 AMIGÁVEL^000000";
		mes "Seu pet está feliz!";
		mes "Bônus médio ativo.";
	}
	else if (.@intimacy >= 500) {
		mes "^FFD700😐 NEUTRO^000000";
		mes "Seu pet está okay.";
		mes "Bônus baixo.";
	}
	else if (.@intimacy >= 250) {
		mes "^FF0000😟 INFELIZ^000000";
		mes "Seu pet não está feliz!";
		mes "Alimente-o!";
	}
	else {
		mes "^FF0000😡 MUITO INFELIZ^000000";
		mes "Seu pet pode fugir!";
		mes "Alimente urgente!";
	}
	
	next;
	
	mes "[Pet Info]";
	mes "O que deseja fazer?";
	next;
	
	switch (select("Alimentar Pet:Renomear Pet:Informações:Voltar")) {
		case 1: goto L_Feed;
		case 2: goto L_Rename;
		case 3: goto L_MoreInfo;
		case 4: close;
	}

L_Feed:
	mes "[Pet Info]";
	mes "Use a comida favorita do seu pet";
	mes "para aumentar intimacy!";
	mes " ";
	
	// Cada pet tem comida favorita
	// (Aqui seria checado via pet_db)
	mes "Comida favorita:";
	
	switch (.@pet_class) {
		case 1002:  // Poring
			mes "^00FF00Apple^000000";
			break;
		case 1113:  // Drops
			mes "^00FF00Orange Juice^000000";
			break;
		default:
			mes "^FF0000Desconhecida^000000";
	}
	
	close;

L_Rename:
	// Verificar se já renomeou
	if (getpetinfo(5) == 1) {
		mes "[Pet Info]";
		mes "Você já renomeou este pet!";
		mes "Não é possível renomear novamente.";
		close;
	}
	
	mes "[Pet Info]";
	mes "Digite o novo nome:";
	mes "(Máximo 24 caracteres)";
	next;
	
	input .@new_name$;
	
	// Validar nome
	if (getstrlen(.@new_name$) < 3) {
		mes "Nome muito curto!";
		close;
	}
	
	if (getstrlen(.@new_name$) > 24) {
		mes "Nome muito longo!";
		close;
	}
	
	mes "[Pet Info]";
	mes "Renomear para:";
	mes "^0000FF" + .@new_name$ + "^000000";
	mes " ";
	mes "Confirmar? (^FF0000Irreversível!^000000)";
	next;
	
	if (select("Sim:Não") == 2) {
		mes "Cancelado.";
		close;
	}
	
	// Renomear (via atcommand)
	atcommand "@petren " + .@new_name$;
	
	mes "[Pet Info]";
	mes "^00FF00Pet renomeado!^000000";
	close;

L_MoreInfo:
	mes "[Pet Info]";
	mes "^FFD700Dicas de Pet:^000000";
	mes " ";
	mes "• Alimente seu pet regularmente";
	mes "• Intimacy alta = melhores bônus";
	mes "• Pets podem fugir se muito infelizes";
	mes "• Cada pet tem comida favorita";
	mes "• Alguns pets dão skills especiais";
	close;
}
```

---

## 🎁 Pet Bônus Customizados

```javascript
//═══════════════════════════════════════════════════════════
// CUSTOM PET BONUS SYSTEM
//═══════════════════════════════════════════════════════════

-	script	CustomPetBonus	-1,{
end;

OnPCLoginEvent:
	// Verificar se tem pet
	if (getpetinfo(0) == 0) end;
	
	// Pegar intimacy
	.@intimacy = getpetinfo(3);
	
	if (.@intimacy < 900) end;  // Apenas intimacy muito alta
	
	// Pegar classe do pet
	.@pet_class = getpetinfo(1);
	
	// Aplicar bônus baseado no pet
	switch (.@pet_class) {
		case 1002:  // Poring
			// +1 ALL STATS
			bonus bAllStats, 1;
			dispbottom "Pet Bonus: +1 ALL STATS (Poring)";
			break;
			
		case 1113:  // Drops
			// +50 HP
			bonus bMaxHP, 50;
			dispbottom "Pet Bonus: +50 HP (Drops)";
			break;
			
		case 1063:  // Lunatic
			// +10% FLEE
			bonus bFlee, 10;
			dispbottom "Pet Bonus: +10 FLEE (Lunatic)";
			break;
			
		case 1031:  // Poporing
			// +3% Potion Effectiveness
			bonus bHealPower, 3;
			dispbottom "Pet Bonus: +3% Healing (Poporing)";
			break;
			
		case 1242:  // Marin
			// Water resistance
			bonus2 bSubEle, Ele_Water, 5;
			dispbottom "Pet Bonus: Water Resistance +5% (Marin)";
			break;
	}
	
	end;
}
```

---

## 🧪 Pet Quest Customizado

```javascript
//═══════════════════════════════════════════════════════════
// PET EVOLUTION QUEST
//═══════════════════════════════════════════════════════════

prontera,155,175,4	script	Pet Evolutionist	4_M_SAGE_A	{
	
	mes "[Pet Evolutionist]";
	mes "Eu posso evoluir seu pet!";
	mes " ";
	mes "Mas apenas pets com intimacy";
	mes "máxima e um item especial.";
	next;
	
	// Verificar pet
	if (getpetinfo(0) == 0) {
		mes "[Pet Evolutionist]";
		mes "Você não tem um pet!";
		close;
	}
	
	.@pet_class = getpetinfo(1);
	.@intimacy = getpetinfo(3);
	
	// Verificar intimacy
	if (.@intimacy < 1000) {
		mes "[Pet Evolutionist]";
		mes "Seu pet ainda não está pronto!";
		mes " ";
		mes "Intimacy atual: ^FF0000" + .@intimacy + "/1000^000000";
		mes " ";
		mes "Alimente e cuide bem dele!";
		close;
	}
	
	// Opções de evolução
	mes "[Pet Evolutionist]";
	mes "Seu pet: ^0000FF" + strmobinfo(1, .@pet_class) + "^000000";
	mes " ";
	
	// Definir evoluções possíveis
	switch (.@pet_class) {
		case 1002:  // Poring → Mastering
			.@new_pet = 1090;
			.@new_name$ = "Mastering";
			.@item_needed = 969;  // Gold
			.@item_amt = 10;
			break;
			
		case 1113:  // Drops → Marin
			.@new_pet = 1242;
			.@new_name$ = "Marin";
			.@item_needed = 991;  // Crystal Blue
			.@item_amt = 5;
			break;
			
		default:
			mes "Seu pet não pode evoluir!";
			close;
	}
	
	mes "Pode evoluir para: ^00FF00" + .@new_name$ + "^000000";
	mes " ";
	mes "Item necessário:";
	mes "^FF0000" + .@item_amt + "x " + getitemname(.@item_needed) + "^000000";
	next;
	
	mes "Evoluir?";
	next;
	
	if (select("Sim!:Não") == 2) {
		mes "Volte quando decidir!";
		close;
	}
	
	// Verificar item
	if (countitem(.@item_needed) < .@item_amt) {
		mes "[Pet Evolutionist]";
		mes "Você não tem os itens!";
		close;
	}
	
	// Remover itens
	delitem .@item_needed, .@item_amt;
	
	// "Evoluir" pet (remover atual, dar novo)
	// Nota: Não há comando direto para evoluir pet
	// Implementação real precisaria de source edit
	
	mes "[Pet Evolutionist]";
	mes "^00FF00Pet evoluído com sucesso!^000000";
	mes " ";
	mes "Seu " + strmobinfo(1, .@pet_class) + " agora é um " + .@new_name$ + "!";
	
	// Efeito visual
	specialeffect2 EF_SPHERE;
	
	// Dar ovo do novo pet
	makepet .@new_pet;
	
	close;
}
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ Comandos de pet (bpet, catchpet, getpetinfo)  
✅ Sistema de intimacy e hunger  
✅ NPC de venda de taming items  
✅ NPC de informações de pet  
✅ Sistema de pet bônus customizado  
✅ Pet evolution quest  
✅ Pet database structure  

---

**[→ Próxima Aula: Homunculus AI](aula-16-homunculus.md)**

[← Aula Anterior](aula-14-web-integration.md) | [Voltar ao Módulo](README.md)

