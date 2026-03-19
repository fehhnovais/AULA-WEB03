
/* 
 COnst para criar objeto aluno, com suas propriedades
 */
const aluno = {
    nome: "Fernanda",
    idade: 25,
    curso: "ADS",
    notas: [8.5, 7.0, 9.2] /* notas é um array de números */
};

/* 
 para mostrar o objeto aluno, usando console.log
 */

console.log(aluno);


/* 
 percorre as propriedades do objeto for in, e mostra o nome da 
 propriedade e seu valor
*/

for (let propriedade in aluno) {
    console.log(`${propriedade}: ${aluno[propriedade]}`);
}

/*
 percorre o array de notas do aluno usando for of, e mostra cada nota    
*/

for (let nota of aluno.notas) {
    console.log(`Nota: ${nota}`);
}


/*
 comparacao entre os objetos   
*/
const obj1 = { nome: "Teste" };
const obj2 = { nome: "Teste" };
const obj3 = obj1;

/*mesmo conteudo, mas objetos diferentes na memoria*/
console.log(obj1 === obj2); // false

/*mesmo objeto na memoria*/
console.log(obj1 === obj3); // true

/*eles sao comparados por referencia, nao por conteudo*/


/*copia por referencia*/
const copiaReferencia = aluno;
copiaReferencia.nome = "Alterado";

/*foi criada uma copia para o mesmo objeto, mudar copiaReferencia muda o objeto original aluno*/


/*Cópia com spread operator*/
const copiaSpread = { ...aluno };
copiaSpread.nome = "Fernanda Original";

/*aqui foi criada uma copia independente do objeto original*/


/*Converter para JSON*/
const json = JSON.stringify(aluno);

/*Transforma o objeto em texto (formato JSON)*/