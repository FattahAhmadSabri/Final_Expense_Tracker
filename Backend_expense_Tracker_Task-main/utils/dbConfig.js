const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("mytestdb", "root", "@SQL321", {
  host: "localhost",
  dialect: "mysql",
});

(async () => {
  try {
    await sequelize.authenticate();
    console.log("DB Connected");
  } catch (error) {
    console.error(error);
  }
})();

module.exports = sequelize;