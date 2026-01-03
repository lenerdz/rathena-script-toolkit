# Aula 16: Homunculus System e AI

## 🎯 Objetivo da Aula

Dominar o sistema de Homunculus: criação, evolução, skills, intimacy, feeding e customização de AI.

**Duração estimada:** 2 horas  
**Nível:** Avançado

---

## 📖 O Que São Homunculus?

**Homunculus** = Companheiros exclusivos da classe **Alchemist/Creator**.

### Diferenças: Pet vs Homunculus

```
PET:
- Qualquer classe pode ter
- Apenas seguem e dão bônus
- Não lutam
- Intimacy simples

HOMUNCULUS:
- APENAS Alchemist/Creator
- LUTAM ativamente
- Ganham EXP e Level UP
- Skills próprias
- Evoluem para formas avançadas
- AI customizável
```

---

## 💡 Tipos de Homunculus

### Homunculus Normais (Lv 1-99):

```
1. LIF (Lifilis)
   - Tipo: Suporte/Heal
   - Skills: Healing, Resurrection
   
2. AMISTR (Amistr)
   - Tipo: Tank/Defesa
   - Skills: Bulwark, Defense
   
3. FILIR (Filir)
   - Tipo: DPS/Speed
   - Skills: Flitting, Moonlight
   
4. VANILMIRTH (Vanilmirth)
   - Tipo: Mágico/INT
   - Skills: Caprice, Chaotic Blessings
```

### Homunculus S (Evolved):

```
Lif → EIRA (Suporte avançado)
Amistr → BAYERI (Tank ultimate)
Filir → SERA (DPS extremo)
Vanilmirth → DIETER (Mage supremo)
```

---

## 🎨 Comandos de Homunculus

### 1. `homevolution` - Evoluir Homunculus

```javascript
homevolution;
```

Evolui Homunculus normal para forma S (requer lv 99 e intimacy alta).

### 2. `morphembryo` - Criar Embryo

```javascript
morphembryo;
```

Cria um embryo aleatório.

### 3. `hommutate` - Mutar Homunculus

```javascript
hommutate homun_id;

// IDs:
// 6001 = Lif
// 6002 = Amistr
// 6003 = Filir
// 6004 = Vanilmirth
```

### 4. `gethominfo` - Informações

```javascript
gethominfo(type)

Tipos:
0 = Homunculus ID
1 = Homunculus Class
2 = Nome
3 = Friendly (intimacy)
4 = Hunger
5 = Rename flag
6 = Base Level
7 = Max HP
8 = Max SP
9 = Master CID
```

**Exemplo:**
```javascript
.@hom_level = gethominfo(6);
.@hom_intimacy = gethominfo(3);

if (.@hom_level >= 99 && .@hom_intimacy >= 910) {
	mes "Seu Homunculus está pronto para evoluir!";
}
```

### 5. `checkhomcall` - Verificar se Está Ativo

```javascript
if (checkhomcall()) {
	mes "Você tem um Homunculus ativo!";
}
```

### 6. `homshuffle` - Resetar Stats

```javascript
homshuffle;
```

Reseta pontos de stat do Homunculus.

---

## 🔧 NPC de Homunculus Manager

