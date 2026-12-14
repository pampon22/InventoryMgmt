import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { WarehouseApiService } from './warehouse-api.service';

describe('WarehouseApiService', () => {
  let service: WarehouseApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(WarehouseApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
