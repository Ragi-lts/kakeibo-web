import { CurrencyYen, CreditCard, QrCode } from "@mui/icons-material";

export const enum PaymentMethod {
  CASH,
  CREDIT_CARD,
  QR_CODE,
}

type Props = {
  status: PaymentMethod;
};
export default function StatusPaymentMethod({ status }: Readonly<Props>) {
  const icon = (status: PaymentMethod) => {
    switch (status) {
      case PaymentMethod.CASH:
        return <CurrencyYen color="primary" />;
      case PaymentMethod.CREDIT_CARD:
        return <CreditCard color="primary" />;
      case PaymentMethod.QR_CODE:
        return <QrCode color="primary" />;
    }
  };
  return icon(status);
}
