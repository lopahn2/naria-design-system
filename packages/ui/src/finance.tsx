import { useId, type FormEvent, type HTMLAttributes } from "react";
import { CheckIcon, ChevronRightIcon } from "@radix-ui/react-icons";
import { Button } from "./actions";
import { TextField } from "./forms";
import { SegmentedControl } from "./navigation";
import { BottomSheet } from "./overlays";
import { cx } from "./utils";

export function GlassSurface({
  className,
  opaque = false,
  ...props
}: HTMLAttributes<HTMLDivElement> & { opaque?: boolean }) {
  return (
    <div
      {...props}
      className={cx("nds-glass-surface", opaque && "is-opaque", className)}
    />
  );
}

type AmountValue = number | null;
type AmountMetric = { label: string; amount: AmountValue; tone?: "neutral" | "danger" };
export type AmountSummaryProps = {
  label: string;
  amount: AmountValue;
  metrics?: readonly AmountMetric[];
  hideAmounts?: boolean;
  unknownLabel?: string;
  hiddenLabel?: string;
};

const numberFormat = new Intl.NumberFormat("ko-KR", { maximumFractionDigits: 0 });

function WonAmount({ amount }: { amount: number }) {
  return <>{numberFormat.format(amount)}<span className="nds-amount-unit">원</span></>;
}

export function AmountSummary({
  label,
  amount,
  metrics = [],
  hideAmounts = false,
  unknownLabel = "금액 확인 필요",
  hiddenLabel = "금액 숨김",
}: AmountSummaryProps) {
  const labelId = useId();
  const displayAmount = (value: AmountValue) => {
    if (hideAmounts) return hiddenLabel;
    if (value === null) return unknownLabel;
    return <WonAmount amount={value} />;
  };
  return (
    <section className="nds-amount-summary" aria-labelledby={labelId}>
      <h3 id={labelId}>{label}</h3>
      <div aria-live="polite" aria-atomic="true">
        <p
          className={cx("nds-amount-primary", (hideAmounts || amount === null) && "is-text")}
          key={hideAmounts ? hiddenLabel : amount}
        >
          {displayAmount(amount)}
        </p>
      </div>
      {metrics.length > 0 && (
        <dl className="nds-amount-metrics">
          {metrics.map(({ label: metricLabel, amount: value, tone }) => (
            <div key={metricLabel}>
              <dt>{metricLabel}</dt>
              <dd className={!hideAmounts && tone === "danger" ? "is-danger" : undefined}>
                {displayAmount(value)}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}

export type PeriodAmountWidgetProps = {
  title: string;
  updatedLabel?: string;
  periodLabel: string;
  periods: { label: string; value: string; disabled?: boolean }[];
  period: string;
  onPeriodChange: (period: string) => void;
  summary: AmountSummaryProps;
  action?: { label: string; onClick: () => void; disabled?: boolean };
  opaque?: boolean;
};

export function PeriodAmountWidget({
  title, updatedLabel, periodLabel, periods, period, onPeriodChange, summary,
  action, opaque,
}: PeriodAmountWidgetProps) {
  return (
    <GlassSurface className="nds-period-widget" aria-label={title} role="region" opaque={opaque}>
      <header>
        <strong>{title}</strong>
        {updatedLabel && <small>{updatedLabel}</small>}
      </header>
      <SegmentedControl
        label={periodLabel}
        options={periods}
        value={period}
        onValueChange={onPeriodChange}
      />
      <AmountSummary {...summary} />
      {action && (
        <Button
          type="button"
          variant="ghost"
          className="nds-period-widget-action"
          leading={<CheckIcon aria-hidden />}
          trailing={<ChevronRightIcon aria-hidden />}
          onClick={action.onClick}
          disabled={action.disabled}
        >
          {action.label}
        </Button>
      )}
    </GlassSurface>
  );
}

export type AmountConfirmationSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  subject: string;
  amount: number;
  dateLabel: string;
  date: string;
  maxDate?: string;
  onDateChange: (date: string) => void;
  confirmLabel: string;
  onConfirm: () => void;
  busy?: boolean;
  error?: string;
};

export function AmountConfirmationSheet({
  open, onOpenChange, title, subject, amount, dateLabel, date, maxDate,
  onDateChange, confirmLabel, onConfirm, busy = false, error,
}: AmountConfirmationSheetProps) {
  const formId = useId();
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!busy) onConfirm();
  };
  return (
    <BottomSheet
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      dismissible={!busy}
      footer={
        <Button type="submit" form={formId} size="lg" loading={busy} leading={<CheckIcon aria-hidden />}>
          {confirmLabel}
        </Button>
      }
    >
      <form id={formId} className="nds-amount-confirmation" onSubmit={submit}>
        <AmountSummary label={subject} amount={amount} />
        <TextField
          label={dateLabel}
          type="date"
          required
          max={maxDate}
          value={date}
          onChange={(event) => onDateChange(event.currentTarget.value)}
          disabled={busy}
          error={error}
        />
      </form>
    </BottomSheet>
  );
}
