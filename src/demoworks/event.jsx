
// export const Event = (props) => {
//   const {handleClick} = props;
//   return (
//      <button onClick={handleClick}>click</button>
//   );
// }
import React, { useState , useEffect} from 'react'
import '../index.css'


export const Event = (props) => {
  const [gt,setGt] = useState(false);

   function hr(){
    console.log("yt");
    setGt(true);
    console.log(gt);
   }

   useEffect(() => {
  console.log("bye");
},[gt])

  return (
    <div className='card'>
      <img src={props.img}/>
      <h1 >{props.name}</h1>
      <h3>{props.age}</h3>
      <button onClick={hr}>click</button>
      <p>{gt?"win":"loss"}</p>
      <button onClick={()=>props.gy(props.id)}>Delete</button>  
      </div>
  );
}
Event.defualtProps = {
  name:"not given",
  img:"not given",
  age:"not given"
}
export default Event;


