import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { CVS_URL } from '../../../core/config/api.config';
import { FAKE_CVS } from '../data/fake-cvs';
import { CvComponent } from './cv.component';

describe('CvComponent', () => {
  it('displays the CVs received from the API', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const fixture = TestBed.createComponent(CvComponent);
    TestBed.tick();

    TestBed.inject(HttpTestingController).expectOne(CVS_URL).flush(FAKE_CVS);
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelectorAll('app-cv-item').length).toBe(FAKE_CVS.length);
  });
});
