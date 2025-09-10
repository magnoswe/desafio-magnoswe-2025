class AbrigoAnimais {
  constructor() {
    this.animais = {
      Rex: { tipo: 'cão', brinquedos: ['RATO', 'BOLA'] },
      Mimi: { tipo: 'gato', brinquedos: ['BOLA', 'LASER'] },
      Fofo: { tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
      Zero: { tipo: 'gato', brinquedos: ['RATO', 'BOLA'] },
      Bola: { tipo: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
      Bebe: { tipo: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
      Loco: { tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'] }
    };

    this.brinqValidos = ['RATO', 'BOLA', 'LASER', 'CAIXA', 'NOVELO', 'SKATE'];
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const p1 = brinquedosPessoa1.split(',').map(b => b.trim().toUpperCase());
    const p2 = brinquedosPessoa2.split(',').map(b => b.trim().toUpperCase());
    const animaisOrdem = ordemAnimais.split(',').map(a => a.trim());
    const temDuplicado = arr => new Set(arr).size !== arr.length;

    if (temDuplicado(p1) || temDuplicado(p2)) return { erro: 'Brinquedo inválido' };
    if (!animaisOrdem.every(a => this.animais[a])) return { erro: 'Animal inválido' };
    if (!p1.every(b => this.brinqValidos.includes(b)) || !p2.every(b => this.brinqValidos.includes(b)))
      return { erro: 'Brinquedo inválido' };

    const atendeOrdem = (animalBrinquedos, pessoaBrinquedos) => {
      let idx = 0;
      for (let b of pessoaBrinquedos) {
        if (b === animalBrinquedos[idx]) idx++;
        if (idx === animalBrinquedos.length) return true;
      }
      return false;
    };

    let contagemP1 = 0;
    let contagemP2 = 0;
    const resultado = [];

    for (let animal of animaisOrdem) {
      const { tipo, brinquedos } = this.animais[animal];

      let p1Ok = atendeOrdem(brinquedos, p1);
      let p2Ok = atendeOrdem(brinquedos, p2);

      if (contagemP1 >= 3) p1Ok = false;
      if (contagemP2 >= 3) p2Ok = false;

      if (tipo === 'gato') {
        if (p1Ok && p2Ok) resultado.push(`${animal} - abrigo`);
        else if (p1Ok) {
          resultado.push(`${animal} - pessoa 1`);
          contagemP1++;
        } else if (p2Ok) {
          resultado.push(`${animal} - pessoa 2`);
          contagemP2++;
        } else {
          resultado.push(`${animal} - abrigo`);
        }
      } else if (tipo === 'jabuti' && animal === 'Loco') {
        if (contagemP1 + contagemP2 > 0) {
          if (p1Ok && p2Ok) resultado.push(`${animal} - abrigo`);
          else if (p1Ok) {
            resultado.push(`${animal} - pessoa 1`);
            contagemP1++;
          } else if (p2Ok) {
            resultado.push(`${animal} - pessoa 2`);
            contagemP2++;
          } else resultado.push(`${animal} - abrigo`);
        } else {
          resultado.push(`${animal} - abrigo`);
        }
      } else {
        if (p1Ok && p2Ok) resultado.push(`${animal} - abrigo`);
        else if (p1Ok) {
          resultado.push(`${animal} - pessoa 1`);
          contagemP1++;
        } else if (p2Ok) {
          resultado.push(`${animal} - pessoa 2`);
          contagemP2++;
        } else resultado.push(`${animal} - abrigo`);
      }
    }

    resultado.sort();
    return { lista: resultado };
  }
}

export { AbrigoAnimais as AbrigoAnimais };
