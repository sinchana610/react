import axios from 'axios'
import React, { createContext, useEffect, useState } from 'react'
import Navbar from './Navbar/Navbar'
import { Route, Routes } from 'react-router-dom'
import Products from './Pages/Cards/Products'
import Cart from './Pages/Cards/Cart'
import Singlepage from './Pages/Singlepage/Singlepage'


export const send1 = createContext()
export const send2 = createContext()
export const send_cart = createContext()
export const send_del = createContext()
export const send_total = createContext()
export const read = createContext()
export const send_read = createContext()
export const click = createContext()

const App = () => {

  const [data, setdata] = useState([])
  let url = "https://fakestoreapi.com/products/"
  let fetchdata = async () => {
    let d = await axios.get(url)
    let f_d = d.data
    setdata(f_d)
  }
  useEffect(() => {
    fetchdata()
  }, [])
  const [cart, setcart] = useState([])
  const [total, settotal] = useState(0)

  const add_to_cart = (e) => {
    let add = confirm("do you want to add to cart ?")
    if (add === true) {

      if (cart.includes(e)) {
        alert("already exists")
      } else {

        // setcart(e)
        // console.log(e)
        const copyData = [...cart]
        copyData.push(e)
        // console.log(copydata)
        setcart(copyData)
        // console.log(cart)
        settotal(total + e.price)
      }
    }
  }
  const del = (i) => {
    let del_item = confirm("do you wnat to delete ?")
    if (del_item === true) {
      const copy_data = [...cart]
      copy_data.splice(i, 1)
      setcart(copy_data)
    }
  }
  const [readdata, setreaddata] = useState([])
  const readmore = (e) => {
    setreaddata([e])
  }

  const click_on = (e) => {
    let add = confirm("do you want to add to cart")
    if (add === true) {
      if (cart.includes(e)) {
        alert("already exists")
      } else {
        const copy_Data = [...cart]
        copy_Data.push(e)
        setcart(copy_Data)
      }
    }
  }

  return (
    <click.Provider value={click_on}>
      <send_read.Provider value={readdata}>
        <read.Provider value={readmore}>
          <send_total.Provider value={total}>
            <send_del.Provider value={del}>
              <send_cart.Provider value={cart}>
                <send2.Provider value={add_to_cart}>
                  <send1.Provider value={data}>

                    <div>
                      <Navbar len={cart.length} />
                      <Routes>
                        <Route path='/' element={<Products />}></Route>
                        <Route path='/cart' element={<Cart />}></Route>
                        <Route path="/singlepage" element={<Singlepage />}></Route>
                      </Routes>
                    </div>

                  </send1.Provider>
                </send2.Provider>
              </send_cart.Provider>
            </send_del.Provider>
          </send_total.Provider>
        </read.Provider>
      </send_read.Provider>
    </click.Provider>
  )
}

export default App
