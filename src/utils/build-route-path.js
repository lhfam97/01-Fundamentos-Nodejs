// Criada para filtrar rotas dinamicas
export function buildRoutePath(path) {
  const routeParametersRegex = /:([a-zA-Z]+)/g;

  // ?<$1> add the name of the group from url
  // Get route params
  const paramsWithParams = path.replaceAll(
    routeParametersRegex,
    "(?<$1>[a-z0-9-_]+)"
  );

  // get queryparams
  const pathRegex = new RegExp(`^${paramsWithParams}(?<query>\\?(.*))?$`);

  return pathRegex;
}
