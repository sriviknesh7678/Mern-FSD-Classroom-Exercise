# Exercise 03 — Try It Yourself: Many-to-Many Design (Joint Bank Accounts)

## 1. Collection Diagram (`Customer` and `Account`)

Using a separate linking collection (`AccountHolder`) to model the M:M relationship:

```mermaid
erDiagram
    CUSTOMERS {
        ObjectId _id PK
        string name
        string email UK
        number age
        date createdAt
        date updatedAt
    }
    ACCOUNTS {
        ObjectId _id PK
        string accountNumber UK
        string accountType
        number balance
        date createdAt
        date updatedAt
    }
    ACCOUNT_HOLDERS {
        ObjectId _id PK
        ObjectId customer FK
        ObjectId account FK
        string holderRole
        date joinedAt
    }

    CUSTOMERS ||--o{ ACCOUNT_HOLDERS : "holds"
    ACCOUNTS ||--o{ ACCOUNT_HOLDERS : "has holders"
```

## 2. Choice: Separate Linking Collection vs Array of IDs

I choose a **separate linking collection** (`account_holders`) instead of storing arrays of IDs on `Customer` or `Account`. Storing IDs in a single collection guarantees atomic uniqueness via a compound index and eliminates the risk of two arrays falling out of sync during updates. It also makes it easy to store relationship-specific metadata—such as `holderRole` (`PRIMARY` or `JOINT`) and `joinedAt`—without bloating either parent document.

## 3. Querying, Duplicate Prevention, and Deleting a Customer

- **Find all accounts of one customer:** Query `AccountHolder.find({ customer: customerId }).populate("account")` (and extract the populated `account` documents).
- **Prevent the same holder from being added twice:** Create a compound unique index on the linking collection: `accountHolderSchema.index({ account: 1, customer: 1 }, { unique: true })`, which raises MongoDB duplicate key error `11000` on duplicates.
- **Handle deleting a customer:** Delete all linking rows for that customer (`AccountHolder.deleteMany({ customer: customerId })`) and decide per business rules whether any `Account` with zero remaining holders should also be closed/deleted (or blocked from deletion while active joint accounts remain).
