import { check } from 'express-validator'

const create = [
  check('alias').exists().isString().isLength({ min: 1, max: 255 }).trim(),
  check('street').exists().isString().isLength({ min: 1, max: 255 }).trim(),
  check('city').exists().isString().isLength({ min: 1, max: 255 }).trim(),
  check('zipCode').exists().isString().isLength({ min: 1, max: 255 }).trim(),
  check('province').exists().isString().isLength({ min: 1, max: 255 }).trim(),
  check('isDefault').optional({ nullable: true, checkFalsy: true }).isBoolean().toBoolean()
]

const update = [
  check('alias').optional().isString().isLength({ min: 1, max: 255 }).trim(),
  check('street').optional().isString().isLength({ min: 1, max: 255 }).trim(),
  check('city').optional().isString().isLength({ min: 1, max: 255 }).trim(),
  check('zipCode').optional().isString().isLength({ min: 1, max: 255 }).trim(),
  check('province').optional().isString().isLength({ min: 1, max: 255 }).trim(),
  check('isDefault').optional({ nullable: true, checkFalsy: true }).isBoolean().toBoolean()
]

export { create, update }
