export function CompararSequencia(brinquedosPessoa, brinquedosDoAnimal) {
  let indexDoAnimal = 0;
  for (let i = 0; i < brinquedosPessoa.length; i++) {
    if (brinquedosPessoa[i] === brinquedosDoAnimal[indexDoAnimal]) {
      indexDoAnimal++;
      if (indexDoAnimal === brinquedosDoAnimal.length) return true;
    }
  }
  return false;
}


export function BrinquedosValidos(listBrinquedoPessoa, brinquedosAbrigo){
  const brinquedoSet = new Set();
  for(const brinquedo of listBrinquedoPessoa){
    if(!brinquedosAbrigo.includes(brinquedo) || brinquedoSet.has(brinquedo)){
      return false ;
    }
    brinquedoSet.add(brinquedo); 
  } return true;
}

export function AnimaisValidos(listOrdemAnimais, nomesValidos){
   // Verifica duplicidade ou nomes de animais inválidos
    const nomesSet = new Set();
    
    // Caso brinquedo seja inválido ou duplicado, apresentar erro "Brinquedo inválido"
    for (const nome of listOrdemAnimais) {
      if (!nomesValidos.includes(nome) || nomesSet.has(nome)) {
        return false ;
      }
      nomesSet.add(nome);
    } return true;
 

}
export function PodeAdotar(animal, animaisPessoa, brinquedosPessoaSet){
    const brinquedosDoAnimal = animal.brinquedos.split(',').map(b => b.trim());

  // Limite de 3 animais
  if (animaisPessoa.size >= 3) return false;

  if (animal.tipo === "gato") {
    // Gato não compartilha brinquedos
    if (brinquedosDoAnimal.some(b => brinquedosPessoaSet.has(b))) return false;
  } else {
    // Se a pessoa já tem gato, não pode pegar animal com brinquedo em comum
    const jaTemGato = [...animaisPessoa].some(a => a.tipo === "gato");
    if (jaTemGato && brinquedosDoAnimal.some(b => brinquedosPessoaSet.has(b))) return false;
  }

  return true;
}