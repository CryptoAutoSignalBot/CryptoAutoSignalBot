
import { Signal, SignalAction } from '../types';

/**
 * Mocks a call to the Gemini API to get an analysis of a trading signal.
 * @param signal The trading signal to analyze.
 * @returns A promise that resolves with a string containing the AI analysis.
 */
export const getSignalAnalysis = (signal: Signal): Promise<string> => {
  return new Promise(resolve => {
    setTimeout(() => {
      const actionText = signal.action === SignalAction.BUY ? 'buying' : 'selling';
      const trendText = signal.trend_direction.toLowerCase();
      const confidenceNum = parseInt(signal.confidence, 10);
      let confidenceQualifier = 'moderate';
      if (confidenceNum > 80) confidenceQualifier = 'strong';
      if (confidenceNum < 65) confidenceQualifier = 'cautious';

      const analysis = `
        This ${signal.action} signal for ${signal.symbol} is based on the ${signal.strategy} strategy on the ${signal.timeframe} chart.
        The current trend is ${trendText}, which supports this move.
        The ${confidenceQualifier} confidence level of ${signal.confidence} suggests a reasonable probability of success.
        Key levels to watch are the stop-loss at ${signal.stop_loss} and take-profit at ${signal.take_profit}.
        The market risk is currently rated as ${signal.risk_level}, so appropriate position sizing is crucial.
        ${signal.alert ? `An additional alert for a potential ${signal.alert.toLowerCase()} has been flagged, adding weight to this signal.` : ''}
      `.trim().replace(/\s+/g, ' ');
      
      resolve(analysis);
    }, 1000 + Math.random() * 1000); // Simulate network delay
  });
};
