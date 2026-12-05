import { BrowserRouter as Router, Route, Routes } from "react-router-dom"
import Home from "./pages/Home/Home"
import Login from "./pages/Login/Login"
import Registrar from "./pages/Varejista/Registrar/Registrar"
import ChatMockup from "./pages/Varejista/ChatMockup/ChatMockup"
import ProdutosRegistrados from "./pages/Varejista/ProdutosRegistrados/ProdutosRegistrados"
import Conta from "./pages/Varejista/Conta/Conta"
import Dashboard from "./pages/Varejista/Dashboard/Dashboard";

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route exact path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/lojista/registrar" element={<Registrar />} />
          <Route path="/lojista/chat" element={<ChatMockup />}/>
          <Route path="/lojista/lista-produtos" element={<ProdutosRegistrados />}/>
          <Route path="/lojista/conta" element={<Conta />} /> 
          <Route path="/lojista/dashboard" element={<Dashboard />} />  
        </Routes>
      </Router>
    </>
  )
}

export default App
