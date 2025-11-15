
import { useState, useCallback, useEffect } from 'react';
import { Signal, SignalAction, RiskLevel, TrendDirection, Strategy, Timeframe } from '../types';
import { SUPPORTED_ASSETS, TIME_FRAMES } from '../constants';

const getRandomElement = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

const generateRandomSignal = (): Signal => {
  const symbol = getRandomElement(SUPPORTED_ASSETS);
  const action = getRandomElement(Object.values(SignalAction));
  const timeframe = getRandomElement(TIME_FRAMES);
  const strategy = getRandomElement(Object.values(Strategy));
  
  const basePrice = Math.random() * 50000 + 10000; // Mock price for BTC-like assets
  const entry_price = parseFloat(basePrice.toFixed(2));
  const priceFluctuation = entry_price * 0.02;

  const stop_loss = action === SignalAction.BUY 
    ? parseFloat((entry_price - priceFluctuation).toFixed(2))
    : parseFloat((entry_price + priceFluctuation).toFixed(2));
  
  const take_profit = action === SignalAction.BUY 
    ? parseFloat((entry_price + priceFluctuation * 1.5).toFixed(2))
    : parseFloat((entry_price - priceFluctuation * 1.5).toFixed(2));

  const risk_level = getRandomElement(Object.values(RiskLevel));
  const trend_direction = getRandomElement(Object.values(TrendDirection));
  
  const alerts: ( 'Breakout' | 'Breakdown' | 'Reversal' | null)[] = ['Breakout', 'Breakdown', 'Reversal', null];


  return {
    id: `sig_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
    action,
    symbol,
    entry_price: entry_price.toString(),
    stop_loss: stop_loss.toString(),
    take_profit: take_profit.toString(),
    confidence: `${Math.floor(Math.random() * 40) + 60}%`,
    risk_level,
    nobitex_payload: {
      type: 'limit',
      price: entry_price.toString(),
      amount: (Math.random() * 0.5 + 0.01).toFixed(5),
      side: action === SignalAction.BUY ? 'buy' : 'sell',
    },
    timestamp: Date.now(),
    strategy,
    timeframe,
    trend_direction,
    reasoning: `Signal generated based on ${strategy} on the ${timeframe} timeframe. Detected significant volume pressure.`,
    momentum: getRandomElement(['Strong', 'Weak', 'Neutral']),
    alert: getRandomElement(alerts),
  };
};

const useMockTradingData = (initialCount = 0) => {
  const [signals, setSignals] = useState<Signal[]>([]);

  useEffect(() => {
    const initialSignals = Array.from({ length: initialCount }, generateRandomSignal);
    setSignals(initialSignals);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const addSignal = useCallback(() => {
    setSignals(prevSignals => [generateRandomSignal(), ...prevSignals]);
  }, []);

  const clearSignals = useCallback(() => {
    setSignals([]);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      // Don't add signals automatically unless desired.
      // addSignal();
    }, 15000); // Add a new signal every 15 seconds
    return () => clearInterval(interval);
  }, [addSignal]);


  return { signals, addSignal, clearSignals };
};

export default useMockTradingData;
