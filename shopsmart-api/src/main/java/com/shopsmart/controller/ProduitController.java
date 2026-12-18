package com.shopsmart.controller;


import com.shopsmart.dto.ProduitRequestDTO;
import com.shopsmart.dto.ProduitResponseDTO;
import com.shopsmart.service.ProduitService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/produits")
public class ProduitController {

    private final ProduitService service;

    public ProduitController(ProduitService service) {
        this.service = service;
    }

    @GetMapping
    public List<ProduitResponseDTO> findAll(@RequestParam(required = false) String categorie) {
        return service.findAll(categorie);
    }

    @GetMapping("/{id}")
    public ProduitResponseDTO findById(@PathVariable Long id) {
        return service.findById(id);
    }

    @PostMapping
    public ResponseEntity<ProduitResponseDTO> create(@Valid @RequestBody ProduitRequestDTO dto) {
        ProduitResponseDTO created = service.create(dto);
        URI location = ServletUriComponentsBuilder.fromCurrentRequest()
                .path("/{id}")
                .buildAndExpand(created.id())
                .toUri();
        return ResponseEntity.created(location).body(created);
    }

    @PutMapping("/{id}")
    public ProduitResponseDTO update(@PathVariable Long id, @Valid @RequestBody ProduitRequestDTO dto) {
        return service.update(id, dto);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}