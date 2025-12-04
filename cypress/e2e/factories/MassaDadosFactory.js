import { fakerPT_BR as faker } from '@faker-js/faker';


function removerCaracteresEspeciais(texto) {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "") // remove acentos
    .replace(/[^a-zA-Z\s]/g, ""); // mantém só letras e espaço
}

// Função que formata para (##) #####-####
function gerarTelefone() {
  // gera 11 dígitos (DDD + 9 dígitos)
  let numeros = faker.string.numeric(11);

  // opcional: garantir que o primeiro dígito do número (após DDD) seja 9 (telefones móveis BR)
  numeros = numeros.slice(0, 2) + '9' + numeros.slice(3);

  return numeros.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
}

export function gerarDadosAssociado() {
  return {
    nomeCompleto: removerCaracteresEspeciais(faker.person.fullName()), // se já tiver a função de remover acentos
    email: faker.internet.email().toLowerCase(),
    telefone: gerarTelefone(),
    cpf: faker.string.numeric(11),
  };
}

//cpf: faker.cpf(),
// dataNascimento: faker.date.birthdate({ min: 18, max: 65, mode: 'age' }).toLocaleDateString('pt-BR'),
// endereco: {
//     cep: fakerBr.cep(),
//     logradouro: faker.location.street(),
//     numero: faker.number.int({ min: 1, max: 9999 }).toString(),
//     complemento: faker.location.secondaryAddress(),
//     bairro: faker.location.city(),
//     cidade: faker.location.city(),
//     estado: faker.location.state({ abbreviated: true }),
// },
// veiculo: {
//     placa: fakerBr.placa(),
//     marcaModelo: 'FIAT/UNO MILLE FIRE FLEX',
//     anoModelo: '2013',
//     renavam: fakerBr.renavam(),
//     chassi: faker.string.alphanumeric({ length: 17 }).toUpperCase(),
//     cor: 'PRATA',
//     tipo: 'Passeio',
//     categoria: 'Particular',
// }
