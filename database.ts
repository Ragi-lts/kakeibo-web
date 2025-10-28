import { LowSync, MemorySync } from "lowdb";
import { Status } from "./components/common/StatusChip";
import { PaymentMethod } from "./components/common/StatusPaymentMethod";

type Record = {
  id: number;
  status: Status;
  storeName: string;
  title: string;
  price: number;
  paymentMethod: PaymentMethod;
  createdAt: Date;
};

type Data = {
  records: Record[];
  updatedAt: Date;
};

const seeder: Data = {
  records: [
    {
      id: 1,
      storeName: "1223",
      title: "紀伊國屋1",
      price: 1235,
      paymentMethod: PaymentMethod.CASH,
      status: Status.YOTEI,
      createdAt: new Date(),
    },
    {
      id: 2,
      storeName: "12233",
      title: "紀伊國屋2",
      price: 2345,
      paymentMethod: PaymentMethod.CREDIT_CARD,
      status: Status.JISSEKI,
      createdAt: new Date(),
    },
    {
      id: 3,
      storeName: "12231",
      title: "紀伊國屋3",
      price: 1345,
      paymentMethod: PaymentMethod.QR_CODE,
      status: Status.JISSEKI,
      createdAt: new Date(),
    },
  ],
  updatedAt: new Date(),
};
const adapter = new MemorySync<Data>();
const db = new LowSync<Data>(adapter, seeder);
db.read();
export default db;
