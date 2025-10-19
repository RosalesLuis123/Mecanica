package com.mecanica.backend.controller;

import com.mecanica.backend.dto.AutoDTO;
import com.mecanica.backend.model.Auto;
import com.mecanica.backend.model.Cliente;
import com.mecanica.backend.repository.AutoRepository;
import com.mecanica.backend.repository.ClienteRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/autos")
@CrossOrigin(origins = "http://localhost:4200")
public class AutoController {

    private static final Logger logger = LoggerFactory.getLogger(AutoController.class);

    @Autowired
    private AutoRepository autoRepository;

    @Autowired
    private ClienteRepository clienteRepository;

    // 🔹 Listar todos los autos
    @GetMapping
    public List<AutoDTO> getAllAutos() {
        logger.debug("Fetching all autos");
        return autoRepository.findAll().stream()
                .map(auto -> new AutoDTO(
                        auto.getId(),
                        auto.getPlaca(),
                        auto.getIndicativo(),
                        auto.getTipo_auto(),
                        auto.getMarca(),
                        auto.getModelo(),
                        auto.getCliente() != null ? auto.getCliente().getId() : null
                ))
                .collect(Collectors.toList());
    }

    // 🔹 Obtener auto por ID
    @GetMapping("/{id}")
    public ResponseEntity<AutoDTO> getAutoById(@PathVariable Long id) {
        logger.debug("Fetching auto with id: {}", id);
        Optional<Auto> autoOpt = autoRepository.findById(id);
        if (!autoOpt.isPresent()) {
            logger.warn("Auto with id {} not found", id);
            return ResponseEntity.notFound().build();
        }

        Auto auto = autoOpt.get();
        AutoDTO dto = new AutoDTO(
                auto.getId(),
                auto.getPlaca(),
                auto.getIndicativo(),
                auto.getTipo_auto(),
                auto.getMarca(),
                auto.getModelo(),
                auto.getCliente() != null ? auto.getCliente().getId() : null
        );

        return ResponseEntity.ok(dto);
    }

    // 🔹 Crear nuevo auto
    @PostMapping
    public ResponseEntity<AutoDTO> createAuto(@RequestBody AutoDTO autoDTO) {
        logger.debug("Creating auto with data: {}", autoDTO);
        if (autoDTO.getPlaca() == null || autoDTO.getPlaca().isEmpty()) {
            logger.warn("Invalid auto data: placa is required");
            return ResponseEntity.badRequest().build();
        }

        Auto auto = new Auto();
        auto.setPlaca(autoDTO.getPlaca());
        auto.setIndicativo(autoDTO.getIndicativo());
        auto.setTipo_auto(autoDTO.getTipo_auto());
        auto.setMarca(autoDTO.getMarca());
        auto.setModelo(autoDTO.getModelo());

        if (autoDTO.getClienteId() != null) {
            logger.debug("Setting cliente_id: {}", autoDTO.getClienteId());
            Optional<Cliente> cliente = clienteRepository.findById(autoDTO.getClienteId());
            if (cliente.isPresent()) {
                auto.setCliente(cliente.get());
            } else {
                logger.warn("Cliente with id {} not found", autoDTO.getClienteId());
                return ResponseEntity.badRequest().build();
            }
        } else {
            logger.debug("No cliente_id provided, setting cliente to null");
            auto.setCliente(null);
        }

        Auto savedAuto = autoRepository.save(auto);
        AutoDTO savedDTO = new AutoDTO(
                savedAuto.getId(),
                savedAuto.getPlaca(),
                savedAuto.getIndicativo(),
                savedAuto.getTipo_auto(),
                savedAuto.getMarca(),
                savedAuto.getModelo(),
                savedAuto.getCliente() != null ? savedAuto.getCliente().getId() : null
        );

        logger.debug("Auto created: {}", savedDTO);
        return ResponseEntity.ok(savedDTO);
    }

    // 🔹 Actualizar auto existente
    @PutMapping("/{id}")
    public ResponseEntity<AutoDTO> updateAuto(@PathVariable Long id, @RequestBody AutoDTO autoDTO) {
        logger.debug("Updating auto with id: {}, data: {}", id, autoDTO);
        if (autoDTO.getPlaca() == null || autoDTO.getPlaca().isEmpty()) {
            logger.warn("Invalid auto data: placa is required");
            return ResponseEntity.badRequest().build();
        }

        Optional<Auto> autoOpt = autoRepository.findById(id);
        if (!autoOpt.isPresent()) {
            logger.warn("Auto with id {} not found", id);
            return ResponseEntity.notFound().build();
        }

        Auto auto = autoOpt.get();
        auto.setPlaca(autoDTO.getPlaca());
        auto.setIndicativo(autoDTO.getIndicativo());
        auto.setTipo_auto(autoDTO.getTipo_auto());
        auto.setMarca(autoDTO.getMarca());
        auto.setModelo(autoDTO.getModelo());

        if (autoDTO.getClienteId() != null) {
            logger.debug("Setting cliente_id: {}", autoDTO.getClienteId());
            Optional<Cliente> cliente = clienteRepository.findById(autoDTO.getClienteId());
            if (cliente.isPresent()) {
                auto.setCliente(cliente.get());
            } else {
                logger.warn("Cliente with id {} not found", autoDTO.getClienteId());
                return ResponseEntity.badRequest().build();
            }
        } else {
            logger.debug("No cliente_id provided, setting cliente to null");
            auto.setCliente(null);
        }

        Auto updatedAuto = autoRepository.save(auto);
        AutoDTO updatedDTO = new AutoDTO(
                updatedAuto.getId(),
                updatedAuto.getPlaca(),
                updatedAuto.getIndicativo(),
                updatedAuto.getTipo_auto(),
                updatedAuto.getMarca(),
                updatedAuto.getModelo(),
                updatedAuto.getCliente() != null ? updatedAuto.getCliente().getId() : null
        );

        logger.debug("Auto updated: {}", updatedDTO);
        return ResponseEntity.ok(updatedDTO);
    }

    // 🔹 Eliminar auto
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAuto(@PathVariable Long id) {
        logger.debug("Deleting auto with id: {}", id);
        if (!autoRepository.existsById(id)) {
            logger.warn("Auto with id {} not found", id);
            return ResponseEntity.notFound().build();
        }
        autoRepository.deleteById(id);
        logger.debug("Auto deleted: {}", id);
        return ResponseEntity.noContent().build();
    }
}