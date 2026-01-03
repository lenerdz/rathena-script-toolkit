# Aula 08: NPC Talk e Chat Messages - Comunicação Diversificada

## 🎯 Objetivo da Aula

Dominar formas alternativas de comunicação além de `mes`: `npctalk` (balão de fala), `chatmes` (mensagem no chat), `announce` (anúncios globais) para criar experiências de diálogo mais ricas e variadas.

**Duração estimada:** 1h 30min  
**Nível:** Intermediário  
**Pré-requisito:** Aulas 01-07

---

## 📖 Por Que Diversificar a Comunicação?

Nem toda informação precisa ser um diálogo completo! Às vezes, um **balão rápido** ou **mensagem no chat** é mais eficiente.

### Analogia do Mundo Real

```
COMUNICAÇÃO REAL:              SCRIPTS:
├─ Conversa formal            ├─ mes + next (diálogo)
├─ Grito rápido               ├─ npctalk (balão)
├─ Mensagem de texto          ├─ chatmes (chat)
└─ Anúncio no rádio           └─ announce (global)

Cada tipo tem seu uso ideal!
```

---

## 💡 Comando `npctalk` - Balão de Fala

### O Que É?

**npctalk** exibe um **balão de fala** acima do NPC, visível para jogadores próximos, **sem abrir janela de diálogo**.

```
    "Olá!"  ← Balão de fala
     [NPC]
      │││
```

### Sintaxe

```javascript
npctalk "mensagem";
npctalk "mensagem", "NPC Name";
```

### Características

```
✓ NÃO abre janela de diálogo
✓ Visível apenas próximo ao NPC
✓ Desaparece automaticamente
✓ Não interrompe o jogador
✓ Ideal para falas casuais
```

### Exemplo Básico

```javascript
prontera,150,150,4	script	Vendedor	4_M_BARBER	{
	
	// Fala casual sem abrir diálogo
	npctalk "Psiu! Temos promoção!";
	
	end;
}
```

### Uso em OnInit (Fala Contínua)

```javascript
prontera,150,150,4	script	Pregador	4_M_PASTOR	{
	
OnInit:
	while(1) {
		npctalk "Salvação está próxima!";
		sleep 5000;  // 5 segundos
		
		npctalk "Arrependam-se!";
		sleep 5000;
		
		npctalk "O fim está próximo!";
		sleep 10000;  // 10 segundos
	}
	end;
}
```

---

## 💬 Comando `chatmes` - Mensagem no Chat

### O Que É?

Envia mensagem diretamente para a **janela de chat** do jogador.

### Sintaxe

```javascript
// Não existe chatmes nativo!
// Use dispbottom para mensagem na tela
dispbottom "mensagem";

// Ou unitalk para balão
unitalk getcharid(3), "mensagem";
```

---

## 📢 Comando `announce` - Anúncios

### Sintaxe Completa

```javascript
announce "mensagem", bc_tipo;
announce "mensagem", bc_tipo, "cor";
mapannounce "mapa", "mensagem", bc_tipo;
mapannounce "mapa", "mensagem", bc_tipo, "cor";
```

### Tipos de Broadcast (bc_)

```javascript
bc_all      // Para TODO o servidor
bc_map      // Apenas no mapa atual
bc_area     // Área próxima
bc_self     // Apenas para o jogador

// Flags adicionais (combine com |)
bc_yellow   // Texto amarelo
bc_blue     // Texto azul
bc_woe      // Estilo WoE
```

### Exemplos Práticos

```javascript
// Anúncio global amarelo
announce "Servidor reiniciando em 5 minutos!", bc_all | bc_yellow;

// Anúncio apenas no mapa
mapannounce "prontera", "Evento iniciado nesta cidade!", bc_map;

// Anúncio azul para todos
announce "Manutenção concluída!", bc_all | bc_blue;
```

---

## 📊 Exemplo Completo: Sistema de Eventos

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE EVENTOS COM COMUNICAÇÃO DIVERSIFICADA
//═══════════════════════════════════════════════════════════

-	script	Event_System	HIDDEN_NPC,{

OnInit:
	// Anúncio de início
	announce "Sistema de Eventos carregado!", bc_all | bc_blue;
	end;

OnClock1200:  // Meio-dia
	// Anúncio global
	announce "═══ EVENTO DO DIA ═══", bc_all | bc_yellow;
	sleep 1000;
	announce "MVP Hunt iniciado!", bc_all;
	sleep 1000;
	announce "Vá para Prontera!", bc_all;
	
	// NPCs começam a falar
	donpcevent "Event_NPC::OnTalk";
	end;

OnClock1300:  // 1h depois
	announce "Evento encerrado! Obrigado!", bc_all | bc_blue;
	end;
}

// NPC que fala durante evento
prontera,150,150,4	script	Event_NPC	4_M_MANAGER,{
	
	mes "[Event Master]";
	mes "Participe do evento!";
	close;

OnTalk:
	npctalk "O evento começou!";
	sleep 3000;
	npctalk "Venham participar!";
	end;
}
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **npctalk** - Balão de fala casual  
✅ **announce** - Anúncios globais  
✅ **mapannounce** - Anúncios no mapa  
✅ **Flags bc_** - Tipos de broadcast  
✅ **Uso estratégico** - Quando usar cada um  

### Quando Usar Cada Tipo?

```
mes + next:     Diálogos importantes, quest
npctalk:        Falas casuais, ambientação
dispbottom:     Feedback rápido ao jogador
announce:       Eventos, avisos importantes
mapannounce:    Eventos locais no mapa
```

---

**[→ Próxima Aula: Diálogos Ramificados](aula-09-dialogos-ramificados.md)**

[← Aula Anterior](aula-07-guia-interativo.md) | [Voltar ao Módulo](README.md)
