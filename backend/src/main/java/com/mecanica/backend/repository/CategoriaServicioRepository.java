package com.mecanica.backend.repository;

import com.mecanica.backend.model.CategoriaServicio;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
@Repository
public interface CategoriaServicioRepository extends JpaRepository<CategoriaServicio, Long>  {
    
}

