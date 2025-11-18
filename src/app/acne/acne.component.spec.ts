import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AcneComponent } from './acne.component';

describe('AcneComponent', () => {
  let component: AcneComponent;
  let fixture: ComponentFixture<AcneComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AcneComponent]
    });
    fixture = TestBed.createComponent(AcneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
