package br.com.fiap.resource;

import br.com.fiap.dao.UserDAO;
import br.com.fiap.model.User;

import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import java.util.List;

@Path("/users")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class UserResource {

    private final UserDAO dao = new UserDAO();

    @GET
    public List<User> getAll() {
        return dao.getAll();
    }

    @GET
    @Path("/{id}")
    public User getById(@PathParam("id") int id) {
        return dao.getById(id);
    }

    @POST
    @Produces(MediaType.APPLICATION_JSON)
    public User insert(User u) {
        dao.insert(u);
        return u;
    }
    
    @PUT
    @Path("/{id}")
    @Produces(MediaType.APPLICATION_JSON)
    public User update(@PathParam("id") int id, User u) {
        u.setUserId(id);
        dao.update(u);
        return u;
    }

    @DELETE
    @Path("/{id}")
    public void delete(@PathParam("id") int id) {
        dao.delete(id);
    }
}