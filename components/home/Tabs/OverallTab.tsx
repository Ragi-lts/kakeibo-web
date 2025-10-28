import CustomDatePicker from "@/components/common/DatePicker";
import StatusToggle from "@/components/common/StatusToggle";
import { Box, Grid, Typography, Divider, FormControl } from "@mui/material";
import RecordList from "../RecordList";
import { Order, SelectOrderingItem } from "../SelectOrderingItem";
import { Status } from "@/components/common/StatusChip";
import db from "@/database";
import { PickerValue } from "@mui/x-date-pickers/internals";
import dayjs from "dayjs";
import { useState, useMemo, Key } from "react";
import { RecordListItemProps } from "../RecordListItem";

export default function OverAllTab() {
  const { records, updatedAt } = db.data;
  const [currentDate, setCurrentDate] = useState<PickerValue>(dayjs());
  const [viewType, setViewType] = useState<Status>(Status.ALL);
  const [listOrder, setListOrder] = useState<Order>(Order.LAST_UPDATED);

  const sortItems = (v1: RecordListItemProps, v2: RecordListItemProps) => {
    switch (listOrder) {
      case Order.LAST_UPDATED:
        return ((v1.id as number) ?? 0) - ((v2.id as number) ?? 0);
      case Order.MANY_PRICE:
        return v2.price - v1.price;
      case Order.STORE:
        return v2.storeName > v1.storeName ? 1 : -1;
    }
  };

  const deleteItems = (itemKeys: Key[]) => {
    db.update(({ records }) => {
      const indexList = itemKeys.map((k) =>
        records.findIndex(({ id }) => id === k)
      );
      indexList.forEach((index) => db.data.records.splice(index, 1));
    });
  };

  const filteredItems = useMemo(() => {
    return records
      .filter((item) => viewType == Status.ALL || item.status == viewType)
      .filter((item) => dayjs(item.createdAt).isSame(currentDate, "month"))
      .toSorted(sortItems);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [records, listOrder, viewType, currentDate]);

  const onChangeViewType = (s: Status) => {
    setViewType(s);
  };

  return (
    <>
      <Grid container sx={{ py: 1, alignItems: "center" }}>
        <Grid size={12} sx={{ justifyItems: "center" }}>
          <CustomDatePicker
            currentDate={currentDate}
            onUpdate={setCurrentDate}
          />
        </Grid>
      </Grid>
      <Divider sx={{ my: 1 }} />
      <Box sx={{ mx: 2, display: "flex", justifyContent: "space-between" }}>
        <StatusToggle status={viewType} onClick={onChangeViewType} />
        <SelectOrderingItem
          value={listOrder}
          onUpdated={(v) => setListOrder(v)}
        />
      </Box>
      <RecordList
        items={filteredItems}
        noDataText="表示する履歴がありません。"
        onDelete={(...items) => deleteItems(items)}
      />
    </>
  );
}
