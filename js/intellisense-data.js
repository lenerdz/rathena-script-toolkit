/**
 * IntelliSense Data for rAthena Script IDE
 * Based on script_commands.txt documentation
 */

// Built-in Variables (Special Variables)
const BUILTIN_VARIABLES = [
    // Character Stats
    {
        name: 'Zeny',
        type: 'int',
        scope: 'character',
        description: 'Quantidade de Zeny do jogador',
        example: 'if (Zeny >= 1000) { Zeny -= 1000; }'
    },
    {
        name: 'Hp',
        type: 'int',
        scope: 'character',
        description: 'HP atual do jogador',
        example: 'if (Hp < MaxHp / 2) { heal MaxHp, 0; }'
    },
    {
        name: 'MaxHp',
        type: 'int',
        scope: 'character',
        description: 'HP máximo do jogador',
        example: 'mes "Seu HP máximo é: " + MaxHp;'
    },
    {
        name: 'Sp',
        type: 'int',
        scope: 'character',
        description: 'SP atual do jogador',
        example: 'if (Sp < 50) { heal 0, 50; }'
    },
    {
        name: 'MaxSp',
        type: 'int',
        scope: 'character',
        description: 'SP máximo do jogador',
        example: 'mes "Seu SP máximo é: " + MaxSp;'
    },
    {
        name: 'StatusPoint',
        type: 'int',
        scope: 'character',
        description: 'Pontos de status disponíveis',
        example: 'if (StatusPoint > 0) { mes "Você tem pontos para distribuir"; }'
    },
    {
        name: 'SkillPoint',
        type: 'int',
        scope: 'character',
        description: 'Pontos de skill disponíveis',
        example: 'if (SkillPoint > 0) { mes "Você tem pontos de skill"; }'
    },
    {
        name: 'BaseLevel',
        type: 'int',
        scope: 'character',
        description: 'Nível base do personagem',
        example: 'if (BaseLevel >= 99) { mes "Você está no nível máximo!"; }'
    },
    {
        name: 'JobLevel',
        type: 'int',
        scope: 'character',
        description: 'Nível de classe do personagem',
        example: 'if (JobLevel >= 50) { mes "Job level máximo!"; }'
    },
    {
        name: 'BaseExp',
        type: 'int',
        scope: 'character',
        description: 'Experiência base atual',
        example: 'mes "Exp base: " + BaseExp;'
    },
    {
        name: 'JobExp',
        type: 'int',
        scope: 'character',
        description: 'Experiência de classe atual',
        example: 'mes "Exp job: " + JobExp;'
    },
    {
        name: 'NextBaseExp',
        type: 'int',
        scope: 'character',
        description: 'Experiência necessária para próximo nível base',
        example: 'mes "Faltam " + (NextBaseExp - BaseExp) + " de exp";'
    },
    {
        name: 'NextJobExp',
        type: 'int',
        scope: 'character',
        description: 'Experiência necessária para próximo nível de classe',
        example: 'mes "Faltam " + (NextJobExp - JobExp) + " de exp";'
    },
    
    // Character Info
    {
        name: 'Class',
        type: 'int',
        scope: 'character',
        description: 'ID da classe do personagem',
        example: 'if (Class == Job_Swordman) { mes "Você é espadachim!"; }'
    },
    {
        name: 'Upper',
        type: 'int',
        scope: 'character',
        description: 'Tipo de classe (0=Normal, 1=Rebirth, 2=Baby)',
        example: 'if (Upper == 1) { mes "Você é rebirth!"; }'
    },
    {
        name: 'Sex',
        type: 'int',
        scope: 'character',
        description: 'Sexo do personagem (0=Feminino, 1=Masculino)',
        example: 'if (Sex == 1) { mes "Olá, senhor!"; } else { mes "Olá, senhora!"; }'
    },
    {
        name: 'Weight',
        type: 'int',
        scope: 'character',
        description: 'Peso atual carregado',
        example: 'if (Weight > MaxWeight * 0.9) { mes "Você está sobrecarregado!"; }'
    },
    {
        name: 'MaxWeight',
        type: 'int',
        scope: 'character',
        description: 'Peso máximo que pode carregar',
        example: 'mes "Capacidade: " + Weight + "/" + MaxWeight;'
    },
    
    // Attributes
    {
        name: 'Str',
        type: 'int',
        scope: 'character',
        description: 'Força do personagem',
        example: 'if (Str >= 99) { mes "Força máxima!"; }'
    },
    {
        name: 'Agi',
        type: 'int',
        scope: 'character',
        description: 'Agilidade do personagem',
        example: 'if (Agi >= 99) { mes "Agilidade máxima!"; }'
    },
    {
        name: 'Vit',
        type: 'int',
        scope: 'character',
        description: 'Vitalidade do personagem',
        example: 'if (Vit >= 99) { mes "Vitalidade máxima!"; }'
    },
    {
        name: 'Int',
        type: 'int',
        scope: 'character',
        description: 'Inteligência do personagem',
        example: 'if (Int >= 99) { mes "Inteligência máxima!"; }'
    },
    {
        name: 'Dex',
        type: 'int',
        scope: 'character',
        description: 'Destreza do personagem',
        example: 'if (Dex >= 99) { mes "Destreza máxima!"; }'
    },
    {
        name: 'Luk',
        type: 'int',
        scope: 'character',
        description: 'Sorte do personagem',
        example: 'if (Luk >= 99) { mes "Sorte máxima!"; }'
    }
];

