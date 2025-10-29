import {Injectable, Signal, signal} from '@angular/core';

@Injectable()
export class RadioButtonsService {
  private readonly value = signal<string | null>(null);

  setValue(value: string | null): void {
    this.value.set(value);
  }

  getValueSignal(): Signal<string | null> {
    return this.value.asReadonly();
  }
}
