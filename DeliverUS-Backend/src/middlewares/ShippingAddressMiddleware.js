import { ShippingAddress } from '../models/models.js'

export const checkShippingAddressOwnership = async (req, res, next) => {
  try {
    const shippingAddress = await ShippingAddress.findByPk(req.params.shippingAddressId)
    if (shippingAddress && shippingAddress.userId === req.user.id) {
      return next()
    }
    return res.status(403).send('Not authorized')
  } catch (err) {
    return res.status(500).send(err)
  }
}
