// El perfil del investigador consulta el registro de identidad mediante el gateway.
class InvestigadorPrincipal {
    constructor(gateway) {
        this.gateway = gateway;
    }

    validarIdentidad(dni) {
        return this.gateway.validateDni(dni);
    }
}

module.exports = InvestigadorPrincipal;
