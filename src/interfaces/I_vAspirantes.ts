import Cl_mAspirante from "../models/Cl_mAspirante.js";

export default interface I_vAspirantes {
  cedula: number;
  nombre: string;
  formCO5: { [key: string]: number };
  formCO51: { [key: string]: number };
  formCO52: { [key: string]: number };
  formCO53: { [key: string]: number };
  formCO10: Array<{ juradoA: number; juradoB: number; juradoC: number }>;
  onAgregar(callback: () => void): void;
  onModificar(callback: () => void): void;
  onEliminar(callback: () => void): void;
  onVolver(callback: () => void): void;
  mostrar(): void;
  ocultar(): void;
  mostrarAspirantes(evaluaciones: Cl_mAspirante[]): void;
  limpiarInputs(): void;
}