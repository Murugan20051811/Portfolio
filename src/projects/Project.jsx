import  {props,useState } from 'react'

const Data = [
    { "Name":"King cobra","Seconds":"15","img":"/JS/photo2.jpg","Madison":"Tablet1"}
];

  function Project1(props){
  const [sec,setSec] = useState();

  function Sec(e){
    var v1 = e.target.value;
    if (v1 == 15) {
      setSec(props.Name);
    }
  }

  function btn(){
    var var1 = setSec(e.target.value);
    if (var1 == 15) {
      setSec(props.Name);
    }
  } 


  return (
    <div>
      <h1>{sec}</h1>
      <img src={props.img} alt="image" />
      <h4>{props.Madison}</h4>
        <labe>Input</labe>
        <input type="text" onChange={(e) => Sec}/>
        <button onClick={btn}>click</button>
    </div>
  )
}


export const Project = () => {
  return (
    <>
    {
      Data.map((data,index) => (<Project1 Name={data.Name}/>))
    }
    </>
  );
}

