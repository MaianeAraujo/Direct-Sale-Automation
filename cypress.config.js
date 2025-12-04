import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // aqui você pode usar imports ou funções normalmente
    },
    baseUrl: "https://web-direct-sale-hml.primeresults.com.br/",
    specPattern: "cypress/e2e/**/*.cy.{js,jsx,ts,tsx}",
  },



});