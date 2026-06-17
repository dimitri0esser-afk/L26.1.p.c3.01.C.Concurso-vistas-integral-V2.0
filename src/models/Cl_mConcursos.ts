import Cl_mConcurso from "./Cl_mConcurso.js";

export default class Cl_mConcursos {
  private concursos: Cl_mConcurso[] = [];

  public setConcurso(array: any[]): void {
    this.concursos = [];
    array.forEach((item) => {
      this.concursos.push(
        new Cl_mConcurso({
          cedula: item.cedula,
          nombre: item.nombre,
          calificacionFinal20: item.calificacionFinal20,
          notaEscrita: item.notaEscrita,
          notaOral: item.notaOral,
        })
      );
    });
  }

  public getConcurso(
    soloSeleccionados: boolean = false,
    notaMinimaPonderada: number = 20
  ): Cl_mConcurso[] {
    if (soloSeleccionados) {
      return this.concursos.filter((concurso) => {
        const calificacionPonderada = concurso.notaEscrita * 0.7 + concurso.notaOral * 0.3;
        return calificacionPonderada >= notaMinimaPonderada;
      });
    }
    
    return this.concursos;
  }

  public listaParticipantes: Array<{
  cedula: number;
  nombre: string;
  calificacionFinal20: number;
  notaEscrita: number;
  notaOral: number;
}> = [];

  public ObtenerFormularioPorCedula() {
  const participanteEncontrado = this.listaParticipantes.find(
    (participante) => participante.cedula
  );

  if (!participanteEncontrado) {
    console.log("Participante no encontrado");
    return null;
  }

  return participanteEncontrado;
}
public CalcularPorcentajeAprobados(): number {
  const totalAlumnos = this.listaParticipantes.length;

  if (totalAlumnos === 0) {
    return 0;
  }

  const totalAprobados = this.listaParticipantes.filter(
    (alumno) => alumno.calificacionFinal20 >= 10
  ).length;

  return (totalAprobados / totalAlumnos) * 100;
}
public ClasificacionMasBaja(): number {
  const totalAlumnos = this.listaParticipantes.length;

  if (totalAlumnos === 0) {
    return 0;
  }

  const notas = this.listaParticipantes.map(alumno => alumno.calificacionFinal20);

  const notaMinima = Math.min(...notas);

  return notaMinima;
}
public ClasificacionMasAlta(): number {
  const totalAlumnos = this.listaParticipantes.length;

  if (totalAlumnos === 0) {
    return 0;
  }

  const notas = this.listaParticipantes.map(alumno => alumno.calificacionFinal20);

  const notaMaxima = Math.max(...notas);

  return notaMaxima;
}
  public toJSON() {
    return {
      concursos: this.concursos.map((con) => con.toJSON()),
    };
  }
}