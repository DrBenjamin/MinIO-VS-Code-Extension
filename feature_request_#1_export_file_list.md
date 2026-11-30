---
name: Feature request
about: Idea for this project
title: "Bucket file list export"
labels: enhancement
assignees: 'Copilot'

---

## File list export
`Export file list` should list all files in a bucket. The feature should be 
available on each bucket, as a symbol (text would clutter to much). All files in
the root and in subfolders should be included.

## Alternative file list export for (sub-)folders
The same should be possible for single folders only.

## Which component(s) does this affect?
- [X] Interface
- [ ] MinIO transfers
- [ ] Settings
- [ ] Documentation
- [ ] Other (please specify)

## Additional context
There is already the Export bucket list function. Please keep the same logic and
export as csv in the same simple way.

## Acceptance criteria
- [ ] `Export file list` on bucket level exports csv file with all files in the bucket
- [ ] `Export file list` on folder level exports csv file with all files in the (sub-)folder

## Priority
- [ ] Low - Nice to have
- [X] Medium - Would improve app significantly
- [ ] High - Blocking current project goal
- [ ] Critical - Required for project success
