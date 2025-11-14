import {Router} from 'express'
import {getCats, getCat, createCats, getBooks, getBook, createBooks, updateBooks, deleteBooks} from '../controllers/library.controllers.js'

const router = Router()

router.get('/category', getCats)

router.get('/category/:id', getCat)

router.post('/category', createCats)

router.get('/library', getBooks)

router.get('/library/:id', getBook)

router.post('/library', createBooks)

router.patch('/library/:id', updateBooks)

router.delete('/library/:id', deleteBooks )


export default router