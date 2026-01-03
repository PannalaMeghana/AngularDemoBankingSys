import { TestBed } from '@angular/core/testing';

import { ServiceAccounts } from './service-accounts';

describe('ServiceAccounts', () => {
  let service: ServiceAccounts;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServiceAccounts);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
