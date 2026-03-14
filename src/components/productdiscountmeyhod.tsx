import { useState,} from "react";
import type { Iitem } from "../types/user";

function ProDiscount() {
 const [item,] = useState<Iitem>({
    id: 1,
    name: "IPhone",
    price: 20000,
    stock: 50,
    inSale: true,
    discount: 20,
  });
  return (
    <div className="bg-red-100 w-full h-full p-10">
      <div className="relative bg-white rounded-2xl h-auto w-fit p-20 flex flex-col justify-center items-center">
        <div className="absolute top-2 left-2 bg-yellow-500 text-black text-md font-bold px-1 rounded-lg">
          {item.id}
        </div>
        <p>{item.name}</p>
        {
        item.stock ===0 ?(
            <p>Sold Out</p>
        ):
        item.stock <=10 ? (
            <p>last {item.stock} items</p>
        ):
        item.stock <=5 ? (
            <p>last {item.stock} items</p>
        ):
        <p>Stoke: {item.stock} items</p>
    }
        {item.inSale && item.discount ? (
          <div className="flex flex-col gap-2">
            <p>
              Old Price:
              <span className="line-through">{item.price}</span>
            </p>
            <p>
              New Price:
              <span>{item.price - (item.price * item.discount) / 100}</span>
            </p>
          </div>
        ) : (
          <p>Price: {item.price}</p>
        )}
        {item.inSale && item.discount && (
          <div className="absolute top-2 right-2 bg-yellow-500 text-black text-md font-bold px-1 rounded-lg">
            -{item.discount}%
          </div>
        )}
      </div>
    </div> 
  );
}

export default ProDiscount