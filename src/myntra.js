import React from "react";
import ReactDom from "react-dom/client";
import Card from "./component/Card";
import Header from "./component/Header";
import clothesData from "./util/clothsData";

function Sort()
{
    
}

function App()
{
    return(
        <>
        <Header/>

        <div>

            <Sort/>

            <div className="cardBox"  style={{display:"flex",flexWrap:"wrap",gap:"30px", justifyContent:"center"}}>

            {
                clothesData.map((value,index)=><Card key={index} photo={value.image} cloth={value.name} discount={value.offer} price={value.price}/>)
            }

            </div>
        </div>
        </>
    )
}


const root=ReactDom.createRoot(document.getElementById('root'));
root.render(<App/>);

