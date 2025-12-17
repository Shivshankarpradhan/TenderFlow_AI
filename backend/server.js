const express =  require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const rfpRoutes = require("./Routes/rfproutes");
app.use(cors());
app.use(express.json());


//Routes Api call here
app.use("/api/rfps", rfpRoutes);

app.get("/", (req, res) => {
  res.send("TenderFlow AI Backend Running");
});

mongoose.connect('mongodb+srv://pswadhin072_db_user:q88pbpe1Jb1pAu8x@tenderflowai.krrth5x.mongodb.net/?appName=Tenderflowai')
.then(() => console.log('Connected to MongoDB'))
.catch(err => console.log(err));



app.listen(5000, () => {
    console.log('Server is listening on port 5000');
})