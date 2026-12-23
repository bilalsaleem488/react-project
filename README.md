1. Install React Router DOM and JSON Server.
2. Create a `db.json` file in the project root and add the users' usernames and passwords.
3. Start JSON Server.
4. Create the `components` and `pages` directories.
5. Create the Navbar and Footer in `components`, and the Login, Home, and Privacy pages in `pages`.
6. Create a Layout component with the Navbar, `<Outlet />`, and Footer.
7. Set up the routes: keep the Login page outside the Layout, and nest the Home and Privacy pages inside it.
8. Show the Login page by default (`/`).
9. When the user clicks the Login button, check the username and password against the JSON Server data.
10. If they match, navigate to the Home page (`/home`). Otherwise, stay on the Login page and show an error message.
11. When the user clicks the logo, navigate to the Home page.
12. When the user clicks the Privacy link, navigate to the Privacy page (`/privacy`).
