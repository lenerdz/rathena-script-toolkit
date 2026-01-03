# Curso Completo de Scripting rAthena - Versão 2.0

## Bem-vindo ao Curso Prático e Focado em Projetos!

Este é um curso **completamente reorganizado** de scripting para rAthena, focado em **aprendizado através de projetos práticos**. Ao invés de centenas de aulas teóricas, você terá cerca de **190 aulas densas** onde aprenderá construindo sistemas reais e funcionais.

---

## Sobre Esta Versão

### O que mudou?
- **-35% de aulas**: De 293 para ~190 aulas mais substanciais
- **+300% de foco prático**: Cada aula ensina comandos através de projetos reais
- **Melhor progressão**: 10 módulos bem estruturados do básico ao avançado
- **Baseado em uso real**: Conteúdo focado nos comandos mais utilizados em NPCs reais

### Metodologia
Cada aula segue o formato:
1. **Contexto & Objetivo**: Problema real a resolver
2. **Comandos Necessários**: Ferramentas que você usará
3. **Desenvolvimento Guiado**: Construção passo a passo
4. **Código Completo**: Script funcional comentado
5. **Desafios de Extensão**: Ideias para praticar mais
6. **Troubleshooting**: Erros comuns e soluções

---

## Estrutura do Curso

### Distribuição por Nível
- **40% Básico** (Módulos 1-4): 65 aulas
- **35% Intermediário** (Módulos 5-7): 62 aulas  
- **25% Avançado** (Módulos 8-10): 63 aulas

### Tempo Estimado
- **Iniciante**: 8-12 meses (estudo consistente)
- **Com experiência em programação**: 4-6 meses
- **Foco intensivo**: 2-3 meses (dedicação integral)

---

## Os 10 Módulos

### 📘 Nível Básico

#### [Módulo 1: Fundamentos & Primeiro NPC](modulo-01-fundamentos/)
**12 aulas** | **Duração**: 3-4 semanas

Aprenda os conceitos essenciais do rAthena e crie seus primeiros NPCs funcionais.

**Projetos principais:**
- NPC de diálogo simples
- NPC contador com persistência
- **Projeto Final**: Healer customizado completo

**Comandos-chave**: `mes`, `close`, `next`, `set`, `if`, `percentheal`, `sc_start`

---

#### [Módulo 2: Diálogos & Interação](modulo-02-dialogos/)
**15 aulas** | **Duração**: 4-5 semanas

Domine o sistema de diálogo do rAthena e crie interfaces amigáveis para seus jogadores.

**Projetos principais:**
- NPC informativo com texto formatado
- Sistema de menu multinível
- NPC quiz interativo
- **Projeto Final**: NPC de serviços completo (Buffer/Healer/Storage/Stylist)

**Comandos-chave**: `mes`, `next`, `close`, `select`, `menu`, `input`, `emotion`, `specialeffect`

---

#### [Módulo 3: Lógica & Controle de Fluxo](modulo-03-logica/)
**18 aulas** | **Duração**: 5-6 semanas

Aprenda estruturas de controle e programação funcional aplicadas a scripts reais.

**Projetos principais:**
- Sistema de acesso com múltiplas validações
- Gerador de monster waves
- Biblioteca de funções utilitárias
- **Projeto Final**: Sistema de quiz gamificado com ranking

**Comandos-chave**: `if`, `else`, `switch`, `for`, `while`, `callfunc`, `callsub`, `getarg`, `return`

---

#### [Módulo 4: Sistema de Itens & Inventário](modulo-04-itens/)
**20 aulas** | **Duração**: 6-7 semanas

Manipule itens, inventário, equipamentos e crie sistemas de economia complexos.

**Projetos principais:**
- Sistema de troca de itens
- NPC analisador de equipamento
- Sistema de refinamento customizado
- **Projeto Final**: Sistema de crafting completo

**Comandos-chave**: `getitem`, `delitem`, `countitem`, `checkweight`, `getinventorylist`, `getequip*`, `successrefitem`

---

### 📗 Nível Intermediário

#### [Módulo 5: Quests & Progressão](modulo-05-quests/)
**22 aulas** | **Duração**: 7-8 semanas

Crie sistemas de quests envolventes com progressão e recompensas.

**Projetos principais:**
- Quest de coleta + quest de caça
- Questline com múltiplos estágios
- Sistema de daily quests
- **Projeto Final**: Questline épica com 5+ quests interligadas

**Comandos-chave**: `setquest`, `completequest`, `erasequest`, `checkquest`, `questinfo`, `changequest`

---

