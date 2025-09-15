import multer from 'multer'

const storage = multer.diskStorage({
  filename: function(req,file,callback){
    callback(null,file.originalname)
  }
})

const upload = multer({storage})

export default upload






































































// // import multer from "multer";
// // import path from "path";

// // // Set storage engine
// // const storage = multer.diskStorage({
// //   destination: "./uploads", // Directory to store uploaded files
// //   filename: (req, file, cb) => {
// //     cb(null, `${Date.now()}-${file.originalname}`);
// //   },
// // });

// // // Check file type
// // function checkFileType(file, cb) {
// //   const filetypes = /jpeg|jpg|png|gif/;
// //   const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
// //   const mimetype = filetypes.test(file.mimetype);

// //   if (mimetype && extname) {
// //     return cb(null, true);
// //   } else {
// //     cb("Error: Images only!");
// //   }
// // }

// // // Initialize upload
// // const upload = multer({
// //   storage,
// //   fileFilter: (req, file, cb) => {
// //     checkFileType(file, cb);
// //   },
// // });

// // export default upload;
// import multer from "multer";
// import path from "path";

// // Set storage engine
// const storage = multer.diskStorage({
//   destination: "./uploads", // Directory to store uploaded files
//   filename: (req, file, cb) => {
//     cb(null, `${Date.now()}-${file.originalname}`);
//   },
// });

// // Check file type
// const checkFileType = (file, cb) => {
//   const filetypes = /jpeg|jpg|PNG|gif/;
//   const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
//   const mimetype = filetypes.test(file.mimetype);

//   if (mimetype && extname) {
//     cb(null, true);
//   } else {
//     cb(new Error("Error: Images only!"));
//   }
// };

// // Initialize upload
// const upload = multer({
//   storage,
//   fileFilter: (req, file, cb) => {
//     checkFileType(file, cb);
//   },
// });

// export default upload;
