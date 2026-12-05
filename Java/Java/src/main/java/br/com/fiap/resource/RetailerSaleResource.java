package br.com.fiap.resource;

import br.com.fiap.dao.RetailerSaleDAO;
import br.com.fiap.model.RetailerSale;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import java.util.List;

@Path("/retailer-sales")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class RetailerSaleResource {

    private final RetailerSaleDAO dao = new RetailerSaleDAO();

    @GET
    public List<RetailerSale> getAll() { return dao.getAll(); }

    @GET
    @Path("/{id}")
    public RetailerSale getById(@PathParam("id") int id) { return dao.getById(id); }

    @POST
    public RetailerSale insert(RetailerSale sale) { dao.insert(sale);
    return sale;}

    @DELETE
    @Path("/{id}")
    public void delete(@PathParam("id") int id) { dao.delete(id); }
}
