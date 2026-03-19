import {
	Injectable,
	OnModuleInit,
	Logger,
	OnModuleDestroy
} from '@nestjs/common'
import App from '@slack/bolt'
import { parseSlackMessage } from '../utils/message-text.utils'
import { GoogleAuthService } from '../google-auth/google-auth.service'
import { GenericMessageEvent } from '@slack/types'

@Injectable()
export class SlackAppService implements OnModuleInit, OnModuleDestroy {
	private readonly logger = new Logger(SlackAppService.name)
	private slackApp: App

	constructor(private readonly googleAuthService: GoogleAuthService) {
		this.slackApp = new App({
			token: process.env.SLACK_BOT_TOKEN,
			signingSecret: process.env.SLACK_SIGNING_SECRET,
			appToken: process.env.SLACK_APP_TOKEN,
			socketMode: true
		})
	}

	async onModuleInit() {

		// Слушаем все сообщения в каналах, где есть бот
		this.slackApp.message(async ({ message}) => {
			const msg = message as GenericMessageEvent

			if(msg.text && !msg.subtype) {
				const { link, cleanText, priority } = parseSlackMessage(msg.text)

				if(link) {
					await this.googleAuthService.addRow(link, cleanText, priority)
				}
			}

		})

		try {
			await this.slackApp.start()
			this.logger.log('🚀 Slack Bolt app успешно запущен в Socket Mode')
		} catch (error) {
			this.logger.error('Ошибка запуска Slack Bolt:', error)
		}
	}

	// private async handelMessage(text: string) {
	// 	const { link, cleanText } = parseSlackMessage(text)
	//
	// 	console.log(`urlTask - ${link}`, `RegularText - ${cleanText}`)
	// }

	async onModuleDestroy() {
		this.logger.log('🛑 Бот отключен')
		await this.slackApp.stop()
	}
}
