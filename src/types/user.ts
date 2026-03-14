export interface IUser {
    id:number;
    name:string;
    isFav:boolean;
}
export interface IProduct {
    [x: string]: unknown;
    id:number;
    name:string;
    price:number;
    qty:number;
    stock:number;
    isOnSale:boolean;
    discount?:number;
}

export interface Iitem {
    id:number;
    name:string;
    price:number;
    stock:number;
    inSale:boolean;
    discount?:number;
}