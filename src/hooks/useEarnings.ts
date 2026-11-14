import { useState, useEffect, useCallback } from 'react';
import { OrderRecord, PayoutRecord } from '../types/schema';
import { DataService } from '../services/dataService';

export const useEarnings = () => {
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [payouts, setPayouts] = useState<PayoutRecord[]>([]);
  const [summary, setSummary] = useState({
    availableBalanceINR: 84250,
    pendingPayoutsINR: 6400,
    lifetimeEarningsINR: 312800,
    grossRevenueINR: 105312,
    platformFeeINR: 21062
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const [ordList, payList, sum] = await Promise.all([
        DataService.getOrders(),
        DataService.getPayouts(),
        DataService.getFinancialSummary()
      ]);
      setOrders(ordList);
      setPayouts(payList);
      setSummary(sum);
    } catch (err: any) {
      setError(err?.message || 'Failed to load earnings ledger');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const requestPayout = async (amountINR: number, upiId: string) => {
    const newPayout = await DataService.requestPayout(amountINR, upiId);
    await fetchData();
    return newPayout;
  };

  return {
    orders,
    payouts,
    summary,
    loading,
    error,
    refresh: fetchData,
    requestPayout
  };
};
