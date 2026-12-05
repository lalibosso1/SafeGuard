package br.com.fiap.model;

public class WholesalerRetailer {
    private int id;
    private int wholesalerId;
    private int retailerId;

    public WholesalerRetailer() {}

    public WholesalerRetailer(int id, int wholesalerId, int retailerId) {
        this.id = id;
        this.wholesalerId = wholesalerId;
        this.retailerId = retailerId;
    }

    public int getId() { return id; }
    public void setId(int id) { this.id = id; }
    public int getWholesalerId() { return wholesalerId; }
    public void setWholesalerId(int wholesalerId) { this.wholesalerId = wholesalerId; }
    public int getRetailerId() { return retailerId; }
    public void setRetailerId(int retailerId) { this.retailerId = retailerId; }
}
