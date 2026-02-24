import React from 'react'
import "./Singlepage.css"
import { useContext } from 'react'
import { click, send_read } from '../../App'


const Singlepage = () => {
    
    let data = useContext(send_read)
    // console.log(data)
    let add = useContext(click)
    
    return (
        <div>
            <div className="box">
                {
                    data.map((e, i) => {
                        return (

                            <div key={i} className="apps" >

                                <img src={e.image} alt="img loading" />
                                <h2>{e.title}</h2>
                                <p>{e.description}</p>
                                <h3>{e.category}</h3>
                                <h4>{e.price} $</h4>
                                <button onClick={()=>{add(e)}}>Add to Cart</button>

                            </div>
                        )
                    })
                }

            </div>
        </div>
    )
}

export default Singlepage
