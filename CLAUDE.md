# CLAUDE.md

> **AI Assistant Guide for Repository: christophersbrain/site**
>
> This document provides guidance for AI assistants working on this codebase.

## Repository Overview

### Current State

This is a **new, empty repository** for a personal website/site project. As of now, the repository contains only this CLAUDE.md file. No technology stack, framework, or project structure has been chosen yet.

### Purpose

Personal website/site for `christophersbrain`. The specific features, design, and technology choices are to be determined by the repository owner.

### Repository

- **Owner**: christophersbrain
- **Name**: site
- **Default Branch**: `master`

---

## Project Structure

```
site/
└── CLAUDE.md          # This file — AI assistant guide
```

This is a greenfield project. When setting up the project, the AI assistant should:

1. Ask the owner what type of site they want (static site, blog, portfolio, web app, etc.)
2. Ask about preferred technology stack
3. Set up the project structure accordingly
4. Update this CLAUDE.md to reflect the chosen stack and structure

---

## Development Workflow

### Branch Strategy

- **Default Branch**: `master`
- **Feature Branches**: `claude/<feature-name>-<session-id>`
- **Bug Fixes**: `claude/<fix-name>-<session-id>`

All Claude Code branches **must** start with `claude/` and include the session ID.

### Git Operations

```bash
# Push with upstream tracking
git push -u origin <branch-name>

# On network failure, retry up to 4 times with exponential backoff (2s, 4s, 8s, 16s)
```

### Commit Conventions

Follow conventional commit format:

```
<type>(<scope>): <subject>
```

**Types**: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`

**Examples**:
```
feat(home): add hero section with responsive layout
fix(nav): resolve mobile menu not closing on link click
docs(claude): update CLAUDE.md with project setup details
chore(deps): add tailwindcss dependency
```

### Pull Request Process

1. Create feature branch from `master`
2. Implement changes with clear, atomic commits
3. Write/update tests for new functionality
4. Update documentation as needed
5. Push to remote branch
6. Create pull request with detailed description

---

## Code Conventions

### General Principles

1. **Clarity over Cleverness**: Write code that's easy to understand
2. **DRY**: Avoid code duplication
3. **YAGNI**: Don't add unnecessary features
4. **KISS**: Prefer simple solutions
5. **Single Responsibility**: Each function/component should do one thing well

### Documentation Standards

- Add inline comments explaining "why", not "what"
- Document public APIs and component props
- Keep this CLAUDE.md updated when the project structure or stack changes

---

## AI Assistant Guidelines

### Core Principles

1. **Read Before Writing**: Always read existing code before making changes
2. **Respect Existing Patterns**: Follow established patterns in the codebase
3. **Minimize Changes**: Only modify what's necessary for the task
4. **Test Changes**: Verify changes work as expected
5. **Document Changes**: Update this file and other docs when adding significant features

### File Operations

- **Prefer Editing**: Use Edit tool over Write for existing files
- **Check Before Creating**: Don't create files that might already exist
- **Preserve Style**: Match existing indentation, formatting, and conventions

### Task Planning

- Use TodoWrite to track multi-step tasks
- Break complex tasks into smaller steps
- Mark todos as completed in real-time

### Code Review Checklist

Before committing, verify:

- [ ] Code follows project conventions
- [ ] No security vulnerabilities introduced
- [ ] No unnecessary changes or over-engineering
- [ ] Tests pass (once testing is set up)
- [ ] Documentation updated if applicable

### Common Pitfalls to Avoid

1. Don't over-engineer — avoid adding features not requested
2. Don't guess — if uncertain, explore the codebase or ask the user
3. Don't break existing code — test that existing functionality still works
4. Don't ignore patterns — follow existing architectural decisions

---

## Getting Started (For AI Assistants)

Since this is a new repository, the first meaningful task will likely be **project initialization**. When that happens:

1. **Clarify requirements** — ask what kind of site, preferred stack, and features
2. **Initialize the project** — set up the chosen framework/tooling
3. **Update this file** — replace the sections below with real commands and structure

### Sections to Fill In After Project Setup

Once the project has a tech stack, update this file with:

- **Technology Stack**: Framework, language, build tools, and versions
- **Setup Commands**: `npm install`, `pip install`, etc.
- **Dev Server**: How to run locally
- **Build Commands**: How to build for production
- **Test Commands**: How to run tests
- **Deployment**: How and where the site is deployed
- **Key Files**: Important files and their purposes
- **Environment Variables**: Any required env vars

---

## Maintenance

### Keeping CLAUDE.md Updated

Update this file when:

- Project structure changes significantly
- New technologies or tools are adopted
- Development workflows are modified
- New conventions are established
- Common issues are identified

**Last Updated**: 2026-02-28
