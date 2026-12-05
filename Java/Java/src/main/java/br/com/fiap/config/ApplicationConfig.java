package br.com.fiap.config;

import jakarta.ws.rs.ApplicationPath;
import jakarta.ws.rs.core.Application;
import java.util.Set;
import java.util.HashSet;

// Define o caminho base da API
@ApplicationPath("/api")
public class ApplicationConfig extends Application {

    @Override
    public Set<Class<?>> getClasses() {
        Set<Class<?>> resources = new HashSet<>();

        // Aqui você registra todos os Resources
        resources.add(br.com.fiap.resource.UserResource.class);
        resources.add(br.com.fiap.resource.ProductResource.class);
        resources.add(br.com.fiap.resource.WholesalerProductResource.class);
        resources.add(br.com.fiap.resource.RetailerStockResource.class);
        resources.add(br.com.fiap.resource.RetailerSaleResource.class);
        resources.add(br.com.fiap.resource.InsightResource.class);
        resources.add(br.com.fiap.resource.WholesalerRetailerResource.class);

        return resources;
    }
}
