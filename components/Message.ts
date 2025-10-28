type Action = "入力" | "選択";

export default class Message {
  static E001 = (arg: string, action: Action = "入力") =>
    `${arg}は必ず${action}してください。`;
  static E002 = (arg: string, min: number) =>
    `${arg}は${min}文字以上で入力してください。`;
  static E003 = (arg: string, max: number) =>
    `${arg}は${max}文字以下で入力してください。`;
  static E004 = (arg: string, min: number, max: number) =>
    `${arg}は${min}文字以上${max}文字以下で入力してください。`;
}
