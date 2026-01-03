# Aula 07: Mapflags - Controlando Comportamento de Mapas

## 🎯 Objetivo da Aula

Compreender profundamente o sistema de mapflags, aprendendo a controlar comportamento de mapas: teleporte, PvP, morte, save, e muito mais.

**Duração estimada:** 2 horas  
**Nível:** Avançado

---

## 📖 O que são Mapflags?

**Mapflags** são "bandeiras" (flags) que você ativa ou desativa em um mapa para mudar seu comportamento.

### Analogia do Mundo Real:

Imagine um prédio com placas:

```
🏢 Prédio
├── 🚭 "Proibido Fumar" (flag: no_smoking)
├── 📵 "Desligue o celular" (flag: no_phone)
└── 🎵 "Zona de silêncio" (flag: no_noise)
```

Cada placa **muda as regras** daquele espaço!

### Mapflags em rAthena:

```
🗺️ Mapa
├── noteleport (Não pode usar teleporte)
├── nowarpto (Não pode warpar PARA aqui)
├── pvp (PvP ativado)
└── nodrop (Não pode dropar itens)
```

Cada mapflag **muda as regras do mapa**!

---

## 🎓 Por que Mapflags são Importantes?

### Problema: Mapa Sem Controle

Imagine um evento de boss:

```javascript
// Sem mapflags
event_map: 
- Jogadores usam Fly Wing (fogem do boss) ❌
- Jogadores morrem e voltam infinitamente ❌
- Jogadores usam @warp (trapaceiam) ❌
- Viram PvP e se matam ❌
```

**Resultado:** Caos total!

### Solução: Mapflags Adequados

```javascript
// Com mapflags
event_map:
- noteleport (não pode fugir) ✅
- nowarp (não pode warpar) ✅
- nocommand (comandos GM bloqueados) ✅
- nopenalty (não perde EXP ao morrer) ✅
```

**Resultado:** Evento controlado e justo!

---

## 🔍 Principais Mapflags Explicados

Vamos entender cada mapflag em profundidade:

### 1. `noteleport` - Bloqueia Teleporte

**O que faz:** Impede jogador de usar teleporte (Fly Wing, skill Teleport, etc)

**Quando usar:**
- Eventos competitivos
- Boss fights importantes
- PvP arenas
- Áreas especiais

**Exemplo prático:**

```
event_boss	mapflag	noteleport
```

**O que acontece:**
```
Jogador tenta usar Fly Wing
    ↓
Sistema verifica: mapa tem "noteleport"?
    ↓
Sim! Bloquear!
    ↓
Mensagem: "Teleporte não permitido aqui"
```

### 2. `nowarp` - Bloqueia Warp

**O que faz:** Impede comandos de warp (@warp, @jump, etc)

**Diferença importante:**
- `noteleport` = bloqueia itens/skills de jogador
- `nowarp` = bloqueia comandos de GM

**Quando usar:**
- Proteger eventos de interferência GM
- Mapas competitivos
- Áreas restritas

```
secure_event	mapflag	nowarp
```

### 3. `nowarpto` - Bloqueia Warp PARA o Mapa

**O que faz:** Você não pode warpar PARA este mapa (mas pode warpar DE dentro dele)

**Analogia:**
```
Mapa A → [nowarpto] Mapa B  ❌ Bloqueado!
Mapa B → Mapa C  ✅ Permitido
```

É como uma porta que só abre de dentro!

**Quando usar:**
- Mapas VIP exclusivos
- Áreas que requerem quest
- Locais secretos

```
vip_area	mapflag	nowarpto
```

### 4. `nowarpfrom` - Bloqueia Warp DO Mapa

**O que faz:** Você não pode warpar DESTE mapa para outro (prisão!)

**Analogia:**
```
[nowarpfrom] Mapa A → Mapa B  ❌ Bloqueado!
Mapa A → sair a pé  ✅ Permitido
```

Como uma prisão - precisa sair pela porta!

**Quando usar:**
- Sistema de prisão
- Eventos obrigatórios
- Áreas de tutorial

```
prison_map	mapflag	nowarpfrom
```

### 5. `noreturn` - Bloqueia Retorno (Save Point)

**O que faz:** Butterfly Wing não funciona, não pode voltar ao save point

**Quando usar:**
- Eventos críticos
- Boss arenas
- Instâncias

```
boss_arena	mapflag	noreturn
```

### 6. `nomemo` - Não Pode Salvar Warp Portal

**O que faz:** Impede salvar localização com skill "Warp Portal" (Acolyte)

