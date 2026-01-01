import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, default: "" },
    price: { type: Number, required: true },
    oldPrice: { type: Number, default: null },
    image: { type: String, required: true },
    category: { 
      type: String, 
      required: true,
      enum: [
        "Woman's Fashion",
        "Men's Fashion",
        "Electronics",
        "Home & Lifestyle",
        "Medicine",
        "Sports & Outdoor",
        "Baby's & Toys",
        "Groceries & Pets",
        "Health & Beauty"
      ]
    },
    stock: { type: Number, default: 0 },
    rating: { type: Number, default: 4, min: 0, max: 5 },
    reviews: { type: Number, default: 0 },
    isFlashSale: { type: Boolean, default: false },
    isBestSelling: { type: Boolean, default: false },
    isNewArrival: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const Product = mongoose.model("Product", productSchema);
export default Product;
