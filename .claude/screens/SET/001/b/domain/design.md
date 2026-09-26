# SET-001 — Domain Design (User Settings)

## Bounded Context: User Management

## Ubiquitous Language

| Term                  | Definition        |
|-----------------------|-------------------|
| User                  | Người dùng        |
| Profile               | Thông tin cá nhân |
| Notification Settings | Cài đặt thông báo |
| Security Settings     | Cài đặt bảo mật   |
| Session               | Phiên đăng nhập   |

---

## Aggregates

### User (Aggregate Root)

```typescript
interface User {
  id: string;
  email: string;
  password: string;
  
  // Profile
  fullName: string;
  phone?: string;
  dateOfBirth?: Date;
  address?: string;
  avatarUrl?: string;
  
  // Settings
  notificationSettings: NotificationSettings;
  securitySettings: SecuritySettings;
  
  // Status
  status: UserStatus;
  emailVerified: boolean;
  phoneVerified: boolean;
  
  // Timestamps
  createdAt: Date;
  updatedAt: Date;
}

type UserStatus = 'ACTIVE' | 'SUSPENDED' | 'DELETED';
```

### NotificationSettings Value Object

```typescript
interface NotificationSettings {
  // Email
  emailOrder: boolean;
  emailDividend: boolean;
  emailWeeklyReport: boolean;
  emailMonthlyReport: boolean;
  emailPromotions: boolean;
  
  // Push
  pushOrder: boolean;
  pushDividend: boolean;
  pushPriceAlert: boolean;
  pushNews: boolean;
  
  // SMS
  smsOtp: boolean;
  smsSecurity: boolean;
}
```

### SecuritySettings Value Object

```typescript
interface SecuritySettings {
  twoFactorEnabled: boolean;
  twoFactorMethod: 'SMS' | 'APP';
  twoFactorPhone?: string;
  lastPasswordChange?: Date;
}
```

### Session Entity

```typescript
interface Session {
  id: string;
  userId: string;
  device: string;
  browser: string;
  os: string;
  ipAddress: string;
  userAgent: string;
  isCurrent: boolean;
  createdAt: Date;
  expiresAt: Date;
  lastActiveAt: Date;
}
```

---

## Domain Services

```typescript
class UserService {
  // Profile
  getProfile(userId: string): User;
  updateProfile(userId: string, data: ProfileUpdate): User;
  uploadAvatar(userId: string, file: File): string;
  
  // Notifications
  getNotificationSettings(userId: string): NotificationSettings;
  updateNotificationSettings(userId: string, settings: NotificationSettings): NotificationSettings;
  
  // Security
  changePassword(userId: string, currentPassword: string, newPassword: string): void;
  enableTwoFactor(userId: string, method: 'SMS' | 'APP'): TwoFactorSetup;
  disableTwoFactor(userId: string): void;
  getSessions(userId: string): Session[];
  revokeSession(sessionId: string): void;
  revokeAllSessions(userId: string): void;
}

interface ProfileUpdate {
  fullName?: string;
  phone?: string;
  dateOfBirth?: Date;
  address?: string;
}
```

---

## Domain Events

```typescript
interface ProfileUpdated {
  eventType: 'ProfileUpdated';
  userId: string;
  fields: string[];
  timestamp: Date;
}

interface AvatarChanged {
  eventType: 'AvatarChanged';
  userId: string;
  oldUrl?: string;
  newUrl: string;
  timestamp: Date;
}

interface PasswordChanged {
  eventType: 'PasswordChanged';
  userId: string;
  timestamp: Date;
}

interface TwoFactorEnabled {
  eventType: 'TwoFactorEnabled';
  userId: string;
  method: 'SMS' | 'APP';
  timestamp: Date;
}

interface TwoFactorDisabled {
  eventType: 'TwoFactorDisabled';
  userId: string;
  timestamp: Date;
}

interface SessionRevoked {
  eventType: 'SessionRevoked';
  userId: string;
  sessionId: string;
  timestamp: Date;
}
```

---

## Business Rules

1. **Password Policy**
    - Min 8 characters
    - At least 1 uppercase letter
    - At least 1 number
    - Cannot reuse last 5 passwords

2. **Two-Factor Authentication**
    - Method: SMS or Authenticator App
    - Required for: Password change, withdrawal
    - SMS: 6-digit code, expires in 5 minutes

3. **Session Management**
    - Max 5 active sessions
    - Session expires after 30 days of inactivity
    - Can revoke individual sessions or all at once

4. **Avatar**
    - Max size: 5MB
    - Formats: JPG, PNG, GIF
    - Auto-resize to 200x200px

---

## API Contract

### Profile Endpoints

```typescript
// GET /api/users/profile
// Response: User

// PUT /api/users/profile
// Request: ProfileUpdate
// Response: User

// POST /api/users/avatar
// Request: FormData (file)
// Response: { url: string }
```

### Notifications Endpoints

```typescript
// GET /api/users/notifications
// Response: NotificationSettings

// PUT /api/users/notifications
// Request: NotificationSettings
// Response: NotificationSettings
```

### Security Endpoints

```typescript
// PUT /api/users/password
// Request: { currentPassword: string, newPassword: string }

// GET /api/users/2fa
// Response: SecuritySettings

// POST /api/users/2fa/enable
// Request: { method: 'SMS' | 'APP' }
// Response: TwoFactorSetup

// DELETE /api/users/2fa

// GET /api/sessions
// Response: Session[]

// DELETE /api/sessions/:id

// DELETE /api/sessions (revoke all)
```
