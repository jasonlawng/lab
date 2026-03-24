function StudentCard(props) {

return (

    <div className="card">
        
        <h2>{props.name}</h2>
        <p>Grade: {props.grade}</p>
        
    </div>

);

}


export default StudentCard;