import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailsField } from './details-field';

describe('DetailsField', () => {
  let component: DetailsField;
  let fixture: ComponentFixture<DetailsField>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailsField]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetailsField);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
