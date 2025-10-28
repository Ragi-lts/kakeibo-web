import { Chip } from "@mui/material";

export const enum Status {
  ALL,
  YOTEI,
  JISSEKI,
}

type Props = {
  status: Status;
};

export default function StatusChip({ status }: Readonly<Props>) {
  const chip = (status: Status) => {
    switch (status) {
      case Status.ALL:
        return;
      case Status.YOTEI:
        return <Chip variant="outlined" label="予定" color="default" />;
      case Status.JISSEKI:
        return <Chip label="確定" color="success" />;
    }
  };
  return <>{chip(status)}</>;
}
