import React, { useContext } from 'react'
import { read, send1, send2 } from '../../App'
import "./Card.css"
import { Link } from 'react-router-dom'

const Card = () => {
    let rec1 = useContext(send1)
    let rec2 = useContext(send2)
    let readd = useContext(read)
    
    // console.log(rec1)
    // console.log(rec2)
    return (
        <div>
            <div className="container">
                {
                    rec1.map((e, i) => {
                        return (
                            <div key={i} className="apps">
                                <span>{i+1}</span>
                                <h3>{e.category}</h3>
                                <img src={e.image} alt="" />
                                <Link onClick={()=>{readd(e)}} to="/singlepage">read more</Link>
                                <h4>{e.price}</h4>
                                <button onClick={()=>{rec2(e)}}>ADD TO CART</button>
                            </div>
                        )
                    })
                }
            </div>
        </div>
    )
}

export default Card
