# Módulo 09: Instâncias e Dungeons

## 📚 Visão Geral

Domine o sistema de instâncias do rAthena, criando dungeons privadas, sistemas de party, gerenciamento de tempo e recompensas exclusivas.

**Duração Total:** ~35 horas  
**Nível:** Avançado  
**Aulas:** 20

---

## 🎯 O que Você Vai Aprender

### Fundamentos (Aulas 1-7)
- Conceito de instâncias
- Criar instâncias básicas
- Gerenciar party instances
- Solo instances
- Variáveis de instância
- Timers e limitações
- Cooldown de entrada

### Sistemas (Aulas 8-14)
- Checkpoints e save points
- Sistema de waves/ondas
- Boss spawn em instâncias
- Recompensas progressivas
- Ranking de clear time
- Instance difficulty scaling
- Multi-floor dungeons

### Projetos (Aulas 15-20)
- PROJETO: Dungeon Solo Completa
- PROJETO: Party Dungeon
- PROJETO: Guild Instance
- PROJETO: Raid Boss Instance
- PROJETO: Tower Challenge
- PROJETO FINAL: Instance Manager System

---

## 📖 Estrutura das Aulas

### Bloco 1: Fundamentos (Aulas 1-7)

**Aula 01:** [Introdução às Instâncias](aula-01-introducao-instancias.md)
- O que são instâncias
- Por que usar instâncias
- Diferença entre mapas normais e instâncias
- Casos de uso práticos

**Aula 02:** [Criar Primeira Instância](aula-02-primeira-instancia.md)
- instance_create
- instance_enter
- instance_destroy
- Estrutura básica

**Aula 03:** [Party Instances](aula-03-party-instances.md)
- Instâncias para grupos
- instance_check_party
- Controle de acesso
- Sincronização

**Aula 04:** [Solo Instances](aula-04-solo-instances.md)
- Instâncias individuais
- Progressão pessoal
- Save points
- Reentrada

**Aula 05:** [Variáveis de Instância](aula-05-instance-variables.md)
- getinstancevar
- setinstancevar
- Escopo de variáveis
- Persistência

**Aula 06:** [Timers e Limitações](aula-06-timers-limitacoes.md)
- Tempo limite
- Cooldown de entrada
- Limite diário/semanal
- Avisos de tempo

**Aula 07:** [Instance NPCs e Mapas](aula-07-instance-npcs.md)
- instance_npcname
- instance_mapname
- NPCs dentro de instâncias
- Comunicação entre instâncias

### Bloco 2: Sistemas (Aulas 8-14)

**Aula 08:** [Checkpoints e Progresso](aula-08-checkpoints.md)
- Sistema de checkpoints
- Save progress
- Respawn points
- Continue system

**Aula 09:** [Sistema de Waves](aula-09-sistema-waves.md)
- Ondas de monstros
- Progressão de dificuldade
- Recompensas por wave
- Boss waves

**Aula 10:** [Boss Spawn Dinâmico](aula-10-boss-spawn.md)
- Spawn baseado em progresso
- Boss phases
- Minions
- Mechanics especiais

**Aula 11:** [Recompensas Progressivas](aula-11-recompensas.md)
- Sistema de loot
- Recompensas por objetivo
- Bonus por tempo
- Rare drops

**Aula 12:** [Ranking e Clear Time](aula-12-ranking.md)
- Sistema de ranking
- Best times
- Leaderboards
- Títulos e conquistas

**Aula 13:** [Difficulty Scaling](aula-13-difficulty-scaling.md)
- Dificuldade por party size
- Modos (Normal/Hard/Hell)
- Scaling de HP/Damage
- Recompensas por dificuldade

**Aula 14:** [Multi-Floor Dungeons](aula-14-multi-floor.md)
- Dungeons com múltiplos andares
- Progressão vertical
- Portais entre andares
- Save entre floors

### Bloco 3: Projetos (Aulas 15-20)

**Aula 15:** [PROJETO: Dungeon Solo](aula-15-projeto-solo-dungeon.md)
- Dungeon completa para um jogador
- Progressão linear
- Boss final
- Sistema de recompensas

**Aula 16:** [PROJETO: Party Dungeon](aula-16-projeto-party-dungeon.md)
- Dungeon para grupo (3-12 players)
- Mecânicas cooperativas
- Roles (Tank/DPS/Support)
- Loot distribution

**Aula 17:** [PROJETO: Guild Instance](aula-17-projeto-guild-instance.md)
- Instância para guild inteira
- Guild vs Mobs
- Territory control
- Guild rewards

**Aula 18:** [PROJETO: Raid Boss](aula-18-projeto-raid-boss.md)
- Boss raid épico
- Mecânicas complexas
- Multiple phases
- Exclusive rewards

**Aula 19:** [PROJETO: Tower Challenge](aula-19-projeto-tower.md)
- Torre com 100 andares
- Dificuldade crescente
- Checkpoints a cada 10 floors
- Leaderboard global

**Aula 20:** [PROJETO FINAL: Instance Manager](aula-20-projeto-final.md)
- Sistema completo de gerenciamento
- Interface unificada
- Admin tools
- Statistics dashboard

---

## 🎯 Objetivos de Aprendizagem

Ao final deste módulo, você será capaz de:

✅ Criar instâncias básicas e avançadas  
✅ Gerenciar party e solo instances  
✅ Implementar timers e cooldowns  
✅ Criar sistemas de checkpoint  
✅ Desenvolver dungeons multi-floor  
✅ Implementar difficulty scaling  
✅ Criar sistemas de ranking  
✅ Projetar recompensas balanceadas  
✅ Gerenciar múltiplas instâncias simultaneamente  
✅ Criar projetos completos de alta qualidade  

---

## 💡 Recursos Necessários

### Conhecimento Prévio:
- Módulos 1-8 completos
- Familiaridade com NPCs e eventos
- Conhecimento de monster spawning
- Experiência com quest systems

### Comandos Principais:
- instance_create
- instance_enter
- instance_destroy
- instance_check_party
- getinstancevar / setinstancevar
- instance_npcname
- instance_mapname
- instance_id
- instance_warpall
- instance_announce

---

## 🔥 Projetos Destaque

1. **Solo Dungeon** - Dungeon completa com boss e loot
2. **Party Dungeon** - Mecânicas cooperativas
3. **Guild Instance** - Conteúdo de guild
4. **Raid Boss** - Boss épico com phases
5. **Tower Challenge** - Torre infinita progressiva
6. **Instance Manager** - Sistema de gerenciamento completo

---

## 📊 Métricas do Módulo

- **Aulas:** 20
- **Projetos Práticos:** 6
- **Linhas de Código:** ~15,000+
- **Tempo Estimado:** 35-40 horas
- **Dificuldade:** ⭐⭐⭐⭐⭐

---

## 🚀 Como Estudar

1. **Siga a ordem**: As aulas são progressivas
2. **Pratique muito**: Teste cada exemplo
3. **Customize**: Adapte para seu servidor
4. **Experimente**: Crie variações dos projetos
5. **Documente**: Anote descobertas e dicas

---

## 📚 Recursos Adicionais

- [rAthena Wiki - Instances](https://github.com/rathena/rathena/wiki/Instance)
- [Sample Scripts](../../npc/)
- [Script Commands Reference](../../script_commands.txt)
- Módulos anteriores (1-8)

---

**Comece agora:** [Aula 01 - Introdução às Instâncias →](aula-01-introducao-instancias.md)

[← Voltar ao Índice Geral](../README.md)
