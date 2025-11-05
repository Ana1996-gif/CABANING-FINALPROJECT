module.exports=(sequelize,Datatypes) => {
    const Birds = sequelize.define("Birds", {
        bacth_num: {
            type: Datatypes.STRING,
            allowNull: true

        },
        birthdate: {
            type: Datatypes.STRING,
            allowNull: true

        },
        type_brolier: {
            type: Datatypes.STRING,
            allowNull: true
        },
        satus: {
            type: Datatypes.STRING,
            allowNull: true
        },
    })
     Birds.assocaite =(models)=> {
        Birds.belongsTo(models.Sales)
        Birds.belongsTo(models.Health)
        Birds.hasMany(models.Feed)
     }

    return Birds;
}