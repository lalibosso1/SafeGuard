package br.com.fiap.dao;

import br.com.fiap.factory.ConnectionFactory;
import br.com.fiap.model.WholesalerProduct;
import java.sql.*;
import java.util.*;

public class WholesalerProductDAO {

    public List<WholesalerProduct> getAll() {
        List<WholesalerProduct> list = new ArrayList<>();
        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement("SELECT * FROM wholesaler_products")) {
            ResultSet rs = ps.executeQuery();
            while (rs.next()) {
                list.add(new WholesalerProduct(
                        rs.getInt("id"),
                        rs.getInt("wholesaler_id"),
                        rs.getInt("product_id"),
                        rs.getTimestamp("created_at")
                ));
            }
        } catch (Exception e) { e.printStackTrace(); }
        return list;
    }

    public WholesalerProduct getById(int id) {
        WholesalerProduct wp = null;
        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement("SELECT * FROM wholesaler_products WHERE id=?")) {
            ps.setInt(1, id);
            ResultSet rs = ps.executeQuery();
            if (rs.next()) {
                wp = new WholesalerProduct(
                        rs.getInt("id"),
                        rs.getInt("wholesaler_id"),
                        rs.getInt("product_id"),
                        rs.getTimestamp("created_at")
                );
            }
        } catch (Exception e) { e.printStackTrace(); }
        return wp;
    }

    public void insert(WholesalerProduct wp) {
        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement(
                     "INSERT INTO wholesaler_products (wholesaler_id, product_id) VALUES (?, ?)")) {
            ps.setInt(1, wp.getWholesalerId());
            ps.setInt(2, wp.getProductId());
            ps.executeUpdate();
        } catch (Exception e) { e.printStackTrace(); }
    }

    public void delete(int id) {
        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement("DELETE FROM wholesaler_products WHERE id=?")) {
            ps.setInt(1, id);
            ps.executeUpdate();
        } catch (Exception e) { e.printStackTrace(); }
    }
}