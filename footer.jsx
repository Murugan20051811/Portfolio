
function Footer(props){
    return(
        <table className="rt">
            <tbody>
                <tr>
                    <th>Name</th>
                    <td>{props.Name}</td>
                </tr>
                <tr>
                    <th>Age</th>
                    <td>{props.Age}</td>
                </tr>    
                <tr>
                    <th>Is he/she above 18?</th>
                    <td>{props.IsAbove18?"true":"false"}</td>
                </tr>
            </tbody>
        </table>
    );
}
export default Footer;