```javascript
//═══════════════════════════════════════════════════════════
// HOMUNCULUS MANAGER NPC
//═══════════════════════════════════════════════════════════

alde_alche,175,107,4	script	Homunculus Expert	4_M_ALCHE_A	{
	
	// Verificar se é Alchemist/Creator
	if (Class != Job_Alchemist && Class != Job_Creator && 
	    Class != Job_Baby_Alchemist) {
		mes "[Homunculus Expert]";
		mes "Apenas Alchemists podem";
		mes "ter Homunculus!";
		close;
	}
	
	mes "[Homunculus Expert]";
	mes "^0000FFHomunculus Management System^000000";
	mes "════════════════════";
	next;
	
	// Verificar se tem homunculus
	if (!checkhomcall()) {
		mes "[Homunculus Expert]";
		mes "Você não tem um Homunculus ativo.";
		mes " ";
		mes "O que deseja fazer?";
		next;
		
		switch (select("Criar Embryo:Informações:Cancelar")) {
			case 1: goto L_CreateEmbryo;
			case 2: goto L_Info;
			case 3: close;
		}
	}
	
	// Tem homunculus ativo
	mes "[Homunculus Expert]";
	mes "Seu Homunculus está ativo!";
	next;
	
	mes "[Homunculus Expert]";
	mes "O que deseja fazer?";
	next;
	
	switch (select("Ver Status:Evoluir:Reset Stats:Renomear:Informações:Cancelar")) {
		case 1: goto L_Status;
		case 2: goto L_Evolve;
		case 3: goto L_Reset;
		case 4: goto L_Rename;
		case 5: goto L_Info;
		case 6: close;
	}

// ════════════════════════════════════════════════════════
// CRIAR EMBRYO
// ════════════════════════════════════════════════════════

L_CreateEmbryo:
	mes "[Homunculus Expert]";
	mes "Para criar um Embryo, você precisa:";
	mes " ";
	mes "• 1x ^FF0000Embryo^000000";
	mes "• Ou posso criar um aleatório";
	next;
	
	mes "Criar Embryo aleatório?";
	mes "Custo: ^FF0000100,000 Zeny^000000";
	next;
	
	if (select("Sim:Não") == 2) {
		mes "Volte quando decidir!";
		close;
	}
	
	if (Zeny < 100000) {
		mes "Zeny insuficiente!";
		close;
	}
	
	Zeny -= 100000;
	
	// Criar embryo aleatório
	morphembryo;
	
	mes "[Homunculus Expert]";
	mes "^00FF00Embryo criado!^000000";
	mes " ";
	mes "Use a skill ^0000FFCall Homunculus^000000";
	mes "para invocar seu novo companheiro!";
	close;

// ════════════════════════════════════════════════════════
// VER STATUS
// ════════════════════════════════════════════════════════

L_Status:
	.@hom_class = gethominfo(1);
	.@hom_name$ = gethominfo(2);
	.@hom_intimacy = gethominfo(3);
	.@hom_hunger = gethominfo(4);
	.@hom_level = gethominfo(6);
	.@hom_hp = gethominfo(7);
	.@hom_sp = gethominfo(8);
	
	mes "[Homunculus Status]";
	mes "^0000FF════════════════════^000000";
	mes " ";
	mes "Nome: ^FFD700" + .@hom_name$ + "^000000";
	mes "Tipo: " + strmobinfo(1, .@hom_class);
	mes "Level: " + .@hom_level + "/99";
	mes " ";
	mes "HP: " + .@hom_hp;
	mes "SP: " + .@hom_sp;
	mes " ";
	mes "Intimacy: ^00FF00" + .@hom_intimacy + "/1000^000000";
	mes "Hunger: ^FF0000" + .@hom_hunger + "/100^000000";
	next;
	
	// Status de relacionamento
	mes "[Homunculus Status]";
	
	if (.@hom_intimacy >= 910) {
		mes "Status: ^00FF00❤ LOYAL ❤^000000";
		mes "Pronto para evoluir!";
	}
	else if (.@hom_intimacy >= 750) {
		mes "Status: ^0000FF😊 CORDIAL^000000";
		mes "Bom relacionamento!";
	}
	else if (.@hom_intimacy >= 500) {
		mes "Status: ^FFD700😐 NEUTRO^000000";
	}
	else {
		mes "Status: ^FF0000😟 INFELIZ^000000";
		mes "Alimente mais!";
	}
	
	next;
	
	// Dicas
	mes "[Homunculus Status]";
	mes "^FFD700Dicas:^000000";
	mes " ";
	mes "• Alimente com ^00FF00Pet Food^000000";
	mes "• Lute para ganhar EXP";
	mes "• Use skills para treinar";
	mes "• Intimacy alta = stats melhores";
	
	close;

// ════════════════════════════════════════════════════════
// EVOLUIR
// ════════════════════════════════════════════════════════

L_Evolve:
	.@hom_level = gethominfo(6);
	.@hom_intimacy = gethominfo(3);
	.@hom_class = gethominfo(1);
	
	mes "[Homunculus Expert]";
	mes "Evolução de Homunculus";
	mes " ";
	
	// Verificar requisitos
	if (.@hom_level < 99) {
		mes "^FF0000Requisito não atendido!^000000";
		mes " ";
		mes "Level necessário: 99";
		mes "Level atual: " + .@hom_level;
		close;
	}
	
	if (.@hom_intimacy < 910) {
		mes "^FF0000Requisito não atendido!^000000";
		mes " ";
		mes "Intimacy necessária: 910";
		mes "Intimacy atual: " + .@hom_intimacy;
		close;
	}
	
	// Verificar se já é S
	if (.@hom_class >= 6048) {
		mes "Seu Homunculus já está";
		mes "na forma evoluída (S)!";
		close;
	}
	
	// Mostrar evolução
	switch (.@hom_class) {
		case 6001: .@new_name$ = "EIRA"; break;
		case 6002: .@new_name$ = "BAYERI"; break;
		case 6003: .@new_name$ = "SERA"; break;
		case 6004: .@new_name$ = "DIETER"; break;
	}
	
	mes "Seu Homunculus evoluirá para:";
	mes "^00FF00" + .@new_name$ + "^000000";
	mes " ";
	mes "Stats resetados para Lv 1";
	mes "Mas com potencial MUITO maior!";
	next;
	
	mes "Evoluir?";
	next;
	
	if (select("Sim!:Não") == 2) {
		mes "Volte quando decidir!";
		close;
	}
	
	// Evoluir!
	homevolution;
	
	mes "[Homunculus Expert]";
	mes "^00FF00EVOLUÇÃO COMPLETA!^000000";
	mes " ";
	mes "Seu Homunculus agora é um";
	mes "^FFD700" + .@new_name$ + "^000000!";
	
	specialeffect2 EF_MAGNUMBREAK;
	
	close;

// ════════════════════════════════════════════════════════
// RESET STATS
// ════════════════════════════════════════════════════════

L_Reset:
	mes "[Homunculus Expert]";
	mes "Resetar stats do Homunculus?";
	mes " ";
	mes "Custo: ^FF0000500,000 Zeny^000000";
	next;
	
	if (select("Sim:Não") == 2) {
		close;
	}
	
	if (Zeny < 500000) {
		mes "Zeny insuficiente!";
		close;
	}
	
	Zeny -= 500000;
	
	// Resetar
	homshuffle;
	
	mes "[Homunculus Expert]";
	mes "^00FF00Stats resetados!^000000";
	mes " ";
	mes "Distribua novamente os pontos.";
	close;

// ════════════════════════════════════════════════════════
// RENOMEAR
// ════════════════════════════════════════════════════════

L_Rename:
	if (gethominfo(5) == 1) {
		mes "[Homunculus Expert]";
		mes "Você já renomeou este";
		mes "Homunculus!";
		close;
	}
	
	mes "[Homunculus Expert]";
	mes "Digite o novo nome:";
	next;
	
	input .@new_name$;
	
	if (getstrlen(.@new_name$) < 3 || getstrlen(.@new_name$) > 24) {
		mes "Nome inválido!";
		close;
	}
	
	mes "[Homunculus Expert]";
	mes "Renomear para:";
	mes "^0000FF" + .@new_name$ + "^000000";
	mes " ";
	mes "Custo: ^FF0000100,000 Zeny^000000";
	next;
	
	if (select("Confirmar:Cancelar") == 2) {
		close;
	}
	
	if (Zeny < 100000) {
		mes "Zeny insuficiente!";
		close;
	}
	
	Zeny -= 100000;
	
	// Renomear via atcommand
	atcommand "@homname " + .@new_name$;
	
	mes "[Homunculus Expert]";
	mes "^00FF00Renomeado com sucesso!^000000";
	close;

// ════════════════════════════════════════════════════════
// INFORMAÇÕES
// ════════════════════════════════════════════════════════

L_Info:
	mes "[Homunculus Info]";
	mes "^FFD700Tipos de Homunculus:^000000";
	mes " ";
	mes "^00FF00LIF^000000 - Suporte/Heal";
	mes "  Skills: Healing, Resurrection";
	mes " ";
	mes "^FF0000AMISTR^000000 - Tank/Defesa";
	mes "  Skills: Bulwark, Defense";
	mes " ";
	mes "^0000FFFILIR^000000 - DPS/Velocidade";
	mes "  Skills: Flitting, Moonlight";
	mes " ";
	mes "^FF00FFVANILMIRTH^000000 - Mágico";
	mes "  Skills: Caprice, Chaotic";
	next;
	
	mes "[Homunculus Info]";
	mes "^FFD700Evolução:^000000";
	mes " ";
	mes "Ao chegar Lv 99 com Intimacy";
	mes "910+, pode evoluir para forma S!";
	mes " ";
	mes "Lif → EIRA";
	mes "Amistr → BAYERI";
	mes "Filir → SERA";
	mes "Vanilmirth → DIETER";
	close;
}
```

