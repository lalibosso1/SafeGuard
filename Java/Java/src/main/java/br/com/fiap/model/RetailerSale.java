package br.com.fiap.model;

import java.sql.Timestamp;
import java.sql.Date;

public class RetailerSale {
    private int saleId;
    private int retailerId;
    private int productId;
    private int quantity;
    private Date saleDate;
    private Timestamp createdAt;

    public RetailerSale() {}

    public RetailerSale(int saleId, int retailerId, int productId, int quantity, Date saleDate, Timestamp createdAt) {
        this.saleId = saleId;
        this.retailerId = retailerId;
        this.productId = productId;
        this.quantity = quantity;
        this.saleDate = saleDate;
        this.createdAt = createdAt;
    }

    public int getSaleId() { return saleId; }
    public void setSaleId(int saleId) { this.saleId = saleId; }
    public int getRetailerId() { return retailerId; }
    public void setRetailerId(int retailerId) { this.retailerId = retailerId; }
    public int getProductId() { return productId; }
    public void setProductId(int productId) { this.productId = productId; }
    public int getQuantity() { return quantity; }
    public void setQuantity(int quantity) { this.quantity = quantity; }
    public Date getSaleDate() { return saleDate; }
    public void setSaleDate(Date saleDate) { this.saleDate = saleDate; }
    public Timestamp getCreatedAt() { return createdAt; }
    public void setCreatedAt(Timestamp createdAt) { this.createdAt = createdAt; }
}
