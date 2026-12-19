import { createParamDecorator, ExecutionContext, UnauthorizedException} from "@nestjs/common";
import { User } from "@prisma/client";
import { Request } from "express";
import { LoginDto } from "../dto/login.dto.js";

export const Authorized = createParamDecorator(
    (data: keyof User, ctx: ExecutionContext) =>{
        
        const request = ctx.switchToHttp().getRequest<Request & {user?: User}>();

        const user = request.user

        if (!user) throw new UnauthorizedException();
        
        return data ? user[data]: user;
        
    },
)
