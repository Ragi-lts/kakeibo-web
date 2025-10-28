import {
  ListItem,
  Box,
  ListItemText,
  Typography,
  Checkbox,
} from "@mui/material";
import { NumericFormat } from "react-number-format";
import StatusChip, { Status } from "../common/StatusChip";
import StatusPaymentMethod, {
  PaymentMethod,
} from "../common/StatusPaymentMethod";
import { Key } from "react";

export type RecordListItemProps = {
  id: Key;
  status: Status;
  storeName: string;
  title: string;
  price: number;
  paymentMethod: PaymentMethod;
  createdAt: Date;
};

type ItemProps = {
  isChecked: boolean;
  onChecked: (v: boolean) => void;
};

export default function RecordListItem({
  id,
  storeName,
  status,
  title,
  price,
  paymentMethod,
  createdAt,
  isChecked,
  onChecked,
}: Readonly<RecordListItemProps & ItemProps>) {
  return (
    <ListItem
      secondaryAction={
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
          }}
        >
          <StatusPaymentMethod status={paymentMethod} />
          <ListItemText
            sx={{ ml: 1 }}
            primary={
              <NumericFormat
                value={price}
                prefix="¥"
                displayType="text"
                thousandSeparator
              />
            }
          />
        </Box>
      }
    >
      <ListItemText
        primary={
          <Box display={"flex"} alignItems={"center"} justifyContent={"start"}>
            {/* <Checkbox checked={isChecked} onChange={(e, v) => onChecked(v)} /> */}
            <StatusChip status={status} />
            <Typography sx={{ mx: 1 }}>{title + "｜" + storeName}</Typography>
          </Box>
        }
      />
    </ListItem>
  );
}
