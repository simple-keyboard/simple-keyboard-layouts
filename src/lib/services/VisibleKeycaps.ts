import {LayoutItem} from "../interfaces";

// Explicit ranges keep the standard bundle usable without Unicode-property
// regexp support. A dotted circle is a DISPLAY guide, never inserted text.
const markOnly=/^[\u0300-\u036f\u0591-\u05bd\u05bf\u05c1-\u05c2\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06dc\u06df-\u06e4\u06e7-\u06e8\u06ea-\u06ed\u0900-\u0903\u093a-\u094f\u0951-\u0957\u0962-\u0963\u0981-\u0983\u09bc\u09be-\u09c4\u09c7-\u09c8\u09cb-\u09cd\u09d7\u09e2-\u09e3\u0a01-\u0a03\u0a3c\u0a3e-\u0a42\u0a47-\u0a48\u0a4b-\u0a4d\u0a70-\u0a71\u0b01-\u0b03\u0b3c\u0b3e-\u0b44\u0b47-\u0b48\u0b4b-\u0b4d\u0c00-\u0c04\u0c3e-\u0c44\u0c46-\u0c48\u0c4a-\u0c4d\u0c81-\u0c83\u0cbc\u0cbe-\u0cc4\u0cc6-\u0cc8\u0cca-\u0ccd\u0d00-\u0d03\u0d3b-\u0d44\u0d46-\u0d48\u0d4a-\u0d4d\u0e31\u0e34-\u0e3a\u0e47-\u0e4e]+$/;

/** Retain explicit source slots and make mark-only legends readable.
 * No guessing missing physical mappings from unequal row lengths. */
export const withVisibleKeycaps=(source:LayoutItem):LayoutItem=>{
  const display={...source.display};
  const inactive:string[]=[];
  const layout:LayoutItem["layout"]={};
  Object.keys(source.layout).forEach(layer=>{
    layout[layer]=source.layout[layer].map((row,rowIndex)=>row.split(/\s+/).filter(Boolean).map((key,column)=>{
      if(key==="{//}")key=`{unassigned-r${rowIndex}c${column}}`;
      if(/^\{(?:as-)?unassigned-/.test(key)){
        display[key]="—";if(!inactive.includes(key))inactive.push(key);
      }else if(markOnly.test(key)&&!display[key])display[key]="◌"+key;
      return key;
    }).join(" "));
  });
  return {...source,layout,display,buttonAttributes:[...(source.buttonAttributes||[]),...(inactive.length?[
    {buttons:inactive.join(" "),attribute:"disabled",value:""},
    {buttons:inactive.join(" "),attribute:"aria-disabled",value:"true"},
    {buttons:inactive.join(" "),attribute:"aria-label",value:"Unassigned key position"},
  ]:[])]};
};