const mysql = require("mysql2");
const db = mysql.createConnection({
  host: "127.0.0.1",
  database: "product_app2",
  user: "root",
  password: "root",
});

let sql = "";
/*
//Q1

sql = `CREATE TABLE IF NOT EXISTS suppliers(
    s_id INT PRIMARY KEY not null AUTO_INCREMENT,
    s_name VARCHAR(255) not null,
    s_contact_number VARCHAR(255) not null
)`;
db.query(sql, (err, result, fields) => {
  if (err) {
    console.log({ message: err });
  } else {
    console.log({ message: "done", result });
  }
});



sql = `CREATE TABLE IF NOT EXISTS products(
    p_id INT PRIMARY KEY not null AUTO_INCREMENT,
    p_name VARCHAR(255) not null,
    p_price DOUBLE not null,
    p_stock_quantity INT not null,
    p_supplier_id INT not null, 
    CONSTRAINT FK_P_S FOREIGN key(p_supplier_id) REFERENCES suppliers(s_id) on DELETE CASCADE on UPDATE CASCADE
)`;
db.query(sql, (err, result, fields) => {
  if (err) {
    console.log({ message: err });
  } else {
    console.log({ message: "done", result });
  }
});



sql = `CREATE TABLE IF NOT EXISTS sales(
    s_id INT PRIMARY KEY not null AUTO_INCREMENT,
    p_sales_id INT not null,
    CONSTRAINT FK_S_P FOREIGN KEY(p_sales_id) REFERENCES products(p_id) ON DELETE CASCADE ON UPDATE CASCADE,
    s_quantity_sold INT not null,
    s_date DATE not null
)`;
db.query(sql, (err, result, fields) => {
  if (err) {
    console.log({ message: err });
  } else {
    console.log({ message: "done", result });
  }
});


//Q2

sql = "ALTER TABLE products add category VARCHAR(255) not null";
db.query(sql, (err, result, fields) => {
  if (err) {
    console.log({ message: err });
  } else {
    console.log({ message: "done", result });
  }
});


//Q3

sql = "ALTER TABLE products DROP category";
db.query(sql, (err, result, fields) => {
  if (err) {
    console.log({ message: err });
  } else {
    console.log({ message: "done", result });
  }
});

//Q4

sql = "ALTER TABLE suppliers CHANGE s_contact_number s_contact_number VARCHAR(15) not null";
db.query(sql, (err, result, fields) => {
  if (err) {
    console.log({ message: err });
  } else {
    console.log({ message: "done", result });
  }
});


//Q5

sql = "ALTER TABLE products CHANGE p_name p_name VARCHAR(255) not null";
db.query(sql, (err, result, fields) => {
  if (err) {
    console.log({ message: err });
  } else {
    console.log({ message: "done", result });
  }
});


//Q6-a

sql = "INSERT INTO suppliers (s_name,s_ContactNumber) VALUES ('FreshFoods','01001234567')";
db.query(sql, (err, result, fields) => {
  if (err) {
    console.log({ message: err });
  } else {
    console.log({ message: "done", result });
  }
});


//Q6-b

sql = "INSERT INTO products (p_name,p_price,p_stock_quantity , p_supplier_id) VALUES ('Milk',15.00,50,1)";
db.query(sql, (err, result, fields) => {
  if (err) {
    console.log({ message: err });
  } else {
    console.log({ message: "done", result });
  }
});


sql = "INSERT INTO products (p_name,p_price,p_stock , p_supplier_id) VALUES ('Bread',10.00,30,1)";
db.query(sql, (err, result, fields) => {
  if (err) {
    console.log({ message: err });
  } else {
    console.log({ message: "done", result });
  }
});


sql = "INSERT INTO products (p_name,p_price,p_stock , p_supplier_id) VALUES ('Eggs',20.00,40,1)";
db.query(sql, (err, result, fields) => {
  if (err) {
    console.log({ message: err });
  } else {
    console.log({ message: "done", result });
  }
});


//Q6-c

sql = "INSERT INTO sales (p_sales_id,QuantitySold,saleDate) VALUES (2,2,'2025-05-20')";
db.query(sql, (err, result, fields) => {
  if (err) {
    console.log({ message: err });
  } else {
    console.log({ message: "done", result });
  }
});

//Q7

sql = "UPDATE products SET p_price = 25.00 WHERE p_name='Bread'";
db.query(sql, (err, result, fields) => {
  if (err) {
    console.log({ message: err });
  } else {
    console.log({ message: "done", result });
  }
});


//Q8

sql = "DELETE FROM products WHERE p_name='eggs'";
db.query(sql, (err, result, fields) => {
  if (err) {
    console.log({ message: err });
  } else {
    console.log({ message: "done", result });
  }
});


//Q9+

sql = "SELECT p_sales_id ,SUM(QuantitySold) AS total_quantity_sold FROM sales GROUP BY p_sales_id";
db.query(sql, (err, result, fields) => {
  if (err) {
    console.log({ message: err });
  } else {
    console.log({ message: "done", result });
  }
});


//Q10

sql = "SELECT * FROM products ORDER BY p_stock_ DESC LIMIT 1";
db.query(sql, (err, result, fields) => {
  if (err) {
    console.log({ message: err });
  } else {
    console.log({ message: "done", result });
  }
});


//Q11

sql = "SELECT * FROM suppliers WHERE s_name LIKE 'F%'";
db.query(sql, (err, result, fields) => {
  if (err) {
    console.log({ message: err });
  } else {
    console.log({ message: "done", result });
  }
});


//Q12

sql = "SELECT p.* FROM products p LEFT JOIN sales s ON p.p_id = s.p_sales_id WHERE s.p_sales_id IS NULL";
db.query(sql, (err, result, fields) => {
  if (err) {
    console.log({ message: err });
  } else {
    console.log({ message: "done", result });
  }
});


//Q13

sql = "SELECT s.*,p.p_name FROM sales s LEFT JOIN products p ON s.p_sales_id = p.p_id";
db.query(sql, (err, result, fields) => {
  if (err) {
    console.log({ message: err });
  } else {
    console.log({ message: "done", result });
  }
});


//Q14

sql = "CREATE USER IF NOT EXISTS 'store_manager'@'localhost' IDENTIFIED BY 'StrongPassword123'";
db.query(sql, (err, result, fields) => {
  if (err) {
    console.log({ message: err });
  } else {
    console.log({ message: "done", result });
  }
});



sql = "GRANT SELECT, INSERT, UPDATE ON product_app2.* TO 'store_manager'@'localhost'";
db.query(sql, (err, result, fields) => {
  if (err) {
    console.log({ message: err });
  } else {
    console.log({ message: "done", result });
  }
});



sql = "FLUSH PRIVILEGES";
db.query(sql, (err, result, fields) => {
  if (err) {
    console.log({ message: err });
  } else {
    console.log({ message: "done", result });
  }
});


//Q15

sql = "REVOKE UPDATE ON product_app2.* FROM 'store_manager'@'localhost'";
db.query(sql, (err, result, fields) => {
  if (err) {
    console.log({ message: err });
  } else {
    console.log({ message: "done", result });
  }
});



sql = "FLUSH PRIVILEGES";
db.query(sql, (err, result, fields) => {
  if (err) {
    console.log({ message: err });
  } else {
    console.log({ message: "done", result });
  }
});


//Q16

sql = "GRANT DELETE ON product_app2.Sales TO 'store_manager'@'localhost'";
db.query(sql, (err, result, fields) => {
  if (err) {
    console.log({ message: err });
  } else {
    console.log({ message: "done", result });
  }
});



sql = "FLUSH PRIVILEGES";
db.query(sql, (err, result, fields) => {
  if (err) {
    console.log({ message: err });
  } else {
    console.log({ message: "done", result });
  }
});


*/