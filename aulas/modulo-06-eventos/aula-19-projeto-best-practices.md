# Aula 19: Best Practices - Código Profissional

## 🎯 Objetivo da Aula

Consolidar todas as melhores práticas de eventos em exemplos concretos: arquitetura modular, documentação, validação, logging e manutenibilidade.

**Duração estimada:** 1h 45min  
**Nível:** Avançado - Boas Práticas  
**Pré-requisito:** Aulas 01-18 completas

---

## 📖 Por Que Best Practices Importam?

Código profissional não é apenas código que funciona, é código **sustentável**:

**Código sem práticas:**
- ❌ Difícil de entender
- ❌ Bugs escondidos
- ❌ Impossível de manter
- ❌ Refatoração cara
- ❌ Equipe frustrada

**Código com best practices:**
- ✅ Fácil de entender
- ✅ Bugs prevenidos
- ✅ Manutenção simples
- ✅ Refatoração barata
- ✅ Equipe feliz!
- ✅ Escalável e robusto

### Analogia do Mundo Real

```
CÓDIGO SEM PRÁTICAS:         CÓDIGO COM PRÁTICAS:
┌────────────────────┐      ┌──────────────────────────┐
│ Casa sem planta    │      │ Casa com projeto         │
│ • Sem fundação     │  VS  │ • Fundação sólida        │
│ • Gambiarras       │      │ • Tudo documentado       │
│ • Manutenção difícil│      │ • Fácil manutenção      │
│ • Desaba fácil     │      │ • Durável e segura      │
└────────────────────┘      └──────────────────────────┘
```

---

## 🏗️ Pilares das Best Practices

```
5 PILARES FUNDAMENTAIS:
═══════════════════════

1. ARQUITETURA
   ├─ Modularização
   ├─ Separação de responsabilidades
   └─ Baixo acoplamento

2. DOCUMENTAÇÃO
   ├─ Comentários claros
   ├─ Headers de arquivo
   └─ Documentação de API

3. VALIDAÇÃO
   ├─ Input validation
   ├─ State validation
   └─ Error handling

4. LOGGING
   ├─ Eventos importantes
   ├─ Erros e warnings
   └─ Debug mode

5. PERFORMANCE
   ├─ Otimização de loops
   ├─ Cache quando possível
   └─ Evitar operações pesadas
```

---

## 💻 Exemplo Completo com Best Practices

