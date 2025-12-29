
const {port , mode } = require('./config/index.js');
const app = require('./app.js');
const connectDB = require('./config/db');

connectDB();

const PORT = port 
app.listen(port, () => {
    console.log(`Starting ${mode} server...`);
    console.log(`Configured to run on port: ${PORT}`);      
    console.log(`Server is running on port https://localhost:${PORT}`);
})





