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

    if (temDuplicado(p1) || temDuplicado(p2)) 
      return {
        erro: 'Brinquedo inválido' 
      };

    if (!animaisOrdem.every(a => this.animais[a])) 
      return {
       erro: 'Animal inválido' 
      };
      
    if (!p1.every(b => this.brinqValidos.includes(b)) || !p2.every(b => this.brinqValidos.includes(b)))
      return {
        erro: 'Brinquedo inválido' 
      };
  }
}

export { AbrigoAnimais as AbrigoAnimais };
