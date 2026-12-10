import { ChipsModule } from '../chips.module';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChipComponent } from './chip.component';

describe('ChipComponent', () => {
  let fixture: ComponentFixture<ChipComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ ChipsModule ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ChipComponent);
    fixture.detectChanges();
  });

  it('renders its title', () => {
    fixture.componentRef.setInput('title', 'Urgent');
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.label-title').textContent.trim()).toBe('Urgent');
  });
});
