import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ProductsService } from './products';
import { environment } from 'src/environments/environments';

describe('Environment Configuration', () => {
  let service: ProductsService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ProductsService]
    });
    service = TestBed.inject(ProductsService);
  });

  it('should have environment configuration', () => {
    expect(environment).toBeDefined();
    expect(environment.apiBaseUrl).toBeDefined();
    expect(environment.assetsUrl).toBeDefined();
    expect(environment.appName).toBeDefined();
    expect(environment.version).toBeDefined();
  });

  it('should be in development mode', () => {
    expect(environment.production).toBe(false);
  });

  it('should have correct API URLs', () => {
    expect(environment.apiBaseUrl).toBe('http://localhost:3000/api');
    expect(environment.assetsUrl).toBe('/assets');
  });
});