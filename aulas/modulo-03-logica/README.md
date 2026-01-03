# Módulo 03: Lógica e Controle de Fluxo

## Visão Geral

Dominar estruturas de controle, loops e lógica avançada para criar scripts eficientes e poderosos.

**Duração Total**: 22-25 horas  
**Nível**: Intermediário-Avançado  
**Pré-requisito**: Módulos 1 e 2 completos

---

## Objetivos

- Dominar todas as estruturas condicionais (if, else, switch)
- Criar loops eficientes (while, for, do-while)
- Implementar recursão e funções
- Usar labels e goto estrategicamente
- Criar callsub e callfunc avançados
- Otimizar fluxo de execução

---

## Estrutura do Módulo (20 Aulas)

### Bloco 1: Condicionais (Aulas 1-5)
1. [if/else Básico](aula-01-if-else-basico.md) - Fundamentos de condicionais
2. [if/else Aninhado](aula-02-if-else-aninhado.md) - Condicionais complexos
3. [switch/case](aula-03-switch-case.md) - Múltiplas opções organizadas
4. [Operador Ternário](aula-04-operador-ternario.md) - Condicionais compactos
5. [Lógica Booleana](aula-05-logica-booleana.md) - AND, OR, NOT

### Bloco 2: Loops (Aulas 6-10)
6. [while e do-while](aula-06-while-loops.md) - Loops básicos
7. [for Loop](aula-07-for-loop.md) - Loops com contador
8. [break e continue](aula-08-break-continue.md) - Controle de loops
9. [Loops Aninhados](aula-09-loops-aninhados.md) - Loops 2D e matrizes
10. [Otimização de Loops](aula-10-otimizacao-loops.md) - Performance

### Bloco 3: Labels e Funções (Aulas 11-15)
11. [labels e goto](aula-11-labels-goto.md) - Navegação no código
12. [callsub Avançado](aula-12-callsub.md) - Sub-rotinas
13. [callfunc](aula-13-callfunc.md) - Funções globais
14. [Escopo de Variáveis](aula-14-escopo-variaveis.md) - Gestão de memória
15. [Recursão](aula-15-recursao.md) - Funções recursivas

### Bloco 4: Estruturas Avançadas (Aulas 16-20)
16. [Arrays Avançados](aula-16-arrays-avancados.md) - Estruturas de dados
17. [Tratamento de Erros](aula-17-tratamento-erros.md) - Validações
18. [Strings Avançadas](aula-18-strings-avancadas.md) - Manipulação de texto
19. [Debugging e Testes](aula-19-debugging-testes.md) - Encontrar e corrigir bugs
20. [Projeto Final](aula-20-projeto-final.md) - Quest complexa completa

---

## Conceitos-Chave

### Condicionais
```javascript
if (condition) { }
else if (condition) { }
else { }

switch (value) {
case 1: break;
default:
}

.@result = (condition) ? true_val : false_val;
```

### Loops
```javascript
while (condition) { }
for (.@i = 0; .@i < 10; .@i++) { }
do { } while (condition);
```

### Controle de Fluxo
```javascript
break;      // Sai do loop
continue;   // Próxima iteração
goto L_Label;
end;        // Termina script
```

---

## Projeto Integrado

**"A Lenda do Cristal Perdido"** - Quest complexa incluindo:
- Sistema de progresso com 5 etapas
- Múltiplas mecânicas (combate, coleta, puzzle)
- Validações completas (level, itens, cooldowns)
- Múltiplos NPCs interconectados
- Sistema de eventos e contadores
- Recompensas progressivas

---

[→ Começar: Aula 1](aula-01-if-else-basico.md) | [← Voltar](../README.md)
