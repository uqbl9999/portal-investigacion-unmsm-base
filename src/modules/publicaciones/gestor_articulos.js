function calcularImpacto({ percentilScopus, cuartilWos }) {
    return { scopus: null, wos: cuartilWos ?? null };
}

module.exports = { calcularImpacto };
