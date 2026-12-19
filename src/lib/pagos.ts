import { boldConfigurado } from "./bold";
import { datosTransferencia } from "./config";

/** El pago por adelantado (Bold o transferencia) lleva envío gratis. Solo se promete si está activo. */
export function envioGratisActivo(): boolean {
  return boldConfigurado() || datosTransferencia() !== null;
}
