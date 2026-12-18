package com.shopsmart.service;

import com.shopsmart.dto.ProduitRequestDTO;
import com.shopsmart.dto.ProduitResponseDTO;
import com.shopsmart.entity.Produit;
import com.shopsmart.exception.BusinessException;
import com.shopsmart.exception.ResourceNotFoundException;
import com.shopsmart.mapper.ProduitMapper;
import com.shopsmart.repository.LigneCommandeRepository;
import com.shopsmart.repository.ProduitRepository;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
public class ProduitService {

    private final ProduitRepository produitRepository;
    private final ProduitMapper mapper;
    private final LigneCommandeRepository ligneCommandeRepository;

    public ProduitService(ProduitRepository produitRepository, ProduitMapper mapper,
                          LigneCommandeRepository ligneCommandeRepository) {
        this.produitRepository = produitRepository;
        this.mapper = mapper;
        this.ligneCommandeRepository = ligneCommandeRepository;
    }

    @Transactional(readOnly = true)
    public List<ProduitResponseDTO> findAll(String categorie) {
        Sort sort = Sort.by("nom");
        List<Produit> produits = (categorie == null || categorie.isBlank())
                ? produitRepository.findAll(sort)
                : produitRepository.findByCategorieIgnoreCase(categorie, sort);
        return produits.stream().map(mapper::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public ProduitResponseDTO findById(Long id) {
        return mapper.toResponse(getOrThrow(id));
    }

    @Transactional
    public ProduitResponseDTO create(ProduitRequestDTO dto) {
        verifierRegles(dto);
        if (produitRepository.existsByReferenceIgnoreCase(dto.reference())) {
            throw new BusinessException("Un produit avec cette référence existe déjà");
        }
        return mapper.toResponse(produitRepository.save(mapper.toEntity(dto)));
    }

    @Transactional
    public ProduitResponseDTO update(Long id, ProduitRequestDTO dto) {
        Produit produit = getOrThrow(id);
        verifierRegles(dto);
        if (produitRepository.existsByReferenceIgnoreCaseAndIdNot(dto.reference(), id)) {
            throw new BusinessException("Un produit avec cette référence existe déjà");
        }
        mapper.copy(dto, produit);
        return mapper.toResponse(produitRepository.save(produit));
    }

    @Transactional
    public void delete(Long id) {
        Produit produit = getOrThrow(id);
        if (ligneCommandeRepository.existsByProduitId(id)) {
            throw new BusinessException("Impossible de supprimer : le produit figure dans une commande");
        }
        produitRepository.delete(produit);
    }

    private void verifierRegles(ProduitRequestDTO dto) {
        if (dto.prix() == null || dto.prix().compareTo(BigDecimal.ZERO) <= 0) {
            throw new BusinessException("Le prix doit être supérieur à 0");
        }
        if (dto.stock() == null || dto.stock() < 0) {
            throw new BusinessException("Le stock doit être supérieur ou égal à 0");
        }
    }

    private Produit getOrThrow(Long id) {
        return produitRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Produit introuvable avec l'id " + id));
    }
}