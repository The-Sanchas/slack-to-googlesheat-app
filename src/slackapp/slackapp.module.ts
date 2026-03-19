import { Module } from '@nestjs/common';
import { SlackAppService } from './slackapp.service'
import { GoogleAuthModule } from '../google-auth/google-auth.module'
import { GoogleAuthService } from '../google-auth/google-auth.service'

@Module({
	imports: [GoogleAuthModule],
	providers: [SlackAppService, GoogleAuthService]
})
export class SlackAppModule {}
