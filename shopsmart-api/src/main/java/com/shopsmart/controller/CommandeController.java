package com.shopsmart.controller;

import com.shopsmart.dto.CommandeRequestDTO;
import com.shopsmart.dto.CommandeResponseDTO;
import com.shopsmart.dto.StatutRequestDTO;
import com.shopsmart.service.CommandeService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/commandes")
public class CommandeController {

    private final CommandeService service;

    public CommandeController(CommandeService service) {
        this.service = service;
    }

    @GetMapping
    public List<CommandeResponseDTO> findAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public CommandeResponseDTO findById(@PathVariable Long id) {
        return service.findById(id);
    }

    @PostMapping
    public ResponseEntity<CommandeResponseDTO> create(@Valid @RequestBody CommandeRequestDTO dto) {
        CommandeResponseDTO created = service.create(dto);
        URI location = ServletUriComponentsBuilder.fromCurrentRequest()
                .path("/{id}")
                .buildAndExpand(created.id())
                .toUri();
        return ResponseEntity.created(location).body(created);
    }

    @PatchMapping("/{id}/statut")
    public CommandeResponseDTO changerStatut(@PathVariable Long id,
                                             @Valid @RequestBody StatutRequestDTO dto) {
        return service.changerStatut(id, dto.statut());
    }
}