# Aula 08: getmapxy - Detecção de Posição e Proximidade

## 🎯 Objetivo da Aula

Dominar o comando `getmapxy` para detectar posição de jogadores, criar sistemas de proximidade, zonas especiais e mecânicas baseadas em localização.

**Duração estimada:** 1 hora e 45 minutos  
**Nível:** Avançado

---

## 📖 O que é `getmapxy`?

**`getmapxy`** é como um GPS - ele te diz **exatamente** onde alguém está no servidor!

### Analogia do Mundo Real:

```
GPS do Celular:
📱 Latitude: -23.550520
📱 Longitude: -46.633308
📱 Local: São Paulo, Brasil
```

```
getmapxy em rAthena:
🗺️ Mapa: "prontera"
🗺️ X: 150
🗺️ Y: 150
```

### Por que isso é Útil?

Imagine estas situações:

**1. Sistema de Zona:**
```
Se jogador está em X,Y específico
    → Dar buff especial
```

**2. Proximidade:**
```
Se jogador está perto do NPC
    → Ativar diálogo automático
```

**3. Restrição por Área:**
```
Se jogador entrou em área proibida
    → Teleportar para fora
```

Tudo isso precisa saber **onde o jogador está**!

---

## 🎓 Sintaxe Completa

```javascript
getmapxy(.@map$, .@x, .@y, tipo, "nome/ID");
```

### Parâmetros Detalhados:

**1. `.@map$` (output)** = Variável que receberá o nome do mapa
- DEVE ter o `$` (string)
- Exemplo: receberá "prontera", "geffen", etc.

**2. `.@x` (output)** = Variável que receberá coordenada X
- Número inteiro
- 0 a largura do mapa

**3. `.@y` (output)** = Variável que receberá coordenada Y
- Número inteiro
- 0 a altura do mapa

**4. `tipo` (input)** = De QUEM você quer a posição:

| Tipo | Significado | Uso |
|------|-------------|-----|
| `0` | Jogador atual (padrão) | Posição de quem executou o script |
| `1` | NPC | Posição de um NPC específico |
| `2` | Pet | Posição do pet |
| `3` | Mob | Posição de um monstro |
| `4` | Homunculus | Posição do homúnculo |
| `5` | Mercenary | Posição do mercenário |
| `6` | Elemental | Posição do elemental |

**5. `"nome/ID"` (input)** = Nome ou ID da entidade (apenas se tipo != 0)

### Retorno:

- `0` = Sucesso! (posição obtida)
- `-1` = Falha (entidade não existe ou offline)

---

## 💡 Exemplos Básicos Explicados

### Exemplo 1: Posição do Jogador Atual

```javascript
prontera,150,150,4	script	Onde Estou?	4_M_SAGE_C	{
	mes "[GPS]";
	mes "Vou descobrir onde você está!";
	next;
	
	// Obter posição do jogador
	.@result = getmapxy(.@map$, .@x, .@y, 0);
	
	// Verificar se deu certo
	if (.@result == -1) {
		mes "[GPS]";
		mes "Erro ao obter posição!";
		close;
	}
	
	mes "[GPS]";
	mes "Você está em:";
	mes " ";
	mes "Mapa: ^0000FF" + .@map$ + "^000000";
	mes "Coordenada X: ^00FF00" + .@x + "^000000";
	mes "Coordenada Y: ^00FF00" + .@y + "^000000";
	mes " ";
	mes "Posição completa:";
	mes "^FF8000" + .@map$ + " (" + .@x + ", " + .@y + ")^000000";
	close;
}
```

**Análise passo a passo:**

1. **Linha `getmapxy(.@map$, .@x, .@y, 0);`**
   - Tipo `0` = jogador atual
   - Não precisa do 5º parâmetro
   - Preenche as 3 variáveis com a posição

2. **Verificação `if (.@result == -1)`**
   - Sempre bom verificar!
   - -1 = erro (improvável para tipo 0, mas bom hábito)

