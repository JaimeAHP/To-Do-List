import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetAllTasks } from './get-all-tasks';

describe('GetAllTasks', () => {
  let component: GetAllTasks;
  let fixture: ComponentFixture<GetAllTasks>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GetAllTasks]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GetAllTasks);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
