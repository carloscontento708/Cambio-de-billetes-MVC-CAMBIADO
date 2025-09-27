import Cl_mCasa from "./Cl_mCasa.js";
import Cl_vCasa from "./Cl_vCasa.js";

export default class Cl_controlador {
  public modelo: Cl_mCasa;
  public vista: Cl_vCasa;
  constructor(modelo: Cl_mCasa, vista: Cl_vCasa) {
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