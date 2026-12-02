import "bootstrap/dist/css/bootstrap.min.css";
import Cabecalho from "./componentes/cabecalho";
import CartaoPerfil from "./componentes/cartaoperfil";
import Rodape from "./componentes/rodape";

function App() {
  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <Cabecalho />
      <main className="container my-5 flex-fill">
        <CartaoPerfil />
      </main>
      <Rodape />
    </div>
  );
}

export default App;