import express from 'express'
import createItem from '../controllers/Items/CreateItem.js'
import getAllItems from '../controllers/Items/getAllItems.js'
import getItemById from '../controllers/Items/getItemById.js'
import updateItem from '../controllers/Items/updateItem.js'
import deleteItem from '../controllers/Items/deleteItem.js'

const router = express.Router()

// Create item
router.post('/newItem', createItem)

// Get all items
router.get('/', getAllItems)

// Get item by id
router.get('/:id', getItemById)

// Update item
router.put('/update/:id', updateItem)

// Delete item
router.delete('/delete/:id', deleteItem)

export default router
