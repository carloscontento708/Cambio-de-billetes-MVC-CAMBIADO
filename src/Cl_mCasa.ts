import Cl_mCliente from './Cl_mCliente.js';

export default class Cl_mCasa {
  private acMontoTotal: number; 
  private cntB50: number; 
  private cntB20: number; 
  private cntB10: number;
  private cntB100: number; 
  private cntGen:number;
//Modificacion 25.09.2025

  private acBm100:number;

  constructor() {
    this.acMontoTotal = 0;
    this.cntB50 = 6;
    this.cntB20 = 10;
    this.cntB10 = 20;
    this.cntB100 = 0; 
//Modificacion 25.09.2025
    this.cntGen = 0;
    this.acBm100=0;
  }

  ProcesarCliente(c: Cl_mCliente): void {
//Modificacion 25.09.2025
  this.cntGen++;
    // B
  
    this.acMontoTotal += c.Billete

    // C

    if (c.CambioDe10 > 0){
      this.cntB10 -= c.CambioDe10
    }

    if (c.CambioDe20 > 0){
      this.cntB20 -= c.CambioDe20
    }

    if (c.CambioDe50 > 0){
      this.cntB50 -= c.CambioDe50
    }

    if (c.Billete == 100){
      this.cntB100++
    }
//Modificacion 25.09.2025

    if (c.Billete >= 100){
      this.acBm100 += c.Billete
    }
  }
//Modificacion 25.09.2025
Convertir100(): number {
  return +(this.acBm100/100)
}

montoCambiado(): number{
    return this.acMontoTotal
  }

 TotalBilletes100(): number {
    return this.cntB100
  }
 
 TotalBilletes50(): number {
    return this.cntB50
  }

  TotalBilletes20(): number {
    return this.cntB20
  }

  TotalBilletes10(): number {
    return this.cntB10
  }
  //Modificacion 25.09.2025
  promB100(){
    return +(this.Convertir100() / this.cntGen).toFixed(2)
    }
}