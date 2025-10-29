import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'numberDisplay',
})
export class NumberDisplayPipe implements PipeTransform {

  transform(value: number): string {
    return value < 1000 ? value.toString() : `${Math.round(value / 100) / 10}<span class="suffix" >K</span>`;
  }

}
