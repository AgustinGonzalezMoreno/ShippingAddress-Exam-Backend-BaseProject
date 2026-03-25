import { ShippingAddress } from '../models/models.js'

const ShippingAddressController = {
  async index (req, res) {
    try {
      const shippingAddresses = await ShippingAddress.findAll({
        where: { userId: req.user.id }
      })
      res.json(shippingAddresses)
    } catch (err) {
      res.status(500).send(err)
    }
  },

  async create (req, res) {
    try {
      // Check if this is the first address for the user
      const existingAddresses = await ShippingAddress.count({
        where: { userId: req.user.id }
      })

      const newShippingAddress = ShippingAddress.build(req.body)
      newShippingAddress.userId = req.user.id

      // If it's the first address, set isDefault to true
      if (existingAddresses === 0) {
        newShippingAddress.isDefault = true
      }

      const shippingAddress = await newShippingAddress.save()
      res.status(201).json(shippingAddress)
    } catch (err) {
      if (err.name.includes('ValidationError') || err.name.includes('SequelizeUniqueConstraintError')) {
        res.status(422).send(err)
      } else {
        res.status(500).send(err)
      }
    }
  },

  async update (req, res) {
    try {
      await ShippingAddress.update(req.body, { where: { id: req.params.shippingAddressId } })
      const updatedAddress = await ShippingAddress.findByPk(req.params.shippingAddressId)
      res.json(updatedAddress)
    } catch (err) {
      res.status(500).send(err)
    }
  },

  async destroy (req, res) {
    try {
      const result = await ShippingAddress.destroy({ where: { id: req.params.shippingAddressId } })
      let message = ''
      if (result === 1) {
        message = 'Sucessfuly deleted.'
      } else {
        message = 'Could not delete shipping address.'
      }
      res.json(message)
    } catch (err) {
      res.status(500).send(err)
    }
  },

  async markDefault (req, res) {
    try {
      // Set all addresses of this user to isDefault = false
      await ShippingAddress.update(
        { isDefault: false },
        { where: { userId: req.user.id } }
      )

      // Set the selected address to isDefault = true
      await ShippingAddress.update(
        { isDefault: true },
        { where: { id: req.params.shippingAddressId } }
      )

      const updatedAddress = await ShippingAddress.findByPk(req.params.shippingAddressId)
      res.json(updatedAddress)
    } catch (err) {
      res.status(500).send(err)
    }
  }
}

export default ShippingAddressController
