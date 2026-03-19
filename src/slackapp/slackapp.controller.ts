import { Controller } from '@nestjs/common';
import { SlackAppService } from './slackapp.service'

@Controller('slackapp')
export class SlackAppController {
	constructor(private readonly slackappService: SlackAppService) {}
}
