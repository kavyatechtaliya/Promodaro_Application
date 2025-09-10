import { Injectable } from '@nestjs/common';
import { promises } from 'dns';

@Injectable()
export class AuthService {
  register(): { msg: string } | PromiseLike<{ msg: string }> {
    return {msg : "user registered Sucessfully"}
    }
}
