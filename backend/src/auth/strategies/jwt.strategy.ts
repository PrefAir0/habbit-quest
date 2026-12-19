import {PassportStrategy} from '@nestjs/passport'
import {Strategy, ExtractJwt} from 'passport-jwt'
import { AuthService } from '../auth.service.js'
import {ConfigService} from '@nestjs/config'
import type { JwtoPayLoad } from '../interfaces/jwt.interface.js'
import { Injectable } from '@nestjs/common'
import { from } from 'rxjs'

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy){
    constructor(
        private readonly authSertvice: AuthService,
        private readonly configService: ConfigService,
    ){
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: configService.getOrThrow<string>('JWT_SECRET'),
            algorithms: ['HS256'],
        });
    }

    async validate(payload: JwtoPayLoad){
        return await this.authSertvice.validate(payload.id);
    }
}