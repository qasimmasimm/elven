import { lazy,Suspense } from "react"
import {Route,Routes} from 'react-router-dom'
const Layout=lazy(()=>import("./layout/layout"));
const Home=lazy(()=>import("./pages/home"));
const ProductDetail=lazy(()=>import("./components/productdetails"));
const Category=lazy(()=>import("./components/categories"));
const About=lazy(()=>import("./pages/about"));
const Contact=lazy(()=>import("./pages/contact"));

function App() {

  return (
    <>
    <Suspense>
      <Routes>
        <Route path="/" element={<Layout/>}>
        <Route index element={<Home/>} />
        <Route path="/product/:id" element={<ProductDetail/>} />
        <Route path="/shop/:cat" element={<Category/>} />
        <Route path="/about" element={<About/>}/>
        <Route path="/contact" element={<Contact/>} />
        </Route>
      </Routes>
    </Suspense>
    
    </>
  )
}

export default App
