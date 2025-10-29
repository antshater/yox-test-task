import {Component, DestroyRef, forwardRef, inject, OnInit} from '@angular/core';
import {ControlValueAccessor, NG_VALUE_ACCESSOR} from '@angular/forms';
import {RadioButtonsService} from './radio-buttons.service';
import {takeUntilDestroyed, toObservable} from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-radio-buttons',
  imports: [],
  templateUrl: './radio-buttons.html',
  styleUrl: './radio-buttons.scss',
  providers: [
    {provide: NG_VALUE_ACCESSOR, multi: true, useExisting: forwardRef(() => RadioButtons)},
    RadioButtonsService
  ]
})
export class RadioButtons implements ControlValueAccessor, OnInit {

  private readonly radioButtonsService = inject(RadioButtonsService);
  private readonly destroyRef = inject(DestroyRef);
  private value$ = toObservable(this.radioButtonsService.getValueSignal());

  ngOnInit() {
    this.value$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(value => this.onChange(value));
  }

  writeValue(value: string | null): void {
    this.radioButtonsService.setValue(value);
  }

  registerOnChange(fn: (data: string | null) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: unknown): void {
  }

  setDisabledState?(isDisabled: boolean): void {
  }

  private onChange(data: string | null): void {

  }
}
