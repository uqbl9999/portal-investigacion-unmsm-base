function calcularImpacto({ percentilScopus, cuartilWos }) {
    return { scopus: percentilScopus ?? null, wos: null };
}

module.exports = { calcularImpacto };