3. **Exibição**
   - Mostra cada informação claramente
   - Usa cores para destacar

### Exemplo 2: Posição de um NPC

```javascript
prontera,155,150,4	script	NPC Tracker	4_M_BARBER	{
	mes "[NPC Tracker]";
	mes "Vou localizar um NPC!";
	next;
	
	mes "[NPC Tracker]";
	mes "Digite o nome do NPC:";
	mes "(Ex: Warper, Healer)";
	next;
	
	input .@npc_name$;
	
	// Obter posição do NPC
	// Tipo 1 = NPC
	.@result = getmapxy(.@map$, .@x, .@y, 1, .@npc_name$);
	
	if (.@result == -1) {
		mes "[NPC Tracker]";
		mes "^FF0000NPC não encontrado!^000000";
		mes " ";
		mes "Verifique se:";
		mes "• O nome está correto";
		mes "• O NPC existe no servidor";
		close;
	}
	
	mes "[NPC Tracker]";
	mes "^00FF00NPC Localizado!^000000";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Nome: ^0000FF" + .@npc_name$ + "^000000";
	mes "Mapa: " + .@map$;
	mes "Posição: (" + .@x + ", " + .@y + ")";
	next;
	
	mes "[NPC Tracker]";
	mes "Deseja ir até lá?";
	next;
	
	if (select("Sim:Não") == 1) {
		mes "Teleportando...";
		close2;
		warp .@map$, .@x, .@y;
		end;
	}
	
	close;
}
```

**Novidade importante:**
- Tipo `1` = NPC
- 5º parâmetro = nome do NPC
- Útil para criar "radares" de NPCs!

---

## 🔍 Sistema de Distância

Agora que sabemos obter posições, podemos calcular **distância** entre dois pontos!

### Fórmula da Distância:

```
Distância = √[(x2 - x1)² + (y2 - y1)²]
```

Em rAthena, usamos o comando `distance()`:

```javascript
distance(x1, y1, x2, y2);  // Retorna distância em células
```

### Exemplo Prático: Detector de Proximidade

```javascript
//═══════════════════════════════════════════════════════════
// DETECTOR DE PROXIMIDADE
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Proximity Sensor	4_F_SISTER	{
	
	mes "[Sensor de Proximidade]";
	mes "Vou medir a distância";
	mes "entre você e este NPC!";
	next;
	
	// Posição do NPC (este NPC)
	.@npc_x = 150;
	.@npc_y = 150;
	
	// Posição do jogador
	getmapxy(.@player_map$, .@player_x, .@player_y, 0);
	
	// Calcular distância
	.@dist = distance(.@player_x, .@player_y, .@npc_x, .@npc_y);
	
	mes "[Sensor de Proximidade]";
	mes "Análise Completa:";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Sua posição: (" + .@player_x + ", " + .@player_y + ")";
	mes "Posição NPC: (" + .@npc_x + ", " + .@npc_y + ")";
	mes " ";
	mes "Distância: ^FF0000" + .@dist + " células^000000";
	next;
	
	// Dar feedback baseado na distância
	mes "[Sensor de Proximidade]";
	
	if (.@dist <= 3) {
		mes "Você está ^00FF00MUITO PERTO^000000!";
		mes " ";
		mes "⚠️ Cuidado para não colidir!";
	} else if (.@dist <= 10) {
		mes "Você está ^0000FFPERTO^000000.";
		mes " ";
		mes "Distância confortável.";
	} else if (.@dist <= 20) {
		mes "Você está ^FF8000DISTANTE^000000.";
		mes " ";
		mes "Precisa se aproximar mais.";
	} else {
		mes "Você está ^FF0000MUITO LONGE^000000!";
		mes " ";
		mes "Chegue mais perto para interagir!";
	}
	
	close;
}
```

**Usos práticos:**
- Ativar skills quando jogador se aproxima
- Alertas de perigo
- Recompensas por exploração
- Sistema de "áreas de influência"

---

## 🎨 Sistema de Zonas

