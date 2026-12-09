# Inkwell Design Classes — v1

## User (entity)
- id: string
- email: string (unique)
- displayName: string
- passwordHash: string
- isVerified: boolean
- createdAt: DateTime
- verifyPassword(plain: string): boolean

## Post (entity)
- id: string
- authorId: string
- title: string
- body: string
- status: PostStatus (DRAFT | PUBLISHED)
- publishedAt: DateTime | null
- createdAt: DateTime
- publish(): void
- isEditableBy(userId: string): boolean

Relationship: User "1" --> "*" Post (authors)

### Design decisions
- Post.status uses fixed values (DRAFT, PUBLISHED), not free text. Adding ARCHIVED later requires a schema change.
- authorId is stored directly on Post because each post has exactly one author.
- AuthService, not User, owns password hashing and verification.
