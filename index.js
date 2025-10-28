require('dotenv').config();

const express =require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
    res.send('Hello World!');

});
app.get('/twitter', (req, res) => {
    res.send('Hello Twitter!');
});
app.get('/login',(req,res)=>{
    res.send("<h1>Login Page</h1>");
});
app.get('/youtube',(req,res)=>{
    res.send("Akos website design by saksham and ronak kumar singh");
})
app.listen(process.env.PORT, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
