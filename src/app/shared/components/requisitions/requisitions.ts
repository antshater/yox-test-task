import {Component, computed, inject, OnInit} from '@angular/core';
import {DashboardService} from '../../services/dashboard.service';
import {ResourceLoaderError} from '../resource-loader/resource-loader-error/resource-loader-error';
import {NgxSkeletonLoaderComponent} from 'ngx-skeleton-loader';
import {RadioButtons} from '../radio-buttons/radio-buttons';
import {RadioButton} from '../radio-buttons/radio-button/radio-button';
import {FormBuilder, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {MatOption, MatSelect} from '@angular/material/select';
import {Requisition} from '../../interfaces/requisition';
import {RequisitionsFiltersForm} from './requisitions-filters-form';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow, MatHeaderRowDef, MatRow, MatRowDef,
  MatTable
} from '@angular/material/table';
import {combineLatest, map, Observable, startWith} from 'rxjs';
import {toObservable} from '@angular/core/rxjs-interop';
import {AsyncPipe} from '@angular/common';
import {MatSlideToggle} from '@angular/material/slide-toggle';
import {MatIcon} from '@angular/material/icon';

@Component({
  selector: 'app-requisitions',
  imports: [
    ResourceLoaderError,
    NgxSkeletonLoaderComponent,
    RadioButtons,
    RadioButton,
    ReactiveFormsModule,
    MatSelect,
    MatOption,
    MatTable,
    MatColumnDef,
    MatHeaderCellDef,
    MatHeaderCell,
    MatCell,
    MatCellDef,
    AsyncPipe,
    MatHeaderRow,
    MatHeaderRowDef,
    MatRow,
    MatRowDef,
    MatSlideToggle,
    MatIcon,
  ],
  templateUrl: './requisitions.html',
  styleUrl: './requisitions.scss',
})
export class Requisitions implements OnInit {
  private readonly dashBoardService = inject(DashboardService);
  private readonly formBuilder = inject(FormBuilder);
  readonly resource = this.dashBoardService.requisitions();
  readonly locations = computed(() => this.uniqueValues(requisition => requisition.workPlace.location));
  readonly roles = computed(() => this.uniqueValues(requisition => requisition.role));
  readonly workPlaces = computed(() => this.uniqueValues(requisition => requisition.workPlace.place));
  readonly dropdownFilters = [
    {
      placeholder: 'All Locations',
      items: this.locations,
      controlName: 'location'
    },
    {
      placeholder: 'All Roles',
      items: this.roles,
      controlName: 'role'
    },
    {
      placeholder: 'All Workplaces',
      items: this.workPlaces,
      controlName: 'workPlace'
    }
  ];
  readonly tableColumns = ['active', 'role', 'workPlace', 'shifts'];
  private readonly data$ = toObservable(this.resource.value);

  filteredData$: Observable<Requisition[]>;
  formGroup: FormGroup<RequisitionsFiltersForm>;


  ngOnInit(): void {
    this.formGroup = this.formBuilder.group({
      status: 'active',
      location: null,
      role: null,
      workPlace: null,
    }) as FormGroup<RequisitionsFiltersForm>;

    this.filteredData$ = combineLatest([
      this.formGroup.valueChanges.pipe(startWith(this.formGroup.value)),
      this.data$,
    ]).pipe(map(([filters, data]) => {
      const filterActive = filters.status === 'active';
      const compareFilter = (filterValue: string | null | undefined, value: string) => !filterValue || filterValue === value;
      return data?.filter(item => {
        return item.active === filterActive &&
          compareFilter(filters.location, item.workPlace.location) &&
          compareFilter(filters.role, item.role) &&
          compareFilter(filters.workPlace, item.workPlace.place);
      }) || [];
    }))
  }

  retry(): void {
    this.resource.reload();
  }

  private uniqueValues(fn: (requisition: Requisition) => string): string[] {
    return [...new Set(this.resource.value()?.map(fn) || [])];
  }
}
