"use client";
import Navigation from "@/components/common/Navigation";
import {
  AppBar,
  Box,
  Button,
  Container,
  Toolbar,
  Typography,
} from "@mui/material";
import { useState } from "react";
import ListIcon from "@mui/icons-material/List";
import CreateIcon from "@mui/icons-material/Create";
import { grey } from "@mui/material/colors";
import OverAllTab from "@/components/home/Tabs/OverallTab";
import RegisterTab from "@/components/home/Tabs/RegisterTab";

export default function Home() {
  const [navItem, setNavItem] = useState<number>(0);

  const tabContent = (navItem: number) => {
    switch (navItem) {
      case 0:
        return <OverAllTab />;
      case 1:
        return <RegisterTab />;
    }
  };

  return (
    <>
      <AppBar component="nav">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            家計簿アプリ
          </Typography>
        </Toolbar>
      </AppBar>
      <Box component="main" sx={{ py: 6 }}>
        {tabContent(navItem)}
      </Box>
      <Box sx={{ position: "fixed", bottom: 0, left: 0, right: 0 }}>
        <Navigation
          currentItem={navItem}
          onUpdate={(v) => setNavItem(v)}
          items={[
            {
              id: 1,
              label: "一覧",
              icon: <ListIcon />,
            },
            {
              id: 2,
              label: "登録",
              icon: <CreateIcon />,
            },
          ]}
        />
      </Box>
    </>
  );
}
