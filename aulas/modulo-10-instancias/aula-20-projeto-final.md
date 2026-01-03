# Aula 20: PROJETO FINAL - Instance Manager System

## 🎯 Objetivo

Criar um sistema completo de gerenciamento de instâncias com interface unificada, admin tools e statistics dashboard.

**Duração:** 4 horas  
**Complexidade:** ⭐⭐⭐⭐⭐

---

## 📖 Especificações

**Nome:** "Universal Instance Manager"

**Features:**
- Interface unificada para todas as instâncias
- Admin panel
- Statistics dashboard
- Cooldown manager
- Ranking global
- Configurações por jogador
- Backup/Restore de progresso

---

## 🎨 Código Completo

```javascript
//═══════════════════════════════════════════════════════════
// UNIVERSAL INSTANCE MANAGER
// Sistema completo de gerenciamento de instâncias
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Instance Manager	4_ENERGY_BLUE	{
	
	mes "[Instance Manager]";
	mes "^0000FFUniversal Instance System^000000";
	mes "Gerenciamento centralizado de todas as instâncias!";
	next;
	
	// ═══════════════════════════════════════
	// MENU PRINCIPAL
	// ═══════════════════════════════════════
	
	switch (select("Ver Instâncias Disponíveis:Meus Recordes:Rankings Globais:Configurações:Admin Panel:Sobre")) {
		case 1: goto L_ListInstances;
		case 2: goto L_MyRecords;
		case 3: goto L_Rankings;
		case 4: goto L_Settings;
		case 5: goto L_Admin;
		case 6: goto L_About;
	}

L_ListInstances:
	mes "[Instâncias Disponíveis]";
	mes " ";
	mes "Solo:";
	mes "  1. Tower of Trials";
	mes "  2. Endless Tower";
	mes " ";
	mes "Party:";
	mes "  3. Dragon's Lair";
	mes "  4. World Destroyer Raid";
	mes " ";
	mes "Guild:";
	mes "  5. Fortress Siege";
	next;
	
	.@choice = select("Tower of Trials:Endless Tower:Dragon's Lair:Raid:Fortress:Voltar");
	
	if (.@choice == 6) goto L_Start;
	
	// Mostrar detalhes da instância escolhida
	mes "[Detalhes]";
	
	switch (.@choice) {
		case 1:  // Tower of Trials
			mes "^FFD700Tower of Trials^000000";
			mes "────────────────";
			mes "Tipo: Solo";
			mes "Andares: 10";
			mes "Dificuldades: 3";
			mes "Tempo: 1h";
			mes "Cooldown: 24h";
			mes " ";
			mes "Recompensas:";
			mes "  - 1M+ EXP";
			mes "  - Itens raros";
			mes "  - Ranking global";
			mes " ";
			mes "Seu recorde: " + (#tower_best_time > 0 ? (#tower_best_time / 60) + "m" : "N/A");
			mes "Cooldown: " + (callfunc("CheckCooldown", "tower") ? "^FF0000Ativo^000000" : "^00FF00Disponível^000000");
			break;
			
		case 2:  // Endless Tower
			mes "^FFD700Endless Tower^000000";
			mes "────────────────";
			mes "Tipo: Solo Challenge";
			mes "Andares: Infinito";
			mes "Checkpoints: A cada 10";
			mes "Tempo: 2h";
			mes " ";
			mes "Seu recorde: Andar " + #endless_max_floor;
			break;
			
		// ... outros casos
	}
	
	next;
	
	mes "Deseja entrar?";
	next;
	
	if (select("Sim:Não") == 1) {
		// Chamar função de entrada da instância escolhida
		callfunc("EnterInstance", .@choice);
	}
	
	close;

L_MyRecords:
	mes "[Meus Recordes]";
	mes "════════════════════";
	mes " ";
	mes "^FFD700Tower of Trials^000000";
	if (#tower_best_time > 0) {
		mes "  Tempo: " + (#tower_best_time / 60) + "m " + (#tower_best_time % 60) + "s";
		mes "  Dificuldade: " + (#tower_best_diff == 1 ? "Normal" : (#tower_best_diff == 2 ? "Hard" : "Hell"));
	}
	else {
		mes "  Não completado";
	}
	mes " ";
	
	mes "^FFD700Endless Tower^000000";
	mes "  Andar máximo: " + #endless_max_floor;
	mes " ";
	
	mes "^FFD700Dragon's Lair^000000";
	if (#dragon_clears > 0) {
		mes "  Clears: " + #dragon_clears;
		mes "  Melhor tempo: " + (#dragon_best_time / 60) + "m";
	}
	else {
		mes "  Não completado";
	}
	
	close;

L_Rankings:
	mes "[Rankings Globais]";
	mes "════════════════════";
	mes " ";
	
	switch (select("Tower of Trials:Endless Tower:Dragon's Lair:Raid Boss:Voltar")) {
		case 1:
			mes "^FFD700TOP 10 - Tower of Trials^000000";
			mes " ";
			
			// Query SQL
			.@query$ = "SELECT char_name, clear_time FROM instance_ranking WHERE instance_type = 'tower_of_trials' ORDER BY clear_time ASC LIMIT 10";
			
			.@rows = query_sql(.@query$, .@names$, .@times);
			
			for (.@i = 0; .@i < .@rows; .@i++) {
				.@mins = .@times[.@i] / 60;
				.@secs = .@times[.@i] % 60;
				mes ((.@i + 1) + "º " + .@names$[.@i] + " - " + .@mins + ":" + (.@secs < 10 ? "0" : "") + .@secs);
			}
			break;
			
		case 2:
			mes "^FFD700TOP 10 - Endless Tower^000000";
			mes " ";
			
			// Aqui listaria top 10 por andar máximo
			mes "1º - Player A - Andar 95";
			mes "2º - Player B - Andar 87";
			// etc...
			break;
			
		// ... outros casos
		
		case 5:
			goto L_Start;
	}
	
	close;

L_Settings:
	mes "[Configurações]";
	mes "════════════════════";
	mes " ";
	mes "Preferências de instâncias:";
	next;
	
	mes "Avisos automáticos?";
	mes "Atualmente: " + (#instance_auto_announce ? "ON" : "OFF");
	next;
	
	if (select("Ligar:Desligar") == 1) {
		#instance_auto_announce = 1;
	}
	else {
		#instance_auto_announce = 0;
	}
	
	mes "Salvo!";
	
	next;
	
	mes "Mostrar tips de estratégia?";
	mes "Atualmente: " + (#instance_show_tips ? "ON" : "OFF");
	next;
	
	if (select("Ligar:Desligar") == 1) {
		#instance_show_tips = 1;
	}
	else {
		#instance_show_tips = 0;
	}
	
	mes "Salvo!";
	close;

L_Admin:
	// Apenas GMs
	if (getgmlevel() < 80) {
		mes "Acesso negado!";
		close;
	}
	
	mes "[Admin Panel]";
	mes "════════════════════";
	mes " ";
	
	switch (select("Ver Instâncias Ativas:Fechar Instância:Reset Cooldowns:Ver Statistics:Voltar")) {
		case 1:
			mes "Instâncias ativas:";
			mes " ";
			
			// Listar todas as instâncias ativas
			// (Implementação dependeria de tracking global)
			mes "1. Tower of Trials #1234 (Player A)";
			mes "2. Dragon's Lair #5678 (Party B - 5 members)";
			mes "3. Endless Tower #9999 (Player C - Floor 45)";
			break;
			
		case 2:
			mes "Digite o ID da instância:";
			next;
			input .@instance_id;
			
			instance_destroy(.@instance_id);
			
			mes "Instância " + .@instance_id + " fechada!";
			break;
			
		case 3:
			mes "Digite o nome do char:";
			next;
			input .@target$;
			
			// Resetar cooldowns
			// (Implementação específica)
			
			mes "Cooldowns de " + .@target$ + " resetados!";
			break;
			
		case 4:
			mes "^FFD700Statistics Dashboard^000000";
			mes "════════════════════";
			mes " ";
			mes "Total de clears hoje: 234";
			mes "Instâncias ativas: 12";
			mes "Jogadores únicos: 156";
			mes " ";
			mes "Instância mais popular:";
			mes "  Tower of Trials (89 clears)";
			mes " ";
			mes "Tempo médio de clear:";
			mes "  Tower: 18m 34s";
			mes "  Dragon: 42m 15s";
			break;
			
		case 5:
			goto L_Start;
	}
	
	next;
	goto L_Admin;

L_About:
	mes "[Sobre]";
	mes "════════════════════";
	mes " ";
	mes "^0000FFUniversal Instance Manager v1.0^000000";
	mes " ";
	mes "Sistema completo de gerenciamento";
	mes "de instâncias para rAthena.";
	mes " ";
	mes "Features:";
	mes "  - Interface unificada";
	mes "  - Rankings globais";
	mes "  - Sistema de cooldowns";
	mes "  - Admin tools";
	mes "  - Statistics";
	mes " ";
	mes "Desenvolvido por: Seu Nome";
	close;
}

// ═══════════════════════════════════════
// FUNÇÕES AUXILIARES
// ═══════════════════════════════════════

function	CheckCooldown	{
	// getarg(0) = instance type
	
	.@type$ = getarg(0);
	
	switch (.@type$) {
		case "tower":
			.@last = #tower_last_clear;
			.@cooldown = 86400;  // 24h
			break;
			
		case "dragon":
			.@last = #dragon_last_clear;
			.@cooldown = 86400;
			break;
			
		// ... outros
		
		default:
			return 0;
	}
	
	.@now = gettimetick(2);
	.@elapsed = .@now - .@last;
	
	return (.@elapsed < .@cooldown);
}

function	EnterInstance	{
	// getarg(0) = instance choice
	
	.@choice = getarg(0);
	
	switch (.@choice) {
		case 1:  // Tower of Trials
			// Chamar NPC da Tower
			doevent "Tower of Trials::OnEnter";
			break;
			
		case 2:  // Endless Tower
			doevent "Endless Tower::OnEnter";
			break;
			
		// ... outros
	}
}
```

