import { ConfigService } from "@nestjs/config";

export const isDev = (ConfigService: ConfigService) => ConfigService.getOrThrow('NODE_ENV') == 'development'