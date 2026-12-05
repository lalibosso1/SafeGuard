package br.com.fiap.dao;

import br.com.fiap.factory.ConnectionFactory;
import br.com.fiap.model.RetailerSale;

import java.sql.*;
import java.util.*;

public class RetailerSaleDAO {

    public List<RetailerSale> getAll() {
        List<RetailerSale> list = new ArrayList<>();
        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement("SELECT * FROM retailer_sales")) {
            ResultSet rs = ps.executeQuery();
            while (rs.next()) {
                list.add(new RetailerSale(
                        rs.getInt("sale_id"),
                        rs.getInt("retailer_id"),
                        rs.getInt("product_id"),
                        rs.getInt("quantity"),
                        rs.getDate("sale_date"),
                        rs.getTimestamp("created_at")
                ));
            }
        } catch (Exception e) { e.printStackTrace(); }
        return list;
    }

    public RetailerSale getById(int id) {
        RetailerSale sale = null;
        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement("SELECT * FROM retailer_sales WHERE sale_id=?")) {
            ps.setInt(1, id);
            ResultSet rs = ps.executeQuery();
            if (rs.next()) {
                sale = new RetailerSale(
                        rs.getInt("sale_id"),
                        rs.getInt("retailer_id"),
                        rs.getInt("product_id"),
                        rs.getInt("quantity"),
                        rs.getDate("sale_date"),
                        rs.getTimestamp("created_at")
                );
            }
        } catch (Exception e) { e.printStackTrace(); }
        return sale;
    }

    public void insert(RetailerSale sale) {
        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement(
                     "INSERT INTO retailer_sales (retailer_id, product_id, quantity, sale_date) VALUES (?, ?, ?, ?)")) {
            ps.setInt(1, sale.getRetailerId());
            ps.setInt(2, sale.getProductId());
            ps.setInt(3, sale.getQuantity());
            ps.setDate(4, sale.getSaleDate());
            ps.executeUpdate();
        } catch (Exception e) { e.printStackTrace(); }
    }

    public void delete(int id) {
        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement("DELETE FROM retailer_sales WHERE sale_id=?")) {
            ps.setInt(1, id);
            ps.executeUpdate();
        } catch (Exception e) { e.printStackTrace(); }
    }
}