// Job Constants (Class IDs)
const JOB_CONSTANTS = [
    // Novice
    { name: 'Job_Novice', value: 0, description: 'Aprendiz' },
    { name: 'Job_Novice_High', value: 4001, description: 'Aprendiz Transcendente' },
    { name: 'Job_Baby', value: 4023, description: 'Baby Aprendiz' },
    
    // First Classes
    { name: 'Job_Swordman', value: 1, description: 'Espadachim' },
    { name: 'Job_Mage', value: 2, description: 'Mago' },
    { name: 'Job_Archer', value: 3, description: 'Arqueiro' },
    { name: 'Job_Acolyte', value: 4, description: 'Noviço' },
    { name: 'Job_Merchant', value: 5, description: 'Mercador' },
    { name: 'Job_Thief', value: 6, description: 'Gatuno' },
    
    // Second Classes
    { name: 'Job_Knight', value: 7, description: 'Cavaleiro' },
    { name: 'Job_Priest', value: 8, description: 'Sacerdote' },
    { name: 'Job_Wizard', value: 9, description: 'Bruxo' },
    { name: 'Job_Blacksmith', value: 10, description: 'Ferreiro' },
    { name: 'Job_Hunter', value: 11, description: 'Caçador' },
    { name: 'Job_Assassin', value: 12, description: 'Mercenário' },
    { name: 'Job_Crusader', value: 14, description: 'Templário' },
    { name: 'Job_Monk', value: 15, description: 'Monge' },
    { name: 'Job_Sage', value: 16, description: 'Sábio' },
    { name: 'Job_Rogue', value: 17, description: 'Arruaceiro' },
    { name: 'Job_Alchemist', value: 18, description: 'Alquimista' },
    { name: 'Job_Bard', value: 19, description: 'Bardo' },
    { name: 'Job_Dancer', value: 20, description: 'Odalisca' },
    
    // Transcendent Classes
    { name: 'Job_Lord_Knight', value: 4008, description: 'Lorde' },
    { name: 'Job_High_Priest', value: 4009, description: 'Sumo Sacerdote' },
    { name: 'Job_High_Wizard', value: 4010, description: 'Arquimago' },
    { name: 'Job_Whitesmith', value: 4011, description: 'Mestre Ferreiro' },
    { name: 'Job_Sniper', value: 4012, description: 'Atirador de Elite' },
    { name: 'Job_Assassin_Cross', value: 4013, description: 'Algoz' },
    { name: 'Job_Paladin', value: 4015, description: 'Paladino' },
    { name: 'Job_Champion', value: 4016, description: 'Campeão' },
    { name: 'Job_Professor', value: 4017, description: 'Professor' },
    { name: 'Job_Stalker', value: 4018, description: 'Desordeiro' },
    { name: 'Job_Creator', value: 4019, description: 'Criador' },
    { name: 'Job_Clown', value: 4020, description: 'Menestrel' },
    { name: 'Job_Gypsy', value: 4021, description: 'Cigana' },
    
    // Extended Classes
    { name: 'Job_Taekwon', value: 4046, description: 'Taekwon' },
    { name: 'Job_Star_Gladiator', value: 4047, description: 'Espiritualista' },
    { name: 'Job_Soul_Linker', value: 4049, description: 'Espiritualista' },
    { name: 'Job_Gunslinger', value: 24, description: 'Justiceiro' },
    { name: 'Job_Ninja', value: 25, description: 'Ninja' },
    
    // Third Classes
    { name: 'Job_Rune_Knight', value: 4054, description: 'Cavaleiro Rúnico' },
    { name: 'Job_Warlock', value: 4055, description: 'Arcano' },
    { name: 'Job_Ranger', value: 4056, description: 'Sentinela' },
    { name: 'Job_Arch_Bishop', value: 4057, description: 'Arcebispo' },
    { name: 'Job_Mechanic', value: 4058, description: 'Mecânico' },
    { name: 'Job_Guillotine_Cross', value: 4059, description: 'Renegado' },
    { name: 'Job_Royal_Guard', value: 4066, description: 'Guardião Real' },
    { name: 'Job_Sorcerer', value: 4067, description: 'Feiticeiro' },
    { name: 'Job_Minstrel', value: 4068, description: 'Trovador' },
    { name: 'Job_Wanderer', value: 4069, description: 'Musa' },
    { name: 'Job_Sura', value: 4070, description: 'Shura' },
    { name: 'Job_Genetic', value: 4071, description: 'Bioquímico' },
    { name: 'Job_Shadow_Chaser', value: 4072, description: 'Renegado' }
];

