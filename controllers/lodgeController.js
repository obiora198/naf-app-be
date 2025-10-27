import Lodge from "../models/Lodge.js";

export const getLodges = async (req, res) => {
  const lodges = await Lodge.find();
  res.json(lodges);
};

export const getLodge = async (req, res) => {
  console.log(req.params);
  const lodge = await Lodge.findById(req.params.id);
  if (!lodge) return res.status(404).json({ message: "Lodge not found" });
  res.json(lodge);
};

export const createLodge = async (req, res) => {
  const lodge = await Lodge.create(req.body);
  res.status(201).json(lodge);
};

export const updateLodge = async (req, res) => {
  const lodge = await Lodge.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!lodge) return res.status(404).json({ message: "Lodge not found" });
  res.json(lodge);
};

export const deleteLodge = async (req, res) => {
  const lodge = await Lodge.findByIdAndDelete(req.params.id);
  if (!lodge) return res.status(404).json({ message: "Lodge not found" });
  res.json({ message: "Lodge deleted successfully" });
};
