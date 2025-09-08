exports.up = function (knex) {
  return knex.schema
    .createTable("users", function (table) {
      table.increments("id").primary();
      table.string("name");
      table.string("email").unique().notNullable();
      table.string("password").notNullable(); // 🔑 fixed: should be "password"
    })
    .createTable("items", function (table) {
      table.increments("id").primary();
      table.string("title").notNullable();
      table.text("description");
      table.float("price").notNullable();
      table.string("category").notNullable();
      table.string("image");
    })
    .createTable("carts", function (table) {
      table.increments("id").primary();
      table.integer("user_id").unsigned().references("id").inTable("users").onDelete("CASCADE");
    })
    .createTable("cart_items", function (table) {
      table.increments("id").primary();
      table.integer("cart_id").unsigned().references("id").inTable("carts").onDelete("CASCADE");
      table.integer("item_id").unsigned().references("id").inTable("items").onDelete("CASCADE");
      table.integer("qty").defaultTo(1);
    });
};

exports.down = function (knex) {
  return knex.schema
    .dropTableIfExists("cart_items")
    .dropTableIfExists("carts")
    .dropTableIfExists("items")
    .dropTableIfExists("users");
};

