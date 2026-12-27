import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { LoadingService } from '../services/loading/loading.service';
import { loadingInterceptor } from './loadingInterceptor';

describe('loadingInterceptor', () => {
  let http: HttpClient;
  let httpTesting: HttpTestingController;
  let loading: LoadingService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([loadingInterceptor])),
        provideHttpClientTesting()
      ]
    });

    http = TestBed.inject(HttpClient);
    httpTesting = TestBed.inject(HttpTestingController);
    loading = TestBed.inject(LoadingService);
  });

  afterEach(() => httpTesting.verify());

  it('keeps the spinner visible until all concurrent requests finish', () => {
    http.get('/api/one').subscribe();
    http.get('/api/two').subscribe();

    expect(loading.loading()).toBeTrue();

    httpTesting.expectOne('/api/one').flush({});
    expect(loading.loading()).toBeTrue();

    httpTesting.expectOne('/api/two').flush({});
    expect(loading.loading()).toBeFalse();
  });

  it('hides the spinner after a request fails', () => {
    http.get('/api/failure').subscribe({ error: () => undefined });

    httpTesting.expectOne('/api/failure').flush('failure', {
      status: 500,
      statusText: 'Server Error'
    });

    expect(loading.loading()).toBeFalse();
  });
});
