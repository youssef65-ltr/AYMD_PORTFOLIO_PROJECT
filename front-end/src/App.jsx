
import ServicesSection from "./components/services"
import Carousel3D from "./components/sliderEffect"
import IntroSection from "./components/introSection"
import Header from "./components/header"
import { Route, Routes ,Navigate } from "react-router-dom"
import Login from "./components/login"
import Footer from "./components/footer"
import AddClient from "./components/addClient"
import Blog from "./components/blog"
import AdminPage from "./components/adminPage"
import ClientsControle from "./components/clients"

export default function App() {
  return (
    <div className="App">
      <Header></Header>
      <Routes>
        <Route path="/login" element={<Login></Login>}></Route>
        <Route path="/" element={
          <>
            <IntroSection></IntroSection>
            <ServicesSection></ServicesSection>
            <Carousel3D></Carousel3D>
            <Footer></Footer>
          </>
        }/>
          <Route path="/addClient" element={<AddClient/>}/>
          <Route path="/blog" element={<Blog></Blog>}/>
          <Route path="/clients" element={<AdminPage></AdminPage>}/>
          <Route path="/clientsControle" element={<ClientsControle></ClientsControle>}/>
      </Routes>
    </div>
  )
}