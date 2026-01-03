# Aula 13: Matemática e Cálculos - Operações Numéricas Avançadas

## 🎯 Objetivo da Aula

Dominar operações matemáticas avançadas, implementar fórmulas complexas, criar sistemas de cálculo de dano, desenvolver economia balanceada, construir sistemas de progressão, e aplicar matemática em game design.

**Duração estimada:** 2h30  
**Nível:** Avançado  
**Pré-requisito:** Aulas 01-12

---

## 📖 Operadores Matemáticos

### Operadores Básicos

```javascript
//═══════════════════════════════════════════════════════════
// OPERADORES MATEMÁTICOS
//═══════════════════════════════════════════════════════════

// ══════════════════════════════════════════════════════
// ARITMÉTICOS
// ══════════════════════════════════════════════════════

.@soma = 10 + 5;        // 15
.@sub = 10 - 5;         // 5
.@mult = 10 * 5;        // 50
.@div = 10 / 5;         // 2 (divisão inteira!)
.@mod = 10 % 3;         // 1 (resto da divisão)

// ══════════════════════════════════════════════════════
// INCREMENTO/DECREMENTO
// ══════════════════════════════════════════════════════

.@i++;                  // .@i = .@i + 1
.@i--;                  // .@i = .@i - 1
.@i += 5;               // .@i = .@i + 5
.@i -= 3;               // .@i = .@i - 3
.@i *= 2;               // .@i = .@i * 2
.@i /= 2;               // .@i = .@i / 2

// ══════════════════════════════════════════════════════
// FUNÇÕES MATEMÁTICAS (simuladas)
// ══════════════════════════════════════════════════════

// rAthena não tem sqrt, pow, etc nativamente
// Implementamos manualmente!
```

### Analogia do Mundo Real

```
CALCULADORA:

Sem Funções:             Com Funções:
════════════            ═════════════

x² = x * x              .@quad = callsub(L_Pow, x, 2)
√x = ?                  .@raiz = callsub(L_Sqrt, x)
x³ = x * x * x          .@cubo = callsub(L_Pow, x, 3)

Repetitivo              Reutilizável
```

---

## 💡 Biblioteca Matemática

