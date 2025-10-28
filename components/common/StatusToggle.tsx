import { ToggleButtonGroup, ToggleButton } from "@mui/material";
import { Status } from "./StatusChip";

type Props = {
  status: Status;
  onClick: (s: Status) => void;
};

export default function StatusToggle({ status, onClick }: Readonly<Props>) {
  return (
    <ToggleButtonGroup
      size="small"
      exclusive
      value={status}
      onChange={(e, v) => v == null || onClick(v)}
    >
      <ToggleButton value={Status.ALL} color="standard" sx={{ minWidth: 50 }}>
        すべて
      </ToggleButton>
      <ToggleButton
        value={Status.YOTEI}
        color="primary"
        sx={{ minWidth: 50 }}
      >
        予定
      </ToggleButton>
      <ToggleButton
        value={Status.JISSEKI}
        color="success"
        sx={{ minWidth: 50 }}
      >
        実績
      </ToggleButton>
    </ToggleButtonGroup>
  );
}
