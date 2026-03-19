export interface ParsedSlackMessage {
	link: string
	cleanText: string
	priority: string
}

export function parseSlackMessage(rawText: string): ParsedSlackMessage {
	// 1. Извлекаем ссылку в формате Slack <https://...>
	// Используем группу захвата [1], чтобы получить только URL внутри скобок
	const slackUrlRegex = /<(https?:\/\/[^>|]+)(?:\|[^>]+)?>/
	const urlMatch = rawText.match(slackUrlRegex)
	const link = urlMatch ? urlMatch[1].trim() : ''

	// 2. Извлекаем приоритет (например: Приоритет Высокий)
	const priorityMatch = rawText.match(/Приоритет\s+([^\n\r\t]+)/i)
	const priority = priorityMatch ? priorityMatch[1].trim() : 'Не указан'

	// 3. Очищаем текст
	const cleanText = rawText
		// Убираем конструкцию ссылки целиком <https://...>
		.replace(/<https?:\/\/[^>]+>/g, '')
		// Убираем упоминания пользователей/ботов <@U12345>
		.replace(/<@U[A-Z0-9]+>/g, '')
		// Убираем строку с приоритетом
		.replace(/Приоритет\s+[^\n\r\t]+/i, '')
		// Убираем лишние переносы строк и пробелы по краям
		.trim()

	return {
		link,
		cleanText,
		priority
	}
}
