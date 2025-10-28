import { Select, MenuItem } from "@mui/material";

export const enum Order {
  LAST_UPDATED,
  MANY_PRICE,
  STORE,
}

export type SelectOrderingItemProps = {
  value: Order;
  onUpdated: (v: Order) => void;
};

export function SelectOrderingItem({
  value,
  onUpdated,
}: Readonly<SelectOrderingItemProps>) {
  return (
    <Select
      variant="standard"
      sx={{ minWidth: 200 }}
      value={value}
      onChange={(e) => onUpdated(e.target.value)}
    >
      <MenuItem value={Order.LAST_UPDATED}>登録日時が新しい順</MenuItem>
      <MenuItem value={Order.MANY_PRICE}>利用金額が多い順</MenuItem>
      <MenuItem value={Order.STORE}>購入店舗順</MenuItem>
    </Select>
  );
}
