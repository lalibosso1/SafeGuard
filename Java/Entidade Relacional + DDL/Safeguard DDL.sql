CREATE SEQUENCE seq_users START WITH 1 INCREMENT BY 1;
CREATE SEQUENCE seq_wholesalers START WITH 1 INCREMENT BY 1;
CREATE SEQUENCE seq_retailers START WITH 1 INCREMENT BY 1;
CREATE SEQUENCE seq_products START WITH 1 INCREMENT BY 1;
CREATE SEQUENCE seq_wholesaler_products START WITH 1 INCREMENT BY 1;
CREATE SEQUENCE seq_retailer_stock START WITH 1 INCREMENT BY 1;
CREATE SEQUENCE seq_retailer_sales START WITH 1 INCREMENT BY 1;
CREATE SEQUENCE seq_insights START WITH 1 INCREMENT BY 1;
CREATE SEQUENCE seq_wholesaler_retailers START WITH 1 INCREMENT BY 1;
CREATE TABLE users (
    user_id NUMBER PRIMARY KEY,
    name VARCHAR2(100) NOT NULL,
    email VARCHAR2(100) UNIQUE NOT NULL,
    phone VARCHAR2(20),
    password_hash VARCHAR2(256) NOT NULL,
    user_type VARCHAR2(20) NOT NULL, -- 'wholesaler' ou 'retailer'
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE OR REPLACE TRIGGER trg_users_pk
BEFORE INSERT ON users
FOR EACH ROW
BEGIN
    :NEW.user_id := seq_users.NEXTVAL;
END;
/
CREATE TABLE products (
    product_id NUMBER PRIMARY KEY,
    name VARCHAR2(100) NOT NULL,
    sku VARCHAR2(50) UNIQUE NOT NULL,
    category VARCHAR2(50),
    unit_price NUMBER(10,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE OR REPLACE TRIGGER trg_products_pk
BEFORE INSERT ON products
FOR EACH ROW
BEGIN
    :NEW.product_id := seq_products.NEXTVAL;
END;
/
CREATE TABLE wholesaler_products (
    id NUMBER PRIMARY KEY,
    wholesaler_id NUMBER NOT NULL,
    product_id NUMBER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_wp_wholesaler FOREIGN KEY (wholesaler_id) REFERENCES wholesalers(wholesaler_id),
    CONSTRAINT fk_wp_product FOREIGN KEY (product_id) REFERENCES products(product_id),
    CONSTRAINT uc_wholesaler_product UNIQUE (wholesaler_id, product_id)
);

CREATE OR REPLACE TRIGGER trg_wholesaler_products_pk
BEFORE INSERT ON wholesaler_products
FOR EACH ROW
BEGIN
    :NEW.id := seq_wholesaler_products.NEXTVAL;
END;
/
CREATE TABLE retailer_stock (
    stock_id NUMBER PRIMARY KEY,
    retailer_id NUMBER NOT NULL,
    product_id NUMBER NOT NULL,
    quantity NUMBER DEFAULT 0,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_stock_retailer FOREIGN KEY (retailer_id) REFERENCES retailers(retailer_id),
    CONSTRAINT fk_stock_product FOREIGN KEY (product_id) REFERENCES products(product_id),
    CONSTRAINT uc_retailer_product UNIQUE (retailer_id, product_id)
);

CREATE OR REPLACE TRIGGER trg_retailer_stock_pk
BEFORE INSERT ON retailer_stock
FOR EACH ROW
BEGIN
    :NEW.stock_id := seq_retailer_stock.NEXTVAL;
END;
/
CREATE TABLE retailer_sales (
    sale_id NUMBER PRIMARY KEY,
    retailer_id NUMBER NOT NULL,
    product_id NUMBER NOT NULL,
    quantity NUMBER NOT NULL,
    sale_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_sales_retailer FOREIGN KEY (retailer_id) REFERENCES retailers(retailer_id),
    CONSTRAINT fk_sales_product FOREIGN KEY (product_id) REFERENCES products(product_id)
);

CREATE OR REPLACE TRIGGER trg_retailer_sales_pk
BEFORE INSERT ON retailer_sales
FOR EACH ROW
BEGIN
    :NEW.sale_id := seq_retailer_sales.NEXTVAL;
END;
/
CREATE TABLE insights (
    insight_id NUMBER PRIMARY KEY,
    wholesaler_id NUMBER NOT NULL,
    product_id NUMBER NOT NULL,
    region VARCHAR2(50),
    insight_type VARCHAR2(50),
    message VARCHAR2(4000),
    recommended_quantity NUMBER,
    generated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_actioned CHAR(1) DEFAULT 'N',
    CONSTRAINT fk_insight_wholesaler FOREIGN KEY (wholesaler_id) REFERENCES wholesalers(wholesaler_id),
    CONSTRAINT fk_insight_product FOREIGN KEY (product_id) REFERENCES products(product_id)
);

CREATE OR REPLACE TRIGGER trg_insights_pk
BEFORE INSERT ON insights
FOR EACH ROW
BEGIN
    :NEW.insight_id := seq_insights.NEXTVAL;
END;
/
CREATE TABLE wholesaler_retailers (
    id NUMBER PRIMARY KEY,
    wholesaler_id NUMBER NOT NULL,
    retailer_id NUMBER NOT NULL,
    CONSTRAINT fk_wholesaler FOREIGN KEY (wholesaler_id) REFERENCES wholesalers(wholesaler_id),
    CONSTRAINT fk_retailer FOREIGN KEY (retailer_id) REFERENCES retailers(retailer_id),
    CONSTRAINT uc_wholesaler_retailer UNIQUE (wholesaler_id, retailer_id)
);

CREATE OR REPLACE TRIGGER trg_wholesaler_retailers_pk
BEFORE INSERT ON wholesaler_retailers
FOR EACH ROW
BEGIN
    :NEW.id := seq_wholesaler_retailers.NEXTVAL;
END;
/