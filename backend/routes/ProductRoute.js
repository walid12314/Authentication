import express from "express";

import 
{ 
    getAllproducts,
    getProductbySlug,
    addProducts,
    updateProduct,
    deleteProduct,
} from "../Controller/ProductController.js";

const router = express.Router();

router.get("/" , getAllproducts);
router.get("/slug/:slug", getProductbySlug);
router.post("/" , addProducts);
router.put("/:id" , updateProduct);
router.delete("/:id" , deleteProduct);

export default router;

