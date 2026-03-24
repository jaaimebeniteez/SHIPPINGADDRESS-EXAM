import { ShippingAddress } from '../models/models.js'
import { Op } from 'sequelize'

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
    const newShippingAddress = ShippingAddress.build(req.body)
    newShippingAddress.userId = req.user.id

    try {
      const previousAddresses = await ShippingAddress.count({
        where: { userId: req.user.id }
      })

      if (previousAddresses === 0) {
        newShippingAddress.isDefault = true
      }

      const shippingAddress = await newShippingAddress.save()
      res.status(201).json(shippingAddress)
    } catch (err) {
      res.status(500).send(err)
    }
  },

  async update (req, res) {
    try {
      await ShippingAddress.update(req.body, { where: { id: req.params.shippingAddressId } })
      const updatedShippingAddress = await ShippingAddress.findByPk(req.params.shippingAddressId)
      res.json(updatedShippingAddress)
    } catch (err) {
      res.status(500).send(err)
    }
  },

  async destroy (req, res) {
    try {
      const result = await ShippingAddress.destroy({ where: { id: req.params.shippingAddressId } })
      let message = ''
      if (result === 1) {
        message = 'Successfully deleted shipping address.'
      } else {
        message = 'Could not delete shipping address.'
      }
      res.json(message)
    } catch (err) {
      res.status(500).send(err)
    }
  },

  async markDefault (req, res) {
    const { shippingAddressId } = req.params
    const userId = req.user.id

    try {
      const address = await ShippingAddress.findOne({ where: { id: shippingAddressId } })

      await ShippingAddress.update({ isDefault: false }, {
        where: {
          id: { [Op.ne]: shippingAddressId }
        }
      })

      address.isDefault = true
      await address.save()

      return res.status(200).json(address)
    } catch (error) {
      console.error('Error en markDefault:', error)
      return res.status(500).json({ message: 'Internal server error' })
    }
  }
}

export default ShippingAddressController
