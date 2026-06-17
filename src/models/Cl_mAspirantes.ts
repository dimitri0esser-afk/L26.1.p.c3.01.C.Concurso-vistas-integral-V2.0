import Cl_mAspirante from "./Cl_mAspirante.js";

export default class Cl_mAspirantes {
  private evaluaciones: Cl_mAspirante[] = [];

  setEvaluaciones(array: any[]) {
    this.evaluaciones = [];
    array.forEach((evaluacion) => {
      this.evaluaciones.push(
        new Cl_mAspirante({
          cedula: evaluacion.cedula,
          nombre: evaluacion.nombre,
          formCO5: evaluacion.formCO5,
          formCO51: evaluacion.formCO51,
          formCO52: evaluacion.formCO52,
          formCO53: evaluacion.formCO53,
          formCO10: evaluacion.formCO10,
        })
      );
    });
  }

  getEvaluaciones(): Cl_mAspirante[] {
    return this.evaluaciones;
  } 
  agregarAspirante(aspirante: Cl_mAspirante) {
    this.evaluaciones.push(aspirante);
  }
  

  obtenerRankingPorJurado(): Cl_mAspirante[] {
    return [...this.evaluaciones].sort((a, b) => {
      const diferenciaCO10 = b.obtenerPuntajeTotalCO10() - a.obtenerPuntajeTotalCO10();
      
      if (diferenciaCO10 === 0) {
        return b.obtenerPromedioPreguntas() - a.obtenerPromedioPreguntas();
      }
      
      return diferenciaCO10;
    });
  }
}