# Módulo 4: Funções e Comandos do Sistema

## 📋 Visão Geral

Este módulo explora em profundidade o sistema de funções do rAthena, comandos built-in essenciais, manipulação avançada de NPCs, controle de tempo, aleatoriedade, e integração com sistemas do servidor.

**Carga horária estimada:** 40-45 horas  
**Nível:** Intermediário/Avançado  
**Pré-requisito:** Módulos 1, 2 e 3

---

## 🎯 Objetivos de Aprendizagem

Ao final deste módulo, você será capaz de:

- ✅ Criar funções locais e globais complexas
- ✅ Usar todos os comandos essenciais do rAthena
- ✅ Manipular tempo e datas dinamicamente
- ✅ Implementar sistemas de aleatoriedade
- ✅ Controlar NPCs programaticamente
- ✅ Integrar com eventos do servidor
- ✅ Criar bibliotecas reutilizáveis
- ✅ Construir sistemas modulares avançados

---

## 📚 Estrutura do Módulo

### Bloco 1: Funções Avançadas (Aulas 1-5)
**Foco:** Dominar criação e uso de funções

- **Aula 01:** Funções Locais vs Globais
- **Aula 02:** Parâmetros e Retorno
- **Aula 03:** Recursão
- **Aula 04:** Funções de Ordem Superior
- **Aula 05:** Biblioteca de Funções Úteis

### Bloco 2: Comandos de Tempo (Aulas 6-9)
**Foco:** Manipulação de tempo e datas

- **Aula 06:** gettime e Timestamps
- **Aula 07:** Eventos Temporais
- **Aula 08:** Cooldowns e Timers
- **Aula 09:** Sistema de Calendário

### Bloco 3: Aleatoriedade (Aulas 10-12)
**Foco:** Geração e controle de números aleatórios

- **Aula 10:** rand e Probabilidades
- **Aula 11:** Loot Tables
- **Aula 12:** Sistema de Sorteio

### Bloco 4: Controle de NPCs (Aulas 13-16)
**Foco:** Manipulação avançada de NPCs

- **Aula 13:** disablenpc/enablenpc
- **Aula 14:** Movimentação de NPCs
- **Aula 15:** NPCs Dinâmicos
- **Aula 16:** Clone e Despawn

### Bloco 5: Comandos do Sistema (Aulas 17-19)
**Foco:** Integração com servidor

- **Aula 17:** announce e Broadcasts
- **Aula 18:** atcommand e Integração
- **Aula 19:** Comandos de Servidor

### Bloco 6: Projeto Final (Aula 20)
**Foco:** Integração completa

- **Aula 20:** Projeto - Sistema de Eventos Automatizado

---

## 🗺️ Mapa de Conceitos

```
FUNÇÕES
├─ Locais (callsub)
│  ├─ Parâmetros
│  ├─ Retorno
│  └─ Escopo
│
├─ Globais (callfunc)
│  ├─ Bibliotecas
│  ├─ Reutilização
│  └─ Modularidade
│
└─ Avançado
   ├─ Recursão
   ├─ Ordem Superior
   └─ Closures (simulado)

TEMPO
├─ gettime()
│  ├─ Ano, Mês, Dia
│  ├─ Hora, Minuto, Segundo
│  └─ Dia da semana
│
├─ gettimetick()
│  ├─ Timestamps
│  └─ Diferenças
│
└─ Aplicações
   ├─ Eventos temporais
   ├─ Cooldowns
   └─ Calendário

ALEATORIEDADE
├─ rand()
│  ├─ Intervalos
│  └─ Seed
│
├─ Probabilidades
│  ├─ Porcentagens
│  ├─ Pesos
│  └─ Distribuição
│
└─ Aplicações
   ├─ Loot tables
   ├─ Sorteios
   └─ Spawn aleatório

CONTROLE NPC
├─ Enable/Disable
├─ Movimentação
├─ Criação dinâmica
├─ Clone/Despawn
└─ Eventos

COMANDOS SISTEMA
├─ announce
├─ atcommand
├─ donpcevent
├─ sleep/sleep2
└─ end/close
```

