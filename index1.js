const express = require('express');
const axios = require('axios');
const app = express();

app.get('/numbers',async (req,res) =>{
    try{
        let urls = req.query.url;
        if(!Array.isArray(urls)) urls = [urls];

        let result = await Promise.all(
            urls.map(u => await axios.get(u).data.numbers)
        );
        reslut.flat().sort((a,b)=> a - b);
        return result;
    }
    catch(err){

    }
})