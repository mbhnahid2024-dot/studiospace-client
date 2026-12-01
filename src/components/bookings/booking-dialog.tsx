"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { CalendarCheck, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/context/auth-context";
import { api, errorMessage } from "@/lib/api";
import { money } from "@/lib/format";
import type { Booking, Studio } from "@/types";

interface Busy {
  startTime: string;
  endTime: string;
  startMinutes: number;
  endMinutes: number;
}
const hh = (h: number) => `${String(h).padStart(2, "0")}:00`;
const selectCls = "h-10 w-full rounded-md border bg-background px-3 text-sm";
const localToday = () =>
  new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);

export function BookingDialog({
  studio,
  className,
}: {
  studio: Studio;
  className?: string;
}) {
  const { user } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState(localToday());
  const [start, setStart] = useState(9);
  const [end, setEnd] = useState(11);
  const [busyRows, setBusyRows] = useState<Busy[]>([]);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!open || !date) return;
    api
      .get<Busy[]>(`/studios/${studio._id}/availability?date=${date}`)
      .then(setBusyRows)
      .catch(() => setBusyRows([]));
  }, [open, date, studio._id]);

  const hours = end - start;
  const total = hours * studio.hourlyRate;
  const conflict = busyRows.find(
    (b) => b.startMinutes < end * 60 && b.endMinutes > start * 60,
  );
  const isOwner = user?.id === studio.hostId;

  function openDialog() {
    if (!user) {
      toast.info("Please log in to book a studio.");
      return router.push(`/login?next=${encodeURIComponent(pathname)}`);
    }
    setOpen(true);
  }

  async function submit() {
    if (conflict) return;
    setBusy(true);
    try {
      await api.post<Booking>("/bookings", {
        studioId: studio._id,
        bookingDate: date,
        startTime: hh(start),
        endTime: hh(end),
      });
      toast.success("Booking request sent. Status: Pending.");
      setOpen(false);
      router.push("/my-bookings");
    } catch (e) {
      toast.error(errorMessage(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <Button
        size="lg"
        className={className}
        onClick={openDialog}
        disabled={isOwner}
      >
        <CalendarCheck className="size-4" />{" "}
        {isOwner ? "This is your studio" : "Book Workspace Now"}
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Book {studio.title}</DialogTitle>
            <DialogDescription>
              Choose a date and whole-hour times. Your request starts as
              Pending.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="b-date">Date</Label>
              <Input
                id="b-date"
                type="date"
                min={localToday()}
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="b-start">Start</Label>
                <select
                  id="b-start"
                  className={selectCls}
                  value={start}
                  onChange={(e) => {
                    const s = Number(e.target.value);
                    setStart(s);
                    if (end <= s) setEnd(s + 1);
                  }}
                >
                  {Array.from({ length: 24 }, (_, h) => (
                    <option key={h} value={h}>
                      {hh(h)}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="b-end">End</Label>
                <select
                  id="b-end"
                  className={selectCls}
                  value={end}
                  onChange={(e) => setEnd(Number(e.target.value))}
                >
                  {Array.from(
                    { length: 24 - start },
                    (_, i) => start + i + 1,
                  ).map((h) => (
                    <option key={h} value={h}>
                      {hh(h)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {busyRows.length > 0 && (
              <p className="rounded-lg bg-muted p-3 text-sm text-muted-foreground">
                Already confirmed on this date:{" "}
                {busyRows.map((b) => `${b.startTime}–${b.endTime}`).join(", ")}
              </p>
            )}
            {conflict && (
              <p
                role="alert"
                className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive"
              >
                This time overlaps a confirmed booking ({conflict.startTime}–
                {conflict.endTime}). Please pick another time.
              </p>
            )}

            <dl className="space-y-2 rounded-xl border p-4 text-sm">
              <div className="flex justify-between">
                <dt>
                  {money(studio.hourlyRate)} × {hours} hr
                </dt>
                <dd>{money(total)}</dd>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <dt>Security deposit (held by host)</dt>
                <dd>{money(studio.securityDeposit)}</dd>
              </div>
              <div className="flex justify-between border-t pt-2 text-base font-semibold">
                <dt>Booking total</dt>
                <dd>{money(total)}</dd>
              </div>
            </dl>
            <p className="text-xs text-muted-foreground">
              Availability is verified again by the server when you submit.
              Cancel any Pending request from My Bookings.
            </p>

            <Button
              className="w-full"
              size="lg"
              onClick={submit}
              disabled={busy || !!conflict || !date}
            >
              {busy && <Loader2 className="size-4 animate-spin" />} Send booking
              request
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
