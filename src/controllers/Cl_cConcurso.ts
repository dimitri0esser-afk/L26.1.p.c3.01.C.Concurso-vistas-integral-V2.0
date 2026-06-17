import { I_vConcurso } from "../interfaces/I_vConcurso.js";
import Cl_mConcurso from "../models/Cl_mConcurso.js";
import Cl_mConcursos from "../models/Cl_mConcursos.js";
import sConcurso from "../services/Cl_sConcurso.js";

export default class Cl_cConcurso {
  private vista: I_vConcurso;
  private modelo: Cl_mConcursos; 

  constructor(vista: I_vConcurso, modelo: Cl_mConcursos) {
    this.vista = vista;
    this.modelo = modelo;

    // 1. Escuchamos el evento de enviar/guardar un registro
    this.vista.onEnviar(() => this.btEnviarOnClick());

    // 2. NUEVO: Escuchamos el evento de búsqueda por cédula
    this.vista.onBuscarPorCedula((cedulaABuscar) => this.btBuscarOnClick(cedulaABuscar));
  }

  /**
   * Maneja la lógica para guardar un nuevo participante
   */
  async btEnviarOnClick() {
    // Validación básica en el controlador
    if (!this.vista.cedula || !this.vista.nombre) {
      alert("Por favor, ingrese la cédula y el nombre del participante.");
      return;
    }

    const concurso = new Cl_mConcurso({
      cedula: this.vista.cedula,
      nombre: this.vista.nombre,
      calificacionFinal20: this.vista.calificacionFinal20,
      notaEscrita: this.vista.notaEscrita,
      notaOral: this.vista.notaOral,
    });

    try {
      // Guardamos en el servidor/servicio API
      const resultado = await sConcurso.agregar(concurso);
      alert(resultado.mensaje);

      // Si el servidor responde con éxito, actualizamos localmente el modelo general
      const listaActual = this.modelo.getConcurso();
      listaActual.push(concurso);
      this.modelo.setConcurso(listaActual);

      this.actualizarEstadisticasPantalla();

    } catch (error) {
      console.error("Error al procesar el envío:", error);
      alert("No se pudo registrar el participante en el sistema.");
    }
  }

  private btBuscarOnClick(cedula: number): void {
    if (cedula === 0) {
      alert("Por favor, introduzca una cédula válida para buscar.");
      return;
    }

    const encontrado = this.modelo.ObtenerFormularioPorCedula();

    this.vista.mostrarParticipanteEncontrado(encontrado);
  }

  private actualizarEstadisticasPantalla(): void {
    const porc = this.modelo.CalcularPorcentajeAprobados();
    const min = this.modelo.ClasificacionMasBaja();
    const max = this.modelo.ClasificacionMasAlta();
    this.vista.mostrarEstadisticas(porc, min, max);
  }
}