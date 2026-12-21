/**
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://github.com/NG-ZORRO/ng-zorro-antd/blob/master/LICENSE
 */

import { Directionality } from '@angular/cdk/bidi';
import { ENTER, TAB } from '@angular/cdk/keycodes';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ApplicationRef, Component, DebugElement, TemplateRef, ViewChild, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { Observable, Observer, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';

import { vi } from 'vitest';

import { NzButtonModule } from 'ng-zorro-antd/button';
import { provideNzNoAnimation } from 'ng-zorro-antd/core/animation';
import { dispatchKeyboardEvent, provideMockDirectionality, sleep } from 'ng-zorro-antd/core/testing';
import { NzSafeAny } from 'ng-zorro-antd/core/types';
import { NzI18nService } from 'ng-zorro-antd/i18n';
import en_US from 'ng-zorro-antd/i18n/languages/en_US';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { provideNzIconsTesting } from 'ng-zorro-antd/icon/testing';

import {
  NzIconRenderTemplate,
  NzShowUploadList,
  NzUploadChangeParam,
  NzUploadFile,
  NzUploadListType,
  NzUploadType,
  UploadFilter,
  ZipButtonOptions
} from './interface';
import { NzUploadBtnComponent } from './upload-btn.component';
import { NzUploadListComponent } from './upload-list.component';
import { NzUploadComponent } from './upload.component';
import { NzUploadModule } from './upload.module';

const FILE_CONTENT = [
  `iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==`
];
const FILE = new File(FILE_CONTENT, '');
const PNG_SMALL = {
  target: {
    files: [
      new File(FILE_CONTENT, 'test.png', {
        type: 'image/png'
      })
    ]
  }
};
const JPG_SMALL = {
  target: {
    files: [
      new File(FILE_CONTENT, 'test.jpg', {
        type: 'image/jpg'
      })
    ]
  }
};
const LARGE_FILE = {
  name: 'test.png',
  size: 500001,
  type: 'image/png'
};
const PNG_BIG = { target: { files: { 0: LARGE_FILE, length: 1, item: () => LARGE_FILE } } };

class Item {
  children?: Item[];
  constructor(public name: string) {}
}

describe('upload', () => {
  describe('component', () => {
    let fixture: ComponentFixture<TestUploadComponent>;
    let dl: DebugElement;
    let instance: TestUploadComponent;
    let pageObject: NzUploadPageObject;
    let httpMock: HttpTestingController;

    beforeEach(() => {
      TestBed.configureTestingModule({
        providers: [
          provideNzIconsTesting(),
          provideNzNoAnimation(),
          provideHttpClient(withInterceptorsFromDi()),
          provideHttpClientTesting()
        ]
      });
      fixture = TestBed.createComponent(TestUploadComponent);
      dl = fixture.debugElement;
      instance = dl.componentInstance;
      fixture.detectChanges();
      pageObject = new NzUploadPageObject();
      httpMock = TestBed.inject(HttpTestingController);
    });

    describe('[default]', () => {
      it('should be upload a file', () => {
        expect(instance._nzChange).toBeUndefined();
        pageObject.postFile(FILE);
        const req = httpMock.expectOne(instance.nzAction() as string);
        pageObject.expectChange();
        req.flush({});
        pageObject.expectChange('success');
        httpMock.verify();
      });

      it('should preserve upload list options when toggling visibility', async () => {
        instance.nzFileList = [{ uid: '1', name: 'test.txt', status: 'done', url: '/test.txt' }];
        fixture.detectChanges();
        expect(instance.comp.nzShowUploadList).toEqual({
          showPreviewIcon: true,
          showRemoveIcon: true,
          showDownloadIcon: true
        });

        const upload = dl.query(By.directive(NzUploadComponent));
        const list = (): HTMLElement => upload.nativeElement.querySelector('nz-upload-list');
        const setOptions = async (value: boolean | NzShowUploadList): Promise<void> => {
          instance.nzShowUploadList.set(value);
          await fixture.whenStable();
        };

        await setOptions(false);
        expect(instance.comp.nzShowUploadList).toBe(false);
        expect(list().style.display).toBe('none');

        const options: NzShowUploadList = { showRemoveIcon: false, showPreviewIcon: false, showDownloadIcon: false };
        await setOptions(options);
        expect(instance.comp.nzShowUploadList).toBe(options);
        expect(list().style.display).toBe('');
        expect(list().querySelector('.anticon-delete')).toBeNull();

        await setOptions(true);
        expect(instance.comp.nzShowUploadList).toEqual({
          showPreviewIcon: true,
          showRemoveIcon: true,
          showDownloadIcon: true
        });
        expect(list().querySelector('.anticon-delete')).not.toBeNull();
      });

      it('should notify progress when upload a large file', () => {
        pageObject.postLarge();
        const req = httpMock.expectOne(instance.nzAction() as string);
        req.event({ type: 1, loaded: 0, total: 0 });
        pageObject.expectChange('progress');
        req.event({ type: 1, loaded: 10, total: 100 });
        pageObject.expectChange('progress');
        expect(instance._nzChange.event!.percent).toBe(10);
        req.event({ type: 1, loaded: 20, total: 100 });
        expect(instance._nzChange.event!.percent).toBe(20);
        req.flush({ status: 'ok' });
        httpMock.verify();
      });

      it('should be error when using 404 http', () => {
        pageObject.postLarge();
        const req = httpMock.expectOne(instance.nzAction() as string);
        req.error(new ProgressEvent('network'), { status: 404, statusText: 'not found' });
        pageObject.expectChange('error');
        httpMock.verify();
      });

      it('should limit 2 file when allow multiple', () => {
        instance.nzLimit.set(2);
        instance.nzMultiple.set(true);
        fixture.detectChanges();
        expect(instance._beforeUploadList.length).toBe(0);
        pageObject.postFile([...PNG_SMALL.target.files, ...PNG_SMALL.target.files, ...PNG_SMALL.target.files]);
        expect(instance._beforeUploadList.length).toBe(instance.nzLimit());
      });

      it('should limit png file type', () => {
        instance.nzFileType.set('image/png');
        fixture.detectChanges();
        expect(instance._beforeUploadList.length).toBe(0);
        pageObject.postFile(JPG_SMALL.target.files);
        expect(instance._beforeUploadList.length).toBe(0);
      });

      it('should limit 1kb size', () => {
        instance.nzSize.set(1);
        fixture.detectChanges();
        expect(instance._beforeUploadList.length).toBe(0);
        pageObject.postLarge();
        expect(instance._beforeUploadList.length).toBe(0);
      });

      it('should be abort when user canceled', () => {
        pageObject.postLarge();
        const req = httpMock.expectOne(instance.nzAction() as string);
        req.event({ type: 1, loaded: 10, total: 100 });
        pageObject.expectLength(1);
        pageObject.getByCss('.anticon-delete').nativeElement.click();
        fixture.detectChanges();
        pageObject.expectLength(0);
        httpMock.verify();
      });

      it('should be removed via list', () => {
        instance.nzFileList = [
          {
            uid: 1,
            name: 'xxx.png',
            status: 'done',
            response: 'Server Error 500', // custom error message to show
            url: 'http://www.baidu.com/xxx.png'
          } as NzSafeAny
        ];
        fixture.detectChanges();
        pageObject.expectLength(1);
        pageObject.getByCss('.anticon-delete').nativeElement.click();
        fixture.detectChanges();
        pageObject.expectLength(0);
      });

      it('should be upload a file via drag', () => {
        instance.nzType.set('drag');
        fixture.detectChanges();
        instance.comp.fileDrop({ type: 'dragover' } as NzSafeAny);
        instance.comp.fileDrop({ type: 'dragover' } as NzSafeAny);
        fixture.detectChanges();
        expect(pageObject.getByCss('.ant-upload-drag-hover') != null).toBe(true);
      });

      it('should be show uploading status when via drag', () => {
        instance.nzType.set('drag');
        instance.nzFileList = [
          {
            uid: 1,
            name: 'xxx.png',
            status: 'uploading'
          } as NzSafeAny
        ];
        fixture.detectChanges();
        expect(pageObject.getByCss('.ant-upload-drag-uploading') != null).toBe(true);
      });

      it('#i18n', () => {
        instance.nzFileList = [
          {
            uid: 1,
            name: 'xxx.png',
            status: 'done',
            response: 'Server Error 500', // custom error message to show
            url: 'http://www.baidu.com/xxx.png'
          } as NzSafeAny
        ];
        fixture.detectChanges();
        TestBed.inject(NzI18nService).setLocale(en_US);
        fixture.detectChanges();
        const removeFileText = pageObject.getByCss('.ant-upload-list-item-card-actions-btn > .anticon-delete')
          .nativeElement as HTMLElement;
        expect(removeFileText.parentElement!.title).toBe(en_US.Upload.removeFile);
      });
    });

    describe('property', () => {
      describe('[nzActive]', () => {
        it('should be return string when is function', () => {
          const url = `/new-url`;
          instance.nzAction.set(() => url);
          fixture.detectChanges();
          pageObject.postSmall();
          const req = httpMock.expectOne(() => true);
          expect(req.request.url).toBe(url);
        });

        it('should be return Observable when is function', () => {
          const url = `/new-url-with-observable`;
          instance.nzAction.set(() => of(url));
          fixture.detectChanges();
          pageObject.postSmall();
          const req = httpMock.expectOne(() => true);
          expect(req.request.url).toBe(url);
        });
      });

      describe('[nzData]', () => {
        it('should custom form data vis function', () => {
          instance.nzData.set(() => ({ a: 1 }));
          fixture.detectChanges();
          pageObject.postSmall();
          const req = httpMock.expectOne(instance.nzAction() as string);
          expect((req.request.body as FormData).get('a')).toBe('1');
          req.flush({});
          httpMock.verify();
        });

        it('should custom form data via object', () => {
          instance.nzData.set({ a: 1 });
          fixture.detectChanges();
          pageObject.postSmall();
          const req = httpMock.expectOne(instance.nzAction() as string);
          expect((req.request.body as FormData).get('a')).toBe('1');
          req.flush({});
          httpMock.verify();
        });

        it('should custom form data via Observable', () => {
          instance.nzData.set(() => of({ a: 1 }));
          fixture.detectChanges();
          pageObject.postSmall();
          const req = httpMock.expectOne(instance.nzAction() as string);
          expect((req.request.body as FormData).get('a')).toBe('1');
          req.flush({});
          httpMock.verify();
        });

        it('should custom filter work', () => {
          instance.nzFilter.set([{ name: 'custom', fn: () => [] }]);
          fixture.detectChanges();
          expect(instance._beforeUploadList.length).toBe(0);
          pageObject.postLarge();
          expect(instance._beforeUploadList.length).toBe(0);
        });
      });

      it('[nzDisabled]', () => {
        instance.nzDisabled.set(true);
        fixture.detectChanges();
        expect(pageObject.getByCss('.ant-upload-disabled') != null).toBe(true);
      });

      describe('[nzHeaders]', () => {
        it('should custom form data vis function', () => {
          instance.nzHeaders.set(() => ({ a: '1' }));
          fixture.detectChanges();
          pageObject.postSmall();
          const req = httpMock.expectOne(instance.nzAction() as string);
          expect(req.request.headers.get('a')).toBe('1');
          req.flush({});
          httpMock.verify();
        });

        it('should custom form data vis object', () => {
          instance.nzHeaders.set({ a: '1' });
          fixture.detectChanges();
          pageObject.postSmall();
          const req = httpMock.expectOne(instance.nzAction() as string);
          expect(req.request.headers.get('a')).toBe('1');
          req.flush({});
          httpMock.verify();
        });

        it('should custom form data vis Observable', () => {
          instance.nzHeaders.set(() => of({ a: '1' }));
          fixture.detectChanges();
          pageObject.postSmall();
          const req = httpMock.expectOne(instance.nzAction() as string);
          expect(req.request.headers.get('a')).toBe('1');
          req.flush({});
          httpMock.verify();
        });

        it('should be allow null header', () => {
          instance.nzHeaders.set(null);
          fixture.detectChanges();
          pageObject.postSmall().expectChange();
        });
      });

      describe('when nzType is drag', () => {
        it('should working', () => {
          instance.nzType.set('drag');
          fixture.detectChanges();
          expect(pageObject.getByCss('.ant-upload-drag') != null).toBe(true);
        });

        it('should be remove item', () => {
          instance.nzType.set('drag');
          instance.nzFileList = [
            {
              uid: 1,
              name: 'xxx.png',
              status: 'done',
              response: 'Server Error 500', // custom error message to show
              url: 'http://www.baidu.com/xxx.png'
            }
          ] as NzSafeAny[];
          fixture.detectChanges();
          expect(instance._onRemove).toBe(false);
          dl.query(By.css('.anticon-delete')).nativeElement.click();
          expect(instance._onRemove).toBe(true);
        });
      });

      it('[nzShowButton]', () => {
        instance.nzShowButton.set(false);
        fixture.detectChanges();
        const btnAreaEl = pageObject.getByCss(`.ant-upload-${instance.nzType()}`);
        expect(btnAreaEl.styles.display).toBe('none');
      });

      it('[nzWithCredentials]', () => {
        instance.nzWithCredentials.set(true);
        fixture.detectChanges();
        pageObject.postSmall();
        const req = httpMock.expectOne(instance.nzAction() as string);
        expect(req.request.withCredentials).toBe(true);
        req.flush({});
        httpMock.verify();
      });

      describe('[nzBeforeUpload]', () => {
        it('should be allow null', () => {
          instance.beforeUpload.set(null);
          fixture.detectChanges();
          expect(instance._beforeUpload).toBe(false);
          pageObject.postSmall();
          expect(instance._beforeUpload).toBe(false);
        });

        describe('using observable', () => {
          it('can return true', () => {
            vi.spyOn(instance, 'nzChange').mockImplementation(() => {});
            instance.beforeUpload.set((): Observable<NzSafeAny> => of(true));
            fixture.detectChanges();
            pageObject.postSmall();
            expect(instance.nzChange).toHaveBeenCalled();
          });

          it('can return same file', () => {
            let ret = false;
            instance.beforeUpload.set((file: NzUploadFile): Observable<NzSafeAny> => {
              ret = true;
              return of(file);
            });
            fixture.detectChanges();
            pageObject.postSmall();
            expect(ret).toBe(true);
          });

          it('can return a string file', () => {
            let ret = false;
            instance.beforeUpload.set((): Observable<NzSafeAny> => {
              ret = true;
              return of('file');
            });
            fixture.detectChanges();
            pageObject.postSmall();
            expect(ret).toBe(true);
          });

          it('can return a blob file', () => {
            let ret = false;
            instance.beforeUpload.set((): Observable<NzSafeAny> => {
              ret = true;
              return of(new Blob([JSON.stringify(1, null, 2)], { type: 'application/json' }));
            });
            fixture.detectChanges();
            pageObject.postSmall();
            expect(ret).toBe(true);
          });

          it('cancel upload when return a false value', () => {
            expect(instance._nzChange).toBeUndefined();
            instance.beforeUpload.set((): Observable<NzSafeAny> => of(false));
            fixture.detectChanges();
            pageObject.postSmall();
            expect(instance._nzChange).toBeUndefined();
          });

          it('should be console.warn error', () => {
            let warnMsg = '';
            console.warn = vi.fn().mockImplementation((...res: string[]) => (warnMsg = res.join(' ')));
            expect(instance._nzChange).toBeUndefined();
            instance.beforeUpload.set((): Observable<NzSafeAny> => throwError(() => ''));
            fixture.detectChanges();
            pageObject.postSmall();
            expect(warnMsg).toContain(`Unhandled upload beforeUpload error`);
          });
        });

        describe('using promise', () => {
          beforeEach(() => vi.useFakeTimers());
          afterEach(() => vi.useRealTimers());

          it('should upload when promise resolves to true', () => {
            let hookExecuted = false;
            instance.beforeUpload.set((): Promise<boolean> => {
              hookExecuted = true;
              return Promise.resolve(true);
            });
            fixture.detectChanges();
            pageObject.postSmall();
            vi.advanceTimersByTime(0);
            expect(hookExecuted).toBe(true);
          });

          it('should upload when promise resolves to file', () => {
            let hookExecuted = false;
            instance.beforeUpload.set((file: NzUploadFile): Promise<NzUploadFile> => {
              hookExecuted = true;
              return Promise.resolve(file);
            });
            fixture.detectChanges();
            pageObject.postSmall();
            vi.advanceTimersByTime(0);
            expect(hookExecuted).toBe(true);
          });

          it('should upload with blob when promise resolves to blob', () => {
            let hookExecuted = false;
            const testBlob = new Blob(['test content'], { type: 'text/plain' });
            instance.beforeUpload.set((): Promise<Blob> => {
              hookExecuted = true;
              return Promise.resolve(testBlob);
            });
            fixture.detectChanges();
            pageObject.postSmall();
            vi.advanceTimersByTime(0);
            expect(hookExecuted).toBe(true);
          });

          it('should cancel upload when promise resolves to false', () => {
            expect(instance._nzChange).toBeUndefined();
            instance.beforeUpload.set((): Promise<boolean> => Promise.resolve(false));
            fixture.detectChanges();
            pageObject.postSmall();
            vi.advanceTimersByTime(0);
            expect(instance._nzChange).toBeUndefined();
          });

          it('should work with promise that resolves to boolean true', () => {
            let hookCalled = false;
            instance.beforeUpload.set((): Promise<boolean> => {
              hookCalled = true;
              return Promise.resolve(true);
            });
            fixture.detectChanges();
            pageObject.postSmall();
            vi.advanceTimersByTime(0);
            expect(hookCalled).toBe(true);
          });

          it('should cancel upload when promise rejects with false', () => {
            expect(instance._nzChange).toBeUndefined();
            instance.beforeUpload.set((): Promise<boolean> => Promise.reject(false));
            fixture.detectChanges();
            pageObject.postSmall();
            vi.advanceTimersByTime(0);
            expect(instance._nzChange).toBeUndefined();
          });
        });
      });

      describe('[nzFilter]', () => {
        it('should be custom limit', () => {
          instance.nzMultiple.set(true);
          instance.nzLimit.set(1);
          instance.nzFilter.set([
            {
              name: 'limit',
              fn: (fileList: NzUploadFile[]) => fileList.slice(-instance.nzLimit())
            }
          ]);
          fixture.detectChanges();
          expect(instance._beforeUploadList.length).toBe(0);
          pageObject.postFile([...PNG_SMALL.target.files, ...PNG_SMALL.target.files, ...PNG_SMALL.target.files]);
          expect(instance._beforeUploadList.length).toBe(instance.nzLimit());
        });

        it('should be custom size', () => {
          instance.nzSize.set(1);
          instance.nzFilter.set([
            {
              name: 'size',
              fn: (fileList: NzUploadFile[]) => fileList.filter(w => w.size! / 1024 <= instance.nzSize())
            }
          ]);
          fixture.detectChanges();
          expect(instance._beforeUploadList.length).toBe(0);
          pageObject.postLarge();
          expect(instance._beforeUploadList.length).toBe(0);
        });

        it('should be custom type', () => {
          instance.nzFileType.set('image/png');
          instance.nzFilter.set([
            {
              name: 'type',
              fn: (fileList: NzUploadFile[]) => fileList.filter(w => ~[instance.nzFileType()].indexOf(w.type))
            }
          ]);
          fixture.detectChanges();
          expect(instance._beforeUploadList.length).toBe(0);
          pageObject.postFile(JPG_SMALL.target.files);
          expect(instance._beforeUploadList.length).toBe(0);
        });

        describe('with Observable', () => {
          it('should working', () => {
            instance.nzFilter.set([
              {
                name: 'f1',
                fn: (fileList: NzUploadFile[]) =>
                  new Observable((observer: Observer<NzUploadFile[]>) => {
                    observer.next(fileList.slice(1));
                    observer.complete();
                  })
              },
              {
                name: 'f2',
                fn: (fileList: NzUploadFile[]) =>
                  new Observable((observer: Observer<NzUploadFile[]>) => {
                    observer.next(fileList.slice(1));
                    observer.complete();
                  })
              }
            ]);
            fixture.detectChanges();
            expect(instance._beforeUploadList.length).toBe(0);
            pageObject.postFile([...PNG_SMALL.target.files, ...PNG_SMALL.target.files, ...PNG_SMALL.target.files]);
            expect(instance._beforeUploadList.length).toBe(1);
          });

          it('should be console.warn error', () => {
            let warnMsg = '';
            console.warn = vi.fn().mockImplementation((...res: string[]) => (warnMsg = res.join(' ')));
            instance.nzFilter.set([
              {
                name: 'f1',
                fn: () =>
                  new Observable((observer: Observer<NzUploadFile[]>) => {
                    observer.error('filter error');
                  })
              }
            ]);
            fixture.detectChanges();
            pageObject.postFile(PNG_SMALL.target.files);
            expect(warnMsg).toContain(`Unhandled upload filter error`);
          });
        });
      });

      it('#nzFileList, should be allow empty', () => {
        instance.nzFileList = null!;
        fixture.detectChanges();
        expect(instance._nzChange).toBeUndefined();
        pageObject.postFile(FILE);
        const req = httpMock.expectOne(instance.nzAction() as string);
        pageObject.expectChange();
        req.flush({});
        pageObject.expectChange('success');
        httpMock.verify();
      });

      describe('[nzRemove]', () => {
        const count = 3;

        beforeEach(() => {
          instance.nzFileList = [
            {
              uid: 1,
              name: 'xxx.png',
              status: 'done',
              response: 'Server Error 500', // custom error message to show
              url: 'http://www.baidu.com/xxx.png'
            },
            {
              uid: 2,
              name: 'yyy.png',
              status: 'done',
              url: 'http://www.baidu.com/yyy.png'
            },
            {
              uid: 3,
              name: 'zzz.png',
              status: 'error',
              response: 'Server Error 500', // custom error message to show
              url: 'http://www.baidu.com/zzz.png'
            }
          ] as NzSafeAny[];
          fixture.detectChanges();
        });

        it('should be return a Observable', () => {
          instance.onRemove.set(() => of(false));
          fixture.detectChanges();
          expect(dl.queryAll(By.css('.anticon-delete')).length).toBe(count);
          dl.query(By.css('.anticon-delete')).nativeElement.click();
          expect(dl.queryAll(By.css('.anticon-delete')).length).toBe(count);
        });

        it('should be return a Observable includes a delay operation', async () => {
          const DELAY = 20;
          instance.onRemove.set(() => of(true).pipe(delay(DELAY)));
          fixture.detectChanges();
          expect(dl.queryAll(By.css('.anticon-delete')).length).toBe(count);
          dl.query(By.css('.anticon-delete')).nativeElement.click();
          await sleep(DELAY + 1);
          fixture.detectChanges();
          expect(dl.queryAll(By.css('.anticon-delete')).length).toBe(count - 1);
        });

        it('should be return a truth value', () => {
          instance.onRemove.set(() => true);
          fixture.detectChanges();
          expect(dl.queryAll(By.css('.anticon-delete')).length).toBe(count);
          dl.query(By.css('.anticon-delete')).nativeElement.click();
          expect(dl.queryAll(By.css('.anticon-delete')).length).toBe(count - 1);
        });

        it('should be return a falsy value', () => {
          instance.onRemove.set(() => false);
          fixture.detectChanges();
          expect(dl.queryAll(By.css('.anticon-delete')).length).toBe(count);
          dl.query(By.css('.anticon-delete')).nativeElement.click();
          expect(dl.queryAll(By.css('.anticon-delete')).length).toBe(count);
        });

        it('should keep uploading when the removal is rejected', () => {
          instance.nzFileList = [];
          instance.onRemove.set(() => false);
          fixture.detectChanges();
          pageObject.postSmall();
          const req = httpMock.expectOne(instance.nzAction() as string);
          fixture.detectChanges();
          const item = instance.comp.nzFileList[0];
          expect(item.status).toBe('uploading');

          dl.query(By.css('.anticon-delete')).nativeElement.click();

          expect(req.cancelled).toBe(false);
          expect(item.status).toBe('uploading');
          expect(instance.comp.nzFileList.length).toBe(1);

          req.flush({});
          expect(item.status).toBe('done');
        });

        it('should abort the upload once the removal is confirmed', () => {
          instance.nzFileList = [];
          instance.onRemove.set(() => of(true).pipe(delay(0)));
          fixture.detectChanges();
          pageObject.postSmall();
          const req = httpMock.expectOne(instance.nzAction() as string);
          fixture.detectChanges();

          dl.query(By.css('.anticon-delete')).nativeElement.click();

          expect(req.cancelled).toBe(false);
          return sleep(5).then(() => {
            expect(req.cancelled).toBe(true);
            expect(instance.comp.nzFileList.length).toBe(0);
          });
        });

        it('should be with null', () => {
          instance.onRemove.set(undefined);
          fixture.detectChanges();
          expect(dl.queryAll(By.css('.anticon-delete')).length).toBe(count);
          dl.query(By.css('.anticon-delete')).nativeElement.click();
          expect(dl.queryAll(By.css('.anticon-delete')).length).toBe(count - 1);
        });
      });

      describe('[nzListType]', () => {
        describe(`should be only allow type is picture or picture-card generate thumbnail`, () => {
          it('with text', () => {
            instance.nzListType.set('text');
            fixture.detectChanges();
            pageObject.postSmall();
            fixture.detectChanges();
            expect(instance.comp.nzFileList[0].thumbUrl).toBeUndefined();
          });

          it('with picture', () => {
            instance.nzListType.set('picture');
            fixture.detectChanges();
            pageObject.postSmall();
            fixture.detectChanges();
            expect(instance.comp.nzFileList[0].thumbUrl).not.toBeUndefined();
          });
        });
      });

      it('#nzIconRender', () => {
        instance.nzFileList = [
          {
            uid: 1,
            name: 'xxx.png',
            status: 'uploading'
          } as NzSafeAny
        ];
        instance.nzIconRender.set(instance.customIconRender);
        fixture.detectChanges();
        const el = pageObject.getByCss(`.customIconRender`);
        expect(el != null).toBe(true);
        expect((el.nativeElement as HTMLElement).textContent).toBe('asdf');
      });

      it('#nzFileListRender', () => {
        instance.nzFileList = [
          {
            uid: 1,
            name: 'xxx.png',
            status: 'uploading'
          } as NzSafeAny
        ];
        instance.nzFileListRender.set(instance.fileListRender);
        fixture.detectChanges();
        const el = pageObject.getByCss(`.fileListRender`);
        expect(el != null).toBe(true);
        expect((el.nativeElement as HTMLElement).textContent).toBe('asdf');
      });

      describe('[nzMaxCount]', () => {
        it('should replace existing file when nzMaxCount is 1', () => {
          instance.nzMaxCount.set(1);
          instance.nzFileList = [
            {
              uid: 1,
              name: 'existing.png',
              status: 'done'
            } as NzSafeAny
          ];
          fixture.detectChanges();

          expect(instance.nzFileList.length).toBe(1);
          expect(instance.nzFileList[0].name).toBe('existing.png');

          // Upload a new file
          pageObject.postSmall();
          const req = httpMock.expectOne(instance.nzAction() as string);
          req.flush({});

          // Should replace the existing file
          expect(instance.nzFileList.length).toBe(1);
          expect(instance.nzFileList[0].name).toBe('test.png');
        });

        it('should limit files when nzMaxCount is greater than 1', () => {
          instance.nzMaxCount.set(2);
          instance.nzFileList = [];
          fixture.detectChanges();

          // Upload first file
          pageObject.postSmall();
          let req = httpMock.expectOne(instance.nzAction() as string);
          req.flush({});
          expect(instance.nzFileList.length).toBe(1);

          // Upload second file
          pageObject.postFile([new File(['content'], 'second.png', { type: 'image/png' })]);
          req = httpMock.expectOne(instance.nzAction() as string);
          req.flush({});
          expect(instance.nzFileList.length).toBe(2);

          // Upload third file - upload happens but file is not added to list due to max count
          pageObject.postFile([new File(['content'], 'third.png', { type: 'image/png' })]);
          req = httpMock.expectOne(instance.nzAction() as string);
          req.flush({});
          // File list should still be 2 because max count prevents adding more files
          expect(instance.nzFileList.length).toBe(2);
        });

        it('should allow unlimited files when nzMaxCount is undefined', () => {
          instance.nzMaxCount.set(undefined);
          instance.nzFileList = [];
          fixture.detectChanges();

          // Upload multiple files
          for (let i = 0; i < 5; i++) {
            pageObject.postFile([new File(['content'], `file${i}.png`, { type: 'image/png' })]);
            const req = httpMock.expectOne(instance.nzAction() as string);
            req.flush({});
          }

          expect(instance.nzFileList.length).toBe(5);
        });

        it('should only accept positive values for nzMaxCount', () => {
          // Test with positive value (should limit)
          instance.nzMaxCount.set(2);
          instance.nzFileList = [];
          fixture.detectChanges();

          // Upload first file
          pageObject.postSmall();
          let req = httpMock.expectOne(instance.nzAction() as string);
          req.flush({});
          expect(instance.nzFileList.length).toBe(1);

          // Upload second file
          pageObject.postFile([new File(['content'], 'second.png', { type: 'image/png' })]);
          req = httpMock.expectOne(instance.nzAction() as string);
          req.flush({});
          expect(instance.nzFileList.length).toBe(2);

          // Upload third file - should not be added due to limit
          pageObject.postFile([new File(['content'], 'third.png', { type: 'image/png' })]);
          req = httpMock.expectOne(instance.nzAction() as string);
          req.flush({});
          expect(instance.nzFileList.length).toBe(2); // Still 2, not 3
        });

        it('should handle edge cases for nzMaxCount', () => {
          // Test with 0 (should behave like undefined - no limit)
          instance.nzMaxCount.set(0);
          instance.nzFileList = [];
          fixture.detectChanges();

          pageObject.postSmall();
          let req = httpMock.expectOne(instance.nzAction() as string);
          req.flush({});
          expect(instance.nzFileList.length).toBe(1);

          // Add another file to confirm no limit with 0
          pageObject.postFile([new File(['content'], 'second.png', { type: 'image/png' })]);
          req = httpMock.expectOne(instance.nzAction() as string);
          req.flush({});
          expect(instance.nzFileList.length).toBe(2);

          // Test with negative value (should behave like undefined - no limit)
          instance.nzMaxCount.set(-1);
          fixture.detectChanges();

          pageObject.postFile([new File(['content'], 'third.png', { type: 'image/png' })]);
          req = httpMock.expectOne(instance.nzAction() as string);
          req.flush({});
          expect(instance.nzFileList.length).toBe(3);
        });

        it('should work with existing nzLimit when both are set', () => {
          instance.nzMaxCount.set(3);
          instance.nzLimit.set(2); // This should be overridden by nzMaxCount logic
          instance.nzMultiple.set(true);
          fixture.detectChanges();

          // Upload files one by one to test the maxCount behavior
          pageObject.postSmall();
          let req = httpMock.expectOne(instance.nzAction() as string);
          req.flush({});
          expect(instance.nzFileList.length).toBe(1);

          pageObject.postFile([new File(['content'], 'second.png', { type: 'image/png' })]);
          req = httpMock.expectOne(instance.nzAction() as string);
          req.flush({});
          expect(instance.nzFileList.length).toBe(2);

          pageObject.postFile([new File(['content'], 'third.png', { type: 'image/png' })]);
          req = httpMock.expectOne(instance.nzAction() as string);
          req.flush({});
          expect(instance.nzFileList.length).toBe(3);

          // Fourth file - upload happens but file is not added to list due to max count
          pageObject.postFile([new File(['content'], 'fourth.png', { type: 'image/png' })]);
          req = httpMock.expectOne(instance.nzAction() as string);
          req.flush({});
          // File list should still be 3 because max count prevents adding more files
          expect(instance.nzFileList.length).toBe(3);
        });
      });
    });

    describe('CORS', () => {
      it('should be auto setting [X-Requested-With]', () => {
        pageObject.postSmall();
        const req = httpMock.expectOne(instance.nzAction() as string);
        expect(req.request.headers.get('X-Requested-With')).toBe('XMLHttpRequest');
        req.flush({});
        httpMock.verify();
      });

      it('should be allow override [X-Requested-With]', () => {
        instance.nzHeaders.set({
          'X-Requested-With': null
        });
        fixture.detectChanges();
        pageObject.postSmall();
        const req = httpMock.expectOne(instance.nzAction() as string);
        expect(req.request.headers.has('X-Requested-With')).toBe(false);
        req.flush({});
        httpMock.verify();
      });
    });

    describe('[test boundary]', () => {
      it('clean a not exists request', () => {
        instance.comp.uploadComp.reqs = {};
        instance.show.set(false);
        fixture.detectChanges();
        expect(true).toBe(true);
      });
    });

    class NzUploadPageObject {
      private files: NzSafeAny;

      constructor() {
        vi.spyOn(this.btnComp, 'onClick').mockImplementation(() =>
          this.btnComp.onChange({ target: { files: this.files } } as NzSafeAny)
        );
      }

      get btnEl(): DebugElement {
        return dl.query(By.directive(NzUploadBtnComponent));
      }

      get btnComp(): NzUploadBtnComponent {
        return this.btnEl.injector.get(NzUploadBtnComponent) as NzUploadBtnComponent;
      }

      getByCss(css: string): DebugElement {
        return dl.query(By.css(css));
      }

      postFile(files: NzSafeAny): this {
        this.files = Array.isArray(files) ? files : [files];
        this.btnEl.nativeElement.click();
        return this;
      }

      postSmall(): this {
        this.postFile(PNG_SMALL.target.files);
        return this;
      }

      postLarge(): this {
        this.postFile(PNG_BIG.target.files);
        return this;
      }

      expectChange(type: string = 'start'): this {
        expect(instance._nzChange.type).toBe(type);
        return this;
      }

      expectLength(value: number = 0): this {
        expect(instance.nzFileList!.length).toBe(value);
        return this;
      }
    }
  });

  describe('btn', () => {
    describe('component', () => {
      let fixture: ComponentFixture<TestUploadBtnComponent>;
      let dl: DebugElement;
      let instance: TestUploadBtnComponent;

      beforeEach(() => {
        TestBed.configureTestingModule({
          providers: [
            provideNzIconsTesting(),
            provideNzNoAnimation(),
            provideHttpClient(withInterceptorsFromDi()),
            provideHttpClientTesting()
          ]
        });
        fixture = TestBed.createComponent(TestUploadBtnComponent);
        dl = fixture.debugElement;
        instance = dl.componentInstance;
        fixture.detectChanges();
      });

      describe('should trigger upload', () => {
        describe('change detection', () => {
          it('should not run change detection when the <input type=file> is being clicked', () => {
            const appRef = TestBed.inject(ApplicationRef);
            vi.spyOn(appRef, 'tick').mockImplementation(() => {});
            vi.spyOn(instance.comp.file.nativeElement, 'click').mockImplementation(() => {});
            expect(instance.comp.file.nativeElement.click).not.toHaveBeenCalled();
            fixture.debugElement.query(By.css('div')).nativeElement.click();
            // Caretaker note: previously click events on the `nz-upload-btn` elements did trigger
            // change detection since they were added via the `host` property.
            expect(appRef.tick).toHaveBeenCalledTimes(0);
            expect(instance.comp.file.nativeElement.click).toHaveBeenCalled();
          });
        });

        describe('via onClick', () => {
          it('', () => {
            vi.spyOn(instance.comp.file.nativeElement, 'click').mockImplementation(() => {});
            expect(instance.comp.file.nativeElement.click).not.toHaveBeenCalled();
            instance.comp.onClick();
            expect(instance.comp.file.nativeElement.click).toHaveBeenCalled();
          });

          it(', when nzOpenFileDialogOnClick is false', () => {
            instance.options.openFileDialogOnClick = false;
            vi.spyOn(instance.comp.file.nativeElement, 'click').mockImplementation(() => {});
            expect(instance.comp.file.nativeElement.click).not.toHaveBeenCalled();
            instance.comp.onClick();
            expect(instance.comp.file.nativeElement.click).not.toHaveBeenCalled();
          });
        });

        describe('via onKeyDown', () => {
          it('normal', () => {
            const appRef = TestBed.inject(ApplicationRef);
            vi.spyOn(appRef, 'tick').mockImplementation(() => {});
            vi.spyOn(instance.comp, 'onClick').mockImplementation(() => {});
            expect(instance.comp.onClick).not.toHaveBeenCalled();
            const uploadBtn = fixture.debugElement.query(By.css('div')).nativeElement;
            dispatchKeyboardEvent(uploadBtn, 'keydown', ENTER);
            expect(instance.comp.onClick).toHaveBeenCalled();
            expect(appRef.tick).toHaveBeenCalledTimes(0);
          });

          it('when expect Enter', () => {
            const appRef = TestBed.inject(ApplicationRef);
            vi.spyOn(appRef, 'tick').mockImplementation(() => {});
            vi.spyOn(instance.comp, 'onClick').mockImplementation(() => {});
            expect(instance.comp.onClick).not.toHaveBeenCalled();
            const uploadBtn = fixture.debugElement.query(By.css('div')).nativeElement;
            dispatchKeyboardEvent(uploadBtn, 'keydown', TAB);
            expect(instance.comp.onClick).not.toHaveBeenCalled();
            expect(appRef.tick).toHaveBeenCalledTimes(0);
          });
        });

        describe('via Drop', () => {
          it('normal', () => {
            vi.spyOn(instance.comp, 'uploadFiles').mockImplementation(() => {});
            expect(instance.comp.uploadFiles).not.toHaveBeenCalled();
            instance.comp.onFileDrop({
              type: 'dragend',
              dataTransfer: { files: [FILE] },
              preventDefault: () => {}
            } as NzSafeAny);
            expect(instance.comp.uploadFiles).toHaveBeenCalled();
          });

          it('when dragover event', () => {
            vi.spyOn(instance.comp, 'uploadFiles').mockImplementation(() => {});
            expect(instance.comp.uploadFiles).not.toHaveBeenCalled();
            instance.comp.onFileDrop({ type: 'dragover', preventDefault: () => {} } as NzSafeAny);
            expect(instance.comp.uploadFiles).not.toHaveBeenCalled();
          });

          it('limit gif using resource type', () => {
            instance.options.accept = 'image/gif';
            fixture.detectChanges();
            vi.spyOn(instance.comp, 'uploadFiles').mockImplementation(() => {});
            expect(instance.comp.uploadFiles).not.toHaveBeenCalled();
            instance.comp.onFileDrop({
              type: 'dragend',
              dataTransfer: { files: PNG_SMALL.target.files },
              preventDefault: () => {}
            } as NzSafeAny);
            expect(instance.comp.uploadFiles).not.toHaveBeenCalled();
          });

          it('limit gif using file name', () => {
            instance.options.accept = '.gif';
            fixture.detectChanges();
            vi.spyOn(instance.comp, 'uploadFiles').mockImplementation(() => {});
            expect(instance.comp.uploadFiles).not.toHaveBeenCalled();
            instance.comp.onFileDrop({
              type: 'dragend',
              dataTransfer: { files: PNG_SMALL.target.files },
              preventDefault: () => {}
            } as NzSafeAny);
            expect(instance.comp.uploadFiles).not.toHaveBeenCalled();
          });

          it('allow type image/*', () => {
            instance.options.accept = 'image/*';
            fixture.detectChanges();
            vi.spyOn(instance.comp, 'uploadFiles').mockImplementation(() => {});
            expect(instance.comp.uploadFiles).not.toHaveBeenCalled();
            instance.comp.onFileDrop({
              type: 'dragend',
              dataTransfer: { files: PNG_SMALL.target.files },
              preventDefault: () => {}
            } as NzSafeAny);
            expect(instance.comp.uploadFiles).toHaveBeenCalled();
          });

          it(`allow type [ 'image/png', 'image/jpg' ]`, () => {
            instance.options.accept = ['image/png', 'image/jpg'];
            fixture.detectChanges();
            vi.spyOn(instance.comp, 'uploadFiles').mockImplementation(() => {});
            expect(instance.comp.uploadFiles).not.toHaveBeenCalled();
            instance.comp.onFileDrop({
              type: 'dragend',
              dataTransfer: { files: PNG_SMALL.target.files },
              preventDefault: () => {}
            } as NzSafeAny);
            expect(instance.comp.uploadFiles).toHaveBeenCalled();
          });
        });

        it('via onChange', () => {
          vi.spyOn(instance.comp, 'uploadFiles').mockImplementation(() => {});
          expect(instance.comp.uploadFiles).not.toHaveBeenCalled();
          instance.comp.onChange(PNG_SMALL as NzSafeAny);
          expect(instance.comp.uploadFiles).toHaveBeenCalled();
        });

        describe('via directory', () => {
          const makeFileSystemEntry = (item: Item): FileSystemEntry => {
            const isDirectory = Array.isArray(item.children);
            return {
              isDirectory,
              isFile: !isDirectory,
              file: (handle: NzSafeAny): void => {
                handle(new Item(item.name));
              },
              createReader: () => ({
                readEntries: (handle: NzSafeAny) => handle(item.children!.map(makeFileSystemEntry))
              })
            } as unknown as FileSystemEntry;
          };
          const makeDataTransferItem = (item: Item): DataTransferItem =>
            ({
              webkitGetAsEntry: () => makeFileSystemEntry(item)
            }) as DataTransferItem;

          beforeEach(() => (instance.options.directory = true));

          it('should working', () => {
            vi.spyOn(instance.comp, 'uploadFiles').mockImplementation(() => {});
            const files = {
              name: 'foo',
              children: [
                {
                  name: 'bar',
                  children: [
                    {
                      name: 'is.webp'
                    }
                  ]
                }
              ]
            };
            instance.comp.onFileDrop({
              type: 'dragend',
              dataTransfer: {
                items: [makeDataTransferItem(files)]
              },
              preventDefault: () => {}
            } as NzSafeAny);
            expect(instance.comp.uploadFiles).toHaveBeenCalled();
          });

          it('should be ignore invalid extension', () => {
            instance.options.accept = ['.webp'];
            vi.spyOn(instance.comp, 'uploadFiles').mockImplementation(() => {});
            const files = {
              name: 'foo',
              children: [
                {
                  name: 'is.jpg'
                }
              ]
            };
            instance.comp.onFileDrop({
              type: 'dragend',
              dataTransfer: {
                items: [makeDataTransferItem(files)]
              },
              preventDefault: () => {}
            } as NzSafeAny);
            expect(instance.comp.uploadFiles).not.toHaveBeenCalled();
          });
        });
      });

      describe('should be disabled upload', () => {
        beforeEach(() => {
          instance.options.disabled = true;
          fixture.detectChanges();
        });

        it('[onClick]', () => {
          vi.spyOn(instance.comp.file.nativeElement, 'click').mockImplementation(() => {});
          expect(instance.comp.file.nativeElement.click).not.toHaveBeenCalled();
          instance.comp.onClick();
          expect(instance.comp.file.nativeElement.click).not.toHaveBeenCalled();
        });

        it('[onKeyDown]', () => {
          vi.spyOn(instance.comp, 'onClick').mockImplementation(() => {});
          expect(instance.comp.onClick).not.toHaveBeenCalled();
          // instance.comp.onKeyDown(null);
          // expect(instance.comp.onClick).not.toHaveBeenCalled();
        });

        it('[onFileDrop]', () => {
          vi.spyOn(instance.comp, 'uploadFiles').mockImplementation(() => {});
          expect(instance.comp.uploadFiles).not.toHaveBeenCalled();
          instance.comp.onFileDrop({ type: 'dragover', preventDefault: () => {} } as NzSafeAny);
          expect(instance.comp.uploadFiles).not.toHaveBeenCalled();
        });

        it('[onChange]', () => {
          vi.spyOn(instance.comp, 'uploadFiles').mockImplementation(() => {});
          expect(instance.comp.uploadFiles).not.toHaveBeenCalled();
          // instance.comp.onChange(null);
          // expect(instance.comp.uploadFiles).not.toHaveBeenCalled();
        });
      });

      describe('when has destroy', () => {
        it('should be abort all uploading file', () => {
          instance.comp.onChange({
            target: {
              files: [...PNG_SMALL.target.files, ...JPG_SMALL.target.files]
            }
          } as NzSafeAny);
          expect(Object.keys(instance.comp.reqs).length).toBe(2);
          fixture.destroy();
          expect(Object.keys(instance.comp.reqs).length).toBe(0);
        });

        it('should be subsequent uploading', () => {
          instance.comp.onChange(PNG_SMALL as NzSafeAny);
          expect(Object.keys(instance.comp.reqs).length).toBe(1);
          fixture.destroy();
          instance.comp.onChange(PNG_SMALL as NzSafeAny);
          expect(Object.keys(instance.comp.reqs).length).toBe(0);
        });
      });
    });

    describe('methods', () => {
      let fixture: ComponentFixture<NzUploadBtnComponent>;
      let comp: NzUploadBtnComponent;
      let http: HttpTestingController;

      beforeEach(() => {
        TestBed.configureTestingModule({
          providers: [provideHttpClient(withInterceptorsFromDi()), provideHttpClientTesting()]
        });
        fixture = TestBed.createComponent(NzUploadBtnComponent);
        comp = fixture.debugElement.componentInstance;
        comp.options = {
          action: '/test',
          accept: 'image/png',
          filters: [],
          data: { a: 1 },
          headers: { token: 'asdf' },
          name: 'avatar',
          multiple: true,
          withCredentials: true,
          beforeUpload: () => true,
          onStart: () => {},
          onProgress: () => {},
          onSuccess: () => {},
          onError: () => {}
        } as ZipButtonOptions;
        http = TestBed.inject(HttpTestingController);
      });

      beforeEach(() => vi.useFakeTimers());
      afterEach(() => vi.useRealTimers());

      it('should uploading a png file', () => {
        vi.spyOn(comp.options as NzSafeAny, 'onStart').mockImplementation(() => {});
        vi.spyOn(comp.options as NzSafeAny, 'onProgress').mockImplementation(() => {});
        vi.spyOn(comp.options as NzSafeAny, 'onSuccess').mockImplementation(() => {});
        comp.onChange(PNG_SMALL as NzSafeAny);
        vi.advanceTimersByTime(1);
        const req = http.expectOne('/test');
        req.event({ type: 1, loaded: 10, total: 100 });
        req.flush('ok');
        expect(comp.options.onProgress).toHaveBeenCalled();
        expect(comp.options.onStart).toHaveBeenCalled();
        expect(comp.options.onSuccess).toHaveBeenCalled();
      });

      it('should contain the parameters of http request', () => {
        comp.onChange(PNG_SMALL as NzSafeAny);
        vi.advanceTimersByTime(1);
        const req = http.expectOne('/test');
        expect(req.request.withCredentials).toBe(true);
        expect(req.request.headers.get('token')).toBe('asdf');
        const body = req.request.body as FormData;
        expect(body.has('avatar')).toBe(true);
        expect(body.has('a')).toBe(true);
        req.flush('ok');
      });

      it('should filter size', () => {
        vi.spyOn(comp.options as NzSafeAny, 'onStart').mockImplementation(() => {});
        comp.options.filters = [
          {
            name: '',
            fn: (fileList: NzUploadFile[]) => fileList.filter(w => w.size! / 1024 <= 0)
          }
        ];
        comp.onChange(PNG_BIG as NzSafeAny);
        expect(comp.options.onStart).not.toHaveBeenCalled();
      });

      it('should be no request when beforeUpload is false', () => {
        vi.spyOn(comp.options as NzSafeAny, 'beforeUpload').mockReturnValue(false);
        vi.spyOn(comp.options as NzSafeAny, 'onStart').mockImplementation(() => {});
        comp.onChange(PNG_SMALL as NzSafeAny);
        expect(comp.options.beforeUpload).toHaveBeenCalled();
        expect(comp.options.onStart).not.toHaveBeenCalled();
      });

      it('should handle promise-based beforeUpload that resolves to true', async () => {
        vi.spyOn(comp.options as NzSafeAny, 'onStart').mockImplementation(() => {});
        comp.options.beforeUpload = (): Promise<boolean> => Promise.resolve(true);
        comp.onChange(PNG_SMALL as NzSafeAny);
        await Promise.resolve();
        const req = http.expectOne('/test');
        expect(comp.options.onStart).toHaveBeenCalled();
        req.flush('ok');
      });

      it('should not start upload when promise-based beforeUpload resolves to false', async () => {
        vi.spyOn(comp.options as NzSafeAny, 'onStart').mockImplementation(() => {});
        comp.options.beforeUpload = (): Promise<boolean> => Promise.resolve(false);
        comp.onChange(PNG_SMALL as NzSafeAny);
        await Promise.resolve();
        expect(comp.options.onStart).not.toHaveBeenCalled();
        http.expectNone('/test');
      });

      it('should handle promise-based beforeUpload with file transformation', async () => {
        vi.spyOn(comp.options as NzSafeAny, 'onStart').mockImplementation(() => {});
        const baseFile = new File(['modified'], 'modified.txt', { type: 'text/plain' });
        const transformedFile: NzUploadFile = {
          ...baseFile,
          uid: 'test-uid',
          name: baseFile.name,
          size: baseFile.size,
          type: baseFile.type,
          lastModified: baseFile.lastModified.toString(),
          originFileObj: baseFile
        };
        comp.options.beforeUpload = (): Promise<NzUploadFile> => Promise.resolve(transformedFile);
        comp.onChange(PNG_SMALL as NzSafeAny);
        await Promise.resolve();
        const req = http.expectOne('/test');
        expect(comp.options.onStart).toHaveBeenCalled();
        req.flush('ok');
      });

      it('should handle promise rejection in beforeUpload', async () => {
        let warnMsg = '';
        console.warn = vi.fn().mockImplementation((...res: string[]) => (warnMsg = res.join(' ')));
        vi.spyOn(comp.options as NzSafeAny, 'onStart').mockImplementation(() => {});
        comp.options.beforeUpload = (): Promise<boolean> => Promise.reject(new Error('Validation failed'));
        comp.onChange(PNG_SMALL as NzSafeAny);
        await Promise.resolve();
        await Promise.resolve();
        expect(comp.options.onStart).not.toHaveBeenCalled();
        expect(warnMsg).toContain('Unhandled upload beforeUpload error');
        http.expectNone('/test');
      });

      it('should error when request error', () => {
        vi.spyOn(comp.options as NzSafeAny, 'onStart').mockImplementation(() => {});
        vi.spyOn(comp.options as NzSafeAny, 'onSuccess').mockImplementation(() => {});
        vi.spyOn(comp.options as NzSafeAny, 'onError').mockImplementation(() => {});
        comp.onChange(PNG_SMALL as NzSafeAny);
        vi.advanceTimersByTime(1);
        http.expectOne('/test').error({ status: 403 } as unknown as ProgressEvent);
        expect(comp.options.onStart).toHaveBeenCalled();
        expect(comp.options.onError).toHaveBeenCalled();
        expect(comp.options.onSuccess).not.toHaveBeenCalled();
      });

      it('should custom request', () => {
        comp.options.customRequest = () => of(true).subscribe(() => {});
        vi.spyOn(comp.options as NzSafeAny, 'customRequest');
        comp.onChange(PNG_SMALL as NzSafeAny);
        expect(comp.options.customRequest).toHaveBeenCalled();
      });

      it('should be warn "Must return Subscription type in [nzCustomRequest] property"', () => {
        let warnMsg = '';
        vi.spyOn(console, 'warn').mockImplementation((...res: string[]) => (warnMsg = res.join(' ')));
        comp.options.customRequest = (() => {}) as NzSafeAny;
        comp.onChange(PNG_SMALL as NzSafeAny);
        expect(warnMsg).toContain(`Must return Subscription type in '[nzCustomRequest]' property`);
      });
    });
  });

  describe('rtl', () => {
    let dir: Directionality;
    beforeEach(() => {
      TestBed.configureTestingModule({
        providers: [provideMockDirectionality()]
      });
      dir = TestBed.inject(Directionality);
    });

    it('should apply rtl class in upload component', async () => {
      const fixture = TestBed.createComponent(TestUploadComponent);
      await fixture.whenStable();

      const el = fixture.debugElement.query(By.css('.ant-upload')).nativeElement as HTMLElement;
      expect(el.classList).not.toContain('ant-upload-rtl');

      dir.valueSignal.set('rtl');
      await fixture.whenStable();
      expect(el.classList).toContain('ant-upload-rtl');
    });

    it('should apply rtl class in upload list', async () => {
      const fixture = TestBed.createComponent(NzUploadListComponent);
      const el = fixture.debugElement.nativeElement as HTMLElement;
      expect(el.classList).not.toContain('ant-upload-list-rtl');

      dir.valueSignal.set('rtl');
      await fixture.whenStable();
      expect(el.classList).toContain('ant-upload-list-rtl');
    });
  });
});

@Component({
  selector: 'nz-test-upload',
  imports: [NzButtonModule, NzIconModule, NzUploadModule],
  template: `
    @if (show()) {
      <nz-upload
        #upload
        [nzType]="nzType()"
        [nzLimit]="nzLimit()"
        [nzSize]="nzSize()"
        [nzFileType]="nzFileType()"
        [nzAccept]="nzAccept"
        [nzAction]="nzAction()"
        [nzBeforeUpload]="beforeUpload()"
        [nzCustomRequest]="nzCustomRequest"
        [nzData]="nzData()"
        [nzFilter]="nzFilter()"
        [nzFileList]="nzFileList"
        [nzDisabled]="nzDisabled()"
        [nzHeaders]="nzHeaders()"
        [nzListType]="nzListType()"
        [nzMultiple]="nzMultiple()"
        [nzName]="nzName"
        [nzShowUploadList]="nzShowUploadList()"
        [nzShowButton]="nzShowButton()"
        [nzWithCredentials]="nzWithCredentials()"
        [nzPreview]="onPreview"
        [nzPreviewFile]="previewFile"
        [nzRemove]="onRemove()"
        [nzDirectory]="directory"
        [nzIconRender]="nzIconRender()"
        [nzFileListRender]="nzFileListRender()"
        [nzMaxCount]="nzMaxCount()"
        (nzFileListChange)="nzFileList = $event; nzFileListChange($event)"
        (nzChange)="nzChange($event)"
      >
        <button nz-button>
          <nz-icon nzType="upload" />
          <span>Click to Upload</span>
        </button>
      </nz-upload>
    }
    <ng-template #customIconRender>
      <span class="customIconRender">asdf</span>
    </ng-template>
    <ng-template #fileListRender>
      <span class="fileListRender">asdf</span>
    </ng-template>
  `
})
class TestUploadComponent {
  @ViewChild('upload', { static: false }) comp!: NzUploadComponent;
  @ViewChild('customIconRender', { static: false }) customIconRender!: NzIconRenderTemplate;
  @ViewChild('fileListRender', { static: false }) fileListRender!: TemplateRef<{ $implicit: NzUploadFile[] }>;
  readonly show = signal(true);
  readonly nzType = signal<NzUploadType>('select');
  readonly nzLimit = signal(0);
  readonly nzSize = signal(0);
  readonly nzFileType = signal<NzSafeAny>(undefined);
  nzAccept = 'image/png';
  readonly nzAction = signal<string | ((file: NzUploadFile) => string | Observable<string>)>('/upload');
  _beforeUpload = false;
  _beforeUploadList: NzUploadFile[] = [];
  readonly beforeUpload = signal<NzSafeAny>((_file: NzUploadFile, fileList: NzUploadFile[]): NzSafeAny => {
    this._beforeUpload = true;
    this._beforeUploadList = fileList;
    return true;
  });
  nzCustomRequest: NzSafeAny;
  readonly nzData = signal<NzSafeAny>(undefined);
  readonly nzFilter = signal<UploadFilter[]>([]);
  private readonly nzFileListValue = signal<NzUploadFile[] | null>([]);

  get nzFileList(): NzUploadFile[] {
    return this.nzFileListValue()!;
  }

  set nzFileList(value: NzUploadFile[] | null) {
    this.nzFileListValue.set(value);
  }
  readonly nzDisabled = signal(false);
  readonly nzHeaders = signal<NzSafeAny>({});
  readonly nzListType = signal<NzUploadListType>('text');
  readonly nzMultiple = signal(false);
  nzName = 'file';
  readonly nzShowUploadList = signal<boolean | NzShowUploadList>(true);
  readonly nzShowButton = signal(true);
  readonly nzWithCredentials = signal(false);
  readonly nzIconRender = signal<NzIconRenderTemplate | null>(null);
  readonly nzFileListRender = signal<TemplateRef<{ $implicit: NzUploadFile[] }> | null>(null);
  readonly nzMaxCount = signal<number | undefined>(undefined);
  _onPreview = false;
  onPreview = (): void => {
    this._onPreview = true;
  };
  previewFile!: (file: NzUploadFile) => Observable<string>;
  _onRemove = false;
  readonly onRemove = signal<undefined | ((file: NzUploadFile) => boolean | Observable<boolean>)>((): boolean => {
    this._onRemove = true;
    return true;
  });
  _nzChange!: NzUploadChangeParam;

  nzChange(value: NzUploadChangeParam): void {
    this._nzChange = value;
  }

  nzFileListChange(value: NzSafeAny): void {
    this._nzChange = value;
  }

  directory = false;
}

@Component({
  selector: 'nz-test-upload-btn',
  imports: [NzUploadBtnComponent],
  template: `<div nz-upload-btn #btn [options]="options" class="test">UPLOAD</div>`
})
class TestUploadBtnComponent {
  @ViewChild('btn', { static: false }) comp!: NzUploadBtnComponent;
  options: ZipButtonOptions = {
    disabled: false,
    openFileDialogOnClick: true,
    filters: [],
    customRequest: undefined,
    onStart: () => {},
    onError: () => {}
  };
}
