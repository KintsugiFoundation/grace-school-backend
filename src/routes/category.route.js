import express from 'express'
import { createCategory, deleteCategory, getAllCategories, getCategoryById, updateCategory } from '../controllers/category.controller.js'
import { verifyWorkspaceToken } from '../middlewares/authorization.js'

const router = express.Router()

router.post('/create-category', verifyWorkspaceToken(['admin', 'editor']), createCategory)

router.patch('/update-category/:id', verifyWorkspaceToken(['admin', 'editor']), updateCategory)

router.delete('/delete-category/:id', verifyWorkspaceToken(['admin']), deleteCategory)

router.get('/get-all-categories', getAllCategories)

router.get('/get-category/:id', getCategoryById)

export default router