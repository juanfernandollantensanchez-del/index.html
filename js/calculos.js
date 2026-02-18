const precios_base =100;
const iva = 0.19;
export const calcularTOTAL = (precio) => precio * (1 + iva);