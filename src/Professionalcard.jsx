//props,protoTypes,array of data loading,dynamic data loading,conditional rendering,map function........

// import PropTypes from "prop-types";
const Data = [
  {"label":false ,"image":"/JS/photo2.jpg", "Name":"Dhoni", "Birthplace":"Ranchi", "Msg":"Message", "Fol":"Following" ,"Sk":"Skills" ,"Skills":["Batting","wicketkeeping","Bowling","captancy"] ,"online":false},
  {"label":true ,"image":"/JS/photo1.jpg", "Name":"VIRAT", "Birthplace":"Dheli", "Msg":"Message", "Fol":"Following" ,"Sk":"Skills" ,"Skills":["Batting","wicketkeeping","Bowling","captancy"] ,"online":true},
  {"label":true ,"image":"/JS/dhonivirat.jpg", "Name":"Rohit", "Birthplace":"Mubai", "Msg":"Message", "Fol":"Following" ,"Sk":"Skills" ,"Skills":["Batting","wicketkeeping","Bowling","captancy"] ,"online":true}
]

function Dynamic(props){
  return(
     <div className="n1">
        <label className={props.online?"n2":"v2"}>{props.label?"Online":"Offline"}</label>
        <img src={props.image} alt='Wait'className="n3" />
        <h2 className="n4">{props.Name}</h2>
        <h2 className="n5">{props.Birthplace}</h2>
       <div className="v1"> <button className="n6">{props.Msg}</button>
        <button className="n7">{props.Fol}</button></div>
        <h4 className="n8">{props.Sk}</h4>
        <ul className="n9">
            {props.Skills.map((skill,index) =>(<li key={index}>{skill}</li>))}
        </ul>
   </div>
  );
}

export const Professionalcard = () => {
  return <>
  {
    Data.map((card,index) => (<Dynamic label={card.label} image={card.image} Name={card.Name} Birthplace={card.Birthplace} Msg={card.Msg} Fol={card.Fol} Sk={card.Sk} Skills={card.Skills} online={card.online}/>))
  }
  </>
};
export default Professionalcard;

// Dynamic.PropTypes = {
//   label:PropTypes.string.isRequired,
// };