#### [Módulo 6: Eventos & Automação](modulo-06-eventos/)
**20 aulas** | **Duração**: 6-7 semanas

Automatize seu servidor com eventos programados e sistemas reativos.

**Projetos principais:**
- Sistema de login rewards
- Evento automático com horário
- Sistema de notificações globais
- **Projeto Final**: Evento automático completo com bosses e ranking

**Comandos-chave**: `OnInit`, `OnPCLoginEvent`, `OnClock`, `OnTimer*`, `addtimer`, `initnpctimer`, `announce`, `doevent`

---

#### [Módulo 7: Monstros & Combat](modulo-07-monstros/)
**20 aulas** | **Duração**: 6-7 semanas

Controle spawns, programe bosses e crie mecânicas de combate únicas.

**Projetos principais:**
- Sistema de spawn por densidade de players
- Sistema de wave defense
- Boss com múltiplas fases
- **Projeto Final**: Boss raid complexo

**Comandos-chave**: `monster`, `killmonster`, `mobcount`, `agilement`, `unitwalk`, `unitattack`, `clone`, `getmobdata`

---

### 📙 Nível Avançado

#### [Módulo 8: Mapas & Navegação](modulo-08-navegacao/)
**18 aulas** | **Duração**: 5-6 semanas

Crie sistemas de transporte e configure mapas com regras especiais.

**Projetos principais:**
- Sistema de transporte simples
- Mapa customizado com regras especiais
- **Projeto Final**: Sistema de warper completo (estilo oficial)

**Comandos-chave**: `warp`, `areawarp`, `warpparty`, `warpguild`, `setmapflag`, `getmapxy`, `getmapusers`, `savepoint`

---

#### [Módulo 9: Instâncias & Dungeons](modulo-09-instancias/)
**20 aulas** | **Duração**: 6-7 semanas

Crie dungeons instanciadas privadas para parties com progressão e bosses.

**Projetos principais:**
- Instância simples single-room
- Dungeon de 3 salas
- **Projeto Final**: Dungeon instanciada completa (estilo oficial)

**Comandos-chave**: `instance_create`, `instance_enter`, `instance_announce`, `instance_warpall`, `instance_mapname`, `has_instance`

---

#### [Módulo 10: Sistemas Avançados & SQL](modulo-10-sistemas-avancados/)
**25 aulas** | **Duração**: 8-10 semanas

Domine guild system, battlegrounds, SQL scripting e integração de sistemas complexos.

**Projetos principais:**
- Sistema de WoE automático
- Battleground CTF
- Sistema de ranking persistente com SQL
- **Projeto Final**: Sistema completo de grande porte (GvG/Tournament/Economy)

**Comandos-chave**: `guild*`, `bg_*`, `query_sql`, `atcommand`, `setd/getd`, `addrid`

---

## Estatísticas Comparativas

| Aspecto | Versão 1.0 | Versão 2.0 | Melhoria |
|---------|------------|------------|----------|
| **Módulos** | 14 | 10 | -29% (mais focados) |
| **Aulas** | 293 | ~190 | -35% (mais densas) |
| **Teoria vs Prática** | 80/20 | 20/80 | +300% prática |
| **Projetos Principais** | 14 | 30+ | +114% |
| **Código por Aula** | 20-50 linhas | 50-200 linhas | +150% |

---

## Roadmap de Aprendizado

### Para Iniciantes Totais
```
Mês 1-2:  Módulo 1 (Fundamentos)
Mês 2-3:  Módulo 2 (Diálogos)
Mês 3-4:  Módulo 3 (Lógica)
Mês 4-6:  Módulo 4 (Itens)
Mês 6-8:  Módulo 5 (Quests)
Mês 8-10: Módulo 6 (Eventos)
Mês 10-12: Módulo 7 (Monstros)
```

Módulos 8-10 conforme interesse e necessidade.

### Para Desenvolvedores
```
Semana 1-2:   Módulos 1-2 (revisão rápida)
Semana 3-4:   Módulos 3-4 (lógica e itens)
Semana 5-8:   Módulos 5-7 (quests, eventos, monstros)
Semana 9-16:  Módulos 8-10 (sistemas avançados)
```

### Para Scripters Experientes
Vá direto aos módulos que precisar:
- **Atualizar conhecimento**: Módulos 5-7
- **Sistemas complexos**: Módulos 8-10
- **Referência rápida**: Projetos finais de cada módulo

---

## Pré-requisitos

### Conhecimento Necessário
- **Nenhum** para Módulos 1-2 (começamos do zero)
- **Lógica básica** útil a partir do Módulo 3
- **Programação** ajuda nos Módulos 8-10

