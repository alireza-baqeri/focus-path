"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Timer } from "lucide-react";
import { Dialog, DialogContent, DialogTrigger, DialogTitle } from "@/components/ui/dialog";
import PomodoroTimer, { PomodoroState } from "./pomodoro-timer";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { formatLocalDate } from "@/lib/date-utils";
import { toast } from "sonner";

function formatCompactBadge(seconds: number): string {
  const sec = Math.max(0, Math.ceil(seconds));
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  if (h > 0) {
    return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function PomodoroModal() {
  const [open, setOpen] = useState(false);
  const { data: session } = useSession();
  const router = useRouter();

  // Timer state lives in the header-mounted modal wrapper so closing the dialog preserves progress.
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(25);
  const [state, setState] = useState<PomodoroState>("idle");
  const [remainingSeconds, setRemainingSeconds] = useState(25 * 60);
  const [totalSeconds, setTotalSeconds] = useState(25 * 60);

  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const endTimeRef = useRef<number | null>(null);
  const totalSecondsRef = useRef(totalSeconds);
  const remainingSecondsRef = useRef(remainingSeconds);
  const userIdRef = useRef<string | undefined>(session?.user?.id);
  const completionResetTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    totalSecondsRef.current = totalSeconds;
  }, [totalSeconds]);

  useEffect(() => {
    remainingSecondsRef.current = remainingSeconds;
  }, [remainingSeconds]);

  useEffect(() => {
    userIdRef.current = session?.user?.id;
  }, [session?.user?.id]);

  const playCompletionSound = useCallback(() => {
    try {
      // @ts-expect-error webkitAudioContext is not strictly typed on Window
      const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextCtor) return;
      const audioCtx = new AudioContextCtor();
      const notes = [523.25, 659.25, 783.99]; // C5, E5, G5
      notes.forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.15, audioCtx.currentTime + i * 0.15);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + i * 0.15 + 0.4);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(audioCtx.currentTime + i * 0.15);
        osc.stop(audioCtx.currentTime + i * 0.15 + 0.4);
      });
    } catch {
      console.warn("Audio not supported");
    }
  }, []);

  const logCompletedSession = useCallback(
    async (durationSeconds: number) => {
      if (!userIdRef.current) return;
      const durationMinutes = Math.max(1, Math.round(durationSeconds / 60));

      try {
        const res = await fetch("/api/timetable/activity", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            durationMinutes,
            categoryName: "Focus",
            date: formatLocalDate(new Date()),
          }),
        });

        if (res.ok) {
          toast.success(`Logged ${durationMinutes}m focus session!`);
          router.refresh();
        } else {
          toast.error("Could not log focus session.");
        }
      } catch (error) {
        console.error("Failed to log pomodoro activity:", error);
        toast.error("Network error logging focus session.");
      }
    },
    [router]
  );

  const completeTimer = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = null;
    endTimeRef.current = null;
    setRemainingSeconds(0);
    setState("completed");

    if (typeof navigator !== "undefined" && navigator.vibrate) {
      navigator.vibrate([200, 100, 200, 100, 400]);
    }
    playCompletionSound();
    void logCompletedSession(totalSecondsRef.current);

    if (completionResetTimeoutRef.current) {
      clearTimeout(completionResetTimeoutRef.current);
    }
    completionResetTimeoutRef.current = setTimeout(() => {
      setState((prev) => (prev === "completed" ? "idle" : prev));
    }, 3000);
  }, [playCompletionSound, logCompletedSession]);

  const tick = useCallback(() => {
    if (!endTimeRef.current) return;
    const newRemaining = Math.max(0, (endTimeRef.current - Date.now()) / 1000);
    setRemainingSeconds(newRemaining);

    if (newRemaining <= 0.05) {
      completeTimer();
    }
  }, [completeTimer]);

  const handleDurationChange = useCallback(
    (nextHours: number, nextMinutes: number) => {
      setHours(nextHours);
      setMinutes(nextMinutes);
      if (state === "idle") {
        const total = nextHours * 3600 + nextMinutes * 60;
        setTotalSeconds(total);
        setRemainingSeconds(total);
      }
    },
    [state]
  );

  const handleStartPause = useCallback(() => {
    if (state === "idle") {
      const total = hours * 3600 + minutes * 60;
      if (total <= 0) return;
      setTotalSeconds(total);
      setRemainingSeconds(total);
      endTimeRef.current = Date.now() + total * 1000;
      setState("running");
      if (intervalRef.current) clearInterval(intervalRef.current);
      intervalRef.current = setInterval(tick, 100);
    } else if (state === "running") {
      if (endTimeRef.current) {
        setRemainingSeconds(Math.max(0, (endTimeRef.current - Date.now()) / 1000));
      }
      setState("paused");
      if (intervalRef.current) clearInterval(intervalRef.current);
      intervalRef.current = null;
      endTimeRef.current = null;
    } else if (state === "paused") {
      endTimeRef.current = Date.now() + remainingSecondsRef.current * 1000;
      setState("running");
      if (intervalRef.current) clearInterval(intervalRef.current);
      intervalRef.current = setInterval(tick, 100);
    } else if (state === "completed") {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (completionResetTimeoutRef.current) clearTimeout(completionResetTimeoutRef.current);
      intervalRef.current = null;
      endTimeRef.current = null;
      setState("idle");
      const total = hours * 3600 + minutes * 60;
      setTotalSeconds(total);
      setRemainingSeconds(total);
    }
  }, [state, hours, minutes, tick]);

  const handleReset = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (completionResetTimeoutRef.current) clearTimeout(completionResetTimeoutRef.current);
    intervalRef.current = null;
    endTimeRef.current = null;
    setState("idle");
    const total = hours * 3600 + minutes * 60;
    setTotalSeconds(total);
    setRemainingSeconds(total);
  }, [hours, minutes]);

  // Anti-drift sync when tab returns to foreground
  useEffect(() => {
    const handleVisibility = () => {
      if (!document.hidden && state === "running" && endTimeRef.current) {
        const newRemaining = Math.max(0, (endTimeRef.current - Date.now()) / 1000);
        if (newRemaining <= 0.05) {
          completeTimer();
        } else {
          setRemainingSeconds(newRemaining);
        }
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, [state, completeTimer]);

  // Cleanup only when header unmounts
  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (completionResetTimeoutRef.current) clearTimeout(completionResetTimeoutRef.current);
    };
  }, []);

  const showLiveBadge = state === "running" || state === "paused";

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        className={`flex items-center gap-1.5 rounded-full transition-colors focus:outline-none ${
          showLiveBadge
            ? state === "running"
              ? "px-2.5 py-1.5 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 hover:bg-indigo-500/20"
              : "px-2.5 py-1.5 bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 hover:bg-amber-500/20"
            : "p-2 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500"
        }`}
        title="Pomodoro Timer"
      >
        <Timer className="w-5 h-5 shrink-0" />
        {showLiveBadge && (
          <span className="text-xs font-mono font-bold tabular-nums">
            {formatCompactBadge(remainingSeconds)}
          </span>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] p-0 border-none bg-transparent shadow-none">
        <DialogTitle className="sr-only">Pomodoro Timer</DialogTitle>
        <PomodoroTimer
          hours={hours}
          minutes={minutes}
          state={state}
          remainingSeconds={remainingSeconds}
          totalSeconds={totalSeconds}
          onDurationChange={handleDurationChange}
          onStartPause={handleStartPause}
          onReset={handleReset}
        />
      </DialogContent>
    </Dialog>
  );
}
