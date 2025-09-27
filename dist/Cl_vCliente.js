export default class Cl_vCliente {
    constructor() {
        this.controlador = null;
        this.inNombre = document.getElementById("ClienteForm_inNombre");
        this.inBillete = document.getElementById("ClienteForm_inBillete");
        this.inCambioDe50 = document.getElementById("ClienteForm_inCambioDe50");
        this.inCambioDe20 = document.getElementById("ClienteForm_inCambioDe20");
        this.inCambioDe10 = document.getElementById("ClienteForm_inCambioDe10");
        this.btProcesar = document.getElementById("ClienteForm_btProcesar");
        // Validar que los elementos existen
        if (!this.inNombre || !this.inBillete || !this.inCambioDe50 || !this.inCambioDe20 || !this.inCambioDe10 || !this.btProcesar)
            throw new Error("Elementos del DOM no encontrados");
        this.btProcesar.onclick = () => {
            if (!this.controlador)
                throw new Error("No hay controlador");
            this.controlador.ProcesarCliente();
        };
    }
    get Nombre() {
        if (!this.inNombre)
            throw new Error("Elemento inNombre no encontrado");
        return this.inNombre.value;
    }
    get Billete() {
        if (!this.inBillete)
            throw new Error("Elemento inBillete no encontrado");
        return +this.inBillete.value;
    }
    get CambioDe50() {
        if (!this.inCambioDe50)
            throw new Error("Elemento inCambioDe50 no encontrado");
        return +this.inCambioDe50.value;
    }
    get CambioDe20() {
        if (!this.inCambioDe20)
            throw new Error("Elemento inCambioDe20 no encontrado");
        return +this.inCambioDe20.value;
    }
    get CambioDe10() {
        if (!this.inCambioDe10)
            throw new Error("Elemento inCambioDe10 no encontrado");
        return +this.inCambioDe10.value;
    }
}
