import './App.css'; 
let vacio = '#';

function App() {
  const abrir_cerrar_menu = () => {
    let menu_desplegable = document.getElementById('menu');
    let buton_cerrar = document.getElementById('x');
    menu_desplegable.classList.toggle('abrir-menu');
    buton_cerrar.classList.toggle('colocar_x');
  } 

  return (
    <>
      <header>
        <div className='barras'>
          <button onClick={abrir_cerrar_menu} className='boton_menu' id='x'></button>
        </div>
        <nav className='desplegable' id='menu'>
          <div className="nav-container">
            <h1 className='titulo'>Mi App</h1>
            <ul className="nav-links">
              <li><a href={vacio}>INICIO</a></li>
              <li><a href={vacio}>SERVICIOS</a></li>
              <li><a href={vacio}>CONTACTO</a></li>
            </ul>
          </div>
        </nav>
      </header>

      <main>
        <div className="bienvenida">Bienvenido a mi app</div>
      </main>
      <main>
        <p className="abajo">Bienvenido A este pequeño proyecto</p>
      </main>
    </>
  );
}

export default App;
