package br.com.fiap.dao;

import br.com.fiap.factory.ConnectionFactory;
import br.com.fiap.model.RetailerStock;
import java.sql.*;
import java.util.*;

public class RetailerStockDAO {

    public List<RetailerStock> getAll() {
        List<RetailerStock> list = new ArrayList<>();
        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement("SELECT * FROM retailer_stock")) {
            ResultSet rs = ps.executeQuery();
            while (rs.next()) {
                list.add(new RetailerStock(
                        rs.getInt("stock_id"),
                        rs.getInt("retailer_id"),
                        rs.getInt("product_id"),
                        rs.getInt("quantity"),
                        rs.getTimestamp("updated_at")
                ));
            }
        } catch (Exception e) { e.printStackTrace(); }
        return list;
    }

    public RetailerStock getById(int id) {
        RetailerStock rsObj = null;
        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement("SELECT * FROM retailer_stock WHERE stock_id=?")) {
            ps.setInt(1, id);
            ResultSet rs = ps.executeQuery();
            if (rs.next()) {
                rsObj = new RetailerStock(
                        rs.getInt("stock_id"),
                        rs.getInt("retailer_id"),
                        rs.getInt("product_id"),
                        rs.getInt("quantity"),
                        rs.getTimestamp("updated_at")
                );
            }
        } catch (Exception e) { e.printStackTrace(); }
        return rsObj;
    }

    public void insert(RetailerStock rsObj) {
        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement(
                     "INSERT INTO retailer_stock (retailer_id, product_id, quantity) VALUES (?, ?, ?)")) {
            ps.setInt(1, rsObj.getRetailerId());
            ps.setInt(2, rsObj.getProductId());
            ps.setInt(3, rsObj.getQuantity());
            ps.executeUpdate();
        } catch (Exception e) { e.printStackTrace(); }
    }

    public void update(RetailerStock rsObj) {
        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement(
                     "UPDATE retailer_stock SET retailer_id=?, product_id=?, quantity=? WHERE stock_id=?")) {
            ps.setInt(1, rsObj.getRetailerId());
            ps.setInt(2, rsObj.getProductId());
            ps.setInt(3, rsObj.getQuantity());
            ps.setInt(4, rsObj.getStockId());
            ps.executeUpdate();
        } catch (Exception e) { e.printStackTrace(); }
    }

    public void delete(int id) {
        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement("DELETE FROM retailer_stock WHERE stock_id=?")) {
            ps.setInt(1, id);
            ps.executeUpdate();
        } catch (Exception e) { e.printStackTrace(); }
    }
}