package br.com.fiap.dao;

import br.com.fiap.factory.ConnectionFactory;
import br.com.fiap.model.WholesalerRetailer;

import java.sql.*;
import java.util.*;

public class WholesalerRetailerDAO {

    public List<WholesalerRetailer> getAll() {
        List<WholesalerRetailer> list = new ArrayList<>();
        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement("SELECT * FROM wholesaler_retailers")) {
            ResultSet rs = ps.executeQuery();
            while (rs.next()) {
                list.add(new WholesalerRetailer(
                        rs.getInt("id"),
                        rs.getInt("wholesaler_id"),
                        rs.getInt("retailer_id")
                ));
            }
        } catch (Exception e) { e.printStackTrace(); }
        return list;
    }

    public WholesalerRetailer getById(int id) {
        WholesalerRetailer wr = null;
        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement("SELECT * FROM wholesaler_retailers WHERE id=?")) {
            ps.setInt(1, id);
            ResultSet rs = ps.executeQuery();
            if (rs.next()) {
                wr = new WholesalerRetailer(
                        rs.getInt("id"),
                        rs.getInt("wholesaler_id"),
                        rs.getInt("retailer_id")
                );
            }
        } catch (Exception e) { e.printStackTrace(); }
        return wr;
    }

    public void insert(WholesalerRetailer wr) {
        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement(
                     "INSERT INTO wholesaler_retailers (wholesaler_id, retailer_id) VALUES (?, ?)")) {
            ps.setInt(1, wr.getWholesalerId());
            ps.setInt(2, wr.getRetailerId());
            ps.executeUpdate();
        } catch (Exception e) { e.printStackTrace(); }
    }

    public void delete(int id) {
        try (Connection con = ConnectionFactory.getConnection();
             PreparedStatement ps = con.prepareStatement("DELETE FROM wholesaler_retailers WHERE id=?")) {
            ps.setInt(1, id);
            ps.executeUpdate();
        } catch (Exception e) { e.printStackTrace(); }
    }
}