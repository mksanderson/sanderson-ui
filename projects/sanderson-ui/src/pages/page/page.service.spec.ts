import { TestBed } from '@angular/core/testing';

import { PageService } from './page.service';

describe('PageService', () => {
  beforeEach(() => TestBed.configureTestingModule({
    providers: [PageService]
  }));

  it('emits loading state changes in order', () => {
    const service = TestBed.inject(PageService);
    const states: boolean[] = [];
    const subscription = service.loading$.subscribe(loading => states.push(loading));

    service.loading(true);
    service.loading(false);

    expect(states).toEqual([true, false]);
    subscription.unsubscribe();
  });
});
