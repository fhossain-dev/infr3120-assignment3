## Bonus Assignment - OAuth Authentication

StudyTrack has been extended to support OAuth
authentication using Google and GitHub accounts.

### Authentication Features

- Google OAuth 2.0 authentication.
- GitHub OAuth authentication.
- Session-based authentication using Passport.js.
- Login and logout functionality.
- Dynamic authenticated user navigation.
- Guest read-only access to assignment records.
- Protected Create, Update and Delete operations.
- Server-side authentication middleware.
- Same-origin validation for modification requests.
- Environment variables for sensitive credentials.

### Access Permissions

| Operation | Guest | Authenticated User |
|-----------|-------|--------------------|
| View Assignments | Yes | Yes |
| Create Assignments | No | Yes |
| Edit Assignments | No | Yes |
| Delete Assignments | No | Yes |

### Bonus Development Environment

The bonus implementation uses a separate Git branch,
MongoDB database and database user to preserve the
original Assignment 3 implementation.

- Branch: bonus-authentication
- Database: StudyTrackBonus