---

## 🤖 Sistema de AI Customizado

### Homunculus AI (Lua Script):

O rAthena usa Lua para AI de Homunculus. Localização:
```
AI/USER_AI/AI.lua
```

### Exemplo de AI Customizado:

```lua
-- AI.lua - Exemplo simplificado

function OnInit()
    -- Inicialização
    MyState = {
        AttackRange = 2,
        ChaseRange = 10,
        AggressiveMode = true
    }
end

function OnAIProcess()
    local MyID = GetV(V_OWNER, MyID)
    local MyEnemy = GetV(V_TARGET, MyID)
    
    -- Se não tem inimigo, procurar
    if MyEnemy == 0 then
        MyEnemy = GetEnemy(MyID)
        
        if MyEnemy ~= 0 then
            SetV(V_TARGET, MyID, MyEnemy)
        end
    end
    
    -- Se tem inimigo, atacar
    if MyEnemy ~= 0 then
        Attack(MyID, MyEnemy)
    end
end
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ Diferenças entre Pet e Homunculus  
✅ Tipos de Homunculus (Normal e S)  
✅ Comandos (homevolution, gethominfo, etc)  
✅ Sistema de intimacy e hunger  
✅ NPC completo de management  
✅ Evolução para forma S  
✅ Reset de stats  
✅ Introdução ao AI customizado  

---

**[→ Próxima Aula: Mercenary System](aula-17-mercenary.md)**

[← Aula Anterior](aula-15-pet-system.md) | [Voltar ao Módulo](README.md)

