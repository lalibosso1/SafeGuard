package br.com.fiap.resource;

import br.com.fiap.dao.InsightDAO;
import br.com.fiap.model.Insight;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import java.util.List;

@Path("/insights")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class InsightResource {

    private final InsightDAO dao = new InsightDAO();

    @GET
    public List<Insight> getAll() { return dao.getAll(); }

    @GET
    @Path("/{id}")
    public Insight getById(@PathParam("id") int id) { return dao.getById(id); }

    @POST
    public Insight insert(Insight ins) { dao.insert(ins);
    return ins;}

    @PUT
    @Path("/{id}")
    public Insight update(@PathParam("id") int id, Insight ins) {
        ins.setInsightId(id);
        dao.update(ins);
        return ins;
    }

    @DELETE
    @Path("/{id}")
    public void delete(@PathParam("id") int id) { dao.delete(id); }
}
