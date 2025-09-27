import Cl_controlador from "./Cl_controlador.js";

export default class Cl_vCliente {
  public controlador: Cl_controlador | null = null;
  private inNombre: HTMLInputElement;
  private inBillete: HTMLInputElement;
  private inCambioDe50: HTMLInputElement;
  private inCambioDe20: HTMLInputElement;
  private inCambioDe10: HTMLInputElement;
  public btProcesar: HTMLElement;

  constructor() {
    this.inNombre = document.getElementById(
      "ClienteForm_inNombre"
    ) as HTMLInputElement;
    this.inBillete = document.getElementById(
      "ClienteForm_inBillete"
    ) as HTMLInputElement;
     this.inCambioDe50 = document.getElementById(
      "ClienteForm_inCambioDe50"
    ) as HTMLInputElement;
    this.inCambioDe20 = document.getElementById(
      "ClienteForm_inCambioDe20"
    ) as HTMLInputElement;
     this.inCambioDe10 = document.getElementById(
      "ClienteForm_inCambioDe10"
    ) as HTMLInputElement;
    this.btProcesar = document.getElementById(
      "ClienteForm_btProcesar"
    ) as HTMLElement;

    // Validar que los elementos existen
    if (!this.inNombre || !this.inBillete|| !this.inCambioDe50 || !this.inCambioDe20|| !this.inCambioDe10 || !this.btProcesar)
      throw new Error("Elementos del DOM no encontrados");
    this.btProcesar.onclick = () => {
      if (!this.controlador) throw new Error("No hay controlador");
      this.controlador.ProcesarCliente();
    };
  }
  get Nombre(): string {
    if (!this.inNombre) throw new Error("Elemento inNombre no encontrado");
    return this.inNombre.value;
  }
  get Billete(): number {
    if (!this.inBillete) throw new Error("Elemento inBillete no encontrado");
    return +this.inBillete.value;
  }
  get CambioDe50(): number {
    if (!this.inCambioDe50) throw new Error("Elemento inCambioDe50 no encontrado");
    return +this.inCambioDe50.value;
  }
  get CambioDe20(): number {
    if (!this.inCambioDe20) throw new Error("Elemento inCambioDe20 no encontrado");
    return +this.inCambioDe20.value;
  }
  get CambioDe10(): number {
    if (!this.inCambioDe10) throw new Error("Elemento inCambioDe10 no encontrado");
    return +this.inCambioDe10.value;
  }
}