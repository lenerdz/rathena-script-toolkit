# Aula 10: Cooldown de Teleporte

## 🎯 Objetivo da Aula

Implementar sistemas de cooldown (tempo de recarga) para teleporte, evitando abuso e criando economia de uso.

**Duração estimada:** 1 hora e 15 minutos  
**Nível:** Avançado

---

## 📖 O que é Cooldown?

**Cooldown** é o tempo que você deve ESPERAR antes de usar algo novamente.

### Analogia do Mundo Real:

Imagine um elevador:

```
Você usa o elevador
    ↓
Elevador em manutenção por 5 minutos ⏳
    ↓
Após 5 minutos: pode usar novamente ✅
```

### Em Jogos:

```
Jogador usa teleporte
    ↓
Cooldown ativo por 10 minutos ⏳
    ↓
Tenta usar antes: "Aguarde X minutos!" ❌
    ↓
Após 10 minutos: pode teleportar novamente ✅
```

---

## 🎓 Por que Usar Cooldown?

### Problema Sem Cooldown:

```javascript
// Warper sem cooldown
prontera,150,150,4	script	Free Warper	4_M_SAGE_C	{
	warp "dungeon", 100, 100;  // Uso ilimitado!
	end;
}
```

**Consequências:**
- Jogadores "farmam" indo e voltando infinitamente
- Economia quebrada (muito fácil)
- Servidor sobrecarregado
- Sem valor para teleporte pago

### Solução Com Cooldown:

✅ **Controla frequência de uso**  
✅ **Evita exploits**  
✅ **Dá valor ao recurso**  
✅ **Cria decisões táticas** ("Devo usar agora ou guardar?")  

---

## 💡 Sistema Básico de Cooldown

### Conceito: Usar Timestamp

```javascript
// Salvar quando usou
@last_warp_time = gettimetick(2);  // Timestamp atual

// Verificar quanto tempo passou
.@elapsed = gettimetick(2) - @last_warp_time;

// Se passou menos que cooldown
if (.@elapsed < cooldown_seconds) {
	// Ainda em cooldown!
}
```

### Comando `gettimetick()`

```javascript
gettimetick(tipo)
```

**Tipos:**
- `0` = Millisegundos desde início do servidor
- `1` = Ticks do servidor (não use)
- `2` = **Unix Timestamp** (segundos desde 1970-01-01) ← **USE ESTE!**

**Por que tipo 2?**
- Fácil de calcular diferenças
- Funciona entre logins
- Padrão universal

### Exemplo Simples:

```javascript
prontera,150,150,4	script	Cooldown Warper	4_M_SAGE_C	{
	mes "[Cooldown Warper]";
	mes "Teleporte com cooldown!";
	next;
	
	// Cooldown de 5 minutos (300 segundos)
	.@cooldown = 300;
	
	// Verificar se já usou antes
	if (@last_warp > 0) {
		// Calcular tempo decorrido
		.@elapsed = gettimetick(2) - @last_warp;
		.@remaining = .@cooldown - .@elapsed;
		
		// Se ainda em cooldown
		if (.@remaining > 0) {
			mes "[Cooldown Warper]";
			mes "^FF0000Cooldown Ativo!^000000";
			mes " ";
			
			// Converter segundos para min:seg
			.@minutes = .@remaining / 60;
			.@seconds = .@remaining % 60;
			
			mes "Aguarde: ^FF0000" + .@minutes + "m " + .@seconds + "s^000000";
			close;
		}
	}
	
	// Cooldown OK ou primeira vez
	mes "[Cooldown Warper]";
	mes "Teleporte disponível!";
	mes " ";
	mes "Teleportar para dungeon?";
	next;
	
	if (select("Sim:Não") == 1) {
		// Salvar timestamp
		@last_warp = gettimetick(2);
		
		mes "Teleportando...";
		mes "Cooldown: 5 minutos";
		close2;
		warp "dungeon", 100, 100;
		end;
	}
	
	close;
}
```

**Análise:**
1. Define cooldown (300s = 5min)
2. Verifica `@last_warp` (0 se nunca usou)
3. Calcula tempo decorrido
4. Se ainda em cooldown: mostra tempo restante
5. Se OK: permite teleporte e salva novo timestamp

---

## 🎨 Sistema com Múltiplos Cooldowns

Cada destino pode ter cooldown diferente!

