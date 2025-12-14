# CLAUDE.md

> **AI Assistant Guide for Repository: christophersbrain/site**
>
> This document provides comprehensive guidance for AI assistants working on this codebase. It explains the project structure, development workflows, conventions, and best practices.

## Table of Contents

- [Repository Overview](#repository-overview)
- [Project Structure](#project-structure)
- [Technology Stack](#technology-stack)
- [Development Workflow](#development-workflow)
- [Code Conventions](#code-conventions)
- [AI Assistant Guidelines](#ai-assistant-guidelines)
- [Common Tasks](#common-tasks)
- [Testing Strategy](#testing-strategy)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)

---

## Repository Overview

### Purpose
**TODO**: Describe the main purpose and goals of this project.

### Key Features
**TODO**: List the primary features and capabilities.

### Target Audience
**TODO**: Define who uses this project (developers, end-users, etc.).

---

## Project Structure

```
site/
├── src/                # Source code
├── tests/             # Test files
├── docs/              # Documentation
├── config/            # Configuration files
├── scripts/           # Build and utility scripts
└── public/            # Static assets
```

**TODO**: Update this structure based on actual project organization.

### Key Directories

- **`src/`**: Main application source code
  - **TODO**: Describe subdirectory organization
- **`tests/`**: Unit, integration, and e2e tests
- **`docs/`**: Additional documentation and guides
- **`config/`**: Environment and build configurations
- **`scripts/`**: Development and deployment scripts
- **`public/`**: Static files served directly

---

## Technology Stack

### Core Technologies
**TODO**: List primary technologies (e.g., React, Node.js, Python, etc.)

### Dependencies
**TODO**: Document key dependencies and their purposes

### Build Tools
**TODO**: List build tools (webpack, vite, etc.)

### Version Requirements
**TODO**: Specify required versions for runtime, package manager, etc.

---

## Development Workflow

### Setting Up the Development Environment

```bash
# Clone the repository
git clone <repository-url>
cd site

# Install dependencies
# TODO: Add appropriate package manager commands
# npm install
# or
# pip install -r requirements.txt
# or
# cargo build
```

### Branch Strategy

- **Feature Branches**: `claude/feature-name-<session-id>`
- **Bug Fixes**: `claude/fix-name-<session-id>`
- **Main Branch**: **TODO**: Specify (main/master/develop)

**Important**: All Claude Code branches MUST start with `claude/` and include the session ID.

### Commit Conventions

Follow conventional commit format:

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types**:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

**Examples**:
```
feat(auth): add OAuth2 authentication
fix(api): resolve rate limiting issue
docs(readme): update installation instructions
```

### Pull Request Process

1. Create feature branch from main branch
2. Implement changes with clear, atomic commits
3. Write/update tests for new functionality
4. Update documentation as needed
5. Push to remote branch
6. Create pull request with detailed description
7. Address review feedback
8. Merge after approval

---

## Code Conventions

### General Principles

1. **Clarity over Cleverness**: Write code that's easy to understand
2. **DRY (Don't Repeat Yourself)**: Avoid code duplication
3. **YAGNI (You Aren't Gonna Need It)**: Don't add unnecessary features
4. **KISS (Keep It Simple, Stupid)**: Prefer simple solutions
5. **Single Responsibility**: Each function/class should do one thing well

### Naming Conventions

**TODO**: Define naming conventions for your stack

**Example for JavaScript/TypeScript**:
- **Variables**: camelCase (`userName`, `isActive`)
- **Constants**: UPPER_SNAKE_CASE (`MAX_RETRY_COUNT`, `API_BASE_URL`)
- **Functions**: camelCase, verb-based (`getUserData`, `calculateTotal`)
- **Classes**: PascalCase (`UserService`, `DatabaseConnection`)
- **Files**: kebab-case (`user-service.ts`, `auth-middleware.ts`)

### Code Style

**TODO**: Specify linting and formatting tools
- Linter: ESLint, Pylint, Clippy, etc.
- Formatter: Prettier, Black, rustfmt, etc.
- Config files: `.eslintrc`, `.prettierrc`, etc.

### Documentation Standards

- **Functions**: Document parameters, return values, and side effects
- **Classes**: Describe purpose and responsibilities
- **Modules**: Explain what the module provides
- **Complex Logic**: Add inline comments explaining "why", not "what"

**TODO**: Provide examples in your project's language

---

## AI Assistant Guidelines

### Core Principles for AI Assistants

1. **Read Before Writing**: Always read existing code before making changes
2. **Respect Existing Patterns**: Follow established patterns in the codebase
3. **Minimize Changes**: Only modify what's necessary for the task
4. **Test Your Changes**: Verify changes work as expected
5. **Document Changes**: Update relevant documentation

### File Operations

- **Prefer Editing**: Use Edit tool over Write for existing files
- **Check Before Creating**: Don't create files that might already exist
- **Preserve Style**: Match existing indentation, formatting, and conventions

### Task Planning

- **Use TodoWrite**: Track multi-step tasks with the TodoWrite tool
- **Break Down Complex Tasks**: Split large tasks into manageable steps
- **Update Progress**: Mark todos as in_progress and completed in real-time

### Git Operations

- **Branch Naming**: Always use `claude/` prefix with session ID
- **Commit Messages**: Follow conventional commit format
- **Push Strategy**: Use `git push -u origin <branch-name>`
- **Retry Logic**: Retry failed network operations up to 4 times with exponential backoff

### Code Review Checklist

Before committing, verify:

- [ ] Code follows project conventions
- [ ] No security vulnerabilities introduced
- [ ] Tests pass (if applicable)
- [ ] Documentation updated (if applicable)
- [ ] No unnecessary changes or over-engineering
- [ ] Error handling is appropriate
- [ ] Performance considerations addressed

### Common Pitfalls to Avoid

1. **Don't Over-Engineer**: Avoid adding features not requested
2. **Don't Guess**: If uncertain, explore the codebase or ask
3. **Don't Break Existing Code**: Test that existing functionality still works
4. **Don't Skip Documentation**: Update docs when changing APIs
5. **Don't Ignore Patterns**: Follow existing architectural decisions

---

## Common Tasks

### Adding a New Feature

1. Understand requirements and scope
2. Explore existing related code
3. Plan implementation (use TodoWrite for complex features)
4. Implement following existing patterns
5. Add tests
6. Update documentation
7. Commit and push

### Fixing a Bug

1. Reproduce the bug
2. Locate the problematic code
3. Understand the root cause
4. Implement minimal fix
5. Verify the fix resolves the issue
6. Add regression test if applicable
7. Commit with clear bug fix message

### Refactoring Code

1. Identify code smell or improvement opportunity
2. Ensure tests exist for current behavior
3. Make incremental changes
4. Run tests after each change
5. Verify no functionality breaks
6. Document architectural changes if significant

### Running Tests

**TODO**: Add specific commands for your project

```bash
# Unit tests
# npm test
# pytest
# cargo test

# Integration tests
# npm run test:integration

# E2E tests
# npm run test:e2e

# Coverage
# npm run test:coverage
```

### Building the Project

**TODO**: Add build commands

```bash
# Development build
# npm run build:dev

# Production build
# npm run build:prod

# Watch mode
# npm run watch
```

### Running Locally

**TODO**: Add local development commands

```bash
# Start development server
# npm run dev
# python manage.py runserver
# cargo run

# Access at: http://localhost:PORT
```

---

## Testing Strategy

### Test Organization

**TODO**: Describe test structure

- **Unit Tests**: Test individual functions/classes in isolation
- **Integration Tests**: Test component interactions
- **E2E Tests**: Test complete user workflows
- **Performance Tests**: Verify performance requirements

### Writing Tests

**TODO**: Provide examples and guidelines for writing tests

### Test Coverage Goals

**TODO**: Define coverage targets (e.g., minimum 80% coverage)

---

## Deployment

### Environments

**TODO**: List deployment environments

- **Development**: Local development
- **Staging**: Pre-production testing
- **Production**: Live environment

### Deployment Process

**TODO**: Document deployment steps

1. Ensure all tests pass
2. Build production bundle
3. Run deployment script
4. Verify deployment
5. Monitor for issues

### Environment Variables

**TODO**: List required environment variables

```bash
# Example:
# API_KEY=your_api_key
# DATABASE_URL=postgresql://...
# NODE_ENV=production
```

---

## Troubleshooting

### Common Issues

**TODO**: Document common problems and solutions

#### Issue: Dependency Installation Fails

**Solution**: **TODO**

#### Issue: Tests Failing Locally

**Solution**: **TODO**

#### Issue: Build Errors

**Solution**: **TODO**

### Debug Mode

**TODO**: Explain how to enable verbose logging or debug mode

### Getting Help

- Check existing issues in repository
- Review documentation
- Consult team members or maintainers
- Create detailed issue with reproduction steps

---

## Project-Specific Notes

### Important Considerations

**TODO**: Add any project-specific warnings, gotchas, or important notes

### Performance Considerations

**TODO**: Document performance-critical sections or optimization guidelines

### Security Considerations

**TODO**: List security best practices specific to this project

- Input validation requirements
- Authentication/authorization patterns
- Sensitive data handling
- API security measures

---

## Maintenance

### Keeping CLAUDE.md Updated

This file should be updated when:

- Project structure changes significantly
- New technologies or tools are adopted
- Development workflows are modified
- New conventions are established
- Common issues are identified

**Last Updated**: 2025-12-14
**Maintainer**: AI Assistant

---

## Quick Reference

### Essential Commands

```bash
# TODO: Add frequently used commands for quick reference
# Install dependencies:
# Build project:
# Run tests:
# Start dev server:
# Deploy:
```

### Key Files

**TODO**: List important files and their purposes

- `package.json` / `requirements.txt` / `Cargo.toml`: Dependencies
- `README.md`: Project introduction
- `.env.example`: Environment variable template
- Configuration files: **TODO**

### Useful Links

**TODO**: Add relevant links

- [Project Documentation](#)
- [API Documentation](#)
- [Contributing Guidelines](#)
- [Issue Tracker](#)

---

## Notes for AI Assistants

### When First Working on This Repository

1. Read this entire document
2. Explore the codebase structure
3. Read the README.md
4. Check recent commits to understand recent work
5. Review any open issues or pull requests
6. Familiarize yourself with the tech stack

### Before Making Changes

1. Understand the full scope of the task
2. Search for existing similar implementations
3. Read the files you'll be modifying
4. Plan your approach (use TodoWrite for complex tasks)
5. Consider impacts on existing functionality

### After Making Changes

1. Test your changes thoroughly
2. Update relevant documentation
3. Review your own changes for quality
4. Ensure commit messages are descriptive
5. Push to the correct branch with proper naming

---

**Remember**: This document is a living guide. Keep it updated as the project evolves. When in doubt, preserve existing patterns and ask for clarification rather than making assumptions.
