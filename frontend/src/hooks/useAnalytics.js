import { useEffect, useMemo, useState } from "react";
import { api } from "../services/api";

export default function useAnalytics({ pollMs = 15000 } = {}) {
  const [fees, setFees] = useState({ labels: ["Paid", "Pending"], values: [0, 0] });
  const [roomOccupancy, setRoomOccupancy] = useState({
    totalRooms: 0,
    totalCapacity: 0,
    occupiedSeats: 0,
    occupancyPercent: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function load() {
    setError("");
    try {
      const [feesRes, occRes] = await Promise.all([
        api.get("/api/analytics/fees"),
        api.get("/api/analytics/room-occupancy"),
      ]);
      setFees(feesRes.data?.data || feesRes.data || fees);
      setRoomOccupancy(occRes.data?.data || occRes.data || roomOccupancy);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to load analytics");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let mounted = true;
    (async () => {
      await load();
      if (!mounted) return;
    })();

    const id = setInterval(() => {
      if (mounted) load();
    }, pollMs);

    return () => {
      mounted = false;
      clearInterval(id);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pollMs]);

  return useMemo(
    () => ({ fees, roomOccupancy, loading, error, reload: load }),
    [fees, roomOccupancy, loading, error]
  );
}

