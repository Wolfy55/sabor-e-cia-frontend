import { AppRoutes } from './routes/appRoutes';
import { CarrinhoProvider } from './context/CarrinhoProvider';
import { OwnerAuthProvider } from './context/OwnerAuthContext';

function App() {
  return (
    <OwnerAuthProvider>
      <CarrinhoProvider>
        <AppRoutes />
      </CarrinhoProvider>
    </OwnerAuthProvider>
  )
}
export default App
