class AbrigoAnimais {
  animaisData = {
    'Rex': { especie: 'cão', brinquedos: ['RATO', 'BOLA'] },
    'Mimi': { especie: 'gato', brinquedos: ['BOLA', 'LASER'] },
    'Fofo': { especie: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
    'Zero': { especie: 'gato', brinquedos: ['RATO', 'BOLA'] },
    'Bola': { especie: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
    'Bebe': { especie: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
    'Loco': { especie: 'jabuti', brinquedos: ['SKATE', 'RATO'] },
  };

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const brinquedosP1 = brinquedosPessoa1.split(',');
    const brinquedosP2 = brinquedosPessoa2 === '' ? [] : brinquedosPessoa2.split(',');
    const animais = ordemAnimais.split(',');
    const resultados = [];
    const adocoesP1 = [];
    const adocoesP2 = [];

    // Validação de nomes de animais e brinquedos
    const nomesAnimaisValidos = new Set(Object.keys(this.animaisData));
    for (const nome of animais) {
      if (!nomesAnimaisValidos.has(nome)) {
        return { erro: 'Animal inválido' };
      }
    }
    
    const brinquedosValidos = new Set(Object.values(this.animaisData).flatMap(animal => animal.brinquedos));
    const todosBrinquedos = [...brinquedosP1, ...brinquedosP2];
    for (const brinquedo of todosBrinquedos) {
      if (!brinquedosValidos.has(brinquedo)) {
        return { erro: 'Brinquedo inválido' };
      }
    }
    
    // Lógica principal de adoção
    for (const nomeAnimal of animais) {
      const animal = this.animaisData[nomeAnimal];
      
      // Avalia a elegibilidade de cada pessoa com base nos brinquedos e no limite de adoções
      let podePessoa1Adotar = false;
      let podePessoa2Adotar = false;

      // Verifica o limite de adoções antes de qualquer outra regra
      const p1NoLimite = adocoesP1.length < 3;
      const p2NoLimite = adocoesP2.length < 3;

      // Regra 6: Lógica para o jabuti Loco
      if (animal.especie === 'jabuti') {
        if (p1NoLimite && adocoesP1.length > 0) podePessoa1Adotar = true;
        if (p2NoLimite && adocoesP2.length > 0) podePessoa2Adotar = true;
      } else {
        // Regras 1 e 2: Lógica para os outros animais
        if (p1NoLimite) podePessoa1Adotar = this.verificaRegraBrinquedos(animal.brinquedos, brinquedosP1);
        if (p2NoLimite) podePessoa2Adotar = this.verificaRegraBrinquedos(animal.brinquedos, brinquedosP2);
      }

      // Regra 3: Gatos não dividem seus brinquedos
      if (animal.especie === 'gato') {
        const p1Compartilha = adocoesP1.some(adotado => adotado.brinquedos.some(b => animal.brinquedos.includes(b)));
        if (p1Compartilha) podePessoa1Adotar = false;

        const p2Compartilha = adocoesP2.some(adotado => adotado.brinquedos.some(b => animal.brinquedos.includes(b)));
        if (p2Compartilha) podePessoa2Adotar = false;
      }

      // Regra 4: Desempate geral
      if (podePessoa1Adotar && podePessoa2Adotar) {
        resultados.push(`${nomeAnimal} - abrigo`);
      } else if (podePessoa1Adotar) {
        resultados.push(`${nomeAnimal} - pessoa 1`);
        adocoesP1.push(animal);
      } else if (podePessoa2Adotar) {
        resultados.push(`${nomeAnimal} - pessoa 2`);
        adocoesP2.push(animal);
      } else {
        resultados.push(`${nomeAnimal} - abrigo`);
      }
    }

    // Finalização
    resultados.sort();
    return { lista: resultados };
  }

  // Verificando brinquedos (regras 1 e 2)
  verificaRegraBrinquedos(animalBrinquedos, pessoaBrinquedos){
    let indiceAnimal = 0;
    for (const brinquedoPessoa of pessoaBrinquedos) {
      if (indiceAnimal < animalBrinquedos.length && brinquedoPessoa === animalBrinquedos[indiceAnimal]) {
        indiceAnimal++;
      }
    }
    return indiceAnimal === animalBrinquedos.length;
  }
}

export { AbrigoAnimais as AbrigoAnimais };
