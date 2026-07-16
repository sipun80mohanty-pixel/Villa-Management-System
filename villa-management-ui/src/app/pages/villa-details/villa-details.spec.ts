import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VillaDetails } from './villa-details';

describe('VillaDetails', () => {
  let component: VillaDetails;
  let fixture: ComponentFixture<VillaDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VillaDetails],
    }).compileComponents();

    fixture = TestBed.createComponent(VillaDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
