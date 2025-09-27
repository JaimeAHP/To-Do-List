import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateTasks } from './update-tasks';

describe('UpdateTasks', () => {
  let component: UpdateTasks;
  let fixture: ComponentFixture<UpdateTasks>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateTasks]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateTasks);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