```javascript
//═══════════════════════════════════════════════════════════
// BIBLIOTECA MATEMÁTICA COMPLETA
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: POW (Potência)
// x^y
// ═══════════════════════════════════════════════════════════
function	script	Pow	{
	.@base = getarg(0);
	.@exp = getarg(1);
	
	if (.@exp == 0) return 1;
	if (.@exp == 1) return .@base;
	
	.@result = 1;
	for (.@i = 0; .@i < .@exp; .@i++) {
		.@result *= .@base;
	}
	
	return .@result;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: SQRT (Raiz Quadrada - Método de Newton)
// ═══════════════════════════════════════════════════════════
function	script	Sqrt	{
	.@n = getarg(0);
	
	if (.@n == 0) return 0;
	if (.@n == 1) return 1;
	if (.@n < 0) return -1;  // Erro: número negativo
	
	// Método de Newton
	.@x = .@n / 2;
	
	for (.@i = 0; .@i < 10; .@i++) {  // 10 iterações
		.@x = (.@x + (.@n / .@x)) / 2;
	}
	
	return .@x;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: ABS (Valor Absoluto)
// ═══════════════════════════════════════════════════════════
function	script	Abs	{
	.@n = getarg(0);
	return (.@n < 0) ? -.@n : .@n;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: MIN/MAX
// ═══════════════════════════════════════════════════════════
function	script	Min	{
	.@a = getarg(0);
	.@b = getarg(1);
	return (.@a < .@b) ? .@a : .@b;
}

function	script	Max	{
	.@a = getarg(0);
	.@b = getarg(1);
	return (.@a > .@b) ? .@a : .@b;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: CLAMP (Limitar entre min e max)
// ═══════════════════════════════════════════════════════════
function	script	Clamp	{
	.@value = getarg(0);
	.@min = getarg(1);
	.@max = getarg(2);
	
	if (.@value < .@min) return .@min;
	if (.@value > .@max) return .@max;
	return .@value;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: LERP (Interpolação Linear)
// lerp(a, b, t) = a + (b - a) * t
// t = 0: retorna a
// t = 1: retorna b
// t = 0.5: meio do caminho
// ═══════════════════════════════════════════════════════════
function	script	Lerp	{
	.@a = getarg(0);
	.@b = getarg(1);
	.@t = getarg(2);  // 0-100 (porcentagem)
	
	.@diff = .@b - .@a;
	.@result = .@a + ((.@diff * .@t) / 100);
	
	return .@result;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: PERCENT (Calcular X% de Y)
// ═══════════════════════════════════════════════════════════
function	script	PercentOf	{
	.@percent = getarg(0);
	.@value = getarg(1);
	
	return (.@value * .@percent) / 100;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: PERCENTAGE (Y é X% de qual valor?)
// ═══════════════════════════════════════════════════════════
function	script	Percentage	{
	.@current = getarg(0);
	.@max = getarg(1);
	
	if (.@max == 0) return 0;
	
	return (.@current * 100) / .@max;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: DISTANCE (Distância euclidiana)
// d = √((x2-x1)² + (y2-y1)²)
// ═══════════════════════════════════════════════════════════
function	script	Distance	{
	.@x1 = getarg(0);
	.@y1 = getarg(1);
	.@x2 = getarg(2);
	.@y2 = getarg(3);
	
	.@dx = .@x2 - .@x1;
	.@dy = .@y2 - .@y1;
	
	.@sq = (.@dx * .@dx) + (.@dy * .@dy);
	.@dist = callfunc("Sqrt", .@sq);
	
	return .@dist;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: FACTORIAL
// n! = n * (n-1) * (n-2) * ... * 1
// ═══════════════════════════════════════════════════════════
function	script	Factorial	{
	.@n = getarg(0);
	
	if (.@n == 0 || .@n == 1) return 1;
	
	.@result = 1;
	for (.@i = 2; .@i <= .@n; .@i++) {
		.@result *= .@i;
	}
	
	return .@result;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: GCD (Maior Divisor Comum - Algoritmo de Euclides)
// ═══════════════════════════════════════════════════════════
function	script	GCD	{
	.@a = getarg(0);
	.@b = getarg(1);
	
	while (.@b != 0) {
		.@temp = .@b;
		.@b = .@a % .@b;
		.@a = .@temp;
	}
	
	return .@a;
}

// ═══════════════════════════════════════════════════════════
// FUNÇÃO: LCM (Mínimo Múltiplo Comum)
// lcm(a, b) = (a * b) / gcd(a, b)
// ═══════════════════════════════════════════════════════════
function	script	LCM	{
	.@a = getarg(0);
	.@b = getarg(1);
	
	.@gcd = callfunc("GCD", .@a, .@b);
	.@lcm = (.@a * .@b) / .@gcd;
	
	return .@lcm;
}
```

---

## 📊 Exemplo 1: Sistema de Cálculo de Dano

