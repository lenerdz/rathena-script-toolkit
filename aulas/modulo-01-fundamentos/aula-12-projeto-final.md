# Aula 12: PROJETO FINAL - NPC Healer Profissional Completo

## 🎯 Objetivo da Aula

Criar um sistema completo de Healer profissional integrando **TODOS** os conceitos aprendidos no Módulo 1: variáveis, controle de fluxo, validação, debugging, boas práticas e código organizado.

**Duração estimada:** 3 horas  
**Nível:** Iniciante/Intermediário  
**Tipo:** PROJETO INTEGRADOR

---

## 📖 Por Que Este Projeto Importa?

Este é o **momento da verdade** - você vai aplicar TUDO que aprendeu em 11 aulas para criar um NPC **profissional** que poderia estar em um servidor real!

### O Que Vamos Criar

```
HEALER PROFISSIONAL:
├─ Cura Grátis (com cooldown)
├─ Cura Premium (paga, sem cooldown, com buffs)
├─ Sistema VIP (benefícios especiais)
├─ Estatísticas (pessoal e global)
├─ Interface polida e intuitiva
├─ Múltiplas cidades (duplicate)
├─ Debug logging
└─ Código limpo e bem organizado
```

**Este NPC usa:**
- ✅ Variáveis (todos os escopos)
- ✅ Condicionais (if/else, switch)
- ✅ Validação de input
- ✅ Built-ins (Zeny, BaseLevel, etc)
- ✅ Subroutines
- ✅ Comentários
- ✅ Debug
- ✅ Efeitos visuais
- ✅ Boas práticas

---

## 💡 Especificação Completa

### Requisitos Funcionais

**1. Cura Grátis:**
```
✓ Restaura 100% HP/SP
✓ Cooldown de 30 segundos
✓ VIPs não têm cooldown
✓ Efeito visual de cura
✓ Mensagem de confirmação
```

**2. Cura Premium:**
```
✓ Restaura 100% HP/SP
✓ Aplica 3 buffs (5 minutos)
  - Blessing
  - Increase AGI
  - Magnificat
✓ Remove status negativos
✓ Sem cooldown
✓ Custo: BaseLevel × 100z
✓ VIPs ganham 50% desconto
```

**3. Sistema VIP:**
```
✓ Cura grátis sem cooldown
✓ 50% desconto em premium
✓ Indicador visual de status VIP
```

**4. Estatísticas:**
```
✓ Contador pessoal de usos
✓ Contador global do servidor
✓ Zeny total arrecadado
✓ Exibição formatada
```

---

## 🔨 Desenvolvimento Passo a Passo

### PASSO 1: Cabeçalho e Estrutura Base

