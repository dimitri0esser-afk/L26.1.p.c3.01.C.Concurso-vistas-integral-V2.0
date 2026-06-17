import { I_vConcurso } from "../interfaces/I_vConcurso.js";

export default class Cl_vConcurso implements I_vConcurso {
  public vista: HTMLElement | null;
  public inCedula: HTMLInputElement;
  public inNombre: HTMLInputElement;
  public inClasificacionFinal20: HTMLInputElement;
  public inNotaEscrita: HTMLInputElement;
  public inNotaOral: HTMLInputElement;
  public inEstatus: HTMLInputElement;
  public btCancelar: HTMLButtonElement;
  public btEnviar: HTMLButtonElement;
  private btBuscar: HTMLButtonElement;
  private lblPorcentaje: HTMLElement | null;
  private lblNotaMin: HTMLElement | null;
  private lblNotaMax: HTMLElement | null;

  constructor() {
    this.vista = document.getElementById("concurso") as HTMLElement;
    this.inCedula = document.getElementById("concurso_inCedula") as HTMLInputElement;
    this.inNombre = document.getElementById("concurso_inNombre") as HTMLInputElement;
    this.inClasificacionFinal20 = document.getElementById("concurso_inClasificacionFinal20") as HTMLInputElement;
    this.inNotaEscrita = document.getElementById("concurso_inNotaEscrita") as HTMLInputElement;
    this.inNotaOral = document.getElementById("concurso_inNotaOral") as HTMLInputElement;
    this.inEstatus = document.getElementById("concurso_inEstatus") as HTMLInputElement;
    this.btCancelar = document.getElementById("concurso_btCancelar") as HTMLButtonElement;
    this.btEnviar = document.getElementById("concurso_btEnviar") as HTMLButtonElement;
    this.btBuscar = document.getElementById("concurso_btBuscar") as HTMLButtonElement;
    this.lblPorcentaje = document.getElementById("concurso_lblPorcentaje");
    this.lblNotaMin = document.getElementById("concurso_lblNotaMin");
    this.lblNotaMax = document.getElementById("concurso_lblNotaMax");
  }

  public onEnviar(callback: () => void): void {
    this.btEnviar.onclick = (e) => {
      e.preventDefault();
      callback();
    };
  }

  public onBuscarPorCedula(callback: (cedula: number) => void): void {
    if (this.btBuscar) {
      this.btBuscar.onclick = (e) => {
        e.preventDefault();
        callback(this.cedula);
      };
    }
  }


  public get cedula(): number {
    return parseInt(this.inCedula.value.trim(), 10) || 0;
  }

  public get nombre(): string {
    return this.inNombre.value.trim();
  }

  public get calificacionFinal20(): number {
    return parseFloat(this.inClasificacionFinal20.value.trim()) || 0;
  }

  public get notaEscrita(): number {
    return parseFloat(this.inNotaEscrita.value.trim()) || 0;
  }

  public get notaOral(): number {
    return parseFloat(this.inNotaOral.value.trim()) || 0;
  }

  public get estatus(): string {
    const calificacionPonderada = this.notaEscrita * 0.7 + this.notaOral * 0.3;
    const resultado = calificacionPonderada >= 30 ? "Seleccionado" : "No Seleccionado";
    
    if (this.inEstatus) {
      this.inEstatus.value = resultado;
    }
    return resultado;
  }

  public mostrarParticipanteEncontrado(participante: any | null): void {
    if (participante) {
      this.inCedula.value = String(participante.cedula);
      this.inNombre.value = participante.nombre;
      this.inClasificacionFinal20.value = String(participante.calificacionFinal20);
      this.inNotaEscrita.value = String(participante.notaEscrita);
      this.inNotaOral.value = String(participante.notaOral);
      
      const asignaEstatus = this.estatus; 
    } else {
      alert("El participante buscado no se encuentra en el sistema.");
    }
  }

  public mostrarEstadisticas(porc_aprob: number, nota_min: number, nota_max: number): void {
    if (this.lblPorcentaje) this.lblPorcentaje.innerText = `${porc_aprob.toFixed(2)}%`;
    if (this.lblNotaMin) this.lblNotaMin.innerText = String(nota_min);
    if (this.lblNotaMax) this.lblNotaMax.innerText = String(nota_max);
  }

  public Limpiar(): void {
    this.inCedula.value = "";
    this.inNombre.value = "";
    this.inClasificacionFinal20.value = "";
    this.inNotaEscrita.value = "";
    this.inNotaOral.value = "";
    this.inEstatus.value = "";
  }
}