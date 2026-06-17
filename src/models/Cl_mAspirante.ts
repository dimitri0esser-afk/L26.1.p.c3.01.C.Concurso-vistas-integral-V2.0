export default class Cl_mAspirante {
  private tabla: string = "evaluacion_formulario";
  private _cedula: number = 0;
  private _nombre: string = "";
  private _formCO5: { [key: string]: number } = { a: 0, b: 0, c: 0, d: 0 };
  private _formCO51: { [key: string]: number } = { a: 0, b: 0, c: 0, d: 0, e: 0, f: 0, g: 0 };
  private _formCO52: { [key: string]: number } = { a: 0, b: 0, c: 0, d: 0, e: 0, f: 0, g: 0, h: 0, i: 0 };
  private _formCO53: { [key: string]: number } = {};
  private _formCO10: Array<{ juradoA: number; juradoB: number; juradoC: number }> = [];

  constructor({
    cedula,
    nombre,
    formCO5,
    formCO51,
    formCO52,
    formCO53,
    formCO10
  }: {
    cedula: number;
    nombre: string;
    formCO5?: { [key: string]: number };
    formCO51?: { [key: string]: number };
    formCO52?: { [key: string]: number };
    formCO53?: { [key: string]: number };
    formCO10?: Array<{ juradoA: number; juradoB: number; juradoC: number }>;
  }) {
    this.cedula = cedula;
    this.nombre = nombre;
    if (formCO5) this._formCO5 = formCO5;
    if (formCO51) this._formCO51 = formCO51;
    if (formCO52) this._formCO52 = formCO52;
    if (formCO53) this._formCO53 = formCO53;
    
    this._formCO10 = formCO10 || Array.from({ length: 12 }, () => ({ juradoA: 0, juradoB: 0, juradoC: 0 }));
  }

  set cedula(value: number) {
    this._cedula = +value;
  }
  get cedula(): number {
    return this._cedula;
  }

  set nombre(value: string) {
    this._nombre = value.trim();
  }
  get nombre(): string {
    return this._nombre;
  }

  set formCO5(value: { [key: string]: number }) { this._formCO5 = value; }
  get formCO5() { return this._formCO5; }

  set formCO51(value: { [key: string]: number }) { this._formCO51 = value; }
  get formCO51() { return this._formCO51; }

  set formCO52(value: { [key: string]: number }) { this._formCO52 = value; }
  get formCO52() { return this._formCO52; }

  set formCO53(value: { [key: string]: number }) { this._formCO53 = value; }
  get formCO53() { return this._formCO53; }

  set formCO10(value: Array<{ juradoA: number; juradoB: number; juradoC: number }>) { this._formCO10 = value; }
  get formCO10() { return this._formCO10; }

  obtenerPuntajeTotalCO10(): number {
    let sumaTotal = 0;
    let totalEvaluaciones = this._formCO10.length * 3;

    if (totalEvaluaciones === 0) return 0;

    this._formCO10.forEach(aspecto => {
      sumaTotal += (+aspecto.juradoA + +aspecto.juradoB + +aspecto.juradoC);
    });

    return +(sumaTotal / totalEvaluaciones).toFixed(2);
  }
  obtenerPromedioPreguntas(): number {
    const todosLosValores = [
      ...Object.values(this._formCO5),
      ...Object.values(this._formCO51),
      ...Object.values(this._formCO52),
      ...Object.values(this._formCO53)
    ];
    if (todosLosValores.length === 0) return 0;

    const suma = todosLosValores.reduce((acc, curr) => acc + +curr, 0);
    return +(suma / todosLosValores.length).toFixed(2);
  }
  ObtenerFormularioParticipante(): { cedula: number; nombre: string; formCO5: { [key: string]: number }; formCO51: { [key: string]: number }; formCO52: { [key: string]: number }; formCO53: { [key: string]: number }; formCO10: Array<{ juradoA: number; juradoB: number; juradoC: number }>; promedioCO10: number } {
    return {
      cedula: this.cedula,
      nombre: this.nombre,
      formCO5: this.formCO5,
      formCO51: this.formCO51,
      formCO52: this.formCO52,
      formCO53: this.formCO53,
      formCO10: this.formCO10,
      promedioCO10: this.obtenerPuntajeTotalCO10(),
    };
  }
  calcularPorcentajeTotalAprobados(): number {
    const puntajeMinimoAprobatorio = 10; 
    const totalAprobados = this.obtenerPuntajeTotalCO10() >= puntajeMinimoAprobatorio ? 1 : 0;
    return +((totalAprobados / 1) * 100).toFixed(2);
  }
  isAprobado(): boolean {
    const puntajeMinimoAprobatorio = 10;
    return this.obtenerPuntajeTotalCO10() >= puntajeMinimoAprobatorio;
  }
  ObtenerClasificacionMasBaja(): number {
    if (this._formCO10.length === 0) return 0;
    let calificacionMasBaja = Infinity;
    this._formCO10.forEach(aspecto => {
      const juradoA = +aspecto.juradoA;
      const juradoB = +aspecto.juradoB;
      const juradoC = +aspecto.juradoC;
      const minJurado = Math.min(juradoA, juradoB, juradoC);
      if (minJurado < calificacionMasBaja) {
        calificacionMasBaja = minJurado;
      }
    });
    return calificacionMasBaja;
  }
  ObtenerClasificacionMasAlta(): number {
    if (this._formCO10.length === 0) return 0;
    let calificacionMasAlta = -Infinity;
    this._formCO10.forEach(aspecto => {
      const juradoA = +aspecto.juradoA;
      const juradoB = +aspecto.juradoB;
      const juradoC = +aspecto.juradoC;
      const maxJurado = Math.max(juradoA, juradoB, juradoC);
      if (maxJurado > calificacionMasAlta) {
        calificacionMasAlta = maxJurado;
      }
    });
    return calificacionMasAlta;
  }
  toJSON() {
    return {
      tabla: this.tabla,
      cedula: this.cedula,
      nombre: this.nombre,
      form_co5: this._formCO5,
      form_co51: this._formCO51,
      form_co52: this._formCO52,
      form_co53: this._formCO53,
      form_co10: this._formCO10,
      promedio_co10: this.obtenerPuntajeTotalCO10(),
      Formulario: this.calcularPorcentajeTotalAprobados(),
      aprobado: this.isAprobado(),
      calificacionMasAlta: this.ObtenerClasificacionMasAlta(),
      clasificacionMasBaja: this.ObtenerClasificacionMasBaja(),
    }
  }
}