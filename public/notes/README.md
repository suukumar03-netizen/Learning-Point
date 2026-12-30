# Learning Point - Notes Directory Structure

Upload study notes here organized by class and board.

## Folder Structure

```
notes/
├── class-10/
│   ├── wb-board/      # West Bengal Board Class 10 notes
│   ├── cbse/          # CBSE Class 10 notes
│   └── icse/          # ICSE Class 10 notes
├── class-11/
│   ├── wb-board/      # West Bengal Board Class 11 notes
│   ├── cbse/          # CBSE Class 11 notes
│   └── icse/          # ICSE Class 11 notes
└── class-12/
    ├── wb-board/      # West Bengal Board Class 12 notes
    ├── cbse/          # CBSE Class 12 notes
    └── icse/          # ICSE Class 12 notes
```

## How to Upload Notes

1. Place PDF/document files in the appropriate folder
2. Use the admin API to register the notes:

```bash
curl -X POST /api/notes -H "Content-Type: application/json" -d '{
  "title": "Chapter 1 - Introduction to Physics",
  "description": "Complete notes for Chapter 1",
  "subject": "Physics",
  "classLevel": "10",
  "board": "WB",
  "fileName": "physics-ch1.pdf",
  "downloadUrl": "https://github.com/learning00point/notes/raw/main/class-10/wb-board/physics-ch1.pdf",
  "fileSize": "2.5 MB"
}'
```

## GitHub Integration

For hosting notes on GitHub:
1. Create a repository named `notes` on GitHub
2. Upload files following the same folder structure
3. Use raw GitHub URLs as download links

Example GitHub URL:
`https://github.com/learning00point/notes/raw/main/class-10/wb-board/physics-ch1.pdf`
