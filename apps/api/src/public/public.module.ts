import { Module } from '@nestjs/common';

import { OrdersModule } from '../orders/orders.module';
import { PublicOrdersController } from './public-orders.controller';
import { PublicStoreService } from './public-store.service';
import { PublicStoresController } from './public-stores.controller';

@Module({
  imports: [OrdersModule],
  controllers: [PublicStoresController, PublicOrdersController],
  providers: [PublicStoreService],
})
export class PublicModule {}
