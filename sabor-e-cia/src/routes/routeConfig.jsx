/**seção de rotas públicas */
import { PublicLayout } from "../components/PublicLayout";
import { RouteErrorBoundary } from "../components/RouteErrorBoundary";
import { LandingPage } from "../pages/LandingPage";
import { SobrePage } from "../pages/SobrePage";
import { CardapioPage } from "../pages/CardapioPage";
import { NotFoundPage } from "../pages/NotFoundPage";
import { OwnerLoginPage } from "../pages/OwnerLoginPage";
import { AdminProductsPage } from "../pages/AdminProductsPage";
import { RequireOwner } from "../components/RequireOwner";
import { Navigate } from "react-router-dom";

/**código de configuração de rotas */

const routeConfig = [
    { path: '/admin/login', element: <OwnerLoginPage /> },
    {
        element: <RequireOwner />,
        children: [
            { path: '/admin', element: <Navigate to='/admin/produtos' replace /> },
            { path: '/admin/produtos', element: <AdminProductsPage /> },
        ],
    },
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
