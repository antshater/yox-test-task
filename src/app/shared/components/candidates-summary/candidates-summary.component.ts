import {Component, inject} from '@angular/core';
import {DashboardService} from '../../services/dashboard.service';
import {ResourceLoader} from '../resource-loader/resource-loader.directive';
import {MatCard, MatCardTitle} from '@angular/material/card';
import {CandidateSummaryPeriod} from '../../interfaces/candidates-summary';
import {NumberDisplayPipe} from '../../pipes/number-display-pipe';
import {CandidateSummaryLabels} from './candidate-summary-labels';

@Component({
  selector: 'app-candidates-summary',
  imports: [
    ResourceLoader,
    MatCard,
    MatCardTitle,
    NumberDisplayPipe,
  ],
  templateUrl: './candidates-summary.component.html',
  styleUrl: './candidates-summary.component.scss',
})
export class CandidatesSummary {
  private readonly dashBoardService = inject(DashboardService);
  readonly candidatesSummary = this.dashBoardService.candidatesSummary();
  readonly summaryLabels: CandidateSummaryLabels = {
    [CandidateSummaryPeriod.today]: {pane: 'Today', compare: 'yesterday'},
    [CandidateSummaryPeriod.yesterday]: {pane: 'Yesterday', compare: 'day before' },
    [CandidateSummaryPeriod.lastWeek]: {pane: 'Last 7 days'},
    [CandidateSummaryPeriod.lastMonth]: {pane: 'Last month'},
    [CandidateSummaryPeriod.allTime]: {pane: 'All time'},
  }
}
