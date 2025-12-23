export default function Card(props)
{
    return(
        <div className="cards" style={{border:"2px solid black",borderRadius:"7px",padding:"5px"}}>
            <img src={props.photo} style={{height:"280px", width:"220px"}}></img>
            <div className="content" style={{textAlign:"center"}}>
                <h2>{props.cloth}</h2>
                <h1>{props.discount}</h1>
                <h2>Only at {props.price}</h2>
                <h2>Shop Now</h2>
            </div>
        </div>
    )
}