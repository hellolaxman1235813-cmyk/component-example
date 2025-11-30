import logo from './logo.svg';
import './App.css';
import Footer from './components/Footer';
import NavBar from './components/NavBar';
import StateDemo from './components/StateDemo';
// import CartSummery from './components/CartSummery';
import ProductCart from './components/ProductCart';
import InputDemo from './components/InputDemo';
import ProductInfo from './components/ProductInfo';
import Product from './components/Product';
import ComponentExample from './components/componentlifecycle';
import Parent from './components/parent';
import Home from './pages/Home';
import About from './pages/About';
import ProductsComponent from './pages/Products';
import { BrowserRouter,Link,Route,Routes } from 'react-router-dom';
import ProductDetails from './pages/ProductDetails';
function App() {
  return (
    <div className="App">

      <BrowserRouter>
      <nav>
        <Link to={"/"}>Home</Link>
        <Link to={"About"}>About</Link>
        <Link to={"Products"}>Products</Link>
      </nav>
        <Routes>
          <Route path='/' element={<Home/>}/>
           <Route path='/About' element={<About/>}/>
           <Route path='/Products' element={<ProductsComponent/>}/>
            <Route path='/Products/:id/:title' element={<ProductDetails/>}/>


        </Routes>
      </BrowserRouter>
      













      {/* <Parent/>
      <ComponentExample/>

      
      <Product/>
      <ProductInfo/>

      <InputDemo/>
      <StateDemo/>
        <Footer/>
        <NavBar/>
         <CartSummery/> 
        <div className="row">
        <ProductCart title="Laptop" description="FREE delivery Tue" Price="Rs:₹47,400 M.R.P: ₹70,990M.R.P: ₹70,990 (33% off)" imagePath="https://m.media-amazon.com/images/I/41NgN6aMU3L._SY300_SX300_QL70_FMwebp_.jpg"/>
        <ProductCart title="Laptop" description="FREE delivery Mon" Price="₹M.R.P: ₹75,000 (25% off)" imagePath="https://m.media-amazon.com/images/I/41m5SaD3LbL._SY300_SX300_QL70_FMwebp_.jpg"/>
        <ProductCart title="Laptop" description="Detail" Price="Rs:₹56,170 M.R.P: ₹75,000M.R.P: ₹75,000 (25% off)" imagePath="https://m.media-amazon.com/images/I/81leoJuYYaL._SX679_.jpg"/>
</div> */}
    </div>
  );
}

export default App;
