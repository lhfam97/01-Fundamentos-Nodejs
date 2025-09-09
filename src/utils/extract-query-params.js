export function extractQueryParams(query) {
  return query
    .slice(1) // remove the leading "?"
    .split("&")
    .reduce((queryParams, param) => {
      const [key, value] = param.split("=");

      // If the key already exists, convert it to an array (or push to existing one)
      if (queryParams[key]) {
        if (Array.isArray(queryParams[key])) {
          queryParams[key].push(value);
        } else {
          queryParams[key] = [queryParams[key], value];
        }
      } else {
        queryParams[key] = value;
      }

      return queryParams;
    }, {});
}
