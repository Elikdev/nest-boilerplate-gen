import { Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';

@Injectable()
export class TasksService {
  @Cron(CronExpression.EVERY_MINUTE)
  handleEveryMinute() {
    console.log('Running cron job every minute');
    // Add your cron job logic here
  }

  @Cron('0 0 * * *') // Daily at midnight
  handleDailyJob() {
    console.log('Running daily job at midnight');
    // Add your daily job logic here
  }

  @Cron(CronExpression.EVERY_HOUR)
  handleEveryHour() {
    console.log('Running hourly job');
    // Add your hourly job logic here
  }

  // Custom cron expression example
  @Cron('0 9 * * 1-5') // Every weekday at 9 AM
  handleWeekdayMorning() {
    console.log('Running weekday morning job at 9 AM');
    // Add your weekday morning job logic here
  }
}
