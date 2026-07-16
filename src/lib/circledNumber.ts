/** 馬番を①〜⑳の丸数字に変換する（範囲外は数字のまま） */
export const circledNumber = (n: number) => {
  if (n >= 1 && n <= 20) return String.fromCharCode(0x245f + n);
  return String(n);
};