// Status Effect Constants
const STATUS_CONSTANTS = [
    { name: 'SC_STONE', value: 0, description: 'Petrificado' },
    { name: 'SC_FREEZE', value: 1, description: 'Congelado' },
    { name: 'SC_STUN', value: 2, description: 'Atordoado' },
    { name: 'SC_SLEEP', value: 3, description: 'Dormindo' },
    { name: 'SC_POISON', value: 4, description: 'Envenenado' },
    { name: 'SC_CURSE', value: 5, description: 'Amaldiçoado' },
    { name: 'SC_SILENCE', value: 6, description: 'Silenciado' },
    { name: 'SC_CONFUSION', value: 7, description: 'Confuso' },
    { name: 'SC_BLIND', value: 8, description: 'Cego' },
    { name: 'SC_BLEEDING', value: 9, description: 'Sangrando' },
    { name: 'SC_DPOISON', value: 10, description: 'Envenenamento Mortal' },
    { name: 'SC_FEAR', value: 11, description: 'Medo' },
    { name: 'SC_COLD', value: 12, description: 'Frio' },
    { name: 'SC_BURNING', value: 13, description: 'Queimando' },
    { name: 'SC_DEEP_SLEEP', value: 14, description: 'Sono Profundo' },
    { name: 'SC_CRYSTALIZE', value: 15, description: 'Cristalizado' },
    
    // Positive Status
    { name: 'SC_BLESSING', value: 20, description: 'Benção' },
    { name: 'SC_INCREASEAGI', value: 21, description: 'Aumentar Agilidade' },
    { name: 'SC_ANGELUS', value: 22, description: 'Angelus' },
    { name: 'SC_IMPOSITIO', value: 23, description: 'Impositio Manus' },
    { name: 'SC_SUFFRAGIUM', value: 24, description: 'Suffragium' },
    { name: 'SC_ASPERSIO', value: 25, description: 'Aspersio' },
    { name: 'SC_KYRIE', value: 26, description: 'Kyrie Eleison' },
    { name: 'SC_MAGNIFICAT', value: 27, description: 'Magnificat' },
    { name: 'SC_GLORIA', value: 28, description: 'Gloria' },
    { name: 'SC_ASSUMPTIO', value: 29, description: 'Assumptio' }
];

