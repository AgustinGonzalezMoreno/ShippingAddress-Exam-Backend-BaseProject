import ShippingAddressController from '../controllers/ShippingAddressController.js'
import * as ShippingAddressValidation from '../controllers/validation/ShippingAddressValidation.js'
import { isLoggedIn, hasRole } from '../middlewares/AuthMiddleware.js'
import { handleValidation } from '../middlewares/ValidationHandlingMiddleware.js'
import { checkEntityExists } from '../middlewares/EntityMiddleware.js'
import { ShippingAddress } from '../models/models.js'
import { checkShippingAddressOwnership } from '../middlewares/ShippingAddressMiddleware.js'

const loadShippingAddressRoutes = function (app) {
  app.route('/shippingaddresses')
    .get(
      isLoggedIn,
      ShippingAddressController.index)
    .post(
      isLoggedIn,
      ShippingAddressValidation.create,
      handleValidation,
      ShippingAddressController.create)

  app.route('/shippingaddresses/:shippingAddressId')
    .delete(
      isLoggedIn,
      checkEntityExists(ShippingAddress, 'shippingAddressId'),
      checkShippingAddressOwnership,
      ShippingAddressController.destroy)

  app.route('/shippingaddresses/:shippingAddressId/default')
    .patch(
      isLoggedIn,
      checkEntityExists(ShippingAddress, 'shippingAddressId'),
      checkShippingAddressOwnership,
      ShippingAddressController.markDefault)
}

export default loadShippingAddressRoutes
