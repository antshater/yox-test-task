import {FormControl} from '@angular/forms';

export interface RequisitionsFiltersForm {
  status: FormControl<string | null>;
  location: FormControl<string | null>;
  role: FormControl<string | null>;
  workPlace: FormControl<string | null>;
}
