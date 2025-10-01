
import Card from "./components/Card";
import Footer from "./components/Footer";
// import Galerie from "./components/Galerie";
import Header from "./components/Header";



export default function Home() {
  return (
    <div className="text-center">
      <Header/>
      <Card/>
      {/* <Galerie/> */}
      <Footer/>
    </div>
  )
}
