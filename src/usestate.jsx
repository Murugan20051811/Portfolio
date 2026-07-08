import { useState } from 'react'

//Explore useState.........

// export const Usestate = () => {
//     // const[cou,setCount] = useState(1);
//     // const Increase = () => setCount(cou+1)

//     // const[name,setName] = useState("Ram");
//     // const[age,setAge] = useState(25);

//     // const userName = () => {
//     //     name == "ram"? setName("saran"):setName("ram")    }
//     // const userAge = () =>{
//     //     age == 25 ? setAge(40):setAge(25)
//     // }

//     const[user,setUser] = useState({fname:"Ram",lname:"kumar",age:25});

//     // const userName = () => {
//     //     setUser({...user,name:"saran"})
//     // }
//     //  const userAge = () => {
//     //     setUser({...user,age:40})
//     // }

//     // const userName = (e) => {
//     //     const updated = {...user}
//     //     updated.name = e.target.value
//     //     setUser(updated)
//     // }
 
//     //  const userAge = (e) => {
//     //     const updated = {...user}
//     //     updated.age = e.target.value
//     //     setUser(updated)
//     // }

//   //    function userName(e){
//   //   setUser((oldState) => ({...oldState,name:e.target.value}))
//   // }

//   function users(e){
//     setUser({...user, [e.target.name]:e.target.value})
//   }

//   return (
//     <div>
//         {/* <p>The count is :{cou}</p>
//         <button onClick={Increase}>Click{cou}</button> */}

//         <h3>{user.fname} , {user.lname} , {user.age}</h3>

//         {/* <button onClick={userName}>Updatee user name</button>
//         <button onClick={userAge}>Updatee user age</button> */}

//         <input type='text' value={user.fname} name='fname' onChange={users}/>
//         <input type='text' value={user.lname} name='lname' onChange={users}/>
//         <input type='text' name='age' value={user.age} onChange={users}/>


//     </div>
//   )
// }
// export default Usestate;

import React from 'react'

export const Usestate = () => {
  const[nm,setNm] = useState({name:"Man",age:20,gender:"Male",isMaried:true,nationality:"Indian",textarea:"Type here"});

  function change(e){
    const name = e.target.name;
    const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setNm({...nm,[name]:value});
  }
  return (
    <div>
      <table>
        <tbody>
          <tr>
            <th>Name</th>
            <td>{nm.name}</td>
          </tr>
          <tr>
            <th>Age</th>
            <td>{nm.age}</td>
          </tr>
          <tr>
            <th>Gender</th>
            <td>{nm.gender}</td>
          </tr>
          <tr>
            <th>Maried</th>
            <td>{nm.isMaried ? "Maried":"Not Maried"}</td>
          </tr>
          <tr>
            <th>Nationality</th>
            <td>{nm.nationality}</td>
          </tr>
          <tr>
            <th>Text Area</th>
            <td>{nm.textarea}</td>
          </tr>
        </tbody>
      </table>
      <form>
        <div className='n1'>
           <label>Name :</label>
        <input type='text' placeholder='Enter name'  name='name' value={nm.name} onChange={change} ></input>
         <label>Age :</label>
        <input type='text' placeholder='Enter age' name='age' value={nm.age} onChange={change} ></input><br/>
        </div>
        <label> Gender :</label><br></br>
        <input type='radio' name='gender' value="Male" checked={nm.gender=="Male"} onChange={change} ></input>
         <label> Male</label>
          <input type='radio'  name='gender' value="Female" checked={nm.gender=="Female"} onChange={change} ></input>
         <label> Female</label><br/>
          <input type='checkbox'  name='isMaried' checked={nm.isMaried} onChange={change}></input>
          <label> Maried</label><br/>
          <label>Nationality</label>
          <select onChange={change} name='nationality' checked={nm.nationality}>
            <option  >Indian</option>
            <option>USA</option>
            <option>Cinna</option>
          </select><br/>
          <label>Textarea</label>
          <textarea type='textarea' cols="15" rows="10" name='textarea'  onChange={change}></textarea>
      </form>
    </div>
  )
}

export default Usestate;

 