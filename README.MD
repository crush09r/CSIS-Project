# Book To-Read List

## Description

The Book To-Read List is a web application that helps a user keep track of books they want to read. A user can add books with the Title,Author, Pages, Genre, and if Owned the book. The newly added book is then saved and displayed below the form and is accessed via MongoDB Cloud. It also let the user to change Ownership, and removal of the book. There is also a button to display which books are owned and which are not owned. I chose to create this because whenever I have a book in mind that I want to read or see in bookstore or online, I end up forgetting the title after. This makes it simple because it is a personal tracker so I would always have access to it. I used the bookstore demo as a reference to create this application.

## Setup & run

### Backend( Book API )

    cd book-api
    Check .env
    npm install
    npm run dev

### Frontend( Client )

    cd client
    Check .env
    npm install
    npm run dev

## Routes
| Method | Path             | Description                                           
| GET    | `/api/books`     | Gets all books
| GET    | `/api/books/:id` | Retrieve a book by ID                                       
| POST   | `/api/books`     | Add new book                                  
| PUT    | `/api/books/:id` | Update an existing book 
| DELETE | `/api/books/:id` | Delete a book                                  

## What I found difficult
1. I had trouble with wiring up everything in the frontend. I followed the demo lectures to figure it out.
2. Connecting the DB was interesting, it was hard to understand but it helped me learn how frontend and backend connect in order to store, update, and delete a data.
