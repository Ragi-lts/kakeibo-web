import StatusChip, { Status } from "@/components/common/StatusChip";
import { PaymentMethod as Payment } from "@/components/common/StatusPaymentMethod";
import Message from "@/components/Message";
import {
  CurrencyYenOutlined,
  CreditCardOutlined,
  QrCodeOutlined,
  Store,
  ShoppingBagRounded,
  Edit,
  CurrencyYen,
} from "@mui/icons-material";
import {
  Alert,
  Box,
  Button,
  Chip,
  Divider,
  Fab,
  FormControl,
  Grid,
  TextField,
  Typography,
} from "@mui/material";
import { grey } from "@mui/material/colors";
import { JSX } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { NumericFormat } from "react-number-format";

type Form = {
  storeName: string;
  title: string;
  method: Payment;
  price: number;
  status: Status;
};

export default function RegisterTab() {
  const {
    register,
    handleSubmit,
    getValues,
    setValue,
    formState: { isSubmitted, isValid, errors },
  } = useForm<Form>({ mode: "all" });
  const onSubmit: SubmitHandler<Form> = (data) => console.log(data);

  const isActive = (payment: Payment) => getValues("method") == payment;
  const paymentButtonGroup = (): React.ReactNode => {
    const mapping: { payment: Payment; node: JSX.Element; text: string }[] = [
      {
        payment: Payment.CASH,
        node: <CurrencyYenOutlined key={Payment.CASH} />,
        text: "現金",
      },
      {
        payment: Payment.CREDIT_CARD,
        node: <CreditCardOutlined key={Payment.CREDIT_CARD} />,
        text: "カード",
      },
      {
        payment: Payment.QR_CODE,
        node: <QrCodeOutlined key={Payment.QR_CODE} />,
        text: "QR決済",
      },
    ];
    return (
      <>
        <Box sx={{ mx: 2, display: "flex", justifyContent: "space-between" }}>
          {mapping.map(({ payment, node, text }) => (
            <Box key={payment} sx={{ textAlign: "center" }}>
              <Fab
                size="medium"
                color={isActive(payment) ? "primary" : "default"}
                variant="extended"
                onClick={() =>
                  setValue("method", payment, { shouldValidate: true })
                }
              >
                {node}
              </Fab>
              <Typography
                sx={{ mx: 1 }}
                variant="caption"
                color={isActive(payment) ? "primary" : grey[500]}
              >
                {text}
              </Typography>
            </Box>
          ))}
        </Box>
        {errors.method?.message ? (
          <Box sx={{ mt: 1 }}>
            <Typography variant="caption" color="error">
              {errors.method?.message}
            </Typography>
          </Box>
        ) : null}
      </>
    );
  };

  return (
    <Box sx={{ p: 2 }}>
      <Typography color="textPrimary">項目を入力してください。</Typography>
      {isSubmitted && !isValid ? (
        <Alert sx={{ my: 1 }} severity="error">
          入力できていない項目があります。
        </Alert>
      ) : null}
      <Grid sx={{ my: 1, alignItems: "center" }} spacing={4} container>
        <Grid size={1}>
          <Store color="primary" />
        </Grid>
        <Grid size={11}>
          <TextField
            fullWidth
            size="small"
            label="店舗名"
            variant="standard"
            {...register("storeName", {
              required: Message.E001("店舗名"),
            })}
            error={errors.storeName !== undefined}
            helperText={errors.storeName?.message}
          />
        </Grid>
      </Grid>
      <Grid sx={{ mb: 4, alignItems: "center" }} container spacing={2}>
        <Grid size={1}>
          <ShoppingBagRounded color="primary" />
        </Grid>
        <Grid size={11}>
          <TextField
            fullWidth
            size="small"
            label="品名"
            variant="standard"
            {...register("title", { required: Message.E001("品名") })}
            error={errors.title !== undefined}
            helperText={errors.title?.message}
          />
        </Grid>
      </Grid>

      {/* 支払い方法 */}
      <FormControl
        sx={{ mb: 2 }}
        fullWidth
        error={errors.method != undefined}
        {...register("method", {
          required: Message.E001("支払い手段", "選択"),
        })}
      >
        <Typography sx={{ mb: 1 }} variant="subtitle1" color={grey[600]}>
          支払い手段
        </Typography>
        <Box>{paymentButtonGroup()}</Box>
      </FormControl>
      {/* 料金 */}
      <Grid container sx={{ my: 1, alignItems: "center" }}>
        <Grid size={1}>
          <CurrencyYen color="primary" />
        </Grid>
        <Grid
          size={4}
          sx={{ px: 1, display: "flex", justifyContent: "space-between" }}
        >
          <Chip
            label="予定"
            variant={
              getValues("status") == Status.YOTEI ? "filled" : "outlined"
            }
            onClick={() => setValue("status", Status.YOTEI)}
          />
          <Chip
            label="確定"
            variant={
              getValues("status") == Status.JISSEKI ? "filled" : "outlined"
            }
            color="success"
            onClick={() => setValue("status", Status.JISSEKI)}
          />
        </Grid>
        <Grid size={"grow"}>
          <NumericFormat
            fullWidth
            customInput={TextField}
            thousandSeparator
            {...{ variant: "standard", label: "料金", size: "small" }}
            {...register("price", { required: Message.E001("料金") })}
            onValueChange={(e) =>
              e.floatValue == undefined || setValue("price", e.floatValue)
            }
            error={errors.price !== undefined}
            helperText={errors.price?.message}
          />
        </Grid>
      </Grid>
      <Divider sx={{ my: 2 }} />
      <Button
        fullWidth
        startIcon={<Edit />}
        variant="contained"
        onClick={handleSubmit(onSubmit)}
      >
        登録する
      </Button>
    </Box>
  );
}
