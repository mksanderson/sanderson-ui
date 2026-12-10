import { FormsModule } from '@angular/forms';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SwitchInputComponent } from './switch-input.component';

describe('SwitchInputComponent', () => {
  let fixture: ComponentFixture<SwitchInputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SwitchInputComponent ],
      imports: [ FormsModule ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SwitchInputComponent);
    fixture.detectChanges();
  });

  it('renders a native checkbox input', () => {
    const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
    expect(input.type).toBe('checkbox');
  });
});
