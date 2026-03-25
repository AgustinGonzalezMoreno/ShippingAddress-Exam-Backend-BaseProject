import { Model } from 'sequelize'

const loadModel = (sequelize, DataTypes) => {
  class ShippingAddress extends Model {
    static associate (models) {
      // define association here
      ShippingAddress.belongsTo(models.User, { foreignKey: 'userId', as: 'user' })
    }
  }

  ShippingAddress.init({
    alias: {
      allowNull: false,
      type: DataTypes.STRING
    },
    street: {
      allowNull: false,
      type: DataTypes.STRING
    },
    city: {
      allowNull: false,
      type: DataTypes.STRING
    },
    zipCode: {
      allowNull: false,
      type: DataTypes.STRING
    },
    province: {
      allowNull: false,
      type: DataTypes.STRING
    },
    isDefault: DataTypes.BOOLEAN,
    userId: {
      allowNull: false,
      type: DataTypes.INTEGER
    }
  }, {
    sequelize,
    modelName: 'ShippingAddress'
  })

  return ShippingAddress
}

export default loadModel
