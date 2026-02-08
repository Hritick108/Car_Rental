import ImageKit from 'imagekit';
import dotenv from 'dotenv';


// This ensures that even if this file is imported elsewhere, 
// it knows exactly where to find the .env file.
dotenv.config();

var imagekit = new ImageKit({
    publicKey:process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey:process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint:process.env.IMAGEKIT_URL_ENDPOINT
});


export default imagekit;