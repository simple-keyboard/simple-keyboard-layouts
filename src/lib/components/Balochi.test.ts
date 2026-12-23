import balochi from "../layouts/balochi";
import Keyboard from "simple-keyboard";
it("keeps Balochi controls and physical slots stationary across layers",()=>{
  const primary=balochi.layout.default.map(row=>row.split(" "));
  const shift=balochi.layout.shift.map(row=>row.split(" "));
  expect(primary.map(row=>row.length)).toEqual([14,14,13,12,4]);
  expect(shift.map(row=>row.length)).toEqual(primary.map(row=>row.length));
  primary.forEach((row,i)=>row.forEach((key,j)=>{
    if(["{tab}","{lock}","{enter}","{bksp}","{shift}","{space}"].includes(key))expect(shift[i][j]).toBe(key);
  }));
  expect(shift[0].slice(-3)).toEqual(["_","+","{bksp}"]);
  expect(shift[1][13]).toBe("{unassigned-balochi-backslash}");
  expect(primary[4][2]).toBe("ّ");expect(shift[4][2]).toBe("ّ");
  expect(balochi.display!["ّ"]).toBe("◌ّ");
});
it("inserts only the original Shadda, not its display guide",()=>{
  const element=document.createElement("div");element.className="balochi-test";document.body.appendChild(element);
  const keyboard=new Keyboard(element,{...balochi,useButtonTag:true});
  try{keyboard.handleButtonClicked("ّ");expect(keyboard.getInput()).toBe("ّ");}
  finally{keyboard.destroy();element.remove();}
});