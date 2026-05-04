"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Bell, Volume2 } from "lucide-react";

type LatestReservation = {
  id: number;
  guest_name: string;
  room_title?: string | null;
};

type ReservationFeed = {
  count: number;
  latest: LatestReservation | null;
};

export function ReservationNotifier({ initialLatestId, initialCount }: { initialLatestId: number | null; initialCount: number }) {
  const router = useRouter();
  const latestIdRef = useRef(initialLatestId ?? 0);
  const countRef = useRef(initialCount);
  const audioRef = useRef<AudioContext | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [soundReady, setSoundReady] = useState(false);
  const [permission, setPermission] = useState<NotificationPermission>("default");

  useEffect(() => {
    setPermission("Notification" in window ? Notification.permission : "denied");
    setEnabled(window.localStorage.getItem("reservation-notifications") === "on");
  }, []);

  useEffect(() => {
    const poll = async () => {
      const response = await fetch("/api/admin/reservations", { cache: "no-store" });
      if (!response.ok) return;

      const feed = (await response.json()) as ReservationFeed;
      const nextLatestId = feed.latest?.id ?? 0;
      const hasNewReservation = nextLatestId > latestIdRef.current;
      const hasCountChanged = feed.count !== countRef.current;

      if (hasNewReservation) {
        latestIdRef.current = nextLatestId;
        notify(feed.latest);
      }

      if (hasNewReservation || hasCountChanged) {
        countRef.current = feed.count;
        router.refresh();
      }
    };

    const interval = window.setInterval(() => {
      void poll();
    }, 8000);

    return () => window.clearInterval(interval);
  }, [enabled, router]);

  async function enableNotifications() {
    window.localStorage.setItem("reservation-notifications", "on");
    setEnabled(true);

    if ("Notification" in window && Notification.permission === "default") {
      setPermission(await Notification.requestPermission());
    } else if ("Notification" in window) {
      setPermission(Notification.permission);
    }

    audioRef.current = audioRef.current ?? new AudioContext();
    await audioRef.current.resume();
    setSoundReady(true);
    playSound();
  }

  function playSound() {
    const context = audioRef.current;
    if (!context) return;

    const notes = [
      { start: 0, frequency: 880 },
      { start: 0.32, frequency: 1046 },
      { start: 0.64, frequency: 880 },
      { start: 1.1, frequency: 1046 },
      { start: 1.42, frequency: 1318 },
      { start: 1.74, frequency: 1046 }
    ];

    notes.forEach(({ start, frequency }) => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      const startsAt = context.currentTime + start;
      const endsAt = startsAt + 0.26;

      oscillator.type = "square";
      oscillator.frequency.setValueAtTime(frequency, startsAt);
      gain.gain.setValueAtTime(0.0001, startsAt);
      gain.gain.exponentialRampToValueAtTime(0.45, startsAt + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, endsAt);
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start(startsAt);
      oscillator.stop(endsAt);
    });
  }

  function notify(latest: LatestReservation | null) {
    if (!enabled || !latest) return;

    playSound();

    if ("Notification" in window && Notification.permission === "granted") {
      new Notification("Yeni rezervasyon geldi", {
        body: `${latest.guest_name}${latest.room_title ? ` - ${latest.room_title}` : ""}`,
        tag: `reservation-${latest.id}`
      });
    }
  }

  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-surface-container-high bg-surface-container-low px-4 py-3">
      <div className="flex items-center gap-3 text-sm text-on-surface-variant">
        <Bell size={18} className="text-primary" />
        <span>
          {enabled && soundReady
            ? "Yeni rezervasyonlar sesli takip ediliyor."
            : enabled
              ? "Bildirim izni açık, ses için butona basın."
              : "Yeni rezervasyon sesi ve bildirimi kapalı."}
        </span>
      </div>
      <button
        type="button"
        onClick={enableNotifications}
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary-container px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary"
      >
        <Volume2 size={16} />
        {enabled && permission === "granted" && soundReady ? "Bildirimler Açık" : enabled ? "Sesi Aç" : "Bildirimleri Aç"}
      </button>
    </div>
  );
}
