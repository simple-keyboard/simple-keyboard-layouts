import japanese from "../layouts/japanese";

it("places Kana on their JIS number and QWERTY positions",()=>{
  expect(japanese.layout.default[0]).toBe("{zenkaku} ぬ ふ あ う え お や ゆ よ わ ほ へ ー {bksp}");
  expect(japanese.layout.default[1]).toContain("た て い す か ん な に ら せ ゛ ゜");
  expect(japanese.layout.default[2]).toContain("ち と し は き く ま の り れ け む");
  expect(japanese.layout.default[3]).toContain("つ さ そ ひ こ み も ね る め ろ");
});
it("contains all basic Kana with symmetric Shift positions and no supplemental row",()=>{
  const keys=japanese.layout.default.join(" ").split(" ");
  Array.from("あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん").forEach(kana=>{
    expect(keys.includes(kana)||japanese.layout.shift.join(" ").split(" ").includes(kana)).toBe(true);
  });
  expect(japanese.layout.default).toHaveLength(5);
  japanese.layout.default.forEach((row,index)=>expect(row.split(" ").length).toBe(japanese.layout.shift[index].split(" ").length));
  expect(japanese.display!.ふ).toContain(">2<");
  expect(japanese.display!.あ).toContain(">3<");
  expect(japanese.layout.shift[0].split(" ")[10]).toBe("を");
  expect(japanese.display!.わ).toContain("⇧ を");
  expect(japanese.layoutCandidates!.わ.split(" ")).toContain("を");
});