"use client";

import { useState } from "react";


const INITIAL_PRODUCTS = [
  { id: 1, name: "Гар утас", price: 1200000, quantity: 5 },
  { id: 2, name: "Чихэвч", price: 85000, quantity: 12 },
  { id: 3, name: "Гар цүнх", price: 45000, quantity: 3 },
  { id: 4, name: "Ном", price: 25000, quantity: 20 },
  { id: 5, name: "Кофе", price: 8000, quantity: 0 },
];

const Page = () => {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [cart, setCart] = useState([]);
  
  const addToCard= (product) => {
    if (product.quantity === 0) return
    const found= cart.find((cartItem, index) => {
        return cartItem.id === product.id;
    })

    if (found) {
        const newCartItem= cart.map((cartItem, index)=> {
          if (cartItem.id === product.id) {
             return{ ...cartItem, quantity: cartItem.quantity + 1, price: cartItem.price +product.price}
           } else {
            return cartItem;
          }
        });

        setCart(newCartItem);
        } else {
          const cartItem={
              id: product.id,
              name: product.name,
              price: product.price,
              quantity: 1,
        };
        setCart([...cart, cartItem]);
        }



        const newProducts= products.map((productItem) => {
           if (productItem.id === product.id) {
             return{...productItem, quantity : productItem.quantity - 1 }
            } else {
              return productItem
            }
        })
        setProducts(newProducts)

   }
   const add=(addpro) => {
    const nemeh= cart.find((cartItem, index) => {
        return cartItem.id === addpro.id;
    })
     if (nemeh) {
        const addCartItem= cart.map((cartItem, index)=> {
          if (cartItem.id === addpro.id) {
             return{ ...cartItem, quantity: cartItem.quantity + 1, price: cartItem.price + addpro.price}
           } else {
            return cartItem;
          }
        });
        setCart(addCartItem)
     }
   }
   const minus=(minuspro) => {
       const newCartProducts=cart.map ((cartItem) => {
        if (cartItem.id === minuspro.id) {
          return {...cartItem, quantity: cartItem.quantity - 1, price: cartItem.price - minuspro.price/cartItem.quantity}
        } else {
          return cartItem
        }
       })
        setCart(newCartProducts)
    }
   
  

  return (
    <div>
        <div>Бүтээгдэхүүн</div>
        {products.map((product, index) => {
           return (
            <div key= {product.id}>
               <div>
                  <div style={{display: "flex", gap: "10px"}}>
                    <div> {product.name} - {product.price}₮ (үлдэгдэл: {product.quantity}) </div>
                    <button onClick={() => addToCard(product)}>сагсанд хийх</button>
                  </div>
                  <div>------------------------------------------------------------</div>
               </div>
            </div>
           )
        })}
        <div> Таны сагс:</div>
       {cart.map((cartItem, index) => {
        return (
        <div key={cartItem.id}>
            
            <div style={{display: "flex",gap: "5px", padding: "5px"}}> 
              <div>{cartItem.name} x {cartItem.quantity} = {cartItem.price}₮</div>
             <button onClick={() => add(cartItem)}>+</button>
             <button onClick={() => minus(cartItem)}>-</button>
             <button>устгах</button>
            </div>
        </div>
       )
    })}
   </div>
  )
}
  export default Page ;