---

## 💡 Conceitos-Chave

### 1. Funções
Blocos reutilizáveis de código que podem receber parâmetros e retornar valores.

### 2. Timestamps
Representação numérica de data/hora para cálculos temporais.

### 3. Aleatoriedade Controlada
Geração de números pseudo-aleatórios com distribuição específica.

### 4. NPCs Dinâmicos
NPCs criados, modificados ou removidos em tempo de execução.

### 5. Eventos Assíncronos
Código executado em resposta a eventos do servidor ou temporais.

---

## 🎯 Projeto Integrador

Ao longo do módulo, você construirá componentes para o **Sistema de Eventos Automatizado**:

### Componentes:
1. **Biblioteca de Funções** (Aulas 1-5)
   - Funções de utilidade
   - Validações
   - Formatação

2. **Sistema de Horários** (Aulas 6-9)
   - Eventos por horário
   - Reset diário
   - Calendário de eventos

3. **Sistema de Loot** (Aulas 10-12)
   - Drop aleatório
   - Raridades
   - Recompensas dinâmicas

4. **NPCs Dinâmicos** (Aulas 13-16)
   - Spawn/Despawn
   - Movimentação
   - Interação dinâmica

5. **Integração Final** (Aulas 17-20)
   - Announces
   - Comandos
   - Sistema completo

---

## 📊 Comandos Principais do Módulo

### Funções
```javascript
callsub(L_Label, args...)      // Chamar subrotina local
callfunc("Nome", args...)      // Chamar função global
return valor;                   // Retornar de função
getarg(index, default)          // Obter argumento
```

### Tempo
```javascript
gettime(type)                   // Obter data/hora
gettimetick(type)               // Obter timestamp
sleep(ms)                       // Pausar execução
sleep2(ms)                      // Pausar (não bloqueia)
```

### Aleatoriedade
```javascript
rand(min, max)                  // Número aleatório
rand(max)                       // 0 até max-1
```

### Controle NPC
```javascript
disablenpc "Nome"               // Desabilitar NPC
enablenpc "Nome"                // Habilitar NPC
hideonnpc "Nome"                // Esconder NPC
hideoffnpc "Nome"               // Mostrar NPC
movenpc "Nome", x, y            // Mover NPC
```

### Sistema
```javascript
announce "msg", flags           // Anúncio
atcommand "@comando"            // Executar comando
donpcevent "NPC::Label"         // Disparar evento
```

---

## 🔧 Ferramentas e Recursos

### Debug
- Sistema de log (módulo 3)
- Testes automatizados
- Assertions

### Bibliotecas
- Funções matemáticas
- Formatação de texto
- Validações

### Padrões de Projeto
- Factory (criação de NPCs)
- Observer (eventos)
- Strategy (comportamentos)

---

## ✅ Critérios de Conclusão

Para considerar o módulo completo, você deve:

- [ ] Criar funções locais e globais
- [ ] Implementar biblioteca de utilidades
- [ ] Dominar manipulação de tempo
- [ ] Criar sistema de cooldowns
- [ ] Implementar loot table dinâmica
- [ ] Controlar NPCs programaticamente
- [ ] Usar eventos e announces
- [ ] Completar projeto final integrado

---

## 📈 Progressão de Dificuldade

```
Aulas 1-5:   ████░░░░░░  Intermediário
Aulas 6-9:   █████░░░░░  Intermediário
Aulas 10-12: ██████░░░░  Intermediário/Avançado
Aulas 13-16: ███████░░░  Avançado
Aulas 17-20: ████████░░  Avançado
```

---

## 🎓 Pré-requisitos Importantes

Antes de iniciar, certifique-se de dominar:
- Loops e condicionais (Módulo 3)
- Arrays e strings (Módulo 3)
- Escopo de variáveis (Módulo 3)
- Debugging básico (Módulo 3)

---

## 🚀 Vamos Começar!

**Próximo passo:** [Aula 01 - Funções Locais vs Globais](aula-01-funcoes-local-global.md)

---

**Boa sorte e bons estudos!** 💪🔥

