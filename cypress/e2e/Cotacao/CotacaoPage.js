import { elemento } from "./elementos";

class CotacaoPage {
    visitar() {
        cy.visit("https://web-direct-sale-hml.primeresults.com.br/");
    }

    preencherNome(nome){
        cy.get(elemento.inputNomeCompleto).type(nome);
    }

    preencherEmail(email) {
        cy.get(elemento.inputEmail).type(email);
    }

    preencherTelefone(telefone) {
        cy.get(elemento.inputTelefone).type(telefone);
    }

    aceitarTermo() {
        cy.get(elemento.inputAceiteTermo).click();
    }

    avancar() {
        cy.get(elemento.buttonAvancar)
        .wait(1000)
        .click();
    }   

    preencherFormulario(dados) {
        this.preencherNome(dados.nomeCompleto);
        this.preencherEmail(dados.email);
        this.preencherTelefone(dados.telefone);
        this.aceitarTermo();
        this.avancar();
    }
}

export default new CotacaoPage();