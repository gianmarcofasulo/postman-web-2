import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeadersSectionComponent } from './headers-section.component';

describe('HeadersSectionComponent', () => {
  let component: HeadersSectionComponent;
  let fixture: ComponentFixture<HeadersSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeadersSectionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HeadersSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
