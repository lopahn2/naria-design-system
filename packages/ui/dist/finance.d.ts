import { type HTMLAttributes } from "react";
export declare function GlassSurface({ className, opaque, ...props }: HTMLAttributes<HTMLDivElement> & {
    opaque?: boolean;
}): import("react").JSX.Element;
type AmountValue = number | null;
type AmountMetric = {
    label: string;
    amount: AmountValue;
    tone?: "neutral" | "danger";
};
export type AmountSummaryProps = {
    label: string;
    amount: AmountValue;
    metrics?: readonly AmountMetric[];
    hideAmounts?: boolean;
    unknownLabel?: string;
    hiddenLabel?: string;
};
export declare function AmountSummary({ label, amount, metrics, hideAmounts, unknownLabel, hiddenLabel, }: AmountSummaryProps): import("react").JSX.Element;
export type PeriodAmountWidgetProps = {
    title: string;
    updatedLabel?: string;
    periodLabel: string;
    periods: {
        label: string;
        value: string;
        disabled?: boolean;
    }[];
    period: string;
    onPeriodChange: (period: string) => void;
    summary: AmountSummaryProps;
    action?: {
        label: string;
        onClick: () => void;
        disabled?: boolean;
    };
    opaque?: boolean;
};
export declare function PeriodAmountWidget({ title, updatedLabel, periodLabel, periods, period, onPeriodChange, summary, action, opaque, }: PeriodAmountWidgetProps): import("react").JSX.Element;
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
export declare function AmountConfirmationSheet({ open, onOpenChange, title, subject, amount, dateLabel, date, maxDate, onDateChange, confirmLabel, onConfirm, busy, error, }: AmountConfirmationSheetProps): import("react").JSX.Element;
export {};
