import Cl_mCasa from "./Cl_mCasa.js";
import Cl_vCasa from "./Cl_vCasa.js";
import Cl_controlador from "./Cl_controlador.js";
export default class Cl_principal {
    constructor() {
        let vista = new Cl_vCasa();
        let modelo = new Cl_mCasa();
        let controlador = new Cl_controlador(modelo, vista);
        vista.controlador = controlador;
    }
}
