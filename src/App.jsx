import { lazy,Suspense } from "react"
import {Route,Routes} from 'react-router-dom'
const Layout=lazy(()=>import("./layout/layout"));
const Home=lazy(()=>import("./pages/home"));

function App() {

  return (
    <>
    <Suspense>
      <Routes>
        <Route path="/" element={<Layout/>}>
        <Route index element={<Home/>} />
        </Route>
      </Routes>
    </Suspense>
    
    </>
  )
}

export default App