Vamos criar um sistema que detecta quando jogador entra em áreas específicas:

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE ZONAS
//═══════════════════════════════════════════════════════════

-	script	ZoneSystem	-1,{
end;

OnInit:
	// Definir zonas
	// Zona 1: Área Segura (centro de Prontera)
	.zone1_map$ = "prontera";
	.zone1_x1 = 140;
	.zone1_y1 = 140;
	.zone1_x2 = 160;
	.zone1_y2 = 160;
	.zone1_name$ = "Área Segura";
	
	// Zona 2: Área de Buff (norte de Prontera)
	.zone2_map$ = "prontera";
	.zone2_x1 = 100;
	.zone2_y1 = 200;
	.zone2_x2 = 200;
	.zone2_y2 = 250;
	.zone2_name$ = "Área de Buff";
	
	// Zona 3: Área Perigosa (sul de Prontera)
	.zone3_map$ = "prontera";
	.zone3_x1 = 50;
	.zone3_y1 = 50;
	.zone3_x2 = 100;
	.zone3_y2 = 100;
	.zone3_name$ = "Área Perigosa";
	
	debugmes "[ZONE SYSTEM] Iniciado - 3 zonas configuradas";
	end;

OnPCLoadMapEvent:
	// Timer para verificar zona
	addtimer 1000, "ZoneSystem::OnCheckZone";
	end;

OnCheckZone:
	// Obter posição do jogador
	getmapxy(.@map$, .@x, .@y, 0);
	
	// Verificar Zona 1 (Área Segura)
	if (.@map$ == getvariableofnpc(.zone1_map$, "ZoneSystem")) {
		if (.@x >= getvariableofnpc(.zone1_x1, "ZoneSystem") &&
		    .@x <= getvariableofnpc(.zone1_x2, "ZoneSystem") &&
		    .@y >= getvariableofnpc(.zone1_y1, "ZoneSystem") &&
		    .@y <= getvariableofnpc(.zone1_y2, "ZoneSystem")) {
			
			// Entrou na zona segura
			if (@current_zone != 1) {
				@current_zone = 1;
				
				announce "Você entrou na Área Segura!", bc_self | bc_green;
				
				// Dar efeito de proteção
				sc_start SC_KYRIE, 60000, 1;  // Kyrie por 1 min
			}
			
			// Continuar verificando
			addtimer 1000, "ZoneSystem::OnCheckZone";
			end;
		}
	}
	
	// Verificar Zona 2 (Área de Buff)
	if (.@map$ == getvariableofnpc(.zone2_map$, "ZoneSystem")) {
		if (.@x >= getvariableofnpc(.zone2_x1, "ZoneSystem") &&
		    .@x <= getvariableofnpc(.zone2_x2, "ZoneSystem") &&
		    .@y >= getvariableofnpc(.zone2_y1, "ZoneSystem") &&
		    .@y <= getvariableofnpc(.zone2_y2, "ZoneSystem")) {
			
			// Entrou na zona de buff
			if (@current_zone != 2) {
				@current_zone = 2;
				
				announce "Você entrou na Área de Buff!", bc_self | bc_blue;
				
				// Dar buffs
				sc_start SC_BLESSING, 300000, 10;
				sc_start SC_INCREASEAGI, 300000, 10;
			}
			
			addtimer 1000, "ZoneSystem::OnCheckZone";
			end;
		}
	}
	
	// Verificar Zona 3 (Área Perigosa)
	if (.@map$ == getvariableofnpc(.zone3_map$, "ZoneSystem")) {
		if (.@x >= getvariableofnpc(.zone3_x1, "ZoneSystem") &&
		    .@x <= getvariableofnpc(.zone3_x2, "ZoneSystem") &&
		    .@y >= getvariableofnpc(.zone3_y1, "ZoneSystem") &&
		    .@y <= getvariableofnpc(.zone3_y2, "ZoneSystem")) {
			
			// Entrou na zona perigosa
			if (@current_zone != 3) {
				@current_zone = 3;
				
				announce "⚠️ ZONA PERIGOSA! Você está em risco!", bc_self | bc_red;
			}
			
			// Dano por segundo
			percentheal -5, -5;  // Perde 5% HP e SP
			
			addtimer 1000, "ZoneSystem::OnCheckZone";
			end;
		}
	}
	
	// Não está em nenhuma zona especial
	if (@current_zone != 0) {
		@current_zone = 0;
		announce "Você saiu da zona especial.", bc_self | bc_blue;
	}
	
	// Continuar verificando
	addtimer 2000, "ZoneSystem::OnCheckZone";  // Verifica a cada 2s se não em zona
	end;
}

