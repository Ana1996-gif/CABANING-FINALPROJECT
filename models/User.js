module.exports=(sequelize,Datatypes) => {
    const User = sequelize.define("User", {
        username: {
            type: Datatypes.STRING,
            allowNull: true

        },
        password: {
            type: Datatypes.STRING,
            allowNull: true

        },
        role: {
            type: Datatypes.STRING,
            allowNull: true
        },
    })
    User.assocaite =(models)=> {
         User.hasMany(models.Sales)
    }
    return User;
}
    