### Ferramentas Necessárias
1. **rAthena Server** (última versão)
   - Windows: https://github.com/rathena/rathena
   - Linux: compilação do source

2. **Editor de Texto**
   - Recomendado: Visual Studio Code
   - Alternativas: Notepad++, Sublime Text

3. **Cliente de Ragnarok**
   - Para testar seus scripts in-game

4. **MySQL/MariaDB** (a partir do Módulo 10)
   - Para scripts com banco de dados

---

## Como Usar Este Curso

### 1. Estudo Linear (Recomendado para Iniciantes)
Siga os módulos em ordem, completando todos os projetos.

### 2. Estudo por Necessidade (Para Experientes)
Vá direto ao módulo que resolve seu problema atual.

### 3. Estudo por Projetos (Para Práticos)
Faça apenas os projetos finais de cada módulo.

### Template de Estudo Eficaz
Para cada aula:
1. **Leia o contexto** (5 min)
2. **Estude os comandos** (10 min)
3. **Siga o desenvolvimento guiado** (30-60 min)
4. **Digite o código completo** (não copie/cole!)
5. **Teste in-game** (15-30 min)
6. **Faça pelo menos 1 desafio de extensão** (30-60 min)
7. **Documente o que aprendeu** (10 min)

**Total por aula**: 2-4 horas

---

## Recursos Adicionais

### Documentação Oficial
- **Script Commands**: `doc/script_commands.txt` (no rAthena)
- **Wiki rAthena**: https://github.com/rathena/rathena/wiki
- **Fórum**: https://rathena.org/board/

### Comunidade
- **Discord rAthena**: Comunidade ativa
- **GitHub Issues**: Para bugs e dúvidas técnicas
- **RMS (Ragnarok Mobile Servers)**: Showcase e ideias

### NPCs de Referência
Durante o curso, analisamos NPCs reais:
- [`npc/custom/healer.txt`](../npc/custom/healer.txt) - Exemplo básico
- [`npc/custom/warper.txt`](../npc/custom/warper.txt) - Exemplo intermediário
- [`npc/sample/instancing.txt`](../npc/sample/instancing.txt) - Exemplo avançado

---

## Projeto Final do Curso

Após completar os 10 módulos, você estará apto a criar um **servidor temático completo** do zero, incluindo:

- ✅ NPCs customizados de todos os tipos
- ✅ Sistema de quests original
- ✅ Eventos automáticos programados
- ✅ Dungeons instanciadas únicas
- ✅ Bosses com mecânicas especiais
- ✅ Sistema de economia (crafting, shops)
- ✅ Guild wars e battlegrounds
- ✅ Rankings e achievements
- ✅ Integração com SQL

---

## Suporte e Contribuição

### Encontrou um Erro?
Abra uma issue descrevendo:
1. Módulo e aula
2. O que esperava vs o que aconteceu
3. Código que testou

### Quer Contribuir?
Pull requests são bem-vindos para:
- Correções de erros
- Melhorias de exemplos
- Novos projetos de desafio
- Traduções

### Feedback
Sua opinião é importante! Nos diga:
- O que funcionou bem
- O que foi confuso
- O que faltou
- Sugestões de melhoria

---

## Licença e Créditos

### Licença
Este curso é **livre e gratuito** para uso educacional e pessoal.

### Créditos
- **rAthena Team**: Pela emulação incrível
- **Gravity Corp**: Pelo Ragnarok Online
- **Comunidade RO**: Por manter o jogo vivo há 20+ anos

### Autor Original
Curso criado com base na documentação oficial do rAthena e experiência prática com centenas de scripts reais.

---

## Começe Agora!

Pronto para começar sua jornada de scripter rAthena?

**[👉 Ir para Módulo 1: Fundamentos & Primeiro NPC](modulo-01-fundamentos/)**

Ou explore outros módulos:
- [Módulo 2: Diálogos](modulo-02-dialogos/)
- [Módulo 3: Lógica](modulo-03-logica/)
- [Módulo 4: Itens](modulo-04-itens/)
- [Módulo 5: Quests](modulo-05-quests/)
- [Módulo 6: Eventos](modulo-06-eventos/)
- [Módulo 7: Monstros](modulo-07-monstros/)
- [Módulo 8: Navegação](modulo-08-navegacao/)
- [Módulo 9: Instâncias](modulo-09-instancias/)
- [Módulo 10: Sistemas Avançados](modulo-10-sistemas-avancados/)

---

**Boa sorte e bons scripts!** 🚀

*Última atualização: Dezembro 2025*
*Versão: 2.0 - Reorganização Completa*

