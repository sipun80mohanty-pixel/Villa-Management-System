import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VillaForm } from './villa-form';

describe('VillaForm', () => {
  let component: VillaForm;
  let fixture: ComponentFixture<VillaForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VillaForm],
    }).compileComponents();

    fixture = TestBed.createComponent(VillaForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
