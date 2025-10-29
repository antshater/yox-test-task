import {Component, inject} from '@angular/core';
import {AuthUserService} from '../shared/services/auth-user.service';
import {ResourceLoader} from '../shared/components/resource-loader/resource-loader.directive';
import {MatIcon} from '@angular/material/icon';

@Component({
  selector: 'app-header',
  imports: [
    ResourceLoader,
    MatIcon,
  ],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  private readonly authUserService = inject(AuthUserService);
  readonly authUserResource = this.authUserService.authUser();

}
