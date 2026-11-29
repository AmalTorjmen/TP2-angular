import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { CVS_URL } from '../../../core/config/api.config';
import { ToastService } from '../../../core/toast/toast.service';
import { FAKE_CVS } from '../data/fake-cvs';
import { CvService } from './cv.service';

describe('CvService', () => {
  let service: CvService;
  let http: HttpTestingController;
  let toast: ToastService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(CvService);
    http = TestBed.inject(HttpTestingController);
    toast = TestBed.inject(ToastService);
  });

  afterEach(() => http.verify());

  it('returns the CVs of the API', async () => {
    const result = firstValueFrom(service.getCvs());
    http.expectOne(CVS_URL).flush([FAKE_CVS[0]]);
    expect(await result).toEqual([FAKE_CVS[0]]);
    expect(toast.message()).toBeNull();
  });

  it('falls back to the fake CVs and shows a toast', async () => {
    const result = firstValueFrom(service.getCvs());
    http.expectOne(CVS_URL).flush('', { status: 500, statusText: 'Error' });
    expect(await result).toEqual(FAKE_CVS);
    expect(toast.type()).toBe('error');
  });

  it('falls back to the fake CV for the details', async () => {
    const result = firstValueFrom(service.getCvById(2));
    http.expectOne(`${CVS_URL}/2`).flush('', { status: 500, statusText: 'Error' });
    expect(await result).toEqual(FAKE_CVS[1]);
  });

  it('fails when the CV exists nowhere', async () => {
    const result = firstValueFrom(service.getCvById(99));
    http.expectOne(`${CVS_URL}/99`).flush('', { status: 404, statusText: 'Not Found' });
    await expect(result).rejects.toBeTruthy();
    expect(toast.message()).toBe('CV introuvable.');
  });
});
