import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("routes/home.tsx"),
    route('/historico', 'routes/historico.tsx'),
    route('/snippets', 'routes/snippets.tsx'),
] satisfies RouteConfig;
