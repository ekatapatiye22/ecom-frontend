import Product from '../model/productModel.js';

const getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createProduct = async (req, res) => {
  const { name, description, price, image } = req.body;

  const newProduct = new Product({
    name,
    description,
    price,
    image,
  });

  try {
    const savedProduct = await newProduct.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const searchProducts = async (req, res) => {
  try {
    const { q } = req.query; // Get the search term from query parameters
    if (!q) {
      return res.status(400).json({ message: 'Search query is required.' });
    }

    const products = await Product.find({
      $or: [
        { name: { $regex: q, $options: 'i' } }, // Case-insensitive search in name
        { description: { $regex: q, $options: 'i' } }, // Case-insensitive search in description
      ],
    });

    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export { getProducts, createProduct, searchProducts };
