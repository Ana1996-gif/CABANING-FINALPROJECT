module.exports=(sequelize,Datatypes) => {
    const Feed = sequelize.define("Feed", {
        fedd_type: {
            type: Datatypes. STRING,
            allowNull: false

        },
        feed_date: {
            type: Datatypes. STRING,
            allowNull: false

        },
    })
    Feed.assocaite =(models)=> {
        Feed.belongTo(models.Birds)
        Feed.belongTo(models.Sales)
    }

    return Feed;
}