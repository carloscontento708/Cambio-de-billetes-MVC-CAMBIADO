export default class Cl_controlador {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;
    }
    ProcesarCliente() {
        this.modelo.ProcesarCliente(this.vista.ProcesarCliente());
        this.vista.reportarCliente({
            montoCambiado: this.modelo.montoCambiado(),
            TotalBilletes100: this.modelo.TotalBilletes100(),
            TotalBilletes50: this.modelo.TotalBilletes50(),
            TotalBilletes20: this.modelo.TotalBilletes20(),
            TotalBilletes10: this.modelo.TotalBilletes10(),
            promB100: this.modelo.promB100(),
        });
    }
}
