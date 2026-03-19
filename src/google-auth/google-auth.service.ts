import { Injectable, Logger } from '@nestjs/common'
import { google } from 'googleapis'

@Injectable()
export class GoogleAuthService {
	private sheets
	private readonly logger = new Logger(GoogleAuthService.name)

	constructor() {
		const auth = new google.auth.JWT({
			email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
			key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n'),
			scopes: ['https://www.googleapis.com/auth/spreadsheets']
		})
		this.sheets = google.sheets({ version: 'v4', auth })
	}

	async addRow(url: string, text: string, priority: string) {
		try {
			const range = 'Sheet1!A:E' // лист называется Sheet1
			const values = [
				[new Date().toLocaleString('uk-UA'), priority, url, text]
			]

			await this.sheets.spreadsheets.values.append({
				spreadsheetId: process.env.GOOGLE_SHEET_ID,
				range,
				valueInputOption: 'USER_ENTERED',
				requestBody: { values }
			})
			this.logger.log('✅ Данные успешно записаны в Google Sheets')
		} catch (error) {
			this.logger.error('❌ Ошибка записи в таблицу:', error.message)
		}
	}
}