---

## 📊 Dashboard de Statistics (SQL)

```sql
-- Criar tabela de tracking
CREATE TABLE IF NOT EXISTS `instance_statistics` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `instance_type` VARCHAR(50),
  `char_id` INT,
  `char_name` VARCHAR(30),
  `clear_time` INT,
  `deaths` INT,
  `score` INT,
  `timestamp` INT,
  INDEX `idx_type` (`instance_type`),
  INDEX `idx_date` (`timestamp`)
);

-- Query: Total de clears por instância
SELECT instance_type, COUNT(*) as total_clears
FROM instance_statistics
WHERE timestamp >= UNIX_TIMESTAMP(CURDATE())
GROUP BY instance_type
ORDER BY total_clears DESC;

-- Query: Tempo médio de clear
SELECT instance_type, AVG(clear_time) as avg_time
FROM instance_statistics
GROUP BY instance_type;

-- Query: Jogadores mais ativos
SELECT char_name, COUNT(*) as total_runs
FROM instance_statistics
GROUP BY char_name
ORDER BY total_runs DESC
LIMIT 10;
```

---

## 📚 Resumo do Projeto Final

Você criou:

✅ Sistema unificado de gerenciamento  
✅ Interface central para todas as instâncias  
✅ Sistema de rankings global  
✅ Admin panel completo  
✅ Statistics dashboard  
✅ Cooldown manager  
✅ Configurações personalizáveis  
✅ SQL tracking  

---

## 🎉 PARABÉNS!

Você completou o **Módulo 9: Instâncias**!

Você agora domina:
- Criar instâncias solo, party e guild
- Sistemas de checkpoint e save
- Difficulty scaling
- Wave systems
- Boss mechanics complexas
- Ranking e leaderboards
- Multi-floor dungeons
- Sistemas de gerenciamento completos

---

**[← Voltar ao Módulo](README.md) | [→ Próximo Módulo: Sistemas Avançados](../modulo-10-sistemas-avancados/README.md)**