```javascript
//═══════════════════════════════════════════════════════════
// HEALER PROFISSIONAL - PROJETO FINAL MÓDULO 1
//═══════════════════════════════════════════════════════════
// Descrição: Sistema completo de Healer com múltiplas 
//            funcionalidades: cura grátis/premium, VIP,
//            cooldowns, buffs e estatísticas
//
// Autor: [Seu Nome]
// Versão: 1.0
// Data: 28/12/2025
//
// Funcionalidades:
// - Cura grátis com cooldown de 30s
// - Cura premium (paga) com buffs
// - Sistema VIP (sem cooldown, 50% desconto)
// - Estatísticas pessoais e globais
// - Validação completa de inputs
// - Debug logging
//
// Changelog:
// 1.0 - Release inicial (28/12/2025)
//═══════════════════════════════════════════════════════════

-	script	Healer#base	-1,{
	
	// ══════════════════════════════════════════════════════
	// INICIALIZAÇÃO
	// ══════════════════════════════════════════════════════
	
	// Debug: marcar início da execução
	debugmes "═══ HEALER: Jogador " + strcharinfo(0) + " iniciou diálogo";
	
	// Verificar status VIP
	// (Você pode usar outra variável para VIP no seu servidor)
	.@is_vip = (#account_vip >= 1);
	
	// Pegar tempo atual (para cooldown)
	.@current_time = gettimetick(2);
	
	// ══════════════════════════════════════════════════════
	// SAUDAÇÃO INICIAL
	// ══════════════════════════════════════════════════════
	
	mes "[Healer]";
	mes "Olá, ^0000FF" + strcharinfo(0) + "^000000!";
	
	// Saudação especial para VIPs
	if (.@is_vip) {
		mes " ";
		mes "^FFD700★ Status VIP Ativo ★^000000";
	}
	
	mes "Posso curar suas feridas.";
	next;
	
	// ══════════════════════════════════════════════════════
	// MENU PRINCIPAL (LOOP)
	// ══════════════════════════════════════════════════════
	
	while (1) {
		mes "[Healer]";
		mes "O que deseja fazer?";
		next;
		
		// Construir menu dinamicamente
		// Mostrar tempo de cooldown se estiver ativo
		.@menu$ = "Cura Grátis";
		
		if (@healer_cooldown > .@current_time && !.@is_vip) {
			.@time_left = @healer_cooldown - .@current_time;
			.@menu$ += " ^777777(" + .@time_left + "s)^000000";
		}
		
		// Calcular preço da cura premium
		.@premium_price = BaseLevel * .price_per_level;
		if (.@is_vip) {
			.@premium_price = .@premium_price / 2;
		}
		
		.@menu$ += ":Cura Premium (" + .@premium_price + "z)";
		.@menu$ += ":Informações:Estatísticas:Sair";
		
		// Mostrar menu e processar escolha
		switch (select(.@menu$)) {
			case 1:  // Cura Grátis
				callsub(S_FreeHeal);
				break;
			
			case 2:  // Cura Premium
				callsub(S_PremiumHeal);
				break;
			
			case 3:  // Informações
				callsub(S_Info);
				break;
			
			case 4:  // Estatísticas
				callsub(S_Stats);
				break;
			
			case 5:  // Sair
				mes "[Healer]";
				mes "Volte sempre que precisar!";
				debugmes "═══ HEALER: " + strcharinfo(0) + " saiu";
				close;
		}
		
		// Atualizar tempo atual para próxima iteração
		.@current_time = gettimetick(2);
	}
	
	end;

// ══════════════════════════════════════════════════════════
// SUBROUTINE: CURA GRÁTIS
// ══════════════════════════════════════════════════════════

S_FreeHeal:
	debugmes "HEALER: " + strcharinfo(0) + " escolheu cura grátis";
	
	mes "[Healer]";
	
	// Verificar cooldown (se não for VIP)
	if (!.@is_vip && @healer_cooldown > gettimetick(2)) {
		.@time_left = @healer_cooldown - gettimetick(2);
		
		mes "^FF0000Você precisa aguardar!^000000";
		mes " ";
		mes "Tempo restante: ^FF0000" + .@time_left + " segundos^000000";
		
		debugmes "HEALER: Cooldown ativo (" + .@time_left + "s)";
		next;
		return;
	}
	
	// Verificar se precisa de cura
	if (Hp >= MaxHp && Sp >= MaxSp) {
		mes "Você já está com HP/SP cheio!";
		debugmes "HEALER: HP/SP já cheios";
		next;
		return;
	}
	
	// EXECUTAR CURA
	specialeffect2 EF_HEAL;  // Efeito visual
	percentheal 100, 100;     // Curar 100%
	
	// Aplicar cooldown (apenas para não-VIPs)
	if (!.@is_vip) {
		@healer_cooldown = gettimetick(2) + .cooldown_seconds;
	}
	
	// Atualizar estatísticas
	#healer_free_uses++;      // Pessoal
	$healer_total_uses++;     // Global
	
	// Mensagem de sucesso
	mes "^00FF00Você foi curado!^000000";
	mes " ";
	mes "HP/SP restaurados para 100%!";
	
	if (!.@is_vip) {
		mes " ";
		mes "^777777Próxima cura grátis em " + .cooldown_seconds + " segundos.^000000";
	}
	
	debugmes "HEALER: Cura grátis concluída";
	next;
	return;

// ══════════════════════════════════════════════════════════
// SUBROUTINE: CURA PREMIUM
// ══════════════════════════════════════════════════════════

S_PremiumHeal:
	debugmes "HEALER: " + strcharinfo(0) + " escolheu cura premium";
	
	mes "[Healer]";
	mes "^FFD700Cura Premium^000000";
	mes "════════════════";
	mes " ";
	
	// Calcular preço
	.@price = BaseLevel * .price_per_level;
	
	// Aplicar desconto VIP
	if (.@is_vip) {
		.@original_price = .@price;
		.@price = .@price / 2;
		
		mes "^FFD700Desconto VIP: 50%^000000";
		mes "De: ^777777" + .@original_price + "z^000000";
		mes "Por: ^00FF00" + .@price + "z^000000";
		mes " ";
	}
	
	// Listar benefícios
	mes "^00FF00Benefícios:^000000";
	mes "• HP/SP 100%";
	mes "• Blessing (5 min)";
	mes "• Increase AGI (5 min)";
	mes "• Magnificat (5 min)";
	mes "• Remove status negativos";
	mes "• Sem cooldown";
	mes " ";
	mes "^FFD700Custo: " + .@price + "z^000000";
	next;
	
	// Confirmação
	mes "[Healer]";
	mes "Confirmar cura premium?";
	next;
	
	if (select("Confirmar:Cancelar") == 2) {
		mes "[Healer]";
		mes "Operação cancelada.";
		debugmes "HEALER: Premium cancelado";
		next;
		return;
	}
	
	// Validar Zeny
	if (Zeny < .@price) {
		mes "[Healer]";
		mes "^FF0000Zeny insuficiente!^000000";
		mes " ";
		mes "Necessário: ^FFD700" + .@price + "z^000000";
		mes "Você tem: ^FF0000" + Zeny + "z^000000";
		mes "Faltam: ^FF0000" + (.@price - Zeny) + "z^000000";
		
		debugmes "HEALER: Zeny insuficiente (" + Zeny + "/" + .@price + ")";
		next;
		return;
	}
	
	// EXECUTAR CURA PREMIUM
	
	// Cobrar
	Zeny -= .@price;
	$healer_total_zeny += .@price;
	
	// Curar
	specialeffect2 EF_HEAL;
	percentheal 100, 100;
	
	// Aplicar buffs
	specialeffect2 EF_BLESSING;
	sc_start SC_BLESSING, 300000, 10;  // 5 minutos, level 10
	
	specialeffect2 EF_INCAGILITY;
	sc_start SC_INC_AGI, 300000, 10;
	
	specialeffect2 EF_GLORIA;
	sc_start SC_MAGNIFICAT, 300000, 5;
	
	// Remover status negativos
	sc_end SC_POISON;
	sc_end SC_CURSE;
	sc_end SC_SILENCE;
	sc_end SC_BLIND;
	sc_end SC_BLEEDING;
	sc_end SC_STONE;
	sc_end SC_FREEZE;
	sc_end SC_STUN;
	sc_end SC_SLEEP;
	
	// Estatísticas
	#healer_premium_uses++;
	$healer_total_uses++;
	
	// Mensagem de sucesso
	mes "[Healer]";
	mes "^00FF00Cura Premium completa!^000000";
	mes " ";
	mes "✓ HP/SP restaurados";
	mes "✓ Buffs aplicados (5 minutos)";
	mes "✓ Status negativos removidos";
	
	debugmes "HEALER: Premium concluída (" + .@price + "z)";
	next;
	return;

// ══════════════════════════════════════════════════════════
// SUBROUTINE: INFORMAÇÕES
// ══════════════════════════════════════════════════════════

S_Info:
	mes "[Healer]";
	mes "^0000FF═══ Informações ═══^000000";
	next;
	
	// Cura Grátis
	mes "[Healer]";
	mes "^00FF00Cura Grátis:^000000";
	mes "• HP/SP restaurados";
	mes "• Cooldown: " + .cooldown_seconds + " segundos";
	mes "• Custo: Grátis";
	next;
	
	// Cura Premium
	mes "[Healer]";
	mes "^FFD700Cura Premium:^000000";
	mes "• HP/SP restaurados";
	mes "• 3 Buffs (5 minutos)";
	mes "• Remove status negativos";
	mes "• Sem cooldown";
	mes "• Custo: Level × " + .price_per_level + "z";
	next;
	
	// Sistema VIP
	mes "[Healer]";
	mes "^FF00FFSistema VIP:^000000";
	mes "• Cura grátis sem cooldown";
	mes "• 50% desconto em premium";
	mes " ";
	
	if (.@is_vip) {
		mes "Seu status: ^FFD700VIP ATIVO ★^000000";
	} else {
		mes "Seu status: ^777777Não-VIP^000000";
	}
	
	next;
	return;

// ══════════════════════════════════════════════════════════
// SUBROUTINE: ESTATÍSTICAS
// ══════════════════════════════════════════════════════════

S_Stats:
	mes "[Healer]";
	mes "^0000FF═══ Suas Estatísticas ═══^000000";
	mes " ";
	
	.@total_personal = #healer_free_uses + #healer_premium_uses;
	
	mes "Curas grátis: ^00FF00" + #healer_free_uses + "^000000";
	mes "Curas premium: ^FFD700" + #healer_premium_uses + "^000000";
	mes "Total: " + .@total_personal;
	next;
	
	mes "[Healer]";
	mes "^00FF00═══ Estatísticas Globais ═══^000000";
	mes " ";
	mes "Total de curas: ^00FF00" + $healer_total_uses + "^000000";
	mes "Zeny arrecadado: ^FFD700" + $healer_total_zeny + "z^000000";
	next;
	return;

// ══════════════════════════════════════════════════════════
// EVENT: INICIALIZAÇÃO
// ══════════════════════════════════════════════════════════

OnInit:
	// ══════ CONFIGURAÇÕES ══════
	
	.cooldown_seconds = 30;      // Cooldown cura grátis
	.price_per_level = 100;       // Custo base: Level × 100
	
	// Inicializar variáveis globais
	if ($healer_initialized == 0) {
		$healer_total_uses = 0;
		$healer_total_zeny = 0;
		$healer_initialized = 1;
		
		debugmes "═══ HEALER SYSTEM: Inicializado";
	}
	
	end;
}
```

