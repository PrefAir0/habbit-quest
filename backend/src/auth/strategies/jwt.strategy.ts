import {PassportStrategy} from '@nestjs/passport'
import { ExtractJwt, Strategy } from 'passport-jwt'
import { AuthService } from '../auth.service.js'
import { ConfigService } from '@nestjs/config'
import type { JwtoPayLoad } from '../interfaces/jwt.interface.js'

export class JwtStrategy extends PassportStrategy(Strategy){
    constructor(
        private readonly authSertvice: AuthService,
        private readonly configService: ConfigService,
    ){
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: configService.getOrThrow<string>('JWT_SECRET'),
            algorithms: ['HS256']
        })
    }

    validate(payload: JwtoPayLoad){

    }
}