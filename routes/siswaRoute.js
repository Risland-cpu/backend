const express = require("express");
const route = express.Router();
const {
  getAllSiswa,
  getSiswaById,
  createSiswa,
  updateSiswa,
  deleteSiswa,
} = require("../controllers/siswaController.js");

route.get("/", getAllSiswa);
route.get("/:id", getSiswaById);
route.post("/", createSiswa);
route.put("/:id", updateSiswa);
route.delete("/:id", deleteSiswa);

module.exports = route;
