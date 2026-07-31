# StudyShelf – Student Book & Learning Resource Finder

## Project Overview

StudyShelf is a simple web application that helps students search for books and learning resources using the Open Library API. Students can search by title, author, or subject, view book information, and save books they want to read later.

## Features

- Search for books using the Open Library API
- Display book cover, title, author, and publication year
- Save books to a personal study shelf
- Remove all saved books with one click
- Prevent duplicate books from being saved
- Sort search results by relevance or publication year
- Filter books by publication year
- Responsive layout for desktop and mobile devices
- Error handling for invalid searches and network problems

---

## External APIs Used

### Open Library Search API

Used to search for books based on a keyword entered by the user.

Example:

https://openlibrary.org/search.json?q=python

Documentation:

https://openlibrary.org/developers/api

---

### Open Library Covers API

Used to display book cover images.

Example:

https://covers.openlibrary.org/b/id/240726-M.jpg

Documentation:

https://openlibrary.org/dev/docs/api/covers


## How to Run the Project Locally

1. Download or clone the repository.

2. Open the project folder.

3. Start a local server.

Example:

```
python -m http.server 8000
```

4. Open your browser.

```
http://localhost:8000
```



## Deployment

The application was deployed using the school's cloud infrastructure.

### Web Servers

**Web01**

IP Address:

```
13.221.223.125
```

**Web02**

IP Address:

```
100.58.205.138
```

Both web servers use **Nginx** to serve the StudyShelf application.

The project files (`index.html`, `style.css`, and `script.js`) were copied to:

```
/var/www/html
```

Nginx configuration was tested using:

```
sudo nginx -t
```

and then reloaded using:

```
sudo systemctl reload nginx
```



### Load Balancer

The application is accessed through **HAProxy** running on:

```
52.91.227.201
```

HAProxy distributes incoming requests between Web01 and Web02.

The configuration was verified using:

```
sudo haproxy -c -f /etc/haproxy/haproxy.cfg
```

Testing confirmed that requests were successfully served by both backend web servers.



## Testing

The following tests were completed successfully:

- Search for books
- Empty search validation
- Search with no results
- Save book
- Prevent duplicate saved books
- Clear saved shelf
- Sort search results
- Filter by publication year
- Responsive layout on different screen sizes
- Deployment on Web01
- Deployment on Web02
- Load balancing through HAProxy

## Demo video

Link to the demo video: https://drive.google.com/file/d/1awGOalcxHzimWpibYIUt0w5wVD6rYGwM/view?usp=sharing


