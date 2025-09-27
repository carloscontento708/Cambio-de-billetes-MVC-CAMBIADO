export default class Cl_mCliente {
    constructor({ n = "", b = 0, c50 = 0, c20 = 0, c10 = 0 }) {
        this._Nombre = "";
        this._Billete = 0;
        this._CambioDe50 = 0;
        this._CambioDe20 = 0;
        this._CambioDe10 = 0;
        this.Nombre = n;
        this.Billete = b;
        this.CambioDe50 = c50;
        this.CambioDe20 = c20;
        this.CambioDe10 = c10;
    }
    set Nombre(Nombre) {
        this._Nombre = Nombre;
    }
    get Nombre() {
        return this._Nombre;
    }
    set Billete(Billete) {
        this._Billete = +Billete;
    }
    get Billete() {
        return this._Billete;
    }
    set CambioDe50(CambioDe50) {
        this._CambioDe50 = +CambioDe50;
    }
    get CambioDe50() {
        return this._CambioDe50;
    }
    set CambioDe20(CambioDe20) {
        this._CambioDe20 = +CambioDe20;
    }
    get CambioDe20() {
        return this._CambioDe20;
    }
    set CambioDe10(CambioDe10) {
        this._CambioDe10 = +CambioDe10;
    }
    get CambioDe10() {
        return this._CambioDe10;
    }
    cntBilletes() {
        return (this.CambioDe10 + this.CambioDe20 + this.CambioDe50);
    }
}
