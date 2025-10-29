import {Component, computed, effect, HostBinding, HostListener, inject, input} from '@angular/core';
import {RadioButtonsService} from '../radio-buttons.service';
import {MatButton} from '@angular/material/button';

@Component({
  selector: 'app-radio-button',
  imports: [
    MatButton
  ],
  templateUrl: './radio-button.html',
  styleUrl: './radio-button.scss',
})
export class RadioButton {
  private readonly radioButtonsService = inject(RadioButtonsService);

  readonly value = input.required<string>();
  readonly active = computed(() => this.value() === this.radioButtonsService.getValueSignal()());

  @HostBinding('class.active') activeClass: boolean;

  constructor() {
    effect(() => {
      this.activeClass = this.active();
    });
  }

  @HostListener('click') click() {
    this.radioButtonsService.setValue(this.value());
  }
}
