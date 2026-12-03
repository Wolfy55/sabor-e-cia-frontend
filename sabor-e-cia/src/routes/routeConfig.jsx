/**seção de rotas públicas */
import { PublicLayout } from "../components/PublicLayout";
import { RouteErrorBoundary } from "../components/RouteErrorBoundary";
import { LandingPage } from "../pages/LandingPage";
import { SobrePage } from "../pages/SobrePage";
import { CardapioPage } from "../pages/CardapioPage";
import { NotFoundPage } from "../pages/NotFoundPage";

/**código de configuração de rotas */

const routeConfig = [
    {
        element: <PublicLayout />,
        errorElement: <RouteErrorBoundary />,
        children:[
        /**espaço destinado a implementação das rotas */
        {path: '/', element: <LandingPage/>},
        {path: '/sobre', element: <SobrePage/>},
        {path: '/cardapio', element: <CardapioPage/>},
        {path: '*', element: <NotFoundPage/>},
        ]
    },
]
export {routeConfig}
