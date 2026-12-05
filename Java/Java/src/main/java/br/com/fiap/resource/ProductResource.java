package br.com.fiap.resource;

import br.com.fiap.dao.ProductDAO;
import br.com.fiap.model.Product;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import java.util.List;

@Path("/products")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class ProductResource {

    private final ProductDAO dao = new ProductDAO();

    @GET
    public List<Product> getAll() { return dao.getAll(); }

    @GET
    @Path("/{id}")
    public Product getById(@PathParam("id") int id) { return dao.getById(id); }

    @POST
    public Product insert(Product p) {
        dao.insert(p);
        return p;
    }

    @PUT
    @Path("/{id}")
    public Product update(@PathParam("id") int id, Product p) {
        p.setProductId(id);
        dao.update(p);
        return p;
    }

    @DELETE
    @Path("/{id}")
    public void delete(@PathParam("id") int id) { dao.delete(id); }
}