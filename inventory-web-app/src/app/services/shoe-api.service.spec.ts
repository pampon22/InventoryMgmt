import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { ShoeApiService } from './shoe-api.service';

describe('ShoeApiService', () => {
  let service: ShoeApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(ShoeApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
