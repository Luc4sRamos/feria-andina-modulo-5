import { listarProductos } from "../servicios/productoServicio";
/**
 * Controlador HTTP para `GET /api/productos`.
 * Lee la consulta validada y responde con el listado paginado.
 *
 * @param _req Petición Express (la query validada se lee de `res.locals`).
 * @param res Respuesta Express (`200 OK`).
 * @param next Delegación de errores al middleware `manejarErrores`.
 */
export async function listarProductosControlador(_req, res, next) {
    try {
        const consulta = res.locals.filtroProductos;
        const productos = await listarProductos(consulta);
        res.status(200).json(productos);
    }
    catch (error) {
        next(error);
    }
}
