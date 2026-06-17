export default class Cl_mConcurso {
  private tabla: string = "concurso_empresa";
  private _cedula: number = 0;
  private _nombre: string = "";
  private _calificacionFinal20: number = 0;
  private _notaEscrita: number = 0;
  private _notaOral: number = 0;

  constructor({
    cedula,
    nombre,
    calificacionFinal20 = 0,
    notaEscrita = 0,
    notaOral = 0,
  }: {
    cedula: number;
    nombre: string;
    calificacionFinal20: number;
    notaEscrita: number;
    notaOral: number;
  }) {
    this.cedula = cedula;
    this.nombre = nombre;
    this.calificacionFinal20 = calificacionFinal20;
    this.notaEscrita = notaEscrita;
    this.notaOral = notaOral;
  }

  public get cedula(): number {
    return this._cedula;
  }
  public set cedula(value: number) {
    this._cedula = +value;
  }

  public get nombre(): string {
    return this._nombre;
  }
  public set nombre(value: string) {
    this._nombre = value.trim();
  }

  public get calificacionFinal20(): number {
    return this._calificacionFinal20;
  }
  public set calificacionFinal20(value: number) {
    this._calificacionFinal20 = +value;
  }

  public get notaEscrita(): number {
    return this._notaEscrita;
  }
  public set notaEscrita(value: number) {
    this._notaEscrita = +value;
  }

  public get notaOral(): number {
    return this._notaOral;
  }
  public set notaOral(value: number) {
    this._notaOral = +value;
  }

  public obtenerFormatoCO6(): string {
    return `${this.calificacionFinal20}/20`;
  }

  public obtenerPonderacionCO7(): number {
    return +(this.calificacionFinal20 * 0.10).toFixed(0);
  }

  public obtenerPonderacionCO8(): number {
    const sumaNotas = this.notaEscrita + this.notaOral;
    return +(sumaNotas * 0.60).toFixed(1);
  }

  public get estatus(): string {
    if (this.calificacionFinal20 >= 20) {
      return "Seleccionado";
    } else {
      return "No Seleccionado";
    }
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
  toJSON() {
    return {
      tabla: this.tabla,
      cedula: this.cedula,
      nombre: this.nombre,
      formato_CO6: this.obtenerFormatoCO6(),
      ponderacion_CO7_10pct: this.obtenerPonderacionCO7(),
      nota_escrita: this.notaEscrita,
      nota_oral: this.notaOral,
      ponderacion_CO8_60pct: this.obtenerPonderacionCO8(),
      estatus: this.estatus,
      formulario: this.ObtenerFormularioPorCedula(),
      Porcentaje: this.CalcularPorcentajeAprobados(),
      ClasificacionMasAlta: this.ClasificacionMasAlta(),
      ClasificacionMasBaja: this.ClasificacionMasBaja(),
    };
  }
}