**Quando usar:**
- Dungeons especiais
- Eventos temporários
- Áreas restritas

```
special_dun	mapflag	nomemo
```

### 7. `nosave` - Define Respawn Alternativo

**O que faz:** Se jogador salvar/morrer aqui, respawna em outro lugar

**Sintaxe especial:**
```
mapa	mapflag	nosave	SaveMap,SaveX,SaveY
```

**Exemplo:**
```
dangerous_area	mapflag	nosave	prontera,150,150
```

**O que acontece:**
```
Jogador em dangerous_area
    ↓
Tenta salvar com skill/NPC
    ↓
Sistema: "Você não pode salvar aqui!"
    ↓
Se morrer: respawna em Prontera
```

### 8. `pvp` - Ativa PvP

**O que faz:** Jogadores podem atacar uns aos outros

```
pvp_arena	mapflag	pvp
```

**Efeito visual:** Aparece contador de kills/deaths

### 9. `pvp_noparty` - PvP Sem Party

**O que faz:** Em PvP, membros da mesma party PODEM se atacar

**Diferença:**
```
Sem flag:
Party member 1 ataca Party member 2 → ❌ Bloqueado

Com pvp_noparty:
Party member 1 ataca Party member 2 → ✅ Permitido
```

### 10. `pvp_noguild` - PvP Sem Guild

**O que faz:** Em PvP, membros da mesma guild PODEM se atacar

```
ffa_arena	mapflag	pvp_noguild
```

### 11. `gvg` - Guild vs Guild (WoE)

**O que faz:** Ativa modo War of Emperium

```
prtg_cas01	mapflag	gvg
```

**Diferença de PvP:**
- GvG: foco em guild
- GvG: dano diferente
- GvG: regras de castelo

### 12. `nopenalty` - Sem Penalidade de Morte

**O que faz:** Ao morrer, não perde EXP

**Quando usar:**
- Eventos PvP
- Áreas de treino
- Dungeons de teste

```
training_area	mapflag	nopenalty
```

### 13. `nodrop` - Não Pode Dropar Itens

**O que faz:** Jogador não consegue jogar itens no chão

**Quando usar:**
- Prevenir lixo no mapa
- Eventos organizados
- Áreas públicas

```
event_map	mapflag	nodrop
```

### 14. `noskill` - Bloqueia Skills

**O que faz:** Não pode usar skills

```
safe_zone	mapflag	noskill
```

### 15. `noicewall` - Bloqueia Ice Wall

**O que faz:** Skill Ice Wall não funciona (evita trolls)

```
public_area	mapflag	noicewall
```

---

## 💡 Como Aplicar Mapflags

### Método 1: Arquivo de Configuração (Permanente)

Crie arquivo `npc/mapflag/seu_mapflag.txt`:

```javascript
//═══════════════════════════════════════════════════════════
// MAPFLAGS CUSTOMIZADAS
//═══════════════════════════════════════════════════════════

// PvP Arena
pvp_y_1-1	mapflag	pvp
pvp_y_1-1	mapflag	nopenalty
pvp_y_1-1	mapflag	noteleport
pvp_y_1-1	mapflag	nowarp

// Boss Room
boss_room	mapflag	noteleport
boss_room	mapflag	noreturn
boss_room	mapflag	nosave	prontera,150,150

// VIP Area
vip_area	mapflag	nowarpto
vip_area	mapflag	nodrop

// Prison
prison	mapflag	nowarpfrom
prison	mapflag	noteleport
prison	mapflag	noreturn
```

**Vantagem:** Permanente, carrega com o servidor

### Método 2: Via Script (Dinâmico)

```javascript
//═══════════════════════════════════════════════════════════
// ATIVAR/DESATIVAR MAPFLAGS DINAMICAMENTE
//═══════════════════════════════════════════════════════════

-	script	MapflagController	-1,{
end;

OnEventStart:
	// Ativar PvP no evento
	setmapflag "prontera", mf_pvp;
	setmapflag "prontera", mf_nopenalty;
	
	announce "PvP ativado em Prontera!", bc_all | bc_red;
	end;

OnEventEnd:
	// Desativar PvP
	removemapflag "prontera", mf_pvp;
	removemapflag "prontera", mf_nopenalty;
	
	announce "PvP desativado em Prontera!", bc_all | bc_blue;
	end;
}
```

**Comandos:**
- `setmapflag "mapa", flag` = ativar
- `removemapflag "mapa", flag` = desativar
- `getmapflag("mapa", flag)` = verificar se ativo

---

## 🎨 Constantes de Mapflag

Para usar com `setmapflag`/`removemapflag`:

