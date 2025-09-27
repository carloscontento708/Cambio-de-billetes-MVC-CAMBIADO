import Cl_vCliente from "./Cl_vCliente.js";
import Cl_mCliente from "./Cl_mCliente.js";
import Cl_controlador from "./Cl_controlador.js";
// Define una interfaz para el controlador

export default class Cl_vCasa {
  private _controlador: Cl_controlador | null = null;
  private salida: HTMLElement;
  private vCliente: Cl_vCliente;
  private mCliente: Cl_mCliente | null = null;

  constructor() {
    this.salida = document.getElementById("mainForm_salida") as HTMLElement;
    if (!this.salida) throw new Error("Elemento salida no encontrado");
    this.vCliente = new Cl_vCliente();
  }

  set controlador(controlador: Cl_controlador | null) {
    this._controlador = controlador;
    this.vCliente.controlador = controlador;
  }
  get controlador(): Cl_controlador | null {
    return this._controlador;
  }

  ProcesarCliente(): Cl_mCliente {
    this.mCliente = new Cl_mCliente ({
    n: this.vCliente.Nombre,
    b: this.vCliente.Billete,
    c50: this.vCliente.CambioDe50,
    c20: this.vCliente.CambioDe20,
    c10: this.vCliente.CambioDe10,
 });
    return this.mCliente;
  }

  reportarCliente({montoCambiado=0,TotalBilletes100=0,TotalBilletes50=0,TotalBilletes20=0,TotalBilletes10=0, promB100=0 }): void {
    if (!this.mCliente) throw new Error("No hay datos procesado");
    this.salida.innerHTML += `<br><br>${this.mCliente.Nombre} se lleva ${this.mCliente.cntBilletes()} billetes
    <br><br>Se cambiaron $${montoCambiado} 
    <br><br>Quedaron ${TotalBilletes100} billetes de $100
    <br><br>Quedaron ${TotalBilletes50} billetes de $50
    <br><br>Quedaron ${TotalBilletes20} billetes de $20
    <br><br>Quedaron ${TotalBilletes10} billetes de $10
    <br><br>Promedio de billetes 100 por cliente: ${promB100}`;
  }
}