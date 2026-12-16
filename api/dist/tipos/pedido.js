/** Lista ordenada de estados válidos de un pedido. */
export const ESTADOS_PEDIDO = [
    "recibido",
    "preparado",
    "entregado",
];
/** Mapa de transiciones secuenciales válidas de estado de un pedido. */
const TRANSICIONES_VALIDAS = {
    recibido: "preparado",
    preparado: "entregado",
    entregado: null,
};
/**
 * Verifica si una transición entre estados de pedido respeta el flujo secuencial
 * permitido (`recibido` -> `preparado` -> `entregado`).
 *
 * @param estadoActual Estado vigente del pedido.
 * @param nuevoEstado Estado destino solicitado.
 * @returns `true` si la transición está permitida.
 */
export function esTransicionEstadoValida(estadoActual, nuevoEstado) {
    return TRANSICIONES_VALIDAS[estadoActual] === nuevoEstado;
}
/** Códigos de estado HTTP usados por los errores de dominio de pedidos. */
export const CODIGOS_HTTP = {
    /** El usuario no tiene permiso para realizar la operación. */
    prohibido: 403,
    /** El recurso solicitado no existe. */
    noEncontrado: 404,
};
/**
 * Mensajes de error compartidos por las capas de rutas, servicios y persistencia
 * de pedidos, para que la redacción tenga una única fuente de verdad.
 */
export const MENSAJES_ERROR_PEDIDO = {
    /** El endpoint `POST /api/pedidos` exige rol `comprador`. */
    soloComprador: "Solo un comprador puede confirmar pedidos",
    /** El endpoint `PATCH /api/pedidos/:id/estado` exige una cooperativa dueña del pedido. */
    soloCooperativaDelPedido: "Solo la cooperativa del pedido puede cambiar su estado",
};
/** Error de dominio con código HTTP asociado para el middleware `manejarErrores`. */
export class ErrorDominio extends Error {
    /** Código de estado HTTP correspondiente al error de dominio. */
    statusCode;
    constructor(statusCode, mensaje) {
        super(mensaje);
        this.name = "ErrorDominio";
        this.statusCode = statusCode;
    }
}
