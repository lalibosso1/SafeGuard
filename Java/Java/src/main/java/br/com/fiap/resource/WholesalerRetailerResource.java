package br.com.fiap.resource;

import br.com.fiap.dao.WholesalerRetailerDAO;
import br.com.fiap.model.WholesalerRetailer;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import java.util.List;

@Path("/wholesaler-retailers")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class WholesalerRetailerResource {

    private final WholesalerRetailerDAO dao = new WholesalerRetailerDAO();

    @GET
    public List<WholesalerRetailer> getAll() { return dao.getAll(); }

    @GET
    @Path("/{id}")
    public WholesalerRetailer getById(@PathParam("id") int id) { return dao.getById(id); }

    @POST
    public WholesalerRetailer insert(WholesalerRetailer wr) { dao.insert(wr);
    return wr;}

    @DELETE
    @Path("/{id}")
    public void delete(@PathParam("id") int id) { dao.delete(id); }
}
