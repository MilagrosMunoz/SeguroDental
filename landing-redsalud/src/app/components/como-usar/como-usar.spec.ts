import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComoUsar } from './como-usar';

describe('ComoUsar', () => {
  let component: ComoUsar;
  let fixture: ComponentFixture<ComoUsar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComoUsar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComoUsar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
