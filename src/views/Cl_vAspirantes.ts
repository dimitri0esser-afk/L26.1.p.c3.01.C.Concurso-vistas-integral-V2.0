import I_vAspirantes from "../interfaces/I_vAspirantes.js";
import Cl_mAspirante from "../models/Cl_mAspirante.js";

export default class Cl_vAspirantes implements I_vAspirantes {
  ui: HTMLElement;
  inCedula: HTMLInputElement;
  inNombre: HTMLInputElement;
  informCO5: HTMLInputElement;
  informCO51: HTMLInputElement;
  informCO52: HTMLInputElement;
  informCO53: HTMLInputElement;
  informCO10: HTMLInputElement;
  btAgregar: HTMLButtonElement;
  btVolver: HTMLButtonElement;
  btModificar: HTMLButtonElement;
  btEliminar: HTMLButtonElement;
  tblRegistros: HTMLTableSectionElement;

  constructor() {
    this.ui = document.getElementById("aspirantes") as HTMLElement;
    this.inCedula = document.getElementById(
      "aspirantes_inCedula",
    ) as HTMLInputElement;
    this.inNombre = document.getElementById(
      "aspirantes_inNombre",
    ) as HTMLInputElement;
    this.informCO5 = document.getElementById(
      "aspirantes_informCO5",
    ) as HTMLInputElement;
    this.informCO51 = document.getElementById(
      "aspirantes_informCO51",
    ) as HTMLInputElement;
    this.informCO52 = document.getElementById(
      "aspirantes_informCO52",
    ) as HTMLInputElement;
    this.informCO53 = document.getElementById(
      "aspirantes_informCO53",
    ) as HTMLInputElement;
    this.informCO10 = document.getElementById(
      "aspirantes_informCO10",
    ) as HTMLInputElement;
    this.btAgregar = document.getElementById(
      "aspirantes_btAgregar",
    ) as HTMLButtonElement;
    this.btModificar = document.getElementById(
      "aspirantes_btModificar",
    ) as HTMLButtonElement;
    this.btEliminar = document.getElementById(
      "aspirantes_btEliminar",
    ) as HTMLButtonElement;
    this.btVolver = document.getElementById(
      "aspirantes_btVolver",
    ) as HTMLButtonElement;
    this.tblRegistros = document.getElementById(
      "aspirantes_tblRegistros",
    ) as HTMLTableSectionElement;
  }

  get cedula(): number {
    return parseInt(this.inCedula.value.trim()) || 0;
  }

  get nombre(): string {
    return this.inNombre.value.trim();
  }

  get formCO5(): { [key: string]: number } {
    return JSON.parse(this.informCO5.value.trim() || "{}");
  }

  get formCO51(): { [key: string]: number } {
    return JSON.parse(this.informCO51.value.trim() || "{}");
  }

  get formCO52(): { [key: string]: number } {
    return JSON.parse(this.informCO52.value.trim() || "{}");
  }

  get formCO53(): { [key: string]: number } {
    return JSON.parse(this.informCO53.value.trim() || "{}");
  }

  get formCO10(): Array<{ juradoA: number; juradoB: number; juradoC: number }> {
    return JSON.parse(this.informCO10.value.trim() || "[]");
  }
  calcularPuntajeTotalCO10(): number {
    const formCO10Array = this.formCO10;
    return formCO10Array.reduce((total, item) => total + item.juradoA + item.juradoB + item.juradoC, 0);
  }
  
  onAgregar(callback: () => void): void {
    this.btAgregar.onclick = callback;
  }

  onModificar(callback: () => void): void {
    this.btModificar.onclick = callback;
  }

  onEliminar(callback: () => void): void {
    this.btEliminar.onclick = callback;
  }

  onVolver(callback: () => void): void {
    this.btVolver.onclick = callback;
  }

  mostrar(): void {
    this.ui.removeAttribute("hidden");
  }

  ocultar(): void {
    this.ui.setAttribute("hidden", "true");
  }

  mostrarAspirantes(aspirantes: Cl_mAspirante[]): void {
    this.tblRegistros.innerHTML = "";
    aspirantes.forEach((aspirante) => {
      this.tblRegistros.innerHTML += `<tr>
        <td>${aspirante.cedula}</td>
        <td>${aspirante.nombre}</td>
        <td>${JSON.stringify(aspirante.formCO5)}</td>
        <td>${JSON.stringify(aspirante.formCO51)}</td>
        <td>${JSON.stringify(aspirante.formCO52)}</td>
        <td>${JSON.stringify(aspirante.formCO53)}</td>
      </tr>`;
    });
  }

  limpiarInputs(): void {
    this.inCedula.value = "";
    this.inNombre.value = "";
    this.informCO5.value = "";
    this.informCO51.value = "";
    this.informCO52.value = "";
    this.informCO53.value = "";
    this.informCO10.value = "";
  }
}