// Mapflag Constants
const MAPFLAG_CONSTANTS = [
    { name: 'mf_nomemo', description: 'Impede uso de memo/warp portal' },
    { name: 'mf_noteleport', description: 'Impede teleporte' },
    { name: 'mf_nosave', description: 'Impede definir save point' },
    { name: 'mf_nobranch', description: 'Impede uso de Dead Branch' },
    { name: 'mf_nopenalty', description: 'Remove penalidade de morte' },
    { name: 'mf_nozenypenalty', description: 'Remove perda de zeny ao morrer' },
    { name: 'mf_pvp', description: 'Ativa modo PvP' },
    { name: 'mf_pvp_noparty', description: 'PvP sem party' },
    { name: 'mf_pvp_noguild', description: 'PvP sem guild' },
    { name: 'mf_gvg', description: 'Ativa modo GvG (War of Emperium)' },
    { name: 'mf_gvg_noparty', description: 'GvG sem party' },
    { name: 'mf_gvg_castle', description: 'Castelo GvG' },
    { name: 'mf_battleground', description: 'Campo de batalha' },
    { name: 'mf_noskill', description: 'Impede uso de skills' },
    { name: 'mf_noicewall', description: 'Impede Ice Wall' },
    { name: 'mf_nowarp', description: 'Impede warp' },
    { name: 'mf_nowarpto', description: 'Impede warp para este mapa' },
    { name: 'mf_noreturn', description: 'Impede retorno' },
    { name: 'mf_monster_noteleport', description: 'Monstros não podem teleportar' },
    { name: 'mf_notrade', description: 'Impede trade' },
    { name: 'mf_nopvp', description: 'Desativa PvP' },
    { name: 'mf_noexp', description: 'Sem ganho de experiência' },
    { name: 'mf_nodrop', description: 'Items não dropam ao morrer' },
    { name: 'mf_nightenabled', description: 'Ativa ciclo dia/noite' }
];

// Variable Prefix Information
const VARIABLE_PREFIXES = {
    '': {
        scope: 'character',
        persistence: 'permanent',
        description: 'Variável permanente do personagem',
        color: '#98c379',
        example: 'my_var = 10;'
    },
    '@': {
        scope: 'character',
        persistence: 'temporary',
        description: 'Variável temporária (sessão)',
        color: '#e5c07b',
        example: '@temp_var = 20;'
    },
    '$': {
        scope: 'global',
        persistence: 'permanent',
        description: 'Variável global permanente',
        color: '#e06c75',
        example: '$global_var = 30;'
    },
    '$@': {
        scope: 'global',
        persistence: 'temporary',
        description: 'Variável global temporária',
        color: '#ff7b00',
        example: '$@temp_global = 40;'
    },
    '.': {
        scope: 'npc',
        persistence: 'permanent',
        description: 'Variável do NPC',
        color: '#61afef',
        example: '.npc_var = 50;'
    },
    '.@': {
        scope: 'scope',
        persistence: 'temporary',
        description: 'Variável de escopo local',
        color: '#c678dd',
        example: '.@local_var = 60;'
    },
    "'": {
        scope: 'instance',
        persistence: 'temporary',
        description: 'Variável de instância',
        color: '#56b6c2',
        example: "'instance_var = 70;"
    },
    '#': {
        scope: 'account',
        persistence: 'permanent',
        description: 'Variável permanente da conta',
        color: '#7cb342',
        example: '#account_var = 80;'
    },
    '##': {
        scope: 'account_global',
        persistence: 'permanent',
        description: 'Variável global permanente da conta',
        color: '#d32f2f',
        example: '##global_account = 90;'
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        BUILTIN_VARIABLES,
        JOB_CONSTANTS,
        STATUS_CONSTANTS,
        MAPFLAG_CONSTANTS,
        VARIABLE_PREFIXES
    };
}






