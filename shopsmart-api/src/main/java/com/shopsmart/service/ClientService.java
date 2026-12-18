package com.shopsmart.service;

import com.shopsmart.dto.ClientRequestDTO;
import com.shopsmart.dto.ClientResponseDTO;
import com.shopsmart.entity.Client;
import com.shopsmart.exception.BusinessException;
import com.shopsmart.exception.ResourceNotFoundException;
import com.shopsmart.mapper.ClientMapper;
import com.shopsmart.repository.ClientRepository;
import com.shopsmart.repository.CommandeRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ClientService {

    private final ClientRepository clientRepository;
    private final ClientMapper mapper;
    private final CommandeRepository commandeRepository;

    public ClientService(ClientRepository clientRepository, ClientMapper mapper,
                         CommandeRepository commandeRepository) {
        this.clientRepository = clientRepository;
        this.mapper = mapper;
        this.commandeRepository = commandeRepository;
    }

    @Transactional(readOnly = true)
    public List<ClientResponseDTO> findAll() {
        return clientRepository.findAll().stream().map(mapper::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public ClientResponseDTO findById(Long id) {
        return mapper.toResponse(getOrThrow(id));
    }

    @Transactional
    public ClientResponseDTO create(ClientRequestDTO dto) {
        if (clientRepository.existsByEmailIgnoreCase(dto.email())) {
            throw new BusinessException("Un client avec cet email existe déjà");
        }
        Client saved = clientRepository.save(mapper.toEntity(dto));
        return mapper.toResponse(saved);
    }

    @Transactional
    public ClientResponseDTO update(Long id, ClientRequestDTO dto) {
        Client client = getOrThrow(id);
        if (clientRepository.existsByEmailIgnoreCaseAndIdNot(dto.email(), id)) {
            throw new BusinessException("Un client avec cet email existe déjà");
        }
        mapper.copy(dto, client);
        return mapper.toResponse(clientRepository.save(client));
    }

    @Transactional
    public void delete(Long id) {
        Client client = getOrThrow(id);
        if (commandeRepository.existsByClientId(id)) {
            throw new BusinessException("Impossible de supprimer : le client a des commandes");
        }
        clientRepository.delete(client);
    }

    private Client getOrThrow(Long id) {
        return clientRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Client introuvable avec l'id " + id));
    }
}