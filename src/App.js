import './App.css';
import Student from './components/Student';
// import Counter from './components/Counter';
// import Toggle from './components/Toggle';
import { BrowserRouter,Routes,Route,Link } from 'react-router-dom';
import Home from './components/Home';
import Clients from './components/Clients';
import Products from './components/Products';
import Service from './components/Service';
import Portfolio from './components/Portfolio';
function App() {
  return (
    <div >
     <BrowserRouter>
      <Link to="/">Home</Link>
      <Link to="/Clients">Clients</Link>
      <Link to="/Portfolio">Portfolio</Link>
      <Link to="/Product">Prouct</Link>
      <Link to="/service">Service</Link>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/clients" element={<Clients/>}/>
        <Route path="/portfolio" element={<Portfolio/>}/>
        <Route path="/product" element={<Products/>}/>
        <Route path="/service" element={<Service/>}/>
      </Routes>
      </BrowserRouter> 
      {/* <Counter/> 
      <Toggle/> 
      {/* <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <Student
            name="Ratnadeepa"
            dept="ECE"
            cgpa={8}
          />
        </div>
      </div>
    </div> */}
    </div>
  );
}

export default App;
