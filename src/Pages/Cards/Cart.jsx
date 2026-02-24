import React, { useContext } from 'react'
import "./Cart.css"
import { send_cart, send_del, send_total } from '../../App'

const Cart = () => {
  let data = useContext(send_cart)
  let dele = useContext(send_del)
  let total = useContext(send_total)
  return (
    <div>
      <div className="container1">
        <table className='table'>
          <thead>
            <tr>
              <th scope='column'>id</th>
              <th scope='column'>title</th>
              <th scope='column'>image</th>
              <th scope='column'>price</th>
              <th scope='column'>action</th>
            </tr>
          </thead>
          <tbody>
            {
              data.map((e, i) => {
                return (
                  <tr key={i}>
                    <td scope='row'>{e.id}</td>
                    <td>{e.title}</td>
                    <td><img src={e.image} alt={e.title} /></td>
                    <td>{e.price}</td>
                    <td><i onClick={dele} class="fa-solid fa-trash"></i></td>
                  </tr>
                )
              })
            }
          </tbody>
            <h2>Total amount = {total} $ </h2>
        </table>
      </div>
    </div>
  )
}

export default Cart
