//========Task=============
import express from "express";
import { apiRouter } from "./routes/apiRoutes.js";
import cors from 'cors';

const PORT = 3000;

const app = express();

app.use("/api", apiRouter);
app.use((req, res) => {
  return res.status(400).json({
    message: `Endpoint not found. Please check the API documentation.`,
  });
});

app.listen(PORT, () => console.log(`server connected on port ${PORT}`));

// //============= Usage express.Router ===========
// import express from "express";
// import { apiRouter } from "./routes/apiRoutes.js";

// const app = express();

// app.use("/api", apiRouter);

// app.use((req, res) => {
//   res.status(404).json({ message: "Endpoint not found" });
// });

// app.listen(3000, () => console.log("listenning 3000"));

// //==========Error handling============
// import express from "express";
// import { startups } from "./data/data.js";

// const PORT = 3000;
// const app = express();

// // app.get("/api", (req, res) => {
// //   let filteredData = startups;

// //   const { industry, country, continent, is_seecing_funding, has_mvp } =
// //     req.query;

// //   if (industry) {
// //     filteredData = filteredData.filter(
// //       (startup) => startup.industry.toLowerCase() === Boolean.toLowerCase()
// //     );
// //   }
// //   if (country) {
// //     filteredData = filteredData.filter(
// //       (startup) => startup.country.toLowerCase() === country.toLowerCase()
// //     );
// //   }
// //   if (continent) {
// //     filteredData = filteredData.filter(
// //       (startup) => startup.continent.toLowerCase() === continent.toLowerCase()
// //     );
// //   }
// //   if (is_seecing_funding) {
// //     filteredData = filteredData.filter(
// //         startup => startup.is_seeking_funding === JSON.parse(is_seecing_funding.toLowerCase())
// //     )
// //   }
// //   if (has_mvp) {
// //     filteredData = filteredData.filter(
// //         startup => startup.has_mvp === JSON.parse(has_mvp.toLowerCase())
// //     )
// //   }

// //   res.json(filteredData);
// // });

// app.get("/api/:field/:term", (req, res) => {
//   const allowedFields = ["country", "continent", "industry"];

//   const { field, term } = req.params;

//   const rightReq = String(allowedFields);
//   if (!allowedFields.includes(field)) {
//     return res.status(400).json({
//       message: `Search field not allowed. Please use only ${rightReq}`,
//     });
//   }

//   const filteredData = startups.filter(
//     (startup) => startup[field].toLowerCase() === term.toLowerCase()
//   );
//   res.json(filteredData);
// });

// app.listen(PORT, () => console.log(`server connected on port ${PORT}`));

// //===========My solution===================
// import express from "express";
// import { startups } from "./data/data.js";

// const PORT = 3000;
// const app = express();

// app.get("/api/:field/:term", (req, res) => {
//   let filteredData = startups;
//   console.log(typeof req.params.field);

//   const field = req.params.field;
//   const term = req.params.term;

//   if (field === "industry") {
//     filteredData = filteredData.filter(
//       (startup) => startup.industry.toLowerCase() === term.toLowerCase()
//     );
//   }
//   if (field === "country") {
//     filteredData = filteredData.filter(
//       (startup) => startup.country.toLowerCase() === term.toLowerCase()
//     );
//   }
//   if (field === "continent") {
//     filteredData = filteredData.filter(
//       (startup) => startup.continent.toLowerCase() === term.toLowerCase()
//     );
//   }
//   if (field === "is_seecing_funding") {
//     filteredData = filteredData.filter(
//       (startup) =>
//         startup.is_seeking_funding ===
//         Boolean(term.toLowerCase())
//     );
//   }
//   if (field === "has_mvp") {
//     filteredData = filteredData.filter(
//       (startup) => startup.has_mvp === Boolean(term.toLowerCase())
//     );
//   }

//   res.json(filteredData);
// });

// app.listen(PORT, () => console.log(`server connected on port ${PORT}`));

// // =============Parameters=================
// import express from "express";

// const app = express();
// const PORT = 3000;

// app.get("/api/:category/:type", (req, res) => {
//   console.log(req.params);
//   res.json();
// });

// app.listen(PORT, () => console.log(`server connected on port ${PORT}`));

// //==========Teacher's solution============
// import express from "express";
// import { startups } from "./data/data.js";

// const PORT = 3000;
// const app = express();

// app.get("/api", (req, res) => {
//   let filteredData = startups;

//   const { industry, country, continent, is_seecing_funding, has_mvp } =
//     req.query;

//   if (industry) {
//     filteredData = filteredData.filter(
//       (startup) => startup.industry.toLowerCase() === industry.toLowerCase()
//     );
//   }
//   if (country) {
//     filteredData = filteredData.filter(
//       (startup) => startup.country.toLowerCase() === country.toLowerCase()
//     );
//   }
//   if (continent) {
//     filteredData = filteredData.filter(
//       (startup) => startup.continent.toLowerCase() === continent.toLowerCase()
//     );
//   }
//   if (is_seecing_funding) {
//     filteredData = filteredData.filter(
//         startup => startup.is_seeking_funding === JSON.parse(is_seecing_funding.toLowerCase())
//     )
//   }
//   if (has_mvp) {
//     filteredData = filteredData.filter(
//         startup => startup.has_mvp === JSON.parse(has_mvp.toLowerCase())
//     )
//   }

//   res.json(filteredData);
// });

// app.listen(PORT, () => console.log(`server connected on port ${PORT}`));

//===========My solution==================

// import express from "express";
// import { startups } from "./data/data.js";
// // import { people } from "./data.js";

// const PORT = 3000;

// const app = express();

// app.get("/api", (req, res) => {
//   let filteredData = startups;

//   for (const key in req.query) {
//     const value = req.query[key].toLowerCase();

//     filteredData = filteredData.filter((item) => {
//       const field = item[key];

//       if (typeof field === "boolean") {
//         return field === (value === "true");
//       }

//       if (typeof field === "string") {
//         return field.toLowerCase() === value;
//       }
//       return false;
//     });
//   }

//   res.json(filteredData);
// });

// app.listen(PORT, () => console.log(`server connected on port ${PORT}`));

//======================================
// import express from 'express';

// const PORT = 3000;

// const app = express();

// app.listen(PORT, () => console.log(`server connected on port ${PORT}`))

// import http from "node:http";
// const server = http.createServer((req, res) => {
//   console.log("server accessed");
//   res.end("<html><body>Hello!!</body></html>");
// });
// server.listen(3000, () => console.log("listening 3000"));
