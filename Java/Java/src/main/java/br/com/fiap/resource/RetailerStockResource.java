package br.com.fiap.resource;

import br.com.fiap.dao.RetailerStockDAO;
import br.com.fiap.model.RetailerStock;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import java.util.List;

@Path("/retailer-stock")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class RetailerStockResource {

    private final RetailerStockDAO dao = new RetailerStockDAO();

    @GET
    public List<RetailerStock> getAll() { return dao.getAll(); }

    @GET
    @Path("/{id}")
    public RetailerStock getById(@PathParam("id") int id) { return dao.getById(id); }

    @POST
    public RetailerStock insert(RetailerStock rsObj) { dao.insert(rsObj);
    return rsObj;}

    @PUT
    @Path("/{id}")
    public RetailerStock update(@PathParam("id") int id, RetailerStock rsObj) {
        rsObj.setStockId(id);
        dao.update(rsObj);
        return rsObj;
    }

    @DELETE
    @Path("/{id}")
    public void delete(@PathParam("id") int id) { dao.delete(id); }
}
