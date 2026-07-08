
import { useEffect, useState } from 'react'
import Fg from './event'

function Saran(){
  const [fr,setFr] =useState()

function gt(id){
  const ty = fr.filter((ui) => ui.id != id);
  setFr(ty)
}

useEffect(() => {
  console.log("hi");
  fetch('http://localhost:3000/cs')
  .then(Response => {
    console.log(Response);
    return Response.json();
  })
   .then(data => setFr(data))
},[])

if(!fr){
  return<></>
}

const saran = fr.map((sar)=> <Fg key={sar.id} id={sar.id} name={sar.name} img={sar.img} age={sar.age} gy={gt}/>);
const va = saran.sort((x,y) =>y.age-x.age);
    return (
    <>
     {va}
    </>
  );
}
  
Saran.defualtProps = {
  name:"not given",
  img:"not given",
  age:"not given"
}
export default Saran;