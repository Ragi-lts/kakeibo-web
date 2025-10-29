"use client";

import { Status } from "@/components/common/StatusChip";
import { PaymentMethod as Payment } from "@/components/common/StatusPaymentMethod";
import Message from "@/components/Message";
import {
  Store,
  ShoppingBagRounded,
  CurrencyYen,
  Clear,
  Edit,
  CreditCardOutlined,
  CurrencyYenOutlined,
  QrCodeOutlined,
} from "@mui/icons-material";
import {
  Grid,
  Box,
  Typography,
  TextField,
  FormControl,
  Chip,
  Divider,
  Button,
  Fab,
  Autocomplete,
  createFilterOptions,
} from "@mui/material";
import { grey } from "@mui/material/colors";
import { JSX } from "react";
import {
  Controller,
  FieldErrors,
  SubmitHandler,
  useForm,
} from "react-hook-form";
import { NumericFormat } from "react-number-format";

type Form = {
  storeName: string;
  title: string;
  method: Payment;
  price: number;
  status: Status;
};

type FilterOptions = {
  inputValue?: string;
  storeName: string;
};

export default function RegisterForm() {
  const {
    reset,
    register,
    control,
    handleSubmit,
    getValues,
    setValue,
    formState: { errors },
  } = useForm<Form>({
    defaultValues: {
      storeName: "",
      title: "",
      method: undefined,
      price: undefined,
      status: undefined,
    },
  });
  const onSubmit: SubmitHandler<Form> = (data) => console.log(data);
  const isActive = (payment: Payment) => getValues("method") == payment;
  const paymentButtonGroup = (errors: FieldErrors<Form>): React.ReactNode => {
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
          <Box sx={{ mt: 1, px: 3 }}>
            <Typography variant="caption" color="error">
              {errors.method?.message}
            </Typography>
          </Box>
        ) : null}
      </>
    );
  };

  const storeItems: FilterOptions[] = [];
  const filter = createFilterOptions<FilterOptions>();

  return (
    <>
      <Grid sx={{ my: 1, alignItems: "center" }} container>
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <Store color="primary" />
          <Typography variant="subtitle1" color={grey[600]}>
            店舗名
          </Typography>
        </Box>
        <Controller
          name="storeName"
          control={control}
          rules={{ required: Message.E001("店舗名") }}
          render={({ field: { onChange, value }, formState: { errors } }) => (
            <>
              <Autocomplete
                fullWidth
                disableClearable
                sx={{ px: 3, pt: 1 }}
                freeSolo
                options={storeItems}
                value={value}
                onChange={(e, v) => onChange(v)}
                filterOptions={(options, params) => {
                  const filtered = filter(options, params);
                  const { inputValue } = params;
                  const isExisting = options.some(
                    (opt) => inputValue === opt.storeName
                  );
                  if (inputValue !== "" && !isExisting) {
                    filtered.push({
                      inputValue,
                      storeName: `${inputValue} を追加する`,
                    });
                  }
                  return filtered;
                }}
                getOptionLabel={(option) => {
                  if (typeof option === "string") {
                    return option;
                  }
                  return option.inputValue ?? option.storeName;
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    fullWidth
                    size="small"
                    variant="standard"
                  />
                )}
                renderOption={(props, option) => {
                  const { key, ...optionProps } = props;
                  return (
                    <li key={key} {...optionProps}>
                      {option.storeName}
                    </li>
                  );
                }}
              />
              <Typography variant="caption" color="error">
                {errors.storeName?.message ?? null}
              </Typography>
            </>
          )}
        />
      </Grid>
      <Grid sx={{ mb: 4, alignItems: "center" }} container>
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <ShoppingBagRounded color="primary" />
          <Typography variant="subtitle1" color={grey[600]}>
            品目
          </Typography>
        </Box>
        <Controller
          name="title"
          control={control}
          rules={{ required: Message.E001("品名") }}
          render={({ field: { onChange, value }, formState: { errors } }) => (
            <TextField
              sx={{ px: 3, pt: 1 }}
              fullWidth
              size="small"
              variant="standard"
              error={errors.title !== undefined}
              helperText={errors.title?.message}
              value={value}
              onChange={(e) => onChange(e.target.value)}
            />
          )}
        />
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
        <Box>{paymentButtonGroup(errors)}</Box>
      </FormControl>
      {/* 料金 */}
      <Box sx={{ display: "flex", alignItems: "center" }}>
        <CurrencyYen color="primary" />
        <Typography variant="subtitle1" color={grey[600]}>
          料金
        </Typography>
      </Box>
      <Grid
        container
        sx={{ my: 1, alignItems: "center", justifyContent: "space-evenly" }}
      >
        <Grid size={4}>
          <Controller
            name="status"
            control={control}
            rules={{ required: Message.E001("確定状況") }}
            render={({ field: { onChange, value }, formState: { errors } }) => (
              <>
                <Box sx={{ display: "flex", justifyContent: "space-evenly" }}>
                  <Chip
                    label="予定"
                    variant={value == Status.YOTEI ? "filled" : "outlined"}
                    onClick={() => onChange(Status.YOTEI)}
                  />
                  <Chip
                    label="確定"
                    variant={value == Status.JISSEKI ? "filled" : "outlined"}
                    color="success"
                    onClick={() => onChange(Status.JISSEKI)}
                  />
                </Box>
                <Typography variant="caption" color="error">
                  {errors.status?.message ?? null}
                </Typography>
              </>
            )}
          />
        </Grid>
        <Grid size={6} sx={{ mx: 1 }}>
          <Controller
            name="price"
            control={control}
            rules={{ required: Message.E001("料金") }}
            render={({ field: { onChange, value }, formState: { errors } }) => (
              <NumericFormat
                fullWidth
                sx={{ textAlignLast: "end" }}
                customInput={TextField}
                thousandSeparator
                value={value}
                onValueChange={(e) => {
                  console.log(e);
                  e.floatValue == undefined
                    ? onChange(e.floatValue)
                    : onChange(null);
                }}
                error={errors.price !== undefined}
                helperText={errors.price?.message}
                {...{ variant: "standard", size: "small" }}
              />
            )}
          />
        </Grid>
      </Grid>
      <Divider sx={{ my: 2 }} />
      <Grid
        spacing={1}
        sx={{ display: "flex", justifyContent: "space-evenly" }}
      >
        <Grid size={6}>
          <Button
            color="error"
            fullWidth
            startIcon={<Clear />}
            variant="outlined"
            onClick={() => reset()}
          >
            クリアする
          </Button>
        </Grid>
        <Grid size={6}>
          <Button
            fullWidth
            startIcon={<Edit />}
            variant="contained"
            color="success"
            onClick={handleSubmit(onSubmit)}
          >
            登録する
          </Button>
        </Grid>
      </Grid>
    </>
  );
}
