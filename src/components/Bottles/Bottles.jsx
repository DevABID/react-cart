import React, { useEffect, useState } from 'react';
import Bottle from './../Bottle/Bottle';
import './bottles.css'
import { addToLS, getStoredCart, removeFromLS } from '../../utilities/localstorage';
import Cart from './../Cart/Cart';
const Bottles = () => {
    const[bottles,setBottles] = useState([])
    const[cart,setCart] = useState([])

    useEffect(()=>{
          fetch('bottles.json')
        .then(res=>res.json())
        .then(data => setBottles(data))
    }
      
    ,[])

    
    // load cart from local storage
    useEffect(()=>{

        if(bottles.length>0){
            const storedCart = getStoredCart();
            const savedCart=[]
            for(const id of storedCart){
                const bottle = bottles.find(bottle =>bottle.id === id);
                if(bottle){
                    savedCart.push(bottle)
                }
            }
            console.log('saved',savedCart)
            setCart(savedCart)
        }
    },[bottles])



    const handleAddToCart = bottle => {
       const newCart = [...cart,bottle];
       setCart(newCart);
       addToLS(bottle.id);
    }


    const handleRemoveFromCart = id =>{
        // Remove from LS
        removeFromLS(id)

        // Remove from Cart
        const remainingCart = cart.filter(bottle => bottle.id !==id);
        setCart(remainingCart);

    }

    return (
        <div>
            <h2>Total Bottles: {bottles.length}</h2>
            <Cart cart={cart} handleRemoveFromCart={handleRemoveFromCart}></Cart>
            <div className="bottle-container">
                {
                bottles.map(bottle=>
                    <Bottle 
                    key={bottle.id}
                    bottle={bottle}
                    handleAddToCart={handleAddToCart}
                    ></Bottle>
                )
            }
            </div>
        </div>
    );
};

export default Bottles;