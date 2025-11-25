const prisma = require("../lib/prisma");

exports.getAllSiswa = async (req, res) => {
  try {
    const response = await prisma.user.findMany();
    res.status(200).json({ message: "success", data: response });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Kesalahan server." });
  }
};
exports.getSiswaById = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const response = await prisma.user.findUnique({ where: { id } });
    res.status(200).json({ message: "success", data: response });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Kesalahan server." });
  }
};
exports.createSiswa = async (req, res) => {
  try {
    const form = req.body;
    const response = await prisma.user.create({ data: form });
    res
      .status(200)
      .json({ message: "Data berhasil ditambahkan", data: response });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Kesalahan server." });
  }
};
exports.updateSiswa = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const form = req.body;
    const response = await prisma.user.update({ where: { id }, data: form });
    res
      .status(200)
      .json({ message: "Data berhasil di update", data: response });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Kesalahan server." });
  }
};
exports.deleteSiswa = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const response = await prisma.user.delete({ where: { id } });
    res.status(200).json({ message: "Data berhasil dihapus", data: response });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Kesalahan server." });
  }
};
