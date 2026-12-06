import Layouts from "./Layouts";
import czech from "../layouts/czech";

it("requires matching physical row/slot counts for EVERY registered layout",()=>{
  const layouts:any=new Layouts().get();
  for(const [name,item] of Object.entries(layouts) as [string,any][]){
    const primary=item.layout.default.map((row:string)=>row.split(/\s+/).filter(Boolean));
    const shift=item.layout.shift.map((row:string)=>row.split(/\s+/).filter(Boolean));
    expect({name,counts:shift.map((row:string[])=>row.length)}).toEqual({name,counts:primary.map((row:string[])=>row.length)});
    primary.forEach((row:string[],i:number)=>row.forEach((key:string,j:number)=>{
      if(["{tab}","{lock}","{enter}","{bksp}","{shift}","{space}"].includes(key))expect({name,row:i,column:j,key:shift[i][j]}).toEqual({name,row:i,column:j,key});
    }));
  }
});
it("restores Czech equals at the OEM_PLUS slot before the accent key",()=>{
  expect(czech.layout.default[0].split(" ").slice(-3)).toEqual(["=","´","{bksp}"]);
  expect(czech.layout.shift[0].split(" ").slice(-3)).toEqual(["%","ˇ","{bksp}"]);
});