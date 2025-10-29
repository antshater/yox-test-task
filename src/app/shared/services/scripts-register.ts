import {Injectable} from '@angular/core';
import {Observable, Subject} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ScriptsRegister {
  private loaders: {[index: string]: Observable<boolean>} = {};
  addScript(src: string): Observable<boolean> {
    if (!this.loaders[src]) {
      const script = document.createElement('script');
      script.src = src;
      script.async = true;
      script.defer = true;
      const subject$ = new Subject<boolean>();
      this.loaders[src] = subject$;
      script.onload = () => {
        subject$.next(true);
        subject$.complete();
        console.log('onload');
      }

      script.onerror = () => {
        subject$.next(false);
        subject$.complete();
      }
      document.body.appendChild(script);
    }

    return this.loaders[src];
  }
}