// NPC para visualizar zonas
prontera,150,150,4	script	Zone Viewer	4_M_SAGE_C	{
	mes "[Zone Viewer]";
	mes "Visualizador de Zonas!";
	next;
	
	mes "[Zonas Disponíveis]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Zona 1: Área Segura^000000";
	mes "• Mapa: prontera";
	mes "• Área: (140,140) até (160,160)";
	mes "• Efeito: Proteção Kyrie";
	mes " ";
	mes "^0000FFZona 2: Área de Buff^000000";
	mes "• Mapa: prontera";
	mes "• Área: (100,200) até (200,250)";
	mes "• Efeito: Buffs temporários";
	mes " ";
	mes "^FF0000Zona 3: Área Perigosa^000000";
	mes "• Mapa: prontera";
	mes "• Área: (50,50) até (100,100)";
	mes "• Efeito: Dano por segundo";
	next;
	
	// Ver zona atual
	mes "[Sua Zona Atual]";
	
	switch (@current_zone) {
		case 0:
			mes "Você não está em nenhuma zona especial.";
			break;
		case 1:
			mes "Você está na ^00FF00Área Segura^000000!";
			break;
		case 2:
			mes "Você está na ^0000FFÁrea de Buff^000000!";
			break;
		case 3:
			mes "Você está na ^FF0000Área Perigosa^000000!";
			break;
	}
	
	close;
}
```

**Como funciona:**

1. **OnInit**: Define coordenadas de cada zona
2. **OnPCLoadMapEvent**: Inicia verificação quando jogador carrega mapa
3. **OnCheckZone**: Verifica periodicamente se está em alguma zona
4. **@current_zone**: Guarda qual zona o jogador está (evita spam de mensagens)
5. **Efeitos**: Cada zona tem comportamento único

---

## 🎯 Sistema Avançado: Teleporte Automático por Zona

Vamos criar um sistema que teleporta jogadores automaticamente ao entrarem em certas áreas:

```javascript
//═══════════════════════════════════════════════════════════
// AUTO-TELEPORTE POR ZONA
//═══════════════════════════════════════════════════════════

