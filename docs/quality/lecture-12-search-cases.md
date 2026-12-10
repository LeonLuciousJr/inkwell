# Lecture 12: PostService.search test cases

| Technique | Input | Expected outcome |
|---|---|---|
| Black-box: match | `modularity`, default pagination | Repository result returned and defaults passed |
| Black-box: no match | `missing` | Empty posts, `hasMore: false` |
| Boundary/partition: pagination | `design`, page 2, page size 5 | Requested pagination passed to strategy |
| White-box: failure | Repository rejects | Error propagates to caller |

These isolated tests mock the repository; they do not verify actual PostgreSQL substring or tag matching.
