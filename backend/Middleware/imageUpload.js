import multer from "multer";

const storage = (product_name) => multer.diskStorage({
  destination: (req, file, cb) => cb(null, "Uploads/"),
  filename: (req, file, cb) => {
    const timestamp = Date.now();
    const ext = file.originalname.split('.').pop();
    const filename = `${product_name}-image-${timestamp}.${ext}`;
    cb(null, filename);
  },
});

export  const getUploader = (product_name) => multer({ storage: storage(product_name) });