```javascript
//═══════════════════════════════════════════════════════════
// EVENT SYSTEM - EXEMPLO DE BEST PRACTICES
//═══════════════════════════════════════════════════════════

/*
╔════════════════════════════════════════════════════════════╗
║                    EVENT MANAGER SYSTEM                    ║
║                                                            ║
║  Autor: Seu Nome                                          ║
║  Versão: 1.0.0                                            ║
║  Data: 2025-01-01                                         ║
║  Licença: MIT                                             ║
║                                                            ║
║  Descrição:                                               ║
║  Sistema modular de gerenciamento de eventos com          ║
║  arquitetura profissional, validação robusta e           ║
║  documentação completa.                                   ║
║                                                            ║
║  Features:                                                ║
║  • Arquitetura modular (Config, Validator, Stats)       ║
║  • Logging centralizado com níveis                        ║
║  • Validação completa de inputs                           ║
║  • Error handling robusto                                 ║
║  • Performance otimizada                                  ║
║  • Fácil manutenção e extensão                           ║
║                                                            ║
║  Dependencies:                                            ║
║  • Nenhuma (sistema standalone)                           ║
║                                                            ║
║  Changelog:                                               ║
║  v1.0.0 (2025-01-01) - Release inicial                   ║
╚════════════════════════════════════════════════════════════╝
*/

// ═══════════════════════════════════════
// MÓDULO: CONFIGURAÇÃO
// Responsável por: configurações centralizadas
// ═══════════════════════════════════════

-	script	EventConfig	-1,{
end;

OnInit:
	// ───────────────────────────────────
	// SISTEMA
	// ───────────────────────────────────
	
	.system_name$ = "Event Manager";
	.system_version$ = "1.0.0";
	.system_author$ = "Seu Nome";
	.system_enabled = 1;
	.debug_mode = 0;  // 0 = OFF, 1 = ON
	
	// ───────────────────────────────────
	// EVENTOS
	// ───────────────────────────────────
	
	.event_min_players = 3;
	.event_max_players = 20;
	.event_min_duration = 300;   // 5 min
	.event_max_duration = 1800;  // 30 min
	.event_min_level = 10;
	.event_max_level = 999;
	
	// ───────────────────────────────────
	// RECOMPENSAS
	// ───────────────────────────────────
	
	.reward_base_exp = 10000;
	.reward_base_job_exp = 5000;
	.reward_base_zeny = 5000;
	.reward_multiplier = 150;  // 150% = +50% bônus
	
	// ───────────────────────────────────
	// SEGURANÇA
	// ───────────────────────────────────
	
	.cooldown_event_join = 300;  // 5 minutos entre eventos
	.max_events_per_day = 10;
	
	// Log de inicialização
	callsub(L_Log, "INFO", "Sistema inicializado");
	callsub(L_Log, "INFO", "Nome: " + .system_name$);
	callsub(L_Log, "INFO", "Versão: " + .system_version$);
	callsub(L_Log, "INFO", "Status: " + (.system_enabled ? "ENABLED" : "DISABLED"));
	callsub(L_Log, "INFO", "Debug: " + (.debug_mode ? "ON" : "OFF"));
	
	end;

// ───────────────────────────────────────
// SUB: LOGGING CENTRALIZADO
// Parâmetros: tipo, mensagem
// Retorno: nenhum
// ───────────────────────────────────────

L_Log:
	.@type$ = getarg(0);  // "INFO", "WARN", "ERROR", "DEBUG"
	.@msg$ = getarg(1);
	
	// Pular debug se não está em debug mode
	if (.@type$ == "DEBUG" && !.debug_mode) {
		return;
	}
	
	// Timestamp
	.@time$ = gettime(DT_YEAR) + "-" + 
	          sprintf("%02d", gettime(DT_MONTH)) + "-" + 
	          sprintf("%02d", gettime(DT_DAYOFMONTH)) + " " +
	          sprintf("%02d", gettime(DT_HOUR)) + ":" + 
	          sprintf("%02d", gettime(DT_MINUTE)) + ":" + 
	          sprintf("%02d", gettime(DT_SECOND));
	
	// Formatar e logar
	.@log$ = "[" + .@time$ + "] [EventConfig] [" + .@type$ + "] " + .@msg$;
	debugmes .@log$;
	
	// Em produção, pode salvar em SQL aqui
	
	return;

// ───────────────────────────────────────
// API: GETTER DE CONFIGURAÇÃO
// Parâmetros: $@config_key$ (via variável global)
// Retorno: $@config_value
// ───────────────────────────────────────

OnGetConfig:
	switch ($@config_key$) {
		case "min_players":
			$@config_value = .event_min_players;
			break;
		case "max_players":
			$@config_value = .event_max_players;
			break;
		case "min_level":
			$@config_value = .event_min_level;
			break;
		case "reward_base_exp":
			$@config_value = .reward_base_exp;
			break;
		default:
			callsub(L_Log, "WARN", "Config desconhecida: " + $@config_key$);
			$@config_value = 0;
			break;
	}
	
	callsub(L_Log, "DEBUG", "Get config: " + $@config_key$ + " = " + $@config_value);
	
	return;

// ───────────────────────────────────────
// API: SETTER DE CONFIGURAÇÃO
// Parâmetros: $@config_key$, $@config_value (via variáveis globais)
// Retorno: nenhum
// ───────────────────────────────────────

OnSetConfig:
	.@old_value = 0;
	
	switch ($@config_key$) {
		case "min_players":
			.@old_value = .event_min_players;
			.event_min_players = $@config_value;
			break;
		case "max_players":
			.@old_value = .event_max_players;
			.event_max_players = $@config_value;
			break;
		case "min_level":
			.@old_value = .event_min_level;
			.event_min_level = $@config_value;
			break;
		case "reward_base_exp":
			.@old_value = .reward_base_exp;
			.reward_base_exp = $@config_value;
			break;
		default:
			callsub(L_Log, "WARN", "Config desconhecida: " + $@config_key$);
			return;
	}
	
	callsub(L_Log, "INFO", "Config alterada: " + $@config_key$ + 
	       " (" + .@old_value + " → " + $@config_value + ")");
	
	return;
}

// ═══════════════════════════════════════
// MÓDULO: VALIDADOR
// Responsável por: validação de dados e estado
// ═══════════════════════════════════════

-	script	EventValidator	-1,{
end;

// ───────────────────────────────────────
// API: VALIDAR JOGADOR
// Parâmetros: nenhum (usa RID atual)
// Retorno: $@validation_result (0/1), $@validation_error$
// ───────────────────────────────────────

OnValidatePlayer:
	// Reset
	$@validation_result = 0;
	$@validation_error$ = "";
	
	// 1. Verificar se está online
	if (!isloggedin()) {
		$@validation_error$ = "Jogador não está online";
		callsub(L_Log, "WARN", "Validação falhou: " + $@validation_error$);
		return;
	}
	
	// 2. Verificar level mínimo
	.@min_level = getvariableofnpc(.event_min_level, "EventConfig");
	
	if (BaseLevel < .@min_level) {
		$@validation_error$ = "Level mínimo: " + .@min_level + " (Atual: " + BaseLevel + ")";
		callsub(L_Log, "WARN", "Validação falhou: " + $@validation_error$);
		return;
	}
	
	// 3. Verificar se já está em evento
	if (@in_event) {
		$@validation_error$ = "Já está participando de um evento";
		callsub(L_Log, "WARN", "Validação falhou: " + $@validation_error$);
		return;
	}
	
	// 4. Verificar cooldown
	.@cooldown = getvariableofnpc(.cooldown_event_join, "EventConfig");
	.@last_join = #last_event_join_time;
	.@now = gettimetick(2);
	
	if (.@last_join > 0 && (.@now - .@last_join) < .@cooldown) {
		.@remaining = .@cooldown - (.@now - .@last_join);
		$@validation_error$ = "Cooldown ativo (" + .@remaining + "s restantes)";
		callsub(L_Log, "WARN", "Validação falhou: " + $@validation_error$);
		return;
	}
	
	// 5. Verificar limite diário
	.@today = gettime(DT_DAYOFYEAR);
	.@max_per_day = getvariableofnpc(.max_events_per_day, "EventConfig");
	
	if (#last_event_day != .@today) {
		#last_event_day = .@today;
		#events_today = 0;
	}
	
	if (#events_today >= .@max_per_day) {
		$@validation_error$ = "Limite diário atingido (" + .@max_per_day + "/" + .@max_per_day + ")";
		callsub(L_Log, "WARN", "Validação falhou: " + $@validation_error$);
		return;
	}
	
	// ✓ TODAS AS VALIDAÇÕES PASSARAM
	$@validation_result = 1;
	$@validation_error$ = "";
	
	callsub(L_Log, "DEBUG", "Validação passou: " + strcharinfo(0));
	
	return;

// ───────────────────────────────────────
// API: VALIDAR EVENTO
// Parâmetros: $@event_id (via variável global)
// Retorno: $@validation_result (0/1), $@validation_error$
// ───────────────────────────────────────

OnValidateEvent:
	$@validation_result = 0;
	$@validation_error$ = "";
	
	// 1. Verificar ID válido
	if ($@event_id < 0 || $@event_id >= 10) {
		$@validation_error$ = "ID de evento inválido: " + $@event_id;
		callsub(L_Log, "ERROR", $@validation_error$);
		return;
	}
	
	// 2. Verificar se sistema está ativo
	.@enabled = getvariableofnpc(.system_enabled, "EventConfig");
	
	if (!.@enabled) {
		$@validation_error$ = "Sistema de eventos desativado";
		callsub(L_Log, "WARN", $@validation_error$);
		return;
	}
	
	// ✓ VALIDAÇÃO PASSOU
	$@validation_result = 1;
	$@validation_error$ = "";
	
	callsub(L_Log, "DEBUG", "Evento validado: " + $@event_id);
	
	return;

L_Log:
	.@type$ = getarg(0);
	.@msg$ = getarg(1);
	debugmes "[EventValidator] [" + .@type$ + "] " + .@msg$;
	return;
}

// ═══════════════════════════════════════
// MÓDULO: ESTATÍSTICAS
// Responsável por: tracking e métricas
// ═══════════════════════════════════════

-	script	EventStats	-1,{
end;

OnInit:
	// Contadores globais
	$em_stat_total_events = 0;
	$em_stat_total_participants = 0;
	$em_stat_total_rewards_exp = 0;
	$em_stat_total_rewards_zeny = 0;
	
	callsub(L_Log, "INFO", "Estatísticas inicializadas");
	
	end;

// ───────────────────────────────────────
// API: INCREMENTAR ESTATÍSTICA
// Parâmetros: $@stat_name$, $@stat_value (via variáveis globais)
// Retorno: nenhum
// ───────────────────────────────────────

OnIncrement:
	switch ($@stat_name$) {
		case "events":
			$em_stat_total_events += $@stat_value;
			break;
		case "participants":
			$em_stat_total_participants += $@stat_value;
			break;
		case "exp":
			$em_stat_total_rewards_exp += $@stat_value;
			break;
		case "zeny":
			$em_stat_total_rewards_zeny += $@stat_value;
			break;
		default:
			callsub(L_Log, "WARN", "Stat desconhecida: " + $@stat_name$);
			return;
	}
	
	callsub(L_Log, "DEBUG", "Stat incrementada: " + $@stat_name$ + " += " + $@stat_value);
	
	return;

// ───────────────────────────────────────
// API: OBTER ESTATÍSTICA
// Parâmetros: $@stat_name$ (via variável global)
// Retorno: $@stat_value
// ───────────────────────────────────────

OnGetStat:
	switch ($@stat_name$) {
		case "events":
			$@stat_value = $em_stat_total_events;
			break;
		case "participants":
			$@stat_value = $em_stat_total_participants;
			break;
		case "exp":
			$@stat_value = $em_stat_total_rewards_exp;
			break;
		case "zeny":
			$@stat_value = $em_stat_total_rewards_zeny;
			break;
		default:
			$@stat_value = 0;
			callsub(L_Log, "WARN", "Stat desconhecida: " + $@stat_name$);
			break;
	}
	
	return;

L_Log:
	.@type$ = getarg(0);
	.@msg$ = getarg(1);
	debugmes "[EventStats] [" + .@type$ + "] " + .@msg$;
	return;
}
```

