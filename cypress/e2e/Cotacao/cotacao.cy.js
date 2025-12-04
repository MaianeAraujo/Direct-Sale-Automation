import CotacaoPage from './CotacaoPage';
import { gerarDadosAssociado } from '../factories/MassaDadosFactory';


describe('Cotação', () => {
    it('Deve preencher o formulário de cotação', () => {
        const dados = gerarDadosAssociado();


        CotacaoPage.visitar();
        CotacaoPage.preencherFormulario(dados);


    })
})
