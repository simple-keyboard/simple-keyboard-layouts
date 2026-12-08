import assamese from "../layouts/assamese";
const row=(layer:string,index:number)=>assamese.layout[layer][index].split(" ");
it("keeps primary/Shift physical positions aligned",()=>{
  expect(assamese.layout.default.map(r=>r.split(" ").length)).toEqual([14,13,13,11,3]);
  expect(assamese.layout.shift.map(r=>r.split(" ").length)).toEqual([14,13,13,11,3]);
  for(const i of [0,1,2,3,4]){
    const primary=row("default",i),shift=row("shift",i);
    primary.forEach((key,j)=>{if(["{tab}","{lock}","{enter}","{bksp}","{shift}","{space}"].includes(key))expect(shift[j]).toBe(key);});
  }
});
it("matches documented Windows InScript conjuncts and corrected positions",()=>{
  expect(row("shift",0).slice(3,9)).toEqual(["্ৰ","ৰ্","জ্ঞ","ত্ৰ","ক্ষ","শ্ৰ"]);
  expect(row("shift",1)[4]).toBe("ঈ");
  expect(row("default",2)[7]).toBe("ৰ");expect(row("shift",2)[7]).toBe("{as-unassigned-J}");
  expect(row("shift",3).slice(3,9)).toEqual(["{as-unassigned-V}","{as-unassigned-B}","{as-unassigned-N}","শ","ষ","।"]);
});