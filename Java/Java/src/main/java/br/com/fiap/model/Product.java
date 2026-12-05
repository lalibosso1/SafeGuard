package br.com.fiap.model;

import java.sql.Timestamp;

public class Product {
    private int productId;
    private String name;
    private String sku;
    private String category;
    private double unitPrice;
    private Timestamp createdAt;

    public Product() {}

    public Product(int productId, String name, String sku, String category, double unitPrice, Timestamp createdAt) {
        this.productId = productId;
        this.name = name;
        this.sku = sku;
        this.category = category;
        this.unitPrice = unitPrice;
        this.createdAt = createdAt;
    }

    public int getProductId() { return productId; }
    public void setProductId(int productId) { this.productId = productId; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getSku() { return sku; }
    public void setSku(String sku) { this.sku = sku; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public double getUnitPrice() { return unitPrice; }
    public void setUnitPrice(double unitPrice) { this.unitPrice = unitPrice; }
    public Timestamp getCreatedAt() { return createdAt; }
    public void setCreatedAt(Timestamp createdAt) { this.createdAt = createdAt; }
}