---

## 📍 PASSO 2: Duplicatas em Múltiplas Cidades

```javascript
//═══════════════════════════════════════════════════════════
// DUPLICATAS DO HEALER EM CIDADES PRINCIPAIS
//═══════════════════════════════════════════════════════════

// Prontera - Centro
prontera,150,185,4	duplicate(Healer#base)	Healer#prt	4_F_SISTER

// Geffen - Próximo à Torre de Magia
geffen,120,59,4	duplicate(Healer#base)	Healer#gef	4_F_SISTER

// Payon - Centro da cidade
payon,152,75,4	duplicate(Healer#base)	Healer#pay	4_F_SISTER

// Morocc - Oasis
morocc,156,93,4	duplicate(Healer#base)	Healer#moc	4_F_SISTER

// Alberta - Porto
alberta,28,234,4	duplicate(Healer#base)	Healer#alb	4_F_SISTER
```

---

## 🧪 Checklist de Testes

### Testes Funcionais Básicos

```
✓ 1. CURA GRÁTIS
   - HP/SP restauram para 100%?
   - Efeito visual aparece?
   - Cooldown aplica corretamente?
   - Mensagem de confirmação exibida?

✓ 2. COOLDOWN
   - Bloqueia uso antes do tempo?
   - Mostra tempo restante?
   - VIPs não têm cooldown?
   - Tempo decrementa corretamente?

✓ 3. CURA PREMIUM
   - Cobra o valor correto?
   - Buffs são aplicados?
   - Status negativos removidos?
   - Efeitos visuais aparecem?

✓ 4. SISTEMA VIP
   - Desconto 50% funciona?
   - Sem cooldown em grátis?
   - Indicador visual aparece?

✓ 5. VALIDAÇÕES
   - Bloqueia se Zeny insuficiente?
   - Não cura se HP/SP cheios?
   - Mensagens de erro claras?

✓ 6. ESTATÍSTICAS
   - Contadores pessoais atualizam?
   - Contadores globais atualizam?
   - Valores corretos?
```

