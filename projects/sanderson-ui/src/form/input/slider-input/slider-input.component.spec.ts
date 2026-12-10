import { FormsModule } from '@angular/forms';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SliderInputComponent } from './slider-input.component';

describe('SliderInputComponent', () => {
  let fixture: ComponentFixture<SliderInputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SliderInputComponent ],
      imports: [ FormsModule ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SliderInputComponent);
    fixture.detectChanges();
  });

  it('renders a native range input', () => {
    const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
    expect(input.type).toBe('range');
  });
});