-	script	AutoWarpZone	-1,{
end;

OnInit:
	// Zona proibida: (0,0) até (50,50) em Prontera
	.forbidden_map$ = "prontera";
	.forbidden_x1 = 0;
	.forbidden_y1 = 0;
	.forbidden_x2 = 50;
	.forbidden_y2 = 50;
	
	// Destino de teleporte
	.warp_dest_map$ = "prontera";
	.warp_dest_x = 150;
	.warp_dest_y = 150;
	
	debugmes "[AUTO WARP] Sistema ativo";
	end;

OnPCLoadMapEvent:
	// Verificar a cada segundo
	addtimer 1000, "AutoWarpZone::OnCheckPosition";
	end;

OnCheckPosition:
	// Obter posição
	getmapxy(.@map$, .@x, .@y, 0);
	
	// Verificar se está na zona proibida
	if (.@map$ == getvariableofnpc(.forbidden_map$, "AutoWarpZone")) {
		.@x1 = getvariableofnpc(.forbidden_x1, "AutoWarpZone");
		.@y1 = getvariableofnpc(.forbidden_y1, "AutoWarpZone");
		.@x2 = getvariableofnpc(.forbidden_x2, "AutoWarpZone");
		.@y2 = getvariableofnpc(.forbidden_y2, "AutoWarpZone");
		
		if (.@x >= .@x1 && .@x <= .@x2 &&
		    .@y >= .@y1 && .@y <= .@y2) {
			
			// Está na zona proibida!
			announce "⚠️ Área Restrita! Teleportando...", bc_self | bc_red;
			
			sleep 1000;
			
			// Teleportar para fora
			.@dest_map$ = getvariableofnpc(.warp_dest_map$, "AutoWarpZone");
			.@dest_x = getvariableofnpc(.warp_dest_x, "AutoWarpZone");
			.@dest_y = getvariableofnpc(.warp_dest_y, "AutoWarpZone");
			
			warp .@dest_map$, .@dest_x, .@dest_y;
			
			end;
		}
	}
	
	// Continuar verificando
	addtimer 1000, "AutoWarpZone::OnCheckPosition";
	end;
}
```

**Usos:**
- Áreas VIP (teleporta não-VIPs para fora)
- Zonas de quest (precisa completar quest para entrar)
- Áreas de level (só quem tem nível X pode ficar)

---

## 💡 Função Auxiliar: Verificar se está em Área

Para facilitar, crie uma função reutilizável:

```javascript
//═══════════════════════════════════════════════════════════
// FUNÇÃO: ESTÁ EM ÁREA?
//═══════════════════════════════════════════════════════════

function	script	isInArea	{
	// getarg(0) = mapa
	// getarg(1) = x1
	// getarg(2) = y1
	// getarg(3) = x2
	// getarg(4) = y2
	
	// Obter posição do jogador
	getmapxy(.@player_map$, .@player_x, .@player_y, 0);
	
	// Verificar mapa
	if (.@player_map$ != getarg(0))
		return 0;  // Não está no mapa
	
	// Verificar coordenadas
	if (.@player_x >= getarg(1) &&
	    .@player_x <= getarg(3) &&
	    .@player_y >= getarg(2) &&
	    .@player_y <= getarg(4))
		return 1;  // Está na área!
	
	return 0;  // Não está na área
}

// Uso:
prontera,150,150,4	script	Area Checker	4_M_SAGE_C	{
	// Verificar se está na área central
	if (callfunc("isInArea", "prontera", 140, 140, 160, 160)) {
		mes "Você está na área central!";
	} else {
		mes "Você NÃO está na área central.";
	}
	close;
}
```

---

## ⚠️ Considerações de Performance

### Problema: Verificação Constante

```javascript
// RUIM - Verifica a cada 100ms
addtimer 100, "Script::OnCheck";  // ❌ Muito frequente!
```

**Impacto:**
- CPU sobrecarregada
- Lag no servidor
- Consumo desnecessário

### Solução: Otimizar Intervalo

```javascript
// BOM - Verifica a cada 1-2 segundos
addtimer 1000, "Script::OnCheck";  // ✅ Balanceado

// IDEAL - Ajustar baseado em necessidade
if (@in_critical_zone) {
	addtimer 500, "Script::OnCheck";  // Frequente se importante
} else {
	addtimer 2000, "Script::OnCheck";  // Lento se não importante
}
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ Comando `getmapxy` para obter posições  
✅ Tipos de entidades (jogador, NPC, mob, etc)  
✅ Calcular distância com `distance()`  
✅ Sistema de detecção de proximidade  
✅ Criar zonas com efeitos especiais  
✅ Auto-teleporte por área  
✅ Funções auxiliares reutilizáveis  
✅ Otimização de performance  

---

## 🔜 Próxima Aula

Na próxima aula vamos aprender sobre **Navegação com Verificações**, criando sistemas que checam condições antes de permitir teleporte!

---

**[→ Próxima Aula: Navegação com Verificações](aula-09-navegacao-verificacoes.md)**

[← Aula Anterior](aula-07-mapflags.md) | [Voltar ao Módulo](README.md)

