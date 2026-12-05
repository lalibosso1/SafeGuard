package br.com.fiap.resource;

import br.com.fiap.dao.WholesalerProductDAO;
import br.com.fiap.model.WholesalerProduct;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import java.util.List;

@Path("/wholesaler-products")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class WholesalerProductResource {

    private final WholesalerProductDAO dao = new WholesalerProductDAO();

    @GET
    public List<WholesalerProduct> getAll() { return dao.getAll(); }

    @GET
    @Path("/{id}")
    public WholesalerProduct getById(@PathParam("id") int id) { return dao.getById(id); }

    @POST
    public WholesalerProduct insert(WholesalerProduct wp) { dao.insert(wp);
    return wp;}

    @DELETE
    @Path("/{id}")
    public void delete(@PathParam("id") int id) { dao.delete(id); }
}