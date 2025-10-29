import {HttpErrorResponse, HttpInterceptorFn} from '@angular/common/http';
import {switchMap, throwError, timer} from 'rxjs';

export const mockInterceptor: HttpInterceptorFn = (req, next) => {
  const testConfig = [
    {
      url: '/api/auth-user.json',
      delay: 1000,
      success: true,
    },
    {
      url: '/api/candidates-summary.json',
      delay: 1000,
      success: true,
    },
    {
      url: '/api/requisitions.json',
      delay: 1000,
      success: true,
    },
    {
      url: '/api/work-places.json',
      delay: 1000,
      success: true,
    },
  ];

  const config = testConfig.find(item => item.url === req.url) || {delay: 0, success: true}

  return timer(config.delay).pipe(switchMap(() => {
    if (config.success) {
      return next(req)
    }

    return throwError(() =>
      new HttpErrorResponse({
        status: 500,
        statusText: 'Simulated Server Error',
        url: req.url,
        error: { message: 'Server simulation failed' },
      })
    );
  }));
};
