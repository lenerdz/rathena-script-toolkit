# Aula 08: Cooldowns e Timers - Controle de Tempo Preciso

## 🎯 Objetivo da Aula

Implementar sistemas de cooldown robustos, criar timers precisos, gerenciar múltiplos cooldowns simultâneos, construir sistemas de timeout, e desenvolver mecânicas baseadas em tempo que previnem exploits.

**Duração estimada:** 2h  
**Nível:** Intermediário/Avançado  
**Pré-requisito:** Aulas 01-07

---

## 📖 O Que É Cooldown?

**Cooldown** = Tempo de espera obrigatório entre usos de uma habilidade/ação!

### Analogia do Mundo Real

```
MEDICAMENTO:

Sem Cooldown:              Com Cooldown:
══════════════            ══════════════

Tomar remédio             Tomar remédio
├─ Tomar de novo           ├─ AGUARDAR 8 HORAS
│  └─ Tomar de novo        │  └─ Tentar antes: BLOQUEADO!
│     └─ Overdose!         └─ Após 8h: Pode tomar novamente

COOLDOWN = Proteção contra abuso!
```

---

## 💡 Tipos de Cooldown

### 1. Cooldown Simples (Tempo Fixo)

```javascript
prontera,150,150,4	script	Skill Cooldown	4_M_SAGE_C	{
	
	mes "[Skill Cooldown]";
	mes "Usar skill poderosa?";
	next;
	
	// ══════════════════════════════════════════════════════
	// VERIFICAR COOLDOWN
	// ══════════════════════════════════════════════════════
	
	.@agora = gettimetick(2);
	.@cooldown_duracao = 300;  // 5 minutos
	
	if (#skill_ultimo_uso > 0) {
		.@tempo_passado = .@agora - #skill_ultimo_uso;
		.@tempo_restante = .@cooldown_duracao - .@tempo_passado;
		
		if (.@tempo_restante > 0) {
			// EM COOLDOWN
			.@minutos = .@tempo_restante / 60;
			.@segundos = .@tempo_restante % 60;
			
			mes "[Skill Cooldown]";
			mes "^FF0000Skill em cooldown!^000000";
			mes " ";
			mes "Tempo restante:";
			mes "^FFD700" + .@minutos + "m " + .@segundos + "s^000000";
			
			// Barra de progresso
			.@progresso = callfunc("Percentage", .@tempo_passado, .@cooldown_duracao);
			mes " ";
			mes callfunc("ProgressBar", .@progresso, 100, 20);
			
			close;
		}
	}
	
	// ══════════════════════════════════════════════════════
	// USAR SKILL
	// ══════════════════════════════════════════════════════
	
	#skill_ultimo_uso = .@agora;
	
	// Efeito da skill
	sc_start SC_INCREASEAGI, 60000, 10;
	sc_start SC_BLESSING, 60000, 10;
	heal 5000, 2000;
	
	specialeffect2 EF_MAGICALATTHIT;
	
	mes "[Skill Cooldown]";
	mes "^00FF00Skill usada com sucesso!^000000";
	mes " ";
	mes "Cooldown: 5 minutos";
	
	close;
}
```

**Fluxo:**

```
PRIMEIRA VEZ:
#skill_ultimo_uso = 0
└─ Sem cooldown → USAR
   └─ #skill_ultimo_uso = 1735315800

SEGUNDA VEZ (2 min depois):
.@agora = 1735315920 (120s depois)
.@tempo_passado = 120s
.@tempo_restante = 300 - 120 = 180s
└─ EM COOLDOWN! (Faltam 3 minutos)

TERCEIRA VEZ (6 min depois):
.@agora = 1735316160 (360s depois)
.@tempo_passado = 360s
.@tempo_restante = 300 - 360 = -60s (negativo)
└─ COOLDOWN ACABOU! → USAR
```

---

