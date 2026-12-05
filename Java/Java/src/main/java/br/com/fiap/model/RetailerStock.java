package br.com.fiap.model;

import java.sql.Timestamp;

public class RetailerStock {
    private int stockId;
    private int retailerId;
    private int productId;
    private int quantity;
    private Timestamp updatedAt;

    public RetailerStock() {}

    public RetailerStock(int stockId, int retailerId, int productId, int quantity, Timestamp updatedAt) {
        this.stockId = stockId;
        this.retailerId = retailerId;
        this.productId = productId;
        this.quantity = quantity;
        this.updatedAt = updatedAt;
    }

    public int getStockId() { return stockId; }
    public void setStockId(int stockId) { this.stockId = stockId; }
    public int getRetailerId() { return retailerId; }
    public void setRetailerId(int retailerId) { this.retailerId = retailerId; }
    public int getProductId() { return productId; }
    public void setProductId(int productId) { this.productId = productId; }
    public int getQuantity() { return quantity; }
    public void setQuantity(int quantity) { this.quantity = quantity; }
    public Timestamp getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Timestamp updatedAt) { this.updatedAt = updatedAt; }
}
