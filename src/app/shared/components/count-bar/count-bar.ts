import {Component, computed, input} from '@angular/core';

@Component({
  selector: 'app-count-bar',
  imports: [],
  templateUrl: './count-bar.html',
  styleUrl: './count-bar.scss',
})
export class CountBar {
  readonly start = input.required<number>();
  readonly end = input.required<number>();
  readonly value = input.required<number>();
  readonly bars = computed(() =>
    Array.from({ length: this.end() - this.start() })
      .map((item, index) =>
        ({filled: index < this.value() - this.start()}))
  );
}
