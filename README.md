# StudyShelf

StudyShelf is a simple web application that helps students find books and learning resources for their studies.

## Purpose

I created StudyShelf because students often need books for assignments and revision, but searching through different websites can take time. The application allows users to search for useful books in one place and save them for later.

## Features

- Search by title, author, or subject
- Use popular search buttons
- Filter books by publication year
- Sort results by relevance, newest, oldest, or title
- Save books to My Study Shelf
- Remove individual saved books
- Clear all saved books
- Prevent duplicate saves
- Keep saved books after refreshing by using localStorage
- Show friendly loading, error, no-result, and missing-data messages
- Responsive layout for smaller screens

## Technologies Used

- HTML
- CSS
- JavaScript
- Open Library Search API
- Open Library Covers API
- Browser localStorage

## APIs Used

StudyShelf uses the Open Library Search API to retrieve book titles, authors, subjects, publication years, cover IDs, and links.

Official Search API documentation:

https://openlibrary.org/dev/docs/api/search

Book cover images are provided by the Open Library Covers API.

Official Covers API documentation:

https://openlibrary.org/dev/docs/api/covers

Open Library is a project of the Internet Archive.

## API Authentication

The Open Library APIs used by StudyShelf do not require an API key for this project. The repository therefore contains no API credentials, passwords, or authentication tokens.

## Running the Project Locally

1. Download or clone the repository.
2. Open the project folder in Visual Studio Code.
3. Open a terminal inside the project folder.
4. Run:

```powershell
py -m http.server 8000
```

5. Open the following address in a browser:

```text
http://localhost:8000
```

6. Keep the terminal running while using the application.
7. Press `Ctrl + C` in the terminal when finished.

## Project Structure

```text
studyshelf/
├── index.html
├── style.css
├── script.js
├── README.md
└── .gitignore
```

## Error Handling

StudyShelf handles several common problems:

- Empty search input
- No books returned by the API
- API or network failure
- Missing authors
- Missing publication dates
- Missing subjects
- Missing or broken cover images
- Duplicate saved books

## Challenges and Solutions

One challenge was that book records do not always contain the same information. Some books have no cover, author, subject, or publication date. I handled this by showing placeholder text and a no-cover message.

I originally tested the Google Books API, but the requests were rate-limited. I changed to the Open Library API because it provided the required book information more reliably for this project.

Another challenge was keeping saved books after refreshing the browser. I solved this by using localStorage.

## Security

- No API key is required.
- No passwords or private server credentials are stored in the project.
- External links open with `rel="noopener noreferrer"`.
- Text received from the API is escaped before being added to the page.
- `.gitignore` excludes environment files that could contain secrets.

## Deployment

The final application will be deployed to Web01 and Web02. LB01 will be configured to distribute requests between both web servers.

The exact commands, server addresses, web-root paths, load-balancer configuration, and deployment testing evidence will be added after the school-server deployment is completed.

## Testing the Deployment

After deployment, this section will document:

- Direct testing of Web01
- Direct testing of Web02
- Testing through LB01
- Web-server configuration checks
- Evidence that requests reach both backend servers

## Demo Video

The demonstration video link will be added here after recording.

## Deployed Application

The LB01 application link will be added here after deployment.