```javascript
//═══════════════════════════════════════════════════════════
// SISTEMA DE CÁLCULO DE DANO
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Damage Calculator	4_M_SAGE_C	{
	
	mes "[Damage Calculator]";
	mes "Calcular dano de ataque!";
	next;
	
	// ══════════════════════════════════════════════════════
	// STATS DO ATACANTE
	// ══════════════════════════════════════════════════════
	
	mes "[Damage Calculator]";
	mes "^00FF00ATACANTE^000000";
	mes " ";
	mes "ATK: ^FFD700100^000000";
	mes "Força: ^FFD70050^000000";
	mes "Nível: ^FFD700" + BaseLevel + "^000000";
	next;
	
	.@atk = 100;
	.@str = 50;
	.@atk_level = BaseLevel;
	
	// ══════════════════════════════════════════════════════
	// STATS DO DEFENSOR
	// ══════════════════════════════════════════════════════
	
	mes "[Damage Calculator]";
	mes "^FF0000DEFENSOR^000000";
	mes " ";
	mes "DEF: ^FFD70050^000000";
	mes "VIT: ^FFD70030^000000";
	mes "Nível: ^FFD70070^000000";
	next;
	
	.@def = 50;
	.@vit = 30;
	.@def_level = 70;
	
	// ══════════════════════════════════════════════════════
	// FÓRMULA DE DANO (inspirada em RO)
	// ══════════════════════════════════════════════════════
	// BaseDamage = ATK + (STR * 2)
	// LevelBonus = ATK_Level / 5
	// Defense = DEF + (VIT / 2)
	// 
	// FinalDamage = (BaseDamage + LevelBonus - Defense) * Variance
	// Variance = 95% a 105% (rand)
	// ══════════════════════════════════════════════════════
	
	.@base_damage = .@atk + (.@str * 2);
	.@level_bonus = .@atk_level / 5;
	.@defense = .@def + (.@vit / 2);
	
	.@raw_damage = .@base_damage + .@level_bonus - .@defense;
	
	// Garantir mínimo
	if (.@raw_damage < 1) {
		.@raw_damage = 1;
	}
	
	// Variance (95% a 105%)
	.@variance = rand(95, 105);
	.@final_damage = (.@raw_damage * .@variance) / 100;
	
	// ══════════════════════════════════════════════════════
	// MOSTRAR BREAKDOWN
	// ══════════════════════════════════════════════════════
	
	mes "[Damage Calculator]";
	mes "^FFD700═══ CÁLCULO DE DANO ═══^000000";
	mes " ";
	mes "Base Damage:";
	mes "  ATK: " + .@atk;
	mes "  STR bonus: " + (.@str * 2);
	mes "  = ^00FF00" + .@base_damage + "^000000";
	mes " ";
	mes "Level Bonus: ^00FF00" + .@level_bonus + "^000000";
	mes " ";
	mes "Defense:";
	mes "  DEF: " + .@def;
	mes "  VIT bonus: " + (.@vit / 2);
	mes "  = ^FF0000" + .@defense + "^000000";
	mes " ";
	mes "Raw Damage: ^FFD700" + .@raw_damage + "^000000";
	mes "Variance: " + .@variance + "%";
	mes " ";
	mes "^FFD700╔════════════════════╗^000000";
	mes "^FFD700║ DANO FINAL: " + callfunc("PadLeft", .@final_damage + "", 6) + " ║^000000";
	mes "^FFD700╚════════════════════╝^000000";
	
	next;
	
	// ══════════════════════════════════════════════════════
	// CRÍTICO (Chance de x2)
	// ══════════════════════════════════════════════════════
	
	.@crit_chance = 10;  // 10%
	
	if (rand(100) < .@crit_chance) {
		.@crit_damage = .@final_damage * 2;
		
		mes "[Damage Calculator]";
		mes "^FFD700★★★★★★★★★★★★★★★^000000";
		mes "^FFD700   CRÍTICO!   ^000000";
		mes "^FFD700★★★★★★★★★★★★★★★^000000";
		mes " ";
		mes "Dano: ^FF0000" + .@crit_damage + "^000000 (x2)";
		
		specialeffect2 EF_MAGICALATTHIT;
	}
	
	close;
}
```

---

## 🎮 Exemplo 2: Sistema de Progressão (Curva de XP)

