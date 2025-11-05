module.exports=(sequelize,Datatypes) => {
    const Sales = sequelize.define("Sales", {
        quantity: {
            type: Datatypes.INTEGER,
            allowNull: true

        },
        sales_price: {
            type: Datatypes.DECIMAL,
            allowNull: false

        },
        sales_date: {
            type: Datatypes.STRING,
            allowNull: true
        },
        payment: {
            type: Datatypes.INTEGER,
            allowNull: true
        },
    })
    Sales.assocaite =(models)=> {
        Sales.belongTo(models.User)
        Sales.hasMany(models.Birds)
    }
    return Sales;
}