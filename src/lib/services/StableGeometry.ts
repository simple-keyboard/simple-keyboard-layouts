export type LayoutLayers = {[name:string]:string[]};
const tokens=(row:string|undefined):string[]=>(row||"").split(/\s+/).filter(Boolean);
const unassigned=(key:string)=>/^\{(?:as-)?unassigned-/.test(key)||key==="{//}";
const command=(key:string)=>/^\{[^}]+\}$/.test(key)&&!unassigned(key);
const placeholder="{//}";

/** Conventional relative modifier proportions; label measurements may grow them. */
export const modifierWidth=(key:string,desktop=false):number=>{
  const widths:{[key:string]:number}={
    "{tab}":56,
    "{lock}":68,"{capslock}":68,
    "{enter}":76,"{numpadenter}":52,
    "{shift}":84,"{shiftleft}":84,"{shiftright}":84,
    "{bksp}":88,"{backspace}":88,
    "{controlleft}":44,"{controlright}":44,
    "{altleft}":40,"{altright}":40,
    "{metaleft}":44,"{metaright}":44,
  };
  return Math.round((widths[key]||44)*(desktop ? 0.8 : 1));
};

/** Normalize separators only. Never invent invisible keys to make unequal
 * linguistic layers have the same number of characters. */
export const stabilizeShiftLayers=(layout:LayoutLayers):LayoutLayers=>{
  const result:LayoutLayers={};
  Object.keys(layout).forEach(name=>{result[name]=layout[name].map(row=>tokens(row).join(" "));});
  return result;
};

/** Responsive weights belong to physical slots shared by both layers. */
export const applyResponsiveLanguageGeometry=(keyboard:any,context:CanvasRenderingContext2D|null):void=>{
  const root:HTMLElement=keyboard.keyboardDOM;
  root.classList.add("hg-responsive-language");root.classList.remove("hg-geometry-compact");
  root.style.minWidth="0";root.style.width="100%";
  const style=getComputedStyle(root);
  const available=Math.max(1,root.parentElement!.clientWidth-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight)-2);
  const gap=available<440?2:6;
  const current=keyboard.options.layoutName||"default";
  const layers=["default","shift"].includes(current)?[keyboard.options.layout.default,keyboard.options.layout.shift].filter(Boolean):[keyboard.options.layout[current]];
  const rows=Array.from(root.querySelectorAll<HTMLElement>(".hg-row"));
  const label=(key:string)=>{
    const element=document.createElement("span");
    element.innerHTML=keyboard.utilities.getButtonDisplayName(key,keyboard.options.display,keyboard.options.mergeDisplay);
    // Measure only the primary JIS kana. The Latin legend and Shift hint are
    // annotations, not intrinsic key content — counting them inflated the わ key.
    const primary=element.querySelector(".hg-jis-kana");
    element.querySelectorAll(".hg-jis-latin,.hg-jis-shift-hint").forEach((node:Element)=>node.remove());
    return {text:unassigned(key)?"—":(primary?.textContent??element.textContent)||key,icon:!!element.querySelector("svg")};
  };
  let fontSize=available<440?14:17;
  const weights=(index:number,actual:string[])=>{
    const alternatives=layers.map(layer=>tokens(layer?.[index]));
    const same=alternatives.every(keys=>keys.length===actual.length);
    if(context)context.font=`400 ${fontSize}px ${style.fontFamily}`;
    return actual.map((key,column)=>{
      const keys=same?alternatives.map(keys=>keys[column]):[key];
      return Math.max(...keys.map(key=>{
        if(key==="{space}")return available<440?90:200;
        const legend=label(key);
        const text=legend.icon?fontSize+4:(context?.measureText(legend.text).width||legend.text.length*fontSize*.6);
        const padding=available<440?6:14;
        return Math.max(fontSize+padding,text+padding,command(key)?modifierWidth(key)*(available<440?.45:.8):0);
      }));
    });
  };
  const required=()=>Math.max(0,...layers.flatMap(layer=>(layer||[]).map((row:string,index:number)=>{
    const keys=tokens(row);
    return weights(index,keys).reduce((sum,value)=>sum+value,0)+Math.max(0,keys.length-1)*gap;
  })));
  while(fontSize>10&&required()>available)fontSize-=.5;
  root.style.setProperty("--hg-responsive-font",`${fontSize}px`);
  rows.forEach((row,index)=>{
    const buttons=Array.from(row.querySelectorAll<HTMLElement>(":scope > .hg-button"));
    const tracks=weights(index,tokens(keyboard.options.layout[current]?.[index]));
    row.style.display="grid";row.style.columnGap=`${gap}px`;
    row.style.gridTemplateColumns=tracks.map(weight=>`minmax(0, ${weight}fr)`).join(" ");
    buttons.forEach(button=>{
      const key=button.getAttribute("data-skbtn")||"";
      button.style.width="auto";button.style.minWidth="0";button.style.maxWidth="none";button.style.marginRight="0";
      button.style.paddingLeft="2px";button.style.paddingRight="2px";
      button.style.justifySelf="stretch";
      if(unassigned(key)){
        button.classList.add("hg-unassigned-key");button.setAttribute("disabled","");button.setAttribute("aria-disabled","true");
        button.setAttribute("aria-label","Unassigned key position");const span=button.querySelector("span");if(span)span.textContent="—";
      }
    });
  });
};

