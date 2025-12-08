import mongoose from "mongoose";

const cartSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: true,
    },

    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "products",
        required: true,
    },

    quantity: {
        type: Number,
        default: 1,
        min: 1,
    },
},
    { timestamps: true }
);

const Cart = mongoose.model("cart", cartSchema);
export default Cart;



