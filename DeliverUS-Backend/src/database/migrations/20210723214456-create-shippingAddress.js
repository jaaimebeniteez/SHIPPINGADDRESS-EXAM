module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('ShippingAddresses', {
      id: {
        // To-do: Add the absent fields
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      // TODO
      alias: {
        allowNull: false,
        type: Sequelize.STRING
      },

      street: {
        allowNull: false,
        type: Sequelize.STRING
      },
      
      city: {
        allowNull: false,
        type: Sequelize.STRING
      },

      zipCode: {
        allowNull: false,
        type: Sequelize.STRING
      },

      province: {
        allowNull: false,
        type: Sequelize.STRING
      },

      isDefault: {
        allowNull: false,
        type: Sequelize.BOOLEAN
      },

      userId: {
        allowNull: false,
        type: Sequelize.INTEGER,
        references: {
          model: {
            tableName: 'Users'
          },
          key: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      },

      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: new Date()
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: new Date()
      },

    })
  },

  down: async (queryInterface, Sequelize) => {
    // TODO
    await queryInterface.dropTable('ShippingAddresses')
  }
}
