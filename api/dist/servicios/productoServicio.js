import { listarProductosPorCooperativa } from "../repositorios/productoRepositorio";
/**
 * Obtiene el listado paginado de productos activos de una cooperativa.
 *
 * @param consulta Filtros y paginación validados.
 * @returns Productos de la cooperativa para la página solicitada.
 */
export async function listarProductos(consulta) {
    return listarProductosPorCooperativa(consulta);
}
