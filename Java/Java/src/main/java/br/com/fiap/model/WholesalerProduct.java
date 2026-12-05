package br.com.fiap.model;

import java.sql.Timestamp;

public class WholesalerProduct {
    private int id;
    private int wholesalerId;
    private int productId;
    private Timestamp createdAt;

    public WholesalerProduct() {}

    public WholesalerProduct(int id, int wholesalerId, int productId, Timestamp createdAt) {
        this.id = id;
        this.wholesalerId = wholesalerId;
        this.productId = productId;
        this.createdAt = createdAt;
    }

    public int getId() { return id; }
    public void setId(int id) { this.id = id; }
    public int getWholesalerId() { return wholesalerId; }
    public void setWholesalerId(int wholesalerId) { this.wholesalerId = wholesalerId; }
    public int getProductId() { return productId; }
    public void setProductId(int productId) { this.productId = productId; }
    public Timestamp getCreatedAt() { return createdAt; }
    public void setCreatedAt(Timestamp createdAt) { this.createdAt = createdAt; }
}
