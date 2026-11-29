function calcularImpacto({ percentilScopus, cuartilWos }) {
    return { scopus: percentilScopus ?? null, wos: cuartilWos ?? null };
}

module.exports = { calcularImpacto };
