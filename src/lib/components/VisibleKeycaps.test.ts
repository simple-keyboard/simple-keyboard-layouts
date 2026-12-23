import {withVisibleKeycaps} from "../services/VisibleKeycaps";
import Layouts from "./Layouts";
import Arabic from "../layouts/arabic";
import Punjabi from "../layouts/punjabi";
import Telugu from "../layouts/telugu";

it("makes combining marks visible without changing their key output",()=>{
  for(const mark of ["َ","ً","ُ","ٌ","ِ","ٍ","ْ","ّ"]){
    expect(Arabic.display![mark]).toBe("◌"+mark);
    expect(Arabic.layout.shift.join(" ").split(" ")).toContain(mark);
  }
  expect(Arabic.display!["لإ"]).toBeUndefined();
});
it("preserves explicit empty positions as uniquely named no-output commands",()=>{
  const source={layout:{default:["a {//} b"],shift:["A x B"]}};
  const original=JSON.stringify(source),result=withVisibleKeycaps(source);
  expect(result.layout.default[0]).toBe("a {unassigned-r0c1} b");
  expect(result.display!["{unassigned-r0c1}"]).toBe("—");
  expect(result.buttonAttributes!.some(a=>a.attribute==="disabled")).toBe(true);
  expect(JSON.stringify(source)).toBe(original);
});
it("keeps Punjabi and Telugu positions stable across both layers",()=>{
  for(const item of [Punjabi,Telugu]){
    expect(item.layout.default.map(r=>r.split(" ").length)).toEqual(item.layout.shift.map(r=>r.split(" ").length));
    expect(item.layout.default.concat(item.layout.shift).join(" ")).not.toContain("{//}");
    expect(item.buttonAttributes!.some(a=>a.attribute==="disabled")).toBe(true);
  }
});
it("applies readable legends and explicit-slot handling across the registry",()=>{
  const layouts:any=new Layouts().get();
  Object.values(layouts).forEach((item:any)=>{
    expect(Object.values(item.layout).join(" ")).not.toContain("{//}");
  });
  expect(layouts.farsi.display["َ"]).toBe("◌َ");
});