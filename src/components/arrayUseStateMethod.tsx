import {useState } from 'react'
import type { IProduct } from '../types/user';

function ArrayChangeMethdo() {
  const [product, setProduct] = useState<IProduct>({
    id: 1,
    name: "Apple",
    price: 100,
    qty: 1,
    stock: 10,
    isOnSale: false,
  });
  function onInputChange(e: number) {
    setProduct((prod) => ({ ...prod, discount: e }));
  }
  function addSale() {
    setProduct((prod) => ({ ...prod, isOnSale: true }));
  }
  return (
    <div className="bg-red-100 w-full h-full p-10">
        <div className="flex gap-1">
            <input onChange={(e)=>onInputChange(+e.target.value)} type="number" className="bg-white rounded-2xl focus:outline-0 p-1 m-1" placeholder="Enter Discount" />
            <button onClick={addSale} className="bg-red-500 rounded-full focus:outline-0 px-2 cursor-pointer text-white active:bg-red-700">
                Add Sale
            </button>
        </div>
      <div className="relative bg-white rounded-2xl h-auto w-fit p-20 flex flex-col justify-center items-center">
        <p>{product.name}</p>
        {product.isOnSale && product.discount ?  (
          <div className="flex flex-col gap-2">
            <p>
              Old Price: 
              <span className="line-through">
                {product.price}
                </span>
            </p>
            <p>
              New Price:
              <span>
                {product.price - (product.price * product.discount) / 100}
              </span>
            </p>
          </div>
        ) : (
          <p>Price: {product.price}</p>
        )}
        <p>Quantity: {product.qty}</p>
        {product.isOnSale && product.discount && (
          <div className="absolute top-2 right-2 bg-yellow-100 text-yellow-500 text-md font-bold px-1 rounded-2xl">
            -{product.discount}%
          </div>
        )}
      </div>
    </div>
  )
}

export default ArrayChangeMethdo