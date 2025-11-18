import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SkintypesComponent } from './skintypes.component';

describe('SkintypesComponent', () => {
  let component: SkintypesComponent;
  let fixture: ComponentFixture<SkintypesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SkintypesComponent]
    });
    fixture = TestBed.createComponent(SkintypesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
