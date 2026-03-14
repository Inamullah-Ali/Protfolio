export interface Iexperience {
  heading: string;
  items: IexperienceItem[];
}

export interface IexperienceItem {
  heading: string;
  explain: string;
  items?:IexperienceItem[]
}
// export interface Car {
//     tyres:number;
//     engine:string
// }
// export interface Toyota extends Car {
//     name:string;
//     model:number;
//     variant:string;
// }

// const toyota:Toyota = {
//     name: "",
//     model: 0,
//     variant: "",
//     tyres: 0,
//     engine: ""
// }
// const car:Car = {
//     tyres: 0,
//     engine: ""
// }
