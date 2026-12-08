import {LayoutItem} from "../interfaces";
import {createKanaCandidates} from "../services/JapaneseCandidates";

/** JIS Kana positions. The inserted value is Kana; Latin legends identify the
 * physical position, not a second output. No OS IME commands are simulated. */
const layout={
  default:[
    "{zenkaku} ぬ ふ あ う え お や ゆ よ わ ほ へ ー {bksp}",
    "{tab} た て い す か ん な に ら せ ゛ ゜",
    "{lock} ち と し は き く ま の り れ け む {enter}",
    "{shift} つ さ そ ひ こ み も ね る め ろ {shift}",
    "{nonconvert} {space} {convert} {kana}",
  ],
  shift:[
    "{zenkaku} ぬ ふ ぁ ぅ ぇ ぉ ゃ ゅ ょ を ほ へ ー {bksp}",
    "{tab} た て ぃ す か ん な に ら せ ゛ 「",
    "{lock} ち と し は き く ま の り れ け 」 {enter}",
    "{shift} っ さ そ ひ こ み も 、 。 ・ ろ {shift}",
    "{nonconvert} {space} {convert} {kana}",
  ],
};
const latin=[
  ["","1","2","3","4","5","6","7","8","9","0","-","^","¥"],
  ["","Q","W","E","R","T","Y","U","I","O","P","@","["],
  ["","A","S","D","F","G","H","J","K","L",";",":","]"],
  ["","Z","X","C","V","B","N","M",",",".","/","\\"],
];
const display:{[key:string]:string}={
  "{zenkaku}":"半角<br/>全角","{nonconvert}":"無変換","{convert}":"変換","{kana}":"かな/ローマ字",
};
const escape=(text:string)=>text.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
Object.keys(layout).forEach(layer=>{
  layout[layer as keyof typeof layout].slice(0,4).forEach((row,index)=>{
    row.split(" ").forEach((key,column)=>{
      if(key.startsWith("{"))return;
      const legend=latin[index][column]||"";
      const shiftHint=key==="わ"?'<span class="hg-jis-shift-hint">⇧ を</span>':"";
      display[key]=`<span class="hg-jis-legend"><span class="hg-jis-latin">${escape(legend)}</span>${shiftHint}<span class="hg-jis-kana">${escape(key)}</span></span>`;
    });
  });
});
const japaneseJis:LayoutItem={layout,display,layoutCandidates:createKanaCandidates()};
export default japaneseJis;