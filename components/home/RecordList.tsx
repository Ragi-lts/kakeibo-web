"use client";
import { Alert, Box, Checkbox, Chip, Divider, Typography } from "@mui/material";
import type { RecordListItemProps as ItemProps } from "./RecordListItem";
import RecordListItem from "./RecordListItem";
import { Key, useMemo, useState } from "react";
import { NumericFormat } from "react-number-format";

export type RecordListProps = {
  items: ItemProps[];
  noDataText: string;
  onDelete: (...v: Key[]) => void;
};

export default function RecordList({
  items,
  noDataText,
  onDelete,
}: Readonly<RecordListProps>) {
  const isNoData = items.length == 0;
  const [isCheckedArray, setIsCheckedArray] = useState(
    new Array<boolean>(items.length).fill(false)
  );
  const [isAllSelected, setIsAllSelected] = useState(false);
  const [isShowAlert, setIsShowAlert] = useState(false);

  const onChecked = (index: number) => {
    const tmp = isCheckedArray.concat();
    tmp[index] = !tmp[index];
    setIsCheckedArray(tmp);
    const isAllSelected = tmp.every((c) => c === true);
    setIsAllSelected(isAllSelected);
  };

  const onAllChecked = (v: boolean) => {
    setIsAllSelected(v);
    setIsCheckedArray(isCheckedArray.fill(v));
  };

  const total = useMemo(() => items.reduce((a, i) => a + i.price, 0), [items]);

  const onSelectedDelete = () => {
    const deleteItems = items
      .map((v, i) => (isCheckedArray.at(i) ? v.id : null))
      .filter((v) => v != null);
    if (deleteItems.length > 0) {
      onDelete(...deleteItems);
    } else {
      showAlert();
    }
  };

  const showAlert = () => setIsShowAlert(true);

  return (
    <>
      {isShowAlert ? (
        <Alert
          sx={{ my: 1 }}
          variant="filled"
          severity="error"
          onClose={() => setIsShowAlert(false)}
        >
          削除する項目が見つかりませんでした。もう一度指定してください。
        </Alert>
      ) : (
        <></>
      )}
      {isNoData ? (
        <Typography
          sx={{ py: 2, textAlign: "center" }}
          variant="body1"
          color="textDisabled"
        >
          {noDataText}
        </Typography>
      ) : (
        items.map((item: ItemProps, index: number) => (
          <RecordListItem
            key={item.id}
            id={item.id}
            storeName={item.storeName}
            status={item.status}
            title={item.title}
            price={item.price}
            paymentMethod={item.paymentMethod}
            createdAt={item.createdAt}
            isChecked={isCheckedArray[index]}
            onChecked={() => onChecked(index)}
          />
        ))
      )}
      <Divider />
      <Box
        sx={{
          mx: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "end",
        }}
      >
        <Typography variant="h6" color="secondary" sx={{ fontWeight: "bold" }}>
          合計：
          <NumericFormat
            prefix="¥"
            value={total}
            displayType="text"
            thousandSeparator
          />
        </Typography>
      </Box>
    </>
  );
}
