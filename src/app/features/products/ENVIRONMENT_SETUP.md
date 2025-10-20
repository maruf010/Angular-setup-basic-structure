# Environment Configuration Setup

This document explains the environment configuration setup for the Angular ecommerce application.

## Environment Files

### Development Environment (`src/environments/environments.ts`)
```typescript
export const environment = {
  production: false,
  apiBaseUrl: 'http://localhost:3000/api', // Development API URL
  assetsUrl: '/assets',
  appName: 'Learn Angular Basics',
  version: '1.0.0'
};
```

### Production Environment (`src/environments/environment.prod.ts`)
```typescript
export const environment = {
  production: true,
  apiBaseUrl: 'https://api.ecommerce.com', // Production API URL
  assetsUrl: '/assets',
  appName: 'Ecommerce App',
  version: '1.0.0'
};
```

## Usage in Services

The `ProductsService` demonstrates how to use environment configuration:

```typescript
import { environment } from '../../../../environments/environments';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  private readonly apiUrl = environment.apiBaseUrl;
  private readonly assetsUrl = environment.assetsUrl;

  getAll(): Observable<Product[]> {
    // In development, using assets/products.json
    // In production, this would be: `${this.apiUrl}/products`
    return this.http.get<Product[]>(`${this.assetsUrl}/products.json`);
  }
}
```

## Environment Properties

- **production**: Boolean flag indicating if running in production mode
- **apiBaseUrl**: Base URL for API endpoints
- **assetsUrl**: Base URL for static assets
- **appName**: Application name
- **version**: Application version

## Benefits

1. **Environment-specific configuration**: Different settings for dev/prod
2. **Centralized configuration**: All environment variables in one place
3. **Type safety**: TypeScript interfaces ensure correct usage
4. **Easy deployment**: Angular CLI automatically uses correct environment file

## Testing

Environment configuration is tested in `products.spec.ts` to ensure:
- Environment object is properly defined
- All required properties exist
- Development mode is correctly set
- API URLs are properly configured
