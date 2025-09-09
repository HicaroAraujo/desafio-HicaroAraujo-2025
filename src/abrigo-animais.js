import { CompararSequencia , PodeAdotar , BrinquedosValidos, AnimaisValidos } from "./funcition.js";

class AbrigoAnimais {
  constructor() {
    this.AbrigoAnimais = [
      { nome: "Rex", tipo: "cão", brinquedos: "RATO, BOLA" },
      { nome: "Mimi", tipo: "gato", brinquedos: "BOLA, LASER" },
      { nome: "Fofo", tipo: "gato", brinquedos: "BOLA, RATO, LASER" },
      { nome: "Zero", tipo: "gato", brinquedos: "RATO, BOLA" },
      { nome: "Bola", tipo: "cão", brinquedos: "CAIXA, NOVELO" },
      { nome: "Bebe", tipo: "cão", brinquedos: "LASER, RATO, BOLA" },
      { nome: "Loco", tipo: "jabuti", brinquedos: "SKATE, RATO" }
    ];
  }


  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const listBrinquedoPessoa1 = brinquedosPessoa1.split(',').map(b => b.trim());
    const listBrinquedoPessoa2 = brinquedosPessoa2.split(',').map(b => b.trim());
    const listOrdemAnimais = ordemAnimais.split(',').map(a => a.trim());
    const gatosAdotadosSet = new Set()
    // criando referencia para modificar o conteudo dos objetos, 
    const resultado = {
      lista: [],
      erro: false
    };
    
    let IndexAdotadosPessoa1 = 0;
    let IndexAdotadosPessoa2 = 0;

    const animaisAdotadosPessoa1 = new Set();
    const animaisAdotadosPessoa2 = new Set();
    const brinquedosAdotadosPessoa1 = new Set();
    const brinquedosAdotadosPessoa2 = new Set();


    

    const nomesValidos = this.AbrigoAnimais.map(a => a.nome);
    const brinquedosAbrigo = this.AbrigoAnimais.map(a => a.brinquedos.split(',').map(b =>b.trim())).flat();
     
    if(!BrinquedosValidos(listBrinquedoPessoa1, brinquedosAbrigo )  || 
    !BrinquedosValidos(listBrinquedoPessoa2, brinquedosAbrigo ) )
    {
       return { erro: 'Brinquedo inválido', lista: null };
    }else if(!AnimaisValidos(listOrdemAnimais, nomesValidos))
    {
      return { erro: 'Animal inválido', lista: null };
    }
   
    
    for (const nomeAnimal of listOrdemAnimais) {
      const animal = this.AbrigoAnimais.find(a => a.nome === nomeAnimal);
      const brinquedosDoAnimal = animal.brinquedos.split(',').map(b => b.trim());
      

      const pessoa1 = CompararSequencia(listBrinquedoPessoa1, brinquedosDoAnimal);
      const pessoa2 = CompararSequencia(listBrinquedoPessoa2, brinquedosDoAnimal);
      
        // Se for gato, não pode compartilhar brinquedos
      const pessoa1Pode = PodeAdotar(animal, animaisAdotadosPessoa1, brinquedosAdotadosPessoa1);
      const pessoa2Pode = PodeAdotar(animal, animaisAdotadosPessoa2, brinquedosAdotadosPessoa2);
   
      // Regra do Loco
      if (animal.nome === 'Loco'  ) {
        if (IndexAdotadosPessoa1 < 3 ) {
          resultado.lista.push(`${animal.nome} - pessoa 1`);
          IndexAdotadosPessoa1++;
        } else if (IndexAdotadosPessoa2 < 3) {
          resultado.lista.push(`${animal.nome} - pessoa 2`);
          IndexAdotadosPessoa2++;
        } else {
          resultado.lista.push(`${animal.nome} - abrigo`);
        }
        gatosAdotadosSet.add(nomeAnimal);
        continue;
      }

      // As duas pessoas tem condição de adoção
      if (pessoa1 && pessoa2) {
        resultado.lista.push(`${animal.nome} - abrigo`);
        continue;
      }

      // Se apenas pessoa 1 pode adotar
      if (pessoa1 && IndexAdotadosPessoa1 < 3) {
        resultado.lista.push(`${animal.nome} - pessoa 1`);
        animaisAdotadosPessoa1.add(animal);
        brinquedosDoAnimal.forEach(b => brinquedosAdotadosPessoa1.add(b));

        IndexAdotadosPessoa1++;
        continue;
      }

      // Se apenas pessoa 2 pode adotar
      if (pessoa2 && IndexAdotadosPessoa2 < 3) {
        resultado.lista.push(`${animal.nome} - pessoa 2`);
        animaisAdotadosPessoa2.add(animal);
        brinquedosDoAnimal.forEach(b => brinquedosAdotadosPessoa2.add(b));
 
        IndexAdotadosPessoa2++;
        continue;
      }

      // Ninguém pode adotar
      resultado.lista.push(`${animal.nome} - abrigo`);
    }

    // Ordena alfabeticamente
    resultado.lista.sort((a, b) => a.localeCompare(b));
    return resultado;
  }
}

export { AbrigoAnimais as AbrigoAnimais };
