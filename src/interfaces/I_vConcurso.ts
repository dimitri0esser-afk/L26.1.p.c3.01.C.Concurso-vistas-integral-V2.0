export interface I_vConcurso {
  get cedula(): number;
  get nombre(): string;
  get calificacionFinal20(): number;
  get notaEscrita(): number;
  get notaOral(): number;
  get estatus(): string;
  onEnviar(callback: () => void): void;
  onBuscarPorCedula(callback: (cedula: number) => void): void;
  mostrarEstadisticas(porc_aprob: number, nota_min: number, nota_max: number): void;
  mostrarParticipanteEncontrado(participante: any | null): void;
}