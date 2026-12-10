import { FloatsModule } from '../floats.module';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FloatComponent } from './float.component';

describe('FloatComponent', () => {
  let fixture: ComponentFixture<FloatComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ FloatsModule ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FloatComponent);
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
