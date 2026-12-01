import { Module } from '@nestjs/common';

import { AuthModule } from '../auth/auth.module';
import { InvitationsService } from './invitations.service';
import { MembershipsController } from './memberships.controller';
import { MembershipsService } from './memberships.service';
import { PublicInvitationsController } from './public-invitations.controller';

@Module({
  imports: [AuthModule],
  controllers: [MembershipsController, PublicInvitationsController],
  providers: [MembershipsService, InvitationsService],
  exports: [MembershipsService, InvitationsService],
})
export class MembershipsModule {}
