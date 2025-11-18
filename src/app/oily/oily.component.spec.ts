import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OilyComponent } from './oily.component';

describe('OilyComponent', () => {
  let component: OilyComponent;
  let fixture: ComponentFixture<OilyComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [OilyComponent]
    });
    fixture = TestBed.createComponent(OilyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
