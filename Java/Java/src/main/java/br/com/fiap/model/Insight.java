package br.com.fiap.model;

import java.sql.Timestamp;

public class Insight {
    private int insightId;
    private int wholesalerId;
    private int productId;
    private String region;
    private String insightType;
    private String message;
    private int recommendedQuantity;
    private Timestamp generatedAt;
    private String isActioned;

    public Insight() {}

    public Insight(int insightId, int wholesalerId, int productId, String region, String insightType, String message, int recommendedQuantity, Timestamp generatedAt, String isActioned) {
        this.insightId = insightId;
        this.wholesalerId = wholesalerId;
        this.productId = productId;
        this.region = region;
        this.insightType = insightType;
        this.message = message;
        this.recommendedQuantity = recommendedQuantity;
        this.generatedAt = generatedAt;
        this.isActioned = isActioned;
    }

    // getters e setters
    public int getInsightId() { return insightId; }
    public void setInsightId(int insightId) { this.insightId = insightId; }
    public int getWholesalerId() { return wholesalerId; }
    public void setWholesalerId(int wholesalerId) { this.wholesalerId = wholesalerId; }
    public int getProductId() { return productId; }
    public void setProductId(int productId) { this.productId = productId; }
    public String getRegion() { return region; }
    public void setRegion(String region) { this.region = region; }
    public String getInsightType() { return insightType; }
    public void setInsightType(String insightType) { this.insightType = insightType; }
    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
    public int getRecommendedQuantity() { return recommendedQuantity; }
    public void setRecommendedQuantity(int recommendedQuantity) { this.recommendedQuantity = recommendedQuantity; }
    public Timestamp getGeneratedAt() { return generatedAt; }
    public void setGeneratedAt(Timestamp generatedAt) { this.generatedAt = generatedAt; }
    public String getIsActioned() { return isActioned; }
    public void setIsActioned(String isActioned) { this.isActioned = isActioned; }
}
