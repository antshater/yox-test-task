import {Component, output} from '@angular/core';
import {MatIcon} from '@angular/material/icon';
import {MatTooltip} from '@angular/material/tooltip';

@Component({
  selector: 'app-resource-loader-error',
  imports: [
    MatIcon,
    MatTooltip
  ],
  templateUrl: './resource-loader-error.html',
  styleUrl: './resource-loader-error.scss',
})
export class ResourceLoaderError {
  readonly retry = output<void>();

  onRetry(): void {
    this.retry.emit();
  }
}
