import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SendbarComponent } from './sendbar.component';

describe('SendbarComponent', () => {
  let component: SendbarComponent;
  let fixture: ComponentFixture<SendbarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SendbarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SendbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
