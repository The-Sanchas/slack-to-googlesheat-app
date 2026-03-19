import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { SlackAppModule } from './slackapp/slackapp.module'
import { GoogleAuthModule } from './google-auth/google-auth.module';

@Module({
	imports: [
		ConfigModule.forRoot({ isGlobal: true }),
		SlackAppModule,
		GoogleAuthModule
	]
})
export class AppModule {}