### Testes de Edge Cases

```
✓ 1. SPAM
   - Clicar múltiplas vezes rápido
   - Não deve travar

✓ 2. VALORES EXTREMOS
   - Player level 1
   - Player level 99
   - Zeny = 0
   - Zeny = max

✓ 3. RELOAD
   - @reloadscript preserva $vars?
   - NPCs continuam funcionando?

✓ 4. MÚLTIPLOS JOGADORES
   - Cada um tem seu cooldown?
   - Stats globais somam corretamente?
```

---

## 📚 Resumo do Projeto

### Conceitos Aplicados

✅ **Variáveis**:
- `.@` - Locais (is_vip, current_time, price)
- `@` - Temporárias (healer_cooldown)
- `#` - Permanentes (healer_uses, healer_premium_uses)
- `$` - Globais (healer_total_uses, healer_total_zeny)
- `.` - NPC (cooldown_seconds, price_per_level)

✅ **Controle de Fluxo**:
- `while(1)` - Loop do menu
- `switch/case` - Menu de opções
- `if/else` - Validações
- `callsub` - Subroutines

✅ **Built-ins**:
- `strcharinfo(0)` - Nome
- `BaseLevel` - Level
- `Zeny` - Dinheiro
- `Hp, MaxHp, Sp, MaxSp` - Status
- `gettimetick(2)` - Tempo

✅ **Boas Práticas**:
- Cabeçalho completo
- Comentários descritivos
- Identação consistente
- Nomes de variáveis claros
- Validação de inputs
- Debug logging
- Código organizado em seções

---

## 🎉 PARABÉNS!

**Você completou o Módulo 1!**

### O Que Você Domina Agora

✅ Estrutura completa de NPCs  
✅ Sintaxe top-level e runtime  
✅ Todos os tipos de variáveis  
✅ Controle de fluxo (if, switch, loops)  
✅ Validação e tratamento de erros  
✅ Debugging profissional  
✅ Boas práticas de código  
✅ Projetos completos e funcionais  

### Você É Capaz De

- ✅ Criar NPCs do zero
- ✅ Implementar sistemas complexos
- ✅ Debugar problemas eficientemente
- ✅ Escrever código limpo e profissional
- ✅ Usar duplicate para reutilizar código
- ✅ Gerenciar estado e persistência
- ✅ Criar experiências de jogo completas

---

## 🚀 Próximos Passos

**Módulo 2: Diálogos Avançados**

Você aprenderá:
- Menus complexos e dinâmicos
- Input validation avançado
- Emotions e cutins
- Viewpoints e navegação
- Diálogos ramificados
- Sistema de reputação em diálogos

**Continue sua jornada!** 💪

---

**[← Aula Anterior](aula-11-debug.md) | [Voltar ao Módulo](README.md) | [→ Módulo 2](../modulo-02-dialogos/README.md)**