```javascript
//═══════════════════════════════════════════════════════════
// WARPER COM COOLDOWNS INDIVIDUAIS
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Multi-Cooldown Warper	4_M_SAGE_C	{
	
	mes "[Multi-Cooldown Warper]";
	mes "Cada destino tem seu cooldown!";
	next;
	
	while (1) {
		mes "[Warper]";
		mes "Escolha o destino:";
		next;
		
		switch(select(
			"Dungeon A (5min):"+
			"Dungeon B (10min):"+
			"Boss Room (30min):"+
			"Ver Cooldowns:"+
			"Sair"
		)) {
			case 1:  // Dungeon A
				callsub(L_Warp, "dungeon_a", 100, 100, 300, "Dungeon A", @cd_dun_a);
				@cd_dun_a = gettimetick(2);
				break;
				
			case 2:  // Dungeon B
				callsub(L_Warp, "dungeon_b", 150, 150, 600, "Dungeon B", @cd_dun_b);
				@cd_dun_b = gettimetick(2);
				break;
				
			case 3:  // Boss Room
				callsub(L_Warp, "boss_room", 50, 50, 1800, "Boss Room", @cd_boss);
				@cd_boss = gettimetick(2);
				break;
				
			case 4:  // Ver cooldowns
				callsub(L_ShowCooldowns);
				break;
				
			case 5:  // Sair
				mes "Até mais!";
				close;
		}
	}

L_Warp:
	// getarg(0) = mapa
	// getarg(1) = x
	// getarg(2) = y
	// getarg(3) = cooldown (segundos)
	// getarg(4) = nome
	// getarg(5) = timestamp último uso
	
	.@map$ = getarg(0);
	.@x = getarg(1);
	.@y = getarg(2);
	.@cooldown = getarg(3);
	.@name$ = getarg(4);
	.@last_use = getarg(5);
	
	mes "[Warper - " + .@name$ + "]";
	
	// Verificar cooldown
	if (.@last_use > 0) {
		.@elapsed = gettimetick(2) - .@last_use;
		.@remaining = .@cooldown - .@elapsed;
		
		if (.@remaining > 0) {
			mes "^FF0000Cooldown Ativo!^000000";
			mes " ";
			
			.@hours = .@remaining / 3600;
			.@minutes = (.@remaining % 3600) / 60;
			.@seconds = .@remaining % 60;
			
			mes "Aguarde:";
			
			if (.@hours > 0)
				mes "^FF0000" + .@hours + "h " + .@minutes + "m " + .@seconds + "s^000000";
			else if (.@minutes > 0)
				mes "^FF0000" + .@minutes + "m " + .@seconds + "s^000000";
			else
				mes "^FF0000" + .@seconds + "s^000000";
			
			next;
			return;
		}
	}
	
	mes "Teleportar para " + .@name$ + "?";
	next;
	
	if (select("Sim:Não") == 2) {
		return;
	}
	
	mes "Teleportando...";
	close2;
	warp .@map$, .@x, .@y;
	end;

L_ShowCooldowns:
	mes "[Cooldowns Ativos]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	// Dungeon A
	if (@cd_dun_a > 0) {
		.@elapsed = gettimetick(2) - @cd_dun_a;
		.@remaining = 300 - .@elapsed;
		
		if (.@remaining > 0) {
			.@m = .@remaining / 60;
			.@s = .@remaining % 60;
			mes "Dungeon A: ^FF0000" + .@m + "m " + .@s + "s^000000";
		} else {
			mes "Dungeon A: ^00FF00Disponível^000000";
		}
	}
	
	// Dungeon B
	if (@cd_dun_b > 0) {
		.@elapsed = gettimetick(2) - @cd_dun_b;
		.@remaining = 600 - .@elapsed;
		
		if (.@remaining > 0) {
			.@m = .@remaining / 60;
			.@s = .@remaining % 60;
			mes "Dungeon B: ^FF0000" + .@m + "m " + .@s + "s^000000";
		} else {
			mes "Dungeon B: ^00FF00Disponível^000000";
		}
	}
	
	// Boss Room
	if (@cd_boss > 0) {
		.@elapsed = gettimetick(2) - @cd_boss;
		.@remaining = 1800 - .@elapsed;
		
		if (.@remaining > 0) {
			.@h = .@remaining / 3600;
			.@m = (.@remaining % 3600) / 60;
			.@s = .@remaining % 60;
			mes "Boss Room: ^FF0000" + .@h + "h " + .@m + "m " + .@s + "s^000000";
		} else {
			mes "Boss Room: ^00FF00Disponível^000000";
		}
	}
	
	next;
	return;
}
```

