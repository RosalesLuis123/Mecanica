package com.mecanica.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "autos")
public class Auto {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String placa;

    private String indicativo;
    private String tipo_auto;
    private String marca;
    private String modelo;

    @ManyToOne
    @JoinColumn(name = "cliente_id", referencedColumnName = "id")
    
    private Cliente cliente;

    // Getters y Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getPlaca() { return placa; }
    public void setPlaca(String placa) { this.placa = placa; }

    public String getIndicativo() { return indicativo; }
    public void setIndicativo(String indicativo) { this.indicativo = indicativo; }

    public String getTipo_auto() { return tipo_auto; }
    public void setTipo_auto(String tipo_auto) { this.tipo_auto = tipo_auto; }

    public String getMarca() { return marca; }
    public void setMarca(String marca) { this.marca = marca; }

    public String getModelo() { return modelo; }
    public void setModelo(String modelo) { this.modelo = modelo; }

    public Cliente getCliente() { return cliente; }
    public void setCliente(Cliente cliente) { this.cliente = cliente; }
}
