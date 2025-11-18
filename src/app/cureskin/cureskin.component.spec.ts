import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CureskinComponent } from './cureskin.component';

describe('CureskinComponent', () => {
  let component: CureskinComponent;
  let fixture: ComponentFixture<CureskinComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CureskinComponent]
    });
    fixture = TestBed.createComponent(CureskinComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