```javascript
//═══════════════════════════════════════════════════════════
// CURVA DE EXPERIÊNCIA
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	XP Curve	4_M_SAGE_A	{
	
	mes "[XP Curve]";
	mes "Calculadora de Experiência!";
	next;
	
	mes "[XP Curve]";
	mes "Ver curva para qual nível?";
	next;
	
	input .@nivel, 1, 200;
	
	// ══════════════════════════════════════════════════════
	// FÓRMULAS DE XP
	// ══════════════════════════════════════════════════════
	
	mes "[XP Curve]";
	mes "^FFD700Nível " + .@nivel + "^000000";
	mes " ";
	
	// FÓRMULA 1: LINEAR
	// XP = BaseXP * Level
	.@linear = 100 * .@nivel;
	mes "^00FF00Linear:^000000 " + .@linear + " XP";
	mes "  (100 * Level)";
	mes " ";
	
	// FÓRMULA 2: QUADRÁTICA
	// XP = BaseXP * Level²
	.@quadrado = 100 * callfunc("Pow", .@nivel, 2);
	mes "^FFD700Quadrática:^000000 " + .@quadrado + " XP";
	mes "  (100 * Level²)";
	mes " ";
	
	// FÓRMULA 3: CÚBICA
	// XP = BaseXP * Level³
	.@cubo = 10 * callfunc("Pow", .@nivel, 3);
	mes "^FF0000Cúbica:^000000 " + .@cubo + " XP";
	mes "  (10 * Level³)";
	mes " ";
	
	// FÓRMULA 4: EXPONENCIAL (simulada)
	// XP = BaseXP * 1.1^Level
	.@exponencial = 100;
	for (.@i = 0; .@i < .@nivel; .@i++) {
		.@exponencial = (.@exponencial * 11) / 10;  // *1.1
	}
	mes "^00FFFF Exponencial:^000000 " + .@exponencial + " XP";
	mes "  (100 * 1.1^Level)";
	
	next;
	
	// ══════════════════════════════════════════════════════
	// MOSTRAR GRÁFICO ASCII
	// ══════════════════════════════════════════════════════
	
	mes "[XP Curve]";
	mes "^FFD700Progressão 1-10:^000000";
	mes " ";
	
	for (.@lv = 1; .@lv <= 10; .@lv++) {
		.@xp = 100 * callfunc("Pow", .@lv, 2);
		.@bars = .@xp / 1000;  // Escala
		
		.@bar$ = callfunc("PadLeft", .@lv + "", 2) + " │";
		
		for (.@b = 0; .@b < .@bars; .@b++) {
			.@bar$ += "█";
		}
		
		.@bar$ += " " + .@xp;
		
		mes .@bar$;
	}
	
	close;
}
```

---

## 🔢 Exemplo 3: Sistema de Economia (Preços Dinâmicos)

```javascript
//═══════════════════════════════════════════════════════════
// PREÇOS DINÂMICOS
//═══════════════════════════════════════════════════════════

-	script	DynamicPricing	-1	{

OnInit:
	// Preço base de itens
	$item_base_price = 1000;
	
	// Estoque inicial
	$item_stock = 100;
	
	end;
}

prontera,160,160,4	script	Dynamic Shop	4_M_SAGE_B	{
	
	mes "[Dynamic Shop]";
	mes "Loja com preços dinâmicos!";
	mes " ";
	mes "O preço varia conforme o estoque.";
	next;
	
	// ══════════════════════════════════════════════════════
	// CALCULAR PREÇO ATUAL
	// ══════════════════════════════════════════════════════
	// Quanto menor o estoque, maior o preço
	// Formula: Preço = BasePreço * (MaxEstoque / EstoqueAtual)
	
	.@max_stock = 100;
	.@current_stock = $item_stock;
	
	if (.@current_stock <= 0) {
		mes "[Dynamic Shop]";
		mes "^FF0000Item esgotado!^000000";
		mes " ";
		mes "Volte mais tarde.";
		close;
	}
	
	// Preço dinâmico
	.@price = ($item_base_price * .@max_stock) / .@current_stock;
	
	// Limitar variação (50% a 200% do preço base)
	.@min_price = $item_base_price / 2;
	.@max_price = $item_base_price * 2;
	.@price = callfunc("Clamp", .@price, .@min_price, .@max_price);
	
	// ══════════════════════════════════════════════════════
	// MOSTRAR INFO
	// ══════════════════════════════════════════════════════
	
	mes "[Dynamic Shop]";
	mes "^FFD700Item Mágico^000000";
	mes " ";
	mes "Estoque: ^00FF00" + .@current_stock + "^000000 / " + .@max_stock;
	mes " ";
	mes "Preço base: ^777777" + $item_base_price + "z^000000";
	mes "Preço atual: ^FFD700" + .@price + "z^000000";
	
	// Indicador de tendência
	if (.@current_stock < 20) {
		mes " ";
		mes "^FF0000⚠ ESTOQUE BAIXO!^000000";
		mes "Preço alto!";
	}
	else if (.@current_stock > 80) {
		mes " ";
		mes "^00FF00✓ ESTOQUE ALTO^000000";
		mes "Preço baixo!";
	}
	
	// Barra visual de estoque
	mes " ";
	.@percent = callfunc("Percentage", .@current_stock, .@max_stock);
	mes callfunc("ProgressBar", .@percent, 100, 15);
	
	next;
	
	// ══════════════════════════════════════════════════════
	// COMPRAR
	// ══════════════════════════════════════════════════════
	
	mes "[Dynamic Shop]";
	mes "Comprar por ^FFD700" + .@price + "z^000000?";
	next;
	
	if (select("Sim:Não") == 2) {
		close;
	}
	
	if (Zeny < .@price) {
		mes "[Dynamic Shop]";
		mes "^FF0000Zeny insuficiente!^000000";
		close;
	}
	
	Zeny -= .@price;
	$item_stock--;
	
	getitem 501, 1;  // Red Potion (exemplo)
	
	mes "[Dynamic Shop]";
	mes "^00FF00Compra realizada!^000000";
	mes " ";
	mes "Estoque restante: " + $item_stock;
	
	close;
}
```

