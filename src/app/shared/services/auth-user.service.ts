import { Injectable } from '@angular/core';
import {httpResource, HttpResourceRef} from '@angular/common/http';
import {AuthUser} from '../interfaces/auth-user';
import * as z from 'zod';

const authUserSchema = z.object({
  name: z.string(),
  company: z.object({
    logo: z.string(),
    name: z.string(),
    branch: z.string(),
  })
});

@Injectable({
  providedIn: 'root'
})
export class AuthUserService {

  private authUserResource = httpResource(() => '/api/auth-user.json', {parse: authUserSchema.parse});

  authUser(): HttpResourceRef<AuthUser | undefined> {
    return this.authUserResource;
  }
}
