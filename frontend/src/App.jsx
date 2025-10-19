import './App.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import AdminLogin from "../src/admin-panel/LoginPage.jsx"
import Home from './Pages/Home.jsx';
// import HomeEditor from './admin-panel/HomeEditor.jsx';
// import AboutEditor from './admin-panel/AboutEditor.jsx';
// import AdminLayout from './admin-panel/Adminlayout.jsx';
// import ServiceEditor from './admin-panel/ServiceEditor.jsx';
// import ProductEditor from './admin-panel/ProductEditor.jsx';
// import ClientEditor from './admin-panel/ClientEditor.jsx';
// import FooterEditor from './admin-panel/FooterEditor.jsx';
// import ProtectedRoute from './utils/ProtectedRoute.jsx';
import About from './Pages/About.jsx';
import ServicesSection from './Pages/OurServices.jsx';
import Products from './Pages/OurProducts.jsx';
import ServiceDetail from './Pages/ServiceDetailPage.jsx';
import ProductDetail from './utils/ProductDetail.jsx';
import "react-toastify/dist/ReactToastify.css";
import  { ToastContainer } from "react-toastify";

function App() {

  return (
   <div className="font-['Roboto_Slab']">
   <ToastContainer position="top-right" autoClose={3000} />

    <Router>
      <Routes>
         
         <Route path="/" element={<Home />} ></Route>
         <Route path="/home" element={<Home />} ></Route>
         <Route path="/about" element={<About />} ></Route>
         <Route path="/products" element={<Products />} ></Route>
         <Route path='/services' element={<ServicesSection />} />
         <Route path="/services/:slug" element={<ServiceDetail />} />
         <Route path="/products/:slug" element={<ProductDetail />} />
         
         {/* <Route path="/admin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>} >
          <Route path="home" element={<HomeEditor />} />
          <Route path="about" element={<AboutEditor />} />
          <Route path="service" element={<ServiceEditor />} />
          <Route path="product" element={<ProductEditor />} />
          <Route path="client" element={<ClientEditor />} />
          <Route path="footer" element={<FooterEditor />} />
        </Route> */}
      </Routes>
    </Router>
   </div>
  )
}

export default App;
