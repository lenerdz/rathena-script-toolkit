# Módulo 1: Fundamentos & Primeiro NPC

## Visão Geral

Bem-vindo ao primeiro módulo do curso! Aqui você aprenderá os fundamentos essenciais do rAthena e criará seus primeiros NPCs funcionais. Este módulo é projetado para iniciantes absolutos - não assumimos nenhum conhecimento prévio de programação ou scripting.

## Objetivos do Módulo

Ao completar este módulo, você será capaz de:

- ✅ Configurar um ambiente de desenvolvimento rAthena
- ✅ Entender a estrutura de scripts e arquivos
- ✅ Criar NPCs básicos com diálogo
- ✅ Usar variáveis de diferentes escopos
- ✅ Implementar lógica condicional simples
- ✅ Criar um NPC Healer funcional completo

## Estrutura do Módulo

### Bloco 1: Introdução ao rAthena (Aulas 1-4)
Fundamentos teóricos e setup do ambiente.

### Bloco 2: Sintaxe Básica e NPCs Simples (Aulas 5-8)
Primeiro contato com código, criação de NPCs básicos.

### Bloco 3: Variáveis Essenciais (Aulas 9-11)
Aprender a armazenar e manipular dados.

### Bloco 4: Projeto Final (Aula 12)
Integrar tudo em um NPC Healer profissional.

## Aulas do Módulo

| # | Título | Duração | Tipo |
|---|--------|---------|------|
| 01 | [Introdução ao rAthena e Ragnarok Online](aula-01-introducao.md) | 1h 30min | Teórica |
| 02 | [Instalação e Configuração do Ambiente](aula-02-instalacao.md) | 2h | Prática |
| 03 | [Estrutura de Arquivos e Carregamento de Scripts](aula-03-estrutura-arquivos.md) | 1h 30min | Teórica/Prática |
| 04 | [Ferramentas de Desenvolvimento e Debugging](aula-04-ferramentas.md) | 1h | Prática |
| 05 | [Anatomia de um Script - Sintaxe Top-Level](aula-05-anatomia-script.md) | 2h | Teórica/Prática |
| 06 | [Primeiro NPC - Diálogo Simples](aula-06-primeiro-npc.md) | 1h 30min | Projeto |
| 07 | [Sintaxe Runtime e Comandos Básicos](aula-07-sintaxe-runtime.md) | 2h | Teórica/Prática |
| 08 | [Sprites, Localização e Orientação](aula-08-sprites-localizacao.md) | 1h 30min | Prática |
| 09 | [Variáveis - Tipos e Escopos](aula-09-variaveis.md) | 2h | Teórica/Prática |
| 10 | [Variáveis Built-in do Sistema](aula-10-variaveis-builtin.md) | 1h 30min | Prática |
| 11 | [Persistência de Dados e Boas Práticas](aula-11-persistencia.md) | 2h | Projeto |
| 12 | [**Projeto Final: NPC Healer Customizado**](aula-12-projeto-healer.md) | 3h | Projeto |

**Total**: ~21 horas | **12 aulas**

## Comandos Aprendidos

Ao final deste módulo, você dominará:

### Comandos de Diálogo
- `mes` - Exibir mensagens
- `next` - Avançar diálogo
- `close` - Fechar janela
- `close2` - Fechar sem câmera
- `end` - Terminar script

### Comandos de Lógica
- `if` - Condicional básica
- `else` - Alternativa
- `set` - Atribuir valores (sintaxe antiga)
- `=` - Atribuir valores (sintaxe moderna)

### Comandos de Cura/Buff
- `percentheal` - Curar HP/SP
- `sc_start` - Aplicar status
- `specialeffect2` - Efeito visual

### Comandos de Tempo
- `gettimetick` - Obter timestamp
- `gettimestr` - Formatar tempo

### Comandos de Informação
- `strcharinfo` - Obter informações do personagem
- `getitemname` - Nome de item

## Projetos do Módulo

### Mini-Projetos
1. **NPC Saudador** (Aula 6): NPC que cumprimenta por nome
2. **NPC Contador** (Aula 11): Rastreia quantas vezes foi falado

