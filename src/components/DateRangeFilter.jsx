import { useLocale } from "@/context/LocaleContext";
import { cn } from "@/lib/utils";
import { faIR, getDateLib } from "@daypicker/persian";
import { endOfDay, format, startOfDay, subDays } from "date-fns";
import { CalendarIcon, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

const PERSIAN_DATE_LIB = getDateLib({
  locale: faIR,
  numerals: "arabext",
});

function dateOnly(value) {
  if (value == null) return undefined;

  const result = new Date(value);
  if (Number.isNaN(result.getTime())) return undefined;

  result.setHours(0, 0, 0, 0);
  return result;
}

export default function DateRangeFilter({
  mode = "range",
  calendar = "auto",
  date,
  onDateChange,
  dateRange,
  onDateRangeChange,
  minDate,
  maxDate,
  className,
  label: fieldLabel,
  compact = false,
}) {
  const { locale, t } = useLocale();
  const [custom, setCustom] = useState(false);
  const [calendarOverride, setCalendarOverride] = useState(null);
  const [calendarVisible, setCalendarVisible] = useState(true);
  const [activeTab, setActiveTab] = useState("from");
  const [validationMessage, setValidationMessage] = useState("");
  const [open, setOpen] = useState(false);
  const calendarTimer = useRef(null);

  const defaultCalendar =
    calendar === "auto"
      ? locale === "fa"
        ? "persian"
        : "gregorian"
      : calendar;

  const calendarType = calendarOverride ?? defaultCalendar;
  const isPersian = calendarType === "persian";
  const isSingle = mode === "single";

  useEffect(() => {
    return () => clearTimeout(calendarTimer.current);
  }, []);

  function handleOpenChange(next) {
    if (next) {
      setCustom(false);
      setActiveTab(dateRange?.from && !dateRange?.to ? "to" : "from");
      setValidationMessage("");
    }
    setOpen(next);
  }

  function switchCalendar(type) {
    if (type === calendarType) return;

    clearTimeout(calendarTimer.current);
    setCalendarVisible(false);

    calendarTimer.current = setTimeout(() => {
      setCalendarOverride(type);
      setCalendarVisible(true);
    }, 140);
  }

  const text = isPersian
    ? {
        from: "تاریخ شروع",
        to: "تاریخ پایان",
        single: "انتخاب تاریخ",
        range: "انتخاب بازهٔ تاریخ",
        end: "انتخاب پایان بازه",
        persianCalendar: "شمسی",
        gregorianCalendar: "میلادی",
        clear: "پاک کردن تاریخ انتخاب‌شده",
        clearRange: "پاک کردن بازه",
        clearDate: "پاک کردن تاریخ",
        invalidDate: "تاریخ انتخاب‌شده معتبر نیست.",
        beforeMin: (value) => `تاریخ نباید قبل از ${value} باشد.`,
        afterMax: (value) => `تاریخ نباید بعد از ${value} باشد.`,
        fromAfterTo: "تاریخ شروع نمی‌تواند بعد از تاریخ پایان باشد.",
        toBeforeFrom: "تاریخ پایان نمی‌تواند قبل از تاریخ شروع باشد.",
        invalidRange: "بازهٔ تاریخ معتبر نیست.",
        step1: "۱",
        step2: "۲",
        unset: "انتخاب نشده",
      }
    : {
        from: "Start date",
        to: "End date",
        single: "Select date",
        range: "Select date range",
        end: "Select end date",
        persianCalendar: "Shamsi",
        gregorianCalendar: "Gregorian",
        clear: "Clear selected date",
        clearRange: "Clear range",
        clearDate: "Clear date",
        invalidDate: "The selected date is invalid.",
        beforeMin: (value) => `Date cannot be before ${value}.`,
        afterMax: (value) => `Date cannot be after ${value}.`,
        fromAfterTo: "The start date cannot be after the end date.",
        toBeforeFrom: "The end date cannot be before the start date.",
        invalidRange: "The date range is invalid.",
        step1: "1",
        step2: "2",
        unset: "Not selected",
      };

  const formatDateLabel = (value) =>
    isPersian
      ? PERSIAN_DATE_LIB.format(value, "d MMMM yyyy")
      : format(value, "MMM d, yyyy");

  const normalizedMinDate = dateOnly(minDate);
  const normalizedMaxDate = dateOnly(maxDate);
  const normalizedDate = dateOnly(date);
  const normalizedFrom = dateOnly(dateRange?.from);
  const normalizedTo = dateOnly(dateRange?.to);

  // Count today as one calendar day, including across daylight saving changes.
  const today = startOfDay(new Date());
  const activeDate = isSingle
    ? normalizedDate
    : activeTab === "from"
      ? normalizedFrom
      : normalizedTo;

  const hasValue = isSingle
    ? Boolean(date)
    : Boolean(dateRange?.from || dateRange?.to);

  const separator = isPersian ? "تا" : "–";

  function formatBound(value) {
    return value ? formatDateLabel(value) : "";
  }

  function validateSelectedDate(selected) {
    if (!selected) return text.invalidDate;

    if (normalizedMinDate && selected < normalizedMinDate) {
      return text.beforeMin(formatBound(normalizedMinDate));
    }

    if (normalizedMaxDate && selected > normalizedMaxDate) {
      return text.afterMax(formatBound(normalizedMaxDate));
    }

    if (
      !isSingle &&
      activeTab === "from" &&
      normalizedTo &&
      selected > normalizedTo
    ) {
      return text.fromAfterTo;
    }

    if (
      !isSingle &&
      activeTab === "to" &&
      normalizedFrom &&
      selected < normalizedFrom
    ) {
      return text.toBeforeFrom;
    }

    return "";
  }

  function clearSelection(event) {
    event?.preventDefault();
    event?.stopPropagation();

    setValidationMessage("");

    if (isSingle) {
      onDateChange?.(undefined);
    } else {
      onDateRangeChange?.({ from: undefined, to: undefined });
      setActiveTab("from");
    }
  }

  function handleDateSelect(selectedDate) {
    if (!selectedDate) return;

    const selected = dateOnly(selectedDate);
    if (!selected) {
      setValidationMessage(text.invalidDate);
      return;
    }

    const error = validateSelectedDate(selected);
    if (error) {
      setValidationMessage(error);
      return;
    }

    setValidationMessage("");

    if (isSingle) {
      onDateChange?.(selected);
      setOpen(false);
      return;
    }

    onDateRangeChange?.({
      ...dateRange,
      [activeTab]: activeTab === "to" ? endOfDay(selected) : selected,
    });

    if (activeTab === "from") {
      setActiveTab("to");
    } else {
      setOpen(false);
    }
  }

  const currentValueError = (() => {
    if (isSingle && date != null && !normalizedDate) {
      return text.invalidDate;
    }

    if (isSingle && normalizedDate) {
      if (normalizedMinDate && normalizedDate < normalizedMinDate) {
        return text.beforeMin(formatBound(normalizedMinDate));
      }
      if (normalizedMaxDate && normalizedDate > normalizedMaxDate) {
        return text.afterMax(formatBound(normalizedMaxDate));
      }
    }

    if (!isSingle) {
      if (
        (dateRange?.from != null && !normalizedFrom) ||
        (dateRange?.to != null && !normalizedTo)
      ) {
        return text.invalidDate;
      }

      if (normalizedFrom && normalizedTo && normalizedFrom > normalizedTo) {
        return text.invalidRange;
      }

      for (const value of [normalizedFrom, normalizedTo]) {
        if (!value) continue;
        if (normalizedMinDate && value < normalizedMinDate) {
          return text.beforeMin(formatBound(normalizedMinDate));
        }
        if (normalizedMaxDate && value > normalizedMaxDate) {
          return text.afterMax(formatBound(normalizedMaxDate));
        }
      }
    }

    return "";
  })();

  const displayedValidationMessage = validationMessage || currentValueError;

  const label = isSingle
    ? normalizedDate
      ? formatDateLabel(normalizedDate)
      : (fieldLabel ?? text.single)
    : normalizedFrom && normalizedTo
      ? `${formatDateLabel(normalizedFrom)} ${separator} ${formatDateLabel(normalizedTo)}`
      : normalizedFrom
        ? `${formatDateLabel(normalizedFrom)} ${separator} ${text.end}`
        : (fieldLabel ?? text.range);

  const displayLabel =
    fieldLabel && hasValue ? `${fieldLabel}: ${label}` : label;

  function isDisabled(day) {
    const current = dateOnly(day);
    if (!current) return true;

    if (normalizedMinDate && current < normalizedMinDate) return true;
    if (normalizedMaxDate && current > normalizedMaxDate) return true;

    if (!isSingle && activeTab === "from" && normalizedTo) {
      return current > normalizedTo;
    }

    if (!isSingle && activeTab === "to" && normalizedFrom) {
      return current < normalizedFrom;
    }

    return false;
  }

  function isRangeMiddle(day) {
    if (!normalizedFrom || !normalizedTo || normalizedFrom > normalizedTo) {
      return false;
    }

    const current = dateOnly(day);
    return Boolean(
      current && current > normalizedFrom && current < normalizedTo,
    );
  }

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <div className={cn("relative min-w-0", compact ? "flex w-full" : "inline-flex w-max min-w-full")}>
        <PopoverTrigger
          title={displayLabel}
          aria-label={fieldLabel ?? label}
          render={
            <Button
              variant="outline"
              className={cn(
                compact
                  ? "h-8 w-full min-w-0 justify-start gap-2 pe-9 text-start text-sm font-normal whitespace-nowrap border-input"
                  : "h-auto min-h-8 w-max min-w-0 max-w-full justify-start py-1 pe-9 text-start font-normal whitespace-normal",
                className,
              )}
            />
          }
        >
          <CalendarIcon className={cn("h-4 w-4 shrink-0", !compact && "me-2")} />
          <span className={cn("min-w-0", compact && "truncate", !hasValue && "text-muted-foreground")}>
            {compact && hasValue ? label : displayLabel}
          </span>
        </PopoverTrigger>

        {hasValue && (
          <button
            type="button"
            aria-label={text.clear}
            title={text.clear}
            onClick={clearSelection}
            className="absolute end-2 top-1/2 -translate-y-1/2 rounded-sm p-1 text-muted-foreground hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        )}
      </div>

      <PopoverContent
        dir={isPersian ? "rtl" : undefined}
        className="w-[min(95vw,380px)] gap-0 p-0"
        align="start"
      >
        {!isSingle && (
          <div className="grid grid-cols-2 gap-2 p-3" role="group" aria-label={text.range}>
            {[1, 7, 30, 90].map(days => {
              const from = subDays(today, days - 1);
              const disabled = Boolean(
                (normalizedMinDate && from < normalizedMinDate) ||
                (normalizedMaxDate && today > normalizedMaxDate)
              );
              const selected = normalizedFrom?.getTime() === from.getTime() &&
                normalizedTo?.getTime() === today.getTime();
              return (
                <Button
                  key={days}
                  type="button"
                  variant={selected ? "default" : "outline"}
                  aria-pressed={selected}
                  disabled={disabled}
                  onClick={() => {
                    onDateRangeChange?.({ from, to: endOfDay(today) });
                    setOpen(false);
                  }}
                >
                  {t("datePresets.days" + days)}
                </Button>
              );
            })}
            <Button
              type="button"
              variant="secondary"
              className="col-span-2"
              aria-expanded={custom}
              onClick={() => setCustom(!custom)}
            >
              <CalendarIcon />
              {t("datePresets.custom")}
            </Button>
          </div>
        )}

        {(isSingle || custom) && (
          <>
            <div className="border-t p-3">
              <div
                dir="ltr"
                className="relative mx-auto grid w-full max-w-[240px] grid-cols-2 rounded-full bg-slate-100 p-1"
                role="group"
                aria-label="Calendar type"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-y-1 w-[calc(50%-4px)] rounded-full bg-white shadow-sm",
                    "transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    isPersian ? "translate-x-0" : "translate-x-full",
                  )}
                />

                <button
                  type="button"
                  aria-pressed={isPersian}
                  onClick={() => switchCalendar("persian")}
                  className={cn(
                    "relative z-10 rounded-full px-4 py-2 text-sm transition-colors duration-200",
                    isPersian
                      ? "font-medium text-slate-900"
                      : "text-slate-500 hover:text-slate-800",
                  )}
                >
                  {text.persianCalendar}
                </button>

                <button
                  type="button"
                  aria-pressed={!isPersian}
                  onClick={() => switchCalendar("gregorian")}
                  className={cn(
                    "relative z-10 rounded-full px-4 py-2 text-sm transition-colors duration-200",
                    !isPersian
                      ? "font-medium text-slate-900"
                      : "text-slate-500 hover:text-slate-800",
                  )}
                >
                  {text.gregorianCalendar}
                </button>
              </div>
            </div>

            {!isSingle && (
              <div className="border-b p-2">
                <div className="mb-2 flex items-center justify-between px-1">
                  <span className="text-xs font-medium text-muted-foreground">
                    {text.range}
                  </span>

                  {hasValue && (
                    <button
                      type="button"
                      onClick={() => clearSelection()}
                      className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      {text.clearRange}
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab("from");
                      setValidationMessage("");
                    }}
                    aria-pressed={activeTab === "from"}
                    className={cn(
                      "rounded-lg border px-3 py-3 text-start text-sm transition-colors",
                      activeTab === "from"
                        ? "border-blue-300 bg-blue-50 text-blue-900 ring-1 ring-blue-200"
                        : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50",
                    )}
                  >
                    <span className="mb-1 block text-xs font-medium uppercase tracking-wide text-blue-700">
                      {text.from} · {text.step1}
                    </span>
                    <span className="block font-semibold">
                      {normalizedFrom
                        ? formatDateLabel(normalizedFrom)
                        : text.unset}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab("to");
                      setValidationMessage("");
                    }}
                    aria-pressed={activeTab === "to"}
                    className={cn(
                      "rounded-lg border px-3 py-3 text-start text-sm transition-colors",
                      activeTab === "to"
                        ? "border-purple-300 bg-purple-50 text-purple-900 ring-1 ring-purple-200"
                        : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50",
                    )}
                  >
                    <span className="mb-1 block text-xs font-medium uppercase tracking-wide text-purple-700">
                      {text.to} · {text.step2}
                    </span>
                    <span className="block font-semibold">
                      {normalizedTo ? formatDateLabel(normalizedTo) : text.unset}
                    </span>
                  </button>
                </div>
              </div>
            )}

            {isSingle && hasValue && (
              <div className="flex justify-end px-3 pt-3">
                <button
                  type="button"
                  onClick={() => clearSelection()}
                  className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-sm font-medium text-red-600 hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  {text.clearDate}
                </button>
              </div>
            )}

            {displayedValidationMessage && (
              <p
                role="alert"
                className="mx-3 mt-3 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700"
              >
                {displayedValidationMessage}
              </p>
            )}

            <div
              className={cn(
                "p-2 transition-all duration-200 ease-out motion-reduce:transition-none",
                calendarVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-1 opacity-0",
              )}
            >
              <Calendar
                calendar={calendarType}
                dir={isPersian ? "rtl" : undefined}
                mode="single"
                selected={activeDate}
                onSelect={handleDateSelect}
                disabled={isDisabled}
                defaultMonth={activeDate ?? (isSingle ? undefined : normalizedFrom)}
                modifiers={{
                  range_start: normalizedFrom,
                  range_end: normalizedTo,
                  range_middle: isRangeMiddle,
                }}
                modifiersClassNames={{
                  range_start: "!bg-primary !text-primary-foreground rounded-s-md",
                  range_end: "!bg-primary !text-primary-foreground rounded-e-md",
                  range_middle: "!bg-accent !text-accent-foreground rounded-none",
                }}
                className="w-full"
              />
            </div>
          </>
        )}
      </PopoverContent>
    </Popover>
  );
}
