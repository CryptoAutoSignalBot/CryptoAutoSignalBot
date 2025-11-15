
export enum SignalAction {
  BUY = 'BUY',
  SELL = 'SELL',
}

export enum RiskLevel {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High',
  EXTREME = 'Extreme',
}

export enum TrendDirection {
  UP = 'Upward',
  DOWN = 'Downward',
  SIDEWAYS = 'Sideways',
}

export enum Timeframe {
  T_1M = '1m',
  T_5M = '5m',
  T_15M = '15m',
  T_1H = '1h',
}

export enum Strategy {
  SCALPING = 'Scalping (EMA Cross)',
  SWING = 'Swing (SMA Cross)',
  BREAKOUT = 'Breakout (Bollinger)',
  TREND = 'Trend Following (ADX)',
  REVERSAL = 'Reversal (Divergence)',
}

export interface NobitexPayload {
  type: 'limit' | 'market';
  price: string;
  amount: string;
  side: 'buy' | 'sell';
}

export interface Signal {
  id: string;
  action: SignalAction;
  symbol: string;
  entry_price: string;
  stop_loss: string;
  take_profit: string;
  confidence: string; // e.g., "85%"
  risk_level: RiskLevel;
  nobitex_payload: NobitexPayload;
  timestamp: number;
  strategy: Strategy;
  timeframe: Timeframe;
  trend_direction: TrendDirection;
  reasoning: string;
  momentum: 'Strong' | 'Weak' | 'Neutral';
  alert: 'Breakout' | 'Breakdown' | 'Reversal' | null;
}
