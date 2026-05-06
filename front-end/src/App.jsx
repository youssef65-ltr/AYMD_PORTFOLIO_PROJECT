
import ServicesSection from "./components/services"
import Carousel3D from "./components/sliderEffect"
import IntroSection from "./components/introSection"
import Header from "./components/header"
import { Route, Routes } from "react-router-dom"
import Login from "./components/login"
import Footer from "./components/footer"

export default function App() {
  return (
    <div className="App">



      <Routes>
        <Route path="/login" element={<Login></Login>}></Route>
        <Route path="/" element={
          <>
            <Header></Header>
            <IntroSection></IntroSection>
            <ServicesSection></ServicesSection>
            <Carousel3D></Carousel3D>
            <Footer></Footer>
          </>
        }></Route>


      </Routes>
    </div>
  )
}