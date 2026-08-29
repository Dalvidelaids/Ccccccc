let AtividadesAvaliativas = 20;
let Trabalhos = 40;
let Provas = 30
let Faltas = 5;
let Aluno;

let SomaDasNotas = AtividadesAvaliativas + Trabalhos + Provas - Faltas;
let Quantidade = 4;
let Media = SomaDasNotas / Quantidade; 
let Situacao;
if (Media > 20) {
    Situacao = "Aprovado";
}
else {
    Situacao = "Reprovado";
}

console.log ("O aluno foi " + Situacao)