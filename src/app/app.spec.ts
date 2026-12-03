import { TestBed } from '@angular/core/testing'
import { App } from './app'
import { testProviders } from '../testing/test-providers'

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: testProviders,
    }).compileComponents()
  })

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App)
    const app = fixture.componentInstance
    expect(app).toBeTruthy()
  })

  it('should render the header and the navigation', async () => {
    const fixture = TestBed.createComponent(App)
    await fixture.whenStable()
    const compiled = fixture.nativeElement as HTMLElement

    expect(compiled.querySelector('header')).toBeTruthy()
    expect(compiled.querySelector('nav[aria-label="Navigation principale"]')).toBeTruthy()
  })
})
