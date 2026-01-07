/**
 * REGRAS DE VARIÁVEIS:
 * * const -> Padrão: camelCase. (Ex: const userData)
 * Configurações fixas: SCREAMING_SNAKE_CASE. (Ex: const API_URL)
 * * let   -> camelCase. Para valores que serão reatribuídos.
 * * var   -> camelCase. (Legado: evite usar devido ao escopo global/hoisting).
 */

// var está em desuso
var variavelGlobal = "Tenho valor no escopo global"; // Valor variável

let variavelLocal = "Tenho valor no escopo local"; // Valor variável

const constante = "Mesmo nível de escopo que váriaveis let"; // Valor nunca muda