---

## 🔧 Cooldown com Variáveis Permanentes

Para cooldown que persiste entre logins, use `#`:

```javascript
prontera,155,150,4	script	Persistent Cooldown	4_M_SAGE_C	{
	mes "[Persistent Cooldown]";
	mes "Cooldown que persiste!";
	next;
	
	.@cooldown = 3600;  // 1 hora
	
	// Usar variável permanente (#)
	if (#last_vip_warp > 0) {
		.@elapsed = gettimetick(2) - #last_vip_warp;
		.@remaining = .@cooldown - .@elapsed;
		
		if (.@remaining > 0) {
			mes "Cooldown: " + (.@remaining / 60) + " minutos";
			close;
		}
	}
	
	// Salvar em variável permanente
	#last_vip_warp = gettimetick(2);
	
	mes "Teleportando...";
	close2;
	warp "vip_area", 100, 100;
	end;
}
```

**Diferença:**
- `@variavel` = resetada ao deslogar
- `#variavel` = permanente (persiste)

---

## 💎 Cooldown Reduzido para VIP

```javascript
prontera,160,150,4	script	VIP Cooldown	4_F_SISTER	{
	mes "[VIP Warper]";
	
	// Cooldown diferente por tipo
	if (#vip_status == 1) {
		.@cooldown = 60;  // VIP: 1 minuto
		.@type$ = "VIP";
		.@color$ = "^FFD700";
	} else {
		.@cooldown = 300;  // Normal: 5 minutos
		.@type$ = "Normal";
		.@color$ = "^808080";
	}
	
	mes "Tipo: " + .@color$ + .@type$ + "^000000";
	mes "Cooldown: " + (.@cooldown / 60) + " minutos";
	next;
	
	// Verificar cooldown
	if (@last_vip_warp > 0) {
		.@elapsed = gettimetick(2) - @last_vip_warp;
		.@remaining = .@cooldown - .@elapsed;
		
		if (.@remaining > 0) {
			mes "Aguarde " + (.@remaining / 60) + " minutos";
			close;
		}
	}
	
	@last_vip_warp = gettimetick(2);
	
	warp "destination", 100, 100;
	end;
}
```

---

## ⏰ Reset Diário de Cooldown

```javascript
-	script	DailyCooldownReset	-1,{
end;

OnClock0000:  // Meia-noite
	// Anunciar reset
	announce "Cooldowns de teleporte resetados!", bc_all | bc_blue;
	
	// Resetar cooldowns globais
	$daily_warp_count = 0;
	
	end;
}

prontera,165,150,4	script	Daily Limit Warper	4_M_BARBER	{
	mes "[Daily Warper]";
	mes "3 teleportes por dia!";
	next;
	
	// Verificar se já resetou hoje
	.@today = gettime(5);  // Dia do mês
	
	if (@last_warp_day != .@today) {
		// Novo dia! Resetar contador
		@daily_warp_count = 0;
		@last_warp_day = .@today;
	}
	
	mes "[Daily Warper]";
	mes "Usos hoje: ^0000FF" + @daily_warp_count + "/3^000000";
	next;
	
	if (@daily_warp_count >= 3) {
		mes "Limite diário atingido!";
		mes "Volte amanhã!";
		close;
	}
	
	mes "Teleportar?";
	next;
	
	if (select("Sim:Não") == 1) {
		@daily_warp_count++;
		
		mes "Teleportando...";
		mes "Usos restantes: " + (3 - @daily_warp_count);
		close2;
		warp "dungeon", 100, 100;
		end;
	}
	
	close;
}
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ O que é cooldown e por que usar  
✅ Sistema básico com `gettimetick(2)`  
✅ Calcular tempo decorrido e restante  
✅ Cooldowns múltiplos por destino  
✅ Cooldown persistente com `#variavel`  
✅ Cooldown diferenciado (VIP vs Normal)  
✅ Reset diário com `OnClock`  
✅ Limite de usos por dia  

---

## 🔜 Próxima Aula

Na próxima aula vamos aprender sobre **Sistema de Waypoints**, criando pontos de viagem rápida desbloqueáveis!

---

**[→ Próxima Aula: Sistema de Waypoints](aula-11-waypoints.md)**

[← Aula Anterior](aula-09-navegacao-verificacoes.md) | [Voltar ao Módulo](README.md)

