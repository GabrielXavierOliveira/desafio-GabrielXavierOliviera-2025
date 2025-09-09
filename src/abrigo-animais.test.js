import { AbrigoAnimais } from "./abrigo-animais";

describe('Abrigo de Animais', () => {

  test('Deve rejeitar animal inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('CAIXA,RATO', 'RATO,BOLA', 'Lulu');
    expect(resultado.erro).toBe('Animal inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA', 'RATO,NOVELO', 'Rex,Fofo');
      expect(resultado.lista[0]).toBe('Fofo - abrigo');
      expect(resultado.lista[1]).toBe('Rex - pessoa 1');
      expect(resultado.lista.length).toBe(2);
      expect(resultado.erro).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal intercalando brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA,LASER',
      'BOLA,NOVELO,RATO,LASER', 'Mimi,Fofo,Rex,Bola');

      expect(resultado.lista[0]).toBe('Bola - abrigo');
      expect(resultado.lista[1]).toBe('Fofo - pessoa 2');
      expect(resultado.lista[2]).toBe('Mimi - abrigo');
      expect(resultado.lista[3]).toBe('Rex - abrigo');
      expect(resultado.lista.length).toBe(4);
      expect(resultado.erro).toBeFalsy();
  });

//Teste para caso ambas as pessoas possam adotar
test('Deve fazer com que o animal seja designado para o abrigo quando duas pessoas puderem adotá-lo', () => {
  const resultado = new AbrigoAnimais().encontraPessoas(
    'RATO,BOLA,CAIXA',
    'LASER,RATO,BOLA',
    'Rex,Fofo'
  );
  
  expect(resultado.lista[0]).toBe('Fofo - abrigo');
  expect(resultado.lista[1]).toBe('Rex - abrigo');
  expect(resultado.lista.length).toBe(2);
  expect(resultado.erro).toBeFalsy();
});


//Teste para caso ninguem consiga adotar 
test('Deve fazer com que o animal seja designado para o abrigo quando nenhuma pessoa conseguir adotá-lo', () => {
  const resultado = new AbrigoAnimais().encontraPessoas(
    'RATO,LASER',
    'BOLA',
    'Rex' 
  );
  
  expect(resultado.lista[0]).toBe('Rex - abrigo');
  expect(resultado.lista.length).toBe(1);
  expect(resultado.erro).toBeFalsy();
});


//Teste para a regra do jabuti
test('Deve permitir que a pessoa 1 adote o jabuti Loco', () => {
  const resultado = new AbrigoAnimais().encontraPessoas(
    'CAIXA,NOVELO',
    'NOVELO,LASER',
    'Bola,Loco'
  );

  expect(resultado.lista[0]).toBe('Bola - pessoa 1');
  expect(resultado.lista[1]).toBe('Loco - pessoa 1');
  expect(resultado.lista.length).toBe(2);
  expect(resultado.erro).toBeFalsy();
});

//Teste para caso uma pessoa possa adotar exatamente 3 animais
test('Uma pessoa pode adotar exatamente 3 animais', () => {
  const resultado = new AbrigoAnimais().encontraPessoas(
    'RATO,BOLA,CAIXA,NOVELO,LASER,RATO,BOLA', 
    '',
    'Rex,Bebe,Bola'
  );

  expect(resultado.lista[0]).toBe('Bebe - pessoa 1');
  expect(resultado.lista[1]).toBe('Bola - pessoa 1');
  expect(resultado.lista[2]).toBe('Rex - pessoa 1');
  expect(resultado.lista.length).toBe(3);
  expect(resultado.erro).toBeFalsy();
});

//Teste para caso uma pessoa possa adotar mais de 3 animais 
test('Uma pessoa não pode adotar mais do que 3 animais', () => {
  const resultado = new AbrigoAnimais().encontraPessoas(
   'LASER,RATO,BOLA,CAIXA,NOVELO,SKATE',
    '',
   'Bebe,Bola,Rex,Loco'
  );

  expect(resultado.lista[0]).toBe('Bebe - pessoa 1');
  expect(resultado.lista[1]).toBe('Bola - pessoa 1');
  expect(resultado.lista[2]).toBe('Loco - abrigo');
  expect(resultado.lista[3]).toBe('Rex - pessoa 1');
  expect(resultado.lista.length).toBe(4);
  expect(resultado.erro).toBeFalsy();
});

//Teste gatos não compartilham
test('Um gato e um cão compartilham o mesmo brinquedo', () => {
  const resultado = new AbrigoAnimais().encontraPessoas(
    'RATO,BOLA',
    'BOLA,RATO',
    'Rex,Zero' 
  );

  expect(resultado.lista[0]).toBe('Rex - pessoa 1');
  expect(resultado.lista[1]).toBe('Zero - abrigo');
  expect(resultado.lista.length).toBe(2);
  expect(resultado.erro).toBeFalsy();
});

});
