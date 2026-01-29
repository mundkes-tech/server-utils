# @mohilmundke/server-utils

Simple backend helpers for daily use. Provides utility functions and classes to simplify common backend tasks in Node.js and Next.js projects.

## Installation

```bash
npm install @mohilmundke/server-utils
```

## Usage

Import the utilities you need:

```typescript
import { ok, fail, AppError, appError, safe, getEnv } from '@mohilmundke/server-utils';
```

## API Reference

### Response Helpers

#### `ok(data: any, message = "Success")`
Returns a standard success response object.

```typescript
ok({ user: "John" });
// { success: true, message: "Success", data: { user: "John" } }
```

#### `fail(message = "Error", code = "Error")`
Returns a standard error response object.

```typescript
fail("Not found", "NOT_FOUND");
// { success: false, code: "NOT_FOUND", message: "Not found" }
```

### Error Helpers

#### `AppError`
Custom error class for application errors.

```typescript
throw new AppError("NOT_FOUND", "Resource not found", 404);
```

#### `appError(code: string, message: string, status?: number)`
Factory function for `AppError`.

```typescript
throw appError("UNAUTHORIZED", "Unauthorized access", 401);
```

### Async Helper

#### `safe(fn)`
Wraps an async function to catch and log errors.

```typescript
const safeHandler = safe(async (req, res) => {
	// ...
});
```

### Environment Helper

#### `getEnv(key: string): string`
Fetches an environment variable or throws if missing.

```typescript
const dbUrl = getEnv("DATABASE_URL");
```

## License

MIT
