import React from 'react';
import './bottle.css'
const Bottle = ({bottle,handleAddToCart}) => {
    const {name,img,price} =bottle;
    console.log(bottle)
    return (
        <div className='bottle'>
            <h3> {name}</h3>
            <img src={img} alt="" />
            <p>price: ${price}</p>
            <button onClick={()=>handleAddToCart(bottle)} className='btn' >Add to Cart</button>
        </div>
    );
};

export default Bottle;