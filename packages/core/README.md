# @s-hirano-ist/s-core

Domain layer for s-private application, following Clean Architecture and Domain-Driven Design principles.

## Overview

This package contains the core domain logic for the s-private content management system, including:

- **Domain Entities**: Core business objects with their invariants
- **Repository Interfaces**: Abstraction for data access (dependency inversion)
- **Domain Services**: Complex business logic that doesn't belong to a single entity
- **Domain Events**: Events emitted during domain operations
- **Value Objects & Types**: Domain-specific types and constants

## Workspace usage

This is an internal workspace package. Add it with `workspace:*` inside this repository. It is not published independently; the CLI bundles its required code.

## Imports

Import from the subpaths in [package.json](package.json).

```typescript
import { articleEntity } from "@s-hirano-ist/s-core/articles/entities/article-entity";
```

See the [domain model](../../docs/domain-model.md) for ownership and lifecycle rules.

## Tests

Run the core project from the repository root.

```bash
pnpm exec vp test run --project core
```

## License

AGPL-3.0

## Repository

[s-private](https://github.com/s-hirano-ist/s-private)
