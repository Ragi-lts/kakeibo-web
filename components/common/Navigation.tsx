import { BottomNavigation, BottomNavigationAction } from "@mui/material";
import { Key, ReactNode } from "react";

type Props = {
  currentItem: number;
  onUpdate: (v: number) => void;
  items: {
    id: Key;
    label: string;
    icon?: ReactNode;
  }[];
};

export default function Navigation({
  currentItem,
  onUpdate,
  items,
}: Readonly<Props>) {
  return (
    <BottomNavigation
      sx={{ bgcolor: "ButtonFace" }}
      showLabels
      value={currentItem}
      onChange={(event, newValue) => {
        onUpdate(newValue);
      }}
    >
      {items.map((item) => (
        <BottomNavigationAction
          key={item.id}
          label={item.label}
          icon={item.icon}
        />
      ))}
    </BottomNavigation>
  );
}
