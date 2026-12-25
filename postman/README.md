# Sprint 5 API checks

Import `Swasthya-Sprint-5.postman_collection.json` and `Swasthya-local.postman_environment.json` into Postman, then select the **Swasthya local** environment.

1. Start the backend and make sure PostgreSQL is configured in `backend/.env`.
2. Set `adminEmail` and `adminPassword` in the Postman environment to the admin credentials configured in `backend/.env`.
3. Set `userEmail` to an email not already in the database. In **Register user (select avatar image)** and **Replace profile picture (select image)**, choose a real JPG, PNG, or WebP file no larger than 2 MB. The register endpoint requires the picture.
4. Run the public requests first, then register and log in as a user. Run the weight and goal requests in order so create requests populate their ID variables.
5. Run **Login admin** before the Admin CRUD requests. Run logout last.

Requests include response checks for the project's public endpoints, authentication and profile picture routes, user weight and goal CRUD, user record CRUD, and admin health tip CRUD. IDs created by the collection are saved to the environment automatically.