/** Observe the available container, not the resized key bank itself. */
export const observeStableGeometry=(keyboard:any):(()=>void)=>{
  let frame=0;
  const refresh=()=>{
    cancelAnimationFrame(frame);
    frame=requestAnimationFrame(()=>{if(keyboard.keyboardDOM?.isConnected)applyStableGeometry(keyboard);});
  };
  const observer=typeof ResizeObserver!=="undefined"?new ResizeObserver(refresh):null;
  if(keyboard.keyboardDOM?.parentElement)observer?.observe(keyboard.keyboardDOM.parentElement);
  window.addEventListener("resize",refresh);
  document.fonts?.addEventListener("loadingdone",refresh);
  return()=>{cancelAnimationFrame(frame);observer?.disconnect();window.removeEventListener("resize",refresh);document.fonts?.removeEventListener("loadingdone",refresh);};
};

/** Geometry belongs to a position across layers, never to its current glyph.
 * Apply after rendering through the existing onRender hook. No core behavior
 * or source layout is modified. Inline grid sizing overrides legacy flex rules.
 */
export const applyStableGeometry=(keyboard:any):void=>{
  const layout:LayoutLayers=keyboard.options.layout;
  const current=keyboard.options.layoutName||"default";
  const paired=current==="default"||current==="shift";
  const layers=paired?[layout.default,layout.shift].filter(Boolean):[layout[current]];
  const rows=keyboard.keyboardDOM.querySelectorAll(".hg-row");
  const canvas=document.createElement("canvas");
  const context=canvas.getContext("2d");
  const visibleLabel=(key:string)=>{
    if(unassigned(key))return "—";
    const element=document.createElement("span");
    element.innerHTML=keyboard.utilities.getButtonDisplayName(key,keyboard.options.display,keyboard.options.mergeDisplay);
    return element.textContent||key;
  };
  const desktop=!!keyboard.keyboardDOM.closest(".example-full");
  const numeric=!!keyboard.keyboardDOM.closest(".example-numeric");
  const arrows=keyboard.keyboardDOM.classList.contains("example-bank-arrows");
  keyboard.keyboardDOM.classList.add("hg-stable-geometry");
  keyboard.keyboardDOM.querySelectorAll(".hg-button").forEach((button:HTMLElement)=>{
    button.classList.toggle("hg-jis-key",!!button.querySelector(".hg-jis-legend"));
  });
  if(!desktop&&keyboard.keyboardDOM.closest(".keyboard-shell")){
    applyResponsiveLanguageGeometry(keyboard,context);return;
  }
  // Compact sizing follows the keyboard container, not the page viewport.
  // Dense scripts must scroll at their measured minimum, never crop glyphs.
  const available=keyboard.keyboardDOM.parentElement.clientWidth;
  const compact=!desktop&&available<=440;
  keyboard.keyboardDOM.classList.toggle("hg-geometry-compact",compact);
  keyboard.keyboardDOM.style.minWidth="0";
  let minimumWidth=0;
  const gap=compact?4:6;
  rows.forEach((row:HTMLElement,rowIndex:number)=>{
    const children=Array.from(row.querySelectorAll<HTMLElement>(":scope > .hg-button"));
    children.forEach(button=>{
      const inactive=unassigned(button.getAttribute("data-skbtn")||"")&&!arrows;
      button.classList.toggle("hg-unassigned-key",inactive);
      if(inactive){button.setAttribute("disabled","");button.setAttribute("aria-disabled","true");button.setAttribute("aria-label","Unassigned key position");const label=button.querySelector("span");if(label)label.textContent="—";}
      button.style.display="";
    });
    const buttons=children;
    row.style.display=buttons.length?"grid":"none";
    if(!buttons.length)return;
    const alternatives=layers.map(layer=>tokens(layer?.[rowIndex]));
    const equalCounts=alternatives.every(keys=>keys.length===buttons.length);
    const bottom=alternatives.every(keys=>keys.includes("{space}"));
    const allCommands=numeric||(alternatives.every(keys=>keys.length>0&&keys.every(command))&&!bottom);
    const font=getComputedStyle(buttons[0]);
    if(context)context.font=`${font.fontWeight} ${font.fontSize} ${font.fontFamily}`;
    let rowMinimum=0;
    let characterCount=0,characterMinimum=0;
    const templates=buttons.map((button,index)=>{
      const currentKey=button.getAttribute("data-skbtn")||"";
      // Unequal rows distribute their real characters across the available
      // width. Modifier sizes follow their identities, not shifted indexes.
      const keys=equalCounts?alternatives.map(keys=>keys[index]||placeholder):[currentKey];
      if(keys.includes("{space}")){rowMinimum+=compact?100:140;return "minmax(0, 7fr)";}
      const real=keys.filter(key=>key!==placeholder);
      if(real.some(command)){
        const widths=real.filter(command).map(key=>{
          const html=keyboard.utilities.getButtonDisplayName(key,keyboard.options.display,keyboard.options.mergeDisplay);
          const label=document.createElement("span");label.innerHTML=html;
          const padding=parseFloat(getComputedStyle(button).paddingLeft)+parseFloat(getComputedStyle(button).paddingRight)+2;
          if(label.querySelector("svg")){
            // Use the rendered icon size plus real breathing room. A fixed
            // 32px track made 22px icons look squeezed into narrow slivers.
            const svg=button.querySelector("svg");
            const size=svg?parseFloat(getComputedStyle(svg).width):22;
            return Math.max(modifierWidth(key,desktop)*(compact?.7:1),size+(compact?16:24));
          }
          const text=label.textContent||"";
          return Math.max(modifierWidth(key,desktop)*(compact?.7:1),(context?.measureText(text).width||text.length*8)+padding+2);
        });
        const width=Math.ceil(Math.max(30,...widths));
        rowMinimum+=width;
        return allCommands?"minmax(0, 1fr)":`${width}px`;
      }
      if(bottom){
        const longest=Math.max(...real.map(key=>Array.from(key).length));
        const width=longest>1?64:44;rowMinimum+=width;
        return `${width}px`;
      }
      const width=Math.max(20,...real.map(key=>(context?.measureText(visibleLabel(key)).width||Array.from(key).length*8)+14));
      characterCount++;characterMinimum=Math.max(characterMinimum,width);
      return "minmax(0, 1fr)";
    });
    row.style.display="grid";
    row.style.gridTemplateColumns=templates.join(" ");
    // Measure the stylesheet's gap before clearing it; reruns must not collapse
    // spacing after a font/theme update on an already-sized row.
    row.style.columnGap=`${gap}px`;
    rowMinimum+=characterCount*characterMinimum;
    if(equalCounts)minimumWidth=Math.max(minimumWidth,rowMinimum+(buttons.length-1)*gap);
    buttons.forEach(button=>{
      button.style.width="auto";button.style.minWidth="0";button.style.maxWidth="none";
      button.style.justifySelf="stretch";
      button.style.marginRight="0";
      if(arrows&&button.getAttribute("data-skbtn")===placeholder){
        button.style.visibility="hidden";button.style.pointerEvents="none";
        button.setAttribute("aria-hidden","true");button.setAttribute("tabindex","-1");
      }
    });
  });
  if(!desktop){
    // The root minimum must be computed from EVERY paired layer. Measuring
    // only the rendered short row made the entire keyboard resize on Shift.
    for(const layer of layers)for(const source of layer||[]){
      const keys=tokens(source);
      const bottom=keys.includes("{space}");
      let fixed=0,count=0,character=0;
      for(const key of keys){
        if(key==="{space}"){fixed+=compact?100:140;continue;}
        if(command(key)){
          const label=document.createElement("span");
          label.innerHTML=keyboard.utilities.getButtonDisplayName(key,keyboard.options.display,keyboard.options.mergeDisplay);
          const width=label.querySelector("svg")?(compact?34:46):((context?.measureText(label.textContent||"").width||0)+(compact?12:28));
          fixed+=Math.ceil(Math.max(30,modifierWidth(key)*(compact?.7:1),width));
        }else if(bottom)fixed+=Array.from(key).length>1?64:44;
        else{count++;character=Math.max(character,20,(context?.measureText(visibleLabel(key)).width||Array.from(key).length*8)+14);}
      }
      minimumWidth=Math.max(minimumWidth,fixed+count*character+Math.max(0,keys.length-1)*gap);
    }
    const style=getComputedStyle(keyboard.keyboardDOM);
    keyboard.keyboardDOM.style.minWidth=`${Math.ceil(minimumWidth+parseFloat(style.paddingLeft)+parseFloat(style.paddingRight)+2)}px`;
  }
};