package com.mecanica.backend.dto;

public class ServicioDTO {
    private Long id;
    private String nombre;
    private String descripcion;
    private Long categoria_id;

    // Constructor por defecto
    public ServicioDTO() {}

    // Constructor con parámetros
    public ServicioDTO(Long id, String nombre, String descripcion, Long categoria_id) {
        this.id = id;
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.categoria_id = categoria_id;
    }

    // Getters y Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }

    public String getDescripcion() { return descripcion; }
    public void setDescripcion(String descripcion) { this.descripcion = descripcion; }

    public Long getCategoria_id() { return categoria_id; }
    public void setCategoria_id(Long categoria_id) { this.categoria_id = categoria_id; }
}