import { Module } from '@nestjs/common';
import { SlackAppService } from './slackapp.service'
import { SlackAppController } from './slackapp.controller'
import { GoogleAuthModule } from '../google-auth/google-auth.module'
import { GoogleAuthService } from '../google-auth/google-auth.service'

@Module({
	imports: [GoogleAuthModule],
	controllers: [SlackAppController],
	providers: [SlackAppService, GoogleAuthService]
})
export class SlackAppModule {}
