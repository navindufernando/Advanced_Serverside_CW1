import cron from 'node-cron';
import biddingService from '../services/BiddingService.js';
import profileRepository from '../repositories/ProfileRepository.js';
import config from '../config/app.js';

export function initCronJobs() {
 
  cron.schedule('0 0 * * *', async () => {
    console.log('[CRON] Running midnight winner selection...');
    try {
      const result = await biddingService.selectDailyWinner();
      if (result) {
        console.log(`[CRON] Winner selected: User ${result.winner.user_id} for ${result.date}`);
      } else {
        console.log('[CRON] No bids found for today.');
      }
    } catch (error) {
      console.error('[CRON] Error in winner selection:', error.message);
    }
  }, {
    timezone: 'Asia/Colombo'
  });

  cron.schedule('0 0 1 * *', async () => {
    console.log('[CRON] Resetting monthly appearance counts...');
    try {
      await profileRepository.resetMonthlyAppearanceCounts();
      console.log('[CRON] Monthly counts reset successfully.');
    } catch (error) {
      console.error('[CRON] Error resetting monthly counts:', error.message);
    }
  });

  console.log('[CRON] Scheduled jobs initialised:');
  console.log('  - Bidding closes at 6 PM daily (enforced in BiddingService)');
  console.log('  - Winner selection at midnight daily');
  console.log('  - Monthly appearance reset on 1st of each month');
}
