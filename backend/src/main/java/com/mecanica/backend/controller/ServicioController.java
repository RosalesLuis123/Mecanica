package com.mecanica.backend.controller;

import com.mecanica.backend.dto.ServicioDTO;
import com.mecanica.backend.model.CategoriaServicio;
import com.mecanica.backend.model.Servicio;
import com.mecanica.backend.repository.CategoriaServicioRepository;
import com.mecanica.backend.repository.ServicioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/servicio")
@CrossOrigin(origins = "http://localhost:4200")
public class ServicioController {

    @Autowired
    private ServicioRepository servicioRepository;

    @Autowired
    private CategoriaServicioRepository categoriaServicioRepository;

    @GetMapping
    public List<ServicioDTO> getAllServicios() {
        return servicioRepository.findAll().stream()
            .map(servicio -> new ServicioDTO(
                servicio.getId(),
                servicio.getNombre(),
                servicio.getDescripcion(),
                servicio.getCategoria() != null ? servicio.getCategoria().getId() : null
            ))
            .collect(Collectors.toList());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ServicioDTO> getServicioById(@PathVariable Long id) {
        Optional<Servicio> servicio = servicioRepository.findById(id);
        return servicio.map(s -> ResponseEntity.ok(new ServicioDTO(
            s.getId(),
            s.getNombre(),
            s.getDescripcion(),
            s.getCategoria() != null ? s.getCategoria().getId() : null
        ))).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Servicio> createServicio(@RequestBody ServicioDTO servicioDTO) {
        System.out.println("Datos recibidos en POST: " + servicioDTO); // Log para depurar
        Servicio servicio = new Servicio();
        servicio.setNombre(servicioDTO.getNombre());
        servicio.setDescripcion(servicioDTO.getDescripcion());
        if (servicioDTO.getCategoria_id() != null) {
            Optional<CategoriaServicio> categoria = categoriaServicioRepository.findById(servicioDTO.getCategoria_id());
            if (categoria.isPresent()) {
                servicio.setCategoria(categoria.get());
            } else {
                System.out.println("Categoría no encontrada para ID: " + servicioDTO.getCategoria_id());
                return ResponseEntity.badRequest().build();
            }
        } else {
            System.out.println("No se proporcionó categoria_id");
        }
        Servicio savedServicio = servicioRepository.save(servicio);
        return ResponseEntity.ok(savedServicio);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Servicio> updateServicio(@PathVariable Long id, @RequestBody ServicioDTO servicioDTO) {
        System.out.println("Datos recibidos en PUT: " + servicioDTO); // Log para depurar
        Optional<Servicio> servicioOpt = servicioRepository.findById(id);
        if (!servicioOpt.isPresent()) {
            return ResponseEntity.notFound().build();
        }
        Servicio servicio = servicioOpt.get();
        servicio.setNombre(servicioDTO.getNombre());
        servicio.setDescripcion(servicioDTO.getDescripcion());
        if (servicioDTO.getCategoria_id() != null) {
            Optional<CategoriaServicio> categoria = categoriaServicioRepository.findById(servicioDTO.getCategoria_id());
            if (categoria.isPresent()) {
                servicio.setCategoria(categoria.get());
            } else {
                System.out.println("Categoría no encontrada para ID: " + servicioDTO.getCategoria_id());
                return ResponseEntity.badRequest().build();
            }
        } else {
            servicio.setCategoria(null);
        }
        Servicio updatedServicio = servicioRepository.save(servicio);
        return ResponseEntity.ok(updatedServicio);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteServicio(@PathVariable Long id) {
        if (!servicioRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        servicioRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}