### Projeto Final
**NPC Healer Profissional** (Aula 12):
- Interface com menu
- Opção de cura grátis ou paga
- Sistema de delay/cooldown
- Buffs opcionais (AGI, Bless)
- Efeitos visuais
- Validação de Zeny
- Mensagens contextuais

**Código esperado**: ~80 linhas  
**Referência**: Similar ao [`npc/custom/healer.txt`](../../npc/custom/healer.txt)

## Pré-requisitos

- **Conhecimento**: Nenhum! Começamos do absoluto zero
- **Hardware**: PC capaz de rodar RO (baixo requisito)
- **Software**: Será instalado na Aula 2
- **Tempo**: ~2-3 horas por semana durante 4 semanas

## Dicas de Estudo

### Para Este Módulo

1. **Não pule as aulas teóricas** (1-4)
   - Elas constroem a base necessária
   - Tempo investido aqui economiza horas depois

2. **Digite o código, não copie**
   - Muscle memory ajuda na retenção
   - Você aprenderá com os erros de digitação

3. **Teste in-game sempre**
   - Ver o NPC funcionando motiva
   - Erros ficam mais óbvios

4. **Faça anotações**
   - Crie seu próprio "cheat sheet"
   - Registre erros que cometeu

5. **Não tenha pressa**
   - Este módulo é a fundação de tudo
   - Solidez aqui = velocidade depois

### Sinais de que Está Pronto para o Módulo 2

✅ Consegue criar um NPC de diálogo do zero  
✅ Entende a diferença entre variáveis `.@`, `@`, `#`  
✅ Sabe usar `if/else` básico  
✅ Completou o projeto Healer com sucesso  
✅ Debugou pelo menos 3 erros sozinho  

## Recursos Adicionais

### Documentação
- `doc/script_commands.txt` - Referência oficial
- GitHub Wiki rAthena - Tutoriais oficiais

### Comunidade
- Discord rAthena - Tire dúvidas em tempo real
- Fórum rAthena - Busque tópicos antigos

### Ferramentas Úteis
- **VS Code** - Editor recomendado
- **Git** - Versionamento (aula 3)
- **FileZilla** - Se usar servidor remoto

## Troubleshooting Comum

### "Meu NPC não aparece no jogo"
- Verifique se o arquivo está sendo carregado em `scripts_main.conf`
- Use `@reloadscript` no jogo
- Confira coordenadas do mapa

### "Parse error na linha X"
- Verifique TABs vs espaços (use TABs em definições top-level)
- Veja se fechou todas as chaves `{}`
- Confira ponto-e-vírgula `;` no fim das linhas

### "Script command not found"
- Nome do comando pode estar errado (confira `script_commands.txt`)
- Versão do rAthena pode não suportar (verifique compatibility)

### "Server crashes ao carregar"
- Erro de sintaxe grave no script
- Verifique console do map-server para detalhes
- Comente o script problemático e teste por partes

## Próximos Passos

Após completar este módulo:

1. **Revise o Projeto Healer**
   - É a base para muitos NPCs futuros
   - Experimente adicionar funcionalidades

2. **Vá para o Módulo 2**
   - Você está pronto se completou tudo aqui
   - O Módulo 2 aprofunda em diálogos e menus

3. **Crie NPCs Simples para Prática**
   - NPC que dá informações sobre o servidor
   - NPC que conta piadas
   - NPC que explica regras do servidor

## Comece Agora!

Pronto para começar sua jornada?

**[👉 Ir para Aula 1: Introdução ao rAthena](aula-01-introducao.md)**

Ou pule para uma aula específica:
- [Aula 2: Instalação](aula-02-instalacao.md)
- [Aula 6: Primeiro NPC](aula-06-primeiro-npc.md)
- [Aula 12: Projeto Healer](aula-12-projeto-healer.md)

---

**Boa sorte e divirta-se aprendendo!** 🚀

[← Voltar ao Índice Principal](../README.md) | [Próximo Módulo: Diálogos →](../modulo-02-dialogos/)

