// Operadores e Expressões

// Aritméticos: +, -, *, /, %

1 + 1 // Resulta em 2
1 - 1 // Resulta em 0
1 * 1 // Resulta em 1
10 / 3 // Resulta em 3.3333333333333335
10 % 3 // Resulta em 1 // Operador de resto, retorna o que sobra de uma divisão inteira.



// Agrupamento: ()

3 + 3 * 5 // Resulta em 18 - A multiplicação tem prioridade sobre a adição.
(3 + 3) * 5 // Resulta em 30 - Tudo o que está dentro dos parênteses é resolvido primeiro.

/* Diferente da matématica escolar, não se usa colchetes [], usa=se apenas
paratenses ()*/



// Atribuição: =, +=, -=, *=, /=, %=

let a = 3 // Definição da Variável

a = 3 // o valor da variável inicial é "3"
a += 1 // adiciona +1 número ao valor da variável "3" que agora o valor é 4
a -= 1 // subtrai -1 número ao valor da variável "4" que agora o valor é 3
a *= 3 // Multplica 3 vezes o número da variável "3" que agora o valor é 9
a /= 3 // Divide 3 vezes o número da variável "9" que agora é 3
a %= 1 // Define a sobra de uma divisão inteira, era "3" agora é "0"

// Encadeamento 

console.error("ERROR") // é o PONTO "." para encadear uma coisa na outra / juntar as expressões.

// Incrementar ++ e Decrementar --
// Incrementar e Decrementar, Segue o mesmo padrão, só muda o sinal.

let a = 3 // Definição da Variável
a = 3 // Retorno da Variável

a++ // Incrementar +1 Número depois da variável
a = 3 // Incrementar ++ depois do a, ele retorna primerio o valor antigo
a = 4 // quando chama a variável pela segunda vez, ele mostra o novo valor.

++a // Incrementar +1 Número antes da variável
a = 5 // Incrementar ++ antes do a, ele retorna o valor já atualizado


// Concatenação de Strings

"nome" + "sobrenome" // definindo o que vai ser concatenado
"nomesobrenome" // resultado, ele junta as duas strings

"nome" + " " + "sobrenome" // definindo o que vai ser concatenado, com espaço.
"nome sobrenome" // resultado, ele junta as duas strings

let c = 1

c + "1" // juntando Número Inteiro + string
"11" // ele vai retornar "11" em formato de string porque o JavaScript concatena em vez de somar