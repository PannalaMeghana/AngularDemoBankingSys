import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComponentAccounts } from './component-accounts';

describe('ComponentAccounts', () => {
  let component: ComponentAccounts;
  let fixture: ComponentFixture<ComponentAccounts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComponentAccounts]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComponentAccounts);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