```javascript
mf_nomemo          // 0 - Bloqueia memorizar (Warp Portal)
mf_noteleport      // 1 - Bloqueia teleporte
mf_nosave          // 2 - Respawn customizado
mf_nobranch        // 3 - Dead Branch não funciona
mf_nopenalty       // 4 - Sem perda de EXP
mf_nozenypenalty   // 5 - Sem perda de Zeny
mf_pvp             // 6 - PvP
mf_pvp_noparty     // 7 - PvP ataca party
mf_pvp_noguild     // 8 - PvP ataca guild
mf_gvg             // 9 - Guild vs Guild
mf_nocommand       // 10 - Comandos bloqueados
mf_nodrop          // 11 - Não pode dropar
mf_noexppenalty    // 12 - Sem perda de EXP apenas
mf_nobaseexp       // 13 - Não ganha base EXP
mf_nojobexp        // 14 - Não ganha job EXP
mf_nomobloot       // 15 - Mobs não dropam
mf_nomvploot       // 16 - MVPs não dropam
mf_noreturn        // 17 - Sem retorno (Butterfly Wing)
mf_nowarpto        // 18 - Não pode warpar PARA
mf_nowarp          // 19 - Comandos warp bloqueados
mf_noicewall       // 20 - Ice Wall bloqueado
mf_snow            // 21 - Efeito visual de neve
mf_fog             // 22 - Efeito de neblina
mf_sakura          // 23 - Efeito de sakura
mf_leaves          // 24 - Efeito de folhas
mf_rain            // 25 - Efeito de chuva
// ... e muitos outros!
```

---

## 🔧 Sistema Completo: Gerenciador de Mapflags

Vamos criar um sistema para testar e gerenciar mapflags:

