import japaneseJis from "../layouts/japaneseJis";

it("places Kana on their JIS number and QWERTY positions",()=>{
  expect(japaneseJis.layout.default[0]).toBe("{zenkaku} ぬ ふ あ う え お や ゆ よ わ ほ へ ー {bksp}");
  expect(japaneseJis.layout.default[1]).toContain("た て い す か ん な に ら せ ゛ ゜");
  expect(japaneseJis.layout.default[2]).toContain("ち と し は き く ま の り れ け む");
  expect(japaneseJis.layout.default[3]).toContain("つ さ そ ひ こ み も ね る め ろ");
});
it("contains all basic Kana with symmetric Shift positions and no supplemental row",()=>{
  const keys=japaneseJis.layout.default.join(" ").split(" ");
  Array.from("あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん").forEach(kana=>{
    expect(keys.includes(kana)||japaneseJis.layout.shift.join(" ").split(" ").includes(kana)).toBe(true);
  });
  expect(japaneseJis.layout.default).toHaveLength(5);
  japaneseJis.layout.default.forEach((row,index)=>expect(row.split(" ").length).toBe(japaneseJis.layout.shift[index].split(" ").length));
  expect(japaneseJis.display!.ふ).toContain(">2<");
  expect(japaneseJis.display!.あ).toContain(">3<");
  expect(japaneseJis.layout.shift[0].split(" ")[10]).toBe("を");
  expect(japaneseJis.display!.わ).toContain("⇧ を");
  expect(japaneseJis.layoutCandidates!.わ.split(" ")).toContain("を");
});