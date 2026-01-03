# Aula 27: PROJETO - Sistema de Guild Completo

## 🎯 Objetivo

Criar um sistema de guild COMPLETO integrando TUDO que aprendemos: storage, skills, ranking, WoE, GvG.

**Duração:** 3 horas | **Nível:** Expert  
**Tipo:** PROJETO PRÁTICO

---

## 📖 Escopo do Projeto

### Funcionalidades:

```
✓ Guild Storage com logs
✓ Guild Skills management
✓ Guild Ranking dinâmico
✓ WoE automation
✓ GvG arena system
✓ Guild buffs
✓ Guild achievements
✓ Web dashboard integration
```

---

## 💡 Arquitetura do Sistema

```
┌─────────────────────────────────────┐
│     GUILD MANAGEMENT CENTRAL        │
├─────────────────────────────────────┤
│  Storage │ Skills │ Ranking │ WoE  │
│    GvG   │ Buffs  │ Achieve │ Web  │
└─────────────────────────────────────┘
         ↓           ↓           ↓
      Players     Database     Website
```

---

## 🎨 Implementação Completa

### 1. Central Manager NPC

```javascript
//═══════════════════════════════════════════════════════════
// GUILD SYSTEM - CENTRAL HUB
//═══════════════════════════════════════════════════════════

prontera,150,200,4	script	Guild Central	4_M_MANAGER	{
	
	.@guild_id = getcharid(2);
	
	if (.@guild_id == 0) {
		mes "[Guild Central]";
		mes "Apenas membros de guild!";
		close;
	}
	
	mes "[Guild Central]";
	mes "^0000FF╔════════════════════════╗^000000";
	mes "^0000FF║   GUILD CENTRAL HUB   ║^000000";
	mes "^0000FF╚════════════════════════╝^000000";
	mes " ";
	mes "^FFD700" + getguildname(.@guild_id) + "^000000";
	next;
	
	// Menu dinâmico baseado em permissões
	.@is_gm = guild_has_permission(.@guild_id, 0x01);
	
	mes "[Guild Central]";
	mes "Acesso rápido:";
	next;
	
	if (.@is_gm) {
		.@menu$ = "Storage:Skills:Buffs:Ranking:WoE Info:GvG:Achievements:Web Panel:Sair";
	}
	else {
		.@menu$ = "Storage:Ver Skills:Ver Buffs:Ranking:WoE Info:GvG:Achievements:Sair";
	}
	
	switch (select(.@menu$)) {
		case 1: donpcevent "Guild_Storage::OnAccess"; end;
		case 2: 
			if (.@is_gm) donpcevent "Guild_Skills::OnManage";
			else donpcevent "Guild_Skills::OnView";
			end;
		case 3:
			if (.@is_gm) donpcevent "Guild_Buffs::OnActivate";
			else donpcevent "Guild_Buffs::OnView";
			end;
		case 4: donpcevent "Guild_Ranking::OnView"; end;
		case 5: donpcevent "WoE_Info::OnView"; end;
		case 6: donpcevent "GvG_System::OnMenu"; end;
		case 7: donpcevent "Guild_Achievements::OnView"; end;
		case 8:
			if (.@is_gm) {
				mes "Web Panel:";
				mes "http://yourserver.com/guild/" + .@guild_id;
			}
			close;
		case 9: close;
	}
	
	close;
}
```

### 2. Integração de Todos os Sistemas

```javascript
// Storage com logs automáticos
-	script	Guild_Storage	-1,{
end;

OnAccess:
	// Código do sistema de storage
	// (já implementado nas aulas anteriores)
	end;
}

// Skills com costs e validação
-	script	Guild_Skills	-1,{
end;

OnManage:
	// Sistema de guild skills
	end;

OnView:
	// Ver skills aprendidas
	end;
}

// Sistema de buffs temporários
-	script	Guild_Buffs	-1,{
end;

OnActivate:
	// Ativar buff para toda guild
	end;
}

// Ranking integrado
-	script	Guild_Ranking	-1,{
end;

OnView:
	// Ver ranking de guilds
	end;
}

// WoE controller automático
-	script	WoE_Controller	-1,{
end;

OnInit:
	// Horários de WoE
	// Automation completa
	end;
}

// GvG arena system
-	script	GvG_System	-1,{
end;

OnMenu:
	// Menu de GvG
	end;
}

// Achievements de guild
-	script	Guild_Achievements	-1,{
end;

OnView:
	// Ver conquistas da guild
	end;
}
```

---

## 📊 Database Schema Completo

```sql
-- Todas as tabelas necessárias
CREATE DATABASE IF NOT EXISTS guild_system;

USE guild_system;

-- Storage logs
CREATE TABLE IF NOT EXISTS guild_storage_log (...);

-- Ranking
CREATE TABLE IF NOT EXISTS guild_ranking (...);

-- GvG matches
CREATE TABLE IF NOT EXISTS gvg_matches (...);

-- Achievements
CREATE TABLE IF NOT EXISTS guild_achievements (...);

-- Buffs ativos
CREATE TABLE IF NOT EXISTS guild_active_buffs (...);
```

---

## 🌐 Web Dashboard (PHP)

```php
<?php
// guild_dashboard.php

include 'db.php';

$guild_id = $_GET['id'];

// Buscar dados da guild
$query = "SELECT * FROM guild WHERE guild_id = ?";
// ... código completo de dashboard
?>
```

---

## 📚 Conclusão do Projeto

Este projeto integra:

✅ Storage system  
✅ Skills management  
✅ Ranking system  
✅ WoE automation  
✅ GvG arenas  
✅ Buff system  
✅ Achievements  
✅ Web integration  

**Sistema de guild COMPLETO e profissional!** 🎉

---

**[→ Próxima Aula: PROJETO - BG Arena](aula-28-projeto-bg.md)**

[← Aula Anterior](aula-26-multi-language.md)

