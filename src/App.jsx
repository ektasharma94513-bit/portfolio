import React from 'react'




import About from './Pages/About'
import {Routes,Route} from 'react-router-dom' 
import Home from './Pages/Home'
import Header from './components/Header'
import Footer from './components/Footer'
import Counter from './Coponents/Counter'
function App() {
  return (
    <>
    <Header/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/about" element={<About/>}/>
      <ROUTE Path="/counter" element={<Counter>}  
        <routes/>  
    <Footer/>

    </>

  )
}

export default App
