/**
 * rAthena Script Commands Definition
 * Defines all built-in commands and their signatures
 */

// Command parameter types
const ParamType = {
    NUMBER: 'number',
    STRING: 'string',
    VARIABLE: 'variable',
    LABEL: 'label',
    EXPRESSION: 'expression',
    ANY: 'any',
    OPTIONAL: 'optional'
};

/**
 * Command definitions with their signatures
 * Format: { params: [...], returns: type, description: string }
 */
const COMMANDS = {
    // ========== Dialog Commands ==========
    mes: {
        params: [
            { name: 'text', type: ParamType.STRING, variadic: true }
        ],
        returns: null,
        category: 'Diálogo',
        syntax: 'mes "<mensagem>";',
        description: 'Exibe uma mensagem na janela de diálogo do NPC. Suporta códigos de cor ^RRGGBB.',
        example: 'mes "^FF0000Olá^000000, jogador!";'
    },
    next: {
        params: [],
        returns: null,
        category: 'Diálogo',
        syntax: 'next;',
        description: 'Exibe o botão Próximo e aguarda o clique do jogador antes de continuar.',
        example: 'mes "Clique para continuar...";\nnext;'
    },
    close: {
        params: [],
        returns: null,
        category: 'Diálogo',
        syntax: 'close;',
        description: 'Fecha o diálogo e encerra a execução do script completamente.',
        example: 'mes "Até logo!";\nclose;'
    },
    close2: {
        params: [],
        returns: null,
        category: 'Diálogo',
        syntax: 'close2;',
        description: 'Fecha o diálogo mas continua a execução do script.',
        example: 'close2;\nset .@var, 1;'
    },
    close3: {
        params: [],
        returns: null,
        category: 'Diálogo',
        syntax: 'close3;',
        description: 'Fecha o diálogo e limpa qualquer cutin exibido.',
        example: 'cutin "npc_image", 2;\nclose3;'
    },
    clear: {
        params: [],
        returns: null,
        category: 'Diálogo',
        syntax: 'clear;',
        description: 'Limpa o texto do diálogo sem interação do jogador.',
        example: 'mes "Texto temporário";\nclear;'
    },
    
    // ========== Menu Commands ==========
    menu: {
        params: [
            { name: 'option', type: ParamType.STRING },
            { name: 'label', type: ParamType.LABEL, variadic: true }
        ],
        returns: null,
        category: 'Menu',
        syntax: 'menu "Opção1",Label1,"Opção2",Label2,...;',
        description: 'Exibe um menu com opções que pulam para labels específicos quando selecionadas.',
        example: 'menu "Sim",L_Sim,"Não",L_Nao;'
    },
    select: {
        params: [
            { name: 'options', type: ParamType.STRING, variadic: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Menu',
        syntax: 'select("Opção1:Opção2:Opção3")',
        description: 'Exibe um menu de seleção e retorna o número da opção escolhida (1-indexado).',
        example: 'switch(select("Opção A:Opção B:Cancelar")) {\n  case 1: ...\n}'
    },
    prompt: {
        params: [
            { name: 'options', type: ParamType.STRING, variadic: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Menu',
        syntax: 'prompt("Opção1:Opção2:Opção3")',
        description: 'Como select, mas retorna 255 se o jogador cancelar.',
        example: 'if (prompt("Sim:Não") == 255) end;'
    },
    
    // ========== Input Commands ==========
    input: {
        params: [
            { name: 'variable', type: ParamType.VARIABLE },
            { name: 'min', type: ParamType.NUMBER, optional: true },
            { name: 'max', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Input',
        syntax: 'input <variável>{,<min>,<max>};',
        description: 'Solicita entrada do jogador e armazena na variável. Retorna 0 para sucesso, 1 se cancelado.',
        example: 'input .@quantidade, 1, 100;'
    },
    
    // ========== Variable Commands ==========
    set: {
        params: [
            { name: 'variable', type: ParamType.VARIABLE },
            { name: 'value', type: ParamType.EXPRESSION }
        ],
        returns: ParamType.ANY,
        category: 'Variáveis',
        syntax: 'set <variável>, <valor>;',
        description: 'Define o valor de uma variável. Retorna o valor definido.',
        example: 'set .@nome$, "Jogador";'
    },
    setarray: {
        params: [
            { name: 'array', type: ParamType.VARIABLE },
            { name: 'values', type: ParamType.ANY, variadic: true }
        ],
        returns: null,
        category: 'Variáveis',
        syntax: 'setarray <array>[<index>], <valor1>, <valor2>, ...;',
        description: 'Define múltiplos elementos do array a partir do índice especificado.',
        example: 'setarray .@itens[0], 501, 502, 503;'
    },
    getarraysize: {
        params: [
            { name: 'array', type: ParamType.VARIABLE }
        ],
        returns: ParamType.NUMBER,
        category: 'Variáveis',
        syntax: 'getarraysize(<array>)',
        description: 'Retorna o tamanho do array (índice do último elemento + 1).',
        example: 'set .@size, getarraysize(.@itens);'
    },
    copyarray: {
        params: [
            { name: 'destination', type: ParamType.VARIABLE },
            { name: 'source', type: ParamType.VARIABLE },
            { name: 'count', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Variáveis',
        syntax: 'copyarray <destino>, <origem>, <quantidade>;',
        description: 'Copia elementos de um array para outro.',
        example: 'copyarray .@copia[0], .@original[0], 5;'
    },
    deletearray: {
        params: [
            { name: 'array', type: ParamType.VARIABLE },
            { name: 'count', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Variáveis',
        syntax: 'deletearray <array>[<index>]{, <quantidade>};',
        description: 'Remove elementos do array a partir do índice, deslocando os seguintes.',
        example: 'deletearray .@itens[2], 1;'
    },
    cleararray: {
        params: [
            { name: 'array', type: ParamType.VARIABLE },
            { name: 'value', type: ParamType.ANY },
            { name: 'count', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Variáveis',
        syntax: 'cleararray <array>[<index>], <valor>, <quantidade>;',
        description: 'Define todos os elementos do array para um valor específico.',
        example: 'cleararray .@valores[0], 0, 10;'
    },
    getd: {
        params: [
            { name: 'varname', type: ParamType.STRING }
        ],
        returns: ParamType.ANY,
        category: 'Variáveis',
        syntax: 'getd("<nome_variavel>")',
        description: 'Obtém o valor de uma variável pelo nome dinâmico.',
        example: 'set .@val, getd(".var" + .@i);'
    },
    setd: {
        params: [
            { name: 'varname', type: ParamType.STRING },
            { name: 'value', type: ParamType.ANY }
        ],
        returns: null,
        category: 'Variáveis',
        syntax: 'setd "<nome_variavel>", <valor>;',
        description: 'Define o valor de uma variável usando nome dinâmico (string).',
        example: 'setd ".var" + .@i, 100;'
    },
    getvariableofnpc: {
        params: [
            { name: 'variable', type: ParamType.VARIABLE },
            { name: 'npcname', type: ParamType.STRING }
        ],
        returns: ParamType.ANY,
        category: 'Variáveis',
        syntax: 'getvariableofnpc(<variável>, "<nome_npc>")',
        description: 'Obtém o valor de uma variável de outro NPC pelo nome.',
        example: 'set .@val, getvariableofnpc(.contador, "NPC_Loja");'
    },
    getvar: {
        params: [
            { name: 'variable', type: ParamType.VARIABLE },
            { name: 'charid', type: ParamType.NUMBER }
        ],
        returns: ParamType.ANY,
        category: 'Variáveis',
        syntax: 'getvar <variável>, <char_id>;',
        description: 'Obtém o valor de uma variável de personagem de outro jogador.',
        example: 'set .@points, getvar(#CASHPOINTS, .@charid);'
    },
    inarray: {
        params: [
            { name: 'array', type: ParamType.VARIABLE },
            { name: 'value', type: ParamType.ANY }
        ],
        returns: ParamType.NUMBER,
        category: 'Variáveis',
        syntax: 'inarray(<array>, <valor>)',
        description: 'Busca um valor em um array e retorna o índice. Retorna -1 se não encontrado.',
        example: 'if (inarray(.@itens, 501) >= 0) mes "Item encontrado!";'
    },
    countinarray: {
        params: [
            { name: 'array1', type: ParamType.VARIABLE },
            { name: 'array2', type: ParamType.VARIABLE }
        ],
        returns: ParamType.NUMBER,
        category: 'Variáveis',
        syntax: 'countinarray(<array1>, <array2>)',
        description: 'Conta quantos elementos do array2 existem no array1.',
        example: 'set .@count, countinarray(.@itens, .@busca);'
    },
    
    // ========== Flow Control ==========
    callfunc: {
        params: [
            { name: 'function', type: ParamType.STRING },
            { name: 'args', type: ParamType.ANY, variadic: true, optional: true }
        ],
        returns: ParamType.ANY,
        category: 'Fluxo',
        syntax: 'callfunc "<função>"{, <arg1>, <arg2>, ...};',
        description: 'Chama uma função global definida como "function script".',
        example: 'callfunc "F_ItemName", 501;'
    },
    callsub: {
        params: [
            { name: 'label', type: ParamType.LABEL },
            { name: 'args', type: ParamType.ANY, variadic: true, optional: true }
        ],
        returns: ParamType.ANY,
        category: 'Fluxo',
        syntax: 'callsub <Label>{, <arg1>, <arg2>, ...};',
        description: 'Chama uma subrotina local (label dentro do mesmo NPC).',
        example: 'callsub L_ProcessItem, 501, 10;'
    },
    getarg: {
        params: [
            { name: 'index', type: ParamType.NUMBER },
            { name: 'default', type: ParamType.ANY, optional: true }
        ],
        returns: ParamType.ANY,
        category: 'Fluxo',
        syntax: 'getarg(<índice>{, <padrão>})',
        description: 'Obtém um argumento passado para callfunc/callsub.',
        example: 'set .@item, getarg(0, 501);'
    },
    getargcount: {
        params: [],
        returns: ParamType.NUMBER,
        category: 'Fluxo',
        syntax: 'getargcount()',
        description: 'Retorna o número de argumentos passados.',
        example: 'if (getargcount() < 2) end;'
    },
    "return": {
        params: [
            { name: 'value', type: ParamType.ANY, optional: true }
        ],
        returns: null,
        category: 'Fluxo',
        syntax: 'return{<valor>};',
        description: 'Retorna de uma função ou subrotina, opcionalmente com um valor.',
        example: 'return .@resultado;'
    },
    end: {
        params: [],
        returns: null,
        category: 'Fluxo',
        syntax: 'end;',
        description: 'Encerra a execução do script imediatamente.',
        example: 'if (.@cancel) end;'
    },
    
    // ========== Item Commands ==========
    getitem: {
        params: [
            { name: 'itemid', type: ParamType.NUMBER },
            { name: 'amount', type: ParamType.NUMBER },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Itens',
        syntax: 'getitem <item_id>, <quantidade>{, <char_id>};',
        description: 'Dá itens ao jogador. Pode usar ID ou constante do item.',
        example: 'getitem 501, 10;  // 10 Red Potions'
    },
    getitem2: {
        params: [
            { name: 'itemid', type: ParamType.NUMBER },
            { name: 'amount', type: ParamType.NUMBER },
            { name: 'identify', type: ParamType.NUMBER },
            { name: 'refine', type: ParamType.NUMBER },
            { name: 'attribute', type: ParamType.NUMBER },
            { name: 'card1', type: ParamType.NUMBER },
            { name: 'card2', type: ParamType.NUMBER },
            { name: 'card3', type: ParamType.NUMBER },
            { name: 'card4', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Itens',
        syntax: 'getitem2 <id>, <qtd>, <ident>, <refine>, <attr>, <c1>, <c2>, <c3>, <c4>;',
        description: 'Dá itens customizados com refinamento, cartas e atributos.',
        example: 'getitem2 1201, 1, 1, 7, 0, 4001, 0, 0, 0;'
    },
    delitem: {
        params: [
            { name: 'itemid', type: ParamType.NUMBER },
            { name: 'amount', type: ParamType.NUMBER },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        category: 'Itens',
        syntax: 'delitem <item_id>, <quantidade>{, <char_id>};',
        description: 'Remove itens do inventário do jogador.',
        example: 'delitem 501, 5;  // Remove 5 Red Potions',
        returns: null
    },
    delitem2: {
        params: [
            { name: 'itemid', type: ParamType.NUMBER },
            { name: 'amount', type: ParamType.NUMBER },
            { name: 'identify', type: ParamType.NUMBER },
            { name: 'refine', type: ParamType.NUMBER },
            { name: 'attribute', type: ParamType.NUMBER },
            { name: 'card1', type: ParamType.NUMBER },
            { name: 'card2', type: ParamType.NUMBER },
            { name: 'card3', type: ParamType.NUMBER },
            { name: 'card4', type: ParamType.NUMBER }
        ],
        returns: null,
        description: 'Remove item(ns) específico(s) do inventário do jogador.'
    },
    countitem: {
        params: [
            { name: 'itemid', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Itens',
        syntax: 'countitem(<item_id>)',
        description: 'Retorna a quantidade de um item no inventário do jogador.',
        example: 'if (countitem(501) < 10) mes "Você precisa de mais Red Potions!";'
    },
    countitem2: {
        params: [
            { name: 'itemid', type: ParamType.NUMBER },
            { name: 'identify', type: ParamType.NUMBER },
            { name: 'refine', type: ParamType.NUMBER },
            { name: 'attribute', type: ParamType.NUMBER },
            { name: 'card1', type: ParamType.NUMBER },
            { name: 'card2', type: ParamType.NUMBER },
            { name: 'card3', type: ParamType.NUMBER },
            { name: 'card4', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Itens',
        syntax: 'countitem2(<id>, <ident>, <refine>, <attr>, <c1>, <c2>, <c3>, <c4>)',
        description: 'Conta itens específicos com propriedades exatas (refine, cartas, etc).',
        example: 'set .@qty, countitem2(1201, 1, 7, 0, 4001, 0, 0, 0);'
    },
    getitemname: {
        params: [
            { name: 'itemid', type: ParamType.NUMBER }
        ],
        returns: ParamType.STRING,
        category: 'Itens',
        syntax: 'getitemname(<item_id>)',
        description: 'Retorna o nome de um item pelo ID.',
        example: 'mes "Você quer comprar " + getitemname(501) + "?";'
    },
    getiteminfo: {
        params: [
            { name: 'itemid', type: ParamType.NUMBER },
            { name: 'type', type: ParamType.NUMBER }
        ],
        returns: ParamType.ANY,
        category: 'Itens',
        syntax: 'getiteminfo(<item_id>, <tipo>)',
        description: 'Retorna informação específica de um item. Tipos: 0=preço compra, 1=preço venda, 2=tipo, 3=equip, 4=peso, etc.',
        example: 'set .@preco, getiteminfo(501, 0);'
    },
    getitemslots: {
        params: [
            { name: 'itemid', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Itens',
        syntax: 'getitemslots(<item_id>)',
        description: 'Retorna o número de slots de um item.',
        example: 'mes "Este item tem " + getitemslots(1201) + " slots.";'
    },
    getnameditem: {
        params: [
            { name: 'itemid', type: ParamType.ANY },
            { name: 'charname', type: ParamType.ANY }
        ],
        returns: ParamType.NUMBER,
        category: 'Itens',
        syntax: 'getnameditem(<item_id>, "<nome_char>");',
        description: 'Cria um item com o nome de um personagem inscrito. Retorna 1 se sucesso, 0 se falha.',
        example: 'getnameditem(512, strcharinfo(0));'
    },
    rentitem: {
        params: [
            { name: 'itemid', type: ParamType.ANY },
            { name: 'time', type: ParamType.NUMBER },
            { name: 'accountid', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Itens',
        syntax: 'rentitem <item_id>, <segundos>;',
        description: 'Dá um item temporário que expira após o tempo especificado.',
        example: 'rentitem 2301, 3600; // Espada por 1 hora'
    },
    makeitem: {
        params: [
            { name: 'itemid', type: ParamType.ANY },
            { name: 'amount', type: ParamType.NUMBER },
            { name: 'mapname', type: ParamType.STRING },
            { name: 'x', type: ParamType.NUMBER },
            { name: 'y', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Itens',
        syntax: 'makeitem <item_id>, <qtd>, "<mapa>", <x>, <y>;',
        description: 'Cria itens no chão de um mapa nas coordenadas especificadas.',
        example: 'makeitem 512, 10, "prontera", 150, 150;'
    },
    
    // ========== Player Information ==========
    strcharinfo: {
        params: [
            { name: 'type', type: ParamType.NUMBER },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.STRING,
        category: 'Informação',
        syntax: 'strcharinfo(<tipo>{, <char_id>})',
        description: 'Retorna informações em texto do personagem. Tipos: 0=Nome, 1=Party, 2=Guild, 3=Mapa.',
        example: 'mes "Olá, " + strcharinfo(0) + "!";'
    },
    getcharid: {
        params: [
            { name: 'type', type: ParamType.NUMBER },
            { name: 'name', type: ParamType.STRING, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Informação',
        syntax: 'getcharid(<tipo>{, "<nome>"})',
        description: 'Retorna IDs do personagem. Tipos: 0=CharID, 1=PartyID, 2=GuildID, 3=AccountID, 4=BGID, 5=ClanID.',
        example: 'set .@pid, getcharid(1);  // ID da party'
    },
    getskilllv: {
        params: [
            { name: 'skillid', type: ParamType.ANY }
        ],
        returns: ParamType.NUMBER,
        category: 'Informação',
        syntax: 'getskilllv(<skill_id>)',
        description: 'Retorna o nível de uma skill do jogador.',
        example: 'if (getskilllv("AL_HEAL") >= 5) mes "Você pode curar bem!";'
    },
    readparam: {
        params: [
            { name: 'param', type: ParamType.ANY },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.ANY,
        category: 'Informação',
        syntax: 'readparam(<parametro>{, <char_id>})',
        description: 'Lê parâmetros do personagem (BaseLevel, JobLevel, StatusPoint, bStr, bAgi, bVit, etc).',
        example: 'mes "Seu STR é: " + readparam(bStr);'
    },
    getlook: {
        params: [
            { name: 'type', type: ParamType.NUMBER },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Informação',
        syntax: 'getlook(<tipo>{, <char_id>})',
        description: 'Retorna informações visuais do personagem. Tipos: LOOK_HAIR, LOOK_HAIR_COLOR, LOOK_CLOTHES_COLOR, etc.',
        example: 'set .@cabelo, getlook(LOOK_HAIR);'
    },
    getsavepoint: {
        params: [
            { name: 'type', type: ParamType.NUMBER },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.ANY,
        category: 'Informação',
        syntax: 'getsavepoint(<tipo>{, <char_id>})',
        description: 'Retorna informações do ponto de save. Tipos: 0=Mapa, 1=X, 2=Y.',
        example: 'mes "Seu save é em " + getsavepoint(0);'
    },
    getgmlevel: {
        params: [
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Informação',
        syntax: 'getgmlevel({<char_id>})',
        description: 'Retorna o nível GM do jogador (grupo de permissões).',
        example: 'if (getgmlevel() >= 60) mes "Olá, GM!";'
    },
    getgroupid: {
        params: [
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Informação',
        syntax: 'getgroupid({<char_id>})',
        description: 'Retorna o ID do grupo de permissões do jogador.',
        example: 'if (getgroupid() == 99) mes "Você é admin!";'
    },
    
    // ========== Warp Commands ==========
    warp: {
        params: [
            { name: 'mapname', type: ParamType.STRING },
            { name: 'x', type: ParamType.NUMBER },
            { name: 'y', type: ParamType.NUMBER },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Teleporte',
        syntax: 'warp "<mapa>", <x>, <y>{, <char_id>};',
        description: 'Teleporta o jogador para um mapa e coordenadas. Use "Random" para posição aleatória, "Save" ou "SavePoint" para save point.',
        example: 'warp "prontera", 150, 150;'
    },
    areawarp: {
        params: [
            { name: 'from_map', type: ParamType.STRING },
            { name: 'x1', type: ParamType.NUMBER },
            { name: 'y1', type: ParamType.NUMBER },
            { name: 'x2', type: ParamType.NUMBER },
            { name: 'y2', type: ParamType.NUMBER },
            { name: 'to_map', type: ParamType.STRING },
            { name: 'x', type: ParamType.NUMBER },
            { name: 'y', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Teleporte',
        syntax: 'areawarp "<de_mapa>", <x1>, <y1>, <x2>, <y2>, "<para_mapa>", <x>, <y>;',
        description: 'Teleporta todos os jogadores em uma área para o destino especificado.',
        example: 'areawarp "prt_fild08", 100, 100, 200, 200, "prontera", 150, 150;'
    },
    
    // ========== Announce Commands ==========
    announce: {
        params: [
            { name: 'message', type: ParamType.STRING },
            { name: 'flag', type: ParamType.NUMBER },
            { name: 'fontColor', type: ParamType.STRING, optional: true }
        ],
        returns: null,
        category: 'Anúncios',
        syntax: 'announce "<mensagem>", <flag>{, "<cor>"};',
        description: 'Faz um anúncio no servidor. Flags: bc_all, bc_map, bc_area, bc_self. Cores podem ser combinadas.',
        example: 'announce "Evento começando!", bc_all|bc_blue;'
    },
    mapannounce: {
        params: [
            { name: 'mapname', type: ParamType.STRING },
            { name: 'message', type: ParamType.STRING },
            { name: 'flag', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Anúncios',
        syntax: 'mapannounce "<mapa>", "<mensagem>", <flag>;',
        description: 'Faz um anúncio apenas para jogadores em um mapa específico.',
        example: 'mapannounce "prontera", "Reunião na praça!", bc_map;'
    },
    areaannounce: {
        params: [
            { name: 'mapname', type: ParamType.STRING },
            { name: 'x1', type: ParamType.NUMBER },
            { name: 'y1', type: ParamType.NUMBER },
            { name: 'x2', type: ParamType.NUMBER },
            { name: 'y2', type: ParamType.NUMBER },
            { name: 'message', type: ParamType.STRING },
            { name: 'flag', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Anúncios',
        syntax: 'areaannounce "<mapa>", <x1>, <y1>, <x2>, <y2>, "<msg>", <flag>;',
        description: 'Faz um anúncio para jogadores em uma área específica do mapa.',
        example: 'areaannounce "prontera", 100, 100, 200, 200, "Olá!", bc_area;'
    },
    
    // ========== NPC Commands ==========
    npctalk: {
        params: [
            { name: 'message', type: ParamType.STRING },
            { name: 'npcname', type: ParamType.STRING, optional: true },
            { name: 'flag', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'NPC',
        syntax: 'npctalk "<mensagem>"{, "<npc_name>"{, <flag>}};',
        description: 'Faz o NPC falar no chat público (balão de fala). Flag 1 para chat sem nome.',
        example: 'npctalk "Bem-vindo ao meu estabelecimento!";'
    },
    emotion: {
        params: [
            { name: 'emotionid', type: ParamType.NUMBER },
            { name: 'target', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'NPC',
        syntax: 'emotion <emotion_id>{, <target>};',
        description: 'Mostra um emote acima do NPC ou jogador. Use constantes como e_kis, e_ic, etc.',
        example: 'emotion e_kis;  // Emote de beijo'
    },
    cutin: {
        params: [
            { name: 'filename', type: ParamType.STRING },
            { name: 'position', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'NPC',
        syntax: 'cutin "<arquivo>", <posição>;',
        description: 'Exibe uma imagem cutin na tela. Posições: 0=inferior esq, 1=centro, 2=inferior dir, 3=meio-dir, 4=meio-esq. Use "" para limpar.',
        example: 'cutin "kafra_01", 2;  // Imagem da Kafra'
    },
    setnpcdisplay: {
        params: [
            { name: 'npcname', type: ParamType.STRING },
            { name: 'displayname', type: ParamType.STRING, optional: true },
            { name: 'class', type: ParamType.NUMBER, optional: true },
            { name: 'size', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'NPC',
        syntax: 'setnpcdisplay "<npc>"{, "<nome>", <sprite>, <tamanho>};',
        description: 'Altera o visual de um NPC (nome exibido, sprite, tamanho).',
        example: 'setnpcdisplay "meu_npc", "Novo Nome", 1002;'
    },
    movenpc: {
        params: [
            { name: 'npcname', type: ParamType.STRING },
            { name: 'x', type: ParamType.NUMBER },
            { name: 'y', type: ParamType.NUMBER },
            { name: 'direction', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'NPC',
        syntax: 'movenpc "<npc>", <x>, <y>{, <direção>};',
        description: 'Move um NPC para novas coordenadas no mesmo mapa.',
        example: 'movenpc "meu_npc", 150, 150, 4;'
    },
    
    // ========== Timer Commands ==========
    initnpctimer: {
        params: [
            { name: 'npcname', type: ParamType.STRING, optional: true },
            { name: 'flag', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Timer',
        syntax: 'initnpctimer{("<npc>"{, <flag>})};',
        description: 'Inicializa o timer do NPC em 0. Flag 1 para attach do player.',
        example: 'initnpctimer;'
    },
    startnpctimer: {
        params: [
            { name: 'npcname', type: ParamType.STRING, optional: true },
            { name: 'flag', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Timer',
        syntax: 'startnpctimer{("<npc>"{, <flag>})};',
        description: 'Inicia a contagem do timer do NPC. Use com OnTimer<ms>: labels.',
        example: 'startnpctimer;  // Inicia contagem'
    },
    stopnpctimer: {
        params: [
            { name: 'npcname', type: ParamType.STRING, optional: true },
            { name: 'flag', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Timer',
        syntax: 'stopnpctimer{("<npc>"{, <flag>})};',
        description: 'Para o timer do NPC. O valor atual é preservado.',
        example: 'stopnpctimer;'
    },
    setnpctimer: {
        params: [
            { name: 'tick', type: ParamType.NUMBER },
            { name: 'npcname', type: ParamType.STRING, optional: true }
        ],
        returns: null,
        category: 'Timer',
        syntax: 'setnpctimer <ms>{, "<npc>"};',
        description: 'Define o valor do timer do NPC em milissegundos.',
        example: 'setnpctimer 5000;  // Define para 5 segundos'
    },
    getnpctimer: {
        params: [
            { name: 'type', type: ParamType.NUMBER },
            { name: 'npcname', type: ParamType.STRING, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Timer',
        syntax: 'getnpctimer(<tipo>{, "<npc>"})',
        description: 'Obtém informação do timer. Tipos: 0=valor atual, 1=se está rodando, 2=quantidade de OnTimer.',
        example: 'set .@tempo, getnpctimer(0);'
    },
    addtimer: {
        params: [
            { name: 'tick', type: ParamType.NUMBER },
            { name: 'event', type: ParamType.STRING }
        ],
        returns: null,
        category: 'Timer',
        syntax: 'addtimer <ms>, "<NPC::OnEvento>";',
        description: 'Adiciona um timer ao jogador que dispara um evento após o tempo.',
        example: 'addtimer 10000, strnpcinfo(3)+"::OnTimeout";'
    },
    deltimer: {
        params: [
            { name: 'event', type: ParamType.STRING }
        ],
        returns: null,
        category: 'Timer',
        syntax: 'deltimer "<NPC::OnEvento>";',
        description: 'Remove todos os timers do jogador para o evento especificado.',
        example: 'deltimer strnpcinfo(3)+"::OnTimeout";'
    },
    addtimercount: {
        params: [
            { name: 'tick', type: ParamType.NUMBER },
            { name: 'event', type: ParamType.STRING }
        ],
        returns: null,
        category: 'Timer',
        syntax: 'addtimercount <ms>, "<evento>";',
        description: 'Adiciona tempo a um timer existente do jogador.',
        example: 'addtimercount 5000, strnpcinfo(3)+"::OnTimeout";'
    },
    
    // ========== Misc Commands ==========
    rand: {
        params: [
            { name: 'min_or_max', type: ParamType.NUMBER },
            { name: 'max', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Matemática',
        syntax: 'rand(<max>) ou rand(<min>, <max>)',
        description: 'Retorna um número aleatório. Com 1 arg: 0 a max-1. Com 2 args: min a max.',
        example: 'set .@dado, rand(1, 6);  // 1 a 6'
    },
    gettimetick: {
        params: [
            { name: 'type', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Tempo',
        syntax: 'gettimetick(<tipo>)',
        description: 'Retorna tick de tempo. Tipos: 0=ms do dia, 1=segundos desde epoch, 2=ms desde epoch.',
        example: 'set .@agora, gettimetick(2);'
    },
    gettime: {
        params: [
            { name: 'type', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Tempo',
        syntax: 'gettime(<tipo>)',
        description: 'Retorna info de tempo atual. Tipos: 1=segundos, 2=minutos, 3=horas, 4=dia semana, 5=dia mês, 6=mês, 7=ano.',
        example: 'if (gettime(3) >= 18) mes "Boa noite!";'
    },
    gettimestr: {
        params: [
            { name: 'format', type: ParamType.STRING },
            { name: 'maxlen', type: ParamType.NUMBER },
            { name: 'time', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.STRING,
        category: 'Tempo',
        syntax: 'gettimestr("<formato>", <maxlen>{, <tick>})',
        description: 'Retorna string formatada de tempo (formato strftime).',
        example: 'mes "Data: " + gettimestr("%d/%m/%Y", 12);'
    },
    
    // ========== Job Commands ==========
    jobchange: {
        params: [
            { name: 'jobid', type: ParamType.NUMBER },
            { name: 'upper', type: ParamType.NUMBER, optional: true },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Classe',
        syntax: 'jobchange <job_id>{, <upper>{, <char_id>}};',
        description: 'Muda a classe do jogador. Upper: 0=normal, 1=high, 2=baby.',
        example: 'jobchange Job_Swordman;'
    },
    jobname: {
        params: [
            { name: 'jobid', type: ParamType.NUMBER }
        ],
        returns: ParamType.STRING,
        category: 'Classe',
        syntax: 'jobname(<job_id>)',
        description: 'Retorna o nome da classe pelo ID.',
        example: 'mes "Você é um " + jobname(Class) + ".";'
    },
    eaclass: {
        params: [
            { name: 'jobid', type: ParamType.NUMBER, optional: true },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Classe',
        syntax: 'eaclass({<job_id>{, <char_id>}})',
        description: 'Retorna a classe EA expandida (útil para verificações de classe base).',
        example: 'if (eaclass() & EAJL_2) mes "Você é classe 2!";'
    },
    roclass: {
        params: [
            { name: 'classnum', type: ParamType.NUMBER },
            { name: 'gender', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Classe',
        syntax: 'roclass(<eajob>{, <gender>})',
        description: 'Converte classe EA para ID de job normal.',
        example: 'set .@job, roclass(EAJL_SWORDMAN);'
    },
    changebase: {
        params: [
            { name: 'basejob', type: ParamType.NUMBER },
            { name: 'accountid', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Classe',
        syntax: 'changebase <job_id>{, <account_id>};',
        description: 'Muda a aparência do sprite da classe sem mudar a classe real.',
        example: 'changebase Job_Novice;'
    },
    
    // ========== Status Commands ==========
    heal: {
        params: [
            { name: 'hp', type: ParamType.NUMBER },
            { name: 'sp', type: ParamType.NUMBER },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Status',
        syntax: 'heal <hp>, <sp>{, <char_id>};',
        description: 'Cura HP e/ou SP do jogador. Valores negativos causam dano.',
        example: 'heal 1000, 100;'
    },
    percentheal: {
        params: [
            { name: 'hp_percent', type: ParamType.NUMBER },
            { name: 'sp_percent', type: ParamType.NUMBER },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Status',
        syntax: 'percentheal <hp%>, <sp%>{, <char_id>};',
        description: 'Cura HP e SP por porcentagem. Valores negativos causam dano.',
        example: 'percentheal 100, 100;  // Full heal'
    },
    itemheal: {
        params: [
            { name: 'hp', type: ParamType.NUMBER },
            { name: 'sp', type: ParamType.NUMBER },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Status',
        syntax: 'itemheal <hp>, <sp>{, <char_id>};',
        description: 'Cura como item (aplica bônus de VIT e skills de alquimista).',
        example: 'itemheal rand(100, 200), 50;'
    },
    recovery: {
        params: [
            { name: 'type', type: ParamType.NUMBER },
            { name: 'option', type: ParamType.NUMBER, optional: true },
            { name: 'revive', type: ParamType.NUMBER, optional: true },
            { name: 'mapname', type: ParamType.STRING, optional: true }
        ],
        returns: null,
        category: 'Status',
        syntax: 'recovery <tipo>{, <opção>{, <revive>{, "<mapa>"}}};',
        description: 'Recupera HP/SP de jogadores. Tipos: 0=char, 1=party, 2=guild, 3=mapa, 4=all.',
        example: 'recovery 1;  // Recupera toda a party'
    },
    sc_start: {
        params: [
            { name: 'type', type: ParamType.NUMBER },
            { name: 'tick', type: ParamType.NUMBER },
            { name: 'val1', type: ParamType.NUMBER },
            { name: 'rate', type: ParamType.NUMBER, optional: true },
            { name: 'flag', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Status',
        syntax: 'sc_start <tipo>, <duração_ms>, <valor>{, <taxa>{, <flag>}};',
        description: 'Inicia um efeito de status no jogador. Retorna 1 se sucesso.',
        example: 'sc_start SC_INCREASEAGI, 60000, 10;'
    },
    sc_end: {
        params: [
            { name: 'type', type: ParamType.NUMBER },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Status',
        syntax: 'sc_end <tipo>{, <char_id>};',
        description: 'Remove um status do jogador. Use SC_ALL para remover todos.',
        example: 'sc_end SC_POISON;'
    },
    getstatus: {
        params: [
            { name: 'type', type: ParamType.NUMBER },
            { name: 'info', type: ParamType.NUMBER, optional: true },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Status',
        syntax: 'getstatus(<tipo>{, <info>{, <char_id>}})',
        description: 'Verifica se o jogador tem um status. Info: 0=bool, 1=val1, 2=val2, etc.',
        example: 'if (getstatus(SC_POISON)) mes "Você está envenenado!";'
    },
    
    // ========== Debug Commands ==========
    debugmes: {
        params: [
            { name: 'message', type: ParamType.STRING }
        ],
        returns: null,
        category: 'Debug',
        syntax: 'debugmes "<mensagem>";',
        description: 'Imprime uma mensagem de debug no console do servidor.',
        example: 'debugmes "Checkpoint: valor = " + .@val;'
    },
    dispbottom: {
        params: [
            { name: 'message', type: ParamType.STRING },
            { name: 'color', type: ParamType.NUMBER, optional: true },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Mensagens',
        syntax: 'dispbottom "<mensagem>"{, <cor>{, <char_id>}};',
        description: 'Exibe mensagem na janela de chat do jogador (cor padrão: verde).',
        example: 'dispbottom "Quest concluída!", 0xFF0000;'
    },
    message: {
        params: [
            { name: 'charname', type: ParamType.STRING },
            { name: 'message', type: ParamType.STRING }
        ],
        returns: null,
        category: 'Mensagens',
        syntax: 'message "<nome_char>", "<mensagem>";',
        description: 'Envia mensagem privada para um jogador específico.',
        example: 'message strcharinfo(0), "Parabéns!";'
    },
    showscript: {
        params: [
            { name: 'message', type: ParamType.STRING },
            { name: 'gid', type: ParamType.NUMBER, optional: true },
            { name: 'flag', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Mensagens',
        syntax: 'showscript "<mensagem>"{, <GID>{, <flag>}};',
        description: 'Mostra texto acima da cabeça (como nome de skill). Flag: AREA ou SELF.',
        example: 'showscript "Transformação!";'
    },
    
    // ========== String Functions ==========
    getstrlen: {
        params: [
            { name: 'string', type: ParamType.STRING }
        ],
        returns: ParamType.NUMBER,
        category: 'Strings',
        syntax: 'getstrlen("<string>")',
        description: 'Retorna o tamanho (número de caracteres) de uma string.',
        example: 'set .@len, getstrlen("Olá");  // 3'
    },
    charat: {
        params: [
            { name: 'string', type: ParamType.STRING },
            { name: 'index', type: ParamType.NUMBER }
        ],
        returns: ParamType.STRING,
        category: 'Strings',
        syntax: 'charat("<string>", <index>)',
        description: 'Retorna o caractere na posição especificada (base 0).',
        example: 'set .@c$, charat("ABC", 1);  // "B"'
    },
    substr: {
        params: [
            { name: 'string', type: ParamType.STRING },
            { name: 'start', type: ParamType.NUMBER },
            { name: 'end', type: ParamType.NUMBER }
        ],
        returns: ParamType.STRING,
        category: 'Strings',
        syntax: 'substr("<string>", <inicio>, <fim>)',
        description: 'Retorna uma substring do início ao fim (inclusive).',
        example: 'set .@s$, substr("Hello", 0, 2);  // "Hel"'
    },
    explode: {
        params: [
            { name: 'destination', type: ParamType.VARIABLE },
            { name: 'string', type: ParamType.STRING },
            { name: 'delimiter', type: ParamType.STRING }
        ],
        returns: null,
        category: 'Strings',
        syntax: 'explode <array$>, "<string>", "<delimitador>";',
        description: 'Divide uma string em array usando um delimitador.',
        example: 'explode .@parts$, "a:b:c", ":";'
    },
    implode: {
        params: [
            { name: 'array', type: ParamType.VARIABLE },
            { name: 'delimiter', type: ParamType.STRING, optional: true }
        ],
        returns: ParamType.STRING,
        category: 'Strings',
        syntax: 'implode(<array$>{, "<delimitador>"})',
        description: 'Junta elementos de um array em uma string usando delimitador.',
        example: 'set .@s$, implode(.@parts$, "-");'
    },
    sprintf: {
        params: [
            { name: 'format', type: ParamType.STRING },
            { name: 'args', type: ParamType.ANY, variadic: true }
        ],
        returns: ParamType.STRING,
        category: 'Strings',
        syntax: 'sprintf("<formato>", <args...>)',
        description: 'Formata string com placeholders como em C (%d, %s, etc).',
        example: 'mes sprintf("HP: %d/%d", Hp, MaxHp);'
    },
    strtoupper: {
        params: [
            { name: 'string', type: ParamType.STRING }
        ],
        returns: ParamType.STRING,
        category: 'Strings',
        syntax: 'strtoupper("<string>")',
        description: 'Converte string para maiúsculas.',
        example: 'set .@s$, strtoupper("abc");  // "ABC"'
    },
    strtolower: {
        params: [
            { name: 'string', type: ParamType.STRING }
        ],
        returns: ParamType.STRING,
        category: 'Strings',
        syntax: 'strtolower("<string>")',
        description: 'Converte string para minúsculas.',
        example: 'set .@s$, strtolower("ABC");  // "abc"'
    },
    replacestr: {
        params: [
            { name: 'string', type: ParamType.STRING },
            { name: 'search', type: ParamType.STRING },
            { name: 'replace', type: ParamType.STRING },
            { name: 'count', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.STRING,
        category: 'Strings',
        syntax: 'replacestr("<string>", "<busca>", "<subst>"{, <qtd>})',
        description: 'Substitui ocorrências de uma substring por outra.',
        example: 'set .@s$, replacestr("abc", "b", "x");  // "axc"'
    },
    countstr: {
        params: [
            { name: 'string', type: ParamType.STRING },
            { name: 'search', type: ParamType.STRING }
        ],
        returns: ParamType.NUMBER,
        category: 'Strings',
        syntax: 'countstr("<string>", "<busca>")',
        description: 'Conta ocorrências de uma substring na string.',
        example: 'set .@n, countstr("abab", "ab");  // 2'
    },
    compare: {
        params: [
            { name: 'string', type: ParamType.STRING },
            { name: 'search', type: ParamType.STRING }
        ],
        returns: ParamType.NUMBER,
        category: 'Strings',
        syntax: 'compare("<string>", "<busca>")',
        description: 'Verifica se a substring existe na string (case insensitive). Retorna 1 se sim.',
        example: 'if (compare(.@nome$, "admin")) end;'
    },
    setchar: {
        params: [
            { name: 'string', type: ParamType.STRING },
            { name: 'char', type: ParamType.STRING },
            { name: 'index', type: ParamType.NUMBER }
        ],
        returns: ParamType.STRING,
        category: 'Strings',
        syntax: 'setchar("<string>", "<char>", <index>)',
        description: 'Substitui um caractere na posição especificada.',
        example: 'set .@s$, setchar("ABC", "X", 1);  // "AXC"'
    },
    insertchar: {
        params: [
            { name: 'string', type: ParamType.STRING },
            { name: 'char', type: ParamType.STRING },
            { name: 'index', type: ParamType.NUMBER }
        ],
        returns: ParamType.STRING,
        category: 'Strings',
        syntax: 'insertchar("<string>", "<char>", <index>)',
        description: 'Insere um caractere na posição especificada.',
        example: 'set .@s$, insertchar("AC", "B", 1);  // "ABC"'
    },
    delchar: {
        params: [
            { name: 'string', type: ParamType.STRING },
            { name: 'index', type: ParamType.NUMBER }
        ],
        returns: ParamType.STRING,
        category: 'Strings',
        syntax: 'delchar("<string>", <index>)',
        description: 'Remove o caractere na posição especificada.',
        example: 'set .@s$, delchar("ABC", 1);  // "AC"'
    },
    
    // ========== Math Functions ==========
    pow: {
        params: [
            { name: 'base', type: ParamType.NUMBER },
            { name: 'exponent', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Matemática',
        syntax: 'pow(<base>, <expoente>)',
        description: 'Retorna base elevada ao expoente.',
        example: 'set .@r, pow(2, 10);  // 1024'
    },
    sqrt: {
        params: [
            { name: 'number', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Matemática',
        syntax: 'sqrt(<número>)',
        description: 'Retorna a raiz quadrada (inteira).',
        example: 'set .@r, sqrt(100);  // 10'
    },
    min: {
        params: [
            { name: 'values', type: ParamType.NUMBER, variadic: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Matemática',
        syntax: 'min(<valor1>, <valor2>, ...)',
        description: 'Retorna o menor valor entre os argumentos.',
        example: 'set .@menor, min(10, 5, 20);  // 5'
    },
    max: {
        params: [
            { name: 'values', type: ParamType.NUMBER, variadic: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Matemática',
        syntax: 'max(<valor1>, <valor2>, ...)',
        description: 'Retorna o maior valor entre os argumentos.',
        example: 'set .@maior, max(10, 5, 20);  // 20'
    },
    cap_value: {
        params: [
            { name: 'value', type: ParamType.NUMBER },
            { name: 'min', type: ParamType.NUMBER },
            { name: 'max', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Matemática',
        syntax: 'cap_value(<valor>, <min>, <max>)',
        description: 'Limita valor entre mínimo e máximo.',
        example: 'set .@v, cap_value(.@input, 0, 100);'
    },
    distance: {
        params: [
            { name: 'x1', type: ParamType.NUMBER },
            { name: 'y1', type: ParamType.NUMBER },
            { name: 'x2', type: ParamType.NUMBER },
            { name: 'y2', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Matemática',
        syntax: 'distance(<x1>, <y1>, <x2>, <y2>)',
        description: 'Calcula distância entre duas coordenadas.',
        example: 'set .@dist, distance(100, 100, 150, 150);'
    },
    
    // ========== NPC Control ==========
    enablenpc: {
        params: [
            { name: 'npcname', type: ParamType.STRING }
        ],
        returns: null,
        category: 'NPC',
        syntax: 'enablenpc "<npc>";',
        description: 'Ativa um NPC desativado.',
        example: 'enablenpc "Event_NPC";'
    },
    disablenpc: {
        params: [
            { name: 'npcname', type: ParamType.STRING }
        ],
        returns: null,
        category: 'NPC',
        syntax: 'disablenpc "<npc>";',
        description: 'Desativa um NPC (fica invisível e não pode ser clicado).',
        example: 'disablenpc "Event_NPC";'
    },
    hideonnpc: {
        params: [
            { name: 'npcname', type: ParamType.STRING }
        ],
        returns: null,
        category: 'NPC',
        syntax: 'hideonnpc "<npc>";',
        description: 'Esconde um NPC mas mantém ativo (pode ter colisão).',
        example: 'hideonnpc strnpcinfo(3);'
    },
    hideoffnpc: {
        params: [
            { name: 'npcname', type: ParamType.STRING }
        ],
        returns: null,
        category: 'NPC',
        syntax: 'hideoffnpc "<npc>";',
        description: 'Mostra um NPC escondido.',
        example: 'hideoffnpc strnpcinfo(3);'
    },
    doevent: {
        params: [
            { name: 'event', type: ParamType.STRING }
        ],
        returns: null,
        category: 'Eventos',
        syntax: 'doevent "<NPC::OnEvento>";',
        description: 'Dispara um evento de NPC para o jogador atual.',
        example: 'doevent "MyNPC::OnTalk";'
    },
    donpcevent: {
        params: [
            { name: 'event', type: ParamType.STRING }
        ],
        returns: null,
        category: 'Eventos',
        syntax: 'donpcevent "<NPC::OnEvento>";',
        description: 'Dispara um evento em todos os NPCs com esse label (sem player anexado).',
        example: 'donpcevent "MyNPC::OnReset";'
    },
    cmdothernpc: {
        params: [
            { name: 'npcname', type: ParamType.STRING },
            { name: 'command', type: ParamType.STRING }
        ],
        returns: null,
        category: 'Eventos',
        syntax: 'cmdothernpc "<npc>", "<comando>";',
        description: 'Executa comando em outro NPC.',
        example: 'cmdothernpc "OtherNPC", "set .var, 1;";'
    },
    
    // ========== Player Checks ==========
    checkriding: {
        params: [
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Verificações',
        syntax: 'checkriding({<char_id>})',
        description: 'Verifica se o jogador está montando Peco/Gryphon. Retorna 1 se sim.',
        example: 'if (checkriding()) mes "Você está montado!";'
    },
    checkfalcon: {
        params: [
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Verificações',
        syntax: 'checkfalcon({<char_id>})',
        description: 'Verifica se o jogador tem um Falcon. Retorna 1 se sim.',
        example: 'if (checkfalcon()) mes "Seu falcão está com você!";'
    },
    checkcart: {
        params: [
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Verificações',
        syntax: 'checkcart({<char_id>})',
        description: 'Verifica se o jogador tem um Carrinho. Retorna tipo do carrinho.',
        example: 'if (checkcart()) mes "Você tem um carrinho!";'
    },
    checkwug: {
        params: [
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Verificações',
        syntax: 'checkwug({<char_id>})',
        description: 'Verifica se o jogador tem um Warg (lobo). Retorna 1 se sim.',
        example: 'if (checkwug()) mes "Seu warg está aqui!";'
    },
    checkdragon: {
        params: [
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Verificações',
        syntax: 'checkdragon({<char_id>})',
        description: 'Verifica se o jogador está montando um Dragão. Retorna a cor.',
        example: 'if (checkdragon()) mes "Você está em um dragão!";'
    },
    checkmadogear: {
        params: [
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Verificações',
        syntax: 'checkmadogear({<char_id>})',
        description: 'Verifica se o jogador está em um Mado Gear (robô).',
        example: 'if (checkmadogear()) mes "Belo Mado!";'
    },
    ismounting: {
        params: [
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Verificações',
        syntax: 'ismounting({<char_id>})',
        description: 'Verifica se o jogador está em uma montaria cash.',
        example: 'if (ismounting()) mes "Linda montaria!";'
    },
    checkvending: {
        params: [
            { name: 'name', type: ParamType.STRING, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Verificações',
        syntax: 'checkvending({"<nome>"})',
        description: 'Verifica se jogador está vendendo. 0=não, 1=vending, 2=buyingstore.',
        example: 'if (checkvending()) end;  // Bloqueia vendedores'
    },
    checkchatting: {
        params: [
            { name: 'name', type: ParamType.STRING, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Verificações',
        syntax: 'checkchatting({"<nome>"})',
        description: 'Verifica se o jogador está em um chat room.',
        example: 'if (checkchatting()) end;'
    },
    checkidle: {
        params: [
            { name: 'name', type: ParamType.STRING, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Verificações',
        syntax: 'checkidle({"<nome>"})',
        description: 'Retorna tempo ocioso do jogador em segundos.',
        example: 'if (checkidle() > 300) kick getcharid(3);'
    },
    isequipped: {
        params: [
            { name: 'itemids', type: ParamType.NUMBER, variadic: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Verificações',
        syntax: 'isequipped(<item_id>{, <item_id>...})',
        description: 'Verifica se TODOS os itens estão equipados. Retorna 1 se sim.',
        example: 'if (isequipped(2301, 2401)) mes "Set completo!";'
    },
    isequippedcnt: {
        params: [
            { name: 'itemids', type: ParamType.NUMBER, variadic: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Verificações',
        syntax: 'isequippedcnt(<item_id>{, <item_id>...})',
        description: 'Conta quantos dos itens especificados estão equipados.',
        example: 'if (isequippedcnt(4001, 4002) >= 2) mes "2+ cartas!";'
    },
    checkweight: {
        params: [
            { name: 'itemid', type: ParamType.ANY },
            { name: 'amount', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Verificações',
        syntax: 'checkweight(<item_id>, <quantidade>)',
        description: 'Verifica se jogador pode carregar os itens. Retorna 1 se pode.',
        example: 'if (!checkweight(512, 100)) { mes "Muito pesado!"; end; }'
    },
    setriding: {
        params: [
            { name: 'flag', type: ParamType.NUMBER, optional: true },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Montaria',
        syntax: 'setriding {<flag>{, <char_id>}};',
        description: 'Define se jogador está montando Peco/Gryphon. 0=desmontar, 1=montar.',
        example: 'setriding 1;  // Monta'
    },
    setfalcon: {
        params: [
            { name: 'flag', type: ParamType.NUMBER, optional: true },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Montaria',
        syntax: 'setfalcon {<flag>{, <char_id>}};',
        description: 'Define se jogador tem Falcon. 0=remove, 1=dá falcon.',
        example: 'setfalcon 1;  // Dá falcon'
    },
    setcart: {
        params: [
            { name: 'type', type: ParamType.NUMBER, optional: true },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Montaria',
        syntax: 'setcart {<tipo>{, <char_id>}};',
        description: 'Define o carrinho do jogador. 0=remove, 1-5=tipo de carrinho.',
        example: 'setcart 1;  // Dá carrinho básico'
    },
    setdragon: {
        params: [
            { name: 'color', type: ParamType.NUMBER, optional: true },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Montaria',
        syntax: 'setdragon {<cor>{, <char_id>}};',
        description: 'Define a montaria de dragão para Rune Knights. Cores: 1-5.',
        example: 'setdragon 1;  // Dragão verde'
    },
    setmadogear: {
        params: [
            { name: 'flag', type: ParamType.NUMBER, optional: true },
            { name: 'type', type: ParamType.NUMBER, optional: true },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Montaria',
        syntax: 'setmadogear {<flag>{, <tipo>{, <char_id>}}};',
        description: 'Define o Mado Gear para Mechanics.',
        example: 'setmadogear 1;  // Entra no Mado'
    },
    setmounting: {
        params: [
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Montaria',
        syntax: 'setmounting {<char_id>};',
        description: 'Alterna a montaria cash do jogador.',
        example: 'setmounting;'
    },
    
    // ========== Map Functions ==========
    getmapxy: {
        params: [
            { name: 'mapvar', type: ParamType.VARIABLE },
            { name: 'xvar', type: ParamType.VARIABLE },
            { name: 'yvar', type: ParamType.VARIABLE },
            { name: 'type', type: ParamType.NUMBER },
            { name: 'name', type: ParamType.STRING, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Mapas',
        syntax: 'getmapxy(<map$>, <x>, <y>, <tipo>{, "<nome>"})',
        description: 'Obtém coordenadas de uma entidade. Tipos: 0=char, 1=npc, 2=pet, 3=hom, 4=merc, 5=elem.',
        example: 'getmapxy(.@map$, .@x, .@y, 0);'
    },
    getmapusers: {
        params: [
            { name: 'mapname', type: ParamType.STRING }
        ],
        returns: ParamType.NUMBER,
        category: 'Mapas',
        syntax: 'getmapusers("<mapa>")',
        description: 'Retorna quantidade de jogadores em um mapa.',
        example: 'mes "Prontera tem " + getmapusers("prontera") + " jogadores.";'
    },
    getareausers: {
        params: [
            { name: 'mapname', type: ParamType.STRING },
            { name: 'x1', type: ParamType.NUMBER },
            { name: 'y1', type: ParamType.NUMBER },
            { name: 'x2', type: ParamType.NUMBER },
            { name: 'y2', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Mapas',
        syntax: 'getareausers("<mapa>", <x1>, <y1>, <x2>, <y2>)',
        description: 'Retorna quantidade de jogadores em uma área do mapa.',
        example: 'set .@n, getareausers("prontera", 100, 100, 200, 200);'
    },
    getusers: {
        params: [
            { name: 'type', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Mapas',
        syntax: 'getusers(<tipo>)',
        description: 'Retorna quantidade de players. 0=mapa atual, 1=servidor.',
        example: 'mes "Online: " + getusers(1);'
    },
    setmapflag: {
        params: [
            { name: 'mapname', type: ParamType.STRING },
            { name: 'flag', type: ParamType.NUMBER },
            { name: 'value', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Mapas',
        syntax: 'setmapflag "<mapa>", <flag>{, <valor>};',
        description: 'Define um mapflag em um mapa.',
        example: 'setmapflag "prontera", mf_pvp;'
    },
    removemapflag: {
        params: [
            { name: 'mapname', type: ParamType.STRING },
            { name: 'flag', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Mapas',
        syntax: 'removemapflag "<mapa>", <flag>;',
        description: 'Remove um mapflag de um mapa.',
        example: 'removemapflag "prontera", mf_pvp;'
    },
    getmapflag: {
        params: [
            { name: 'mapname', type: ParamType.STRING },
            { name: 'flag', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Mapas',
        syntax: 'getmapflag("<mapa>", <flag>)',
        description: 'Verifica se um mapflag está ativo no mapa.',
        example: 'if (getmapflag("prontera", mf_pvp)) mes "PvP ativo!";'
    },
    setmapflagnosave: {
        params: [
            { name: 'mapname', type: ParamType.STRING },
            { name: 'savemap', type: ParamType.STRING },
            { name: 'savex', type: ParamType.NUMBER },
            { name: 'savey', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Mapas',
        syntax: 'setmapflagnosave "<mapa>", "<save_map>", <x>, <y>;',
        description: 'Define mapflag nosave com destino específico.',
        example: 'setmapflagnosave "prt_maze01", "prontera", 150, 150;'
    },
    
    // ========== Special Commands ==========
    sleep: {
        params: [
            { name: 'milliseconds', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Tempo',
        syntax: 'sleep <ms>;',
        description: 'Pausa o script por milissegundos. Desanexa o jogador durante a pausa!',
        example: 'sleep 1000;  // Pausa 1 segundo'
    },
    sleep2: {
        params: [
            { name: 'milliseconds', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Tempo',
        syntax: 'sleep2 <ms>;',
        description: 'Pausa o script por milissegundos. Mantém o jogador anexado.',
        example: 'sleep2 1000;  // Pausa 1 segundo'
    },
    awake: {
        params: [
            { name: 'npcname', type: ParamType.STRING }
        ],
        returns: null,
        category: 'Tempo',
        syntax: 'awake "<npc>";',
        description: 'Acorda um NPC que está em sleep, pulando para o próximo comando.',
        example: 'awake "MyNPC";'
    },
    progressbar: {
        params: [
            { name: 'color', type: ParamType.STRING },
            { name: 'seconds', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Interface',
        syntax: 'progressbar "<cor>", <segundos>;',
        description: 'Mostra barra de progresso. Se jogador mover, cancela e .@progressbar = 1.',
        example: 'progressbar "00ff00", 5;  // Verde, 5 segundos'
    },
    
    // ========== RID/GID Commands ==========
    attachrid: {
        params: [
            { name: 'rid', type: ParamType.NUMBER },
            { name: 'force', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'RID/GID',
        syntax: 'attachrid(<account_id>{, <force>})',
        description: 'Anexa um jogador ao script pelo Account ID. Retorna 1 se sucesso.',
        example: 'if (attachrid(.@aid)) { mes "Jogador encontrado!"; }'
    },
    detachrid: {
        params: [],
        returns: null,
        category: 'RID/GID',
        syntax: 'detachrid;',
        description: 'Desanexa o jogador atual do script. Útil antes de timers.',
        example: 'detachrid;'
    },
    playerattached: {
        params: [],
        returns: ParamType.NUMBER,
        category: 'RID/GID',
        syntax: 'playerattached()',
        description: 'Retorna Account ID do jogador anexado, ou 0 se nenhum.',
        example: 'if (!playerattached()) end;  // Verifica se tem player'
    },
    getattachedrid: {
        params: [],
        returns: ParamType.NUMBER,
        category: 'RID/GID',
        syntax: 'getattachedrid()',
        description: 'Retorna o RID (Account ID) anexado ao script.',
        example: 'set .@rid, getattachedrid();'
    },
    addrid: {
        params: [
            { name: 'type', type: ParamType.NUMBER },
            { name: 'flag', type: ParamType.NUMBER, optional: true },
            { name: 'param', type: ParamType.ANY, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'RID/GID',
        syntax: 'addrid(<tipo>{, <flag>{, <param>}});',
        description: 'Executa o restante do script para múltiplos players. Tipos: 0=char, 1=party, 2=guild, etc.',
        example: 'addrid(1);  // Executa para toda party'
    },
    rid2name: {
        params: [
            { name: 'rid', type: ParamType.NUMBER }
        ],
        returns: ParamType.STRING,
        category: 'RID/GID',
        syntax: 'rid2name(<rid>)',
        description: 'Retorna nome do personagem online pelo Account ID.',
        example: 'mes "Nome: " + rid2name(.@aid);'
    },
    
    // ========== is_function ==========
    is_function: {
        params: [
            { name: 'funcname', type: ParamType.STRING }
        ],
        returns: ParamType.NUMBER,
        category: 'Fluxo',
        syntax: 'is_function("<nome_funcao>")',
        description: 'Verifica se uma função global existe. Retorna 1 se sim.',
        example: 'if (is_function("F_MyFunc")) callfunc "F_MyFunc";'
    },
    
    // ========== Skill Commands ==========
    skill: {
        params: [
            { name: 'skillid', type: ParamType.ANY },
            { name: 'level', type: ParamType.NUMBER },
            { name: 'flag', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Skills',
        syntax: 'skill <skill_id>, <nível>{, <flag>};',
        description: 'Dá uma skill ao jogador. Flag: 0=permanente, 1=temporário, 2=temp+permanent.',
        example: 'skill "AL_HEAL", 10, 0;'
    },
    plagiarizeskill: {
        params: [
            { name: 'skillId', type: ParamType.ANY },
            { name: 'level', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Skills',
        syntax: 'plagiarizeskill <skill_id>,<level>;',
        description: 'Permite ao jogador plagiar a skill informada. Retorna 1 se OK, 0 caso contrário.'
    },
    plagiarizeskillreset: {
        params: [
            { name: 'flag', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Skills',
        syntax: 'plagiarizeskillreset <flag>;',
        description: 'Remove skill plagiada do jogador. Retorna 1 se removeu, 0 se não.'
    },
    addtoskill: {
        params: [
            { name: 'skillid', type: ParamType.ANY },
            { name: 'level', type: ParamType.NUMBER },
            { name: 'flag', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Skills',
        syntax: 'addtoskill <skill_id>, <níveis>{, <flag>};',
        description: 'Adiciona níveis temporários a uma skill (como bônus de equipamento).',
        example: 'addtoskill "AL_HEAL", 2, 1;'
    },
    guildskill: {
        params: [
            { name: 'skillid', type: ParamType.ANY },
            { name: 'level', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Skills',
        syntax: 'guildskill <skill_id>, <nível>;',
        description: 'Dá uma skill de guild.',
        example: 'guildskill "GD_BATTLEORDER", 1;'
    },
    npcskill: {
        params: [
            { name: 'skillid', type: ParamType.ANY },
            { name: 'level', type: ParamType.NUMBER },
            { name: 'stat', type: ParamType.NUMBER },
            { name: 'npclevel', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Skills',
        syntax: 'npcskill <skill_id>, <nível>, <stat>, <npc_level>;',
        description: 'Faz o NPC usar uma skill no jogador anexado.',
        example: 'npcskill "AL_HEAL", 10, 99, 99;'
    },
    itemskill: {
        params: [
            { name: 'skillid', type: ParamType.ANY },
            { name: 'level', type: ParamType.NUMBER },
            { name: 'flag', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Skills',
        syntax: 'itemskill <skill_id>, <nível>{, <flag>};',
        description: 'Permite jogador usar skill (como script de item). Flag 2=auto-usa.',
        example: 'itemskill "AL_TELEPORT", 1;'
    },
    skilleffect: {
        params: [
            { name: 'skillid', type: ParamType.ANY },
            { name: 'level', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Skills',
        syntax: 'skilleffect <skill_id>, <nível>;',
        description: 'Mostra efeito visual de skill no jogador (sem causar efeito real).',
        example: 'skilleffect "AL_BLESSING", 10;'
    },

    // ========== Visual Effects ==========
    specialeffect: {
        params: [
            { name: 'effectid', type: ParamType.NUMBER },
            { name: 'target', type: ParamType.NUMBER, optional: true },
            { name: 'name', type: ParamType.STRING, optional: true }
        ],
        returns: null,
        category: 'Efeitos',
        syntax: 'specialeffect <efeito>{, <alvo>{, "<npc>"}};',
        description: 'Mostra efeito visual. Alvos: AREA, SELF. Ver db/constants.hpp para IDs.',
        example: 'specialeffect EF_HEAL;'
    },
    specialeffect2: {
        params: [
            { name: 'effectid', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Efeitos',
        syntax: 'specialeffect2 <efeito>;',
        description: 'Mostra efeito visual especial no jogador.',
        example: 'specialeffect2 EF_HIT1;'
    },
    soundeffect: {
        params: [
            { name: 'filename', type: ParamType.STRING },
            { name: 'type', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Efeitos',
        syntax: 'soundeffect "<arquivo>", <tipo>;',
        description: 'Reproduz um efeito sonoro. Tipo: 0=todos na área, 1=só para o jogador.',
        example: 'soundeffect "effect/hit.wav", 0;'
    },
    soundeffectall: {
        params: [
            { name: 'filename', type: ParamType.STRING },
            { name: 'type', type: ParamType.NUMBER },
            { name: 'mapname', type: ParamType.STRING, optional: true }
        ],
        returns: null,
        category: 'Efeitos',
        syntax: 'soundeffectall "<arquivo>", <tipo>{, "<mapa>"};',
        description: 'Reproduz efeito sonoro para todos no mapa.',
        example: 'soundeffectall "music/event.wav", 0, "prontera";'
    },
    playbgm: {
        params: [
            { name: 'filename', type: ParamType.STRING }
        ],
        returns: null,
        category: 'Efeitos',
        syntax: 'playbgm "<arquivo>";',
        description: 'Reproduz música de fundo para o jogador.',
        example: 'playbgm "bgm/event.mp3";'
    },
    playbgmall: {
        params: [
            { name: 'filename', type: ParamType.STRING },
            { name: 'mapname', type: ParamType.STRING, optional: true }
        ],
        returns: null,
        category: 'Efeitos',
        syntax: 'playbgmall "<arquivo>"{, "<mapa>"};',
        description: 'Reproduz música de fundo para todos no mapa.',
        example: 'playbgmall "bgm/boss.mp3", "prontera";'
    },

    // ========== Monster Commands ==========
    monster: {
        params: [
            { name: 'mapname', type: ParamType.STRING },
            { name: 'x', type: ParamType.NUMBER },
            { name: 'y', type: ParamType.NUMBER },
            { name: 'name', type: ParamType.STRING },
            { name: 'mobid', type: ParamType.NUMBER },
            { name: 'amount', type: ParamType.NUMBER },
            { name: 'event', type: ParamType.STRING, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Monstros',
        syntax: 'monster "<mapa>", <x>, <y>, "<nome>", <mob_id>, <qtd>{, "<evento>"};',
        description: 'Invoca monstros no mapa. Retorna o GID do monstro (se qtd=1).',
        example: 'monster "prontera", 150, 150, "Poring", 1002, 5;'
    },
    getrandmobid: {
        params: [
            { name: 'type', type: ParamType.NUMBER },
            { name: 'flag', type: ParamType.NUMBER, optional: true },
            { name: 'level', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Monstros',
        syntax: 'getrandmobid(<type>{,<flag>{,<level>}});',
        description: 'Retorna um ID de monstro aleatório do grupo definido, com restrições opcionais.'
    },
    areamonster: {
        params: [
            { name: 'mapname', type: ParamType.STRING },
            { name: 'x1', type: ParamType.NUMBER },
            { name: 'y1', type: ParamType.NUMBER },
            { name: 'x2', type: ParamType.NUMBER },
            { name: 'y2', type: ParamType.NUMBER },
            { name: 'name', type: ParamType.STRING },
            { name: 'mobid', type: ParamType.NUMBER },
            { name: 'amount', type: ParamType.NUMBER },
            { name: 'event', type: ParamType.STRING, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Monstros',
        syntax: 'areamonster "<mapa>", <x1>, <y1>, <x2>, <y2>, "<nome>", <mob_id>, <qtd>;',
        description: 'Invoca monstros em uma área do mapa.',
        example: 'areamonster "prontera", 100, 100, 200, 200, "Poring", 1002, 10;'
    },
    killmonster: {
        params: [
            { name: 'mapname', type: ParamType.STRING },
            { name: 'event', type: ParamType.STRING }
        ],
        returns: null,
        category: 'Monstros',
        syntax: 'killmonster "<mapa>", "<evento>";',
        description: 'Mata todos os monstros com o evento especificado.',
        example: 'killmonster "prontera", "MyNPC::OnMobDead";'
    },
    killmonsterall: {
        params: [
            { name: 'mapname', type: ParamType.STRING }
        ],
        returns: null,
        category: 'Monstros',
        syntax: 'killmonsterall "<mapa>";',
        description: 'Mata todos os monstros no mapa.',
        example: 'killmonsterall "prontera";'
    },
    mobcount: {
        params: [
            { name: 'mapname', type: ParamType.STRING },
            { name: 'event', type: ParamType.STRING }
        ],
        returns: ParamType.NUMBER,
        category: 'Monstros',
        syntax: 'mobcount("<mapa>", "<evento>")',
        description: 'Retorna a quantidade de monstros com o evento especificado.',
        example: 'if (mobcount("prontera", "All") == 0) end;'
    },
    summon: {
        params: [
            { name: 'name', type: ParamType.STRING },
            { name: 'mobid', type: ParamType.NUMBER },
            { name: 'timeout', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Monstros',
        syntax: 'summon "<nome>", <mob_id>{, <timeout>};',
        description: 'Invoca um monstro como escravo do jogador. Retorna GID.',
        example: 'set .@gid, summon("Meu Pet", 1002, 60000);'
    },
    getmonsterinfo: {
        params: [
            { name: 'mobid', type: ParamType.NUMBER },
            { name: 'type', type: ParamType.NUMBER }
        ],
        returns: ParamType.ANY,
        category: 'Monstros',
        syntax: 'getmonsterinfo(<mob_id>, <tipo>)',
        description: 'Retorna informações de um monstro. Tipos: MOB_NAME, MOB_LV, MOB_MAXHP, MOB_ATK1, etc.',
        example: 'mes "HP do Poring: " + getmonsterinfo(1002, MOB_MAXHP);'
    },
    getmobdrops: {
        params: [
            { name: 'mobid', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Monstros',
        syntax: 'getmobdrops(<mob_id>)',
        description: 'Preenche arrays com drops do monstro. Retorna quantidade de drops.',
        example: 'set .@n, getmobdrops(1002); // Arrays: $@MobDrop_item, $@MobDrop_rate'
    },

    // ========== Unit Commands ==========
    setunitdata: {
        params: [
            { name: 'gid', type: ParamType.NUMBER },
            { name: 'type', type: ParamType.NUMBER },
            { name: 'value', type: ParamType.ANY }
        ],
        returns: null,
        category: 'Unidades',
        syntax: 'setunitdata <gid>, <tipo>, <valor>;',
        description: 'Define dados de uma unidade (monstro, NPC, etc).',
        example: 'setunitdata .@gid, UDT_MAXHP, 50000;'
    },
    getunitdata: {
        params: [
            { name: 'gid', type: ParamType.NUMBER },
            { name: 'type', type: ParamType.NUMBER }
        ],
        returns: ParamType.ANY,
        category: 'Unidades',
        syntax: 'getunitdata(<gid>, <tipo>)',
        description: 'Obtém dados de uma unidade pelo GID.',
        example: 'set .@hp, getunitdata(.@gid, UDT_HP);'
    },
    getunitname: {
        params: [
            { name: 'gid', type: ParamType.NUMBER }
        ],
        returns: ParamType.STRING,
        category: 'Unidades',
        syntax: 'getunitname(<gid>)',
        description: 'Retorna o nome de uma unidade pelo GID.',
        example: 'mes "Nome: " + getunitname(.@gid);'
    },
    setunitname: {
        params: [
            { name: 'gid', type: ParamType.NUMBER },
            { name: 'name', type: ParamType.STRING }
        ],
        returns: null,
        category: 'Unidades',
        syntax: 'setunitname <gid>, "<nome>";',
        description: 'Define o nome de uma unidade.',
        example: 'setunitname .@gid, "Boss Especial";'
    },
    getunittype: {
        params: [
            { name: 'gid', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Unidades',
        syntax: 'getunittype(<gid>)',
        description: 'Retorna o tipo da unidade (0=PC, 1=NPC, 2=PET, 3=MOB, etc).',
        example: 'if (getunittype(.@gid) == UNITTYPE_MOB) ...;'
    },
    unitexists: {
        params: [
            { name: 'gid', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Unidades',
        syntax: 'unitexists(<gid>)',
        description: 'Verifica se a unidade existe. Retorna 1 se sim.',
        example: 'if (unitexists(.@gid)) mes "Unidade existe!";'
    },
    unitwalk: {
        params: [
            { name: 'gid', type: ParamType.NUMBER },
            { name: 'x', type: ParamType.NUMBER },
            { name: 'y', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Unidades',
        syntax: 'unitwalk(<gid>, <x>, <y>)',
        description: 'Faz a unidade andar até as coordenadas.',
        example: 'unitwalk .@gid, 150, 150;'
    },
    unitwarp: {
        params: [
            { name: 'gid', type: ParamType.NUMBER },
            { name: 'mapname', type: ParamType.STRING },
            { name: 'x', type: ParamType.NUMBER },
            { name: 'y', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Unidades',
        syntax: 'unitwarp <gid>, "<mapa>", <x>, <y>;',
        description: 'Teleporta uma unidade para o mapa e coordenadas.',
        example: 'unitwarp .@gid, "prontera", 150, 150;'
    },
    unitattack: {
        params: [
            { name: 'gid', type: ParamType.NUMBER },
            { name: 'target', type: ParamType.NUMBER },
            { name: 'action', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Unidades',
        syntax: 'unitattack <gid>, <alvo_gid>{, <ação>};',
        description: 'Faz a unidade atacar outra unidade.',
        example: 'unitattack .@mob_gid, .@player_gid;'
    },
    unitkill: {
        params: [
            { name: 'gid', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Unidades',
        syntax: 'unitkill <gid>;',
        description: 'Mata uma unidade instantaneamente.',
        example: 'unitkill .@gid;'
    },
    unitstopattack: {
        params: [
            { name: 'gid', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Unidades',
        syntax: 'unitstopattack <gid>;',
        description: 'Para o ataque da unidade.',
        example: 'unitstopattack .@gid;'
    },
    unitstopwalk: {
        params: [
            { name: 'gid', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Unidades',
        syntax: 'unitstopwalk <gid>;',
        description: 'Para o movimento da unidade.',
        example: 'unitstopwalk .@gid;'
    },
    unitskilluseid: {
        params: [
            { name: 'gid', type: ParamType.NUMBER },
            { name: 'skillid', type: ParamType.ANY },
            { name: 'level', type: ParamType.NUMBER },
            { name: 'target', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Unidades',
        syntax: 'unitskilluseid <gid>, <skill_id>, <nível>{, <alvo>};',
        description: 'Faz a unidade usar uma skill em um alvo.',
        example: 'unitskilluseid .@gid, "AL_HEAL", 10, .@target;'
    },
    unitskillusepos: {
        params: [
            { name: 'gid', type: ParamType.NUMBER },
            { name: 'skillid', type: ParamType.ANY },
            { name: 'level', type: ParamType.NUMBER },
            { name: 'x', type: ParamType.NUMBER },
            { name: 'y', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Unidades',
        syntax: 'unitskillusepos <gid>, <skill_id>, <nível>, <x>, <y>;',
        description: 'Faz a unidade usar uma skill de área.',
        example: 'unitskillusepos .@gid, "MG_SAFETYWALL", 10, 150, 150;'
    },
    getunits: {
        params: [
            { name: 'type', type: ParamType.NUMBER },
            { name: 'array', type: ParamType.VARIABLE },
            { name: 'mapname', type: ParamType.STRING, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Unidades',
        syntax: 'getunits(<tipo>, <array>{, "<mapa>"})',
        description: 'Obtém GIDs de unidades de um tipo. Tipos: BL_PC, BL_MOB, BL_NPC, etc.',
        example: 'set .@n, getunits(BL_MOB, .@mobs, "prontera");'
    },

    // ========== Item Commands Extended ==========
    getitem3: {
        params: [
            { name: 'itemid', type: ParamType.NUMBER },
            { name: 'amount', type: ParamType.NUMBER },
            { name: 'identify', type: ParamType.NUMBER },
            { name: 'refine', type: ParamType.NUMBER },
            { name: 'attribute', type: ParamType.NUMBER },
            { name: 'card1', type: ParamType.NUMBER },
            { name: 'card2', type: ParamType.NUMBER },
            { name: 'card3', type: ParamType.NUMBER },
            { name: 'card4', type: ParamType.NUMBER },
            { name: 'grade', type: ParamType.NUMBER },
            { name: 'opt_ids', type: ParamType.VARIABLE },
            { name: 'opt_vals', type: ParamType.VARIABLE },
            { name: 'opt_params', type: ParamType.VARIABLE }
        ],
        returns: null,
        category: 'Itens',
        syntax: 'getitem3 <id>, <qtd>, <ident>, <ref>, <attr>, <c1-4>, <grade>, <opt_ids>, <opt_vals>, <opt_params>;',
        description: 'Dá itens com opções aleatórias (random options).',
        example: 'getitem3 1201, 1, 1, 7, 0, 0, 0, 0, 0, 0, .@opts, .@vals, .@params;'
    },
    getitembound: {
        params: [
            { name: 'itemid', type: ParamType.NUMBER },
            { name: 'amount', type: ParamType.NUMBER },
            { name: 'boundtype', type: ParamType.NUMBER },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Itens',
        syntax: 'getitembound <item_id>, <qtd>, <tipo_bind>;',
        description: 'Dá item vinculado (não pode ser vendido/trocado). Tipos: 1=Conta, 2=Guild, 3=Party, 4=Char.',
        example: 'getitembound 501, 10, 1; // Vinculado à conta'
    },
    rentitem: {
        params: [
            { name: 'itemid', type: ParamType.NUMBER },
            { name: 'seconds', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Itens',
        syntax: 'rentitem <item_id>, <segundos>;',
        description: 'Dá um item temporário que expira após o tempo.',
        example: 'rentitem 2301, 3600; // Expira em 1 hora'
    },
    makeitem: {
        params: [
            { name: 'itemid', type: ParamType.NUMBER },
            { name: 'amount', type: ParamType.NUMBER },
            { name: 'mapname', type: ParamType.STRING },
            { name: 'x', type: ParamType.NUMBER },
            { name: 'y', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Itens',
        syntax: 'makeitem <item_id>, <qtd>, "<mapa>", <x>, <y>;',
        description: 'Cria itens no chão do mapa.',
        example: 'makeitem 512, 10, "prontera", 150, 150;'
    },
    delitem3: {
        params: [
            { name: 'itemid', type: ParamType.NUMBER },
            { name: 'amount', type: ParamType.NUMBER },
            { name: 'identify', type: ParamType.NUMBER },
            { name: 'refine', type: ParamType.NUMBER },
            { name: 'attribute', type: ParamType.NUMBER },
            { name: 'card1', type: ParamType.NUMBER },
            { name: 'card2', type: ParamType.NUMBER },
            { name: 'card3', type: ParamType.NUMBER },
            { name: 'card4', type: ParamType.NUMBER },
            { name: 'grade', type: ParamType.NUMBER },
            { name: 'opt_ids', type: ParamType.VARIABLE },
            { name: 'opt_vals', type: ParamType.VARIABLE },
            { name: 'opt_params', type: ParamType.VARIABLE }
        ],
        returns: null,
        category: 'Itens',
        syntax: 'delitem3 <id>, <qtd>, <ident>, <ref>, <attr>, <c1-4>, <grade>, <opt_ids>, <opt_vals>, <opt_params>;',
        description: 'Remove itens com opções aleatórias específicas.',
        example: 'delitem3 1201, 1, 1, 7, 0, 0, 0, 0, 0, 0, .@opts, .@vals, .@params;'
    },
    countitem3: {
        params: [
            { name: 'itemid', type: ParamType.NUMBER },
            { name: 'identify', type: ParamType.NUMBER },
            { name: 'refine', type: ParamType.NUMBER },
            { name: 'attribute', type: ParamType.NUMBER },
            { name: 'card1', type: ParamType.NUMBER },
            { name: 'card2', type: ParamType.NUMBER },
            { name: 'card3', type: ParamType.NUMBER },
            { name: 'card4', type: ParamType.NUMBER },
            { name: 'grade', type: ParamType.NUMBER },
            { name: 'opt_ids', type: ParamType.VARIABLE },
            { name: 'opt_vals', type: ParamType.VARIABLE },
            { name: 'opt_params', type: ParamType.VARIABLE }
        ],
        returns: ParamType.NUMBER,
        category: 'Itens',
        syntax: 'countitem3(<id>, <ident>, <ref>, <attr>, <c1-4>, <grade>, <opt_ids>, <opt_vals>, <opt_params>)',
        description: 'Conta itens com opções aleatórias específicas.',
        example: 'set .@n, countitem3(1201, 1, 7, 0, 0, 0, 0, 0, 0, .@opts, .@vals, .@params);'
    },
    checkweight: {
        params: [
            { name: 'itemid', type: ParamType.NUMBER },
            { name: 'amount', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Verificações',
        syntax: 'checkweight(<item_id>, <quantidade>)',
        description: 'Verifica se o jogador pode carregar os itens. Retorna 1 se pode.',
        example: 'if (!checkweight(512, 100)) { mes "Muito pesado!"; end; }'
    },
    checkweight2: {
        params: [
            { name: 'itemids', type: ParamType.VARIABLE },
            { name: 'amounts', type: ParamType.VARIABLE }
        ],
        returns: ParamType.NUMBER,
        category: 'Verificações',
        syntax: 'checkweight2(<array_ids>, <array_qtds>)',
        description: 'Verifica peso para múltiplos itens de uma vez.',
        example: 'if (!checkweight2(.@itens, .@qtds)) end;'
    },
    getinventorylist: {
        params: [],
        returns: null,
        category: 'Itens',
        syntax: 'getinventorylist;',
        description: 'Preenche arrays com itens do inventário (@inventorylist_id, @inventorylist_amount, etc).',
        example: 'getinventorylist; mes "Você tem " + @inventorylist_count + " tipos de itens.";'
    },
    setiteminfo: {
        params: [
            { name: 'itemid', type: ParamType.NUMBER },
            { name: 'type', type: ParamType.NUMBER },
            { name: 'value', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Itens',
        syntax: 'setiteminfo(<item_id>, <tipo>, <valor>)',
        description: 'Define informação de um item temporariamente.',
        example: 'setiteminfo(501, 0, 100); // Muda preço de compra'
    },
    setitemscript: {
        params: [
            { name: 'itemid', type: ParamType.NUMBER },
            { name: 'script', type: ParamType.STRING },
            { name: 'type', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Itens',
        syntax: 'setitemscript(<item_id>, "<script>"{, <tipo>})',
        description: 'Define o script de um item temporariamente. Tipo: 0=use, 1=equip, 2=unequip.',
        example: 'setitemscript(501, "{ heal 100, 0; }", 0);'
    },

    // ========== Equipment Commands ==========
    getequipid: {
        params: [
            { name: 'slot', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Equipamento',
        syntax: 'getequipid(<slot>)',
        description: 'Retorna o ID do item equipado no slot. Slots: EQI_HEAD_TOP, EQI_ARMOR, etc.',
        example: 'set .@arma, getequipid(EQI_HAND_R);'
    },
    getequipname: {
        params: [
            { name: 'slot', type: ParamType.NUMBER }
        ],
        returns: ParamType.STRING,
        category: 'Equipamento',
        syntax: 'getequipname(<slot>)',
        description: 'Retorna o nome do item equipado no slot.',
        example: 'mes "Sua arma: " + getequipname(EQI_HAND_R);'
    },
    getequiprefinerycnt: {
        params: [
            { name: 'slot', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Equipamento',
        syntax: 'getequiprefinerycnt(<slot>)',
        description: 'Retorna o nível de refinamento do equipamento.',
        example: 'if (getequiprefinerycnt(EQI_HAND_R) >= 10) mes "+10!";'
    },
    getequipweaponlv: {
        params: [
            { name: 'slot', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Equipamento',
        syntax: 'getequipweaponlv(<slot>)',
        description: 'Retorna o nível da arma (1-4).',
        example: 'if (getequipweaponlv(EQI_HAND_R) == 4) mes "Arma nível 4!";'
    },
    getequiparmorlv: {
        params: [
            { name: 'slot', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Equipamento',
        syntax: 'getequiparmorlv(<slot>)',
        description: 'Retorna o nível da armadura.',
        example: 'set .@lv, getequiparmorlv(EQI_ARMOR);'
    },
    equip: {
        params: [
            { name: 'itemid', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Equipamento',
        syntax: 'equip <item_id>;',
        description: 'Equipa um item do inventário do jogador.',
        example: 'equip 1201; // Equipa Knife'
    },
    unequip: {
        params: [
            { name: 'slot', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Equipamento',
        syntax: 'unequip <slot>;',
        description: 'Desequipa o item no slot especificado.',
        example: 'unequip EQI_HAND_R; // Desequipa arma direita'
    },
    isequipped: {
        params: [
            { name: 'itemid', type: ParamType.NUMBER, variadic: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Equipamento',
        syntax: 'isequipped(<item_id>{, ...})',
        description: 'Verifica se TODOS os itens estão equipados. Retorna 1 se sim.',
        example: 'if (isequipped(2301, 2401)) mes "Set completo!";'
    },
    isequippedcnt: {
        params: [
            { name: 'itemid', type: ParamType.NUMBER, variadic: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Equipamento',
        syntax: 'isequippedcnt(<item_id>{, ...})',
        description: 'Conta quantos dos itens especificados estão equipados.',
        example: 'if (isequippedcnt(4001, 4002) >= 2) mes "2+ cartas!";'
    },
    successrefitem: {
        params: [
            { name: 'slot', type: ParamType.NUMBER },
            { name: 'count', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Equipamento',
        syntax: 'successrefitem <slot>{, <qtd>};',
        description: 'Aumenta o refinamento do equipamento com sucesso.',
        example: 'successrefitem EQI_HAND_R; // +1 refine'
    },
    failedrefitem: {
        params: [
            { name: 'slot', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Equipamento',
        syntax: 'failedrefitem <slot>;',
        description: 'Simula falha de refinamento (pode destruir ou diminuir).',
        example: 'failedrefitem EQI_HAND_R;'
    },
    downrefitem: {
        params: [
            { name: 'slot', type: ParamType.NUMBER },
            { name: 'count', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Equipamento',
        syntax: 'downrefitem <slot>{, <qtd>};',
        description: 'Diminui o nível de refinamento do equipamento.',
        example: 'downrefitem EQI_HAND_R, 2; // -2 refine'
    },

    // ========== Status Commands Extended ==========
    resetstatus: {
        params: [],
        returns: null,
        category: 'Status',
        syntax: 'resetstatus;',
        description: 'Reseta os status do jogador (distribui pontos novamente).',
        example: 'resetstatus;'
    },
    resetskill: {
        params: [],
        returns: null,
        category: 'Status',
        syntax: 'resetskill;',
        description: 'Reseta as skills do jogador (devolve skill points).',
        example: 'resetskill;'
    },
    statusup: {
        params: [
            { name: 'stat', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Status',
        syntax: 'statusup <stat>;',
        description: 'Aumenta 1 ponto no status especificado (consome status points).',
        example: 'statusup bStr; // +1 STR'
    },
    statusup2: {
        params: [
            { name: 'stat', type: ParamType.NUMBER },
            { name: 'amount', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Status',
        syntax: 'statusup2 <stat>, <quantidade>;',
        description: 'Define diretamente o valor de um status (sem usar pontos).',
        example: 'statusup2 bStr, 99; // STR = 99'
    },
    sc_start2: {
        params: [
            { name: 'type', type: ParamType.NUMBER },
            { name: 'tick', type: ParamType.NUMBER },
            { name: 'val1', type: ParamType.NUMBER },
            { name: 'val2', type: ParamType.NUMBER },
            { name: 'rate', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Status',
        syntax: 'sc_start2 <tipo>, <duração_ms>, <val1>, <val2>{, <taxa>};',
        description: 'Inicia status com 2 valores de parâmetro.',
        example: 'sc_start2 SC_BLESSING, 60000, 10, 0;'
    },
    sc_start4: {
        params: [
            { name: 'type', type: ParamType.NUMBER },
            { name: 'tick', type: ParamType.NUMBER },
            { name: 'val1', type: ParamType.NUMBER },
            { name: 'val2', type: ParamType.NUMBER },
            { name: 'val3', type: ParamType.NUMBER },
            { name: 'val4', type: ParamType.NUMBER },
            { name: 'rate', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Status',
        syntax: 'sc_start4 <tipo>, <duração>, <v1>, <v2>, <v3>, <v4>{, <taxa>};',
        description: 'Inicia status com 4 valores de parâmetro.',
        example: 'sc_start4 SC_FOOD_STR_CASH, 1800000, 10, 0, 0, 0;'
    },
    sc_end_class: {
        params: [
            { name: 'type', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Status',
        syntax: 'sc_end_class <tipo>;',
        description: 'Remove todos os status de uma classe específica.',
        example: 'sc_end_class SC_COMMON_MIN; // Remove debuffs comuns'
    },
    getstatus: {
        params: [
            { name: 'type', type: ParamType.NUMBER },
            { name: 'flag', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Status',
        syntax: 'getstatus(<tipo>{, <flag>})',
        description: 'Obtém informação de um status. Flag: 0=bool, 1=val1, 2=val2, etc.',
        example: 'if (getstatus(SC_POISON)) mes "Você está envenenado!";'
    },
    itemheal: {
        params: [
            { name: 'hp', type: ParamType.NUMBER },
            { name: 'sp', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Status',
        syntax: 'itemheal <hp>, <sp>;',
        description: 'Cura como se fosse item (aplica bônus de VIT/INT).',
        example: 'itemheal 500, 50;'
    },

    warpparty: {
        params: [
            { name: 'mapname', type: ParamType.STRING },
            { name: 'x', type: ParamType.NUMBER },
            { name: 'y', type: ParamType.NUMBER },
            { name: 'partyid', type: ParamType.NUMBER },
            { name: 'npcname', type: ParamType.STRING, optional: true }
        ],
        returns: null,
        category: 'Teleporte',
        syntax: 'warpparty "<mapa>", <x>, <y>, <party_id>{, "<npc>"};',
        description: 'Teleporta todos os membros de uma party.',
        example: 'warpparty "prontera", 150, 150, getcharid(1);'
    },
    warpguild: {
        params: [
            { name: 'mapname', type: ParamType.STRING },
            { name: 'x', type: ParamType.NUMBER },
            { name: 'y', type: ParamType.NUMBER },
            { name: 'guildid', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Teleporte',
        syntax: 'warpguild "<mapa>", <x>, <y>, <guild_id>;',
        description: 'Teleporta todos os membros de uma guild.',
        example: 'warpguild "prontera", 150, 150, getcharid(2);'
    },
    savepoint: {
        params: [
            { name: 'mapname', type: ParamType.STRING },
            { name: 'x', type: ParamType.NUMBER },
            { name: 'y', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Teleporte',
        syntax: 'savepoint "<mapa>", <x>, <y>;',
        description: 'Define o ponto de retorno do jogador.',
        example: 'savepoint "prontera", 156, 191;'
    },
    save: {
        params: [],
        returns: null,
        category: 'Teleporte',
        syntax: 'save;',
        description: 'Alias para savepoint (usa posição atual).',
        example: 'save;'
    },
    getsavepoint: {
        params: [
            { name: 'type', type: ParamType.NUMBER }
        ],
        returns: ParamType.ANY,
        category: 'Teleporte',
        syntax: 'getsavepoint(<tipo>)',
        description: 'Obtém info do ponto de save. Tipos: 0=mapa, 1=x, 2=y.',
        example: 'mes "Seu save: " + getsavepoint(0);'
    },

    // ========== Guild Commands ==========
    getguildmaster: {
        params: [
            { name: 'guildid', type: ParamType.NUMBER }
        ],
        returns: ParamType.STRING,
        category: 'Guild',
        syntax: 'getguildmaster(<guild_id>)',
        description: 'Retorna o nome do mestre da guild.',
        example: 'mes "Líder: " + getguildmaster(getcharid(2));'
    },
    getguildmasterid: {
        params: [
            { name: 'guildid', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Guild',
        syntax: 'getguildmasterid(<guild_id>)',
        description: 'Retorna o char_id do mestre da guild.',
        example: 'set .@masterid, getguildmasterid(getcharid(2));'
    },
    getguildname: {
        params: [
            { name: 'guildid', type: ParamType.NUMBER }
        ],
        returns: ParamType.STRING,
        category: 'Guild',
        syntax: 'getguildname(<guild_id>)',
        description: 'Retorna o nome da guild.',
        example: 'mes "Guild: " + getguildname(getcharid(2));'
    },
    guildgetexp: {
        params: [
            { name: 'exp', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Guild',
        syntax: 'guildgetexp <exp>;',
        description: 'Dá experiência para a guild do jogador.',
        example: 'guildgetexp 1000;'
    },
    guildchangegm: {
        params: [
            { name: 'guildid', type: ParamType.NUMBER },
            { name: 'charname', type: ParamType.STRING }
        ],
        returns: ParamType.NUMBER,
        category: 'Guild',
        syntax: 'guildchangegm(<guild_id>, "<nome_char>")',
        description: 'Transfere a liderança da guild para outro membro.',
        example: 'guildchangegm getcharid(2), "NovoLider";'
    },
    guildopenstorage: {
        params: [],
        returns: ParamType.NUMBER,
        category: 'Guild',
        syntax: 'guildopenstorage()',
        description: 'Abre o armazém da guild para o jogador.',
        example: 'guildopenstorage;'
    },
    // ========== Party Commands ==========
    getpartyname: {
        params: [
            { name: 'partyid', type: ParamType.NUMBER }
        ],
        returns: ParamType.STRING,
        category: 'Party',
        syntax: 'getpartyname(<party_id>)',
        description: 'Retorna o nome da party.',
        example: 'mes "Party: " + getpartyname(getcharid(1));'
    },
    getpartymember: {
        params: [
            { name: 'partyid', type: ParamType.NUMBER },
            { name: 'type', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Party',
        syntax: 'getpartymember <party_id>{, <tipo>};',
        description: 'Preenche arrays com info dos membros. Tipo: 0=nomes, 1=charids, 2=accountids.',
        example: 'getpartymember getcharid(1), 0; // $@partymembername$[]'
    },
    getpartyleader: {
        params: [
            { name: 'partyid', type: ParamType.NUMBER },
            { name: 'type', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.ANY,
        category: 'Party',
        syntax: 'getpartyleader(<party_id>{, <tipo>})',
        description: 'Retorna info do líder da party. Tipo: 1=nome, 2=charid, 3=accountid.',
        example: 'mes "Líder: " + getpartyleader(getcharid(1), 1);'
    },
    is_party_leader: {
        params: [
            { name: 'partyid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Party',
        syntax: 'is_party_leader({<party_id>})',
        description: 'Verifica se o jogador é o líder da party. Retorna 1 se sim.',
        example: 'if (!is_party_leader()) { mes "Só o líder pode!"; end; }'
    },
    party_create: {
        params: [
            { name: 'name', type: ParamType.STRING },
            { name: 'charid', type: ParamType.NUMBER, optional: true },
            { name: 'itemshare', type: ParamType.NUMBER, optional: true },
            { name: 'itemtype', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Party',
        syntax: 'party_create("<nome>"{, <charid>, <item_share>, <item_type>})',
        description: 'Cria uma party. Retorna o party_id ou 0 se falhar.',
        example: 'set .@pid, party_create("Minha Party");'
    },
    party_destroy: {
        params: [
            { name: 'partyid', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Party',
        syntax: 'party_destroy(<party_id>)',
        description: 'Destrói uma party.',
        example: 'party_destroy getcharid(1);'
    },
    party_addmember: {
        params: [
            { name: 'partyid', type: ParamType.NUMBER },
            { name: 'charid', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Party',
        syntax: 'party_addmember(<party_id>, <char_id>)',
        description: 'Adiciona um membro à party.',
        example: 'party_addmember .@pid, getcharid(0);'
    },
    party_delmember: {
        params: [
            { name: 'charid', type: ParamType.NUMBER, optional: true },
            { name: 'partyid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Party',
        syntax: 'party_delmember({<char_id>{, <party_id>}})',
        description: 'Remove um membro da party.',
        example: 'party_delmember getcharid(0);'
    },

    // ========== Instance Commands ==========
    instance_create: {
        params: [
            { name: 'name', type: ParamType.STRING },
            { name: 'mode', type: ParamType.NUMBER, optional: true },
            { name: 'ownerid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Instance',
        syntax: 'instance_create("<nome>"{, <modo>, <owner_id>})',
        description: 'Cria uma instância. Modos: IM_PARTY, IM_GUILD, IM_CHAR.',
        example: 'set .@iid, instance_create("Endless Tower", IM_PARTY);'
    },
    instance_destroy: {
        params: [
            { name: 'instanceid', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Instance',
        syntax: 'instance_destroy{(<instance_id>)};',
        description: 'Destrói uma instância.',
        example: 'instance_destroy;'
    },
    instance_enter: {
        params: [
            { name: 'name', type: ParamType.STRING },
            { name: 'x', type: ParamType.NUMBER, optional: true },
            { name: 'y', type: ParamType.NUMBER, optional: true },
            { name: 'charid', type: ParamType.NUMBER, optional: true },
            { name: 'instanceid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Instance',
        syntax: 'instance_enter("<mapa>"{, <x>, <y>, <charid>, <instance_id>})',
        description: 'Entra em uma instância. Retorna código de erro.',
        example: 'instance_enter "1@tower";'
    },
    instance_mapname: {
        params: [
            { name: 'mapname', type: ParamType.STRING },
            { name: 'instanceid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.STRING,
        category: 'Instance',
        syntax: 'instance_mapname("<mapa_base>"{, <instance_id>})',
        description: 'Retorna o nome do mapa da instância.',
        example: 'set .@map$, instance_mapname("1@tower");'
    },
    instance_id: {
        params: [
            { name: 'mode', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Instance',
        syntax: 'instance_id({<modo>})',
        description: 'Retorna o ID da instância atual.',
        example: 'set .@iid, instance_id();'
    },
    instance_warpall: {
        params: [
            { name: 'mapname', type: ParamType.STRING },
            { name: 'x', type: ParamType.NUMBER },
            { name: 'y', type: ParamType.NUMBER },
            { name: 'instanceid', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Instance',
        syntax: 'instance_warpall "<mapa>", <x>, <y>{, <instance_id>};',
        description: 'Teleporta todos os jogadores da instância.',
        example: 'instance_warpall "1@tower", 50, 50;'
    },
    instance_announce: {
        params: [
            { name: 'instanceid', type: ParamType.NUMBER },
            { name: 'message', type: ParamType.STRING },
            { name: 'flag', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Instance',
        syntax: 'instance_announce <instance_id>, "<mensagem>", <flag>;',
        description: 'Envia anúncio para todos na instância.',
        example: 'instance_announce .@iid, "Boss spawnou!", bc_blue;'
    },
    instance_check_party: {
        params: [
            { name: 'partyid', type: ParamType.NUMBER },
            { name: 'amount', type: ParamType.NUMBER, optional: true },
            { name: 'min', type: ParamType.NUMBER, optional: true },
            { name: 'max', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Instance',
        syntax: 'instance_check_party(<party_id>{, <qtd>, <min_lv>, <max_lv>})',
        description: 'Verifica se a party atende requisitos para instância.',
        example: 'if (!instance_check_party(getcharid(1), 6)) end;'
    },

    // ========== Quest Commands ==========
    setquest: {
        params: [
            { name: 'questid', type: ParamType.NUMBER },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Quest',
        syntax: 'setquest <quest_id>{, <char_id>};',
        description: 'Adiciona uma quest ao jogador.',
        example: 'setquest 1001;'
    },
    completequest: {
        params: [
            { name: 'questid', type: ParamType.NUMBER },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Quest',
        syntax: 'completequest <quest_id>{, <char_id>};',
        description: 'Marca uma quest como completa.',
        example: 'completequest 1001;'
    },
    erasequest: {
        params: [
            { name: 'questid', type: ParamType.NUMBER },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Quest',
        syntax: 'erasequest <quest_id>{, <char_id>};',
        description: 'Remove uma quest do jogador.',
        example: 'erasequest 1001;'
    },
    changequest: {
        params: [
            { name: 'oldquestid', type: ParamType.NUMBER },
            { name: 'newquestid', type: ParamType.NUMBER },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Quest',
        syntax: 'changequest <quest_antiga>, <quest_nova>{, <char_id>};',
        description: 'Troca uma quest por outra.',
        example: 'changequest 1001, 1002;'
    },
    checkquest: {
        params: [
            { name: 'questid', type: ParamType.NUMBER },
            { name: 'type', type: ParamType.NUMBER, optional: true },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Quest',
        syntax: 'checkquest(<quest_id>{, <tipo>, <char_id>})',
        description: 'Verifica estado da quest. Tipos: 0=estado, 1=tempo, 2=hunt.',
        example: 'if (checkquest(1001) == 2) mes "Quest completa!";'
    },
    isbegin_quest: {
        params: [
            { name: 'questid', type: ParamType.NUMBER },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Quest',
        syntax: 'isbegin_quest(<quest_id>{, <char_id>})',
        description: 'Verifica se a quest está ativa (iniciada).',
        example: 'if (isbegin_quest(1001)) mes "Quest em andamento.";'
    },
    showevent: {
        params: [
            { name: 'icon', type: ParamType.NUMBER },
            { name: 'color', type: ParamType.NUMBER, optional: true },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Quest',
        syntax: 'showevent <ícone>{, <cor>, <char_id>};',
        description: 'Mostra ícone de quest no NPC (!, ?, etc.).',
        example: 'showevent QTYPE_QUEST, QMARK_YELLOW;'
    },

    // ========== Battleground Commands ==========
    waitingroom2bg: {
        params: [
            { name: 'mapname', type: ParamType.STRING },
            { name: 'x', type: ParamType.NUMBER },
            { name: 'y', type: ParamType.NUMBER },
            { name: 'quit_event', type: ParamType.STRING, optional: true },
            { name: 'death_event', type: ParamType.STRING, optional: true },
            { name: 'npcname', type: ParamType.STRING, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Battleground',
        syntax: 'waitingroom2bg("<mapa>", <x>, <y>{, "evento_sair", "evento_morte"});',
        description: 'Cria time de BG a partir de uma sala de espera.',
        example: 'set .@bgid1, waitingroom2bg("bat_a01", 50, 50);'
    },
    bg_create: {
        params: [
            { name: 'mapname', type: ParamType.STRING },
            { name: 'x', type: ParamType.NUMBER },
            { name: 'y', type: ParamType.NUMBER },
            { name: 'quit_event', type: ParamType.STRING, optional: true },
            { name: 'death_event', type: ParamType.STRING, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Battleground',
        syntax: 'bg_create("<mapa>", <x>, <y>{, "evento_sair", "evento_morte"})',
        description: 'Cria um novo time de battleground.',
        example: 'set .@bgid, bg_create("bat_a01", 50, 50);'
    },
    bg_join: {
        params: [
            { name: 'bgid', type: ParamType.NUMBER },
            { name: 'mapname', type: ParamType.STRING, optional: true },
            { name: 'x', type: ParamType.NUMBER, optional: true },
            { name: 'y', type: ParamType.NUMBER, optional: true },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Battleground',
        syntax: 'bg_join(<bg_id>{, "<mapa>", <x>, <y>, <char_id>})',
        description: 'Adiciona jogador a um time de BG.',
        example: 'bg_join .@bgid;'
    },
    bg_warp: {
        params: [
            { name: 'bgid', type: ParamType.NUMBER },
            { name: 'mapname', type: ParamType.STRING },
            { name: 'x', type: ParamType.NUMBER },
            { name: 'y', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Battleground',
        syntax: 'bg_warp <bg_id>, "<mapa>", <x>, <y>;',
        description: 'Teleporta todo o time de BG.',
        example: 'bg_warp .@bgid, "bat_a01", 150, 150;'
    },
    bg_leave: {
        params: [
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Battleground',
        syntax: 'bg_leave{(<char_id>)};',
        description: 'Remove jogador do time de BG.',
        example: 'bg_leave;'
    },
    bg_destroy: {
        params: [
            { name: 'bgid', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Battleground',
        syntax: 'bg_destroy <bg_id>;',
        description: 'Destrói um time de battleground.',
        example: 'bg_destroy .@bgid;'
    },
    bg_get_data: {
        params: [
            { name: 'bgid', type: ParamType.NUMBER },
            { name: 'type', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Battleground',
        syntax: 'bg_get_data(<bg_id>, <tipo>)',
        description: 'Obtém dados do BG. Tipos: 0=qtd membros.',
        example: 'set .@count, bg_get_data(.@bgid, 0);'
    },
    areapercentheal: {
        params: [
            { name: 'mapname', type: ParamType.STRING },
            { name: 'x1', type: ParamType.NUMBER },
            { name: 'y1', type: ParamType.NUMBER },
            { name: 'x2', type: ParamType.NUMBER },
            { name: 'y2', type: ParamType.NUMBER },
            { name: 'hp', type: ParamType.NUMBER },
            { name: 'sp', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Status',
        syntax: 'areapercentheal "<mapa>", <x1>, <y1>, <x2>, <y2>, <hp%>, <sp%>;',
        description: 'Cura em porcentagem todos na área.',
        example: 'areapercentheal "prontera", 140, 160, 170, 190, 100, 100;'
    },

    // ========== Conversion Functions ==========
    atoi: {
        params: [
            { name: 'string', type: ParamType.STRING }
        ],
        returns: ParamType.NUMBER,
        category: 'Conversão',
        syntax: 'atoi("<string>")',
        description: 'Converte string para número inteiro.',
        example: 'set .@num, atoi("123"); // 123'
    },
    axtoi: {
        params: [
            { name: 'string', type: ParamType.STRING }
        ],
        returns: ParamType.NUMBER,
        category: 'Conversão',
        syntax: 'axtoi("<string_hex>")',
        description: 'Converte string hexadecimal para número.',
        example: 'set .@num, axtoi("FF"); // 255'
    },
    strtol: {
        params: [
            { name: 'string', type: ParamType.STRING },
            { name: 'base', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Conversão',
        syntax: 'strtol("<string>", <base>)',
        description: 'Converte string para número com base especificada.',
        example: 'set .@num, strtol("1010", 2); // 10 (binário)'
    },
    md5: {
        params: [
            { name: 'value', type: ParamType.ANY }
        ],
        returns: ParamType.STRING,
        category: 'Conversão',
        syntax: 'md5(<valor>)',
        description: 'Retorna hash MD5 do valor.',
        example: 'set .@hash$, md5("senha123");'
    },

    // ========== SQL Commands ==========
    query_sql: {
        params: [
            { name: 'query', type: ParamType.STRING },
            { name: 'vars', type: ParamType.VARIABLE, variadic: true, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'SQL',
        syntax: 'query_sql("<query>"{, <vars>...})',
        description: 'Executa query SQL no banco principal.',
        example: 'query_sql "SELECT name FROM char WHERE char_id="+getcharid(0), .@name$;'
    },
    query_logsql: {
        params: [
            { name: 'query', type: ParamType.STRING },
            { name: 'vars', type: ParamType.VARIABLE, variadic: true, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'SQL',
        syntax: 'query_logsql("<query>"{, <vars>...})',
        description: 'Executa query SQL no banco de logs.',
        example: 'query_logsql "INSERT INTO custom_log VALUES(...);'
    },
    escape_sql: {
        params: [
            { name: 'string', type: ParamType.STRING }
        ],
        returns: ParamType.STRING,
        category: 'SQL',
        syntax: 'escape_sql("<string>")',
        description: 'Escapa caracteres especiais para SQL (previne injection).',
        example: 'set .@safe$, escape_sql(.@input$);'
    },

    // ========== Cell Commands ==========
    setcell: {
        params: [
            { name: 'mapname', type: ParamType.STRING },
            { name: 'x1', type: ParamType.NUMBER },
            { name: 'y1', type: ParamType.NUMBER },
            { name: 'x2', type: ParamType.NUMBER },
            { name: 'y2', type: ParamType.NUMBER },
            { name: 'type', type: ParamType.NUMBER },
            { name: 'flag', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Mapa',
        syntax: 'setcell "<mapa>", <x1>, <y1>, <x2>, <y2>, <tipo>, <flag>;',
        description: 'Define flags de células do mapa (bloqueio, etc.).',
        example: 'setcell "prontera", 150, 150, 160, 160, cell_walkable, 0;'
    },
    checkcell: {
        params: [
            { name: 'mapname', type: ParamType.STRING },
            { name: 'x', type: ParamType.NUMBER },
            { name: 'y', type: ParamType.NUMBER },
            { name: 'type', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Mapa',
        syntax: 'checkcell("<mapa>", <x>, <y>, <tipo>)',
        description: 'Verifica flag de uma célula do mapa.',
        example: 'if (checkcell("prontera", 155, 155, cell_walkable)) mes "OK";'
    },
    getfreecell: {
        params: [
            { name: 'mapname', type: ParamType.STRING },
            { name: 'xvar', type: ParamType.VARIABLE },
            { name: 'yvar', type: ParamType.VARIABLE },
            { name: 'x', type: ParamType.NUMBER, optional: true },
            { name: 'y', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Mapa',
        syntax: 'getfreecell "<mapa>", <var_x>, <var_y>{, <x>, <y>};',
        description: 'Encontra célula livre próxima (caminhável).',
        example: 'getfreecell "prontera", .@x, .@y, 150, 150;'
    },
    setwall: {
        params: [
            { name: 'mapname', type: ParamType.STRING },
            { name: 'x', type: ParamType.NUMBER },
            { name: 'y', type: ParamType.NUMBER },
            { name: 'size', type: ParamType.NUMBER },
            { name: 'dir', type: ParamType.NUMBER },
            { name: 'shootable', type: ParamType.NUMBER },
            { name: 'name', type: ParamType.STRING }
        ],
        returns: null,
        category: 'Mapa',
        syntax: 'setwall "<mapa>", <x>, <y>, <tamanho>, <dir>, <shootable>, "<nome>";',
        description: 'Cria uma parede invisível temporária.',
        example: 'setwall "prontera", 150, 150, 5, 0, 1, "minha_parede";'
    },
    delwall: {
        params: [
            { name: 'name', type: ParamType.STRING }
        ],
        returns: null,
        category: 'Mapa',
        syntax: 'delwall "<nome>";',
        description: 'Remove uma parede invisível pelo nome.',
        example: 'delwall "minha_parede";'
    },

    // ========== Time Commands ==========
    day: {
        params: [],
        returns: null,
        category: 'Tempo',
        syntax: 'day;',
        description: 'Define o servidor para modo dia.',
        example: 'day;'
    },
    night: {
        params: [],
        returns: null,
        category: 'Tempo',
        syntax: 'night;',
        description: 'Define o servidor para modo noite.',
        example: 'night;'
    },
    gettimestr: {
        params: [
            { name: 'format', type: ParamType.STRING },
            { name: 'length', type: ParamType.NUMBER },
            { name: 'time', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.STRING,
        category: 'Tempo',
        syntax: 'gettimestr("<formato>", <tamanho>{, <timestamp>})',
        description: 'Retorna string de data/hora formatada.',
        example: 'mes gettimestr("%Y-%m-%d", 21); // 2024-01-15'
    },

    // ========== Pet Commands ==========
    makepet: {
        params: [
            { name: 'petid', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Pet',
        syntax: 'makepet <pet_id>;',
        description: 'Cria um ovo de pet no inventário do jogador.',
        example: 'makepet 1002; // Ovo de Poring'
    },
    bpet: {
        params: [],
        returns: null,
        category: 'Pet',
        syntax: 'bpet;',
        description: 'Abre interface de eclosão de pet (incubadora).',
        example: 'bpet;'
    },
    birthpet: {
        params: [],
        returns: null,
        category: 'Pet',
        syntax: 'birthpet;',
        description: 'Alias para bpet (abre incubadora).',
        example: 'birthpet;'
    },
    pet: {
        params: [
            { name: 'itemid', type: ParamType.NUMBER, optional: true },
            { name: 'flag', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Pet',
        syntax: 'pet{(<item_id>{, <flag>})};',
        description: 'Inicia captura de pet (deve ter um monstro domável como alvo).',
        example: 'pet;'
    },
    catchpet: {
        params: [
            { name: 'itemid', type: ParamType.NUMBER, optional: true },
            { name: 'flag', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Pet',
        syntax: 'catchpet{(<item_id>{, <flag>})};',
        description: 'Alias para pet (captura de pet).',
        example: 'catchpet;'
    },
    getpetinfo: {
        params: [
            { name: 'type', type: ParamType.NUMBER },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.ANY,
        category: 'Pet',
        syntax: 'getpetinfo(<tipo>{, <char_id>})',
        description: 'Obtém informações do pet. Tipos: 0=id, 1=classe, 2=nome, etc.',
        example: 'mes "Pet: " + getpetinfo(2);'
    },
    petskillbonus: {
        params: [
            { name: 'bonustype', type: ParamType.NUMBER },
            { name: 'value', type: ParamType.NUMBER },
            { name: 'duration', type: ParamType.NUMBER },
            { name: 'delay', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Pet',
        syntax: 'petskillbonus <tipo_bonus>, <valor>, <duração>, <delay>;',
        description: 'Define bônus que o pet dá ao jogador.',
        example: 'petskillbonus bStr, 10, 10000, 50000;'
    },
    petrecovery: {
        params: [
            { name: 'statustype', type: ParamType.NUMBER },
            { name: 'delay', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Pet',
        syntax: 'petrecovery <tipo_status>, <delay>;',
        description: 'Define habilidade do pet de curar status negativo.',
        example: 'petrecovery SC_POISON, 5000;'
    },
    petloot: {
        params: [
            { name: 'maxitems', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Pet',
        syntax: 'petloot <max_itens>;',
        description: 'Habilidade do pet de coletar itens (loot).',
        example: 'petloot 10;'
    },

    // ========== Homunculus Commands ==========
    homevolution: {
        params: [],
        returns: null,
        category: 'Homunculus',
        syntax: 'homevolution;',
        description: 'Evolui o homunculus do jogador.',
        example: 'homevolution;'
    },
    morphembryo: {
        params: [],
        returns: ParamType.NUMBER,
        category: 'Homunculus',
        syntax: 'morphembryo()',
        description: 'Transforma homunculus em embrião (guarda no inventário).',
        example: 'morphembryo;'
    },
    hommutate: {
        params: [
            { name: 'id', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Homunculus',
        syntax: 'hommutate{(<id>)}',
        description: 'Muta homunculus para Homunculus S.',
        example: 'hommutate;'
    },
    checkhomcall: {
        params: [],
        returns: ParamType.NUMBER,
        category: 'Homunculus',
        syntax: 'checkhomcall()',
        description: 'Verifica estado do homunculus. 0=sem, 1=vivo, 2=morto.',
        example: 'if (checkhomcall() == 1) mes "Homunculus ativo!";'
    },
    gethominfo: {
        params: [
            { name: 'type', type: ParamType.NUMBER },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.ANY,
        category: 'Homunculus',
        syntax: 'gethominfo(<tipo>{, <char_id>})',
        description: 'Obtém informações do homunculus.',
        example: 'mes "Homun: " + gethominfo(0);'
    },
    homshuffle: {
        params: [],
        returns: null,
        category: 'Homunculus',
        syntax: 'homshuffle;',
        description: 'Recalcula os stats do homunculus.',
        example: 'homshuffle;'
    },

    // ========== Mercenary Commands ==========
    mercenary_create: {
        params: [
            { name: 'class', type: ParamType.NUMBER },
            { name: 'time', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Mercenário',
        syntax: 'mercenary_create <classe>, <tempo_ms>;',
        description: 'Cria um mercenário para o jogador.',
        example: 'mercenary_create 6017, 1800000; // Archer Merc 30min'
    },
    mercenary_delete: {
        params: [
            { name: 'charid', type: ParamType.NUMBER, optional: true },
            { name: 'reply', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Mercenário',
        syntax: 'mercenary_delete{(<char_id>{, <reply>})};',
        description: 'Remove o mercenário do jogador.',
        example: 'mercenary_delete;'
    },
    mercenary_heal: {
        params: [
            { name: 'hp', type: ParamType.NUMBER },
            { name: 'sp', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Mercenário',
        syntax: 'mercenary_heal <hp>, <sp>;',
        description: 'Cura HP/SP do mercenário.',
        example: 'mercenary_heal 1000, 100;'
    },
    getmercinfo: {
        params: [
            { name: 'type', type: ParamType.NUMBER },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.ANY,
        category: 'Mercenário',
        syntax: 'getmercinfo(<tipo>{, <char_id>})',
        description: 'Obtém informações do mercenário.',
        example: 'set .@faith, getmercinfo(5);'
    },

    // ========== Channel Commands ==========
    channel_create: {
        params: [
            { name: 'name', type: ParamType.STRING },
            { name: 'alias', type: ParamType.STRING },
            { name: 'password', type: ParamType.STRING, optional: true },
            { name: 'option', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Canal',
        syntax: 'channel_create("<nome>", "<alias>"{, "<senha>", <opção>})',
        description: 'Cria um canal de chat.',
        example: 'channel_create "#meucanal", "#MC", "", CHAN_OPT_ANNOUNCE_LEAVE;'
    },
    channel_join: {
        params: [
            { name: 'name', type: ParamType.STRING },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Canal',
        syntax: 'channel_join("<nome>"{, <char_id>})',
        description: 'Entra em um canal de chat.',
        example: 'channel_join "#meucanal";'
    },
    channel_setopt: {
        params: [
            { name: 'name', type: ParamType.STRING },
            { name: 'option', type: ParamType.NUMBER },
            { name: 'value', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Canal',
        syntax: 'channel_setopt("<nome>", <opção>, <valor>)',
        description: 'Define opção de um canal.',
        example: 'channel_setopt "#meucanal", CHAN_OPT_COLOR, 0xFF0000;'
    },
    channel_chat: {
        params: [
            { name: 'name', type: ParamType.STRING },
            { name: 'message', type: ParamType.STRING },
            { name: 'color', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Canal',
        syntax: 'channel_chat("<nome>", "<mensagem>"{, <cor>})',
        description: 'Envia mensagem para um canal.',
        example: 'channel_chat "#meucanal", "Evento iniciado!";'
    },
    channel_delete: {
        params: [
            { name: 'name', type: ParamType.STRING }
        ],
        returns: ParamType.NUMBER,
        category: 'Canal',
        syntax: 'channel_delete("<nome>")',
        description: 'Deleta um canal de chat.',
        example: 'channel_delete "#meucanal";'
    },

    // ========== Achievement Commands ==========
    achievementadd: {
        params: [
            { name: 'achievementid', type: ParamType.NUMBER },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Conquista',
        syntax: 'achievementadd(<achievement_id>{, <char_id>})',
        description: 'Adiciona uma conquista ao jogador.',
        example: 'achievementadd 240001;'
    },
    achievementremove: {
        params: [
            { name: 'achievementid', type: ParamType.NUMBER },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Conquista',
        syntax: 'achievementremove(<achievement_id>{, <char_id>})',
        description: 'Remove uma conquista do jogador.',
        example: 'achievementremove 240001;'
    },
    achievementcomplete: {
        params: [
            { name: 'achievementid', type: ParamType.NUMBER },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Conquista',
        syntax: 'achievementcomplete(<achievement_id>{, <char_id>})',
        description: 'Completa uma conquista (desbloqueia recompensas).',
        example: 'achievementcomplete 240001;'
    },
    achievementinfo: {
        params: [
            { name: 'achievementid', type: ParamType.NUMBER },
            { name: 'type', type: ParamType.NUMBER },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Conquista',
        syntax: 'achievementinfo(<achievement_id>, <tipo>{, <char_id>})',
        description: 'Obtém informações de uma conquista.',
        example: 'set .@progress, achievementinfo(240001, ACHIEVEINFO_COUNT1);'
    },

    // ========== Appearance ==========
    changelook: {
        params: [
            { name: 'type', type: ParamType.NUMBER },
            { name: 'value', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Aparência',
        syntax: 'changelook <tipo>, <valor>;',
        description: 'Muda aparência visual do jogador (cabelo, roupa, etc.).',
        example: 'changelook LOOK_HAIR, 5;'
    },
    getlook: {
        params: [
            { name: 'type', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Aparência',
        syntax: 'getlook(<tipo>)',
        description: 'Obtém valor de aparência do jogador.',
        example: 'set .@cabelo, getlook(LOOK_HAIR);'
    },
    nude: {
        params: [],
        returns: null,
        category: 'Aparência',
        syntax: 'nude;',
        description: 'Desequipa todos os itens do jogador.',
        example: 'nude; mes "Itens removidos!";'
    },
    hateffect: {
        params: [
            { name: 'effectid', type: ParamType.NUMBER },
            { name: 'state', type: ParamType.NUMBER },
            { name: 'targetid', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Aparência',
        syntax: 'hateffect <efeito_id>, <estado>{, <gid>};',
        description: 'Ativa/desativa efeito de chapéu (auras, etc.).',
        example: 'hateffect HAT_EF_AUTUMN_HEADBAND, true;'
    },
    has_hateffect: {
        params: [
            { name: 'effectid', type: ParamType.NUMBER },
            { name: 'gid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Aparência',
        syntax: 'has_hateffect(<efeito_id>{, <gid>})',
        description: 'Verifica se o efeito de chapéu está ativo.',
        example: 'if (has_hateffect(HAT_EF_AUTUMN_HEADBAND)) mes "Efeito ativo!";'
    },

    // ========== Player Actions ==========
    sit: {
        params: [],
        returns: null,
        category: 'Ações',
        syntax: 'sit;',
        description: 'Faz o jogador sentar.',
        example: 'sit;'
    },
    stand: {
        params: [],
        returns: null,
        category: 'Ações',
        syntax: 'stand;',
        description: 'Faz o jogador levantar.',
        example: 'stand;'
    },
    isdead: {
        params: [
            { name: 'accountid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Ações',
        syntax: 'isdead({<account_id>})',
        description: 'Verifica se o jogador está morto.',
        example: 'if (isdead()) { mes "Você está morto!"; end; }'
    },
    autoloot: {
        params: [
            { name: 'rate', type: ParamType.NUMBER, optional: true },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Ações',
        syntax: 'autoloot{(<taxa>{, <char_id>})}',
        description: 'Define taxa de autoloot do jogador.',
        example: 'autoloot 100; // 100% autoloot'
    },

    // ========== Waiting Room ==========
    waitingroom: {
        params: [
            { name: 'title', type: ParamType.STRING },
            { name: 'limit', type: ParamType.NUMBER },
            { name: 'event', type: ParamType.STRING, optional: true },
            { name: 'trigger', type: ParamType.NUMBER, optional: true },
            { name: 'minlv', type: ParamType.NUMBER, optional: true },
            { name: 'maxlv', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Sala de Espera',
        description: 'Cria uma sala de espera (chat room) no NPC.'
    },
    delwaitingroom: {
        params: [
            { name: 'npcname', type: ParamType.STRING, optional: true }
        ],
        returns: null,
        category: 'Sala de Espera',
        description: 'Remove a sala de espera do NPC.'
    },
    getwaitingroomstate: {
        params: [
            { name: 'type', type: ParamType.NUMBER },
            { name: 'npcname', type: ParamType.STRING, optional: true }
        ],
        returns: ParamType.ANY,
        category: 'Sala de Espera',
        description: 'Obtém estado da sala de espera. Tipos: 0=users, 1=max, 2=evento, etc.'
    },
    warpwaitingpc: {
        params: [
            { name: 'mapname', type: ParamType.STRING },
            { name: 'x', type: ParamType.NUMBER },
            { name: 'y', type: ParamType.NUMBER },
            { name: 'count', type: ParamType.NUMBER, optional: true },
            { name: 'npcname', type: ParamType.STRING, optional: true }
        ],
        returns: null,
        category: 'Sala de Espera',
        description: 'Teleporta jogadores da sala de espera para o destino.'
    },

    // ========== GM Commands ==========
    atcommand: {
        params: [
            { name: 'command', type: ParamType.STRING }
        ],
        returns: null,
        category: 'Comandos',
        description: 'Executa um @comando GM como se o jogador tivesse digitado.'
    },
    charcommand: {
        params: [
            { name: 'command', type: ParamType.STRING }
        ],
        returns: null,
        category: 'Comandos',
        description: 'Executa um #comando de personagem.'
    },
    bindatcmd: {
        params: [
            { name: 'command', type: ParamType.STRING },
            { name: 'event', type: ParamType.STRING },
            { name: 'level', type: ParamType.NUMBER, optional: true },
            { name: 'level2', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Comandos',
        description: 'Vincula um @comando personalizado a um evento do NPC.'
    },
    unbindatcmd: {
        params: [
            { name: 'command', type: ParamType.STRING }
        ],
        returns: null,
        category: 'Comandos',
        syntax: 'unbindatcmd "<comando>";',
        description: 'Remove vinculação de @comando de um NPC.',
        example: 'unbindatcmd "custom";'
    },

    // ========== WoE Commands ==========
    agitstart: {
        params: [],
        returns: null,
        category: 'WoE',
        syntax: 'agitstart;',
        description: 'Inicia a Guerra do Emperium (WoE 1).',
        example: 'agitstart;'
    },
    agitend: {
        params: [],
        returns: null,
        category: 'WoE',
        syntax: 'agitend;',
        description: 'Encerra a Guerra do Emperium (WoE 1).',
        example: 'agitend;'
    },
    agitstart2: {
        params: [],
        returns: null,
        category: 'WoE',
        syntax: 'agitstart2;',
        description: 'Inicia a Guerra do Emperium SE (WoE 2).',
        example: 'agitstart2;'
    },
    agitend2: {
        params: [],
        returns: null,
        category: 'WoE',
        syntax: 'agitend2;',
        description: 'Encerra a Guerra do Emperium SE (WoE 2).',
        example: 'agitend2;'
    },
    agitstart3: {
        params: [],
        returns: null,
        category: 'WoE',
        syntax: 'agitstart3;',
        description: 'Inicia a Guerra do Emperium TE (WoE 3).',
        example: 'agitstart3;'
    },
    agitend3: {
        params: [],
        returns: null,
        category: 'WoE',
        syntax: 'agitend3;',
        description: 'Encerra a Guerra do Emperium TE (WoE 3).',
        example: 'agitend3;'
    },
    gvgon: {
        params: [
            { name: 'mapname', type: ParamType.STRING }
        ],
        returns: null,
        category: 'WoE',
        syntax: 'gvgon "<mapa>";',
        description: 'Habilita GvG (ataque entre guildas) no mapa.',
        example: 'gvgon "prontera";'
    },
    gvgoff: {
        params: [
            { name: 'mapname', type: ParamType.STRING }
        ],
        returns: null,
        category: 'WoE',
        syntax: 'gvgoff "<mapa>";',
        description: 'Desabilita GvG no mapa.',
        example: 'gvgoff "prontera";'
    },

    // ========== Bonus Commands ==========
    bonus_script: {
        params: [
            { name: 'script', type: ParamType.STRING },
            { name: 'duration', type: ParamType.NUMBER },
            { name: 'flag', type: ParamType.NUMBER, optional: true },
            { name: 'type', type: ParamType.NUMBER, optional: true },
            { name: 'icon', type: ParamType.NUMBER, optional: true },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Bônus',
        syntax: 'bonus_script "<script>", <duração>{, <flag>, <tipo>, <ícone>};',
        description: 'Adiciona script de bônus temporário ao jogador.',
        example: 'bonus_script "{ bonus bStr, 10; }", 60000;'
    },
    bonus_script_clear: {
        params: [
            { name: 'flag', type: ParamType.NUMBER, optional: true },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Bônus',
        syntax: 'bonus_script_clear{(<flag>{, <char_id>})};',
        description: 'Remove scripts de bônus do jogador.',
        example: 'bonus_script_clear;'
    },
    autobonus: {
        params: [
            { name: 'script', type: ParamType.STRING },
            { name: 'rate', type: ParamType.NUMBER },
            { name: 'duration', type: ParamType.NUMBER },
            { name: 'flag', type: ParamType.NUMBER, optional: true },
            { name: 'otherscript', type: ParamType.STRING, optional: true }
        ],
        returns: null,
        category: 'Bônus',
        syntax: 'autobonus "<script>", <taxa>, <duração>{, <flag>};',
        description: 'Ativa bônus ao atacar (chance por hit).',
        example: 'autobonus "{ bonus bAtk, 50; }", 30, 5000;'
    },
    autobonus2: {
        params: [
            { name: 'script', type: ParamType.STRING },
            { name: 'rate', type: ParamType.NUMBER },
            { name: 'duration', type: ParamType.NUMBER },
            { name: 'flag', type: ParamType.NUMBER, optional: true },
            { name: 'otherscript', type: ParamType.STRING, optional: true }
        ],
        returns: null,
        category: 'Bônus',
        syntax: 'autobonus2 "<script>", <taxa>, <duração>{, <flag>};',
        description: 'Ativa bônus ao ser atingido (chance por hit).',
        example: 'autobonus2 "{ bonus bDef, 50; }", 30, 5000;'
    },
    autobonus3: {
        params: [
            { name: 'script', type: ParamType.STRING },
            { name: 'rate', type: ParamType.NUMBER },
            { name: 'duration', type: ParamType.NUMBER },
            { name: 'skillid', type: ParamType.ANY },
            { name: 'otherscript', type: ParamType.STRING, optional: true }
        ],
        returns: null,
        category: 'Bônus',
        syntax: 'autobonus3 "<script>", <taxa>, <duração>, <skill_id>;',
        description: 'Ativa bônus ao usar skill específica.',
        example: 'autobonus3 "{ bonus bMatk, 50; }", 100, 5000, "MG_FIREBOLT";'
    },

    // ========== Interface Commands ==========
    viewpoint: {
        params: [
            { name: 'action', type: ParamType.NUMBER },
            { name: 'x', type: ParamType.NUMBER },
            { name: 'y', type: ParamType.NUMBER },
            { name: 'id', type: ParamType.NUMBER },
            { name: 'color', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Interface',
        syntax: 'viewpoint <ação>, <x>, <y>, <id>, <cor>;',
        description: 'Mostra ponto de marcação no minimapa.',
        example: 'viewpoint 1, 150, 150, 1, 0xFF0000; // Marca vermelha'
    },
    navigateto: {
        params: [
            { name: 'mapname', type: ParamType.STRING },
            { name: 'x', type: ParamType.NUMBER, optional: true },
            { name: 'y', type: ParamType.NUMBER, optional: true },
            { name: 'flag', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Interface',
        syntax: 'navigateto "<mapa>"{, <x>, <y>, <flag>};',
        description: 'Abre navegação para o destino especificado.',
        example: 'navigateto "prontera", 156, 191;'
    },
    setdialogalign: {
        params: [
            { name: 'align', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Interface',
        syntax: 'setdialogalign <alinhamento>;',
        description: 'Define alinhamento do diálogo (0=esq, 1=centro, 2=dir).',
        example: 'setdialogalign 1; // Centralizado'
    },
    setdialogsize: {
        params: [
            { name: 'width', type: ParamType.NUMBER },
            { name: 'height', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Interface',
        syntax: 'setdialogsize <largura>, <altura>;',
        description: 'Define tamanho da janela de diálogo.',
        example: 'setdialogsize 400, 300;'
    },
    setdialogpos: {
        params: [
            { name: 'x', type: ParamType.NUMBER },
            { name: 'y', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Interface',
        syntax: 'setdialogpos <x>, <y>;',
        description: 'Define posição da janela de diálogo.',
        example: 'setdialogpos 100, 100;'
    },
    openbank: {
        params: [],
        returns: null,
        category: 'Interface',
        syntax: 'openbank;',
        description: 'Abre a interface do banco.',
        example: 'openbank;'
    },
    openmail: {
        params: [],
        returns: null,
        category: 'Interface',
        syntax: 'openmail;',
        description: 'Abre a interface de correio (mail).',
        example: 'openmail;'
    },
    openauction: {
        params: [],
        returns: null,
        category: 'Interface',
        syntax: 'openauction;',
        description: 'Abre a interface de leilão.',
        example: 'openauction;'
    },
    opendressroom: {
        params: [
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Interface',
        syntax: 'opendressroom{(<char_id>)};',
        description: 'Abre a sala de vestuário (preview de equipamentos).',
        example: 'opendressroom;'
    },
    openstylist: {
        params: [],
        returns: null,
        category: 'Interface',
        syntax: 'openstylist;',
        description: 'Abre a interface do estilista.',
        example: 'openstylist;'
    },

    // ========== Clan Commands ==========
    clan_join: {
        params: [
            { name: 'clanid', type: ParamType.NUMBER },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Clã',
        syntax: 'clan_join(<clan_id>{, <char_id>})',
        description: 'Faz o jogador entrar em um clã.',
        example: 'clan_join 1;'
    },
    clan_leave: {
        params: [
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Clã',
        syntax: 'clan_leave({<char_id>})',
        description: 'Faz o jogador sair do clã.',
        example: 'clan_leave;'
    },

    // ========== Fame Commands ==========
    addfame: {
        params: [
            { name: 'amount', type: ParamType.NUMBER },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Fama',
        syntax: 'addfame <quantidade>{, <char_id>};',
        description: 'Adiciona pontos de fama ao jogador.',
        example: 'addfame 100;'
    },
    getfame: {
        params: [
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Fama',
        syntax: 'getfame({<char_id>})',
        description: 'Obtém pontos de fama do jogador.',
        example: 'mes "Fama: " + getfame();'
    },
    getfamerank: {
        params: [
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Fama',
        syntax: 'getfamerank({<char_id>})',
        description: 'Obtém ranking de fama do jogador.',
        example: 'mes "Rank: " + getfamerank();'
    },

    // ========== Math Extended ==========
    distance: {
        params: [
            { name: 'x0', type: ParamType.NUMBER },
            { name: 'y0', type: ParamType.NUMBER },
            { name: 'x1', type: ParamType.NUMBER },
            { name: 'y1', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Matemática',
        syntax: 'distance(<x1>, <y1>, <x2>, <y2>)',
        description: 'Calcula a distância entre dois pontos.',
        example: 'set .@dist, distance(100, 100, 150, 150);'
    },
    minimum: {
        params: [
            { name: 'values', type: ParamType.NUMBER, variadic: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Matemática',
        syntax: 'minimum(<valor1>, <valor2>, ...)',
        description: 'Retorna o menor valor entre os argumentos.',
        example: 'set .@min, minimum(10, 5, 20); // 5'
    },
    maximum: {
        params: [
            { name: 'values', type: ParamType.NUMBER, variadic: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Matemática',
        syntax: 'maximum(<valor1>, <valor2>, ...)',
        description: 'Retorna o maior valor entre os argumentos.',
        example: 'set .@max, maximum(10, 5, 20); // 20'
    },
    cap_value: {
        params: [
            { name: 'number', type: ParamType.NUMBER },
            { name: 'min', type: ParamType.NUMBER },
            { name: 'max', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Matemática',
        syntax: 'cap_value(<número>, <min>, <max>)',
        description: 'Limita um valor entre mínimo e máximo.',
        example: 'set .@val, cap_value(.@input, 0, 100);'
    },
    round: {
        params: [
            { name: 'number', type: ParamType.NUMBER },
            { name: 'precision', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Matemática',
        syntax: 'round(<número>, <precisão>)',
        description: 'Arredonda número para a precisão especificada.',
        example: 'set .@val, round(3.456, 2); // 3.46'
    },
    ceil: {
        params: [
            { name: 'number', type: ParamType.NUMBER },
            { name: 'precision', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Matemática',
        syntax: 'ceil(<número>, <precisão>)',
        description: 'Arredonda número para cima.',
        example: 'set .@val, ceil(3.1, 0); // 4'
    },
    floor: {
        params: [
            { name: 'number', type: ParamType.NUMBER },
            { name: 'precision', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Matemática',
        syntax: 'floor(<número>, <precisão>)',
        description: 'Arredonda número para baixo.',
        example: 'set .@val, floor(3.9, 0); // 3'
    },

    // ========== String Extended ==========
    strcmp: {
        params: [
            { name: 'string1', type: ParamType.STRING },
            { name: 'string2', type: ParamType.STRING }
        ],
        returns: ParamType.NUMBER,
        category: 'String',
        syntax: 'strcmp("<str1>", "<str2>")',
        description: 'Compara duas strings. Retorna 0 se iguais.',
        example: 'if (!strcmp(.@input$, "sim")) mes "OK!";'
    },
    charisalpha: {
        params: [
            { name: 'string', type: ParamType.STRING },
            { name: 'position', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'String',
        syntax: 'charisalpha("<string>", <posição>)',
        description: 'Verifica se o caractere na posição é uma letra.',
        example: 'if (charisalpha("abc", 0)) mes "É letra!";'
    },
    setchar: {
        params: [
            { name: 'string', type: ParamType.STRING },
            { name: 'char', type: ParamType.STRING },
            { name: 'index', type: ParamType.NUMBER }
        ],
        returns: ParamType.STRING,
        category: 'String',
        syntax: 'setchar("<string>", "<char>", <índice>)',
        description: 'Substitui caractere na posição especificada.',
        example: 'set .@str$, setchar("abc", "X", 1); // aXc'
    },
    insertchar: {
        params: [
            { name: 'string', type: ParamType.STRING },
            { name: 'char', type: ParamType.STRING },
            { name: 'index', type: ParamType.NUMBER }
        ],
        returns: ParamType.STRING,
        category: 'String',
        syntax: 'insertchar("<string>", "<char>", <índice>)',
        description: 'Insere caractere na posição especificada.',
        example: 'set .@str$, insertchar("abc", "X", 1); // aXbc'
    },
    delchar: {
        params: [
            { name: 'string', type: ParamType.STRING },
            { name: 'index', type: ParamType.NUMBER }
        ],
        returns: ParamType.STRING,
        category: 'String',
        syntax: 'delchar("<string>", <índice>)',
        description: 'Remove caractere na posição especificada.',
        example: 'set .@str$, delchar("abc", 1); // ac'
    },
    charisupper: {
        params: [
            { name: 'string', type: ParamType.STRING },
            { name: 'index', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'String',
        syntax: 'charisupper("<string>", <índice>)',
        description: 'Verifica se o caractere é maiúsculo.',
        example: 'if (charisupper("Abc", 0)) mes "Maiúscula!";'
    },
    charislower: {
        params: [
            { name: 'string', type: ParamType.STRING },
            { name: 'index', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'String',
        syntax: 'charislower("<string>", <índice>)',
        description: 'Verifica se o caractere é minúsculo.',
        example: 'if (charislower("abc", 0)) mes "Minúscula!";'
    },
    strpos: {
        params: [
            { name: 'haystack', type: ParamType.STRING },
            { name: 'needle', type: ParamType.STRING },
            { name: 'offset', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'String',
        syntax: 'strpos("<string>", "<busca>"{, <offset>})',
        description: 'Encontra posição de substring. Retorna -1 se não encontrar.',
        example: 'set .@pos, strpos("hello world", "world"); // 6'
    },
    sscanf: {
        params: [
            { name: 'string', type: ParamType.STRING },
            { name: 'format', type: ParamType.STRING },
            { name: 'vars', type: ParamType.VARIABLE, variadic: true }
        ],
        returns: ParamType.NUMBER,
        category: 'String',
        syntax: 'sscanf("<string>", "<formato>", <vars>...)',
        description: 'Analisa string usando formato e extrai valores.',
        example: 'sscanf "10:20", "%d:%d", .@x, .@y;'
    },

    // ========== NPC Movement ==========
    npcwalkto: {
        params: [
            { name: 'x', type: ParamType.NUMBER },
            { name: 'y', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'NPC',
        syntax: 'npcwalkto <x>, <y>;',
        description: 'Faz o NPC caminhar até a posição.',
        example: 'npcwalkto 150, 150;'
    },
    npcstop: {
        params: [],
        returns: null,
        category: 'NPC',
        syntax: 'npcstop;',
        description: 'Para o movimento do NPC.',
        example: 'npcstop;'
    },
    npcspeed: {
        params: [
            { name: 'speed', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'NPC',
        syntax: 'npcspeed <velocidade>;',
        description: 'Define a velocidade de movimento do NPC.',
        example: 'npcspeed 150; // Mais lento'
    },

    // ========== Item Link ==========
    itemlink: {
        params: [
            { name: 'itemid', type: ParamType.NUMBER },
            { name: 'refine', type: ParamType.NUMBER, optional: true },
            { name: 'card1', type: ParamType.NUMBER, optional: true },
            { name: 'card2', type: ParamType.NUMBER, optional: true },
            { name: 'card3', type: ParamType.NUMBER, optional: true },
            { name: 'card4', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.STRING,
        category: 'Item',
        syntax: 'itemlink(<item_id>{, <refine>, <card1-4>})',
        description: 'Cria link de item clicável (para chat).',
        example: 'mes itemlink(1201, 10);'
    },
    mesitemlink: {
        params: [
            { name: 'itemid', type: ParamType.NUMBER },
            { name: 'usebrackets', type: ParamType.NUMBER, optional: true },
            { name: 'displayname', type: ParamType.STRING, optional: true }
        ],
        returns: ParamType.STRING,
        category: 'Item',
        syntax: 'mesitemlink(<item_id>{, <colchetes>, "<nome>"})',
        description: 'Cria link de item para uso em mes/npctalk.',
        example: 'mes "Você precisa de " + mesitemlink(501) + ".";'
    },

    // ========== NPC Shop Extended ==========
    callshop: {
        params: [
            { name: 'npcname', type: ParamType.STRING },
            { name: 'type', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Loja',
        syntax: 'callshop "<npc>"{, <tipo>};',
        description: 'Abre a loja de um NPC. Tipos: 0=compra, 1=venda, 2=ambos.',
        example: 'callshop "Tool Dealer", 0;'
    },
    npcshopitem: {
        params: [
            { name: 'npcname', type: ParamType.STRING },
            { name: 'itemid', type: ParamType.NUMBER },
            { name: 'price', type: ParamType.NUMBER, variadic: true }
        ],
        returns: null,
        category: 'Loja',
        syntax: 'npcshopitem "<npc>", <item>, <preço>, ...;',
        description: 'Redefine itens da loja.',
        example: 'npcshopitem "MyShop", 501, 100, 502, 200;'
    },
    npcshopadditem: {
        params: [
            { name: 'npcname', type: ParamType.STRING },
            { name: 'itemid', type: ParamType.NUMBER },
            { name: 'price', type: ParamType.NUMBER, variadic: true }
        ],
        returns: null,
        category: 'Loja',
        syntax: 'npcshopadditem "<npc>", <item>, <preço>, ...;',
        description: 'Adiciona itens à loja.',
        example: 'npcshopadditem "MyShop", 503, 500;'
    },
    npcshopdelitem: {
        params: [
            { name: 'npcname', type: ParamType.STRING },
            { name: 'itemid', type: ParamType.NUMBER, variadic: true }
        ],
        returns: null,
        category: 'Loja',
        syntax: 'npcshopdelitem "<npc>", <item>, ...;',
        description: 'Remove itens da loja.',
        example: 'npcshopdelitem "MyShop", 501, 502;'
    },
    npcshopattach: {
        params: [
            { name: 'npcname', type: ParamType.STRING },
            { name: 'flag', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Loja',
        syntax: 'npcshopattach("<npc>"{, <flag>})',
        description: 'Vincula eventos OnBuyItem/OnSellItem à loja.',
        example: 'npcshopattach "MyShop";'
    },

    freeloop: {
        params: [
            { name: 'enable', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Debug',
        syntax: 'freeloop(<habilitar>);',
        description: 'Habilita/desabilita verificação de loop infinito.',
        example: 'freeloop(1); // Permite loops grandes'
    },

    // ========== Timer Extended ==========
    attachnpctimer: {
        params: [
            { name: 'charname', type: ParamType.STRING, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Timer',
        syntax: 'attachnpctimer{("<nome_char>")};',
        description: 'Vincula timer do NPC ao jogador (para eventos OnTimer).',
        example: 'attachnpctimer;'
    },

    // ========== NPC Display ==========
    setnpcdisplay: {
        params: [
            { name: 'npcname', type: ParamType.STRING },
            { name: 'name', type: ParamType.STRING, optional: true },
            { name: 'class', type: ParamType.NUMBER, optional: true },
            { name: 'size', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'NPC',
        syntax: 'setnpcdisplay("<npc>"{, "<nome>", <classe>, <tamanho>})',
        description: 'Altera aparência do NPC (nome, sprite, tamanho).',
        example: 'setnpcdisplay "GuardNPC", "Guardião", 1002;'
    },

    // ========== Random Options ==========
    getrandomoptinfo: {
        params: [
            { name: 'type', type: ParamType.NUMBER }
        ],
        returns: ParamType.ANY,
        category: 'Opções Aleatórias',
        description: 'Obtém informações de opção aleatória do item.'
    },
    getequiprandomoption: {
        params: [
            { name: 'slot', type: ParamType.NUMBER },
            { name: 'index', type: ParamType.NUMBER },
            { name: 'type', type: ParamType.NUMBER },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.ANY,
        category: 'Opções Aleatórias',
        description: 'Obtém opção aleatória de um equipamento.'
    },
    setrandomoption: {
        params: [
            { name: 'slot', type: ParamType.NUMBER },
            { name: 'index', type: ParamType.NUMBER },
            { name: 'id', type: ParamType.NUMBER },
            { name: 'value', type: ParamType.NUMBER },
            { name: 'param', type: ParamType.NUMBER },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Opções Aleatórias',
        description: 'Define opção aleatória em um equipamento.'
    },
    randomoptgroup: {
        params: [
            { name: 'groupid', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Opções Aleatórias',
        description: 'Preenche arrays com grupo de opções aleatórias.'
    },

    // ========== User/Area ==========
    getusers: {
        params: [
            { name: 'type', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Área',
        description: 'Obtém contagem de usuários. Tipos: 0=mapa, 1=servidor.'
    },
    kick: {
        params: [
            { name: 'charname', type: ParamType.STRING }
        ],
        returns: null,
        category: 'Jogador',
        syntax: 'kick "<nome>";',
        description: 'Desconecta o jogador do servidor.',
        example: 'kick strcharinfo(0);'
    },
    areaannounce: {
        params: [
            { name: 'mapname', type: ParamType.STRING },
            { name: 'x1', type: ParamType.NUMBER },
            { name: 'y1', type: ParamType.NUMBER },
            { name: 'x2', type: ParamType.NUMBER },
            { name: 'y2', type: ParamType.NUMBER },
            { name: 'message', type: ParamType.STRING },
            { name: 'flag', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Anúncio',
        description: 'Faz anúncio para jogadores em uma área específica.'
    },

    // ========== Additional Commands ==========
    showscript: {
        params: [
            { name: 'message', type: ParamType.STRING },
            { name: 'gid', type: ParamType.NUMBER, optional: true },
            { name: 'flag', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Interface',
        description: 'Mostra mensagem acima da unidade (como diálogo de skill).'
    },
    cmdothernpc: {
        params: [
            { name: 'npcname', type: ParamType.STRING },
            { name: 'command', type: ParamType.STRING }
        ],
        returns: null,
        category: 'NPC',
        description: 'Executa um comando de script em outro NPC.'
    },
    getelementofarray: {
        params: [
            { name: 'array', type: ParamType.VARIABLE },
            { name: 'index', type: ParamType.NUMBER }
        ],
        returns: ParamType.ANY,
        category: 'Array',
        description: 'Obtém elemento de um array pelo índice.'
    },
    readbook: {
        params: [
            { name: 'bookid', type: ParamType.NUMBER },
            { name: 'page', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Interface',
        description: 'Abre um livro em uma página específica.'
    },
    questinfo: {
        params: [
            { name: 'icon', type: ParamType.NUMBER },
            { name: 'color', type: ParamType.NUMBER, optional: true },
            { name: 'condition', type: ParamType.STRING, optional: true }
        ],
        returns: null,
        category: 'Quest',
        description: 'Define ícone de quest acima do NPC.'
    },
    getvar: {
        params: [
            { name: 'variable', type: ParamType.VARIABLE },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.ANY,
        category: 'Variáveis',
        description: 'Obtém valor de uma variável.'
    },

    // ========== Missing Commands - Control Flow ==========
    'goto': {
        params: [
            { name: 'label', type: ParamType.LABEL }
        ],
        returns: null,
        category: 'Fluxo',
        description: 'Pula para um label.'
    },
    'return': {
        params: [
            { name: 'value', type: ParamType.ANY, optional: true }
        ],
        returns: null,
        category: 'Fluxo',
        description: 'Retorna de uma função/subrotina.'
    },

    // ========== Missing Commands - Instance ==========
    getinstancevar: {
        params: [
            { name: 'variable', type: ParamType.VARIABLE },
            { name: 'instanceid', type: ParamType.NUMBER }
        ],
        returns: ParamType.ANY,
        category: 'Instance',
        description: 'Obtém variável de instância.'
    },
    setinstancevar: {
        params: [
            { name: 'variable', type: ParamType.VARIABLE },
            { name: 'value', type: ParamType.ANY },
            { name: 'instanceid', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Instance',
        description: 'Define variável de instância.'
    },
    instance_npcname: {
        params: [
            { name: 'npcname', type: ParamType.STRING },
            { name: 'instanceid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.STRING,
        category: 'Instance',
        description: 'Obtém nome do NPC na instância.'
    },
    instance_check_guild: {
        params: [
            { name: 'guildid', type: ParamType.NUMBER },
            { name: 'amount', type: ParamType.NUMBER, optional: true },
            { name: 'min', type: ParamType.NUMBER, optional: true },
            { name: 'max', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Instance',
        description: 'Verifica guild para requisitos de instância.'
    },
    instance_check_clan: {
        params: [
            { name: 'clanid', type: ParamType.NUMBER },
            { name: 'amount', type: ParamType.NUMBER, optional: true },
            { name: 'min', type: ParamType.NUMBER, optional: true },
            { name: 'max', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Instance',
        description: 'Verifica clã para requisitos de instância.'
    },
    instance_info: {
        params: [
            { name: 'name', type: ParamType.STRING },
            { name: 'type', type: ParamType.NUMBER },
            { name: 'index', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.ANY,
        category: 'Instance',
        description: 'Obtém informações do banco de dados da instância.'
    },
    instance_live_info: {
        params: [
            { name: 'type', type: ParamType.NUMBER },
            { name: 'instanceid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.ANY,
        category: 'Instance',
        description: 'Obtém informações da instância ativa.'
    },
    instance_list: {
        params: [
            { name: 'mapname', type: ParamType.STRING },
            { name: 'mode', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Instance',
        description: 'Lista IDs de instâncias ativas.'
    },

    // ========== Missing Commands - Status ==========
    getscrate: {
        params: [
            { name: 'type', type: ParamType.NUMBER },
            { name: 'rate', type: ParamType.NUMBER },
            { name: 'gid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Status',
        description: 'Obtém taxa de mudança de status.'
    },
    healap: {
        params: [
            { name: 'ap', type: ParamType.NUMBER },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Status',
        description: 'Cura AP (Activity Points).'
    },

    // ========== Missing Commands - Warp ==========
    warppartner: {
        params: [
            { name: 'mapname', type: ParamType.STRING },
            { name: 'x', type: ParamType.NUMBER },
            { name: 'y', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Teleporte',
        description: 'Teleporta o parceiro de casamento.'
    },

    // ========== Missing Commands - Items Extended ==========
    getitembound2: {
        params: [
            { name: 'itemid', type: ParamType.NUMBER },
            { name: 'amount', type: ParamType.NUMBER },
            { name: 'identify', type: ParamType.NUMBER },
            { name: 'refine', type: ParamType.NUMBER },
            { name: 'attribute', type: ParamType.NUMBER },
            { name: 'card1', type: ParamType.NUMBER },
            { name: 'card2', type: ParamType.NUMBER },
            { name: 'card3', type: ParamType.NUMBER },
            { name: 'card4', type: ParamType.NUMBER },
            { name: 'boundtype', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Item',
        description: 'Dá item vinculado customizado ao jogador.'
    },
    getitembound3: {
        params: [
            { name: 'itemid', type: ParamType.NUMBER },
            { name: 'amount', type: ParamType.NUMBER },
            { name: 'identify', type: ParamType.NUMBER },
            { name: 'refine', type: ParamType.NUMBER },
            { name: 'attribute', type: ParamType.NUMBER },
            { name: 'card1', type: ParamType.NUMBER },
            { name: 'card2', type: ParamType.NUMBER },
            { name: 'card3', type: ParamType.NUMBER },
            { name: 'card4', type: ParamType.NUMBER },
            { name: 'boundtype', type: ParamType.NUMBER },
            { name: 'optids', type: ParamType.VARIABLE },
            { name: 'optvals', type: ParamType.VARIABLE },
            { name: 'optparams', type: ParamType.VARIABLE }
        ],
        returns: null,
        category: 'Item',
        description: 'Dá item vinculado com opções aleatórias.'
    },
    rentitem2: {
        params: [
            { name: 'itemid', type: ParamType.NUMBER },
            { name: 'time', type: ParamType.NUMBER },
            { name: 'identify', type: ParamType.NUMBER },
            { name: 'refine', type: ParamType.NUMBER },
            { name: 'attribute', type: ParamType.NUMBER },
            { name: 'card1', type: ParamType.NUMBER },
            { name: 'card2', type: ParamType.NUMBER },
            { name: 'card3', type: ParamType.NUMBER },
            { name: 'card4', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Item',
        description: 'Dá item de aluguel customizado.'
    },
    rentitem3: {
        params: [
            { name: 'itemid', type: ParamType.NUMBER },
            { name: 'time', type: ParamType.NUMBER },
            { name: 'identify', type: ParamType.NUMBER },
            { name: 'refine', type: ParamType.NUMBER },
            { name: 'attribute', type: ParamType.NUMBER },
            { name: 'card1', type: ParamType.NUMBER },
            { name: 'card2', type: ParamType.NUMBER },
            { name: 'card3', type: ParamType.NUMBER },
            { name: 'card4', type: ParamType.NUMBER },
            { name: 'optids', type: ParamType.VARIABLE },
            { name: 'optvals', type: ParamType.VARIABLE },
            { name: 'optparams', type: ParamType.VARIABLE }
        ],
        returns: null,
        category: 'Item',
        description: 'Dá item de aluguel com opções aleatórias.'
    },
    makeitem2: {
        params: [
            { name: 'itemid', type: ParamType.NUMBER },
            { name: 'amount', type: ParamType.NUMBER },
            { name: 'mapname', type: ParamType.STRING },
            { name: 'x', type: ParamType.NUMBER },
            { name: 'y', type: ParamType.NUMBER },
            { name: 'identify', type: ParamType.NUMBER },
            { name: 'refine', type: ParamType.NUMBER },
            { name: 'attribute', type: ParamType.NUMBER },
            { name: 'card1', type: ParamType.NUMBER },
            { name: 'card2', type: ParamType.NUMBER },
            { name: 'card3', type: ParamType.NUMBER },
            { name: 'card4', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Item',
        description: 'Cria item customizado no chão.'
    },
    makeitem3: {
        params: [
            { name: 'itemid', type: ParamType.NUMBER },
            { name: 'amount', type: ParamType.NUMBER },
            { name: 'mapname', type: ParamType.STRING },
            { name: 'x', type: ParamType.NUMBER },
            { name: 'y', type: ParamType.NUMBER },
            { name: 'identify', type: ParamType.NUMBER },
            { name: 'refine', type: ParamType.NUMBER },
            { name: 'attribute', type: ParamType.NUMBER },
            { name: 'card1', type: ParamType.NUMBER },
            { name: 'card2', type: ParamType.NUMBER },
            { name: 'card3', type: ParamType.NUMBER },
            { name: 'card4', type: ParamType.NUMBER },
            { name: 'optids', type: ParamType.VARIABLE },
            { name: 'optvals', type: ParamType.VARIABLE },
            { name: 'optparams', type: ParamType.VARIABLE }
        ],
        returns: null,
        category: 'Item',
        description: 'Cria item com opções aleatórias no chão.'
    },
    produce: {
        params: [
            { name: 'itemLevel', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Produção',
        syntax: 'produce <item level>;',
        description: 'Abre a janela de criação (craft) para o nível de item informado.'
    },
    countbound: {
        params: [
            { name: 'boundtype', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Item',
        description: 'Conta itens vinculados no inventário.'
    },
    cartcountitem: {
        params: [
            { name: 'itemid', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Item',
        description: 'Conta itens no carrinho.'
    },
    storagecountitem: {
        params: [
            { name: 'itemid', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Item',
        description: 'Conta itens no armazém.'
    },
    guildstoragecountitem: {
        params: [
            { name: 'itemid', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Item',
        description: 'Conta itens no armazém da guilda.'
    },
    // ========== Missing Commands - Equipment ==========
    getequiptradability: {
        params: [
            { name: 'slot', type: ParamType.NUMBER },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Equipamento',
        syntax: 'getequiptradability(<equipment slot>{,<char id>});',
        description: 'Retorna 1 se o item no slot é negociável, 0 caso contrário.'
    },
    getequiprefinecost: {
        params: [
            { name: 'slot', type: ParamType.NUMBER },
            { name: 'type', type: ParamType.NUMBER },
            { name: 'info', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Equipamento',
        description: 'Obtém custo de refino do equipamento.'
    },
    getequipuniqueid: {
        params: [
            { name: 'slot', type: ParamType.NUMBER }
        ],
        returns: ParamType.STRING,
        category: 'Equipamento',
        description: 'Obtém ID único do equipamento.'
    },
    mesitemicon: {
        params: [
            { name: 'itemid', type: ParamType.NUMBER },
            { name: 'displayname', type: ParamType.STRING, optional: true }
        ],
        returns: ParamType.STRING,
        category: 'Diálogo',
        description: 'Cria ícone de item para exibir no mes.'
    },

    // ========== Missing Commands - Jobs ==========
    roclass: {
        params: [
            { name: 'eaclass', type: ParamType.NUMBER },
            { name: 'gender', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Classe',
        description: 'Converte classe eAthena para ID de classe RO.'
    },
    eaclass: {
        params: [
            { name: 'jobid', type: ParamType.NUMBER, optional: true },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Classe',
        description: 'Obtém número de classe eAthena.'
    },
    setlook: {
        params: [
            { name: 'type', type: ParamType.NUMBER },
            { name: 'value', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Aparência',
        description: 'Define aparência do jogador (alias para changelook).'
    },

    strnpcinfo: {
        params: [
            { name: 'type', type: ParamType.NUMBER }
        ],
        returns: ParamType.STRING,
        category: 'NPC',
        description: 'Obtém informações de string do NPC. 0=nome, 1=exibição, 3=mapa.'
    },
    rid2name: {
        params: [
            { name: 'rid', type: ParamType.NUMBER }
        ],
        returns: ParamType.STRING,
        category: 'Jogador',
        description: 'Converte RID para nome do personagem.'
    },
    isloggedin: {
        params: [
            { name: 'accountid', type: ParamType.NUMBER },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Jogador',
        description: 'Verifica se jogador está online.'
    },
    addrid: {
        params: [
            { name: 'type', type: ParamType.NUMBER },
            { name: 'flag', type: ParamType.NUMBER, optional: true },
            { name: 'value', type: ParamType.ANY, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Jogador',
        description: 'Adiciona jogadores por tipo para execução em lote.'
    },
    getgroupid: {
        params: [],
        returns: ParamType.NUMBER,
        category: 'Jogador',
        description: 'Obtém ID do grupo de permissões do jogador.'
    },
    getgmlevel: {
        params: [],
        returns: ParamType.NUMBER,
        category: 'Jogador',
        description: 'Obtém nível GM do jogador.'
    },
    setbattleflag: {
        params: [
            { name: 'flag', type: ParamType.STRING },
            { name: 'value', type: ParamType.ANY }
        ],
        returns: null,
        category: 'Sistema',
        description: 'Define uma flag de batalha em tempo real.'
    },
    getbattleflag: {
        params: [
            { name: 'flag', type: ParamType.STRING }
        ],
        returns: ParamType.ANY,
        category: 'Sistema',
        description: 'Obtém valor de uma flag de batalha.'
    },

    getguildmember: {
        params: [
            { name: 'guildid', type: ParamType.NUMBER },
            { name: 'type', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Guilda',
        description: 'Obtém informações dos membros da guilda.'
    },
    requestguildinfo: {
        params: [
            { name: 'guildid', type: ParamType.NUMBER },
            { name: 'event', type: ParamType.STRING, optional: true }
        ],
        returns: null,
        category: 'Guilda',
        description: 'Solicita informações da guilda de forma assíncrona.'
    },
    flagemblem: {
        params: [
            { name: 'guildid', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Guilda',
        description: 'Atualiza emblema da guilda na bandeira.'
    },

    // ========== Missing Commands - Pet ==========
    petskillsupport: {
        params: [
            { name: 'skillid', type: ParamType.ANY },
            { name: 'level', type: ParamType.NUMBER },
            { name: 'delay', type: ParamType.NUMBER },
            { name: 'hp', type: ParamType.NUMBER },
            { name: 'sp', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Pet',
        description: 'Pet usa skill de suporte automaticamente.'
    },
    petskillattack: {
        params: [
            { name: 'skillid', type: ParamType.ANY },
            { name: 'level', type: ParamType.NUMBER },
            { name: 'rate', type: ParamType.NUMBER },
            { name: 'bonusrate', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Pet',
        description: 'Pet usa skill de ataque.'
    },
    petskillattack2: {
        params: [
            { name: 'skillid', type: ParamType.ANY },
            { name: 'damage', type: ParamType.NUMBER },
            { name: 'hits', type: ParamType.NUMBER },
            { name: 'rate', type: ParamType.NUMBER },
            { name: 'bonusrate', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Pet',
        description: 'Pet usa skill de dano fixo.'
    },
    petautobonus: {
        params: [
            { name: 'script', type: ParamType.STRING },
            { name: 'rate', type: ParamType.NUMBER },
            { name: 'duration', type: ParamType.NUMBER },
            { name: 'flag', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Pet',
        description: 'Pet ativa bônus ao atacar.'
    },
    petautobonus2: {
        params: [
            { name: 'script', type: ParamType.STRING },
            { name: 'rate', type: ParamType.NUMBER },
            { name: 'duration', type: ParamType.NUMBER },
            { name: 'flag', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Pet',
        description: 'Pet ativa bônus ao ser atingido.'
    },
    petautobonus3: {
        params: [
            { name: 'script', type: ParamType.STRING },
            { name: 'rate', type: ParamType.NUMBER },
            { name: 'duration', type: ParamType.NUMBER },
            { name: 'skillid', type: ParamType.ANY }
        ],
        returns: null,
        category: 'Pet',
        description: 'Pet ativa bônus ao usar skill específica.'
    },

    // ========== Missing Commands - Homunculus ==========
    addhomintimacy: {
        params: [
            { name: 'amount', type: ParamType.NUMBER },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Homunculus',
        description: 'Adiciona intimidade ao homunculus.'
    },

    // ========== Missing Commands - Mercenary ==========
    mercenary_sc_start: {
        params: [
            { name: 'type', type: ParamType.NUMBER },
            { name: 'tick', type: ParamType.NUMBER },
            { name: 'val1', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Mercenário',
        description: 'Inicia status no mercenário.'
    },
    mercenary_get_calls: {
        params: [
            { name: 'guild', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Mercenário',
        description: 'Obtém contagem de invocações do mercenário.'
    },
    mercenary_set_calls: {
        params: [
            { name: 'guild', type: ParamType.NUMBER },
            { name: 'value', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Mercenário',
        description: 'Define contagem de invocações do mercenário.'
    },
    mercenary_get_faith: {
        params: [
            { name: 'guild', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Mercenário',
        description: 'Obtém fé do mercenário.'
    },
    mercenary_set_faith: {
        params: [
            { name: 'guild', type: ParamType.NUMBER },
            { name: 'value', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Mercenário',
        description: 'Define fé do mercenário.'
    },

    // ========== Missing Commands - Map ==========
    viewpointmap: {
        params: [
            { name: 'mapname', type: ParamType.STRING },
            { name: 'action', type: ParamType.NUMBER },
            { name: 'x', type: ParamType.NUMBER },
            { name: 'y', type: ParamType.NUMBER },
            { name: 'id', type: ParamType.NUMBER },
            { name: 'color', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Mapa',
        description: 'Mostra ponto de visualização no minimapa.'
    },
    checkwall: {
        params: [
            { name: 'name', type: ParamType.STRING }
        ],
        returns: ParamType.NUMBER,
        category: 'Mapa',
        description: 'Verifica se uma parede existe pelo nome.'
    },

    // ========== Missing Commands - Pattern ==========
    defpattern: {
        params: [
            { name: 'set', type: ParamType.NUMBER },
            { name: 'pattern', type: ParamType.STRING },
            { name: 'event', type: ParamType.STRING }
        ],
        returns: null,
        category: 'Padrão',
        description: 'Define padrão regex para captura de chat.'
    },
    activatepset: {
        params: [
            { name: 'set', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Padrão',
        description: 'Ativa um conjunto de padrões.'
    },
    deactivatepset: {
        params: [
            { name: 'set', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Padrão',
        description: 'Desativa um conjunto de padrões.'
    },
    deletepset: {
        params: [
            { name: 'set', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Padrão',
        description: 'Remove um conjunto de padrões.'
    },
    preg_match: {
        params: [
            { name: 'pattern', type: ParamType.STRING },
            { name: 'string', type: ParamType.STRING },
            { name: 'offset', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'String',
        syntax: 'preg_match("<padrão>", "<string>"{, <offset>})',
        description: 'Verifica se string corresponde ao padrão regex.',
        example: 'if (preg_match("^[A-Za-z]+$", .@input$)) mes "Válido!";'
    },

    // ========== Missing Commands - Interface ==========
    setfont: {
        params: [
            { name: 'fontid', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Interface',
        description: 'Define a fonte do cliente.'
    },
    showdigit: {
        params: [
            { name: 'value', type: ParamType.NUMBER },
            { name: 'type', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Interface',
        description: 'Mostra display digital na tela.'
    },
    open_roulette: {
        params: [
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Interface',
        syntax: 'open_roulette{(<char_id>)};',
        description: 'Abre a interface da roleta.',
        example: 'open_roulette;'
    },
    setdialogpospercent: {
        params: [
            { name: 'x', type: ParamType.NUMBER },
            { name: 'y', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Diálogo',
        description: 'Define posição do diálogo por porcentagem.'
    },
    naviregisterwarp: {
        params: [
            { name: 'name', type: ParamType.STRING },
            { name: 'mapname', type: ParamType.STRING },
            { name: 'x', type: ParamType.NUMBER },
            { name: 'y', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Navegação',
        description: 'Registra ponto de teleporte na navegação.'
    },
    navihide: {
        params: [],
        returns: null,
        category: 'Navegação',
        description: 'Esconde NPC da navegação.'
    },

    // ========== Missing Commands - Quest ==========
    questinfo_refresh: {
        params: [
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Quest',
        description: 'Atualiza informações de quest.'
    },
    open_quest_ui: {
        params: [
            { name: 'questid', type: ParamType.NUMBER, optional: true },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Quest',
        description: 'Abre interface de quest.'
    },

    // ========== Missing Commands - Battleground ==========
    waitingroom2bg_single: {
        params: [
            { name: 'bgid', type: ParamType.NUMBER },
            { name: 'mapname', type: ParamType.STRING, optional: true },
            { name: 'x', type: ParamType.NUMBER, optional: true },
            { name: 'y', type: ParamType.NUMBER, optional: true },
            { name: 'npcname', type: ParamType.STRING, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Battleground',
        description: 'Adiciona jogador da sala de espera ao BG.'
    },
    bg_team_setxy: {
        params: [
            { name: 'bgid', type: ParamType.NUMBER },
            { name: 'x', type: ParamType.NUMBER },
            { name: 'y', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Battleground',
        description: 'Define ponto de respawn do time BG.'
    },
    bg_reserve: {
        params: [
            { name: 'mapname', type: ParamType.STRING },
            { name: 'ended', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Battleground',
        description: 'Reserva mapa para BG.'
    },
    bg_unbook: {
        params: [
            { name: 'mapname', type: ParamType.STRING }
        ],
        returns: null,
        category: 'Battleground',
        description: 'Cancela reserva de mapa BG.'
    },
    bg_desert: {
        params: [
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Battleground',
        description: 'Jogador deserta do BG.'
    },
    bg_monster: {
        params: [
            { name: 'bgid', type: ParamType.NUMBER },
            { name: 'mapname', type: ParamType.STRING },
            { name: 'x', type: ParamType.NUMBER },
            { name: 'y', type: ParamType.NUMBER },
            { name: 'name', type: ParamType.STRING },
            { name: 'mobid', type: ParamType.NUMBER },
            { name: 'event', type: ParamType.STRING, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Battleground',
        description: 'Cria monstro no BG.'
    },
    bg_monster_set_team: {
        params: [
            { name: 'gid', type: ParamType.NUMBER },
            { name: 'bgid', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Battleground',
        description: 'Define time do monstro no BG.'
    },
    bg_getareausers: {
        params: [
            { name: 'bgid', type: ParamType.NUMBER },
            { name: 'mapname', type: ParamType.STRING },
            { name: 'x1', type: ParamType.NUMBER },
            { name: 'y1', type: ParamType.NUMBER },
            { name: 'x2', type: ParamType.NUMBER },
            { name: 'y2', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Battleground',
        description: 'Obtém usuários do BG em uma área.'
    },
    bg_updatescore: {
        params: [
            { name: 'mapname', type: ParamType.STRING },
            { name: 'score1', type: ParamType.NUMBER },
            { name: 'score2', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Battleground',
        description: 'Atualiza pontuação do BG.'
    },
    bg_info: {
        params: [
            { name: 'name', type: ParamType.STRING },
            { name: 'type', type: ParamType.NUMBER }
        ],
        returns: ParamType.ANY,
        category: 'Battleground',
        description: 'Obtém informações do BG.'
    },

    // ========== Missing Commands - Party ==========
    party_changeleader: {
        params: [
            { name: 'partyid', type: ParamType.NUMBER },
            { name: 'charid', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Party',
        description: 'Muda o líder da party.'
    },
    party_changeoption: {
        params: [
            { name: 'partyid', type: ParamType.NUMBER },
            { name: 'option', type: ParamType.NUMBER },
            { name: 'flag', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Party',
        description: 'Muda opção da party.'
    },

    // ========== Missing Commands - Channel ==========
    channel_getopt: {
        params: [
            { name: 'name', type: ParamType.STRING },
            { name: 'option', type: ParamType.NUMBER }
        ],
        returns: ParamType.ANY,
        category: 'Canal',
        description: 'Obtém opção do canal.'
    },
    channel_setcolor: {
        params: [
            { name: 'name', type: ParamType.STRING },
            { name: 'color', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Canal',
        description: 'Define cor do canal.'
    },
    channel_setpass: {
        params: [
            { name: 'name', type: ParamType.STRING },
            { name: 'password', type: ParamType.STRING }
        ],
        returns: ParamType.NUMBER,
        category: 'Canal',
        description: 'Define senha do canal.'
    },
    channel_setgroup: {
        params: [
            { name: 'name', type: ParamType.STRING },
            { name: 'groupids', type: ParamType.NUMBER, variadic: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Canal',
        description: 'Define grupos do canal.'
    },
    channel_setgroup2: {
        params: [
            { name: 'name', type: ParamType.STRING },
            { name: 'array', type: ParamType.VARIABLE }
        ],
        returns: ParamType.NUMBER,
        category: 'Canal',
        description: 'Define grupos do canal via array.'
    },
    channel_ban: {
        params: [
            { name: 'name', type: ParamType.STRING },
            { name: 'charid', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Canal',
        description: 'Bane jogador do canal.'
    },
    channel_unban: {
        params: [
            { name: 'name', type: ParamType.STRING },
            { name: 'charid', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Canal',
        description: 'Desbane jogador do canal.'
    },
    channel_kick: {
        params: [
            { name: 'name', type: ParamType.STRING },
            { name: 'target', type: ParamType.ANY }
        ],
        returns: ParamType.NUMBER,
        category: 'Canal',
        description: 'Expulsa jogador do canal.'
    },

    // ========== Missing Commands - Achievement ==========
    achievementexists: {
        params: [
            { name: 'achievementid', type: ParamType.NUMBER },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Conquista',
        description: 'Verifica se conquista existe para o jogador.'
    },
    achievementupdate: {
        params: [
            { name: 'achievementid', type: ParamType.NUMBER },
            { name: 'type', type: ParamType.NUMBER },
            { name: 'value', type: ParamType.NUMBER },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Conquista',
        syntax: 'achievementupdate(<ach_id>, <tipo>, <valor>{, <char_id>})',
        description: 'Atualiza progresso de uma conquista.',
        example: 'achievementupdate 240001, ACHIEVEINFO_COUNT1, 10;'
    },

    // ========== Missing Commands - Waiting Room ==========
    has_autoloot: {
        params: [
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Jogador',
        description: 'Verifica status do autoloot.'
    },
    enablewaitingroomevent: {
        params: [
            { name: 'npcname', type: ParamType.STRING, optional: true }
        ],
        returns: null,
        category: 'Sala de Espera',
        description: 'Habilita evento da sala de espera.'
    },
    disablewaitingroomevent: {
        params: [
            { name: 'npcname', type: ParamType.STRING, optional: true }
        ],
        returns: null,
        category: 'Sala de Espera',
        description: 'Desabilita evento da sala de espera.'
    },
    kickwaitingroomall: {
        params: [
            { name: 'npcname', type: ParamType.STRING, optional: true }
        ],
        returns: null,
        category: 'Sala de Espera',
        description: 'Expulsa todos da sala de espera.'
    },
    useatcmd: {
        params: [
            { name: 'command', type: ParamType.STRING }
        ],
        returns: ParamType.NUMBER,
        category: 'Comandos',
        description: 'Usa @comando vinculado.'
    },

    // ========== Missing Commands - Bonus ==========
    consumeitem: {
        params: [
            { name: 'itemid', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Item',
        description: 'Consome efeito de item.'
    },
    buyingstore: {
        params: [
            { name: 'slots', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Loja',
        description: 'Cria loja de compra.'
    },

    // ========== Missing Commands - Outras Entradas ==========
    active_transform: {
        params: [
            { name: 'monster', type: ParamType.ANY },
            { name: 'durationMs', type: ParamType.NUMBER },
            { name: 'scType', type: ParamType.NUMBER, optional: true },
            { name: 'val1', type: ParamType.NUMBER, optional: true },
            { name: 'val2', type: ParamType.NUMBER, optional: true },
            { name: 'val3', type: ParamType.NUMBER, optional: true },
            { name: 'val4', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Transformação',
        syntax: 'active_transform <monster ID>,<duration>{,<sc type>,<val1>,<val2>,<val3>,<val4>};',
        description: 'Transforma o jogador em um monstro por um tempo e aplica efeito de status opcional.'
    },
    add_reputation_points: {
        params: [
            { name: 'type', type: ParamType.NUMBER },
            { name: 'points', type: ParamType.NUMBER },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Reputação',
        syntax: 'add_reputation_points(<type>,<points>{,<char id>})',
        description: 'Adiciona pontos de reputação do grupo <type> para o jogador anexado ou charId.'
    },
    addmonsterdrop: {
        params: [
            { name: 'mob', type: ParamType.ANY },
            { name: 'item', type: ParamType.ANY },
            { name: 'rate', type: ParamType.NUMBER },
            { name: 'stealProtected', type: ParamType.NUMBER, optional: true },
            { name: 'randomOptionGroup', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Monstros',
        syntax: 'addmonsterdrop <mob>,<item>,<rate>{,<steal protected>,{<random option group id>}};',
        description: 'Adiciona um drop ao monstro informado, com taxa e opções de proteção/opções randômicas.'
    },
    addspiritball: {
        params: [
            { name: 'count', type: ParamType.NUMBER },
            { name: 'durationMs', type: ParamType.NUMBER },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Status',
        syntax: 'addspiritball <count>,<duration>{,<char_id>};',
        description: 'Concede esferas espirituais ao jogador pelo tempo informado (ms).'
    },
    adopt: {
        params: [
            { name: 'parentA', type: ParamType.ANY },
            { name: 'parentB_orBaby', type: ParamType.ANY }
        ],
        returns: null,
        category: 'Personagem',
        syntax: 'adopt("<parent_name>","<baby_name>"); ou adopt(<parent_id>,<baby_id>);',
        description: 'Envia pedido de adoção para o bebê informado, vinculando aos pais especificados.'
    },
    agitcheck: {
        params: [],
        returns: ParamType.NUMBER,
        category: 'WoE/GvG',
        syntax: 'agitcheck();',
        description: 'Retorna 1 se WoE FE está ativa, caso contrário 0.'
    },
    agitcheck2: {
        params: [],
        returns: ParamType.NUMBER,
        category: 'WoE/GvG',
        syntax: 'agitcheck2();',
        description: 'Retorna 1 se WoE SE está ativa, caso contrário 0.'
    },
    agitcheck3: {
        params: [],
        returns: ParamType.NUMBER,
        category: 'WoE/GvG',
        syntax: 'agitcheck3();',
        description: 'Retorna 1 se WoE TE está ativa, caso contrário 0.'
    },
    areamobuseskill: {
        params: [
            { name: 'map', type: ParamType.STRING },
            { name: 'x', type: ParamType.NUMBER },
            { name: 'y', type: ParamType.NUMBER },
            { name: 'range', type: ParamType.NUMBER },
            { name: 'mob', type: ParamType.ANY },
            { name: 'skill', type: ParamType.ANY },
            { name: 'level', type: ParamType.NUMBER },
            { name: 'castTime', type: ParamType.NUMBER, optional: true },
            { name: 'cancel', type: ParamType.NUMBER, optional: true },
            { name: 'emotion', type: ParamType.NUMBER, optional: true },
            { name: 'targetType', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Monstros',
        syntax: 'areamobuseskill "<map>",<x>,<y>,<range>,<mob>,<skill>,<level>,<cast time>,<cancelable>,<emotion>,<target type>;',
        description: 'Força todos os monstros da área a usar a skill indicada.'
    },
    autoequip: {
        params: [
            { name: 'itemId', type: ParamType.NUMBER },
            { name: 'option', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Equipamentos',
        syntax: 'autoequip <item id>,<option>;',
        description: 'Equipe automaticamente o item indicado no personagem.'
    },
    basicskillcheck: {
        params: [],
        returns: ParamType.NUMBER,
        category: 'Jogador',
        syntax: 'basicskillcheck();',
        description: 'Retorna 1 se o jogador possui a skill básica, caso contrário 0.'
    },
    bonus: {
        params: [
            { name: 'tipo', type: ParamType.ANY },
            { name: 'val1', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Bônus',
        syntax: 'bonus <tipo>,<val1>;',
        description: 'Aplica bônus conforme o tipo e valor informado.'
    },
    bonus2: {
        params: [
            { name: 'tipo', type: ParamType.ANY },
            { name: 'val1', type: ParamType.NUMBER },
            { name: 'val2', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Bônus',
        syntax: 'bonus2 <tipo>,<val1>,<val2>;',
        description: 'Aplica bônus com dois parâmetros numéricos.'
    },
    bonus3: {
        params: [
            { name: 'tipo', type: ParamType.ANY },
            { name: 'val1', type: ParamType.NUMBER },
            { name: 'val2', type: ParamType.NUMBER },
            { name: 'val3', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Bônus',
        syntax: 'bonus3 <tipo>,<val1>,<val2>,<val3>;',
        description: 'Aplica bônus com três valores numéricos.'
    },
    bonus4: {
        params: [
            { name: 'tipo', type: ParamType.ANY },
            { name: 'val1', type: ParamType.NUMBER },
            { name: 'val2', type: ParamType.NUMBER },
            { name: 'val3', type: ParamType.NUMBER },
            { name: 'val4', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Bônus',
        syntax: 'bonus4 <tipo>,<v1>,<v2>,<v3>,<v4>;',
        description: 'Aplica bônus com quatro valores.'
    },
    bonus5: {
        params: [
            { name: 'tipo', type: ParamType.ANY },
            { name: 'val1', type: ParamType.NUMBER },
            { name: 'val2', type: ParamType.NUMBER },
            { name: 'val3', type: ParamType.NUMBER },
            { name: 'val4', type: ParamType.NUMBER },
            { name: 'val5', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Bônus',
        syntax: 'bonus5 <tipo>,<v1>,<v2>,<v3>,<v4>,<v5>;',
        description: 'Aplica bônus com cinco parâmetros.'
    },
    breakequip: {
        params: [
            { name: 'slot', type: ParamType.NUMBER },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Equipamentos',
        syntax: 'breakequip <equipment slot>{,<char_id>};',
        description: 'Quebra o equipamento do slot informado.'
    },
    camerainfo: {
        params: [
            { name: 'range', type: ParamType.NUMBER },
            { name: 'rotation', type: ParamType.NUMBER },
            { name: 'latitude', type: ParamType.NUMBER },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Interface',
        syntax: 'camerainfo <range>,<rotation>,<latitude>{,<char id>};',
        description: 'Define posição/ângulo da câmera para o jogador.'
    },
    cardscnt: {
        params: [],
        returns: ParamType.NUMBER,
        category: 'Itens',
        syntax: 'cardscnt();',
        description: 'Retorna a quantidade de cartas no inventário.'
    },
    cartcountitem2: {
        params: [
            { name: 'itemId', type: ParamType.NUMBER },
            { name: 'identify', type: ParamType.NUMBER },
            { name: 'refine', type: ParamType.NUMBER },
            { name: 'attribute', type: ParamType.NUMBER },
            { name: 'card1', type: ParamType.NUMBER },
            { name: 'card2', type: ParamType.NUMBER },
            { name: 'card3', type: ParamType.NUMBER },
            { name: 'card4', type: ParamType.NUMBER },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Carrinho',
        syntax: 'cartcountitem2(<item>,<identify>,<refine>,<attribute>,<card1>,<card2>,<card3>,<card4>{,<charId>});',
        description: 'Conta itens no carrinho com filtro de identificação/refino/cartas.'
    },
    cartdelitem: {
        params: [
            { name: 'item', type: ParamType.ANY },
            { name: 'amount', type: ParamType.NUMBER },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Carrinho',
        syntax: 'cartdelitem <item>,<amount>{,<char_id>};',
        description: 'Remove quantidade informada de item do carrinho.'
    },
    cartdelitem2: {
        params: [
            { name: 'item', type: ParamType.ANY },
            { name: 'amount', type: ParamType.NUMBER },
            { name: 'identify', type: ParamType.NUMBER },
            { name: 'refine', type: ParamType.NUMBER },
            { name: 'attribute', type: ParamType.NUMBER },
            { name: 'card1', type: ParamType.NUMBER },
            { name: 'card2', type: ParamType.NUMBER },
            { name: 'card3', type: ParamType.NUMBER },
            { name: 'card4', type: ParamType.NUMBER },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Carrinho',
        syntax: 'cartdelitem2 <item>,<amount>,<identify>,<refine>,<attribute>,<card1>,<card2>,<card3>,<card4>{,<char_id>};',
        description: 'Remove item do carrinho considerando refino/atributos/cartas.'
    },
    changecharsex: {
        params: [
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Personagem',
        syntax: 'changecharsex({<char_id>});',
        description: 'Alterna o sexo do personagem informado ou do anexado.'
    },
    changesex: {
        params: [
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Personagem',
        syntax: 'changesex({<char_id>});',
        description: 'Sinônimo de changecharsex; altera o sexo do personagem.'
    },
    chatmes: {
        params: [
            { name: 'message', type: ParamType.STRING },
            { name: 'npcName', type: ParamType.STRING, optional: true }
        ],
        returns: null,
        category: 'Diálogo',
        syntax: 'chatmes \"<mensagem>\"{,\"<NPC name>\"};',
        description: 'Exibe mensagem no chat (estilo NPC) opcionalmente com nome de NPC.'
    },
    checkequipedcard: {
        params: [
            { name: 'itemId', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Equipamentos',
        syntax: 'checkequipedcard(<item id>);',
        description: 'Verifica se a carta informada está equipada.'
    },
    checkidlehom: {
        params: [
            { name: 'charName', type: ParamType.STRING }
        ],
        returns: ParamType.NUMBER,
        category: 'Homunculus',
        syntax: 'checkidlehom(\"<Player Name>\");',
        description: 'Retorna tempo ocioso do homúnculo do jogador.'
    },
    checkidlemer: {
        params: [
            { name: 'charName', type: ParamType.STRING }
        ],
        returns: ParamType.NUMBER,
        category: 'Mercenário',
        syntax: 'checkidlemer(\"<Player Name>\");',
        description: 'Retorna tempo ocioso do mercenário do jogador.'
    },
    checkoption: {
        params: [
            { name: 'option', type: ParamType.NUMBER },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Status',
        syntax: 'checkoption(<option number>{,<char_id>});',
        description: 'Verifica se o jogador possui a option informada.'
    },
    checkoption1: {
        params: [
            { name: 'option', type: ParamType.NUMBER },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Status',
        syntax: 'checkoption1(<option number>{,<char_id>});',
        description: 'Variante de verificação de option no jogador.'
    },
    checkoption2: {
        params: [
            { name: 'option', type: ParamType.NUMBER },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Status',
        syntax: 'checkoption2(<option number>{,<char_id>});',
        description: 'Variante de verificação de option no jogador.'
    },
    checkre: {
        params: [
            { name: 'type', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Servidor',
        syntax: 'checkre(<type>);',
        description: 'Retorna 1 se o servidor está em modo Renewal para o tipo consultado.'
    },
    classchange: {
        params: [
            { name: 'viewId', type: ParamType.NUMBER },
            { name: 'npcName', type: ParamType.STRING, optional: true },
            { name: 'flag', type: ParamType.ANY, optional: true }
        ],
        returns: null,
        category: 'Visual',
        syntax: 'classchange(<view id>{,\"<NPC name>\",\"<flag>\"});',
        description: 'Altera o sprite/classe visual do NPC informado.'
    },
    cleanarea: {
        params: [
            { name: 'map', type: ParamType.STRING },
            { name: 'x1', type: ParamType.NUMBER },
            { name: 'y1', type: ParamType.NUMBER },
            { name: 'x2', type: ParamType.NUMBER },
            { name: 'y2', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Mapa',
        syntax: 'cleanarea \"<map>\",<x1>,<y1>,<x2>,<y2>;',
        description: 'Remove itens/monstros da área especificada no mapa.'
    },
    cleanmap: {
        params: [
            { name: 'map', type: ParamType.STRING }
        ],
        returns: null,
        category: 'Mapa',
        syntax: 'cleanmap \"<map name>\";',
        description: 'Limpa monstros/itens do mapa informado.'
    },
    clearitem: {
        params: [
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Itens',
        syntax: 'clearitem {<char_id>};',
        description: 'Remove todos os itens do inventário do jogador.'
    },
    cloakonnpc: {
        params: [
            { name: 'npcName', type: ParamType.STRING, optional: true },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'NPC',
        syntax: 'cloakonnpc {"<NPC object name>"{,<char ID>}};',
        description: 'Aplica camuflagem (cloak) no NPC informado (ou invocador).'
    },
    cloakoffnpc: {
        params: [
            { name: 'npcName', type: ParamType.STRING, optional: true },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'NPC',
        syntax: 'cloakoffnpc {"<NPC object name>"{,<char ID>}};',
        description: 'Remove camuflagem (cloak) do NPC informado (ou invocador).'
    },
    cloakoffnpcself: {
        params: [
            { name: 'npcName', type: ParamType.STRING }
        ],
        returns: null,
        category: 'NPC',
        syntax: 'cloakoffnpcself \"<NPC object name>\";',
        description: 'Desativa cloak do próprio NPC.'
    },
    cloakonnpcself: {
        params: [
            { name: 'npcName', type: ParamType.STRING }
        ],
        returns: null,
        category: 'NPC',
        syntax: 'cloakonnpcself \"<NPC object name>\";',
        description: 'Ativa cloak do próprio NPC.'
    },
    clone: {
        params: [
            { name: 'map', type: ParamType.STRING },
            { name: 'x', type: ParamType.NUMBER },
            { name: 'y', type: ParamType.NUMBER },
            { name: 'event', type: ParamType.STRING },
            { name: 'charId', type: ParamType.NUMBER, optional: true },
            { name: 'masterId', type: ParamType.NUMBER, optional: true },
            { name: 'mode', type: ParamType.NUMBER, optional: true },
            { name: 'flag', type: ParamType.NUMBER, optional: true },
            { name: 'duration', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'NPC',
        syntax: 'clone \"<map>\",<x>,<y>,\"<event>\",<char id>{,<master_id>{,<mode>{,<flag>,<duration>}}};',
        description: 'Cria um clone de personagem/NPC no mapa, com opções de evento/tempo.'
    },
    convertpcinfo: {
        params: [
            { name: 'id', type: ParamType.ANY },
            { name: 'type', type: ParamType.NUMBER }
        ],
        returns: ParamType.ANY,
        category: 'Jogador',
        syntax: 'convertpcinfo(<char_id|account_id|player_name>,<type>);',
        description: 'Obtém informação do jogador a partir de ID de char, conta ou nome.'
    },
    cooking: {
        params: [
            { name: 'dishLevel', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Itens',
        syntax: 'cooking <dish level>;',
        description: 'Abre interface para cozinhar no nível informado.'
    },
    countitem4: {
        params: [
            { name: 'item', type: ParamType.ANY },
            { name: 'identify', type: ParamType.NUMBER },
            { name: 'refine', type: ParamType.NUMBER },
            { name: 'attribute', type: ParamType.NUMBER },
            { name: 'card1', type: ParamType.NUMBER },
            { name: 'card2', type: ParamType.NUMBER },
            { name: 'card3', type: ParamType.NUMBER },
            { name: 'card4', type: ParamType.NUMBER },
            { name: 'grade', type: ParamType.NUMBER },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Itens',
        syntax: 'countitem4(<item>,<identify>,<refine>,<attribute>,<c1>,<c2>,<c3>,<c4>,<grade>{,<char_id>});',
        description: 'Conta itens com refino/atributos/cartas/grau específicos.'
    },
    countspiritball: {
        params: [
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Status',
        syntax: 'countspiritball {<char_id>};',
        description: 'Retorna quantas esferas espirituais o jogador possui.'
    },
    delequip: {
        params: [
            { name: 'slot', type: ParamType.NUMBER },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Equipamentos',
        syntax: 'delequip <equipment slot>{,<char_id>};',
        description: 'Remove o equipamento do slot informado.'
    },
    delitem4: {
        params: [
            { name: 'item', type: ParamType.ANY },
            { name: 'amount', type: ParamType.NUMBER },
            { name: 'identify', type: ParamType.NUMBER },
            { name: 'refine', type: ParamType.NUMBER },
            { name: 'attribute', type: ParamType.NUMBER },
            { name: 'card1', type: ParamType.NUMBER },
            { name: 'card2', type: ParamType.NUMBER },
            { name: 'card3', type: ParamType.NUMBER },
            { name: 'card4', type: ParamType.NUMBER },
            { name: 'grade', type: ParamType.NUMBER },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Itens',
        syntax: 'delitem4 <item>,<amount>,<identify>,<refine>,<attribute>,<card1>,<card2>,<card3>,<card4>,<grade>{,<char_id>};',
        description: 'Remove itens do inventário considerando refino, atributos, cartas e grau.'
    },
    delitemidx: {
        params: [
            { name: 'index', type: ParamType.NUMBER },
            { name: 'amount', type: ParamType.NUMBER, optional: true },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Itens',
        syntax: 'delitemidx <index>{,<amount>{,<char id>}};',
        description: 'Remove item pelo índice no inventário.'
    },
    delmonsterdrop: {
        params: [
            { name: 'mob', type: ParamType.ANY },
            { name: 'item', type: ParamType.ANY }
        ],
        returns: null,
        category: 'Monstros',
        syntax: 'delmonsterdrop <mob>,<item>;',
        description: 'Remove um drop do monstro informado.'
    },
    delspiritball: {
        params: [
            { name: 'count', type: ParamType.NUMBER },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Status',
        syntax: 'delspiritball <count>{,<char_id>};',
        description: 'Remove esferas espirituais do jogador.'
    },
    detachnpctimer: {
        params: [
            { name: 'npcName', type: ParamType.STRING }
        ],
        returns: null,
        category: 'NPC',
        syntax: 'detachnpctimer "<NPC name>";',
        description: 'Desanexa o cronômetro do NPC informado.'
    },
    disable_command: {
        params: [],
        returns: null,
        category: 'Sistema',
        syntax: 'disable_command;',
        description: 'Desativa o uso de comandos pelo jogador anexado.'
    },
    disable_items: {
        params: [],
        returns: null,
        category: 'Sistema',
        syntax: 'disable_items;',
        description: 'Desativa o uso de itens pelo jogador anexado.'
    },
    disablearena: {
        params: [],
        returns: null,
        category: 'Arena',
        syntax: 'disablearena;',
        description: 'Desativa o modo arena.'
    },
    disguise: {
        params: [
            { name: 'mobId', type: ParamType.NUMBER },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Visual',
        syntax: 'disguise <Monster ID>{,<char_id>};',
        description: 'Disfarça o jogador com sprite de monstro.'
    },
    divorce: {
        params: [
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Personagem',
        syntax: 'divorce({<char_id>});',
        description: 'Realiza divórcio do personagem.'
    },
    do: {
        params: [
            { name: 'statement', type: ParamType.ANY }
        ],
        returns: null,
        category: 'Fluxo',
        syntax: 'do { <statement>; } while (<condição>);',
        description: 'Estrutura de repetição do..while.'
    },
    duplicate: {
        params: [
            { name: 'npcName', type: ParamType.STRING },
            { name: 'map', type: ParamType.STRING },
            { name: 'x', type: ParamType.NUMBER },
            { name: 'y', type: ParamType.NUMBER },
            { name: 'dupName', type: ParamType.STRING, optional: true },
            { name: 'sprite', type: ParamType.NUMBER, optional: true },
            { name: 'dir', type: ParamType.NUMBER, optional: true },
            { name: 'xs', type: ParamType.NUMBER, optional: true },
            { name: 'xy', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'NPC',
        syntax: 'duplicate "<NPC name>","<map>",<x>,<y>{,"<Duplicate NPC name>"{,<sprite>{,<dir>{,<xs>{,<xy>}}}}};',
        description: 'Duplica um NPC existente para outro local/nome.'
    },
    duplicate_dynamic: {
        params: [
            { name: 'npcName', type: ParamType.STRING },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'NPC',
        syntax: 'duplicate_dynamic("<NPC name>"{,<character ID>});',
        description: 'Cria uma duplicata dinâmica do NPC para um jogador/alvo.'
    },
    enable_command: {
        params: [],
        returns: null,
        category: 'Sistema',
        syntax: 'enable_command;',
        description: 'Reativa o uso de comandos pelo jogador.'
    },
    enable_items: {
        params: [],
        returns: null,
        category: 'Sistema',
        syntax: 'enable_items;',
        description: 'Reativa o uso de itens pelo jogador.'
    },
    enablearena: {
        params: [],
        returns: null,
        category: 'Arena',
        syntax: 'enablearena;',
        description: 'Ativa o modo arena.'
    },
    enchantgradeui: {
        params: [
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Interface',
        syntax: 'enchantgradeui {<char id>};',
        description: 'Abre a interface de encantamento de grau.'
    },
    errormes: {
        params: [
            { name: 'message', type: ParamType.STRING }
        ],
        returns: null,
        category: 'Mensagem',
        syntax: 'errormes "<message>";',
        description: 'Exibe uma mensagem de erro no cliente.'
    },
    failedremovecards: {
        params: [
            { name: 'slot', type: ParamType.NUMBER },
            { name: 'type', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Equipamentos',
        syntax: 'failedremovecards <equipment slot>,<type>;',
        description: 'Aplica efeito de falha ao remover cartas.'
    },
    for: {
        params: [
            { name: 'init', type: ParamType.ANY },
            { name: 'condition', type: ParamType.ANY },
            { name: 'update', type: ParamType.ANY },
            { name: 'statement', type: ParamType.ANY }
        ],
        returns: null,
        category: 'Fluxo',
        syntax: 'for (<init>; <condition>; <update>) <statement>;',
        description: 'Estrutura de repetição \"for\" padrão do script.'
    },
    function: {
        params: [
            { name: 'name', type: ParamType.STRING }
        ],
        returns: null,
        category: 'Função',
        syntax: 'function <function name> { ... }',
        description: 'Define uma função script.'
    },
    get_githash: {
        params: [],
        returns: ParamType.STRING,
        category: 'Sistema',
        syntax: 'get_githash();',
        description: 'Retorna o hash Git do servidor em execução.'
    },
    get_reputation_points: {
        params: [
            { name: 'type', type: ParamType.NUMBER },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Reputação',
        syntax: 'get_reputation_points(<type>{,<char id>});',
        description: 'Obtém os pontos de reputação do grupo <type> do jogador anexado ou charId.'
    },
    get_revision: {
        params: [],
        returns: ParamType.NUMBER,
        category: 'Sistema',
        syntax: 'get_revision();',
        description: 'Retorna o número de revisão (SVN) atual do servidor.'
    },
    getareadropitem: {
        params: [
            { name: 'map', type: ParamType.STRING },
            { name: 'x1', type: ParamType.NUMBER },
            { name: 'y1', type: ParamType.NUMBER },
            { name: 'x2', type: ParamType.NUMBER },
            { name: 'y2', type: ParamType.NUMBER },
            { name: 'item', type: ParamType.ANY }
        ],
        returns: ParamType.NUMBER,
        category: 'Mapa',
        syntax: 'getareadropitem("<map>",<x1>,<y1>,<x2>,<y2>,<item>);',
        description: 'Conta itens no chão de uma área retangular do mapa.'
    },
    getareaunits: {
        params: [
            { name: 'type', type: ParamType.NUMBER },
            { name: 'map', type: ParamType.STRING },
            { name: 'x1', type: ParamType.NUMBER },
            { name: 'y1', type: ParamType.NUMBER },
            { name: 'x2', type: ParamType.NUMBER },
            { name: 'y2', type: ParamType.NUMBER },
            { name: 'arrayVar', type: ParamType.ANY, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Unidades',
        syntax: 'getareaunits(<type>,"<map>",<x1>,<y1>,<x2>,<y2>{,<array>[<first>]});',
        description: 'Retorna a quantidade de unidades <type> na área e opcionalmente preenche um array.'
    },
    getbaseexp_ratio: {
        params: [
            { name: 'percent', type: ParamType.NUMBER },
            { name: 'baseLevel', type: ParamType.NUMBER, optional: true },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Experiência',
        syntax: 'getbaseexp_ratio(<percent>{,<base_level>{,<char_id>}});',
        description: 'Retorna a quantidade de EXP base equivalente ao percentual informado para o nível.'
    },
    getbrokenid: {
        params: [
            { name: 'count', type: ParamType.NUMBER },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.ANY,
        category: 'Itens',
        syntax: 'getbrokenid(<number>{,<char_id>});',
        description: 'Lista IDs de itens quebrados do jogador, limitado por <number>.'
    },
    getcastledata: {
        params: [
            { name: 'map', type: ParamType.STRING },
            { name: 'type', type: ParamType.NUMBER }
        ],
        returns: ParamType.ANY,
        category: 'Castelo',
        syntax: 'getcastledata("<map name>",<type>);',
        description: 'Retorna informação de posse/dados do castelo informado.'
    },
    getcastlename: {
        params: [
            { name: 'map', type: ParamType.STRING }
        ],
        returns: ParamType.STRING,
        category: 'Castelo',
        syntax: 'getcastlename("<map name>");',
        description: 'Retorna o nome do castelo do mapa informado.'
    },
    getcharip: {
        params: [
            { name: 'identifier', type: ParamType.ANY }
        ],
        returns: ParamType.STRING,
        category: 'Jogador',
        syntax: 'getcharip({"<char name>"|<account id>|<char id>});',
        description: 'Obtém o IP do personagem/alvo informado (por nome, conta ou char id).'
    },
    getchildid: {
        params: [
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Família',
        syntax: 'getchildid({<char_id>});',
        description: 'Retorna o ID do filho associado ao personagem (se houver).'
    },
    geteleminfo: {
        params: [
            { name: 'type', type: ParamType.NUMBER },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Status',
        syntax: 'geteleminfo(<type>{,<char_id>});',
        description: 'Retorna informação de elemento conforme o tipo solicitado para o personagem.'
    },
    getenchantgrade: {
        params: [
            { name: 'slot', type: ParamType.NUMBER },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Equipamentos',
        syntax: 'getenchantgrade({<equipment slot>,<char_id>});',
        description: 'Obtém o grau de encantamento do equipamento no slot.'
    },
    getequipcardcnt: {
        params: [
            { name: 'slot', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Equipamentos',
        syntax: 'getequipcardcnt(<equipment slot>);',
        description: 'Retorna a quantidade de cartas em um equipamento.'
    },
    getequipcardid: {
        params: [
            { name: 'slot', type: ParamType.NUMBER },
            { name: 'cardSlot', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Equipamentos',
        syntax: 'getequipcardid(<equipment slot>,<card slot>);',
        description: 'Retorna o ID da carta na posição indicada do equipamento.'
    },
    getequipisenableref: {
        params: [
            { name: 'slot', type: ParamType.NUMBER },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Equipamentos',
        syntax: 'getequipisenableref(<equipment slot>{,<char_id>});',
        description: 'Verifica se o equipamento do slot pode ser refinado.'
    },
    getequipisequiped: {
        params: [
            { name: 'slot', type: ParamType.NUMBER },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Equipamentos',
        syntax: 'getequipisequiped(<equipment slot>{,<char_id>});',
        description: 'Retorna 1 se há equipamento no slot informado.'
    },
    getequippercentrefinery: {
        params: [
            { name: 'slot', type: ParamType.NUMBER },
            { name: 'enriched', type: ParamType.NUMBER, optional: true },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Equipamentos',
        syntax: 'getequippercentrefinery(<equipment slot>{,<enriched>,<char_id>});',
        description: 'Retorna a chance percentual de refino para o equipamento no slot.'
    },
    getexp: {
        params: [
            { name: 'baseExp', type: ParamType.NUMBER },
            { name: 'jobExp', type: ParamType.NUMBER },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Experiência',
        syntax: 'getexp <base_exp>,<job_exp>{,<char_id>};',
        description: 'Concede EXP base e de classe ao personagem (ou charId).'
    },
    getexp2: {
        params: [
            { name: 'baseExp', type: ParamType.NUMBER },
            { name: 'jobExp', type: ParamType.NUMBER },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Experiência',
        syntax: 'getexp2 <base_exp>,<job_exp>{,<char_id>};',
        description: 'Variante de concessão de EXP base/job ao personagem.'
    },
    getfatherid: {
        params: [
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Família',
        syntax: 'getfatherid({<char_id>});',
        description: 'Retorna o ID do pai associado ao personagem.'
    },
    getgdskilllv: {
        params: [
            { name: 'guildId', type: ParamType.NUMBER },
            { name: 'skill', type: ParamType.ANY }
        ],
        returns: ParamType.NUMBER,
        category: 'Guild',
        syntax: 'getgdskilllv(<guild id>,<skill id|\"skill name\">);',
        description: 'Retorna o nível da habilidade de guilda informada.'
    },
    getgroupitem: {
        params: [
            { name: 'groupId', type: ParamType.NUMBER },
            { name: 'identify', type: ParamType.NUMBER, optional: true },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Itens',
        syntax: 'getgroupitem <group_id>{,<identify>{,<char_id>}};',
        description: 'Entrega um item aleatório do grupo <group_id> ao jogador.'
    },
    getguildalliance: {
        params: [
            { name: 'guildA', type: ParamType.NUMBER },
            { name: 'guildB', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Guild',
        syntax: 'getguildalliance(<guild id1>,<guild id2>);',
        description: 'Retorna info de aliança entre guildas.'
    },
    getguildinfo: {
        params: [
            { name: 'guildId', type: ParamType.NUMBER },
            { name: 'type', type: ParamType.NUMBER }
        ],
        returns: ParamType.ANY,
        category: 'Guild',
        syntax: 'getguildinfo(<guild ID>,<type>);',
        description: 'Obtém informações diversas da guilda conforme o type.'
    },
    getitem4: {
        params: [
            { name: 'item', type: ParamType.ANY },
            { name: 'amount', type: ParamType.NUMBER },
            { name: 'identify', type: ParamType.NUMBER },
            { name: 'refine', type: ParamType.NUMBER },
            { name: 'attribute', type: ParamType.NUMBER },
            { name: 'card1', type: ParamType.NUMBER },
            { name: 'card2', type: ParamType.NUMBER },
            { name: 'card3', type: ParamType.NUMBER },
            { name: 'card4', type: ParamType.NUMBER },
            { name: 'grade', type: ParamType.NUMBER },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Itens',
        syntax: 'getitem4 <item>,<amount>,<identify>,<refine>,<attribute>,<card1>,<card2>,<card3>,<card4>,<grade>,<RandomIDArray>,<RandomValueArray>,<RandomParamArray>{,<char_id>};',
        description: 'Cria item com atributos completos (refino, cartas, grau, opções randômicas).'
    },
    getitembound4: {
        params: [
            { name: 'item', type: ParamType.ANY },
            { name: 'amount', type: ParamType.NUMBER },
            { name: 'identify', type: ParamType.NUMBER },
            { name: 'refine', type: ParamType.NUMBER },
            { name: 'attribute', type: ParamType.NUMBER },
            { name: 'card1', type: ParamType.NUMBER },
            { name: 'card2', type: ParamType.NUMBER },
            { name: 'card3', type: ParamType.NUMBER },
            { name: 'card4', type: ParamType.NUMBER },
            { name: 'boundType', type: ParamType.NUMBER },
            { name: 'grade', type: ParamType.NUMBER },
            { name: 'randId', type: ParamType.ANY, optional: true },
            { name: 'randValue', type: ParamType.ANY, optional: true },
            { name: 'randParam', type: ParamType.ANY, optional: true },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Itens',
        syntax: 'getitembound4 <item>,<amount>,<identify>,<refine>,<attribute>,<card1>,<card2>,<card3>,<card4>,<bound type>,<grade>,<RandomIDArray>,<RandomValueArray>,<RandomParamArray>{,<char id>};',
        description: 'Cria item bound com atributos completos, grau e opções randômicas.'
    },
    getitempos: {
        params: [],
        returns: ParamType.NUMBER,
        category: 'Itens',
        syntax: 'getitempos();',
        description: 'Retorna a posição do item no inventário (se aplicável).'
    },
    getjobexp_ratio: {
        params: [
            { name: 'percent', type: ParamType.NUMBER },
            { name: 'jobLevel', type: ParamType.NUMBER, optional: true },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Experiência',
        syntax: 'getjobexp_ratio(<percent>{,<job_level>{,<char_id>}});',
        description: 'Retorna a quantidade de EXP de classe equivalente ao percentual informado.'
    },
    getmapguildusers: {
        params: [
            { name: 'map', type: ParamType.STRING },
            { name: 'guildId', type: ParamType.NUMBER }
        ],
        returns: ParamType.NUMBER,
        category: 'Guild',
        syntax: 'getmapguildusers("<map>",<guild id>);',
        description: 'Conta usuários de uma guilda no mapa.'
    },
    getmapunits: {
        params: [
            { name: 'type', type: ParamType.NUMBER },
            { name: 'map', type: ParamType.STRING },
            { name: 'arrayVar', type: ParamType.ANY, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Unidades',
        syntax: 'getmapunits(<type>,"<map name>"{,<array>[<first>]});',
        description: 'Conta unidades <type> no mapa e opcionalmente preenche um array.'
    },
    getmotherid: {
        params: [
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Família',
        syntax: 'getmotherid({<char_id>});',
        description: 'Retorna o ID da mãe associada ao personagem.'
    },
    getnpcid: {
        params: [
            { name: 'type', type: ParamType.NUMBER },
            { name: 'npcName', type: ParamType.STRING, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'NPC',
        syntax: 'getnpcid(<type>{,"<npc name>"});',
        description: 'Retorna ID do NPC conforme tipo (ou nome).'
    },
    getpartnerid: {
        params: [
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Personagem',
        syntax: 'getpartnerid({<char_id>});',
        description: 'Retorna o ID do cônjuge do personagem.'
    },
    getrandgroupitem: {
        params: [
            { name: 'groupId', type: ParamType.NUMBER },
            { name: 'quantity', type: ParamType.NUMBER, optional: true },
            { name: 'subGroup', type: ParamType.NUMBER, optional: true },
            { name: 'identify', type: ParamType.NUMBER, optional: true },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Itens',
        syntax: 'getrandgroupitem <group_id>{,<quantity>{,<sub_group>{,<identify>{,<char_id>}}}};',
        description: 'Entrega itens aleatórios de um grupo, podendo definir quantidade/subgrupo/identificação.'
    },
    getrandomoptinfo: {
        params: [
            { name: 'type', type: ParamType.NUMBER }
        ],
        returns: ParamType.ANY,
        category: 'Equipamentos',
        syntax: 'getrandomoptinfo(<type>);',
        description: 'Obtém informação sobre opções randômicas de equipamento.'
    },
    getrefine: {
        params: [],
        returns: ParamType.NUMBER,
        category: 'Equipamentos',
        syntax: 'getrefine();',
        description: 'Retorna o nível de refino do equipamento atual (contextual).'
    },
    getskilllist: {
        params: [],
        returns: ParamType.NUMBER,
        category: 'Skills',
        syntax: 'getskilllist();',
        description: 'Retorna a lista/quantidade de skills do personagem.'
    },
    getunittitle: {
        params: [
            { name: 'gid', type: ParamType.NUMBER }
        ],
        returns: ParamType.STRING,
        category: 'Unidades',
        syntax: 'getunittitle <GID>;',
        description: 'Retorna o título customizado de uma unidade pelo GID.'
    },
    getwaitingroomusers: {
        params: [
            { name: 'npcName', type: ParamType.STRING }
        ],
        returns: ParamType.NUMBER,
        category: 'Sala de Espera',
        syntax: 'getwaitingroomusers "<NPC object name>";',
        description: 'Conta usuários na sala de espera do NPC.'
    },
    globalmes: {
        params: [
            { name: 'message', type: ParamType.STRING },
            { name: 'npcName', type: ParamType.STRING, optional: true }
        ],
        returns: null,
        category: 'Anúncio',
        syntax: 'globalmes "<message>"{,"<NPC name>"};',
        description: 'Envia mensagem global opcionalmente com nome de NPC.'
    },
    goto: {
        params: [
            { name: 'label', type: ParamType.STRING }
        ],
        returns: null,
        category: 'Fluxo',
        syntax: 'goto <label>;',
        description: 'Desvia a execução para o rótulo informado.'
    },
    groupranditem: {
        params: [
            { name: 'groupId', type: ParamType.NUMBER },
            { name: 'subGroup', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Itens',
        syntax: 'groupranditem <group id>{,<sub_group>};',
        description: 'Entrega um item aleatório de um grupo (opcional subgrupo).'
    },
    guardian: {
        params: [
            { name: 'map', type: ParamType.STRING },
            { name: 'x', type: ParamType.NUMBER },
            { name: 'y', type: ParamType.NUMBER },
            { name: 'displayName', type: ParamType.STRING },
            { name: 'mobId', type: ParamType.NUMBER },
            { name: 'eventLabel', type: ParamType.STRING, optional: true },
            { name: 'guardianIndex', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Castelo',
        syntax: 'guardian "<map>",<x>,<y>,"<name to show>",<mob id>{,"<event label>"{,<guardian index>}};',
        description: 'Cria guardião de castelo no local informado.'
    },
    guardianinfo: {
        params: [
            { name: 'map', type: ParamType.STRING },
            { name: 'guardianNumber', type: ParamType.NUMBER },
            { name: 'type', type: ParamType.NUMBER }
        ],
        returns: ParamType.ANY,
        category: 'Castelo',
        syntax: 'guardianinfo("<map name>",<guardian number>,<type>);',
        description: 'Obtém informações sobre um guardião de castelo.'
    },
    guild_has_permission: {
        params: [
            { name: 'permission', type: ParamType.ANY },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Guild',
        syntax: 'guild_has_permission(<permission>{,<char id>});',
        description: 'Verifica se o jogador tem a permissão de guilda informada.'
    },
    guildopenstorage_log: {
        params: [
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Guild',
        syntax: 'guildopenstorage_log({<char id>});',
        description: 'Abre o armazenamento da guilda e registra log de acesso.'
    },
    guildstoragecountitem2: {
        params: [
            { name: 'item', type: ParamType.ANY },
            { name: 'identify', type: ParamType.NUMBER },
            { name: 'refine', type: ParamType.NUMBER },
            { name: 'attribute', type: ParamType.NUMBER },
            { name: 'card1', type: ParamType.NUMBER },
            { name: 'card2', type: ParamType.NUMBER },
            { name: 'card3', type: ParamType.NUMBER },
            { name: 'card4', type: ParamType.NUMBER },
            { name: 'accountId', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Guild',
        syntax: 'guildstoragecountitem2(<item>,<identify>,<refine>,<attribute>,<card1>,<card2>,<card3>,<card4>{,<accountID>});',
        description: 'Conta itens no storage da guilda com filtros detalhados.'
    },
    guildstoragedelitem: {
        params: [
            { name: 'item', type: ParamType.ANY },
            { name: 'amount', type: ParamType.NUMBER },
            { name: 'accountId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Guild',
        syntax: 'guildstoragedelitem <item>,<amount>{,<account ID>};',
        description: 'Remove itens do armazenamento da guilda.'
    },
    guildstoragedelitem2: {
        params: [
            { name: 'item', type: ParamType.ANY },
            { name: 'amount', type: ParamType.NUMBER },
            { name: 'identify', type: ParamType.NUMBER },
            { name: 'refine', type: ParamType.NUMBER },
            { name: 'attribute', type: ParamType.NUMBER },
            { name: 'card1', type: ParamType.NUMBER },
            { name: 'card2', type: ParamType.NUMBER },
            { name: 'card3', type: ParamType.NUMBER },
            { name: 'card4', type: ParamType.NUMBER },
            { name: 'accountId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Guild',
        syntax: 'guildstoragedelitem2 <item>,<amount>,<identify>,<refine>,<attribute>,<card1>,<card2>,<card3>,<card4>{,<account ID>};',
        description: 'Remove itens do storage da guilda considerando refino/atributos/cartas.'
    },
    gvgoff3: {
        params: [
            { name: 'map', type: ParamType.STRING }
        ],
        returns: null,
        category: 'WoE/GvG',
        syntax: 'gvgoff3 "<map name>";',
        description: 'Desativa WoE TE no mapa.'
    },
    gvgon3: {
        params: [
            { name: 'map', type: ParamType.STRING }
        ],
        returns: null,
        category: 'WoE/GvG',
        syntax: 'gvgon3 "<map name>";',
        description: 'Ativa WoE TE no mapa.'
    },
    identifyall: {
        params: [
            { name: 'type', type: ParamType.NUMBER, optional: true },
            { name: 'accountId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Itens',
        syntax: 'identifyall({<type>{,<account_id>}});',
        description: 'Identifica todos os itens (inventário/storage) conforme o tipo informado.'
    },
    if: {
        params: [
            { name: 'condition', type: ParamType.ANY },
            { name: 'statement', type: ParamType.ANY }
        ],
        returns: null,
        category: 'Fluxo',
        syntax: 'if (<condição>) <statement>;',
        description: 'Estrutura condicional padrão.'
    },
    ignoretimeout: {
        params: [
            { name: 'flag', type: ParamType.NUMBER },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Jogador',
        syntax: 'ignoretimeout <flag>{,<char_id>};',
        description: 'Ativa/desativa ignorar time-out de conexão do jogador.'
    },
    is_guild_leader: {
        params: [
            { name: 'guildId', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Guild',
        syntax: 'is_guild_leader({<guild ID>});',
        description: 'Retorna 1 se o jogador for líder da guilda informada.'
    },
    isday: {
        params: [],
        returns: ParamType.NUMBER,
        category: 'Ambiente',
        syntax: 'isday();',
        description: 'Retorna 1 se é dia no servidor.'
    },
    isnight: {
        params: [],
        returns: ParamType.NUMBER,
        category: 'Ambiente',
        syntax: 'isnight();',
        description: 'Retorna 1 se é noite no servidor.'
    },
    isnpccloaked: {
        params: [
            { name: 'npcName', type: ParamType.STRING },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'NPC',
        syntax: 'isnpccloaked {"<NPC object name>"{,<char id>}};',
        description: 'Retorna 1 se o NPC está com cloak ativo.'
    },
    ispartneron: {
        params: [
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Personagem',
        syntax: 'ispartneron({<char_id>});',
        description: 'Retorna 1 se o cônjuge do personagem está online.'
    },
    item_enchant: {
        params: [
            { name: 'clientIndex', type: ParamType.NUMBER },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Equipamentos',
        syntax: 'item_enchant(<client LUA index>{,<char ID>});',
        description: 'Aplica encantamento de item usando índice de cliente.'
    },
    item_reform: {
        params: [
            { name: 'item', type: ParamType.ANY },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Equipamentos',
        syntax: 'item_reform({<item id>|"<item name>"}{,<char id>});',
        description: 'Reforma/atualiza atributos do item informado.'
    },
    jobcanentermap: {
        params: [
            { name: 'map', type: ParamType.STRING },
            { name: 'jobId', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Mapa',
        syntax: 'jobcanentermap("<mapname>"{,<JobID>});',
        description: 'Retorna 1 se a classe pode entrar no mapa informado.'
    },
    jump_zero: {
        params: [
            { name: 'condition', type: ParamType.ANY },
            { name: 'label', type: ParamType.STRING }
        ],
        returns: null,
        category: 'Fluxo',
        syntax: 'jump_zero (<condition>),<label>;',
        description: 'Desvia para o label se a condição for zero/falsa.'
    },
    laphine_synthesis: {
        params: [
            { name: 'item', type: ParamType.ANY },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Equipamentos',
        syntax: 'laphine_synthesis({<item id>|"<item name>"});',
        description: 'Realiza síntese (Lapine) do item informado.'
    },
    laphine_upgrade: {
        params: [],
        returns: null,
        category: 'Equipamentos',
        syntax: 'laphine_upgrade();',
        description: 'Abre/realiza upgrade Lapine (contextual).'
    },
    logmes: {
        params: [
            { name: 'message', type: ParamType.STRING }
        ],
        returns: null,
        category: 'Mensagem',
        syntax: 'logmes "<message>";',
        description: 'Registra mensagem no log do servidor.'
    },
    macro_detector: {
        params: [
            { name: 'accountId', type: ParamType.ANY, optional: true }
        ],
        returns: null,
        category: 'Jogador',
        syntax: 'macro_detector({<account ID>|"<character name>"});',
        description: 'Ativa checagem de macro para a conta/personagem.'
    },
    mail: {
        params: [
            { name: 'dest', type: ParamType.ANY },
            { name: 'sender', type: ParamType.STRING },
            { name: 'title', type: ParamType.STRING },
            { name: 'body', type: ParamType.STRING },
            { name: 'zeny', type: ParamType.NUMBER, optional: true },
            { name: 'itemIdArray', type: ParamType.ANY, optional: true },
            { name: 'itemAmountArray', type: ParamType.ANY, optional: true },
            { name: 'refine', type: ParamType.ANY, optional: true },
            { name: 'bound', type: ParamType.ANY, optional: true },
            { name: 'card0', type: ParamType.ANY, optional: true },
            { name: 'card1', type: ParamType.ANY, optional: true },
            { name: 'card2', type: ParamType.ANY, optional: true },
            { name: 'card3', type: ParamType.ANY, optional: true },
            { name: 'randomOptId', type: ParamType.ANY, optional: true },
            { name: 'randomOptValue', type: ParamType.ANY, optional: true },
            { name: 'randomOptParam', type: ParamType.ANY, optional: true }
        ],
        returns: null,
        category: 'Correio',
        syntax: 'mail <dest>,"<sender>","<title>","<body>"{,<zeny>{,<item arrays...>}};',
        description: 'Envia correio para destino (id/nome), com zeny e anexos opcionais.'
    },
    makeitem4: {
        params: [
            { name: 'item', type: ParamType.ANY },
            { name: 'amount', type: ParamType.NUMBER },
            { name: 'map', type: ParamType.STRING },
            { name: 'x', type: ParamType.NUMBER },
            { name: 'y', type: ParamType.NUMBER },
            { name: 'identify', type: ParamType.NUMBER },
            { name: 'refine', type: ParamType.NUMBER },
            { name: 'attribute', type: ParamType.NUMBER },
            { name: 'card1', type: ParamType.NUMBER },
            { name: 'card2', type: ParamType.NUMBER },
            { name: 'card3', type: ParamType.NUMBER },
            { name: 'card4', type: ParamType.NUMBER },
            { name: 'grade', type: ParamType.NUMBER },
            { name: 'randomId', type: ParamType.ANY, optional: true },
            { name: 'randomValue', type: ParamType.ANY, optional: true },
            { name: 'randomParam', type: ParamType.ANY, optional: true }
        ],
        returns: null,
        category: 'Itens',
        syntax: 'makeitem4 <item>,<amount>,"<map>",<X>,<Y>,<identify>,<refine>,<attribute>,<card1>,<card2>,<card3>,<card4>,<grade>,<RandomIDArray>,<RandomValueArray>,<RandomParamArray>;',
        description: 'Cria item no chão com atributos completos (refino/cartas/grau/opções).'
    },
    makerune: {
        params: [
            { name: 'successBonus', type: ParamType.NUMBER, optional: true },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Itens',
        syntax: 'makerune <% success bonus>{,<char_id>};',
        description: 'Cria runas com bônus de sucesso opcional.'
    },
    mapid2name: {
        params: [
            { name: 'mapId', type: ParamType.NUMBER }
        ],
        returns: ParamType.STRING,
        category: 'Mapa',
        syntax: 'mapid2name(<map ID>);',
        description: 'Converte ID de mapa para nome.'
    },
    mapname2id: {
        params: [
            { name: 'mapName', type: ParamType.STRING }
        ],
        returns: ParamType.NUMBER,
        category: 'Mapa',
        syntax: 'mapname2id("<map name>");',
        description: 'Converte nome de mapa para ID numérico.'
    },
    maprespawnguildid: {
        params: [
            { name: 'map', type: ParamType.STRING },
            { name: 'guildId', type: ParamType.NUMBER },
            { name: 'flag', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Guild',
        syntax: 'maprespawnguildid "<map name>",<guild id>,<flag>;',
        description: 'Define respawn de mapa para guilda (modo WoE).'
    },
    mapwarp: {
        params: [
            { name: 'fromMap', type: ParamType.STRING },
            { name: 'toMap', type: ParamType.STRING },
            { name: 'x', type: ParamType.NUMBER },
            { name: 'y', type: ParamType.NUMBER },
            { name: 'type', type: ParamType.NUMBER, optional: true },
            { name: 'id', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Mapa',
        syntax: 'mapwarp "<from map>","<to map>",<x>,<y>{,<type>,<ID>};',
        description: 'Teleporta todos do mapa origem para destino (opções de tipo/ID).'
    },
    marriage: {
        params: [
            { name: 'spouseName', type: ParamType.STRING }
        ],
        returns: null,
        category: 'Personagem',
        syntax: 'marriage("<spouse name>");',
        description: 'Realiza casamento com o nome informado.'
    },
    mergeitem: {
        params: [
            { name: 'item', type: ParamType.ANY }
        ],
        returns: null,
        category: 'Itens',
        syntax: 'mergeitem({,<char_id>});',
        description: 'Mescla itens em um slot (versão simples).'
    },
    mergeitem2: {
        params: [
            { name: 'item', type: ParamType.ANY },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Itens',
        syntax: 'mergeitem2({<item_id>{,<char_id>}});',
        description: 'Mescla itens permitindo escolher dono/char.'
    },
    misceffect: {
        params: [
            { name: 'effectId', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Efeito',
        syntax: 'misceffect <effect number>;',
        description: 'Exibe efeito visual/sonoro conforme id.'
    },
    mob_setidleevent: {
        params: [
            { name: 'gid', type: ParamType.NUMBER },
            { name: 'event', type: ParamType.STRING }
        ],
        returns: null,
        category: 'Monstros',
        syntax: 'mob_setidleevent <GID>,<event>;',
        description: 'Define evento disparado quando o mob fica ocioso.'
    },
    needed_status_point: {
        params: [
            { name: 'type', type: ParamType.NUMBER },
            { name: 'value', type: ParamType.NUMBER },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Atributos',
        syntax: 'needed_status_point(<type>,<val>{,<char id>});',
        description: 'Retorna pontos necessários para aumentar um atributo.'
    },
    npcshopupdate: {
        params: [
            { name: 'shopName', type: ParamType.STRING },
            { name: 'itemId', type: ParamType.ANY },
            { name: 'price', type: ParamType.NUMBER },
            { name: 'stock', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Loja',
        syntax: 'npcshopupdate "<name>",<item_id>,<price>{,<stock>};',
        description: 'Atualiza preço/estoque de item em shop existente.'
    },
    npcskilleffect: {
        params: [
            { name: 'skill', type: ParamType.ANY },
            { name: 'level', type: ParamType.NUMBER },
            { name: 'x', type: ParamType.NUMBER },
            { name: 'y', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'NPC',
        syntax: 'npcskilleffect <skill id|\"skill name\">,<level>,<x>,<y>;',
        description: 'Executa efeito de skill em coordenadas do mapa.'
    },
    openstorage: {
        params: [],
        returns: null,
        category: 'Armazém',
        syntax: 'openstorage;',
        description: 'Abre o armazém pessoal.'
    },
    openstorage2: {
        params: [
            { name: 'storageId', type: ParamType.NUMBER, optional: true },
            { name: 'mode', type: ParamType.NUMBER, optional: true },
            { name: 'accountId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Armazém',
        syntax: 'openstorage2 <storage_id>{,<mode>{,<account_id>}};',
        description: 'Abre armazém específico com modo/opções.'
    },
    opentips: {
        params: [
            { name: 'tipId', type: ParamType.NUMBER, optional: true },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Interface',
        syntax: 'opentips({<Tip ID>,{<char ID>}});',
        description: 'Exibe dica (tip) no cliente.'
    },
    pcblockmove: {
        params: [
            { name: 'id', type: ParamType.ANY },
            { name: 'option', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Jogador',
        syntax: 'pcblockmove <id>,<option>;',
        description: 'Bloqueia movimento de personagem/conta conforme opção.'
    },
    pcblockskill: {
        params: [
            { name: 'id', type: ParamType.ANY },
            { name: 'option', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Jogador',
        syntax: 'pcblockskill <id>,<option>;',
        description: 'Bloqueia uso de skills do personagem/conta.'
    },
    pcfollow: {
        params: [
            { name: 'id', type: ParamType.ANY },
            { name: 'targetId', type: ParamType.ANY }
        ],
        returns: null,
        category: 'Jogador',
        syntax: 'pcfollow <id>,<target id>;',
        description: 'Faz o personagem seguir o alvo informado.'
    },
    pcstopfollow: {
        params: [
            { name: 'id', type: ParamType.ANY }
        ],
        returns: null,
        category: 'Jogador',
        syntax: 'pcstopfollow <id>;',
        description: 'Faz o personagem parar de seguir.'
    },
    permission_add: {
        params: [
            { name: 'permission', type: ParamType.ANY },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Permissão',
        syntax: 'permission_add(<permission>{,<char_id>});',
        description: 'Adiciona permissão a um jogador.'
    },
    permission_check: {
        params: [
            { name: 'permission', type: ParamType.ANY },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Permissão',
        syntax: 'permission_check(<permission>{,<char_id>});',
        description: 'Verifica se o jogador possui a permissão.'
    },
    permission_remove: {
        params: [
            { name: 'permission', type: ParamType.ANY },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Permissão',
        syntax: 'permission_remove(<permission>{,<char_id>});',
        description: 'Remove permissão do jogador.'
    },
    progressbar_npc: {
        params: [
            { name: 'color', type: ParamType.STRING },
            { name: 'seconds', type: ParamType.NUMBER },
            { name: 'npcName', type: ParamType.STRING, optional: true }
        ],
        returns: null,
        category: 'Interface',
        syntax: 'progressbar_npc "<color>",<seconds>{,"NPC Name"};',
        description: 'Exibe barra de progresso vinculada a um NPC (opcional).'
    },
    pushpc: {
        params: [
            { name: 'direction', type: ParamType.NUMBER },
            { name: 'cells', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Jogador',
        syntax: 'pushpc <direction>,<cells>;',
        description: 'Empurra o jogador na direção por N células.'
    },
    pvpoff: {
        params: [
            { name: 'map', type: ParamType.STRING }
        ],
        returns: null,
        category: 'Mapa',
        syntax: 'pvpoff "<map name>";',
        description: 'Desativa PVP no mapa.'
    },
    pvpon: {
        params: [
            { name: 'map', type: ParamType.STRING }
        ],
        returns: null,
        category: 'Mapa',
        syntax: 'pvpon "<map name>";',
        description: 'Ativa PVP no mapa.'
    },
    recalculatestat: {
        params: [],
        returns: null,
        category: 'Status',
        syntax: 'recalculatestat;',
        description: 'Recalcula atributos do personagem.'
    },
    refineui: {
        params: [
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Interface',
        syntax: 'refineui({<char id>});',
        description: 'Abre interface de refino.'
    },
    removespecialeffect: {
        params: [
            { name: 'effectId', type: ParamType.NUMBER },
            { name: 'target', type: ParamType.NUMBER, optional: true },
            { name: 'npcName', type: ParamType.STRING, optional: true }
        ],
        returns: null,
        category: 'Efeito',
        syntax: 'removespecialeffect <effect number>{,<send_target>{,"<NPC Name>"}};',
        description: 'Remove efeito especial (versão NPC).'
    },
    removespecialeffect2: {
        params: [
            { name: 'effectId', type: ParamType.NUMBER },
            { name: 'target', type: ParamType.NUMBER, optional: true },
            { name: 'playerName', type: ParamType.STRING, optional: true }
        ],
        returns: null,
        category: 'Efeito',
        syntax: 'removespecialeffect2 <effect number>{,<send_target>{,"<Player Name>"}};',
        description: 'Remove efeito especial (versão Player).'
    },
    rentalcountitem: {
        params: [
            { name: 'item', type: ParamType.ANY },
            { name: 'accountId', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Itens',
        syntax: 'rentalcountitem(<item id>{,<accountID>});',
        description: 'Conta itens de aluguel pelo ID no inventário.'
    },
    rentalcountitem2: {
        params: [
            { name: 'item', type: ParamType.ANY },
            { name: 'identify', type: ParamType.NUMBER },
            { name: 'refine', type: ParamType.NUMBER },
            { name: 'attribute', type: ParamType.NUMBER },
            { name: 'card1', type: ParamType.NUMBER },
            { name: 'card2', type: ParamType.NUMBER },
            { name: 'card3', type: ParamType.NUMBER },
            { name: 'card4', type: ParamType.NUMBER },
            { name: 'accountId', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Itens',
        syntax: 'rentalcountitem2(<item id>,<identify>,<refine>,<attribute>,<card1>,<card2>,<card3>,<card4>{,<accountID>});',
        description: 'Conta itens de aluguel com filtros de refino/atributos/cartas.'
    },
    rentalcountitem3: {
        params: [
            { name: 'item', type: ParamType.ANY },
            { name: 'identify', type: ParamType.NUMBER },
            { name: 'refine', type: ParamType.NUMBER },
            { name: 'attribute', type: ParamType.NUMBER },
            { name: 'card1', type: ParamType.NUMBER },
            { name: 'card2', type: ParamType.NUMBER },
            { name: 'card3', type: ParamType.NUMBER },
            { name: 'card4', type: ParamType.NUMBER },
            { name: 'randIdArray', type: ParamType.ANY, optional: true },
            { name: 'randValueArray', type: ParamType.ANY, optional: true },
            { name: 'randParamArray', type: ParamType.ANY, optional: true },
            { name: 'accountId', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Itens',
        syntax: 'rentalcountitem3(<item id>,<identify>,<refine>,<attribute>,<card1>,<card2>,<card3>,<card4>,<RandomIDArray>,<RandomValueArray>,<RandomParamArray>{,<accountID>});',
        description: 'Conta itens de aluguel com filtros avançados e opções randômicas.'
    },
    rentalcountitem4: {
        params: [
            { name: 'item', type: ParamType.ANY },
            { name: 'identify', type: ParamType.NUMBER },
            { name: 'refine', type: ParamType.NUMBER },
            { name: 'attribute', type: ParamType.NUMBER },
            { name: 'card1', type: ParamType.NUMBER },
            { name: 'card2', type: ParamType.NUMBER },
            { name: 'card3', type: ParamType.NUMBER },
            { name: 'card4', type: ParamType.NUMBER },
            { name: 'grade', type: ParamType.NUMBER },
            { name: 'randIdArray', type: ParamType.ANY, optional: true },
            { name: 'randValueArray', type: ParamType.ANY, optional: true },
            { name: 'randParamArray', type: ParamType.ANY, optional: true },
            { name: 'accountId', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Itens',
        syntax: 'rentalcountitem4(<item id>,<identify>,<refine>,<attribute>,<card1>,<card2>,<card3>,<card4>,<grade>,<RandomIDArray>,<RandomValueArray>,<RandomParamArray>{,<accountID>});',
        description: 'Conta itens de aluguel com grau e opções randômicas.'
    },
    rentitem4: {
        params: [
            { name: 'item', type: ParamType.ANY },
            { name: 'time', type: ParamType.NUMBER },
            { name: 'identify', type: ParamType.NUMBER },
            { name: 'refine', type: ParamType.NUMBER },
            { name: 'attribute', type: ParamType.NUMBER },
            { name: 'card1', type: ParamType.NUMBER },
            { name: 'card2', type: ParamType.NUMBER },
            { name: 'card3', type: ParamType.NUMBER },
            { name: 'card4', type: ParamType.NUMBER },
            { name: 'grade', type: ParamType.NUMBER },
            { name: 'randIdArray', type: ParamType.ANY, optional: true },
            { name: 'randValueArray', type: ParamType.ANY, optional: true },
            { name: 'randParamArray', type: ParamType.ANY, optional: true },
            { name: 'accountId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Itens',
        syntax: 'rentitem4 <item id>,<time>,<identify>,<refine>,<attribute>,<card1>,<card2>,<card3>,<card4>,<grade>,<RandomIDArray>,<RandomValueArray>,<RandomParamArray>{,<account_id>};',
        description: 'Entrega item de aluguel com grau e opções randômicas.'
    },
    repair: {
        params: [
            { name: 'brokenItemNumber', type: ParamType.NUMBER, optional: true },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Equipamentos',
        syntax: 'repair <broken item number>{,<char_id>};',
        description: 'Conserta o item quebrado do jogador (ou id específico).'
    },
    repairall: {
        params: [
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Equipamentos',
        syntax: 'repairall {<char_id>};',
        description: 'Conserta todos os itens quebrados do jogador.'
    },
    resetfeel: {
        params: [
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Status',
        syntax: 'resetfeel({<char_id>});',
        description: 'Reseta o “feel” do personagem.'
    },
    resethate: {
        params: [
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Status',
        syntax: 'resethate({<char_id>});',
        description: 'Reseta o “hate” acumulado em mecânicas de ódio/aggro.'
    },
    resetlvl: {
        params: [
            { name: 'actionType', type: ParamType.NUMBER, optional: true },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Personagem',
        syntax: 'resetlvl <action type>{,<char_id>};',
        description: 'Reseta nível/atributos conforme actionType.'
    },
    return: {
        params: [
            { name: 'value', type: ParamType.ANY, optional: true }
        ],
        returns: ParamType.ANY,
        category: 'Fluxo',
        syntax: 'return {<value>};',
        description: 'Retorna valor e encerra a função.'
    },
    searchitem: {
        params: [
            { name: 'arrayName', type: ParamType.ANY },
            { name: 'itemName', type: ParamType.STRING }
        ],
        returns: null,
        category: 'Itens',
        syntax: 'searchitem <array name>,"<item name>";',
        description: 'Procura itens pelo nome e preenche array.'
    },
    searchstores: {
        params: [
            { name: 'uses', type: ParamType.NUMBER },
            { name: 'effect', type: ParamType.NUMBER },
            { name: 'mapName', type: ParamType.STRING, optional: true }
        ],
        returns: null,
        category: 'Loja',
        syntax: 'searchstores <uses>,<effect>{,"<map name>"};',
        description: 'Abre janela de busca por lojas de venda/compra com efeito escolhido.'
    },
    set_reputation_points: {
        params: [
            { name: 'type', type: ParamType.NUMBER },
            { name: 'points', type: ParamType.NUMBER },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Reputação',
        syntax: 'set_reputation_points(<type>,<points>{,<char id>})',
        description: 'Define pontos de reputação do grupo <type> para o jogador (ou charId).'
    },
    setcastledata: {
        params: [
            { name: 'map', type: ParamType.STRING },
            { name: 'type', type: ParamType.NUMBER },
            { name: 'value', type: ParamType.ANY }
        ],
        returns: null,
        category: 'Castelo',
        syntax: 'setcastledata "<map name>",<type>,<value>;',
        description: 'Altera dados do castelo (economia, defesa, guilda etc) e envia ao servidor.'
    },
    setoption: {
        params: [
            { name: 'option', type: ParamType.NUMBER },
            { name: 'flag', type: ParamType.NUMBER, optional: true },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Status',
        syntax: 'setoption <option number>{,<flag>{,<char_id>}};',
        description: 'Ativa ou remove opções/estados especiais do personagem.'
    },
    setunittitle: {
        params: [
            { name: 'gid', type: ParamType.NUMBER },
            { name: 'title', type: ParamType.STRING }
        ],
        returns: null,
        category: 'Unidades',
        syntax: 'setunittitle <GID>,<title>;',
        description: 'Aplica um título personalizado a uma unidade pelo GID.'
    },
    skillpointcount: {
        params: [
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Skills',
        syntax: 'skillpointcount({<char_id>});',
        description: 'Retorna o total de pontos de skill (livres + gastos) do personagem.'
    },
    storagecountitem2: {
        params: [
            { name: 'item', type: ParamType.ANY },
            { name: 'identify', type: ParamType.NUMBER },
            { name: 'refine', type: ParamType.NUMBER },
            { name: 'attribute', type: ParamType.NUMBER },
            { name: 'card1', type: ParamType.NUMBER },
            { name: 'card2', type: ParamType.NUMBER },
            { name: 'card3', type: ParamType.NUMBER },
            { name: 'card4', type: ParamType.NUMBER },
            { name: 'accountId', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Armazém',
        syntax: 'storagecountitem2(<item id>,<identify>,<refine>,<attribute>,<card1>,<card2>,<card3>,<card4>{,<accountID>});',
        description: 'Conta itens no armazém com filtros de identificação, refino, atributo e cartas.'
    },
    storagedelitem: {
        params: [
            { name: 'item', type: ParamType.ANY },
            { name: 'amount', type: ParamType.NUMBER },
            { name: 'accountId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Armazém',
        syntax: 'storagedelitem <item>,<amount>{,<account ID>};',
        description: 'Remove quantidade informada de um item do armazém do jogador.'
    },
    storagedelitem2: {
        params: [
            { name: 'item', type: ParamType.ANY },
            { name: 'amount', type: ParamType.NUMBER },
            { name: 'identify', type: ParamType.NUMBER },
            { name: 'refine', type: ParamType.NUMBER },
            { name: 'attribute', type: ParamType.NUMBER },
            { name: 'card1', type: ParamType.NUMBER },
            { name: 'card2', type: ParamType.NUMBER },
            { name: 'card3', type: ParamType.NUMBER },
            { name: 'card4', type: ParamType.NUMBER },
            { name: 'accountId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Armazém',
        syntax: 'storagedelitem2 <item>,<amount>,<identify>,<refine>,<attribute>,<card1>,<card2>,<card3>,<card4>{,<account ID>};',
        description: 'Remove item do armazém com combinação exata de refino/atributos/cartas.'
    },
    successremovecards: {
        params: [
            { name: 'equipSlot', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Equipamentos',
        syntax: 'successremovecards <equipment slot>;',
        description: 'Remove cartas do slot do equipamento, devolvendo-as ao jogador com efeito de sucesso.'
    },
    switch: {
        params: [
            { name: 'expression', type: ParamType.ANY }
        ],
        returns: null,
        category: 'Fluxo',
        syntax: 'switch (<expression>);',
        description: 'Estrutura condicional múltipla que compara a expressão com diversos casos.'
    },
    traitstatusup: {
        params: [
            { name: 'stat', type: ParamType.NUMBER },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Status',
        syntax: 'traitstatusup <stat>{,<char_id>};',
        description: 'Incrementa em 1 o atributo de traço informado.'
    },
    traitstatusup2: {
        params: [
            { name: 'stat', type: ParamType.NUMBER },
            { name: 'amount', type: ParamType.NUMBER },
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Status',
        syntax: 'traitstatusup2 <stat>,<amount>{,<char_id>};',
        description: 'Altera o atributo de traço em <amount> (positivo ou negativo).'
    },
    transform: {
        params: [
            { name: 'monster', type: ParamType.ANY },
            { name: 'durationMs', type: ParamType.NUMBER },
            { name: 'scType', type: ParamType.NUMBER, optional: true },
            { name: 'val1', type: ParamType.NUMBER, optional: true },
            { name: 'val2', type: ParamType.NUMBER, optional: true },
            { name: 'val3', type: ParamType.NUMBER, optional: true },
            { name: 'val4', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Transformação',
        syntax: 'transform <monster ID>,<duration>{,<sc type>,<val1>,<val2>,<val3>,<val4>};',
        description: 'Transforma o jogador em monstro pelo tempo indicado, aplicando status opcional.'
    },
    undisguise: {
        params: [
            { name: 'charId', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Visual',
        syntax: 'undisguise {<char_id>};',
        description: 'Remove o disfarce/sprite de monstro do personagem.'
    },
    unitblockmove: {
        params: [
            { name: 'id', type: ParamType.ANY },
            { name: 'option', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Unidades',
        syntax: 'unitblockmove <id>,<option>;',
        description: 'Impede (1) ou libera (0) o movimento da unidade informada.'
    },
    unitblockskill: {
        params: [
            { name: 'id', type: ParamType.ANY },
            { name: 'option', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Unidades',
        syntax: 'unitblockskill <id>,<option>;',
        description: 'Bloqueia (1) ou libera (0) o uso de skills da unidade informada.'
    },
    unittalk: {
        params: [
            { name: 'gid', type: ParamType.NUMBER },
            { name: 'text', type: ParamType.STRING },
            { name: 'flag', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Unidades',
        syntax: 'unittalk <GID>,"<text>"{,<flag>};',
        description: 'Faz a unidade falar a mensagem informada (sem prefixar nome).'
    },
    unitwalkto: {
        params: [
            { name: 'gid', type: ParamType.NUMBER },
            { name: 'targetGid', type: ParamType.NUMBER },
            { name: 'eventLabel', type: ParamType.STRING, optional: true }
        ],
        returns: null,
        category: 'Unidades',
        syntax: 'unitwalkto <GID>,<Target GID>{,"<event label>"};',
        description: 'Faz a unidade caminhar até outra unidade/target, opcional evento ao chegar.'
    },
    unloadnpc: {
        params: [
            { name: 'npcName', type: ParamType.STRING }
        ],
        returns: null,
        category: 'NPC',
        syntax: 'unloadnpc "<NPC object name>";',
        description: 'Descarrega totalmente um NPC e todas as duplicatas.'
    },
    vip_status: {
        params: [
            { name: 'type', type: ParamType.NUMBER },
            { name: 'charName', type: ParamType.STRING, optional: true }
        ],
        returns: ParamType.ANY,
        category: 'VIP',
        syntax: 'vip_status(<type>,{"<character name>"});',
        description: 'Retorna informações sobre o status VIP do jogador (ou nome informado).'
    },
    vip_time: {
        params: [
            { name: 'time', type: ParamType.NUMBER },
            { name: 'charName', type: ParamType.STRING, optional: true }
        ],
        returns: null,
        category: 'VIP',
        syntax: 'vip_time <time>,{"<character name>"};',
        description: 'Ajusta (soma/subtrai) o tempo de VIP do jogador em minutos.'
    },
    waitingroomkick: {
        params: [
            { name: 'npcName', type: ParamType.STRING },
            { name: 'charName', type: ParamType.STRING }
        ],
        returns: null,
        category: 'Sala de Espera',
        syntax: 'waitingroomkick "<NPC object name>","<character name>";',
        description: 'Expulsa o personagem indicado da sala de espera do NPC.'
    },
    warpportal: {
        params: [
            { name: 'sourceX', type: ParamType.NUMBER },
            { name: 'sourceY', type: ParamType.NUMBER },
            { name: 'map', type: ParamType.STRING },
            { name: 'targetX', type: ParamType.NUMBER },
            { name: 'targetY', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Teleporte',
        syntax: 'warpportal <source x>,<source y>,"<map name>",<target x>,<target y>;',
        description: 'Cria um portal de teleporte como a habilidade Warp Portal.'
    },
    wedding: {
        params: [],
        returns: null,
        category: 'Visual',
        syntax: 'wedding;',
        description: 'Dispara efeitos de casamento (música e confetes) no personagem.'
    },
    while: {
        params: [
            { name: 'condition', type: ParamType.ANY }
        ],
        returns: null,
        category: 'Fluxo',
        syntax: 'while (<condition>) <statement>;',
        description: 'Laço de repetição: executa o bloco enquanto a condição for verdadeira.'
    },
    setpcblock: {
        params: [
            { name: 'type', type: ParamType.NUMBER },
            { name: 'flag', type: ParamType.NUMBER },
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: null,
        category: 'Jogador',
        description: 'Define bloqueio de ação do jogador.'
    },
    getpcblock: {
        params: [
            { name: 'charid', type: ParamType.NUMBER, optional: true }
        ],
        returns: ParamType.NUMBER,
        category: 'Jogador',
        description: 'Obtém bloqueio de ação do jogador.'
    },
    specialpopup: {
        params: [
            { name: 'popupId', type: ParamType.NUMBER }
        ],
        returns: null,
        category: 'Interface',
        description: 'Exibe um popup especial para o jogador.'
    }
};

// Get command info
function getCommandInfo(name) {
    return COMMANDS[name] || null;
}

// Check if a name is a known command
function isCommand(name) {
    return name in COMMANDS;
}

// Export for use in other modules
if (typeof window !== 'undefined') {
    window.ParamType = ParamType;
    window.COMMANDS = COMMANDS;
    window.getCommandInfo = getCommandInfo;
    window.isCommand = isCommand;
}

