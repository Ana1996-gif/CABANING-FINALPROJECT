module.exports=(sequelize,Datatypes) => {
    const Health = sequelize.define("Health", {
        type_immune: {
            type: Datatypes. STRING,
            allowNull: false

        },
        event_date: {
            type: Datatypes. INTEGER,
            allowNull: true
        },
    })
    Health.assocaite =(models)=> {
        Health.hasMany(models.Birds)
        Health.belongsTo(models.Birds)
    }

    return Health;
}