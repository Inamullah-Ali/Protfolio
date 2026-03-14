import { useState,useEffect } from "react";
import type { IProduct, } from "../types/product";
function ProductSelect() {
  const [products, setProducts] = useState<IProduct[]>([
    {
      id: 1,
      name: "Iphone 17 Pro Max",
      price: 20000,
      stock: 50,
      inSale: false,
      isSelected:false,
      discount: 20,
    },
    {
      id: 2,
      name: "Samsung S25 Ultra",
      price: 20000,
      stock: 50,
      inSale: false,
      isSelected:false,
      discount: 20,
    },
    {
      id: 3,
      name: "Samsung S22 Ultra",
      price: 20000,
      stock: 50,
      inSale: false,
      isSelected:false,
      discount: 20,
    },
    {
      id: 4,
      name: "Samsung S23 Ultra",
      price: 20000,
      stock: 50,
      inSale: false,
      isSelected:false,
      discount: 20,
    },
  ]);
  const [selectedProducts,setSelectedProducts]= useState<IProduct[]>([]);
  useEffect(()=> {
      calculateSelected()
  },[products])

  function addSaleOnProduct(product: IProduct, index: number) {
    setProducts((prod)=> ([...prod, {...product, inSale:true}]))
    setProducts((prod) => {
      return prod.map((pro) => {
        if (pro.id === product.id) {
          // Return a new object with updated property
          return { ...pro, isSelected: !pro.isSelected };
        }
        return pro; // return other products as is
      });
    });
  }
   function calculateSelected():void {
     const p = products.filter((product)=> product.isSelected)
     setSelectedProducts(p)
   }
  return (
    <div className="bg-red-100 w-full h-full p-10 grid grid-cols-4">
      {
        selectedProducts.length > 0 && (
          <p>
            Total Selected Products : {selectedProducts.length}
          </p>
        )
      }
      {products.map((product, index) => (
        <CardComponent
          key={index}
          item={product}
          onClick={() => addSaleOnProduct(product, index)}
        />
      ))}
    </div>
  );
}

function CardComponent({
  item,
  onClick,
}: {
  item: IProduct;
  onClick: (item: IProduct) => void;
}) {
  return (
    <div className={`relative bg-white rounded-2xl h-auto w-fit p-20 flex flex-col justify-center items-center ${item.isSelected && 'border border-red-500'}`}
      onClick={() => onClick(item)
      }>
      <div className="absolute top-2 left-2 bg-yellow-500 dark:bg-yellow-900 text-black text-md font-bold px-1 rounded-lg">
        {item.id}
      </div>
      <p>{item.name}</p>
      {item.stock === 0 ? (
        <p>Sold Out</p>
      ) : item.stock <= 10 ? (
        <p>last {item.stock} items</p>
      ) : item.stock <= 5 ? (
        <p>last {item.stock} items</p>
      ) : (
        <p>Stoke: {item.stock} items</p>
      )}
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
  );
}
 export default ProductSelect