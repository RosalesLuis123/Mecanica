package com.mecanica.backend.dto;

public class AutoDTO {
    private Long id;
    private String placa;
    private String indicativo;
    private String tipo_auto;
    private String marca;
    private String modelo;
    private Long cliente_id;

    // Constructor vacío
    public AutoDTO() {}

    // Constructor completo
    public AutoDTO(Long id, String placa, String indicativo, String tipo_auto, String marca, String modelo, Long cliente_id) {
        this.id = id;
        this.placa = placa;
        this.indicativo = indicativo;
        this.tipo_auto = tipo_auto;
        this.marca = marca;
        this.modelo = modelo;
        this.cliente_id = cliente_id;
    }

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

    public Long getClienteId() { return cliente_id; }
    public void setClienteId(Long cliente_id) { this.cliente_id = cliente_id; }
}
