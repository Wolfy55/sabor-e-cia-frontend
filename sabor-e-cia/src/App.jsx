import { AppRoutes } from './routes/appRoutes';
import { CarrinhoProvider } from './context/CarrinhoProvider';

function App() {
  return (
    <CarrinhoProvider>
      <AppRoutes />
    </CarrinhoProvider>
  )
}
export default App
