import './App.css'
import Saran from './demoworks/saran';

import Footer from './footer'
import { Event } from './demoworks/event';

function App() {
  const handleClick = () => {
    alert("jgslg");
  };


  // <p className = "js">the lion is king of forest</p>
  // <p className = "js">the lion is king of forest</p>

  // const item = ["item 1", "item 2", "item 3"];
   
     
  // Footer Name="ram" Age={25} IsAbove18={true} />
  //    <Footer Name="don" Age={15} IsAbove18={false} />
  //    <Footer Name="tom" Age={30} IsAbove18={true} />

     <Saran>
      <p>The lion is king of forest 1</p>
      <p>The lion is king of forest 2</p>
       <p>The lion is king of forest 3</p>
       <p>The lion is king of forest 4</p>
      </Saran> 

  //     <ul>
  //    {item.map((item, index) => (<li key={index}>{item}</li>) )}
  //    </ul>
  //  <Event handleClick={handleClick}></Event>


  return (
    <>
      <Saran />
    </>
  );

}
export default App;



