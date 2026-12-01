// Obtiene el rol numérico del usuario: 1 admin, 2 cliente, 3 editor
export const rolDe = (usuario) =>
  Number(usuario?.tipo || usuario?.rol || usuario?.tipo_usu);

// A dónde va cada rol
export const destinoPorTipo = (tipo) => {
  const t = Number(tipo);
  if (t === 1) return "/admin";
  if (t === 3) return "/editor/productos";
  return "/catalogo";
};