package com.mecanica.backend.controller;

import com.mecanica.backend.model.CategoriaServicio;
import com.mecanica.backend.repository.CategoriaServicioRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/categoria-servicio") // Cambiar a /api/categoria-servicio
@CrossOrigin(origins = "http://localhost:4200")
public class CategoriaServicioController {
    private final CategoriaServicioRepository categoriaServicioRepository;

    public CategoriaServicioController(CategoriaServicioRepository categoriaServicioRepository) {
        this.categoriaServicioRepository = categoriaServicioRepository;
    }

    @GetMapping
    public List<CategoriaServicio> getAllCategoriaServicio() {
        return categoriaServicioRepository.findAll();
    }

    @PostMapping
    public CategoriaServicio createCategoriaServicio(@RequestBody CategoriaServicio categoriaServicio) {
        return categoriaServicioRepository.save(categoriaServicio);
    }

    @GetMapping("/{id}")
    public CategoriaServicio getCategoriaServicioById(@PathVariable Long id) {
        return categoriaServicioRepository.findById(id).orElseThrow(() -> new RuntimeException("Categoría no encontrada"));
    }

    @PutMapping("/{id}")
    public CategoriaServicio updateCategoriaServicio(@PathVariable Long id, @RequestBody CategoriaServicio categoriaServicioDetails) {
        CategoriaServicio categoriaServicio = categoriaServicioRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Categoría no encontrada"));
        categoriaServicio.setNombre(categoriaServicioDetails.getNombre());
        categoriaServicio.setDescripcion(categoriaServicioDetails.getDescripcion());
        return categoriaServicioRepository.save(categoriaServicio);
    }

    @DeleteMapping("/{id}")
    public void deleteCategoriaServicio(@PathVariable Long id) { // Corregir nombre del método
        categoriaServicioRepository.deleteById(id);
    }
}