```javascript
//═══════════════════════════════════════════════════════════
// GERENCIADOR DE MAPFLAGS
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Mapflag Manager	4_M_SAGE_C	{
	
	// Verificar permissão GM
	if (getgmlevel() < 90) {
		mes "[Mapflag Manager]";
		mes "Acesso restrito a GMs!";
		close;
	}
	
	mes "[Mapflag Manager]";
	mes "Gerenciador de Mapflags";
	mes " ";
	mes "Controle flags do mapa atual.";
	next;
	
	// Pegar mapa atual
	.@current_map$ = strcharinfo(3);
	
	while (1) {
		mes "[Mapflag Manager]";
		mes "Mapa: ^0000FF" + .@current_map$ + "^000000";
		mes " ";
		mes "O que deseja fazer?";
		next;
		
		switch(select(
			"Ver Flags Ativas:"+
			"Ativar Flag:"+
			"Desativar Flag:"+
			"Presets:"+
			"Trocar Mapa:"+
			"Sair"
		)) {
			case 1:  // Ver flags ativas
				callsub(L_ViewFlags, .@current_map$);
				break;
				
			case 2:  // Ativar flag
				callsub(L_EnableFlag, .@current_map$);
				break;
				
			case 3:  // Desativar flag
				callsub(L_DisableFlag, .@current_map$);
				break;
				
			case 4:  // Presets
				callsub(L_Presets, .@current_map$);
				break;
				
			case 5:  // Trocar mapa
				mes "[Mapflag Manager]";
				mes "Digite o nome do mapa:";
				next;
				
				input .@new_map$;
				
				if (.@new_map$ != "") {
					.@current_map$ = .@new_map$;
					mes "Mapa alterado para: " + .@current_map$;
					next;
				}
				break;
				
			case 6:  // Sair
				mes "[Mapflag Manager]";
				mes "Até mais!";
				close;
		}
	}

// ═══════════════════════════════════════
// VER FLAGS ATIVAS
// ═══════════════════════════════════════
L_ViewFlags:
	.@map$ = getarg(0);
	
	mes "[Flags Ativas]";
	mes "Mapa: " + .@map$;
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	.@count = 0;
	
	// Verificar cada flag importante
	if (getmapflag(.@map$, mf_nomemo)) {
		mes "✓ ^00FF00nomemo^000000 (Sem memo)";
		.@count++;
	}
	
	if (getmapflag(.@map$, mf_noteleport)) {
		mes "✓ ^00FF00noteleport^000000 (Sem teleporte)";
		.@count++;
	}
	
	if (getmapflag(.@map$, mf_noreturn)) {
		mes "✓ ^00FF00noreturn^000000 (Sem retorno)";
		.@count++;
	}
	
	if (getmapflag(.@map$, mf_nowarp)) {
		mes "✓ ^00FF00nowarp^000000 (Sem warp GM)";
		.@count++;
	}
	
	if (getmapflag(.@map$, mf_nowarpto)) {
		mes "✓ ^00FF00nowarpto^000000 (Sem warp para)";
		.@count++;
	}
	
	if (getmapflag(.@map$, mf_pvp)) {
		mes "✓ ^FF0000pvp^000000 (PvP ativo)";
		.@count++;
	}
	
	if (getmapflag(.@map$, mf_gvg)) {
		mes "✓ ^FF0000gvg^000000 (GvG ativo)";
		.@count++;
	}
	
	if (getmapflag(.@map$, mf_nopenalty)) {
		mes "✓ ^0000FFnopenalty^000000 (Sem penalty)";
		.@count++;
	}
	
	if (getmapflag(.@map$, mf_nodrop)) {
		mes "✓ ^808080nodrop^000000 (Sem drop)";
		.@count++;
	}
	
	if (.@count == 0) {
		mes "^808080Nenhuma flag ativa.^000000";
	}
	
	next;
	return;

// ═══════════════════════════════════════
// ATIVAR FLAG
// ═══════════════════════════════════════
L_EnableFlag:
	.@map$ = getarg(0);
	
	mes "[Ativar Flag]";
	mes "Escolha a flag:";
	next;
	
	.@choice = select(
		"noteleport:"+
		"nowarp:"+
		"nowarpto:"+
		"noreturn:"+
		"pvp:"+
		"nopenalty:"+
		"nodrop:"+
		"Cancelar"
	);
	
	switch (.@choice) {
		case 1:
			setmapflag .@map$, mf_noteleport;
			mes "✓ noteleport ativado!";
			break;
			
		case 2:
			setmapflag .@map$, mf_nowarp;
			mes "✓ nowarp ativado!";
			break;
			
		case 3:
			setmapflag .@map$, mf_nowarpto;
			mes "✓ nowarpto ativado!";
			break;
			
		case 4:
			setmapflag .@map$, mf_noreturn;
			mes "✓ noreturn ativado!";
			break;
			
		case 5:
			setmapflag .@map$, mf_pvp;
			mes "✓ PvP ativado!";
			announce "PvP ativado em " + .@map$ + "!", bc_all | bc_red;
			break;
			
		case 6:
			setmapflag .@map$, mf_nopenalty;
			mes "✓ nopenalty ativado!";
			break;
			
		case 7:
			setmapflag .@map$, mf_nodrop;
			mes "✓ nodrop ativado!";
			break;
			
		case 8:
			mes "Cancelado.";
			break;
	}
	
	next;
	return;

// ═══════════════════════════════════════
// DESATIVAR FLAG
// ═══════════════════════════════════════
L_DisableFlag:
	.@map$ = getarg(0);
	
	mes "[Desativar Flag]";
	mes "Escolha a flag:";
	next;
	
	.@choice = select(
		"noteleport:"+
		"nowarp:"+
		"nowarpto:"+
		"noreturn:"+
		"pvp:"+
		"nopenalty:"+
		"nodrop:"+
		"Todas:"+
		"Cancelar"
	);
	
	if (.@choice == 8) {
		// Remover todas
		removemapflag .@map$, mf_noteleport;
		removemapflag .@map$, mf_nowarp;
		removemapflag .@map$, mf_nowarpto;
		removemapflag .@map$, mf_noreturn;
		removemapflag .@map$, mf_pvp;
		removemapflag .@map$, mf_nopenalty;
		removemapflag .@map$, mf_nodrop;
		
		mes "✓ Todas as flags removidas!";
		next;
		return;
	}
	
	if (.@choice == 9) {
		mes "Cancelado.";
		next;
		return;
	}
	
	// Remover flag específica
	setarray .@flags[1], 
		mf_noteleport, mf_nowarp, mf_nowarpto, 
		mf_noreturn, mf_pvp, mf_nopenalty, mf_nodrop;
	
	removemapflag .@map$, .@flags[.@choice];
	mes "✓ Flag removida!";
	next;
	return;

// ═══════════════════════════════════════
// PRESETS
// ═══════════════════════════════════════
L_Presets:
	.@map$ = getarg(0);
	
	mes "[Presets]";
	mes "Configurações prontas:";
	next;
	
	switch(select(
		"PvP Arena:"+
		"Boss Room:"+
		"Safe Zone:"+
		"Event Map:"+
		"Limpar Tudo:"+
		"Cancelar"
	)) {
		case 1:  // PvP Arena
			setmapflag .@map$, mf_pvp;
			setmapflag .@map$, mf_nopenalty;
			setmapflag .@map$, mf_noteleport;
			mes "✓ Preset PvP aplicado!";
			announce "PvP Arena ativo em " + .@map$ + "!", bc_all | bc_red;
			break;
			
		case 2:  // Boss Room
			setmapflag .@map$, mf_noteleport;
			setmapflag .@map$, mf_noreturn;
			setmapflag .@map$, mf_nopenalty;
			mes "✓ Preset Boss Room aplicado!";
			break;
			
		case 3:  // Safe Zone
			removemapflag .@map$, mf_pvp;
			setmapflag .@map$, mf_nodrop;
			setmapflag .@map$, mf_nopenalty;
			mes "✓ Preset Safe Zone aplicado!";
			break;
			
		case 4:  // Event Map
			setmapflag .@map$, mf_noteleport;
			setmapflag .@map$, mf_nowarp;
			setmapflag .@map$, mf_nopenalty;
			setmapflag .@map$, mf_nodrop;
			mes "✓ Preset Event aplicado!";
			break;
			
		case 5:  // Limpar tudo
			removemapflag .@map$, mf_noteleport;
			removemapflag .@map$, mf_nowarp;
			removemapflag .@map$, mf_nowarpto;
			removemapflag .@map$, mf_noreturn;
			removemapflag .@map$, mf_pvp;
			removemapflag .@map$, mf_nopenalty;
			removemapflag .@map$, mf_nodrop;
			mes "✓ Todas as flags removidas!";
			break;
			
		case 6:
			mes "Cancelado.";
			break;
	}
	
	next;
	return;
}
```

