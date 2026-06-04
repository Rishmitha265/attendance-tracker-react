import Header from "./components/Header";
import Footer from "./components/Footer";
import Content from "./components/Content";

function App(){

  let name="ATTENDANCE CALCULATOR";
  let team="It Atmoz"

    return(

      <div className="App">

      <Header  name={name}/>
      <Content/>
      <Footer team={team}/>
        </div>
    );
}

export default App;