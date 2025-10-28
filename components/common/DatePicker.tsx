import { Stack, IconButton, Button, Input } from "@mui/material";
import {
  ArrowLeftIcon,
  LocalizationProvider,
  ArrowRightIcon,
  DatePicker,
} from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { PickerValue } from "@mui/x-date-pickers/internals";
import dayjs from "dayjs";
import { useMemo } from "react";

type Props = {
  currentDate: PickerValue;
  onUpdate: (v: PickerValue) => void;
};

export default function CustomDatePicker({
  currentDate,
  onUpdate,
}: Readonly<Props>) {
  const isAddable = useMemo(
    () => currentDate?.isBefore(dayjs(), "month") ?? false,
    [currentDate]
  );
  const isBackable = useMemo(
    () =>
      (currentDate?.isSame(dayjs(), "month") ||
        currentDate?.isBefore(dayjs(), "month")) ??
      false,
    [currentDate]
  );

  const prevMonth = () => {
    const subtracted = currentDate?.subtract(1, "month");
    if (subtracted && isBackable) {
      onUpdate(subtracted);
    }
  };
  const nextMonth = () => {
    const added = currentDate?.add(1, "month");
    if (added && isAddable) {
      onUpdate(added);
    }
  };

  return (
    <Stack direction="row" spacing={1}>
      <IconButton size="small" onClick={prevMonth} disabled={!isBackable}>
        <ArrowLeftIcon />
      </IconButton>
      <LocalizationProvider
        dateAdapter={AdapterDayjs}
        dateFormats={{ year: "YYYY年", month: "MM月", monthShort: "MM月" }}
      >
        <DatePicker
          sx={{ textAlignLast: "center" }}
          views={["year", "month"]}
          format="YYYY年 M月"
          value={currentDate}
          onChange={(e) => onUpdate(e)}
          disableFuture
        />
      </LocalizationProvider>
      <IconButton size="small" onClick={nextMonth} disabled={!isAddable}>
        <ArrowRightIcon />
      </IconButton>
    </Stack>
  );
}
