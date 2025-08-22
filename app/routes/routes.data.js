import { Route } from "./routes.types.js";
import Routers from "../feature-modules/routes.index.js";
import { ExcludedPath } from "../middleware/token.validate.js";

const routes = [
    new Route("/users", Routers.usersRoutes),
    new Route("/auth", Routers.authRoutes),
]

export default routes;

export const excludedPaths = [
    new ExcludedPath("/health", "GET"),
    new ExcludedPath("/auth/login", "POST")
]