---

## 💡 Casos de Uso Práticos

### Caso 1: Arena PvP Balanceada

```
pvp_arena	mapflag	pvp              // PvP ativo
pvp_arena	mapflag	pvp_noguild      // Guild pode se atacar
pvp_arena	mapflag	nopenalty        // Sem perda de EXP
pvp_arena	mapflag	noteleport       // Não pode fugir
pvp_arena	mapflag	noreturn         // Sem Butterfly Wing
pvp_arena	mapflag	nodrop           // Não pode dropar lixo
```

### Caso 2: Boss Room Seguro

```
boss_room	mapflag	noteleport       // Não pode fugir
boss_room	mapflag	noreturn         // Sem escape
boss_room	mapflag	nopenalty        // Sem penalty (justo)
boss_room	mapflag	nosave	prontera,150,150  // Respawn fora
```

### Caso 3: Zona Segura

```
safe_zone	mapflag	noskill          // Sem skills
safe_zone	mapflag	nodrop           // Sem lixo
safe_zone	mapflag	nopenalty        // Seguro
```

### Caso 4: Evento Controlado

```
event_map	mapflag	noteleport       // Não pode fugir
event_map	mapflag	nowarp           // GM não interfere
event_map	mapflag	nocommand        // Comandos bloqueados
event_map	mapflag	nopenalty        // Sem penalty
event_map	mapflag	nodrop           // Organizado
```

---

## ⚠️ Cuidados Importantes

### 1. Não Bloquear Jogador Permanentemente

```
// RUIM:
prison	mapflag	nowarpfrom
prison	mapflag	noteleport
prison	mapflag	noreturn
// E nenhuma saída física! ❌ Jogador fica preso!
```

**Solução:** Sempre deixe uma saída (portal, NPC, timer)!

### 2. Testar Combinações

Algumas flags podem conflitar:
```
mapa	mapflag	pvp
mapa	mapflag	noskill  // ❌ Como PvP sem skills?
```

### 3. Avisar Jogadores

Sempre avise sobre mudanças:
```javascript
announce "PvP será ativado em 10 segundos!", bc_all;
sleep 10000;
setmapflag "prontera", mf_pvp;
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ O que são mapflags e por que são importantes  
✅ Principais mapflags e suas funções  
✅ Diferença entre noteleport, nowarp, nowarpto, nowarpfrom  
✅ Como aplicar flags (arquivo vs script)  
✅ Comandos setmapflag, removemapflag, getmapflag  
✅ Sistema completo de gerenciamento  
✅ Presets para casos comuns  
✅ Boas práticas e cuidados  

---

## 🔜 Próxima Aula

Na próxima aula vamos aprender sobre **getmapxy e Detecção de Posição**, essencial para criar sistemas que reagem à localização do jogador!

---

**[→ Próxima Aula: getmapxy e Posicionamento](aula-08-getmapxy.md)**

[← Aula Anterior](aula-06-navegacao-avancada.md) | [Voltar ao Módulo](README.md)