---

## 📝 Checklist de Best Practices

### Arquitetura
- [ ] Código modular (separado em módulos lógicos)?
- [ ] Baixo acoplamento entre módulos?
- [ ] Alta coesão dentro dos módulos?
- [ ] Funções com responsabilidade única?

### Documentação
- [ ] Header de arquivo com informações?
- [ ] Comentários em seções complexas?
- [ ] Parâmetros e retornos documentados?
- [ ] Changelog mantido?

### Validação
- [ ] Todos os inputs validados?
- [ ] Estados verificados antes de operações?
- [ ] Error handling em operações críticas?
- [ ] Mensagens de erro claras?

### Logging
- [ ] Eventos importantes logados?
- [ ] Níveis de log (INFO, WARN, ERROR, DEBUG)?
- [ ] Timestamps nos logs?
- [ ] Debug mode disponível?

### Performance
- [ ] Loops otimizados?
- [ ] Operações pesadas evitadas?
- [ ] Cache usado quando possível?
- [ ] Variáveis temporárias limpas?

### Manutenção
- [ ] Nomes descritivos?
- [ ] Indentação consistente?
- [ ] Magic numbers evitados (constantes nomeadas)?
- [ ] Código DRY (Don't Repeat Yourself)?

---

## 🎯 Regras de Ouro

1. **"Se não está documentado, não existe"**
2. **"Valide tudo, confie em nada"**
3. **"Logue eventos importantes"**
4. **"Código é lido 10x mais que escrito"**
5. **"Simplicidade > Complexidade"**

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **Arquitetura modular** profissional  
✅ **Documentação completa** de código  
✅ **Validação robusta** de inputs  
✅ **Logging centralizado** com níveis  
✅ **Error handling** apropriado  
✅ **Performance** otimizada  
✅ **Manutenibilidade** garantida  
✅ **Código escalável** e limpo  

### Checklist de Verificação

- [ ] Entendo importância de modularização?
- [ ] Sei documentar código adequadamente?
- [ ] Posso implementar validação completa?
- [ ] Sei criar logging centralizado?
- [ ] Entendo trade-offs de performance?

---

**[→ Próxima Aula: Projeto Final](aula-20-projeto-final.md)**

[← Aula Anterior: Projeto Boss Schedule](aula-18-projeto-boss-schedule.md) | [Voltar ao Módulo 6](README.md) | [📚 Índice Geral](../README.md)
