import type { JwtModuleOptions } from "@nestjs/jwt";
import { ConfigService } from "@nestjs/config";

export async function getJwtConfig(ConfigService: ConfigService): Promise<JwtModuleOptions> {
    return{
        secret: ConfigService.getOrThrow<string>('JWT_SECRET'),
        signOptions: {
            algorithm: "HS256",           
        },
        verifyOptions: {
            algorithms: ['HS256'],
            ignoreExpiration: false
        }
    };

}