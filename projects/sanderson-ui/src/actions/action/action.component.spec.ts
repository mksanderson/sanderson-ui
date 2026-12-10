import { ActionsModule } from '../actions.module';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActionComponent } from './action.component';

describe('ActionComponent', () => {
  let fixture: ComponentFixture<ActionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ ActionsModule ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ActionComponent);
    fixture.detectChanges();
  });

  it('reflects active state on the host element', () => {
    const host: HTMLElement = fixture.nativeElement;
    expect(host.classList.contains('active')).toBe(false);

    fixture.componentRef.setInput('active', true);
    fixture.detectChanges();

    expect(host.classList.contains('active')).toBe(true);
  });
});