---

## 📚 Resumo

Você aprendeu:

✅ **Operadores básicos** - +, -, *, /, %  
✅ **Biblioteca matemática** - Pow, Sqrt, Abs, Min, Max, Clamp  
✅ **Interpolação** - Lerp para transições suaves  
✅ **Porcentagens** - PercentOf, Percentage  
✅ **Geometria** - Distance (distância euclidiana)  
✅ **Cálculo de dano** - Fórmula realista com breakdown  
✅ **Curvas de progressão** - Linear, quadrática, cúbica, exponencial  
✅ **Economia dinâmica** - Preços baseados em estoque  

### Checklist de Maestria

- [ ] Domino todos os operadores matemáticos?
- [ ] Implemento Pow e Sqrt corretamente?
- [ ] Entendo diferentes curvas de progressão?
- [ ] Sistema de dano é balanceado?
- [ ] Preços dinâmicos funcionam?
- [ ] Uso Clamp para limitar valores?
- [ ] Aplico matemática em game design?

### Fórmulas Importantes

```javascript
// ═══════════════════════════════════════════════════════════
// PORCENTAGEM
// ═══════════════════════════════════════════════════════════

X% de Y = (Y * X) / 100

// Exemplo: 25% de 200
.@resultado = (200 * 25) / 100;  // 50

// ═══════════════════════════════════════════════════════════
// PROGRESSÃO
// ═══════════════════════════════════════════════════════════

Linear:       y = mx + b
Quadrática:   y = x²
Cúbica:       y = x³
Exponencial:  y = a * b^x

// ═══════════════════════════════════════════════════════════
// INTERPOLAÇÃO
// ═══════════════════════════════════════════════════════════

lerp(a, b, t) = a + (b - a) * t

// Exemplo: meio caminho entre 0 e 100
.@meio = callfunc("Lerp", 0, 100, 50);  // 50

// ═══════════════════════════════════════════════════════════
// DISTÂNCIA (2D)
// ═══════════════════════════════════════════════════════════

d = √((x2-x1)² + (y2-y1)²)
```

### Aplicações Práticas

```
✅ Sistema de combate (dano, crítico)
✅ Curvas de XP balanceadas
✅ Economia dinâmica (oferta e demanda)
✅ Sistema de craftingcom taxas de sucesso
✅ Cooldowns e timers
✅ Cálculo de distância (range checks)
✅ Interpolação de valores (transições)
✅ Randomização com variância
```

---

**[→ Próxima Aula: Validação e Sanitização](aula-14-validacao.md)**

[← Aula Anterior](aula-12-array-functions.md) | [Voltar ao Módulo](README.md)

