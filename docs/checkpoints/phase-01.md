# Phase 01 rollback checkpoint

- Human-readable name: **Phase 01**
- Annotated Git tag: `Phase-01`
- Rollback branch: `rollback/phase-01`
- Baseline commit: `02abb80601dabc864f8e1ae9bd3534e1e4706a8a`
- Recorded: 21 December 2026 (Asia/Singapore)
- Production URL: https://authorgaurav.com/
- Original source checkout: `C:/Users/gaura/authorgaurav/authorgaurav-repo`
- Original branch and HEAD: `main`, `c1bf63e9acbfc95780f7023c4b726b2d6c412fb4`
- Remote main at inspection: `bddc86a7cee64ab439dfe5d1ab2e74bb41a2238d`
- Production deployment evidence: [successful Deploy to GitHub Pages run 151](https://github.com/gauravmishra65/authorgaurav/actions/runs/50707366138), for remote main above. This is deployment-record evidence; the live page does not expose a runtime commit SHA.
- Working branch: `phase-01-release-status`
- Database: Supabase project `amblonweizpfqdebersh`, `public.authorgaurav_books`
- Backup: [phase-01-books-before.json](../../backups/phase-01-books-before.json), all 15 complete rows.
- Backup SHA-256: `71e602af9db9fa5d83469805cb19025d68fdd42ba6b1693f20f3616457d96bff`
- Status: **Preserved; tag and rollback branch point to the same commit.**

The checkpoint is in the isolated repository under this task's `outputs/authorgaurav-phase-01`. The original checkout was not modified. Its existing tracked homepage/news/style/testimonial/sitemap changes and two untracked source files (BookCarousel and excerpt) were preserved in a baseline snapshot commit. No .env, secrets, caches, local agent settings, screenshots, or test reports were committed.

After creating the immutable checkpoint, current production commits were merged locally while retaining the original work. The integration baseline is `0a0ea3e1fa0742537b53cf5df2ba81efca063935`; the only merge conflict was Home.tsx, resolved to preserve the reading-mood links and current Jyotish promotion. The Phase-01 tag was never moved. Review Phase 01 changes against this integration baseline to exclude those pre-existing production updates.

## Recovery

To inspect the checkpoint without discarding current work:

```sh
git show Phase-01 --stat
git rev-parse 'Phase-01^{commit}'
git rev-parse rollback/phase-01
git worktree add ../authorgaurav-phase-01-restore -b restore/phase-01 Phase-01
```

Choose a new restore-directory/branch name if those already exist. The restored tag represents the original local baseline; the integration baseline above also preserves the newer production changes.

The database has not been modified. No database restore is currently necessary. If the proposed SQL is later approved, retain the backup and restore only the affected fields after checking for intervening edits. Do not blindly replace the live table. A deployment rollback requires separate explicit approval.

No branch, tag, database patch, or build was pushed or deployed.
