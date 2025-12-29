const dbuser = process.env.DB_USER
const dbpassword = process.env.DB_PASSWORD
const dbname = process.env.DB_NAME

db = db.getSiblingDB(dbname);

db.createUser({
    user: dbuser,
    pwd: dbpassword,
    roles: [
        {
            role: "readWrite",
            db: dbname
        }
    ]
});