package br.com.fiap.dao;

import br.com.fiap.factory.ConnectionFactory;
import br.com.fiap.model.Insight;
import java.sql.*;
import java.util.*;

public class InsightDAO {

    public List<Insight> getAll() {
        List<Insight> list = new ArrayList<>();
        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement("SELECT * FROM insights")) {
            ResultSet rs = ps.executeQuery();
            while (rs.next()) {
                list.add(new Insight(
                        rs.getInt("insight_id"),
                        rs.getInt("wholesaler_id"),
                        rs.getInt("product_id"),
                        rs.getString("region"),
                        rs.getString("insight_type"),
                        rs.getString("message"),
                        rs.getInt("recommended_quantity"),
                        rs.getTimestamp("generated_at"),
                        rs.getString("is_actioned")
                ));
            }
        } catch (Exception e) { e.printStackTrace(); }
        return list;
    }

    public Insight getById(int id) {
        Insight insight = null;
        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement("SELECT * FROM insights WHERE insight_id=?")) {
            ps.setInt(1, id);
            ResultSet rs = ps.executeQuery();
            if (rs.next()) {
                insight = new Insight(
                        rs.getInt("insight_id"),
                        rs.getInt("wholesaler_id"),
                        rs.getInt("product_id"),
                        rs.getString("region"),
                        rs.getString("insight_type"),
                        rs.getString("message"),
                        rs.getInt("recommended_quantity"),
                        rs.getTimestamp("generated_at"),
                        rs.getString("is_actioned")
                );
            }
        } catch (Exception e) { e.printStackTrace(); }
        return insight;
    }

    public void insert(Insight ins) {
        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement(
                     "INSERT INTO insights (wholesaler_id, product_id, region, insight_type, message, recommended_quantity, is_actioned) VALUES (?, ?, ?, ?, ?, ?, ?)")) {
            ps.setInt(1, ins.getWholesalerId());
            ps.setInt(2, ins.getProductId());
            ps.setString(3, ins.getRegion());
            ps.setString(4, ins.getInsightType());
            ps.setString(5, ins.getMessage());
            ps.setInt(6, ins.getRecommendedQuantity());
            ps.setString(7, ins.getIsActioned());
            ps.executeUpdate();
        } catch (Exception e) { e.printStackTrace(); }
    }

    public void update(Insight ins) {
        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement(
                     "UPDATE insights SET wholesaler_id=?, product_id=?, region=?, insight_type=?, message=?, recommended_quantity=?, is_actioned=? WHERE insight_id=?")) {
            ps.setInt(1, ins.getWholesalerId());
            ps.setInt(2, ins.getProductId());
            ps.setString(3, ins.getRegion());
            ps.setString(4, ins.getInsightType());
            ps.setString(5, ins.getMessage());
            ps.setInt(6, ins.getRecommendedQuantity());
            ps.setString(7, ins.getIsActioned());
            ps.setInt(8, ins.getInsightId());
            ps.executeUpdate();
        } catch (Exception e) { e.printStackTrace(); }
    }

    public void delete(int id) {
        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement("DELETE FROM insights WHERE insight_id=?")) {
            ps.setInt(1, id);
            ps.executeUpdate();
        } catch (Exception e) { e.printStackTrace(); }
    }
}