import mongoose from "mongoose";
import Product from "../models/Product.js";
import { sampleProducts } from "../data/sampleProducts.js";

const useDatabase = () => mongoose.connection.readyState === 1;

// @desc   Get all products
// @route  GET /api/products
export const getProducts = async (req, res) => {
  try {
    const { category } = req.query;

    if (!useDatabase()) {
      if (category) {
        const filtered = sampleProducts.filter(
          (p) => p.category === category
        );
        return res.json(filtered);
      }
      return res.json(sampleProducts);
    }

    let query = {};
    if (category) {
      query.category = category;
    }

    const products = await Product.find(query);
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Get single product
// @route  GET /api/products/:id
export const getProductById = async (req, res) => {
  const { id } = req.params;

  try {
    if (!useDatabase()) {
      const product = sampleProducts.find((p) => p._id === id);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      return res.json(product);
    }

    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Add new product (Admin)
// @route  POST /api/products
export const addProduct = async (req, res) => {
  try {
    const {
      title,
      description,
      price,
      oldPrice,
      image,
      category,
      stock,
      rating,
      reviews,
      isFlashSale,
      isBestSelling,
      isNewArrival,
    } = req.body;

    // Validation
    if (!title || !price || !image || !category) {
      return res.status(400).json({
        message: "Title, price, image, and category are required",
      });
    }

    if (price < 0) {
      return res.status(400).json({ message: "Price must be a positive number" });
    }

    if (!useDatabase()) {
      const newProduct = {
        _id: `mem-${Date.now()}`,
        title,
        description: description || "",
        price,
        oldPrice: oldPrice || null,
        image,
        category,
        stock: stock || 0,
        rating: rating || 4,
        reviews: reviews || 0,
        isFlashSale: isFlashSale || false,
        isBestSelling: isBestSelling || false,
        isNewArrival: isNewArrival || false,
      };
      sampleProducts.push(newProduct);
      return res.status(201).json({
        success: true,
        message: "Product added successfully",
        product: newProduct,
      });
    }

    const product = new Product({
      title,
      description: description || "",
      price,
      oldPrice: oldPrice || null,
      image,
      category,
      stock: stock || 0,
      rating: rating || 4,
      reviews: reviews || 0,
      isFlashSale: isFlashSale || false,
      isBestSelling: isBestSelling || false,
      isNewArrival: isNewArrival || false,
    });

    const savedProduct = await product.save();
    res.status(201).json({
      success: true,
      message: "Product added successfully",
      product: savedProduct,
    });
  } catch (error) {
    console.error("Add product error:", error);
    res.status(400).json({ message: error.message || "Error adding product" });
  }
};

// @desc   Update product (Admin)
// @route  PUT /api/products/:id
export const updateProduct = async (req, res) => {
  const { id } = req.params;
  const {
    title,
    description,
    price,
    oldPrice,
    image,
    category,
    stock,
    rating,
    reviews,
    isFlashSale,
    isBestSelling,
    isNewArrival,
  } = req.body;

  try {
    if (!useDatabase()) {
      const productIndex = sampleProducts.findIndex((p) => p._id === id);
      if (productIndex === -1) {
        return res.status(404).json({ message: "Product not found" });
      }

      sampleProducts[productIndex] = {
        ...sampleProducts[productIndex],
        title: title || sampleProducts[productIndex].title,
        description: description !== undefined ? description : sampleProducts[productIndex].description,
        price: price || sampleProducts[productIndex].price,
        oldPrice: oldPrice !== undefined ? oldPrice : sampleProducts[productIndex].oldPrice,
        image: image || sampleProducts[productIndex].image,
        category: category || sampleProducts[productIndex].category,
        stock: stock !== undefined ? stock : sampleProducts[productIndex].stock,
        rating: rating || sampleProducts[productIndex].rating,
        reviews: reviews !== undefined ? reviews : sampleProducts[productIndex].reviews,
        isFlashSale: isFlashSale !== undefined ? isFlashSale : sampleProducts[productIndex].isFlashSale,
        isBestSelling: isBestSelling !== undefined ? isBestSelling : sampleProducts[productIndex].isBestSelling,
        isNewArrival: isNewArrival !== undefined ? isNewArrival : sampleProducts[productIndex].isNewArrival,
      };

      return res.status(200).json({
        success: true,
        message: "Product updated successfully",
        product: sampleProducts[productIndex],
      });
    }

    const product = await Product.findByIdAndUpdate(
      id,
      {
        title,
        description,
        price,
        oldPrice,
        image,
        category,
        stock,
        rating,
        reviews,
        isFlashSale,
        isBestSelling,
        isNewArrival,
      },
      { new: true, runValidators: true }
    );

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product,
    });
  } catch (error) {
    console.error("Update product error:", error);
    res.status(400).json({ message: error.message || "Error updating product" });
  }
};

// @desc   Delete product (Admin)
// @route  DELETE /api/products/:id
export const deleteProduct = async (req, res) => {
  const { id } = req.params;

  try {
    if (!useDatabase()) {
      const productIndex = sampleProducts.findIndex((p) => p._id === id);
      if (productIndex === -1) {
        return res.status(404).json({ message: "Product not found" });
      }

      const deletedProduct = sampleProducts.splice(productIndex, 1);
      return res.status(200).json({
        success: true,
        message: "Product deleted successfully",
        product: deletedProduct[0],
      });
    }

    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
      product,
    });
  } catch (error) {
    console.error("Delete product error:", error);
    res.status(400).json({ message: error.message || "Error deleting product" });
  }
};
