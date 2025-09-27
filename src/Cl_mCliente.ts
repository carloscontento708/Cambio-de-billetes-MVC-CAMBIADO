export default class Cl_mCliente {
  private _Nombre: string="";  
  private _Billete: number = 0;
  private _CambioDe50: number = 0;
  private _CambioDe20: number = 0;
  private _CambioDe10: number = 0; 
  constructor({n="", b=0, c50=0, c20=0, c10=0}) {
    this.Nombre = n;
    this.Billete = b;
    this.CambioDe50= c50;
    this.CambioDe20= c20 ;
    this.CambioDe10= c10 ;
  }

 set Nombre(Nombre: string) {
    this._Nombre = Nombre;
  }

  get Nombre(): string {
    return this._Nombre;
  }
  set Billete(Billete: number) {
    this._Billete= +Billete;
  }

  get Billete(): number {
    return this._Billete;
  }

   set CambioDe50(CambioDe50: number) {
    this._CambioDe50 = +CambioDe50;
  }

  get CambioDe50(): number {
    return this._CambioDe50;
  }

  
   set CambioDe20(CambioDe20: number) {
    this._CambioDe20 = +CambioDe20;
  }

  get CambioDe20(): number {
    return this._CambioDe20;
  }


   set CambioDe10(CambioDe10: number) {
    this._CambioDe10 = +CambioDe10;
  }

  get CambioDe10(): number {
    return this._CambioDe10;
  }

cntBilletes(){
  return (this.CambioDe10 + this.CambioDe20 + this.CambioDe50)
}

}
