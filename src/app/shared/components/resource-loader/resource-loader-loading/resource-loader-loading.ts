import {Component, computed, input} from '@angular/core';
import {NgxSkeletonLoaderComponent, NgxSkeletonLoaderConfigTheme} from 'ngx-skeleton-loader';

@Component({
  selector: 'app-resource-loader-loading',
  imports: [
    NgxSkeletonLoaderComponent
  ],
  templateUrl: './resource-loader-loading.html',
  styleUrl: './resource-loader-loading.scss',
})
export class ResourceLoaderLoading {
  readonly loaderTheme = input<NgxSkeletonLoaderConfigTheme>({})
  readonly count = input<number>(1);
  readonly defaultTheme: NgxSkeletonLoaderConfigTheme = {width: '100%', margin: 0, height: '100%', borderRadius: '20px'};
  readonly theme = computed(() => ({...this.defaultTheme, ...this.loaderTheme()}))
}
