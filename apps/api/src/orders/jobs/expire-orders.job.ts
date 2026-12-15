import { Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';

import { OrderExpirationService } from '../order-expiration.service';

/**
 * In-process backstop for orders nobody looks at again. Correctness comes from lazy expiry (before
 * checkout, order listing and tracking); this only releases stock of abandoned orders. It runs every
 * 3 hours, not minutes: each run wakes the serverless database, and a 5-minute schedule kept it
 * awake around the clock (it exhausted Neon's free compute twice, November and December 2026).
 */
@Injectable()
export class ExpireOrdersJob {
  constructor(private readonly expiration: OrderExpirationService) {}

  @Cron(CronExpression.EVERY_3_HOURS, { name: 'expire-orders' })
  async run(): Promise<void> {
    await this.expiration.expireStale();
  }
}
