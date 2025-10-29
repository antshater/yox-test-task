import {Component, inject} from '@angular/core';
import {ResourceLoader} from '../../shared/components/resource-loader/resource-loader.directive';
import {AuthUserService} from '../../shared/services/auth-user.service';
import {CandidatesSummary} from '../../shared/components/candidates-summary/candidates-summary.component';
import {Requisitions} from '../../shared/components/requisitions/requisitions';
import {MatIcon} from '@angular/material/icon';
import {WorkplacesMap} from '../../shared/components/workplaces-map/workplaces-map';

@Component({
  selector: 'app-dashboard',
  imports: [
    ResourceLoader,
    CandidatesSummary,
    Requisitions,
    MatIcon,
    WorkplacesMap
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  readonly authUserResource = inject(AuthUserService).authUser();
}
