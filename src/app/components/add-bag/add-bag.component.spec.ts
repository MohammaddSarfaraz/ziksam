import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddBadComponent } from './add-bag.component';

describe('AddBadComponent', () => {
  let component: AddBadComponent;
  let fixture: ComponentFixture<AddBadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddBadComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddBadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