## 📊 Exemplo 1: Múltiplos Cooldowns

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE MÚLTIPLOS COOLDOWNS
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Multi Cooldown	4_M_SAGE_A	{
	
L_Menu:
	mes "[Multi Cooldown]";
	mes "Escolha uma ação:";
	next;
	
	switch(select("Buff (CD: 10min):Heal (CD: 5min):Teleport (CD: 1min):Ver Cooldowns:Sair")) {
		case 1: callsub(L_Buff); break;
		case 2: callsub(L_Heal); break;
		case 3: callsub(L_Teleport); break;
		case 4: callsub(L_VerCooldowns); break;
		case 5: close;
	}
	
	goto L_Menu;

L_Buff:
	// ══════════════════════════════════════════════════════
	// BUFF (10 MIN COOLDOWN)
	// ══════════════════════════════════════════════════════
	
	.@agora = gettimetick(2);
	.@cd = 600;  // 10 minutos
	
	if (callsub(L_CheckCooldown, #cd_buff, .@cd)) {
		// Em cooldown
		return;
	}
	
	// Usar buff
	#cd_buff = .@agora;
	
	sc_start SC_INCREASEAGI, 600000, 10;
	sc_start SC_BLESSING, 600000, 10;
	
	mes "[Multi Cooldown]";
	mes "^00FF00Buff aplicado!^000000";
	next;
	
	return;

L_Heal:
	// ══════════════════════════════════════════════════════
	// HEAL (5 MIN COOLDOWN)
	// ══════════════════════════════════════════════════════
	
	.@agora = gettimetick(2);
	.@cd = 300;  // 5 minutos
	
	if (callsub(L_CheckCooldown, #cd_heal, .@cd)) {
		return;
	}
	
	// Usar heal
	#cd_heal = .@agora;
	
	heal MaxHp, MaxSp;
	
	mes "[Multi Cooldown]";
	mes "^00FF00Totalmente curado!^000000";
	next;
	
	return;

L_Teleport:
	// ══════════════════════════════════════════════════════
	// TELEPORT (1 MIN COOLDOWN)
	// ══════════════════════════════════════════════════════
	
	.@agora = gettimetick(2);
	.@cd = 60;  // 1 minuto
	
	if (callsub(L_CheckCooldown, #cd_teleport, .@cd)) {
		return;
	}
	
	// Usar teleport
	#cd_teleport = .@agora;
	
	mes "[Multi Cooldown]";
	mes "Escolha destino:";
	next;
	
	switch(select("Prontera:Payon:Geffen:Cancelar")) {
		case 1: warp "prontera", 155, 185; break;
		case 2: warp "payon", 152, 75; break;
		case 3: warp "geffen", 119, 59; break;
		case 4: break;
	}
	
	return;

L_VerCooldowns:
	// ══════════════════════════════════════════════════════
	// MOSTRAR TODOS OS COOLDOWNS
	// ══════════════════════════════════════════════════════
	
	.@agora = gettimetick(2);
	
	mes "[Multi Cooldown]";
	mes "^FFD700═══ COOLDOWNS ═══^000000";
	mes " ";
	
	// Buff
	callsub(L_MostrarCD, "Buff", #cd_buff, 600);
	
	// Heal
	callsub(L_MostrarCD, "Heal", #cd_heal, 300);
	
	// Teleport
	callsub(L_MostrarCD, "Teleport", #cd_teleport, 60);
	
	next;
	return;

L_CheckCooldown:
	// ══════════════════════════════════════════════════════
	// FUNÇÃO: VERIFICAR COOLDOWN
	// Retorna: 1 (em CD), 0 (disponível)
	// ══════════════════════════════════════════════════════
	
	.@ultimo_uso = getarg(0);
	.@duracao = getarg(1);
	
	if (.@ultimo_uso == 0) return 0;  // Nunca usado
	
	.@agora = gettimetick(2);
	.@tempo_passado = .@agora - .@ultimo_uso;
	.@tempo_restante = .@duracao - .@tempo_passado;
	
	if (.@tempo_restante > 0) {
		// EM COOLDOWN
		.@min = .@tempo_restante / 60;
		.@seg = .@tempo_restante % 60;
		
		mes "[Multi Cooldown]";
		mes "^FF0000Em cooldown!^000000";
		mes " ";
		mes "Tempo restante: ^FFD700" + .@min + "m " + .@seg + "s^000000";
		next;
		
		return 1;
	}
	
	return 0;

L_MostrarCD:
	// ══════════════════════════════════════════════════════
	// FUNÇÃO: MOSTRAR COOLDOWN
	// ══════════════════════════════════════════════════════
	
	.@nome$ = getarg(0);
	.@ultimo_uso = getarg(1);
	.@duracao = getarg(2);
	
	if (.@ultimo_uso == 0) {
		mes "^00FF00" + .@nome$ + ": Disponível^000000";
		return;
	}
	
	.@agora = gettimetick(2);
	.@tempo_passado = .@agora - .@ultimo_uso;
	.@tempo_restante = .@duracao - .@tempo_passado;
	
	if (.@tempo_restante > 0) {
		// Em cooldown
		.@min = .@tempo_restante / 60;
		.@seg = .@tempo_restante % 60;
		
		mes "^FF0000" + .@nome$ + ": " + .@min + "m " + .@seg + "s^000000";
		
		// Barra
		.@prog = callfunc("Percentage", .@tempo_passado, .@duracao);
		mes callfunc("ProgressBar", .@prog, 100, 15);
	}
	else {
		// Disponível
		mes "^00FF00" + .@nome$ + ": Disponível^000000";
		mes callfunc("ProgressBar", 100, 100, 15);
	}
	
	mes " ";
	return;
}
```

---

## 🎮 Exemplo 2: Cooldown Global (Shared)

```javascript
//═══════════════════════════════════════════════════════════
// COOLDOWN GLOBAL (GCD - Global Cooldown)
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	GCD Demo	4_M_SAGE_B	{
	
	mes "[GCD Demo]";
	mes "Sistema de Global Cooldown!";
	mes " ";
	mes "Todas as skills compartilham";
	mes "um cooldown de 3 segundos.";
	next;
	
L_Menu:
	mes "[GCD Demo]";
	mes "Escolha uma skill:";
	next;
	
	switch(select("Fireball:Ice Bolt:Lightning:Heal:Sair")) {
		case 1: callsub(L_UseSkill, "Fireball", EF_FIREBALL); break;
		case 2: callsub(L_UseSkill, "Ice Bolt", EF_COLDBOLT); break;
		case 3: callsub(L_UseSkill, "Lightning", EF_LIGHTBOLT); break;
		case 4: callsub(L_UseSkill, "Heal", EF_HEAL); break;
		case 5: close;
	}
	
	goto L_Menu;

L_UseSkill:
	.@nome$ = getarg(0);
	.@efeito = getarg(1);
	
	// ══════════════════════════════════════════════════════
	// VERIFICAR GCD
	// ══════════════════════════════════════════════════════
	
	.@agora = gettimetick(2);
	.@gcd = 3;  // 3 segundos
	
	if (@gcd_ultimo > 0) {
		.@tempo_passado = .@agora - @gcd_ultimo;
		
		if (.@tempo_passado < .@gcd) {
			.@tempo_restante = .@gcd - .@tempo_passado;
			
			mes "[GCD Demo]";
			mes "^FF0000Global Cooldown ativo!^000000";
			mes " ";
			mes "Aguarde ^FFD700" + .@tempo_restante + "s^000000";
			next;
			
			return;
		}
	}
	
	// ══════════════════════════════════════════════════════
	// USAR SKILL
	// ══════════════════════════════════════════════════════
	
	@gcd_ultimo = .@agora;
	
	specialeffect2 .@efeito;
	
	mes "[GCD Demo]";
	mes "^00FF00" + .@nome$ + " usado!^000000";
	mes " ";
	mes "GCD ativo por 3 segundos.";
	next;
	
	return;
}
```

**GCD Explicado:**

```
SKILLS INDEPENDENTES:       SKILLS COM GCD:
════════════════════       ═══════════════

Fireball (CD: 5s)          Qualquer skill usada
Ice Bolt (CD: 5s)          └─ GCD 3s para TODAS
Lightning (CD: 5s)
                           Fireball → GCD 3s
Pode usar uma de           ├─ Fireball em CD (5s)
cada ao mesmo tempo        ├─ Ice Bolt bloqueado (GCD)
                           ├─ Lightning bloqueado (GCD)
                           └─ Heal bloqueado (GCD)

                           Após 3s: outras skills
                           disponíveis novamente
```

---

## 🔢 Exemplo 3: Sistema de Charges (Uso Múltiplo)

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE CHARGES
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Charges System	4_M_SAGE_C	{
	
	mes "[Charges System]";
	mes "Sistema de cargas!";
	mes " ";
	mes "Você tem 3 cargas.";
	mes "Cada carga regenera em 2 minutos.";
	next;
	
L_Menu:
	// ══════════════════════════════════════════════════════
	// REGENERAR CHARGES
	// ══════════════════════════════════════════════════════
	
	callsub(L_RegenerarCharges);
	
	// ══════════════════════════════════════════════════════
	// MOSTRAR STATUS
	// ══════════════════════════════════════════════════════
	
	mes "[Charges System]";
	mes "^FFD700Cargas disponíveis: " + #charges + "/3^000000";
	
	// Mostrar tempo para próxima carga
	if (#charges < 3) {
		.@agora = gettimetick(2);
		.@tempo_passado = .@agora - #charges_ultimo_uso;
		.@tempo_carga = 120;  // 2 minutos
		.@tempo_restante = .@tempo_carga - .@tempo_passado;
		
		if (.@tempo_restante > 0) {
			.@min = .@tempo_restante / 60;
			.@seg = .@tempo_restante % 60;
			
			mes " ";
			mes "Próxima carga em: ^00FF00" + .@min + "m " + .@seg + "s^000000";
		}
	}
	
	next;
	
	// ══════════════════════════════════════════════════════
	// USAR CARGA
	// ══════════════════════════════════════════════════════
	
	switch(select("Usar carga:Sair")) {
		case 1:
			if (#charges <= 0) {
				mes "[Charges System]";
				mes "^FF0000Sem cargas disponíveis!^000000";
				mes " ";
				mes "Aguarde a regeneração.";
				next;
				goto L_Menu;
			}
			
			// Usar carga
			#charges--;
			#charges_ultimo_uso = gettimetick(2);
			
			// Efeito
			heal 3000, 1000;
			specialeffect2 EF_HEAL;
			
			mes "[Charges System]";
			mes "^00FF00Carga usada!^000000";
			mes " ";
			mes "Cargas restantes: ^FFD700" + #charges + "/3^000000";
			next;
			
			goto L_Menu;
		
		case 2:
			close;
	}

L_RegenerarCharges:
	// ══════════════════════════════════════════════════════
	// REGENERAR CARGAS AUTOMATICAMENTE
	// ══════════════════════════════════════════════════════
	
	// Inicializar se nunca usado
	if (#charges == 0 && #charges_ultimo_uso == 0) {
		#charges = 3;  // Começar com cargas cheias
		return;
	}
	
	// Se já está cheio, não fazer nada
	if (#charges >= 3) {
		return;
	}
	
	// Calcular quantas cargas regeneraram
	.@agora = gettimetick(2);
	.@tempo_passado = .@agora - #charges_ultimo_uso;
	.@tempo_por_carga = 120;  // 2 minutos
	
	.@cargas_regeneradas = .@tempo_passado / .@tempo_por_carga;
	
	if (.@cargas_regeneradas > 0) {
		#charges += .@cargas_regeneradas;
		
		// Limitar a 3
		if (#charges > 3) {
			#charges = 3;
		}
		
		// Atualizar timestamp
		.@resto = .@tempo_passado % .@tempo_por_carga;
		#charges_ultimo_uso = .@agora - .@resto;
	}
	
	return;
}
```

**Regeneração de Charges:**

```
TIMELINE:

00:00 - Usar carga (3 → 2)
        #charges_ultimo_uso = timestamp_00:00

02:00 - +2 minutos
        └─ Regenerar 1 carga (2 → 3)
           #charges_ultimo_uso = timestamp_02:00

02:30 - Usar carga (3 → 2)
        #charges_ultimo_uso = timestamp_02:30

04:30 - +2 minutos desde 02:30
        └─ Regenerar 1 carga (2 → 3)

06:00 - Usar 3 cargas (3 → 0)
        #charges_ultimo_uso = timestamp_06:00

08:00 - +2 minutos (1 carga: 0 → 1)
10:00 - +4 minutos (2 cargas: 1 → 2)
12:00 - +6 minutos (3 cargas: 2 → 3) [CHEIO]
```

---

## 📚 Biblioteca de Cooldown

```javascript
//═══════════════════════════════════════════════════════════
// BIBLIOTECA DE COOLDOWN REUTILIZÁVEL
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: VERIFICAR COOLDOWN
// Retorna segundos restantes, 0 se disponível
// ═══════════════════════════════════════════════════════════
function	script	CheckCooldown	{
	.@ultimo_uso = getarg(0);
	.@duracao = getarg(1);
	
	if (.@ultimo_uso == 0) return 0;
	
	.@agora = gettimetick(2);
	.@tempo_passado = .@agora - .@ultimo_uso;
	.@tempo_restante = .@duracao - .@tempo_passado;
	
	return ((.@tempo_restante > 0) ? .@tempo_restante : 0);
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: ATIVAR COOLDOWN
// Retorna novo timestamp
// ═══════════════════════════════════════════════════════════
function	script	StartCooldown	{
	return gettimetick(2);
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: FORMATAR COOLDOWN
// Retorna string formatada: "Xm Ys" ou "Disponível"
// ═══════════════════════════════════════════════════════════
function	script	FormatCooldown	{
	.@segundos = getarg(0);
	
	if (.@segundos <= 0) {
		return "Disponível";
	}
	
	.@min = .@segundos / 60;
	.@seg = .@segundos % 60;
	
	if (.@min > 0) {
		return .@min + "m " + .@seg + "s";
	}
	
	return .@seg + "s";
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: RESETAR COOLDOWN
// Força cooldown para 0
// ═══════════════════════════════════════════════════════════
function	script	ResetCooldown	{
	return 0;
}

// ═══════════════════════════════════════════════════════════
// USO DA BIBLIOTECA
// ═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Cooldown Lib Demo	4_M_SAGE_A	{
	
	mes "[Cooldown Lib]";
	mes "Usar habilidade? (CD: 30s)";
	next;
	
	// Verificar cooldown
	.@cd_restante = callfunc("CheckCooldown", #habilidade_cd, 30);
	
	if (.@cd_restante > 0) {
		// Em cooldown
		.@cd_formatted$ = callfunc("FormatCooldown", .@cd_restante);
		
		mes "[Cooldown Lib]";
		mes "^FF0000Em cooldown!^000000";
		mes " ";
		mes "Tempo restante: ^FFD700" + .@cd_formatted$ + "^000000";
		close;
	}
	
	// Usar habilidade
	#habilidade_cd = callfunc("StartCooldown");
	
	// Efeito
	heal 1000, 500;
	
	mes "[Cooldown Lib]";
	mes "^00FF00Habilidade usada!^000000";
	
	close;
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **Cooldown simples** - Tempo fixo entre usos  
✅ **Múltiplos cooldowns** - Gerenciar vários simultâneos  
✅ **GCD** - Global Cooldown (compartilhado)  
✅ **Sistema de charges** - Uso múltiplo com regeneração  
✅ **Biblioteca de cooldown** - Funções reutilizáveis  
✅ **Formatação** - Exibir tempo restante  
✅ **Prevenção de exploits** - Controle de abuso  
✅ **Barra de progresso** - Feedback visual  

### Checklist de Maestria

- [ ] Implemento cooldowns corretamente?
- [ ] Verifico tempo restante antes de permitir ação?
- [ ] Formato tempo de forma legível?
- [ ] Uso biblioteca reutilizável?
- [ ] Sistema de charges regenera corretamente?
- [ ] GCD funciona para todas skills?
- [ ] Cooldowns persistem após relogar?

### Padrões Comuns

```javascript
// PADRÃO 1: Cooldown Simples
.@cd_restante = callfunc("CheckCooldown", #ultimo_uso, DURACAO);
if (.@cd_restante > 0) {
	// Em cooldown
	return;
}
#ultimo_uso = callfunc("StartCooldown");

// PADRÃO 2: GCD
if (@gcd_timestamp + GCD_DURACAO > gettimetick(2)) {
	// GCD ativo
	return;
}
@gcd_timestamp = gettimetick(2);

// PADRÃO 3: Charges
if (#charges <= 0) return;
#charges--;
#charges_ultimo_uso = gettimetick(2);
```

### Anti-Exploits

```
✅ Sempre usar #permanent para cooldowns importantes
✅ Verificar cooldown ANTES de executar ação
✅ Não confiar apenas em client-side
✅ Log de usos suspeitos (muitos em pouco tempo)
✅ Cooldown mínimo entre QUALQUER ação crítica
✅ GCD para prevenir spam de skills
```

---

**[→ Próxima Aula: Sistema de Calendário](aula-09-calendario.md)**

[← Aula Anterior](aula-07-eventos-temporais.md) | [Voltar ao Módulo](README.md)

